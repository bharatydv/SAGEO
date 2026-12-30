"""
SAGEO keyword mining — what this site is actually trying to rank for.

Competitor discovery needs target keywords, and asking a user to type them cold
is the step everyone abandons. So we read them off the site instead: the names
of the products and services it marks up, its H1s, and the distinctive half of
its page titles. Everything here comes from the site's own words — nothing is
invented, and each suggestion says where it came from so it can be checked.

    mine(ctx) -> [{"kw": "trail running shoes", "source": "product", "score": 9}, ...]

When the site is connected to Search Console we don't have to infer at all —
`from_gsc` uses the queries that already bring it traffic, which is measured
demand rather than a guess, and those lead the list.
"""
import collections
import html as _html
import re

from . import engine

# Words that carry no search intent, plus the furniture every site has.
_STOP = {
    "a", "an", "and", "the", "of", "for", "to", "in", "on", "at", "by", "with", "from",
    "or", "your", "you", "our", "we", "us", "is", "are", "be", "it", "its", "this",
    "that", "all", "new", "best", "top", "get", "more", "how", "what", "why", "when",
    "home", "welcome", "official", "site", "website", "page", "online", "com", "www",
    "amp", "nbsp",
}
# Marketing verbs and connectives. They aren't stopwords — a phrase may end in
# one — but a keyword never runs *through* one, so they break a phrase in two.
_FILLER = {
    "offering", "offers", "offer", "providing", "provides", "provide", "makes",
    "making", "make", "including", "includes", "include", "featuring", "features",
    "using", "designed", "built", "helping", "helps", "help", "join", "explore",
    "discover", "find", "buy", "start", "learn", "trusted", "leading", "premium",
    "affordable", "quality", "custom", "professional", "expert", "experts",
}
# A phrase opening with one of these is the site talking to you — a support
# widget, a slogan, an about line — never something a person types into Google.
_LEADIN = {"hi", "hey", "hello", "welcome", "we", "our", "i", "im", "you", "your",
           "this", "that", "these", "there", "its", "it", "let", "lets", "why", "join"}
_BOILER = {
    "home", "about", "about us", "contact", "contact us", "blog", "news", "shop",
    "store", "cart", "checkout", "login", "log in", "sign in", "sign up", "register",
    "my account", "account", "privacy policy", "privacy", "terms", "terms of service",
    "terms and conditions", "cookie policy", "faq", "faqs", "search", "menu",
    "products", "services", "gallery", "portfolio", "testimonials", "reviews",
    "careers", "press", "sitemap", "returns", "shipping", "support", "help",
    "contact form", "get in touch", "read more", "learn more", "our team", "team",
    "page not found", "404", "contact page",
}
# Title separators — the brand almost always sits on one side of these.
_SEP = re.compile(r"\s*[|–—·•>»:]\s*|\s+-\s+")
# Clause breaks. A page title or description is rarely one searchable phrase;
# the searchable phrases live inside it.
_CLAUSE = re.compile(r"\s*[|–—·•>»:,;.!?]\s*|\s+[-&]\s+")
_WORD = re.compile(r"[a-z0-9][a-z0-9'&+.-]*")

# How much each source is worth. A marked-up Product name and the home page's
# own title are the site stating its business; a sub-page title is one topic.
_WEIGHT = {"gsc": 20, "product": 6, "home": 5, "pitch": 4, "h1": 3, "title": 2}
_LABEL = {"gsc": "real searches", "product": "what you sell",
          "home": "your home page title", "pitch": "your site description",
          "h1": "page heading", "title": "page title"}

def _norm(s):
    # entity-decode first, or "&amp;" survives as the word "amp"
    s = _html.unescape(s or "")
    s = re.sub(r"\s+", " ", s).strip().lower()
    s = re.sub(r"^[^\w]+|[^\w%)]+$", "", s)
    return s


def _words(s):
    return _WORD.findall(s or "")


def _brand_tokens(domain, titles):
    """Words that are this business's name, not something anyone searches for."""
    host = engine.domain_name(domain) or ""
    toks = {w for w in _words(re.sub(r"\.(com|net|org|io|co|shop|store|app|ai|dev)\b", " ",
                                     host.replace("-", " ").replace(".", " ")))
            if len(w) > 2}
    # the segment repeated across most page titles is the brand line
    segs = collections.Counter()
    titled = [t for t in titles if t]
    for t in titled:
        for seg in _SEP.split(t):
            seg = _norm(seg)
            if seg:
                segs[seg] += 1
    for seg, n in segs.items():
        if len(titled) >= 3 and n >= max(2, len(titled) * 0.4):
            toks |= {w for w in _words(seg) if len(w) > 2}
    return toks


def _usable(phrase, brand):
    """A phrase worth searching: not boilerplate, not just the brand, not a sentence."""
    if not phrase or phrase in _BOILER:
        return False
    if "," in phrase or "?" in phrase:      # reads as prose, not as a query
        return False
    ws = _words(phrase)
    if not 1 <= len(ws) <= 5:
        return False
    if ws[0] in _LEADIN:
        return False
    if all(w in _STOP or w in brand or w.isdigit() for w in ws):
        return False
    if len(phrase) < 4 or len(phrase) > 60:
        return False
    return True


def _grams(text, brand):
    """Searchable phrases inside a line of copy.

    "Best Prop Trading Firm For Forex and Futures" is not itself a query, but
    "prop trading firm" is — so every clause yields its 2- and 3-word runs of
    content words, plus the clause itself when it is already short enough.
    """
    out = []
    for clause in _CLAUSE.split(text or ""):
        ws = _words(_norm(clause))
        if not ws or all(w in brand for w in ws):
            continue                      # the brand line of a title, on its own
        if 1 <= len(ws) <= 4 and not any(w in _STOP or w in _FILLER for w in ws):
            out.append(" ".join(ws))
        for n in (3, 2):
            for i in range(len(ws) - n + 1):
                g = ws[i:i + n]
                # a brand word inside a real phrase is fine ("acme trail shoes");
                # a phrase that is *only* brand is not
                if any(w in _STOP or w in _FILLER or w.isdigit() for w in g):
                    continue
                if all(w in brand for w in g):
                    continue
                out.append(" ".join(g))
    return out


def _candidates(ctx, brand):
    """(phrase, source) straight from the page content, before scoring."""
    out = []
    for n in (ctx.get("offer_names") or []):
        out.append((_norm(n), "product"))
        out += [(g, "product") for g in _grams(n, brand)]
    # the home page states the business; sub-pages state one topic each
    titles = [t for t in (ctx.get("page_titles") or []) if t]
    home = ctx.get("title") or (titles[0] if titles else "")
    out += [(g, "home") for g in _grams(home, brand)]
    out += [(g, "pitch") for g in _grams(ctx.get("meta_description") or "", brand)]
    for h in (ctx.get("page_h1s") or []):
        out += [(g, "h1") for g in _grams(h, brand)]
    for t in titles:
        if t == home:
            continue
        out += [(g, "title") for g in _grams(t, brand)]
    return out


def _shape(phrase):
    """Two or three words is what people search; a model number isn't. Three beats
    two, because "prop trading firm" finds rivals where "prop trading" finds news."""
    n = len(_words(phrase))
    return {1: 0, 2: 3, 3: 4, 4: 1}.get(n, -1)


def mine(ctx, limit=8):
    """Rank keyword candidates found in a crawled site's own content."""
    titles = [t for t in ((ctx.get("page_titles") or []) + [ctx.get("title") or ""]) if t]
    brand = _brand_tokens(ctx.get("url") or ctx.get("domain") or "", titles)

    scored = {}
    for phrase, source in _candidates(ctx, brand):
        if not _usable(phrase, brand):
            continue
        e = scored.setdefault(phrase, {"kw": phrase, "score": _shape(phrase),
                                       "source": source, "seen": 0})
        e["seen"] += 1
        e["score"] += _WEIGHT.get(source, 1)
        if _WEIGHT.get(source, 1) > _WEIGHT.get(e["source"], 1):
            e["source"] = source

    # appearing in several places beats appearing once; on a tie keep the more
    # specific phrase, since the vaguer one is about to absorb it in dedupe
    ranked = sorted(scored.values(), key=lambda e: (-e["score"], -e["seen"], -len(e["kw"])))

    # drop near-duplicates ("running shoes" vs "running shoes for men")
    out = []
    for e in ranked:
        if any(e["kw"] in k["kw"] or k["kw"] in e["kw"] for k in out):
            continue
        e["why"] = _LABEL.get(e["source"], e["source"])
        out.append(e)
        if len(out) >= limit:
            break
    return out


def from_gsc(rows, brand, limit=8):
    """Turn Search Console queries into keyword targets.

    A query that is purely your brand ("hola prime") is dropped — you already own
    that result and no competitor ranks against it — and one that merely mentions
    the brand ("hola prime review") sinks below the rest. Single-impression
    queries are noise, not demand.
    """
    out = []
    for r in rows or []:
        q = _norm(r.get("query"))
        ws = _words(q)
        if not q or not ws or all(w in brand for w in ws):
            continue
        if r.get("impressions", 0) < 2 or len(ws) > 6:
            continue
        out.append({"kw": q, "source": "gsc", "why": _LABEL["gsc"],
                    "score": _WEIGHT["gsc"] + _shape(q),
                    # "hola prime review" is demand, but only review sites rank
                    # for it — it finds no competitors, so it goes last
                    "brandish": any(w in brand for w in ws),
                    "impressions": r.get("impressions", 0),
                    "clicks": r.get("clicks", 0),
                    "position": r.get("position", 0)})
    out.sort(key=lambda e: (e["brandish"], -e["impressions"], -e["clicks"]))

    # "running shoes" and "running shoes uk" are the same target here
    kept = []
    for e in out:
        if any(e["kw"] in k["kw"] or k["kw"] in e["kw"] for k in kept):
            continue
        kept.append(e)
        if len(kept) >= limit:
            break
    return kept


def _merge(primary, secondary, limit):
    out = list(primary)
    for e in secondary:
        if any(e["kw"] in k["kw"] or k["kw"] in e["kw"] for k in out):
            continue
        out.append(e)
        if len(out) >= limit:
            break
    return out[:limit]


def suggest(url, deep=False, gsc=None, limit=8):
    """Crawl a site and return keyword suggestions. Runs on a scan worker.

    `gsc` is Search Console's query rows when the account is connected. Those are
    measured demand, so they lead; the site's own copy fills out the rest and is
    the whole answer for a site with no Search Console.
    """
    ctx = engine.fetch_site(url, deep=deep)
    if not ctx.get("ok"):
        return {"ok": False, "error": "Couldn't reach %s" % url, "keywords": []}
    ctx.setdefault("url", url)
    titles = [t for t in ((ctx.get("page_titles") or []) + [ctx.get("title") or ""]) if t]
    brand = _brand_tokens(url, titles)
    real = from_gsc(gsc, brand, limit=limit)
    kws = _merge(real, mine(ctx, limit=limit), limit)
    return {"ok": True, "url": url, "is_shop": bool(ctx.get("is_shop")),
            "pages_read": ctx.get("pages_crawled") or 1,
            "from_search_console": len(real), "keywords": kws}
