"""
Beacon competitors — who else ranks for your keywords, and what they do better.

The only competitor set that matters for search is "whoever Google actually puts
next to you", so we derive it from the SERPs rather than asking the user to guess.
Everything here needs SERPER_API_KEY; without it the caller gets live=False.
"""
import os

from . import engine, audits

# Universities and government bodies rank for commercial terms all the time —
# they explain the industry — but they are never someone you compete with.
_NON_COMMERCIAL = (".edu", ".gov", ".ac.uk", ".gov.uk", ".edu.au", ".int", ".mil")
# Platforms that appear in almost every SERP but aren't competing businesses.
_PLATFORMS = ("google.", "youtube.com", "facebook.com", "instagram.com",
              "twitter.com", "x.com", "linkedin.com", "wikipedia.org",
              "reddit.com", "quora.com", "pinterest.com", "tiktok.com",
              "medium.com", "github.com", "apple.com", "microsoft.com")


def available():
    return bool(os.getenv("SERPER_API_KEY"))


def _is_platform(host):
    for t in _NON_COMMERCIAL:
        bare = t.lstrip(".")
        if host == bare or host.endswith("." + bare):
            return True
    return any(p in host for p in _PLATFORMS)


def discover(domain, keywords, gl=None, limit=5, location=None, scope="world"):
    """Rank the domains sharing your SERPs, most-overlapping first.

    Who you compete with depends entirely on where the search happens: the same
    query returns national chains worldwide, a different set inside one country,
    and local businesses in one city or state. `scope` picks which question we
    ask — "world" (no locale), "country" (gl), or "local" (a place string).
    """
    if not available():
        return {"live": False, "keywords": keywords, "scope": scope}
    if not keywords:
        return {"live": True, "needsKeywords": True, "competitors": [], "scope": scope}
    if scope == "world":
        gl, location = None, None
    elif scope == "country":
        location = None

    tally, mine = {}, {}
    for kw in keywords[:5]:
        data = engine.serper_raw(kw, gl=gl, location=location)
        if not data:
            continue
        for i, o in enumerate((data.get("organic") or [])[:10], 1):
            host = engine.domain_name(o.get("link") or "")
            pos = o.get("position") or i
            if not host:
                continue
            if host == domain:
                mine[kw] = pos
                continue
            if _is_platform(host):
                continue
            t = tally.setdefault(host, {"domain": host, "overlap": 0,
                                        "best": 99, "positions": {}})
            t["overlap"] += 1
            t["best"] = min(t["best"], pos)
            t["positions"][kw] = pos

    ranked = sorted(tally.values(), key=lambda t: (-t["overlap"], t["best"]))
    return {"live": True, "domain": domain, "keywords": keywords[:5],
            "scope": scope, "gl": gl, "place": location,
            "my_positions": mine, "competitors": ranked[:limit]}


def _flatten(res):
    """{(pillar, check name): status} for a whole audit result."""
    out = {}
    for pillar, pv in res["pillars"].items():
        for cat in pv["cats"]:
            for ch in cat["checks"]:
                out[(pillar, ch["n"])] = ch["s"]
    return out


def _summary(res, domain):
    fails = warns = 0
    for pv in res["pillars"].values():
        for cat in pv["cats"]:
            for ch in cat["checks"]:
                if ch["s"] == "fail":
                    fails += 1
                elif ch["s"] == "warn":
                    warns += 1
    return {"domain": domain, "combined": res["combined"], "mode": res["mode"],
            "fails": fails, "warns": warns,
            "pillars": {p: res["pillars"][p]["overall"] for p in audits.PILLARS}}


def compare(domain, rival, location="", run=None):
    """Audit both sites and list the checks the rival passes and you don't.

    `run(url)` returns a full audit result. app.py passes one that goes through
    the scan queue so a comparison — two whole audits — never runs on the web
    request thread. It defaults to auditing inline, for use from a script.
    """
    run = run or (lambda url: audits.run_all(url, location))
    mine_res = run(domain)
    their_res = run(rival)
    if mine_res is None or their_res is None:
        return {"error": "The comparison is still running — try again in a moment."}
    if not mine_res["fetch"]["ok"]:
        return {"error": "Couldn't reach %s" % domain}
    if not their_res["fetch"]["ok"]:
        return {"error": "Couldn't reach %s" % rival}

    mine, theirs = _flatten(mine_res), _flatten(their_res)
    losing, leading = [], []
    for key, status in mine.items():
        other = theirs.get(key)
        if other is None:
            continue
        if status in ("fail", "warn") and other == "pass":
            losing.append({"pillar": key[0], "check": key[1], "you": status})
        elif status == "pass" and other in ("fail", "warn"):
            leading.append({"pillar": key[0], "check": key[1], "them": other})

    order = {"fail": 0, "warn": 1}
    losing.sort(key=lambda x: (order.get(x["you"], 2), x["pillar"]))
    return {"you": _summary(mine_res, domain), "them": _summary(their_res, rival),
            "losing": losing[:40], "leading": leading[:40],
            "losing_total": len(losing), "leading_total": len(leading)}
