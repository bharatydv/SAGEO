"""
SAGEO scan queue — scans run on background workers, never on the request thread.

A deep scan crawls up to 50 pages and calls out to PageSpeed, serper and the AI
engines; that can hold a thread for a minute. Before this module every scan did
exactly that inside the HTTP request, so a handful of concurrent audits could
starve the web server and nothing could run unattended.

    POST /api/scan          -> enqueue, returns a job id straight away
    GET  /api/scan/<id>     -> status, and the result once it is done

The scan_jobs table *is* the queue — workers claim from it rather than from an
in-memory list, so a status poll works from any thread, a restart resumes the
real backlog in order, and the next job is chosen fairly (see next_queued_job)
instead of first-come. A small pool of daemon threads (SCAN_WORKERS, default 2)
drains it; that pool is also the concurrency limit for the whole app's outbound
crawling.

This assumes ONE app process, which is what SAGEO ships (waitress, threaded).
On start it re-queues anything left 'running', since after a crash no worker
owns those jobs — but a second process started against the same database would
read a live scan as abandoned and run it again. Scale with SCAN_WORKERS, not
with more processes; a multi-process deployment needs a real broker here.

Env:
    SCAN_WORKERS=2          worker threads draining the queue
    SCAN_SCHEDULE=0         1 = re-scan every site once a day
    SCAN_HOUR=3             local hour the nightly pass runs
    SCAN_DAILY_FREE=25      manual scans per day, free plan
    SCAN_DAILY_PRO=250      manual scans per day, pro plan
    SCAN_DAILY_AGENCY=1000  manual scans per day, agency plan
    SCAN_CONCURRENCY=2      workers one account may occupy at once
    SCAN_QUEUE_MAX=25       scans one account may have waiting
    SCAN_JOB_KEEP_DAYS=7    how long finished jobs keep their stored result
"""
import datetime
import json
import os
import threading
import time
import traceback

from . import audits, billing, dataforseo, db, engine, googleapi, keywords, ranks, visibility


def _int_env(name, default):
    try:
        return int(os.getenv(name, "") or default)
    except ValueError:
        return default


WORKERS = max(1, _int_env("SCAN_WORKERS", 2))
KEEP_DAYS = _int_env("SCAN_JOB_KEEP_DAYS", 7)
# Cap what an account may RUN, not what it may have waiting: a dashboard of six
# sites legitimately queues a shallow and a deep scan each, and a job sitting in
# line costs nothing. The queue below hands a worker to someone else instead.
RUNNING_PER_USER = max(1, _int_env("SCAN_CONCURRENCY", 2))
QUEUE_PER_USER = max(1, _int_env("SCAN_QUEUE_MAX", 25))
DAILY = {"free": _int_env("SCAN_DAILY_FREE", 25), "pro": _int_env("SCAN_DAILY_PRO", 250),
         "agency": _int_env("SCAN_DAILY_AGENCY", 1000),
         "custom": _int_env("SCAN_DAILY_CUSTOM", 1000)}
SCHEDULE_ON = (os.getenv("SCAN_SCHEDULE", "0") in ("1", "true", "True"))
SCHEDULE_HOUR = min(23, max(0, _int_env("SCAN_HOUR", 3)))

_wake = threading.Event()         # nudged when a job is queued
_stop = threading.Event()
_started = False
_start_lock = threading.Lock()


class RateLimited(Exception):
    """Raised by enqueue() when an account is over its scan allowance."""

    def __init__(self, message, retry_after=None, reason="limit"):
        super().__init__(message)
        self.message = message
        self.retry_after = retry_after
        self.reason = reason          # "inflight" clears on its own; "daily" doesn't


# ---- limits --------------------------------------------------------------- #
def daily_limit(user):
    if user is None:
        return DAILY["free"]
    if "is_admin" in user.keys() and user["is_admin"]:
        return 0                      # 0 = unlimited
    return DAILY.get(billing.plan_of(user), DAILY["free"])


def allowance(user):
    """What's left of this account's scan allowance, for the UI."""
    if user is None:
        return {"limit": DAILY["free"], "used": 0, "remaining": DAILY["free"],
                "running": 0, "queued": 0, "running_limit": RUNNING_PER_USER,
                "queue_limit": QUEUE_PER_USER}
    limit = daily_limit(user)
    used = db.jobs_today(user["id"])
    return {"limit": limit, "used": used,
            "remaining": None if limit == 0 else max(0, limit - used),
            "running": db.jobs_running(user["id"]),
            "queued": db.jobs_queued(user["id"]),
            "running_limit": RUNNING_PER_USER, "queue_limit": QUEUE_PER_USER}


def _check_limits(user):
    if user is None:
        return
    if not billing.active(user):
        raise RateLimited("Your free trial has ended. Choose a plan to run new scans.",
                          reason="trial")
    if db.jobs_queued(user["id"]) >= QUEUE_PER_USER:
        raise RateLimited(
            "You already have %d scans waiting. Let some finish first." % QUEUE_PER_USER,
            retry_after=30, reason="backlog")
    limit = daily_limit(user)
    if limit and db.jobs_today(user["id"]) >= limit:
        raise RateLimited(
            "Daily scan limit reached (%d). It resets at midnight UTC." % limit,
            retry_after=3600, reason="daily")


# ---- the work ------------------------------------------------------------- #
def _split(s):
    return [x.strip() for x in (s or "").split(",") if x.strip()]


def _save_history(site_id, res):
    fails = warns = 0
    for p in res["pillars"].values():
        for c in p["cats"]:
            for ch in c["checks"]:
                if ch["s"] == "fail":
                    fails += 1
                elif ch["s"] == "warn":
                    warns += 1
    pv = res["pillars"]
    db.save_scan(site_id, {"combined": res["combined"], "seo": pv["seo"]["overall"],
                           "aeo": pv["aeo"]["overall"], "geo": pv["geo"]["overall"],
                           "ai": pv["ai"]["overall"], "fails": fails, "warns": warns})


def _own_backlinks(user_id, url):
    """The site's own backlink profile for the Off-Page checks, or {"error": why}.

    It is the same cached lookup the Research page makes, so a site costs one
    research lookup per cache window (a week), not one per scan.
    """
    u = db.user_by_id(user_id)
    if u is None:
        return None
    if not billing.allows(u, "research"):
        return {"error": "Backlink checks read DataForSEO, which needs an active plan."}
    try:
        return dataforseo.backlinks(u, engine.domain_name(url))
    except dataforseo.ResearchError as e:
        return {"error": str(e)}
    except Exception:  # noqa: BLE001
        return None


def run_scan(user_id, site_id, url, location, deep=False, pillar=None, task=None):
    """Run an audit. Called on a worker thread — no request context here."""
    if task == "visibility":
        return visibility.run(site_id)
    if task == "rankings":
        s0 = db.site_by_id(site_id)
        return {"rows": len(ranks.check(s0))} if s0 else {"rows": 0}
    if task == "keywords":
        rows = None
        if user_id and googleapi.has_tokens(user_id):
            rows = googleapi.top_queries(user_id, engine.domain_name(url))
        return keywords.suggest(url, deep=deep, gsc=rows)
    if pillar:
        return audits.run_pillar(pillar, url, location, deep=deep)
    kws = None
    if site_id:
        s0 = db.site_by_id(site_id)
        if s0 and "keywords" in s0.keys():
            kws = _split(s0["keywords"])
    gsc = inspect = None
    if user_id and googleapi.has_tokens(user_id):
        if deep:
            gsc = googleapi.gsc_summary(user_id, engine.domain_name(url), with_metrics=True)
        else:
            gsc = {"connected": True, "verified": None}
    if gsc and gsc.get("property"):
        prop = gsc["property"]
        inspect = lambda urls: googleapi.inspect_urls(user_id, prop, urls)  # noqa: E731
    links = _own_backlinks(user_id, url) if deep and user_id else None
    res = audits.run_all(url, location, deep=deep, keywords=kws, gsc=gsc,
                         backlinks=links, inspect=inspect)
    if site_id:
        _save_history(site_id, res)
    return res


def _claim():
    """Take the next job this pool is allowed to run, or None if there's nothing."""
    for _ in range(5):
        jid = db.next_queued_job(RUNNING_PER_USER)
        if jid is None:
            return None
        if db.start_job(jid):         # atomic: loses the race, tries the next one
            return jid
    return None


def _run_job(jid):
    job = db.job_by_id(jid)
    if not job:
        return
    try:
        res = run_scan(job["user_id"], job["site_id"], job["url"], job["location"],
                       deep=bool(job["deep"]), pillar=job["pillar"], task=job["task"])
        db.finish_job(jid, json.dumps(res))
    except Exception as e:            # a failed scan must not kill the worker
        traceback.print_exc()
        db.fail_job(jid, "%s: %s" % (type(e).__name__, e))


def _worker():
    while not _stop.is_set():
        try:
            jid = _claim()
        except Exception:
            traceback.print_exc()
            jid = None
        if jid is None:
            _wake.wait(1.0)           # nothing runnable — nap until something lands
            _wake.clear()
            continue
        try:
            _run_job(jid)
        except Exception:
            traceback.print_exc()
        finally:
            _wake.set()               # a worker just freed up; re-check the backlog


# ---- public API ----------------------------------------------------------- #
def enqueue(user, site_id, url, location="", deep=False, source="manual", limits=True,
            pillar=None, task=None):
    """Queue a scan. Returns the job id. Raises RateLimited if over allowance."""
    start()
    if limits:
        _check_limits(user)
    jid = db.create_job(user["id"] if user else None, site_id, url, location, deep, source,
                        pillar=pillar, task=task)
    _wake.set()
    return jid


def status(jid, with_result=False):
    row = db.job_status(jid)
    if not row:
        return None
    out = dict(row)
    out["deep"] = bool(out["deep"])
    out["queue"] = db.queue_depth()
    if with_result and out["status"] == "done":
        raw = db.job_result(jid)
        if raw:
            out["result"] = json.loads(raw)
    return out


def wait(jid, timeout=110.0, poll=0.25):
    """Block until a job finishes. Returns its status dict — still 'running' on timeout."""
    deadline = time.time() + timeout
    while True:
        s = status(jid, with_result=True)
        if not s or s["status"] in ("done", "error"):
            return s
        if time.time() >= deadline:
            return s
        time.sleep(poll)


def stats():
    d = db.queue_depth()
    d.update({"workers": WORKERS, "scheduler": SCHEDULE_ON,
              "per_account": RUNNING_PER_USER,
              "scheduled_hour": SCHEDULE_HOUR if SCHEDULE_ON else None})
    return d


# ---- nightly re-scan ------------------------------------------------------ #
def _due_today(site_id):
    return datetime.date.today().isoformat() not in db.scan_days(site_id)


def _nightly_pass():
    """Queue one deep scan per site that has no score for today.

    Unattended re-scans are a paid feature ("scheduled"), and they are also the
    most expensive thing this app does — a free account's sites are skipped
    rather than quietly given the thing the pricing page sells.
    """
    queued = skipped = 0
    for s in db.all_sites():
        if not _due_today(s["id"]) or db.site_has_inflight(s["id"]):
            continue
        u = db.user_by_id(s["user_id"])
        if not billing.allows(u, "scheduled"):
            skipped += 1
            continue
        enqueue(u, s["id"], s["domain"], s["location"] or "", deep=True,
                source="scheduled", limits=False)
        queued += 1
        # Rank history and AI share of voice are tracked on the same nightly pass,
        # each only where there is something to track — every one is paid API calls.
        kws, mks = ranks.targets(s)
        if kws and mks and os.getenv("SERPER_API_KEY"):
            enqueue(u, s["id"], s["domain"], source="scheduled", limits=False, task="rankings")
        if (billing.allows(u, "visibility") and db.ai_prompts(s["id"])
                and visibility.engines_live()):
            enqueue(u, s["id"], s["domain"], source="scheduled", limits=False,
                    task="visibility")
    if skipped:
        print("SAGEO scheduler: skipped %d site(s) on plans without nightly re-scans"
              % skipped)
    if queued:
        print("SAGEO scheduler: queued %d nightly scan(s)" % queued)
    return queued


def _alerts_pass():
    """Email whoever asked to be told, once the nightly backlog has drained.

    Alerts compare recorded scores, so running them while sites are still being
    re-scanned would report yesterday's number as today's — the wait for an
    empty queue is what makes the comparison mean anything.
    """
    from . import alerts                      # imported late: alerts needs billing+db
    sent = alerts.run_pass(os.getenv("APP_URL", ""))
    if sent["drop"] or sent["weekly"]:
        print("SAGEO alerts: %d drop, %d weekly" % (sent["drop"], sent["weekly"]))
    return sent


def _scheduler():
    last_day = None
    last_prune = None
    alerts_day = None          # the day whose nightly pass has already been reported
    pending_alerts = False
    while not _stop.wait(300):
        try:
            now = datetime.datetime.now()
            today = now.date().isoformat()
            if last_prune != today:
                last_prune = today
                db.prune_jobs(KEEP_DAYS)
            if SCHEDULE_ON and now.hour >= SCHEDULE_HOUR and last_day != today:
                last_day = today
                _nightly_pass()
                pending_alerts = True
            if pending_alerts and alerts_day != today:
                d = db.queue_depth()
                if not d["queued"] and not d["running"]:
                    alerts_day = today
                    pending_alerts = False
                    _alerts_pass()
        except Exception:             # the scheduler must never die
            traceback.print_exc()


# ---- lifecycle ------------------------------------------------------------ #
def _should_start():
    """Under the Flask debug reloader only the child process runs the workers."""
    debug = os.getenv("FLASK_DEBUG", "0") in ("1", "true", "True")
    return (not debug) or os.getenv("WERKZEUG_RUN_MAIN") == "true"


def start():
    """Start the worker pool and scheduler. Safe to call repeatedly."""
    global _started
    if _started or not _should_start():
        return False
    with _start_lock:
        if _started:
            return False
        _started = True
    back = db.requeue_running_jobs()
    if back:
        print("SAGEO queue: re-queued %d scan(s) interrupted by the last restart" % back)
    db.prune_jobs(KEEP_DAYS)
    for i in range(WORKERS):
        threading.Thread(target=_worker, name="sageo-scan-%d" % i, daemon=True).start()
    threading.Thread(target=_scheduler, name="sageo-scheduler", daemon=True).start()
    print("SAGEO queue: %d worker(s)%s" %
          (WORKERS, (", nightly re-scan at %02d:00" % SCHEDULE_HOUR) if SCHEDULE_ON else ""))
    return True


def shutdown():
    _stop.set()
    _wake.set()
