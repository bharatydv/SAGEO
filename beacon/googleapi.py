"""
Google connection — OAuth 2.0 (per-user) + Search Console data.

Setup (one time, by the app owner):
  1. In Google Cloud: enable the "Search Console API".
  2. Create an OAuth client (Web application) with redirect URI
     {APP_URL}/api/google/callback  e.g. http://localhost:5000/api/google/callback
  3. Put GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.

Each user then clicks "Connect Google" once; their tokens are stored and
their own Search Console data (clicks, impressions, position) becomes live.
"""
import os
import re
import time
import datetime
import urllib.parse

import requests

from . import db

AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN_URL = "https://oauth2.googleapis.com/token"
GSC_API = "https://www.googleapis.com/webmasters/v3"
SCOPE = "https://www.googleapis.com/auth/webmasters.readonly"
TIMEOUT = 12


def configured():
    return bool(os.getenv("GOOGLE_CLIENT_ID") and os.getenv("GOOGLE_CLIENT_SECRET"))


def redirect_uri():
    base = (os.getenv("APP_URL") or "http://localhost:5000").rstrip("/")
    return base + "/api/google/callback"


def auth_url(state):
    q = urllib.parse.urlencode({
        "client_id": os.getenv("GOOGLE_CLIENT_ID"),
        "redirect_uri": redirect_uri(),
        "response_type": "code",
        "scope": SCOPE,
        "access_type": "offline",
        "prompt": "consent",
        "state": state,
    })
    return f"{AUTH_URL}?{q}"


def exchange_code(code):
    r = requests.post(TOKEN_URL, data={
        "code": code,
        "client_id": os.getenv("GOOGLE_CLIENT_ID"),
        "client_secret": os.getenv("GOOGLE_CLIENT_SECRET"),
        "redirect_uri": redirect_uri(),
        "grant_type": "authorization_code",
    }, timeout=TIMEOUT)
    d = r.json()
    if "access_token" not in d:
        return None
    return d


def _refresh(refresh_token):
    r = requests.post(TOKEN_URL, data={
        "refresh_token": refresh_token,
        "client_id": os.getenv("GOOGLE_CLIENT_ID"),
        "client_secret": os.getenv("GOOGLE_CLIENT_SECRET"),
        "grant_type": "refresh_token",
    }, timeout=TIMEOUT)
    d = r.json()
    return d if "access_token" in d else None


def has_tokens(uid):
    return db.get_google_tokens(uid) is not None


def get_access(uid):
    """Return a valid access token for the user, refreshing if expired."""
    row = db.get_google_tokens(uid)
    if not row:
        return None
    if row["expires_at"] and row["expires_at"] > time.time() + 30:
        return row["access_token"]
    if not row.get("refresh_token"):
        return row["access_token"]
    d = _refresh(row["refresh_token"])
    if not d:
        return row["access_token"]
    exp = time.time() + int(d.get("expires_in", 3600)) - 60
    db.save_google_tokens(uid, d["access_token"], row.get("refresh_token"), exp)
    return d["access_token"]


def _headers(token):
    return {"Authorization": f"Bearer {token}"}


def gsc_sites(token):
    try:
        r = requests.get(f"{GSC_API}/sites", headers=_headers(token), timeout=TIMEOUT)
        return [e.get("siteUrl", "") for e in (r.json().get("siteEntry") or [])]
    except Exception:  # noqa: BLE001
        return []


def _match_property(sites, domain):
    domain = (domain or "").lower()
    for s in sites:
        low = s.lower()
        if low == f"sc-domain:{domain}" or domain in low:
            return s
    return None


def gsc_summary(uid, domain, with_metrics=True):
    """Return {'connected', 'verified', 'property', 'clicks', 'impressions', 'position'}."""
    token = get_access(uid)
    if not token:
        return None
    out = {"connected": True, "verified": False, "property": None}
    sites = gsc_sites(token)
    prop = _match_property(sites, domain)
    if not prop:
        return out
    out["verified"] = True
    out["property"] = prop
    if not with_metrics:
        return out
    try:
        import datetime
        end = datetime.date.today() - datetime.timedelta(days=2)
        start = end - datetime.timedelta(days=28)
        r = requests.post(
            f"{GSC_API}/sites/{urllib.parse.quote(prop, safe='')}/searchAnalytics/query",
            headers=_headers(token),
            json={"startDate": start.isoformat(), "endDate": end.isoformat()},
            timeout=TIMEOUT)
        rows = r.json().get("rows") or []
        if rows:
            row = rows[0]
            out.update(clicks=int(row.get("clicks", 0)),
                       impressions=int(row.get("impressions", 0)),
                       position=round(float(row.get("position", 0)), 1))
        qp = _sa_query(token, prop, ["query", "page"], 28, 1000)
        out.update(cannibalization(qp))
        out.update(question_queries(qp))
    except Exception:  # noqa: BLE001
        pass
    return out


def cannibalization(raw, min_impressions=50, share=0.2):
    """Searches where Google splits impressions between two or more of the site's pages.

    Pure (unit-testable): `raw` is Search Analytics rows keyed [query, page]. A
    query counts once it has `min_impressions`; a page counts as competing for it
    once it holds `share` of them, so one stray impression is not a finding.
    """
    by_q = {}
    for r in raw or []:
        keys = r.get("keys") or []
        if len(keys) < 2:
            continue
        pages = by_q.setdefault(keys[0], {})
        page = keys[1].split("#")[0]
        pages[page] = pages.get(page, 0) + int(r.get("impressions", 0))
    checked, out = 0, []
    for q, pages in by_q.items():
        total = sum(pages.values())
        if total < min_impressions:
            continue
        checked += 1
        split = [p for p, i in sorted(pages.items(), key=lambda x: -x[1]) if i >= total * share]
        if len(split) >= 2:
            out.append({"query": q, "impressions": total, "pages": split[:3]})
    out.sort(key=lambda x: -x["impressions"])
    return {"cannibal": out[:10], "cannibal_checked": checked}


_QUESTION = re.compile(r"^(?:who|what|when|where|why|how|which|can|could|does|do|did|is|"
                       r"are|was|should|will|would)\b|\?", re.I)


def question_queries(raw):
    """How the site ranks for question-style searches — the ones featured
    snippets, People Also Ask and AI Overviews answer.

    Pure: `raw` is Search Analytics rows keyed [query, page]. Position is the
    impression-weighted average across the site's pages for each question.
    """
    by_q = {}
    for r in raw or []:
        keys = r.get("keys") or []
        if not keys or not _QUESTION.search(keys[0]):
            continue
        imp = int(r.get("impressions", 0))
        t = by_q.setdefault(keys[0], [0, 0.0])
        t[0] += imp
        t[1] += imp * float(r.get("position", 0))
    rows = sorted(((q, i, round(p / i, 1)) for q, (i, p) in by_q.items() if i),
                  key=lambda x: -x[1])
    return {"questions": [{"query": q, "impressions": i, "position": p} for q, i, p in rows[:10]],
            "questions_count": len(rows),
            "questions_top3": sum(1 for _, _, p in rows if p <= 3),
            "questions_avg_position": (round(sum(p for _, _, p in rows) / len(rows), 1)
                                       if rows else None)}


INSPECT_API = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect"


def inspect_urls(uid, prop, urls):
    """Google's own index verdict per URL, from the URL Inspection API.

    [{"url", "indexed", "state"}] — "state" is Search Console's coverage label
    ("Crawled - currently not indexed", ...). URLs the API won't answer for are
    left out rather than guessed. Quota is 2,000 inspections a day per property.
    """
    token = get_access(uid)
    if not token:
        return None
    out = []
    for u in urls:
        try:
            r = requests.post(INSPECT_API, headers=_headers(token),
                              json={"inspectionUrl": u, "siteUrl": prop}, timeout=TIMEOUT)
            res = (r.json().get("inspectionResult") or {}).get("indexStatusResult") or {}
        except Exception:  # noqa: BLE001
            continue
        if not res.get("verdict"):
            continue
        out.append({"url": u, "indexed": res["verdict"] == "PASS",
                    "state": res.get("coverageState") or res["verdict"].title()})
    return out


# --------------------------------------------------------------------------- #
#  Traffic reporting                                                            #
# --------------------------------------------------------------------------- #
def _sa_query(token, prop, dimensions, days=28, limit=25):
    """One Search Analytics call. GSC lags ~2 days, so the window ends there."""
    end = datetime.date.today() - datetime.timedelta(days=2)
    start = end - datetime.timedelta(days=days)
    body = {"startDate": start.isoformat(), "endDate": end.isoformat(),
            "rowLimit": limit}
    if dimensions:
        body["dimensions"] = dimensions
    try:
        r = requests.post(
            f"{GSC_API}/sites/{urllib.parse.quote(prop, safe='')}/searchAnalytics/query",
            headers=_headers(token), json=body, timeout=20)
        return r.json().get("rows") or []
    except Exception:  # noqa: BLE001
        return []


def _rows(raw, key="key"):
    out = []
    for r in raw:
        keys = r.get("keys") or []
        out.append({key: keys[0] if keys else "",
                    "clicks": int(r.get("clicks", 0)),
                    "impressions": int(r.get("impressions", 0)),
                    "ctr": round(float(r.get("ctr", 0)) * 100, 1),
                    "position": round(float(r.get("position", 0)), 1)})
    return out


def top_queries(uid, domain, days=90, limit=50):
    """The searches that actually brought this site traffic.

    Search Console knows what people typed; everything else is inference. A
    wider window than the traffic report, because keyword targets should reflect
    the quarter rather than the fortnight.
    """
    token = get_access(uid)
    if not token:
        return None
    prop = _match_property(gsc_sites(token), domain)
    if not prop:
        return None
    return _rows(_sa_query(token, prop, ["query"], days, limit), "query")


def traffic_report(uid, domain, days=28):
    """Clicks/impressions/CTR/position overall and split by query, page, country,
    device and day - the same data the Search Console UI shows, via the API."""
    token = get_access(uid)
    if not token:
        return {"connected": False}
    prop = _match_property(gsc_sites(token), domain)
    if not prop:
        return {"connected": True, "verified": False}

    totals = _sa_query(token, prop, None, days=days, limit=1)
    t = _rows(totals)[0] if totals else {"clicks": 0, "impressions": 0,
                                         "ctr": 0.0, "position": 0.0}
    prev = _sa_query(token, prop, None, days=days * 2, limit=1)
    p = _rows(prev)[0] if prev else None
    delta = None
    if p and p["clicks"] and (p["clicks"] - t["clicks"]) > 0:
        # the wider window includes the current one; earlier half = difference
        earlier = p["clicks"] - t["clicks"]
        delta = round(100.0 * (t["clicks"] - earlier) / earlier, 1)

    return {
        "connected": True, "verified": True, "property": prop, "days": days,
        "totals": t, "delta": delta,
        "queries": _rows(_sa_query(token, prop, ["query"], days, 25), "query"),
        "pages": _rows(_sa_query(token, prop, ["page"], days, 25), "page"),
        "countries": _rows(_sa_query(token, prop, ["country"], days, 10), "country"),
        "devices": _rows(_sa_query(token, prop, ["device"], days, 3), "device"),
        "byday": _rows(_sa_query(token, prop, ["date"], days, 90), "date"),
    }
