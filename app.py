"""
SAGEO — Flask app (multi-user SaaS foundation).

    pip install -r requirements.txt
    python app.py
    # open http://localhost:5000  → create an account

Signed out you get the public landing page; signed in, the app. Accounts, sites,
scores and share links all live in one SQLite file (beacon/data/beacon.db).

Payments use Stripe across three plans. With no Stripe keys, choosing a plan
switches to it instantly so the whole flow can be walked through for free — add
keys in .env for real monthly billing. Email (password resets, alerts) needs
SMTP; without it those features are off and the app says so rather than dropping
messages silently.
"""
import os
import pathlib
import re
import secrets
import time


def _load_env():
    p = pathlib.Path(__file__).parent / ".env"
    if not p.exists():
        return
    for line in p.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, v = line.split("=", 1)
            k, v = k.strip(), v.strip()
            if v and not os.getenv(k):
                os.environ[k] = v


_load_env()

from flask import Flask, request, jsonify, redirect, session, Response  # noqa: E402
from beacon import (audits, db, auth, billing, engine, googleapi, competitors,  # noqa: E402
                    jobs, mailer, reports, alerts, dataforseo, ranks, visibility)

db.init_db()
auth.seed_admin()
jobs.start()          # scan workers + nightly scheduler

app = Flask(__name__)
app.secret_key = os.getenv("FLASK_SECRET_KEY") or "dev-insecure-secret-change-me"
if app.secret_key == "dev-insecure-secret-change-me":
    print("WARNING: FLASK_SECRET_KEY is not set — using an insecure default. Set it in .env for production.")
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=(os.getenv("COOKIE_SECURE", "0") in ("1", "true", "True")),
)
_INDEX_PATH = pathlib.Path(__file__).parent / "templates" / "index.html"


def _split(s):
    return [x.strip() for x in (s or "").split(",") if x.strip()]


def _owned_site(sid):
    """The site if it exists and belongs to the logged-in user, else None."""
    if not str(sid).isdigit():
        return None
    u = auth.current_user()
    s = db.site_by_id(int(sid))
    return s if (s and u and s["user_id"] == u["id"]) else None


def _site_json(row):
    keys = row.keys() if hasattr(row, "keys") else []
    return {"id": str(row["id"]), "dom": row["domain"], "loc": row["location"],
            "label": (row["label"] or "") if "label" in keys else "",
            "kw": _split(row["keywords"]) if "keywords" in keys else [],
            "markets": _split(row["markets"]) if "markets" in keys else []}


# ---- pages --------------------------------------------------------------- #
@app.get("/")
def index():
    return _INDEX_PATH.read_text(encoding="utf-8")


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "live_mode": audits.live_mode(),
                    "keys": audits.key_status(), "pillars": audits.PILLARS,
                    "queue": jobs.stats(), "mail": mailer.status(),
                    "billing": billing.configured(), "plans": billing.catalogue()})


# ---- auth ---------------------------------------------------------------- #
@app.post("/api/auth/signup")
def signup():
    return auth.signup()


@app.post("/api/auth/login")
def login():
    return auth.login()


@app.post("/api/auth/logout")
def logout():
    return auth.logout()


@app.get("/api/auth/me")
def me():
    return auth.me()


@app.post("/api/auth/password")
def change_password():
    return auth.change_password()


@app.post("/api/auth/forgot")
def forgot_password():
    return auth.forgot_password()


@app.post("/api/auth/reset")
def reset_password():
    return auth.reset_password()


@app.post("/api/auth/delete")
def delete_account():
    return auth.delete_account()


# ---- sites (per user, plan-limited) -------------------------------------- #
@app.get("/api/sites")
@auth.login_required
def list_sites():
    u = auth.current_user()
    return jsonify([_site_json(s) for s in db.sites_for(u["id"])])


@app.post("/api/sites")
@auth.login_required
def add_site():
    u = auth.current_user()
    d = request.get_json(force=True, silent=True) or {}
    dom = (d.get("url") or "").strip()
    if not dom:
        return jsonify({"error": "url is required"}), 400
    if not billing.active(u):
        return _trial_over()
    if db.site_count(u["id"]) >= billing.effective_limit(u):
        return jsonify({"error": "Site limit reached for your plan", "limit": True}), 402
    kw = ",".join((d.get("keywords") or [])[:5]) if isinstance(d.get("keywords"), list) else (d.get("keywords") or "")
    mk = ",".join((d.get("markets") or [])[:6]) if isinstance(d.get("markets"), list) else (d.get("markets") or "")
    sid = db.add_site(u["id"], dom, (d.get("location") or "").strip(), kw, mk)
    return jsonify(_site_json(db.get_db().execute(
        "SELECT * FROM sites WHERE id=?", (sid,)).fetchone())), 201


@app.put("/api/sites/<sid>/targets")
@auth.login_required
def update_targets(sid):
    if not str(sid).isdigit():
        return jsonify({"error": "bad id"}), 400
    u = auth.current_user()
    d = request.get_json(force=True, silent=True) or {}
    kw = ",".join((d.get("keywords") or [])[:5]) if isinstance(d.get("keywords"), list) else (d.get("keywords") or "")
    mk = ",".join((d.get("markets") or [])[:6]) if isinstance(d.get("markets"), list) else (d.get("markets") or "")
    db.set_targets(int(sid), u["id"], kw, mk)
    row = db.site_by_id(int(sid))
    return jsonify(_site_json(row))


@app.put("/api/sites/<sid>")
@auth.login_required
def update_site(sid):
    """Rename a site (a friendly label) or correct its location."""
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    u = auth.current_user()
    d = request.get_json(force=True, silent=True) or {}
    if "label" in d:
        db.set_site_label(s["id"], u["id"], (d.get("label") or "").strip()[:60])
    if "location" in d:
        db.get_db().execute("UPDATE sites SET location = ? WHERE id = ? AND user_id = ?",
                            ((d.get("location") or "").strip()[:120], s["id"], u["id"]))
        db.get_db().commit()
    return jsonify(_site_json(db.site_by_id(s["id"])))


@app.get("/api/rankings/<sid>")
@auth.login_required
def rankings(sid):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    # A lapsed trial still sees the ranks it has; it just can't buy new ones.
    live = billing.active(auth.current_user())
    return jsonify(ranks.table(s, force=live and request.args.get("refresh") in ("1", "true"),
                               peek=not live or request.args.get("peek") in ("1", "true")))


@app.delete("/api/sites/<sid>")
@auth.login_required
def del_site(sid):
    u = auth.current_user()
    try:
        db.delete_site(u["id"], int(sid))
    except (ValueError, TypeError):
        pass
    return jsonify({"ok": True})


@app.get("/api/admin/users")
@auth.admin_required
def admin_users():
    return jsonify(db.all_users())


@app.get("/api/admin/user/<int:uid>")
@auth.admin_required
def admin_user(uid):
    u = db.user_by_id(uid)
    if not u:
        return jsonify({"error": "not found"}), 404
    return jsonify({"email": u["email"], "plan": u["plan"],
                    "admin": bool(u["is_admin"]), "sites": db.sites_with_latest(uid)})


@app.put("/api/admin/user/<int:uid>/plan")
@auth.admin_required
def admin_set_plan(uid):
    """Move an account between tiers by hand — comped accounts, refunds, support."""
    u = db.user_by_id(uid)
    if not u:
        return jsonify({"error": "not found"}), 404
    plan = ((request.get_json(force=True, silent=True) or {}).get("plan") or "").lower()
    if plan not in billing.PLANS:
        return jsonify({"error": "unknown plan", "plans": list(billing.PLANS)}), 400
    db.set_plan(uid, plan)
    return jsonify({"ok": True, "plan": plan})


@app.get("/api/admin/site/<int:sid>/audit")
@auth.admin_required
def admin_site_audit(sid):
    s = db.site_by_id(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    # Queued like any other scan, but off the site owner's allowance, and it
    # doesn't write to their score history — an admin looking is not a re-scan.
    jid = jobs.enqueue(auth.current_user(), None, s["domain"], s["location"] or "",
                       source="admin", limits=False)
    return _wait_for(jid)


# ---- audits (queued: scans run on background workers) --------------------- #
def _scan_request(d):
    """Validate a scan request body. Returns (payload, error_response)."""
    url = (d.get("url") or "").strip()
    if not url:
        return None, (jsonify({"error": "url is required"}), 400)
    site_id = None
    sid = d.get("site_id")
    if sid not in (None, ""):
        s = _owned_site(sid)
        if not s:
            return None, (jsonify({"error": "not found"}), 404)
        site_id = s["id"]
    return {"url": url, "loc": (d.get("location") or "").strip(),
            "deep": bool(d.get("deep")), "site_id": site_id}, None


def _enqueue(req, **kw):
    """Queue a validated scan. Returns (job_id, error_response)."""
    u = auth.current_user()
    try:
        return jobs.enqueue(u, req["site_id"], req["url"], req["loc"], deep=req["deep"], **kw), None
    except jobs.RateLimited as e:
        r = jsonify({"error": e.message, "rate_limited": True, "reason": e.reason,
                     "allowance": jobs.allowance(u)})
        r.status_code = 429
        if e.retry_after:
            r.headers["Retry-After"] = str(e.retry_after)
        return None, r


@app.post("/api/scan")
@auth.login_required
def scan_start():
    """Queue a scan and return straight away with a job id to poll."""
    req, err = _scan_request(request.get_json(force=True, silent=True) or {})
    if err:
        return err
    jid, err = _enqueue(req)
    if err:
        return err
    return jsonify(jobs.status(jid)), 202


@app.get("/api/scan/<jid>")
@auth.login_required
def scan_status(jid):
    if not str(jid).isdigit():
        return jsonify({"error": "bad id"}), 400
    st = jobs.status(int(jid), with_result=True)
    u = auth.current_user()
    if not st or st["user_id"] != u["id"]:
        return jsonify({"error": "not found"}), 404
    return jsonify(st)


@app.get("/api/scan/site/<sid>")
@auth.login_required
def scan_for_site(sid):
    """The newest job for a site, so a reloaded page can rejoin a running scan."""
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    deep = request.args.get("deep")
    return jsonify({"job": db.latest_job_for_site(
                        s["id"], deep=None if deep is None else deep in ("1", "true", "True")),
                    "allowance": jobs.allowance(auth.current_user())})


@app.get("/api/scan")
@auth.login_required
def scan_allowance():
    return jsonify({"allowance": jobs.allowance(auth.current_user()), "queue": jobs.stats()})


@app.post("/api/analyze")
@auth.login_required
def analyze():
    """Run a scan and wait for it — the blocking form of POST /api/scan.

    The work still happens on a worker thread, so the concurrency cap and rate
    limits apply. If the scan outlasts the wait budget you get a 202 and a job
    id to poll rather than a connection that times out mid-crawl.
    """
    req, err = _scan_request(request.get_json(force=True, silent=True) or {})
    if err:
        return err
    jid, err = _enqueue(req)
    if err:
        return err
    return _wait_for(jid)


def _queued_audit(location):
    """A runner that audits a URL on the scan queue and waits for the result."""
    u = auth.current_user()
    budget = [float(os.getenv("SCAN_WAIT_SECONDS", "110"))]

    def run(url):
        t0 = time.time()
        jid = jobs.enqueue(u, None, url, location, source="compare", limits=False)
        st = jobs.wait(jid, timeout=max(5.0, budget[0]))
        budget[0] -= time.time() - t0          # both audits share one budget
        return st["result"] if st and st["status"] == "done" else None

    return run


def _wait_for(jid):
    """Block on a queued job, or hand back a job id to poll if it runs long."""
    st = jobs.wait(jid, timeout=float(os.getenv("SCAN_WAIT_SECONDS", "110")))
    if st and st["status"] == "done":
        return jsonify(st["result"])
    if st and st["status"] == "error":
        return jsonify({"error": st["error"] or "The scan failed", "job_id": jid}), 502
    return jsonify(st), 202


# ---- Google connection (Search Console) ----------------------------------- #
@app.get("/api/google/login")
@auth.login_required
def google_login():
    if not googleapi.configured():
        return jsonify({"error": "Google is not configured — add GOOGLE_CLIENT_ID and "
                                 "GOOGLE_CLIENT_SECRET to .env"}), 400
    state = secrets.token_urlsafe(24)
    session["g_state"] = state
    return redirect(googleapi.auth_url(state))


@app.get("/api/google/callback")
def google_callback():
    u = auth.current_user()
    if not u:
        return redirect("/?google=login_required")
    if request.args.get("state") != session.pop("g_state", None):
        return redirect("/?google=error")
    code = request.args.get("code")
    if not code:
        return redirect("/?google=error")
    d = googleapi.exchange_code(code)
    if not d:
        return redirect("/?google=error")
    import time as _t
    exp = _t.time() + int(d.get("expires_in", 3600)) - 60
    db.save_google_tokens(u["id"], d["access_token"], d.get("refresh_token"), exp)
    return redirect("/?google=connected")


@app.get("/api/google/status")
@auth.login_required
def google_status():
    u = auth.current_user()
    return jsonify({"configured": googleapi.configured(),
                    "connected": googleapi.has_tokens(u["id"])})


@app.post("/api/google/disconnect")
@auth.login_required
def google_disconnect():
    u = auth.current_user()
    db.delete_google_tokens(u["id"])
    return jsonify({"ok": True})


@app.get("/api/competitors/<sid>")
@auth.login_required
def competitors_for(sid):
    s = _owned_site(sid)
    if s is None:
        return jsonify({"error": "not found"}), 404
    if not billing.active(auth.current_user()):
        return _trial_over()
    mks = _split(s["markets"])
    scope = (request.args.get("scope") or "world").strip().lower()
    if scope not in ("world", "country", "local"):
        scope = "world"
    gl = (request.args.get("country") or (mks[0] if mks else "")).strip().lower() or None
    place = (request.args.get("place") or s["location"] or "").strip() or None
    if scope == "local" and not place:
        return jsonify({"live": True, "scope": "local", "needsPlace": True,
                        "competitors": [], "keywords": _split(s["keywords"])})
    return jsonify(competitors.discover(
        engine.domain_name(s["domain"]), _split(s["keywords"]),
        gl=gl, location=place, scope=scope))


@app.get("/api/keywords/<sid>")
@auth.login_required
def suggest_keywords(sid):
    """Read target keywords off the site itself, so competitors work with no setup."""
    s = _owned_site(sid)
    if s is None:
        return jsonify({"error": "not found"}), 404
    jid, err = _enqueue({"site_id": None, "url": s["domain"], "loc": s["location"] or "",
                         "deep": request.args.get("deep") in ("1", "true", "True")},
                        task="keywords")
    if err:
        return err
    return _wait_for(jid)


@app.get("/api/competitors/<sid>/compare")
@auth.login_required
def competitor_compare(sid):
    s = _owned_site(sid)
    if s is None:
        return jsonify({"error": "not found"}), 404
    rival = (request.args.get("domain") or "").strip()
    if not rival:
        return jsonify({"error": "domain is required"}), 400
    # A comparison is two full audits; both go through the queue.
    out = competitors.compare(s["domain"], rival, s["location"],
                              run=_queued_audit(s["location"]))
    return jsonify(out), (202 if "error" in out and "still running" in out["error"] else 200)


@app.get("/api/traffic/<sid>")
@auth.login_required
def traffic(sid):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    uid = auth.current_user()["id"]
    if not googleapi.has_tokens(uid):
        return jsonify({"connected": False})
    return jsonify(googleapi.traffic_report(uid, engine.domain_name(s["domain"])))


@app.get("/api/history/<sid>")
@auth.login_required
def history(sid):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    return jsonify(db.scans_for(s["id"]))


# ---- rank history ----------------------------------------------------------- #
@app.get("/api/rankings/<sid>/history")
@auth.login_required
def ranking_history(sid):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    return jsonify(ranks.history(s, days=min(365, max(7, request.args.get("days", 90, type=int)))))


# ---- AI share of voice ------------------------------------------------------ #
def _visibility_gate():
    if not billing.allows(auth.current_user(), "visibility"):
        return jsonify({"error": "AI share of voice comes with every plan; your free trial has ended, so choose a plan to keep using it.", "upgrade": True}), 402
    return None


@app.get("/api/visibility/<sid>")
@auth.login_required
def visibility_get(sid):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    return _visibility_gate() or jsonify(visibility.report(s))


@app.put("/api/visibility/<sid>")
@auth.login_required
def visibility_put(sid):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    gate = _visibility_gate()
    if gate:
        return gate
    d = request.get_json(force=True, silent=True) or {}
    prompts = []
    for p in d.get("prompts") or []:
        p = str(p).strip()[:300]
        if p and p not in prompts:
            prompts.append(p)
    rivals = [str(r).strip()[:60] for r in (d.get("rivals") or []) if str(r).strip()]
    db.set_ai_prompts(s["id"], prompts[:visibility.MAX_PROMPTS])
    db.set_ai_targets(s["id"], str(d.get("brand") or "").strip()[:60],
                      ",".join(rivals[:visibility.MAX_RIVALS]))
    return jsonify(visibility.report(db.site_by_id(s["id"])))


@app.post("/api/visibility/<sid>/run")
@auth.login_required
def visibility_run(sid):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    gate = _visibility_gate()
    if gate:
        return gate
    if not db.ai_prompts(s["id"]):
        return jsonify({"error": "Add at least one prompt to track first."}), 400
    if not visibility.engines_live():
        return jsonify({"error": "No AI engine keys are set — add ANTHROPIC_API_KEY, "
                                 "OPENAI_API_KEY, PERPLEXITY_API_KEY or GOOGLE_API_KEY."}), 400
    jid, err = _enqueue({"site_id": s["id"], "url": s["domain"], "loc": "", "deep": False},
                        task="visibility")
    if err:
        return err
    return jsonify(jobs.status(jid)), 202


# ---- research data (DataForSEO) --------------------------------------------- #
def _research(fn, *args):
    u = auth.current_user()
    if not billing.allows(u, "research"):
        return jsonify({"error": "Research comes with every plan; your free trial has ended, so choose a plan to keep using it.",
                        "upgrade": True}), 402
    try:
        out = fn(u, *args)
    except dataforseo.ResearchError as e:
        return jsonify({"error": str(e), "configured": dataforseo.configured(),
                        "allowance": dataforseo.allowance(u)}), 400
    out["allowance"] = dataforseo.allowance(u)
    return jsonify(out)


@app.get("/api/research/status")
@auth.login_required
def research_status():
    u = auth.current_user()
    return jsonify({"configured": dataforseo.configured(),
                    "allowed": billing.allows(u, "research"),
                    "allowance": dataforseo.allowance(u),
                    "countries": [[k, v[0]] for k, v in dataforseo.COUNTRIES.items()]})


@app.get("/api/research/keywords")
@auth.login_required
def research_keywords():
    return _research(dataforseo.keyword_research, request.args.get("q", ""),
                     request.args.get("country", "us"))


@app.get("/api/research/domain")
@auth.login_required
def research_domain():
    return _research(dataforseo.domain_overview, request.args.get("target", ""),
                     request.args.get("country", "us"))


@app.get("/api/research/backlinks")
@auth.login_required
def research_backlinks():
    return _research(dataforseo.backlinks, request.args.get("target", ""))


@app.get("/api/audit/<pillar>")
@auth.login_required
def audit(pillar):
    if pillar not in audits.PILLARS:
        return jsonify({"error": "unknown pillar", "pillars": audits.PILLARS}), 404
    url = (request.args.get("url") or "").strip()
    if not url:
        return jsonify({"error": "url is required"}), 400
    jid, err = _enqueue({"site_id": None, "url": url,
                         "loc": (request.args.get("location") or "").strip(),
                         "deep": False}, pillar=pillar)
    if err:
        return err
    return _wait_for(jid)


# ---- billing ------------------------------------------------------------- #
@app.post("/api/billing/checkout")
def checkout():
    return billing.checkout()


@app.post("/api/billing/portal")
@auth.login_required
def billing_portal():
    return billing.portal()


@app.get("/api/billing/plans")
def billing_plans():
    return jsonify({"plans": billing.catalogue(), "live": billing.configured(),
                    "contact": billing.contact_email(), "trial_days": billing.TRIAL_DAYS})


def _trial_over():
    return jsonify({"error": "Your free trial has ended. Choose a plan to keep going.",
                    "upgrade": True, "trial_ended": True}), 402


@app.get("/api/checks")
def check_catalogue():
    """Public: the check list the landing page lets visitors browse."""
    return jsonify(audits.catalogue())


@app.post("/api/billing/webhook")
def webhook():
    return billing.webhook()


# ---- reports, exports and share links ------------------------------------- #
def _base_url():
    return (os.getenv("APP_URL") or request.host_url).rstrip("/")


def _brand_for(user):
    """A user's branding, but only if their plan actually includes white-label."""
    if not user or not billing.allows(user, "whitelabel"):
        return None
    b = db.get_brand(user["id"])
    return b if b.get("enabled") else None


def _csv(text, filename):
    return Response(text, mimetype="text/csv; charset=utf-8", headers={
        "Content-Disposition": 'attachment; filename="%s"' % filename})


def _report_or_404(site):
    """(result, scanned_at, error) — the error explains why there is no report."""
    result, when = reports.load(site["id"])
    if not result:
        return None, None, (jsonify({
            "error": "No finished scan to report on yet. Run a scan first — reports "
                     "are built from the audit that actually ran.",
            "needs_scan": True}), 404)
    return result, when, None


@app.get("/api/report/<sid>")
@auth.login_required
def report_meta(sid):
    """What the Report tab shows before you export anything."""
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    u = auth.current_user()
    result, when = reports.load(s["id"])
    body = {"ready": bool(result), "scanned_at": when,
            "can_share": billing.allows(u, "share"),
            "can_brand": billing.allows(u, "whitelabel"),
            "brand_on": bool(_brand_for(u)),
            "shares": [reports.share_state(r) for r in db.shares_for_site(s["id"])],
            "base_url": _base_url()}
    if result:
        body.update({"combined": result.get("combined"),
                     "counts": reports.counts(result),
                     "issues": len(reports.issues(result)),
                     "pages": result.get("pages_crawled"),
                     "deep": bool(result.get("deep"))})
    return jsonify(body)


@app.get("/api/report/<sid>/view")
@auth.login_required
def report_view(sid):
    """The printable report for a site the caller owns."""
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    result, when, err = _report_or_404(s)
    if err:
        return err
    return Response(reports.report_html(
        dict(s), result, scanned_at=when, brand=_brand_for(auth.current_user()),
        history=db.scans_for(s["id"]), base_url=_base_url()), mimetype="text/html")


@app.get("/api/report/<sid>/csv")
@auth.login_required
def report_csv(sid):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    dom = engine.domain_name(s["domain"]) or "site"
    if (request.args.get("kind") or "checks").lower() == "history":
        return _csv(reports.csv_history(db.scans_for(s["id"], limit=365), dom),
                    "%s-score-history.csv" % dom)
    result, _when, err = _report_or_404(s)
    if err:
        return err
    return _csv(reports.csv_checks(result, dom), "%s-audit.csv" % dom)


@app.post("/api/report/<sid>/share")
@auth.login_required
def report_share(sid):
    """Mint a read-only link to this site's latest report."""
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    u = auth.current_user()
    if not billing.allows(u, "share"):
        return jsonify({"error": "Share links come with every plan; your free trial has ended, so choose a plan to keep using them.",
                        "upgrade": True}), 402
    result, _when = reports.load(s["id"])
    if not result:
        return jsonify({"error": "Run a scan first — there is nothing to share yet.",
                        "needs_scan": True}), 400
    ttl = (request.get_json(force=True, silent=True) or {}).get("expires", "30")
    token = reports.create_share(u["id"], s["id"], ttl)
    return jsonify({"token": token, "url": reports.share_url(_base_url(), token),
                    "shares": [reports.share_state(r)
                               for r in db.shares_for_site(s["id"])]}), 201


@app.delete("/api/report/<sid>/share/<token>")
@auth.login_required
def report_unshare(sid, token):
    s = _owned_site(sid)
    if not s:
        return jsonify({"error": "not found"}), 404
    db.revoke_share(auth.current_user()["id"], token)
    return jsonify({"shares": [reports.share_state(r)
                               for r in db.shares_for_site(s["id"])]})


@app.get("/r/<token>")
def shared_report(token):
    """The public face of a share link — no login, no app, just the report."""
    site, owner = reports.resolve_share(token)
    if not site:
        return Response(_SHARE_GONE % {"reason": {
            "expired": "This report link has expired.",
            "revoked": "This report link was turned off by its owner.",
        }.get(owner, "This report link is not valid.")},
            status=404, mimetype="text/html")
    result, when = reports.load(site["id"])
    if not result:
        return Response(_SHARE_GONE % {"reason": "This report has no scan behind it yet."},
                        status=404, mimetype="text/html")
    db.count_share_view(token)
    return Response(reports.report_html(
        dict(site), result, scanned_at=when, brand=_brand_for(db.user_by_id(owner)),
        history=db.scans_for(site["id"]), shared=True, base_url=_base_url()),
        mimetype="text/html")


_SHARE_GONE = """<!doctype html><meta charset="utf-8"><title>Report unavailable</title>
<div style="font:400 15px/1.6 -apple-system,Segoe UI,sans-serif;color:#16142B;background:#F5F5FA;
min-height:100vh;display:grid;place-items:center;padding:24px;margin:0">
<div style="background:#fff;border:1px solid #E8E9E4;border-radius:16px;padding:34px 38px;
max-width:420px;text-align:center">
<div style="width:40px;height:40px;border-radius:11px;background:linear-gradient(135deg,#5B5BD6,#8B5CF6);margin:0 auto 16px"></div>
<h1 style="font-size:19px;margin:0 0 8px">Report unavailable</h1>
<p style="color:#71757F;margin:0">%(reason)s Ask whoever sent it for a fresh link.</p>
</div></div>"""


# ---- white-label branding -------------------------------------------------- #
@app.get("/api/brand")
@auth.login_required
def get_brand():
    u = auth.current_user()
    b = db.get_brand(u["id"])
    b["allowed"] = billing.allows(u, "whitelabel")
    return jsonify(b)


@app.put("/api/brand")
@auth.login_required
def put_brand():
    u = auth.current_user()
    if not billing.allows(u, "whitelabel"):
        return jsonify({"error": "White-label reports are part of the Growth plan.",
                        "upgrade": True}), 402
    d = request.get_json(force=True, silent=True) or {}
    color = (d.get("color") or "").strip()
    if color and not re.fullmatch(r"#[0-9A-Fa-f]{6}", color):
        return jsonify({"error": "Colour must be a hex value like #5B5BD6"}), 400
    logo = (d.get("logo_url") or "").strip()
    if logo and not logo.startswith(("https://", "http://", "data:image/")):
        return jsonify({"error": "Logo must be an image URL starting https://"}), 400
    b = db.save_brand(u["id"], bool(d.get("enabled")),
                      name=(d.get("name") or "").strip()[:60], color=color,
                      logo_url=logo[:500], footer=(d.get("footer") or "").strip()[:300],
                      reply_to=(d.get("reply_to") or "").strip()[:120])
    b["allowed"] = True
    return jsonify(b)


# ---- email alerts ---------------------------------------------------------- #
@app.get("/api/alerts")
@auth.login_required
def get_alerts():
    return jsonify(alerts.status(auth.current_user()))


@app.put("/api/alerts")
@auth.login_required
def put_alerts():
    u = auth.current_user()
    if not billing.allows(u, "alerts"):
        return jsonify({"error": "Email alerts come with every plan; your free trial has ended, so choose a plan to keep using them.", "upgrade": True}), 402
    d = request.get_json(force=True, silent=True) or {}
    db.save_alerts(u["id"], (d.get("to_addr") or "").strip()[:120],
                   bool(d.get("weekly")), bool(d.get("on_drop")),
                   d.get("drop_points") or 5)
    return jsonify(alerts.status(u))


@app.post("/api/alerts/test")
@auth.login_required
def test_alert():
    u = auth.current_user()
    if not billing.allows(u, "alerts"):
        return jsonify({"error": "Email alerts come with every plan; your free trial has ended, so choose a plan to keep using them.", "upgrade": True}), 402
    if not mailer.configured():
        return jsonify({"error": "This server can't send email yet. Set SMTP_HOST "
                                 "and MAIL_FROM in .env.", "mail_off": True}), 503
    ok, err = alerts.send_test(u, _base_url())
    if not ok:
        return jsonify({"error": err or "The message could not be sent"}), 502
    return jsonify({"ok": True,
                    "sent_to": db.get_alerts(u["id"])["to_addr"] or u["email"]})


if __name__ == "__main__":
    debug = os.getenv("FLASK_DEBUG", "0") in ("1", "true", "True")
    port = int(os.getenv("PORT", "5000"))
    print("SAGEO -> http://localhost:%d   (live_mode=%s, debug=%s)" % (port, audits.live_mode(), debug))
    if debug:
        app.run(host="0.0.0.0", port=port, debug=True, threaded=True)
    else:
        try:
            from waitress import serve
            threads = int(os.getenv("THREADS", "16"))
            print("Serving with waitress (production server, %d threads). Set FLASK_DEBUG=1 in .env for development mode." % threads)
            serve(app, host="0.0.0.0", port=port, threads=threads)
        except ImportError:
            app.run(host="0.0.0.0", port=port, debug=False, threaded=True)