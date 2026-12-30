"""
SAGEO rank tracking — Google positions per keyword and country, kept day by day.

A check asks serper.dev for each target keyword in each target country and
records where the site's domain appears in the top 20 (None = not there). One
check per site per day is stored; asking again the same day re-uses it unless
the caller forces a refresh, because every cell is a paid SERP request.
"""
import datetime
import os

from . import db, engine

MAX_KEYWORDS = 5
MAX_MARKETS = 6


def _split(s):
    return [x.strip() for x in (s or "").split(",") if x.strip()]


def targets(site):
    return _split(site["keywords"])[:MAX_KEYWORDS], _split(site["markets"])[:MAX_MARKETS]


def check(site):
    """Query every keyword x market now and store today's positions."""
    kws, mks = targets(site)
    domain = engine.domain_name(site["domain"])
    rows = []
    for kw in kws:
        for mk in mks:
            r = engine.serper(kw, domain, gl=mk)
            if r is None:
                continue                      # a failed request is absent, not "unranked"
            rows.append({"keyword": kw, "market": mk, "position": r.get("position"),
                         "url": r.get("url")})
    if rows:
        db.save_ranks(site["id"], datetime.date.today().isoformat(), rows)
    return rows


def table(site, force=False, peek=False):
    """Today's grid, checking Google only when today has no stored check (or force).

    peek=True never spends: it returns today's stored check, or unchecked=True.
    """
    kws, mks = targets(site)
    if not kws or not mks:
        return {"needsSetup": True, "keywords": kws, "markets": mks}
    if not os.getenv("SERPER_API_KEY"):
        return {"live": False, "keywords": kws, "markets": mks}
    day = datetime.date.today().isoformat()
    stored = db.ranks_for_day(site["id"], day)
    have = {(r["keyword"], r["market"]) for r in stored}
    missing = any((k, m) not in have for k in kws for m in mks)
    if peek and not stored:
        return {"live": True, "unchecked": True, "keywords": kws, "markets": mks}
    if force or (missing and not peek):
        check(site)
        stored = db.ranks_for_day(site["id"], day)
    got = {(r["keyword"], r["market"]): r for r in stored}
    out = []
    for kw in kws:
        cells = []
        for mk in mks:
            r = got.get((kw, mk))
            pos = r["position"] if r else None
            cells.append({"market": mk, "position": pos, "page1": bool(pos and pos <= 10),
                          "url": r["url"] if r else None, "checked": r is not None})
        out.append({"keyword": kw, "cells": cells})
    return {"live": True, "domain": engine.domain_name(site["domain"]), "keywords": kws,
            "markets": mks, "rows": out, "checked": day}


def history(site, days=90):
    """Per keyword x market: the daily position series, oldest first (None = not in top 20)."""
    kws, mks = targets(site)
    series = {}
    for r in db.rank_series(site["id"], days):
        if r["keyword"] in kws and r["market"] in mks:
            series.setdefault((r["keyword"], r["market"]), []).append(
                {"day": r["day"], "position": r["position"]})
    out = []
    for (kw, mk), pts in series.items():
        ranked = [p["position"] for p in pts if p["position"]]
        out.append({"keyword": kw, "market": mk, "points": pts,
                    "best": min(ranked) if ranked else None,
                    "first": pts[0]["position"], "last": pts[-1]["position"]})
    out.sort(key=lambda x: (kws.index(x["keyword"]), mks.index(x["market"])))
    return {"days": days, "series": out}
