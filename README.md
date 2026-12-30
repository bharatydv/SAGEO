# SAGEO

SAGEO audits a website's visibility across **four** search surfaces and gives you a fix for every problem it finds:

- **SEO** — how well you rank in Google (72 checks)
- **AEO** — Answer Engine Optimization: featured snippets, People Also Ask, Google AI Overviews (51 checks)
- **GEO** — local / geo-targeting: Business Profile, reviews, local pack, NAP, local pages (26 checks)
- **AI Search** — getting cited by ChatGPT, Perplexity, Claude and Google AI Overviews (35 checks)

**184 graded checks**, plus AI share of voice, rank tracking with daily history, keyword / backlink / domain research, real traffic reporting, competitor comparison, score history, client-ready reports and email alerts. It ships as one Flask app: a JSON API that runs the audits, a public marketing page, and the app itself served from the same server.

> **Every check is measured, or it says it isn't.** There is no sample data. If a
> check can't be measured from your site or a connected data source, it reports
> "not measured" and is excluded from scoring — it never guesses a verdict.

---

## Quick start

```bash
pip install -r requirements.txt
python app.py
# open http://localhost:5000  → create an account
```

With no API keys, every check that only needs to fetch and crawl your site runs live immediately — that's the large majority of them. Add keys to unlock the rest.

```bash
cp .env.example .env    # then edit .env
```

---

## How it works

```
Browser (templates/index.html + static/app.css + static/app.js)
   │  POST /api/scan  { url, location, site_id, deep }   → { id }   (202, instantly)
   │  GET  /api/scan/<id>  … polled until status = done
   ▼
app.py  ──►  beacon/jobs.py  ──►  beacon/audits.py  ──►  beacon/engine.py
             (queue + workers)
                  │                      │  fetch homepage + robots.txt + sitemap + llms.txt
                  │                      │  breadth-first crawl: 4 pages (shallow) or 50 (deep),
                  │                      │  keeping the link graph for depth/orphans/duplicates
                  │                      │  extract ~60 signals per page
                  │◄─────────────────────┘  (optional) serper.dev, PageSpeed, AI engines
                  │  run 184 checks, recompute scores
                  ▼
        JSON { mode, combined, pillars: { seo, aeo, geo, ai } }
```

- `beacon/data/audits.json` — the 184 check definitions (name, description, fix) per pillar.
- `beacon/engine.py` — fetches the site once and extracts every signal the checks need.
- `beacon/audits.py` — runs a live evaluator for each check, matched by keywords in its name.
- `beacon/jobs.py` — the scan queue: background workers, rate limits, nightly re-scans.
- `beacon/competitors.py` — finds who shares your SERPs and diffs their audit against yours.
- `beacon/keywords.py` — reads target keywords off the site's own product names, headings and titles.
- `beacon/googleapi.py` — per-user Search Console OAuth + traffic reporting.
- `beacon/reports.py` — CSV exports, the print-ready report page, and share-link tokens.
- `beacon/visibility.py` — AI share of voice: tracked prompts, mentions, rank, sentiment, sources.
- `beacon/ranks.py` — rank tracking: one stored Google check per site per day, and its history.
- `beacon/dataforseo.py` — keyword, backlink and domain research from DataForSEO (cached, capped).
- `beacon/billing.py` — the free trial, the paid and custom plans, what each one unlocks, and Stripe.
- `beacon/alerts.py` — score-drop and weekly-digest emails, off the recorded history.
- `beacon/mailer.py` — plain SMTP. Not configured means "off and says so", never silent.
- `app.py` — Flask routes.
- `templates/index.html` — the shell: public landing page, auth screens, app frame.
- `static/app.css` / `static/app.js` — one design-token stylesheet (light + dark) and
  the whole client: hash router, screens, and every fetch call.

The frontend runs a fast shallow scan first, then a deep scan in the background and swaps in the fuller result. Both are queued jobs — reloading the page rejoins the scan already running for that site rather than starting a second one.

---

## API

| Method | Route | Purpose |
|-------|-------|---------|
| `GET`  | `/` | Landing page when signed out, the app when signed in |
| `GET`  | `/api/health` | `{ status, live_mode, keys, pillars, queue, mail, billing, plans }` |
| `GET`  | `/api/sites` | List tracked sites |
| `POST` | `/api/sites` | Add a site — `{ "url": "...", "location": "..." }` |
| `POST` | `/api/scan` | Queue a scan — `{ url, location, site_id, deep }` → `202 { id, status }` |
| `GET`  | `/api/scan/<id>` | Job status, plus `result` once it is `done` |
| `GET`  | `/api/scan/site/<sid>` | The newest job for a site — used to rejoin a running scan |
| `GET`  | `/api/scan` | This account's remaining scan allowance + queue depth |
| `POST` | `/api/analyze` | The same scan, but waits for it (202 + job id if it runs long) |
| `GET`  | `/api/audit/<pillar>` | Run one pillar (`seo`/`aeo`/`geo`/`ai`) — queued, waits |
| `GET`  | `/api/rankings/<sid>` | Google position per keyword × country — today's stored check; `?refresh=1` re-checks, `?peek=1` never spends |
| `GET`  | `/api/rankings/<sid>/history` | Daily position series per keyword × country |
| `GET`/`PUT` | `/api/visibility/<sid>` | AI share of voice: figures, per-prompt answers, trend / save prompts, brand, competitors (any active plan) |
| `POST` | `/api/visibility/<sid>/run` | Queue a run — every prompt on every AI engine with a key (any active plan) |
| `GET`  | `/api/research/keywords?q=&country=` | Volume, difficulty, CPC, intent, 12-month trend, ideas and related searches (any active plan) |
| `GET`  | `/api/research/domain?target=&country=` | Any domain's organic keywords, traffic, top keywords and pages (any active plan) |
| `GET`  | `/api/research/backlinks?target=` | Backlinks, referring domains, anchors, new/lost by month (any active plan) |
| `GET`  | `/api/research/status` | Whether DataForSEO is connected, and today's lookup allowance |
| `GET`  | `/api/traffic/<sid>` | Search Console clicks/impressions/CTR/position |
| `GET`  | `/api/keywords/<sid>` | Suggest target keywords, mined from the site itself |
| `GET`  | `/api/competitors/<sid>` | Domains sharing your SERPs — `?scope=world\|country\|local`, `&country=`, `&place=` |
| `GET`  | `/api/competitors/<sid>/compare?domain=` | Side-by-side audit + check gap |
| `GET`  | `/api/history/<sid>` | Daily score history |
| `POST` | `/api/auth/password` | Change your password (signed in) |
| `POST` | `/api/auth/forgot` · `/api/auth/reset` | Email a one-hour reset link, then consume it |
| `POST` | `/api/auth/delete` | Close the account and everything under it |
| `PUT`  | `/api/sites/<sid>` | Rename a site or fix its location |
| `GET`  | `/api/report/<sid>` | Report state: what's exportable, and existing share links |
| `GET`  | `/api/report/<sid>/view` | The print-ready report (Ctrl-P → PDF) |
| `GET`  | `/api/report/<sid>/csv?kind=checks\|history` | CSV export |
| `POST` | `/api/report/<sid>/share` | Mint a read-only link — `{ expires: 7\|30\|90\|never }` |
| `DELETE` | `/api/report/<sid>/share/<token>` | Revoke one |
| `GET`  | `/r/<token>` | **Public.** The shared report. No login |
| `GET`/`PUT` | `/api/brand` | White-label settings (Growth, Custom) |
| `GET`/`PUT` | `/api/alerts` | Alert preferences (any active plan) |
| `POST` | `/api/alerts/test` | Send yourself one, to prove delivery |
| `GET`  | `/api/billing/plans` | The plan catalogue |
| `POST` | `/api/billing/checkout` | Start a subscription — `{ plan: "pro"\|"agency" }` (Starter / Growth) |
| `POST` | `/api/billing/portal` | Stripe's portal: card, invoices, cancel |
| `PUT`  | `/api/admin/user/<uid>/plan` | Move an account between tiers by hand |

---

## Plans

A 7-day free trial, two monthly plans and a custom plan. Every line is enforced
somewhere in the code — site count in `app.py`, scans per day in `jobs.py`, and the
feature flags by `billing.allows()`. `tests/test_saas.py` fails the build if a
feature is sold on a tier and never actually gated.

| | Free trial — 7 days | Starter — $19/mo | Growth — $79/mo | Custom |
|---|---|---|---|---|
| Plan key | `free` | `pro` | `agency` | `custom` |
| Sites | 1 | 3 | 10 | `CUSTOM_SITE_LIMIT` (100) |
| Manual scans / day | 25 | 250 | 1000 | 1000 |
| All 184 checks | ✅ | ✅ | ✅ | ✅ |
| CSV + printable PDF, history, traffic | ✅ | ✅ | ✅ | ✅ |
| Nightly re-scans, share links, alerts | ✅ | ✅ | ✅ | ✅ |
| AI share of voice | ✅ | ✅ | ✅ | ✅ |
| Keyword, backlink & domain research | 10 lookups/day | 50 lookups/day | 300 lookups/day | 300 lookups/day |
| White-label reports & emails | ✅ | — | ✅ | ✅ |

**When the trial ends** (7 days after sign-up, counted from `users.created_at`) the
account becomes read-only: its sites, past scans and exports stay, but new scans,
new sites, rank refreshes, competitor lookups, research, share of voice and alerts
all stop until a plan is chosen. A cancelled subscription drops back to the same
state. The keys stay `free`/`pro`/`agency` so existing accounts and Stripe settings
keep working.

**Custom** isn't sold through Stripe: the "Contact us" button emails `CONTACT_EMAIL`,
and an admin moves the account onto it from the Admin screen.

Admin accounts get the top tier and unlimited sites. With no Stripe keys set,
choosing a plan switches to it instantly so the whole flow can be walked through
for free; add `STRIPE_SECRET_KEY` plus `STRIPE_PRICE_PRO` / `STRIPE_PRICE_AGENCY`
for real billing (create the Starter price at $19/month and Growth at $79/month), and
the app's own Settings page tells you which mode it is in.

---

## Reports, sharing and alerts

**Reports** are built from the scan that actually ran. If the last result has been
pruned (`SCAN_JOB_KEEP_DAYS`, default 7) there is no report — never a rebuilt guess.

- **PDF** is the browser's own print engine against a purpose-built page
  (`/api/report/<sid>/view`). No reportlab, no wkhtmltopdf, no binary dependency in
  a project whose whole install is four pip packages.
- **CSV** comes in two shapes: every check with its status and fix, or the daily
  score series.
- **Share links** (`/r/<token>`) are read-only, expire in 30 days by default,
  count their views, and can be revoked instantly. A link that lives forever is
  opt-in, because a client URL you forgot about is a problem you find out about
  years later.

**Alerts** need SMTP (`SMTP_HOST` + `MAIL_FROM`). Without it, password resets and
alerts are off and the app says so on the Settings page rather than dropping mail
quietly. Two kinds, both off the recorded daily scores:

- a **drop** alert when a site's combined score falls by more than your threshold,
- a **Monday digest** of every site and what moved.

They run only once the nightly backlog has drained, so a site part-way through a
re-scan is never reported as having collapsed.

**White-label** (Growth and Custom) replaces the SAGEO mark with your name, colour, logo and
footer — on the printed report, on every share link, and on the alert emails your
clients receive.

---

## The interface

- **Public landing page** at `/` when signed out — what the product does, what it
  checks, pricing, FAQ — with sign-in and sign-up beneath it.
- **Every screen has a URL.** `#/site/12/report`, `#/settings/alerts`,
  `#/site/12/seo` — reload lands where you were, back works, and a link to a
  specific audit is a link someone else can open.
- **Light and dark**, following the system by default, switchable and remembered.
  Every colour is a token defined once; components are written once.
- **Works on a phone**: the sidebar becomes a drawer, tables scroll inside their
  own frame, and the page body never scrolls sideways.
- **A first-run checklist** that reads live state rather than a stored flag, so it
  stays honest if you later delete a site or disconnect Google.

---

## What runs live, and what needs a key

| Check group | Source | Needs a key? |
|---|---|---|
| AI crawler access (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Bingbot) | your `robots.txt` | **No** |
| HTTPS, security headers, sitemap, canonical, robots.txt, redirect health | fetch | **No** |
| Title, meta, H1, viewport, alt text, image dimensions & formats, word count | crawl | **No** |
| JSON-LD schema types (FAQPage, LocalBusiness, Organization, HowTo, sameAs…) | crawl | **No** |
| Product schema completeness (price, availability, SKU, shipping, returns) | crawl | **No** |
| NAP consistency, location pages, areaServed, geo meta | crawl | **No** |
| Google Business Profile, Google reviews, local-pack rank, NAP vs the profile | Google Maps via serper.dev | `SERPER_API_KEY`, deep scan |
| Local checks are N/A unless the site is local (location set, LocalBusiness schema, address or a profile) | crawl | **No** |
| Outbound citations, social profiles, undisclosed affiliate links | crawl | **No** |
| Analytics & conversion tags (GA4, GTM, pixels) | crawl | **No** |
| Accessibility basics (lang, form labels, alt coverage, skip link) | crawl | **No** |
| Answer-first structure, content freshness, honest `lastmod` | crawl | **No** |
| Broken links & redirect chains | crawl | **No** (deep scan) |
| Click depth, inbound links, orphan pages, anchor-text quality | crawl (link graph) | **No** |
| Duplicate & missing titles / meta descriptions | crawl | **No** |
| Canonicals, noindex (meta + X-Robots-Tag), H1 outline, thin pages, Open Graph — every page read | crawl | **No** |
| Sitemap discovery (robots.txt, /sitemap.xml, /sitemap_index.xml, /wp-sitemap.xml) | crawl | **No** |
| Sitemap URL health — errors, redirects, noindexed URLs listed | crawl | **No** (deep scan) |
| Soft 404s, http/www redirects to one host, mixed content, TTFB, compression, favicon | crawl | **No** |
| hreflang return tags and x-default | crawl | **No** |
| Core Web Vitals — LCP, CLS, INP | Google PageSpeed | `PAGESPEED_API_KEY` |
| Rankings, snippets, PAA, AI Overviews, **competitor discovery** | serper.dev | `SERPER_API_KEY` |
| Target keyword suggestions | your own pages | **No** |
| Cited in ChatGPT / Claude / Perplexity | the model APIs | `OPENAI_API_KEY` etc. |
| Cited in Google AI Overviews, People Also Ask answers, featured snippet, brand knowledge panel | serper.dev (the real results page) | `SERPER_API_KEY` |
| AI share of voice — mentions, rank, sources | the model APIs | any of the four; sentiment needs `ANTHROPIC_API_KEY` |
| Keyword volumes, backlinks, domain traffic | DataForSEO | `DATAFORSEO_LOGIN` + `DATAFORSEO_PASSWORD` |
| Backlink checks — referring domains, spam score, anchors, broken backlinks, new vs lost (any active plan, deep scan, one cached lookup per site per week) | DataForSEO | `DATAFORSEO_LOGIN` + `DATAFORSEO_PASSWORD` |
| Malware / phishing listings (Security issues) | Google Web Risk | `WEB_RISK_API_KEY` |
| **Traffic** — clicks, impressions, CTR, position by query/page/country/device | Search Console | per-user OAuth |
| Index status (URL Inspection), keyword cannibalization, rank for question searches | Search Console | per-user OAuth, deep scan |
| Answer shape — nosnippet / max-snippet, snippet-length answers, lists, jump links, readability | crawl | **No** |
| Schema required properties per type, applicability (HowTo / QAPage / Speakable / Article), Organization & Article completeness, authoritative sameAs | crawl | **No** |

Anything without a live source was **removed from the checklist**, not shipped as a fake pass.

---

## AI share of voice

Each site tracks up to 10 prompts — the questions a buyer would type into an
assistant. A run sends every prompt to every AI engine that has a key and stores,
per answer: whether it named you, your position among the brands it named, which of
your tracked competitors it named, the pages it drew on, and (read by Claude) the
sentiment toward you. **Share of voice** is your mentions over all mentions of you
and the competitors you track. An engine without a key is "not measured" and left
out of every ratio — never counted as zero.

Claude answers with web search on (`CLAUDE_MODEL`, default `claude-opus-5-5`), so its
sources are the pages that search pulled in; Perplexity returns its own citations.
ChatGPT and Gemini answer from memory here and report no sources. Runs are queued
jobs (they count toward the daily scan allowance) and, with `SCAN_SCHEDULE=1`, repeat
nightly for sites on an active plan that have prompts.

## Research data (DataForSEO)

Keyword volumes, backlink indexes and domain traffic estimates are licensed datasets,
so they come from DataForSEO and nothing runs without an account. Each lookup is a
few live API calls; answers are cached for `RESEARCH_CACHE_DAYS` (7) and a fresh
lookup counts against `RESEARCH_DAILY_PRO` / `RESEARCH_DAILY_AGENCY`. The cost
DataForSEO reports is logged per lookup in `research_log`.

- **Research → Keyword research** — volume, difficulty, CPC, intent, 12-month trend,
  keyword ideas and related searches, per country.
- **Research → Domain overview** — any domain's organic keywords, estimated traffic and
  its value, top keywords and pages, and its backlinks.
- **Site → Backlinks** — the same backlink view for one of your sites.

## Competitors

Competitor discovery needs to know what you want to rank for, and a blank keyword
box is where most people stop. So SAGEO reads candidates off the site itself —
the names of `Product`/`Service`/`Offer` items in your JSON-LD, your H1s, your
home page title and description — and labels each suggestion with where it came
from, so you can check it rather than trust it. Pick up to five and it finds who
shares those results with you.

Who you compete with depends on where the search happens, so the set is built per
scope:

| Scope | What it asks Google | Finds |
|---|---|---|
| **Worldwide** | no locale | whoever leads the market anywhere |
| **Country** | `gl=<code>` | the players inside one country |
| **State or city** | a place string, e.g. `Texas, United States` | local rivals |

Results are the **top 5** by how many of your keywords they share, and each one
can be audited side-by-side against you.

## Notes

- Scores: `pass = 1`, `warning = 0.5`, `fail = 0`, averaged per category then per pillar. `N/A` and `not measured` checks are excluded.
- Product checks report `N/A` automatically on sites that aren't online stores.
- Sites, users and daily scores live in `beacon/data/beacon.db` (SQLite). Back it up.
- The AI-engine and serper calls are best-effort; if a provider changes an endpoint or model name, adjust it in `beacon/engine.py`.
- Scans run on a background worker pool (`SCAN_WORKERS`, default 2), not on the web request, so a deep crawl of a large site never holds a web thread. That pool is also the limit on how many sites are crawled at once — raise it if your host has the bandwidth.
- Jobs are rows in `scan_jobs`, so a status poll works from any thread and a restart re-queues whatever was mid-flight. That recovery assumes a single app process (what `python app.py` runs) — scale with `SCAN_WORKERS`, not by starting the app twice against the same database. Finished jobs keep their result for `SCAN_JOB_KEEP_DAYS` (7) and are then pruned.
- Every path that crawls goes through the queue — the audit routes, the admin site view, and a competitor comparison (which is two full audits). The blocking ones wait on their job for `SCAN_WAIT_SECONDS` and hand back a job id if it runs longer.
- Rate limits: `SCAN_DAILY_FREE` / `SCAN_DAILY_PRO` / `SCAN_DAILY_AGENCY` manual scans per account per day (admins unlimited), and `SCAN_CONCURRENCY` workers one account may occupy at once — a dashboard of ten sites queues them all and they run a couple at a time, rather than being refused. Only a genuinely huge backlog (`SCAN_QUEUE_MAX`) or the daily cap returns `429`, with a `Retry-After` and a `reason`.
- Set `SCAN_SCHEDULE=1` to re-scan sites once a day at `SCAN_HOUR`, filling in score history unattended and firing alerts once the backlog drains. It is off by default because each pass spends PageSpeed / serper / AI credits. Only accounts on a plan that includes nightly re-scans are queued — the free tier is skipped rather than quietly given a paid feature.
- Password reset tokens are single-use, expire in an hour, and asking again invalidates the previous link. `/api/auth/forgot` never reveals whether an address has an account; the one thing it does report is whether the server can send mail at all.
- Deleting an account cascades: sites, scans, jobs, share links, branding, alert preferences and Google tokens go in the same transaction, and share links stop resolving immediately.
- `python -m unittest discover tests` runs both suites — the crawl-graph tests against a fake web, and the SaaS tests (plan gating, reports, share links, alerts) against a throwaway database. Neither touches the network or your real `beacon.db`.

## Admin login

Your admin account is created automatically from `.env`:

```
ADMIN_EMAIL=admin@sageo.app
ADMIN_PASSWORD=ChangeThisToAStrongPassword
```

On startup SAGEO creates that account (or updates its password) and marks it as admin: every feature and unlimited sites. Change them in `.env` and restart to rotate. Add more admins with `ADMIN_EMAILS`.

## Running in production

1. Fill in `.env` — at minimum a strong `FLASK_SECRET_KEY`, your `ADMIN_EMAIL` and `ADMIN_PASSWORD`, and `FLASK_DEBUG=0`.
2. `pip install -r requirements.txt`
3. `python app.py`

With `FLASK_DEBUG=0` (the default) SAGEO serves with **waitress**, a production WSGI server.

Before you take payment or send a client a link, set:

- `COOKIE_SECURE=1` — you are behind HTTPS.
- `APP_URL` — your real domain. Share links, reset links and OAuth redirects are all built from it, so a wrong value ships clients a URL that doesn't resolve. Add that domain's `/api/google/callback` to your Google OAuth client.
- `SMTP_HOST` + `MAIL_FROM` — otherwise password resets and alerts stay off.
- `STRIPE_SECRET_KEY`, `STRIPE_PRICE_PRO`, `STRIPE_PRICE_AGENCY`, `STRIPE_WEBHOOK_SECRET` — otherwise plan changes are free and instant, which is right for a demo and wrong for a launch. Point the Stripe webhook at `/api/billing/webhook`.

Settings → Connections shows the live state of every one of these, so you can check the running server rather than the file you think you edited.
