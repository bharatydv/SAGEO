"""
SAGEO reports — turn a stored scan into something you can hand to someone else.

Three shapes of the same audit:

    csv_checks()   every check as a row, for a spreadsheet
    csv_history()  the daily score series
    report_html()  a standalone, print-ready page (Ctrl-P -> PDF, no library)

The report is deliberately dependency-free HTML rather than a generated PDF:
a browser's own print engine already does pagination, fonts and page breaks
well, and shipping reportlab/wkhtmltopdf for it would add a binary dependency
to a project whose whole install is four pip packages. The same page is what a
share link serves, so a client sees exactly what the owner printed.

Reports read the scan that actually ran. If the last scan's result has already
been pruned (SCAN_JOB_KEEP_DAYS), there is no report — never a rebuilt guess.
"""
import csv
import datetime
import html
import io
import json

from . import db

PILLARS = ["seo", "aeo", "geo", "ai"]
STATUS_LABEL = {"pass": "Pass", "warn": "Warning", "fail": "Fail",
                "na": "N/A", "nd": "Not measured"}
PILLAR_COLOR = {"seo": "#2563EB", "aeo": "#EA580C", "geo": "#C026D3", "ai": "#0D9488"}


# --------------------------------------------------------------------------- #
#  Loading                                                                    #
# --------------------------------------------------------------------------- #
def load(site_id):
    """(result, scanned_at) for a site's newest finished scan, or (None, None)."""
    row = db.latest_result_for_site(site_id)
    if not row:
        return None, None
    try:
        return json.loads(row["result"]), row["finished_at"]
    except (ValueError, TypeError):
        return None, None


def counts(result):
    """pass / warn / fail / not-measured totals across every pillar."""
    out = {"pass": 0, "warn": 0, "fail": 0, "na": 0, "nd": 0}
    for p in result.get("pillars", {}).values():
        for c in p.get("cats", []):
            for ch in c.get("checks", []):
                out[ch.get("s", "nd")] = out.get(ch.get("s", "nd"), 0) + 1
    out["graded"] = out["pass"] + out["warn"] + out["fail"]
    return out


def issues(result, limit=None):
    """Every failing or warning check, worst first, with its pillar."""
    rows = []
    for key in PILLARS:
        p = result.get("pillars", {}).get(key)
        if not p:
            continue
        for c in p.get("cats", []):
            for ch in c.get("checks", []):
                if ch.get("s") in ("fail", "warn"):
                    rows.append({"pillar": key, "pillar_name": p.get("name", key.upper()),
                                 "category": c.get("name", ""), "check": ch.get("n", ""),
                                 "status": ch.get("s"), "detail": ch.get("d", ""),
                                 "fix": ch.get("fix", "")})
    rows.sort(key=lambda r: (r["status"] != "fail", r["pillar"]))
    return rows[:limit] if limit else rows


# --------------------------------------------------------------------------- #
#  CSV                                                                        #
# --------------------------------------------------------------------------- #
def csv_checks(result, site_domain=""):
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(["Site", "Pillar", "Pillar score", "Category", "Category score",
                "Check", "Status", "What we found", "How to fix"])
    for key in PILLARS:
        p = result.get("pillars", {}).get(key)
        if not p:
            continue
        for c in p.get("cats", []):
            for ch in c.get("checks", []):
                w.writerow([site_domain, p.get("name", key.upper()), p.get("overall", ""),
                            c.get("name", ""),
                            "" if c.get("score") is None else c.get("score"),
                            ch.get("n", ""), STATUS_LABEL.get(ch.get("s"), ch.get("s", "")),
                            ch.get("d", ""), ch.get("fix", "")])
    return buf.getvalue()


def csv_history(rows, site_domain=""):
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(["Site", "Day", "Combined", "SEO", "AEO", "GEO", "AI Search",
                "Failing checks", "Warnings"])
    for r in rows:
        w.writerow([site_domain, r.get("day", ""), r.get("combined", ""), r.get("seo", ""),
                    r.get("aeo", ""), r.get("geo", ""), r.get("ai", ""),
                    r.get("fails", ""), r.get("warns", "")])
    return buf.getvalue()


# --------------------------------------------------------------------------- #
#  Print-ready HTML report                                                    #
# --------------------------------------------------------------------------- #
def _e(s):
    return html.escape(str(s or ""))


def _ring(score, size=112):
    if score is None:
        return ""
    r = size / 2 - 8
    circ = 2 * 3.14159265 * r
    off = circ * (1 - score / 100.0)
    col = "#16A34A" if score >= 70 else "#D97706" if score >= 45 else "#DC2626"
    c = size / 2
    return (
        '<div class="ring" style="width:%dpx;height:%dpx">'
        '<svg width="%d" height="%d"><circle cx="%.1f" cy="%.1f" r="%.1f" fill="none" '
        'stroke="#EEF0EC" stroke-width="10"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="none" '
        'stroke="%s" stroke-width="10" stroke-linecap="round" stroke-dasharray="%.1f" '
        'stroke-dashoffset="%.1f" transform="rotate(-90 %.1f %.1f)"/></svg>'
        '<div class="ring-l"><b>%d</b><span>/100</span></div></div>'
        % (size, size, size, size, c, c, r, c, c, r, col, circ, off, c, c, score))


def _brand_head(brand, fallback_title):
    b = brand or {}
    if b.get("enabled"):
        name = b.get("name") or fallback_title
        if b.get("logo_url"):
            return '<img class="logo" src="%s" alt="%s">' % (_e(b["logo_url"]), _e(name))
        return '<div class="wordmark">%s</div>' % _e(name)
    return ('<div class="wordmark"><span class="dot"></span>SAGEO</div>')


def report_html(site, result, scanned_at=None, brand=None, history=None,
                shared=False, base_url=""):
    """A complete, standalone report page. No JS, no external assets bar fonts."""
    b = brand or {}
    accent = (b.get("color") or "#5B5BD6") if b.get("enabled") else "#5B5BD6"
    brand_name = (b.get("name") or "SAGEO") if b.get("enabled") else "SAGEO"
    dom = site.get("domain") or site.get("dom") or ""
    label = site.get("label") or ""
    cnt = counts(result)
    combined = result.get("combined")
    when = (scanned_at or "")[:16].replace("T", " ") or \
        datetime.date.today().isoformat()
    pages = result.get("pages_crawled") or 1
    total = result.get("pages_total") or pages

    # Pillar summary cards
    cards = []
    for key in PILLARS:
        p = result.get("pillars", {}).get(key)
        if not p:
            continue
        pc = {"pass": 0, "warn": 0, "fail": 0, "nd": 0}
        for c in p.get("cats", []):
            for ch in c.get("checks", []):
                if ch.get("s") in pc:
                    pc[ch["s"]] += 1
        cards.append(
            '<div class="pcard"><div class="pc-h"><span class="ptag" style="background:%s">'
            '%s</span><b>%s<small>/100</small></b></div><div class="bar"><i style="width:%d%%;'
            'background:%s"></i></div><div class="pc-c">%d failed · %d warnings · %d ok%s</div>'
            '<div class="pc-s">%s</div></div>'
            % (PILLAR_COLOR.get(key, accent), _e(p.get("name", key.upper())),
               p.get("overall", 0), p.get("overall", 0), PILLAR_COLOR.get(key, accent),
               pc["fail"], pc["warn"], pc["pass"],
               (" · %d not measured" % pc["nd"]) if pc["nd"] else "",
               _e(p.get("sub", ""))))

    # Priority fixes
    iss = issues(result)
    fails = [i for i in iss if i["status"] == "fail"]
    top = (fails or iss)[:12]
    prio = "".join(
        '<div class="fix"><div class="fx-h"><span class="ptag sm" style="background:%s">%s</span>'
        '<span class="fx-n">%s</span><span class="badge b-%s">%s</span></div>'
        '<div class="fx-d">%s</div>%s</div>'
        % (PILLAR_COLOR.get(i["pillar"], accent), _e(i["pillar_name"]), _e(i["check"]),
           i["status"], STATUS_LABEL[i["status"]], _e(i["detail"]),
           ('<div class="fx-f"><b>Fix:</b> %s</div>' % _e(i["fix"])) if i["fix"] else "")
        for i in top) or '<p class="muted">Nothing failing or warning — every graded check passed.</p>'

    # Full checklist, by pillar and category
    detail = []
    for key in PILLARS:
        p = result.get("pillars", {}).get(key)
        if not p:
            continue
        detail.append('<h2 class="ph" style="border-color:%s">%s — %s/100</h2>'
                      % (PILLAR_COLOR.get(key, accent), _e(p.get("name", key.upper())),
                         p.get("overall", 0)))
        for c in p.get("cats", []):
            score = "n/m" if c.get("score") is None else "%d/100" % c["score"]
            rows = "".join(
                '<tr><td class="st"><span class="badge b-%s">%s</span></td>'
                '<td class="ck"><b>%s</b><span>%s</span>%s</td></tr>'
                % (ch.get("s"), STATUS_LABEL.get(ch.get("s"), "?"), _e(ch.get("n")),
                   _e(ch.get("d")),
                   ('<i>Fix: %s</i>' % _e(ch.get("fix"))) if ch.get("fix") and
                   ch.get("s") in ("fail", "warn") else "")
                for ch in c.get("checks", []))
            detail.append('<div class="cat"><div class="cat-h"><b>%s</b><span>%s</span></div>'
                          '<table class="ctbl">%s</table></div>'
                          % (_e(c.get("name")), score, rows))

    # Score history sparkline
    hist = ""
    pts = [r["combined"] for r in (history or []) if r.get("combined") is not None]
    if len(pts) > 1:
        mx, mn = max(pts), min(pts)
        rg = (mx - mn) or 1
        step = 560.0 / (len(pts) - 1)
        path = " ".join("%s%.1f,%.1f" % ("M" if i == 0 else "L", i * step,
                                         70 - ((v - mn) / rg) * 56)
                        for i, v in enumerate(pts))
        hist = ('<div class="block"><h2>Score history</h2><p class="muted">Combined score, '
                'last %d recorded day%s — from %d to %d.</p>'
                '<svg class="spark" viewBox="0 0 560 80" preserveAspectRatio="none">'
                '<path d="%s" fill="none" stroke="%s" stroke-width="2.5" '
                'stroke-linecap="round"/></svg></div>'
                % (len(pts), "" if len(pts) == 1 else "s", pts[0], pts[-1], path, accent))

    footer_note = (b.get("footer") if b.get("enabled") else "") or (
        "Report generated by SAGEO — every check is measured live against the site, "
        "or reported as not measured.")
    shared_note = ('<div class="sharednote">Read-only report shared by the owner of '
                   '%s.</div>' % _e(dom)) if shared else ""

    return TEMPLATE % {
        "title": "%s — visibility report" % _e(dom),
        "accent": accent,
        "brandhead": _brand_head(brand, brand_name),
        "dom": _e(dom),
        "label": ('<div class="sublabel">%s</div>' % _e(label)) if label else "",
        "loc": _e(site.get("location") or ""),
        "when": _e(when),
        "pages": "%d of %d pages crawled" % (pages, total) if total > pages
                 else "%d page%s crawled" % (pages, "" if pages == 1 else "s"),
        "ring": _ring(combined),
        "graded": cnt["graded"],
        "passed": cnt["pass"],
        "warned": cnt["warn"],
        "failed": cnt["fail"],
        "notmeasured": cnt["nd"],
        "cards": "".join(cards),
        "priority": prio,
        "prio_count": len(fails) or len(iss),
        "history": hist,
        "detail": "".join(detail),
        "footer": _e(footer_note),
        "shared": shared_note,
        "printnote": "" if shared else
        '<button class="printbtn" onclick="window.print()">Print / Save as PDF</button>',
    }


TEMPLATE = """<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(title)s</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--acc:%(accent)s;--ink:#16142B;--muted:#646179;--line:#E5E3EF;--line2:#EFEEF6}
body{font:400 13.5px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,sans-serif;
color:var(--ink);background:#F6F7F5;padding:28px 16px}
.page{max-width:840px;margin:0 auto;background:#fff;border:1px solid var(--line);
border-radius:16px;padding:38px 42px}
.top{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;
border-bottom:1px solid var(--line);padding-bottom:20px;margin-bottom:26px}
.wordmark{font:600 19px/1 "Segoe UI",sans-serif;display:flex;align-items:center;gap:8px}
.wordmark .dot{width:11px;height:11px;border-radius:50%%;background:var(--acc);display:inline-block}
.logo{max-height:38px;max-width:200px}
.meta{text-align:right;font-size:11.5px;color:var(--muted);line-height:1.7}
.hero{display:flex;align-items:center;gap:28px;margin-bottom:28px;flex-wrap:wrap}
.ring{position:relative;flex:none}
.ring-l{position:absolute;inset:0;display:grid;place-content:center;text-align:center;line-height:1.1}
.ring-l b{font-size:30px;font-weight:600;display:block}
.ring-l span{font-size:10.5px;color:var(--muted)}
h1{font:600 25px/1.2 "Segoe UI",sans-serif;letter-spacing:-.01em}
.sublabel{font-size:13px;color:var(--muted);margin-top:2px}
.hero-s{font-size:13px;color:var(--muted);margin-top:7px}
.sumrow{display:flex;gap:9px;margin-top:14px;flex-wrap:wrap}
.pill{font-size:11.5px;font-weight:600;padding:5px 11px;border-radius:20px;background:#F1F2EE}
.pill.p{background:#E3F5E9;color:#15803D}.pill.w{background:#FDF1DC;color:#92400E}
.pill.f{background:#FBE9E8;color:#B23A35}.pill.n{background:#F1F2EE;color:#7C8079}
h2{font:600 15.5px/1.3 "Segoe UI",sans-serif;margin-bottom:12px}
.block{margin-bottom:30px}
.muted{color:var(--muted);font-size:12.5px}
.pgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.pcard{border:1px solid var(--line);border-radius:13px;padding:15px 16px}
.pc-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:9px}
.pc-h b{font-size:21px;font-weight:600}.pc-h small{font-size:11.5px;color:var(--muted);font-weight:400}
.ptag{font-size:10px;font-weight:700;color:#fff;padding:3px 9px;border-radius:5px;letter-spacing:.03em}
.ptag.sm{font-size:9px;padding:2px 7px}
.bar{height:7px;border-radius:5px;background:var(--line2);overflow:hidden;margin-bottom:9px}
.bar i{display:block;height:100%%}
.pc-c{font-size:11.5px;color:var(--muted);font-weight:500}
.pc-s{font-size:11.5px;color:var(--muted);margin-top:5px}
.fix{border-top:1px solid var(--line2);padding:13px 0}
.fix:first-of-type{border-top:none}
.fx-h{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.fx-n{font-size:13.5px;font-weight:600}
.fx-d{font-size:12.5px;color:var(--muted);margin-top:4px}
.fx-f{font-size:12.5px;background:#F4F8F5;border-radius:8px;padding:9px 11px;margin-top:7px;color:#2C5040}
.fx-f b{color:#4338CA}
.badge{font-size:9.5px;font-weight:700;padding:2px 7px;border-radius:5px;text-transform:uppercase;
letter-spacing:.03em;white-space:nowrap}
.b-pass{background:#E3F5E9;color:#15803D}.b-warn{background:#FDF1DC;color:#92400E}
.b-fail{background:#FBE9E8;color:#B23A35}.b-na,.b-nd{background:#F1F2EE;color:#7C8079}
.ph{margin:26px 0 12px;padding-left:11px;border-left:4px solid var(--acc);font-size:16px}
.cat{border:1px solid var(--line);border-radius:12px;margin-bottom:10px;overflow:hidden;
page-break-inside:avoid}
.cat-h{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;
background:#FAFBF9;border-bottom:1px solid var(--line2);font-size:13px}
.cat-h span{font-size:12px;color:var(--muted);font-weight:600}
.ctbl{width:100%%;border-collapse:collapse}
.ctbl td{padding:9px 14px;border-top:1px solid var(--line2);vertical-align:top}
.ctbl tr:first-child td{border-top:none}
.st{width:96px}
.ck b{display:block;font-size:12.5px;font-weight:600}
.ck span{display:block;font-size:12px;color:var(--muted);margin-top:2px}
.ck i{display:block;font-size:12px;color:#2C5040;margin-top:5px;font-style:normal}
.spark{width:100%%;height:80px;display:block;margin-top:8px}
.foot{border-top:1px solid var(--line);margin-top:30px;padding-top:16px;font-size:11.5px;
color:var(--muted);display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}
.printbtn{position:fixed;top:18px;right:18px;background:var(--ink);color:#fff;border:0;
border-radius:9px;padding:11px 16px;font:600 12.5px/1 inherit;cursor:pointer;
box-shadow:0 6px 18px rgba(0,0,0,.16)}
.sharednote{background:#F1F2EE;border-radius:9px;padding:10px 13px;font-size:12px;
color:var(--muted);margin-bottom:22px}
@media(max-width:680px){.page{padding:24px 20px}.pgrid{grid-template-columns:1fr}
.top{flex-direction:column}.meta{text-align:left}}
@media print{
 body{background:#fff;padding:0;font-size:11pt}
 .page{border:0;border-radius:0;padding:0;max-width:none}
 .printbtn{display:none}
 .block,.cat,.fix{page-break-inside:avoid}
 .ph{page-break-after:avoid}
 @page{margin:16mm 14mm}
}
</style></head><body>
%(printnote)s
<div class="page">
 <div class="top">%(brandhead)s<div class="meta">Visibility report<br>%(when)s<br>%(pages)s</div></div>
 %(shared)s
 <div class="hero">%(ring)s<div><h1>%(dom)s</h1>%(label)s
  <div class="hero-s">%(loc)s</div>
  <div class="sumrow"><span class="pill p">%(passed)s passed</span>
   <span class="pill w">%(warned)s warnings</span><span class="pill f">%(failed)s failed</span>
   <span class="pill n">%(notmeasured)s not measured</span>
   <span class="pill">%(graded)s graded checks</span></div>
 </div></div>
 <div class="block"><h2>Score by surface</h2><div class="pgrid">%(cards)s</div></div>
 <div class="block"><h2>Fix these first <span class="muted">%(prio_count)s issues found</span></h2>
  %(priority)s</div>
 %(history)s
 <div class="block"><h2>Every check</h2><p class="muted">A check that can't be measured from
  the site or a connected data source says so, and is left out of the score.</p>%(detail)s</div>
 <div class="foot"><span>%(footer)s</span><span>%(when)s</span></div>
</div></body></html>"""


# --------------------------------------------------------------------------- #
#  Share links — a read-only URL for the same report                          #
# --------------------------------------------------------------------------- #
import secrets  # noqa: E402  (kept beside the code that uses it)
import time     # noqa: E402

SHARE_TTL_DAYS = {"7": 7, "30": 30, "90": 90, "never": None}


def share_url(base_url, token):
    return "%s/r/%s" % ((base_url or "").rstrip("/"), token)


def create_share(user_id, site_id, ttl="30"):
    """Mint a token. Expiry is opt-out, not opt-in — a client link that lives
    forever is the kind of thing an agency finds out about years later."""
    days = SHARE_TTL_DAYS.get(str(ttl), 30)
    expires = (time.time() + days * 86400) if days else None
    token = secrets.token_urlsafe(18)
    db.create_share(user_id, site_id, token, expires)
    return token


def resolve_share(token):
    """(site_row, owner_id) for a usable token, or (None, reason)."""
    row = db.share_by_token(token or "")
    if not row:
        return None, "unknown"
    if row["revoked_at"]:
        return None, "revoked"
    if row["expires_at"] and row["expires_at"] < time.time():
        return None, "expired"
    site = db.site_by_id(row["site_id"])
    if not site:
        return None, "gone"
    return site, row["user_id"]


def share_state(row):
    """A share link as the UI shows it."""
    exp = row.get("expires_at")
    live = not row.get("revoked_at") and (exp is None or exp > time.time())
    return {"token": row["token"], "views": row.get("views") or 0,
            "created": (row.get("created_at") or "")[:10],
            "last_view": (row.get("last_view") or "")[:16],
            "expires": (datetime.datetime.utcfromtimestamp(exp).date().isoformat()
                        if exp else None),
            "revoked": bool(row.get("revoked_at")), "live": live}
