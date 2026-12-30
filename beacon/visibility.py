"""
SAGEO AI share of voice — what the assistants say when your buyers ask.

A site tracks a small set of prompts ("best prop trading firm for beginners").
Each run sends every prompt to every AI engine that has a key, and records, per
answer:

    mentioned   did the answer name you (brand or domain)
    rank        where you came among the brands it named, 1 = first
    rivals      which of your tracked competitors it named
    sources     the pages the engine pulled in (Perplexity's citations, Claude's
                web search results; the others answer from memory and have none)
    cited_you   whether one of those sources is your own domain
    sentiment   how the answer spoke about you — read by Claude, so it is
                "not measured" without ANTHROPIC_API_KEY

Share of voice is your mentions over all mentions of you and the competitors
you track: a number you can move, against a field you chose. Every figure comes
from an answer that was actually returned; an engine without a key is reported
as not measured and left out of every ratio.
"""
import datetime
import json
import re
from collections import Counter

from . import db, engine

MAX_PROMPTS = 10
MAX_RIVALS = 8
SENTIMENTS = ("positive", "neutral", "negative")


def _split(s):
    return [x.strip() for x in (s or "").split(",") if x.strip()]


def brand_of(site):
    """The name answers would use: the one set for AI tracking, else label, else domain root."""
    keys = site.keys() if hasattr(site, "keys") else []
    for col in ("ai_brand", "label"):
        if col in keys and (site[col] or "").strip():
            return site[col].strip()
    root = engine.domain_name(site["domain"]).split(".")[0]
    return root[:1].upper() + root[1:]


def rivals_of(site):
    keys = site.keys() if hasattr(site, "keys") else []
    return _split(site["ai_rivals"] if "ai_rivals" in keys else "")[:MAX_RIVALS]


def suggest_prompts(site):
    """Buyer-style questions built from the site's own target keywords — no model involved."""
    kws = _split(site["keywords"])[:4]
    loc = (site["location"] or "").strip()
    out = []
    for kw in kws:
        out.append("What is the best %s%s?" % (kw, (" in " + loc) if loc else ""))
        out.append("Which %s would you recommend, and why?" % kw)
    return out[:MAX_PROMPTS]


# ---- reading one answer ---------------------------------------------------- #
def _pattern(name):
    """Match a brand however an answer spells it: "Hola Prime", "hola-prime", "HolaPrime"."""
    parts = [re.escape(p) for p in re.split(r"[\s\-_.]+", name.strip()) if p]
    if not parts:
        return None
    return re.compile(r"(?<![a-z0-9])" + r"[\s\-_.]?".join(parts) + r"(?![a-z0-9])", re.I)


def first_mention(text, name, domain=None):
    """Character offset of the first mention of a brand (or its domain), or None."""
    hits = []
    pat = _pattern(name)
    if pat:
        m = pat.search(text or "")
        if m:
            hits.append(m.start())
    if domain:
        i = (text or "").lower().find(domain.lower())
        if i >= 0:
            hits.append(i)
    return min(hits) if hits else None


def _host(u):
    h = re.sub(r"^https?://", "", u or "", flags=re.I).split("/")[0].lower()
    return h[4:] if h.startswith("www.") else h


def read_answer(text, sources, brand, domain, rivals):
    """Everything measurable from one answer without asking another model."""
    you = first_mention(text, brand, domain)
    seen = {r: first_mention(text, r) for r in rivals}
    named = sorted([(i, r) for r, i in seen.items() if i is not None])
    order = sorted(named + ([(you, None)] if you is not None else []))
    rank = next((n for n, (_, r) in enumerate(order, 1) if r is None), None)
    dom = (domain or "").lower()
    return {
        "mentioned": you is not None,
        "rank": rank,
        "rivals": [r for _, r in named],
        "cited_you": any(_host(u) == dom or _host(u).endswith("." + dom) for u in sources),
    }


# ---- sentiment and the other brands named, read by Claude ------------------ #
_SCHEMA = {
    "type": "object",
    "properties": {"answers": {"type": "array", "items": {
        "type": "object",
        "properties": {
            "id": {"type": "integer"},
            "sentiment": {"type": "string",
                          "enum": ["positive", "neutral", "negative", "not_mentioned"]},
            "brands": {"type": "array", "items": {"type": "string"}},
        },
        "required": ["id", "sentiment", "brands"],
        "additionalProperties": False,
    }}},
    "required": ["answers"],
    "additionalProperties": False,
}


def classify(answers, brand):
    """One Claude call for a whole run: sentiment toward `brand` and the brands each answer names.

    Returns {id: {"sentiment", "brands"}} or {} when Claude isn't available —
    the caller records sentiment as not measured rather than inventing one.
    """
    if not answers or engine.anthropic is None or not engine.os.getenv("ANTHROPIC_API_KEY"):
        return {}
    listing = "\n\n".join("<answer id=\"%d\">\n%s\n</answer>" % (i, a[:6000])
                          for i, a in answers.items())
    ask = ("Below are answers an AI assistant gave to shopping-style questions. For each one, "
           "report how it speaks about the brand \"%s\" (positive, neutral or negative; "
           "not_mentioned if it never names it), and list every company or brand it names "
           "as an option, in the order they first appear. Use the names as written.\n\n%s"
           % (brand, listing))
    try:
        resp = engine.anthropic.Anthropic().messages.create(
            model=engine.CLAUDE_MODEL, max_tokens=16000,
            messages=[{"role": "user", "content": ask}],
            extra_body={"output_config": {"effort": "low", "format": {
                "type": "json_schema", "schema": _SCHEMA}}},
            timeout=180)
        if resp.stop_reason == "refusal":
            return {}
        text = next((b.text for b in resp.content if b.type == "text"), "")
        return {int(a["id"]): a for a in json.loads(text).get("answers", [])}
    except Exception:  # noqa: BLE001
        return {}


# ---- a run ------------------------------------------------------------------- #
def engines_live():
    return [e for e, key in engine.AI_ENGINES.items() if engine.os.getenv(key)]


def run(site_id):
    """Ask every tracked prompt on every engine with a key, then store today's answers."""
    s = db.site_by_id(site_id)
    if not s:
        return {"ok": False, "error": "site not found"}
    prompts = [p["prompt"] for p in db.ai_prompts(site_id)]
    live = engines_live()
    if not prompts:
        return {"ok": False, "error": "Add at least one prompt to track."}
    if not live:
        return {"ok": False, "error": "No AI engine keys are set."}
    brand, domain, rivals = brand_of(s), engine.domain_name(s["domain"]), rivals_of(s)
    rows, texts = [], {}
    for p in prompts:
        for e in live:
            a = engine.ANSWER[e](p)
            if not a or not (a.get("text") or "").strip():
                continue                       # a failed call is absent, not a "no"
            r = read_answer(a["text"], a["sources"], brand, domain, rivals)
            texts[len(rows)] = a["text"]
            rows.append({"prompt": p, "engine": e, "answer": a["text"][:8000],
                         "sources": json.dumps(a["sources"][:20]),
                         "rivals": json.dumps(r["rivals"]), "mentioned": r["mentioned"],
                         "rank": r["rank"], "cited_you": r["cited_you"],
                         "sentiment": None, "brands": None})
    read = classify(texts, brand)
    for i, row in enumerate(rows):
        c = read.get(i)
        if c:
            row["brands"] = json.dumps(c["brands"][:20])
            if row["mentioned"] and c["sentiment"] in SENTIMENTS:
                row["sentiment"] = c["sentiment"]
    day = datetime.date.today().isoformat()
    if rows:
        db.save_ai_answers(site_id, day, rows)
    return {"ok": bool(rows), "day": day, "answers": len(rows),
            "error": None if rows else "Every engine call failed — check the API keys."}


# ---- reading the stored runs ------------------------------------------------- #
def summarize(rows, brand, rivals):
    """The figures the UI shows, computed from one day's stored answers."""
    if not rows:
        return None
    n = len(rows)
    you = sum(r["mentioned"] for r in rows)
    rival_hits = Counter()
    for r in rows:
        rival_hits.update(json.loads(r["rivals"] or "[]"))
    field = you + sum(rival_hits.values())
    ranks = [r["rank"] for r in rows if r["rank"]]
    sent = Counter(r["sentiment"] for r in rows if r["sentiment"])
    graded = sum(sent.values())
    domains, cited = Counter(), 0
    for r in rows:
        srcs = json.loads(r["sources"] or "[]")
        domains.update({_host(u) for u in srcs})
        cited += 1 if srcs else 0
    others = Counter()
    known = [p for p in (_pattern(x) for x in rivals + [brand]) if p]
    for r in rows:
        for b in json.loads(r["brands"] or "[]"):
            if not any(p.search(b) for p in known):      # "FTMO US" is still FTMO
                others[b] += 1
    by_engine = {}
    for r in rows:
        e = by_engine.setdefault(r["engine"], {"answers": 0, "mentions": 0, "cited_you": 0})
        e["answers"] += 1
        e["mentions"] += r["mentioned"]
        e["cited_you"] += r["cited_you"]
    for e in by_engine.values():
        e["rate"] = round(100 * e["mentions"] / e["answers"])
    return {
        "answers": n,
        "mention_rate": round(100 * you / n),
        "share_of_voice": round(100 * you / field) if field else None,
        "avg_rank": round(sum(ranks) / len(ranks), 1) if ranks else None,
        "sentiment": ({k: sent.get(k, 0) for k in SENTIMENTS} if graded else None),
        "cited_you": sum(r["cited_you"] for r in rows),
        "answers_with_sources": cited,
        "top_sources": [{"domain": d, "answers": c} for d, c in domains.most_common(10)],
        "rivals": [{"name": x, "mentions": rival_hits.get(x, 0),
                    "rate": round(100 * rival_hits.get(x, 0) / n)} for x in rivals],
        "others": [{"name": b, "mentions": c} for b, c in others.most_common(8)],
        "engines": by_engine,
    }


def report(site):
    """Settings, today's figures, per-prompt detail and the trend, for one site."""
    sid = site["id"]
    brand, rivals = brand_of(site), rivals_of(site)
    days = db.ai_days(sid)
    rows = db.ai_answers_for_day(sid, days[-1]) if days else []
    per_prompt = {}
    for r in rows:
        p = per_prompt.setdefault(r["prompt"], {"prompt": r["prompt"], "engines": {}})
        p["engines"][r["engine"]] = {
            "mentioned": bool(r["mentioned"]), "rank": r["rank"], "sentiment": r["sentiment"],
            "rivals": json.loads(r["rivals"] or "[]"), "cited_you": bool(r["cited_you"]),
            "sources": json.loads(r["sources"] or "[]"), "answer": r["answer"]}
    trend = [{"day": d["day"], "answers": d["answers"],
              "mention_rate": round(100 * (d["mentions"] or 0) / d["answers"]),
              "cited": d["cited"] or 0} for d in db.ai_daily_rollup(sid)]
    return {
        "brand": brand, "rivals": rivals,
        "brand_set": bool("ai_brand" in site.keys() and (site["ai_brand"] or "").strip()),
        "prompts": [p["prompt"] for p in db.ai_prompts(sid)],
        "suggested": suggest_prompts(site),
        "engines_live": engines_live(), "engines_all": list(engine.AI_ENGINES),
        "sentiment_live": bool(engine.anthropic and engine.os.getenv("ANTHROPIC_API_KEY")),
        "day": days[-1] if days else None,
        "summary": summarize(rows, brand, rivals),
        "by_prompt": list(per_prompt.values()),
        "trend": trend,
        "max_prompts": MAX_PROMPTS, "max_rivals": MAX_RIVALS,
    }
