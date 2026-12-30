"""
SAGEO research data — keyword volumes, backlinks and domain traffic from DataForSEO.

These are licensed datasets, not something a crawl can measure, so they come
from a paid provider and nothing here runs without DATAFORSEO_LOGIN and
DATAFORSEO_PASSWORD. With no credentials every lookup says so; it never falls
back to an estimate.

Every call costs money, so:
  * answers are cached for RESEARCH_CACHE_DAYS (default 7) — keyword volumes are
    monthly and backlink indexes move slowly, so a week-old answer is still true;
  * a lookup that has to go to DataForSEO counts against a per-plan daily cap
    (RESEARCH_DAILY_PRO / RESEARCH_DAILY_AGENCY); cache hits are free;
  * the cost DataForSEO reports is logged per lookup, so spend is visible.

API: v3 "live" endpoints, POST with HTTP Basic auth, one task per request.
Success is status_code 20000 at the top level AND on the task.
"""
import datetime
import json
import os

import requests

from . import billing, db

BASE = "https://api.dataforseo.com"
TIMEOUT = 130                    # live endpoints give up at 120s server-side
CACHE_SECONDS = 86400 * max(1, int(os.getenv("RESEARCH_CACHE_DAYS", "7") or 7))
DAILY = {"free": int(os.getenv("RESEARCH_DAILY_TRIAL", "10") or 10),
         "pro": int(os.getenv("RESEARCH_DAILY_PRO", "50") or 50),
         "agency": int(os.getenv("RESEARCH_DAILY_AGENCY", "300") or 300),
         "custom": int(os.getenv("RESEARCH_DAILY_CUSTOM", "300") or 300)}

# The country codes the app already uses for rankings -> DataForSEO's names.
COUNTRIES = {"us": ("United States", "en"), "gb": ("United Kingdom", "en"),
             "in": ("India", "en"), "ca": ("Canada", "en"), "au": ("Australia", "en"),
             "de": ("Germany", "de"), "fr": ("France", "fr"),
             "ae": ("United Arab Emirates", "en"), "sg": ("Singapore", "en"),
             "jp": ("Japan", "ja")}


class ResearchError(Exception):
    """A lookup that could not be answered — the message is safe to show."""


def configured():
    return bool(os.getenv("DATAFORSEO_LOGIN") and os.getenv("DATAFORSEO_PASSWORD"))


def _locale(country):
    name, lang = COUNTRIES.get((country or "us").lower(), COUNTRIES["us"])
    return {"location_name": name, "language_code": lang}


def clean_target(t):
    """DataForSEO wants a bare domain: no scheme, no www, no path."""
    t = (t or "").strip().lower()
    for p in ("https://", "http://"):
        if t.startswith(p):
            t = t[len(p):]
    t = t.split("/")[0].split("?")[0]
    return t[4:] if t.startswith("www.") else t


# ---- transport --------------------------------------------------------------- #
def _post(path, task):
    """One live task. Returns (result list, cost). Raises ResearchError on any failure."""
    try:
        r = requests.post(BASE + path, json=[task], timeout=TIMEOUT,
                          auth=(os.getenv("DATAFORSEO_LOGIN", ""),
                                os.getenv("DATAFORSEO_PASSWORD", "")))
    except requests.RequestException as e:
        raise ResearchError("Couldn't reach DataForSEO (%s)." % type(e).__name__)
    if r.status_code == 401:
        raise ResearchError("DataForSEO rejected the login — check DATAFORSEO_LOGIN and "
                            "DATAFORSEO_PASSWORD.")
    if r.status_code == 402:
        raise ResearchError("The DataForSEO account is out of funds.")
    try:
        d = r.json()
    except ValueError:
        raise ResearchError("DataForSEO returned HTTP %d." % r.status_code)
    return parse_envelope(d)


def parse_envelope(d):
    """Pure: unwrap a v3 response, checking both status levels."""
    if d.get("status_code") != 20000:
        raise ResearchError("DataForSEO: %s" % (d.get("status_message") or "request failed"))
    tasks = d.get("tasks") or []
    if not tasks:
        raise ResearchError("DataForSEO returned no task.")
    t = tasks[0]
    if t.get("status_code") != 20000:
        raise ResearchError("DataForSEO: %s" % (t.get("status_message") or "task failed"))
    return (t.get("result") or []), float(t.get("cost") or d.get("cost") or 0)


def _items(result):
    """Every item across a result list — some endpoints split them over several entries."""
    out = []
    for r in result or []:
        out += (r or {}).get("items") or []
    return out


# ---- parsers (pure, unit-tested) --------------------------------------------- #
def _kw_row(keyword, info, props, intent=None):
    info, props = info or {}, props or {}
    months = sorted(info.get("monthly_searches") or [],
                    key=lambda m: (m.get("year") or 0, m.get("month") or 0))
    return {"keyword": keyword, "volume": info.get("search_volume"),
            "cpc": info.get("cpc"), "competition": info.get("competition"),
            "difficulty": props.get("keyword_difficulty"), "intent": intent,
            "trend": [m.get("search_volume") for m in months][-12:]}


def parse_keyword_overview(result):
    return [_kw_row(i.get("keyword"), i.get("keyword_info"), i.get("keyword_properties"),
                    (i.get("search_intent_info") or {}).get("main_intent"))
            for i in _items(result)]


def parse_suggestions(result):
    """keyword_suggestions items are flat."""
    return [_kw_row(i.get("keyword"), i.get("keyword_info"), i.get("keyword_properties"),
                    (i.get("search_intent_info") or {}).get("main_intent"))
            for i in _items(result)]


def parse_related(result):
    """related_keywords nests everything under keyword_data."""
    out = []
    for i in _items(result):
        kd = i.get("keyword_data") or {}
        out.append(_kw_row(kd.get("keyword"), kd.get("keyword_info"),
                           kd.get("keyword_properties"),
                           (kd.get("search_intent_info") or {}).get("main_intent")))
    return out


def parse_backlink_summary(result):
    r = (result or [{}])[0] or {}
    keys = ("backlinks", "referring_domains", "referring_main_domains", "referring_ips",
            "broken_backlinks", "rank", "backlinks_spam_score", "first_seen")
    return {k: r.get(k) for k in keys}


def parse_referring_domains(result):
    return [{"domain": i.get("domain"), "rank": i.get("rank"), "backlinks": i.get("backlinks"),
             "first_seen": (i.get("first_seen") or "")[:10] or None,
             "spam": i.get("backlinks_spam_score")} for i in _items(result)]


def parse_anchors(result):
    return [{"anchor": i.get("anchor"), "backlinks": i.get("backlinks"),
             "referring_domains": i.get("referring_domains")} for i in _items(result)]


def parse_new_lost(result):
    return [{"date": (i.get("date") or "")[:10], "new": i.get("new_backlinks") or 0,
             "lost": i.get("lost_backlinks") or 0,
             "new_domains": i.get("new_referring_domains") or 0,
             "lost_domains": i.get("lost_referring_domains") or 0} for i in _items(result)]


def parse_domain_overview(result):
    items = _items(result)
    m = ((items[0] if items else {}) or {}).get("metrics") or {}

    def side(x):
        x = x or {}
        return {"keywords": x.get("count"), "traffic": x.get("etv"),
                "traffic_cost": x.get("estimated_paid_traffic_cost"),
                "top3": (x.get("pos_1") or 0) + (x.get("pos_2_3") or 0),
                "top10": (x.get("pos_1") or 0) + (x.get("pos_2_3") or 0)
                         + (x.get("pos_4_10") or 0),
                "new": x.get("is_new"), "up": x.get("is_up"), "down": x.get("is_down"),
                "lost": x.get("is_lost")}
    return {"organic": side(m.get("organic")), "paid": side(m.get("paid"))}


def parse_ranked_keywords(result):
    out = []
    for i in _items(result):
        kd = i.get("keyword_data") or {}
        si = (i.get("ranked_serp_element") or {}).get("serp_item") or {}
        out.append({"keyword": kd.get("keyword"),
                    "volume": (kd.get("keyword_info") or {}).get("search_volume"),
                    "difficulty": (kd.get("keyword_properties") or {}).get("keyword_difficulty"),
                    "position": si.get("rank_group"), "url": si.get("url"),
                    "traffic": si.get("etv")})
    return out


def parse_pages(result):
    return [{"url": i.get("page_address"),
             "keywords": ((i.get("metrics") or {}).get("organic") or {}).get("count"),
             "traffic": ((i.get("metrics") or {}).get("organic") or {}).get("etv")}
            for i in _items(result)]


# ---- lookups (cached, capped, logged) ----------------------------------------- #
def daily_limit(user):
    if user is not None and "is_admin" in user.keys() and user["is_admin"]:
        return None                                    # None = unlimited
    return DAILY.get(billing.plan_of(user), 0)


def allowance(user):
    lim = daily_limit(user)
    used = db.research_today(user["id"]) if user else 0
    return {"limit": lim, "used": used,
            "remaining": None if lim is None else max(0, lim - used)}


def _lookup(user, kind, key, fetch):
    """Serve from cache, else spend one of today's lookups on `fetch()`."""
    hit = db.research_cached(key, CACHE_SECONDS)
    if hit:
        out = json.loads(hit)
        out["cached"] = True
        return out
    if not configured():
        raise ResearchError("Research data needs a DataForSEO account — add DATAFORSEO_LOGIN "
                            "and DATAFORSEO_PASSWORD to .env and restart.")
    lim = daily_limit(user)
    if lim is not None and db.research_today(user["id"]) >= lim:
        raise ResearchError("Daily research limit reached (%d lookups). Cached results "
                            "still load; new lookups reset at midnight UTC." % lim)
    data, cost = fetch()
    data["fetched_at"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    db.research_store(key, json.dumps(data))
    db.log_research(user["id"] if user else None, kind, key.split("|", 1)[-1], cost)
    data["cached"] = False
    return data


def keyword_research(user, seed, country="us"):
    seed = (seed or "").strip().lower()[:80]
    if not seed:
        raise ResearchError("Type a keyword to research.")
    loc = _locale(country)

    def fetch():
        res, c1 = _post("/v3/dataforseo_labs/google/keyword_overview/live",
                        dict(loc, keywords=[seed]))
        sug, c2 = _post("/v3/dataforseo_labs/google/keyword_suggestions/live",
                        dict(loc, keyword=seed, limit=50))
        rel, c3 = _post("/v3/dataforseo_labs/google/related_keywords/live",
                        dict(loc, keyword=seed, depth=1, limit=50))
        over = parse_keyword_overview(res)
        return {"seed": seed, "country": country,
                "overview": over[0] if over else None,
                "suggestions": parse_suggestions(sug),
                "related": [r for r in parse_related(rel) if r["keyword"] != seed]}, c1 + c2 + c3
    return _lookup(user, "keywords", "kw|%s|%s" % (country, seed), fetch)


def backlinks(user, target):
    target = clean_target(target)
    if not target:
        raise ResearchError("Enter a domain.")
    since = (datetime.date.today() - datetime.timedelta(days=365)).isoformat()

    def fetch():
        s, c1 = _post("/v3/backlinks/summary/live",
                      {"target": target, "include_subdomains": True,
                       "rank_scale": "one_hundred"})
        rd, c2 = _post("/v3/backlinks/referring_domains/live",
                       {"target": target, "limit": 50, "order_by": ["rank,desc"],
                        "rank_scale": "one_hundred"})
        an, c3 = _post("/v3/backlinks/anchors/live",
                       {"target": target, "limit": 30, "order_by": ["backlinks,desc"]})
        nl, c4 = _post("/v3/backlinks/timeseries_new_lost_summary/live",
                       {"target": target, "date_from": since, "group_range": "month"})
        return {"target": target, "summary": parse_backlink_summary(s),
                "referring_domains": parse_referring_domains(rd),
                "anchors": parse_anchors(an), "new_lost": parse_new_lost(nl)}, c1 + c2 + c3 + c4
    return _lookup(user, "backlinks", "bl|%s" % target, fetch)


def domain_overview(user, target, country="us"):
    target = clean_target(target)
    if not target:
        raise ResearchError("Enter a domain.")
    loc = _locale(country)

    def fetch():
        ov, c1 = _post("/v3/dataforseo_labs/google/domain_rank_overview/live",
                       dict(loc, target=target))
        kw, c2 = _post("/v3/dataforseo_labs/google/ranked_keywords/live",
                       dict(loc, target=target, limit=50, item_types=["organic"],
                            order_by=["ranked_serp_element.serp_item.etv,desc"]))
        pg, c3 = _post("/v3/dataforseo_labs/google/relevant_pages/live",
                       dict(loc, target=target, limit=20,
                            order_by=["metrics.organic.etv,desc"]))
        return {"target": target, "country": country, "metrics": parse_domain_overview(ov),
                "keywords": parse_ranked_keywords(kw), "pages": parse_pages(pg)}, c1 + c2 + c3
    return _lookup(user, "domain", "dom|%s|%s" % (country, target), fetch)
