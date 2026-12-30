"""
SAGEO alerts — the email that makes tracking worth paying for.

Two kinds, both driven off the score history the nightly pass writes:

    drop   a site's combined score fell by at least N points since the last
           recorded day. Sent the moment the nightly backlog has drained.
    weekly a Monday digest of every site: score, change over the week, and
           what is failing.

Alerts fire from real recorded scores, never from a scan that hasn't finished:
the scheduler waits for the nightly queue to empty before comparing, so a site
part-way through a re-scan is not reported as having collapsed.

Nothing is sent unless SMTP is configured (see mailer) and the account is on a
plan that includes alerts.
"""
import datetime
import traceback

from . import billing, db, mailer

WEEKLY_WEEKDAY = 0        # Monday


def _sites(user_id):
    return db.sites_for(user_id)


def _brand(user_id, user):
    """White-label the email too, if the plan allows it and it's switched on."""
    if not billing.allows(user, "whitelabel"):
        return None
    b = db.get_brand(user_id)
    return b if b.get("enabled") else None


def _to_addr(pref, user):
    return (pref.get("to_addr") or "").strip() or user["email"]


def _sender(brand):
    """(display name, reply-to) — a client should never see "SAGEO" on an
    Growth account's mail, subject line included."""
    b = brand or {}
    return (b.get("name") or None), (b.get("reply_to") or None)


def _row(label, value, sub=""):
    return ('<tr><td style="padding:9px 0;border-top:1px solid #F0F1EC">'
            '<b style="font-size:13.5px">%s</b>%s</td>'
            '<td style="padding:9px 0;border-top:1px solid #F0F1EC;text-align:right;'
            'white-space:nowrap">%s</td></tr>'
            % (label, ('<div style="color:#71757F;font-size:12px">%s</div>' % sub) if sub else "",
               value))


def _delta_html(d):
    if d > 0:
        return '<span style="color:#12A36B;font-weight:600">+%d</span>' % d
    if d < 0:
        return '<span style="color:#E0524C;font-weight:600">%d</span>' % d
    return '<span style="color:#71757F">no change</span>'


# --------------------------------------------------------------------------- #
#  Score drops                                                               #
# --------------------------------------------------------------------------- #
def find_drops(user_id, threshold):
    """Sites whose combined score fell by >= threshold since the previous day."""
    out = []
    for s in _sites(user_id):
        rows = db.two_latest_scans(s["id"])
        if len(rows) < 2:
            continue
        now, prev = rows[0], rows[1]
        if now["combined"] is None or prev["combined"] is None:
            continue
        drop = prev["combined"] - now["combined"]
        if drop >= threshold:
            worst = []
            for k in ("seo", "aeo", "geo", "ai"):
                if now[k] is not None and prev[k] is not None and prev[k] > now[k]:
                    worst.append((k.upper(), prev[k] - now[k], now[k]))
            worst.sort(key=lambda x: -x[1])
            out.append({"site": s, "now": now["combined"], "prev": prev["combined"],
                        "drop": drop, "day": now["day"], "pillars": worst[:3],
                        "fails": now["fails"], "warns": now["warns"]})
    return out


def send_drop_alert(user, pref, drops, base_url):
    brand = _brand(user["id"], user)
    n = len(drops)
    rows = "".join(
        _row(d["site"]["domain"],
             "%d <span style='color:#71757F'>/100</span> &nbsp; %s"
             % (d["now"], _delta_html(-d["drop"])),
             "was %d · %s" % (d["prev"],
                              ", ".join("%s −%d" % (p[0], p[1]) for p in d["pillars"])
                              or "across the board"))
        for d in drops)
    body = ("<p>%s dropped since the last scan.</p>"
            "<table style='width:100%%;border-collapse:collapse'>%s</table>"
            % ("One site" if n == 1 else "%d sites" % n, rows))
    subject = ("%s dropped %d points" % (drops[0]["site"]["domain"], drops[0]["drop"])
               if n == 1 else "%d sites dropped in visibility" % n)
    name, reply = _sender(brand)
    html = mailer.layout("Visibility dropped", body, brand=brand,
                         cta="Open the dashboard", cta_url=base_url or None)
    return mailer.send(_to_addr(pref, user), subject, html, user_id=user["id"],
                       kind="drop", reply_to=reply, from_name=name)


# --------------------------------------------------------------------------- #
#  Weekly digest                                                             #
# --------------------------------------------------------------------------- #
def weekly_body(user_id):
    """(rows_html, tracked, moved) for a week's digest, or (None, 0, 0) if empty."""
    rows, tracked, moved = [], 0, 0
    for s in _sites(user_id):
        hist = db.scans_for(s["id"], limit=8)
        if not hist:
            continue
        tracked += 1
        last = hist[-1]
        first = hist[0]
        delta = (last["combined"] or 0) - (first["combined"] or 0)
        if delta:
            moved += 1
        rows.append(_row(
            s["domain"],
            "%s <span style='color:#71757F'>/100</span> &nbsp; %s"
            % (last["combined"], _delta_html(delta)),
            "%d failing · %d warnings · %d day%s of history"
            % (last["fails"] or 0, last["warns"] or 0, len(hist),
               "" if len(hist) == 1 else "s")))
    if not rows:
        return None, 0, 0
    return ("<table style='width:100%%;border-collapse:collapse'>%s</table>"
            % "".join(rows)), tracked, moved


def send_weekly(user, pref, base_url):
    body, tracked, moved = weekly_body(user["id"])
    if not body:
        return False, "no history yet"
    brand = _brand(user["id"], user)
    intro = ("<p>Where your %d tracked site%s stand%s this week%s.</p>"
             % (tracked, "" if tracked == 1 else "s", "s" if tracked == 1 else "",
                (" — %d moved" % moved) if moved else " — nothing moved"))
    html = mailer.layout("Your weekly visibility digest", intro + body, brand=brand,
                         cta="Open the dashboard", cta_url=base_url or None)
    name, reply = _sender(brand)
    ok, err = mailer.send(_to_addr(pref, user),
                          "Weekly visibility digest — %d site%s"
                          % (tracked, "" if tracked == 1 else "s"),
                          html, user_id=user["id"], kind="weekly",
                          reply_to=reply, from_name=name)
    if ok:
        db.mark_weekly_sent(user["id"], datetime.date.today().isoformat())
    return ok, err


# --------------------------------------------------------------------------- #
#  The pass the scheduler runs                                               #
# --------------------------------------------------------------------------- #
def _weekly_due(pref, today):
    if not pref.get("weekly"):
        return False
    if today.weekday() != WEEKLY_WEEKDAY:
        return False
    last = pref.get("last_weekly")
    return not last or (today - datetime.date.fromisoformat(last)).days >= 6


def run_pass(base_url=""):
    """Send every alert that is due right now. Returns a count per kind."""
    sent = {"drop": 0, "weekly": 0, "skipped": 0}
    if not mailer.configured():
        return sent
    today = datetime.date.today()
    for pref in db.users_wanting_alerts():
        user = db.user_by_id(pref["user_id"])
        if not user:
            continue
        if not billing.allows(user, "alerts"):
            sent["skipped"] += 1
            continue
        try:
            if pref.get("on_drop"):
                drops = find_drops(user["id"], int(pref.get("drop_points") or 5))
                if drops and send_drop_alert(user, pref, drops, base_url)[0]:
                    sent["drop"] += 1
            if _weekly_due(pref, today) and send_weekly(user, pref, base_url)[0]:
                sent["weekly"] += 1
        except Exception:            # one bad account must not stop the rest
            traceback.print_exc()
    return sent


def send_test(user, base_url=""):
    """The 'Send me a test' button in Settings — proves delivery end to end."""
    pref = db.get_alerts(user["id"])
    brand = _brand(user["id"], user)
    body, tracked, _ = weekly_body(user["id"])
    if not body:
        body = ("<p>Alerts are wired up correctly. Once a site has two days of "
                "score history, this email will show where each one stands and "
                "what moved.</p>")
    name, reply = _sender(brand)
    who = name or "SAGEO"
    html = mailer.layout("Test alert from %s" % who, body, brand=brand,
                         cta="Open the dashboard", cta_url=base_url or None,
                         footer="This was a test you asked for in Settings.")
    return mailer.send(_to_addr(pref, user), "%s test alert" % who, html,
                       user_id=user["id"], kind="test",
                       reply_to=reply, from_name=name)


def status(user):
    """What Settings needs to explain the current alert state honestly."""
    pref = db.get_alerts(user["id"])
    pref["mail"] = mailer.status()
    pref["allowed"] = billing.allows(user, "alerts")
    pref["default_to"] = user["email"]
    pref["recent"] = db.recent_emails(user["id"], 8)
    pref["scheduled"] = None
    return pref
