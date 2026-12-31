"""
Beacon database — plain SQLite (built in, no dependency, no server, free).

One file at beacon/data/beacon.db holds users and their sites. Swap this
module for Postgres later if you outgrow it; the function names stay the same.
"""
import os
import sqlite3
import pathlib
import threading
import datetime
import time

# DB_PATH points a hosted install at its persistent disk.
DB_PATH = pathlib.Path(os.getenv("DB_PATH") or pathlib.Path(__file__).parent / "data" / "beacon.db")
_local = threading.local()


def get_db():
    if not hasattr(_local, "conn"):
        _local.conn = sqlite3.connect(DB_PATH, check_same_thread=False, timeout=30)
        _local.conn.row_factory = sqlite3.Row
        _local.conn.execute("PRAGMA foreign_keys = ON")
        _local.conn.execute("PRAGMA busy_timeout = 30000")
    return _local.conn


def init_db():
    con = sqlite3.connect(DB_PATH)
    con.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id                 INTEGER PRIMARY KEY AUTOINCREMENT,
            email              TEXT UNIQUE NOT NULL,
            password_hash      TEXT NOT NULL,
            plan               TEXT NOT NULL DEFAULT 'free',
            stripe_customer_id TEXT,
            created_at         TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS sites (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            domain     TEXT NOT NULL,
            location   TEXT DEFAULT '',
            keywords   TEXT DEFAULT '',
            markets    TEXT DEFAULT '',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS scans (
            id       INTEGER PRIMARY KEY AUTOINCREMENT,
            site_id  INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
            ts       TEXT DEFAULT CURRENT_TIMESTAMP,
            day      TEXT,
            combined INTEGER, seo INTEGER, aeo INTEGER, geo INTEGER, ai INTEGER,
            fails    INTEGER, warns INTEGER
        );
        CREATE TABLE IF NOT EXISTS scan_jobs (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
            site_id     INTEGER REFERENCES sites(id) ON DELETE CASCADE,
            url         TEXT NOT NULL,
            location    TEXT DEFAULT '',
            deep        INTEGER NOT NULL DEFAULT 0,
            pillar      TEXT,
            task        TEXT,
            source      TEXT NOT NULL DEFAULT 'manual',
            status      TEXT NOT NULL DEFAULT 'queued',
            error       TEXT,
            result      TEXT,
            created_at  TEXT DEFAULT CURRENT_TIMESTAMP,
            started_at  TEXT,
            finished_at TEXT
        );
        CREATE INDEX IF NOT EXISTS idx_jobs_status  ON scan_jobs(status, id);
        CREATE INDEX IF NOT EXISTS idx_jobs_site    ON scan_jobs(site_id, id);
        CREATE INDEX IF NOT EXISTS idx_jobs_user    ON scan_jobs(user_id, created_at);
        CREATE TABLE IF NOT EXISTS google_tokens (
            user_id       INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
            access_token  TEXT,
            refresh_token TEXT,
            expires_at    REAL
        );
        CREATE TABLE IF NOT EXISTS password_resets (
            token      TEXT PRIMARY KEY,
            user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            expires_at REAL NOT NULL,
            used_at    TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS share_links (
            token      TEXT PRIMARY KEY,
            site_id    INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
            user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            expires_at REAL,
            revoked_at TEXT,
            views      INTEGER NOT NULL DEFAULT 0,
            last_view  TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_share_site ON share_links(site_id);
        CREATE TABLE IF NOT EXISTS brands (
            user_id    INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
            name       TEXT DEFAULT '',
            color      TEXT DEFAULT '',
            logo_url   TEXT DEFAULT '',
            footer     TEXT DEFAULT '',
            reply_to   TEXT DEFAULT '',
            enabled    INTEGER NOT NULL DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS alert_prefs (
            user_id     INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
            to_addr     TEXT DEFAULT '',
            weekly      INTEGER NOT NULL DEFAULT 0,
            on_drop     INTEGER NOT NULL DEFAULT 1,
            drop_points INTEGER NOT NULL DEFAULT 5,
            last_weekly TEXT
        );
        CREATE TABLE IF NOT EXISTS email_log (
            id      INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
            kind    TEXT,
            to_addr TEXT,
            subject TEXT,
            ok      INTEGER NOT NULL DEFAULT 0,
            error   TEXT,
            ts      TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_mail_user ON email_log(user_id, id);
        CREATE TABLE IF NOT EXISTS ai_prompts (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            site_id    INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
            prompt     TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS ai_answers (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            site_id    INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
            day        TEXT NOT NULL,
            prompt     TEXT NOT NULL,
            engine     TEXT NOT NULL,
            mentioned  INTEGER NOT NULL DEFAULT 0,
            rank       INTEGER,
            sentiment  TEXT,
            brands     TEXT,
            rivals     TEXT,
            sources    TEXT,
            cited_you  INTEGER NOT NULL DEFAULT 0,
            answer     TEXT,
            ts         TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_ai_site ON ai_answers(site_id, day);
        CREATE TABLE IF NOT EXISTS rank_history (
            site_id  INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
            day      TEXT NOT NULL,
            keyword  TEXT NOT NULL,
            market   TEXT NOT NULL,
            position INTEGER,
            url      TEXT,
            PRIMARY KEY (site_id, day, keyword, market)
        );
        CREATE TABLE IF NOT EXISTS research_cache (
            key     TEXT PRIMARY KEY,
            ts      REAL NOT NULL,
            payload TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS research_log (
            id      INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
            kind    TEXT,
            target  TEXT,
            cost    REAL,
            ts      TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_research_user ON research_log(user_id, ts);
        """
    )
    try:
        con.execute("ALTER TABLE users ADD COLUMN is_admin INTEGER NOT NULL DEFAULT 0")
    except Exception:
        pass
    for col in ("keywords", "markets", "label", "ai_brand", "ai_rivals"):
        try:
            con.execute("ALTER TABLE sites ADD COLUMN %s TEXT DEFAULT ''" % col)
        except Exception:
            pass
    for col in ("pillar", "task"):
        try:
            con.execute("ALTER TABLE scan_jobs ADD COLUMN %s TEXT" % col)
        except Exception:
            pass
    try:
        # WAL lets the scan workers write while request threads read.
        con.execute("PRAGMA journal_mode = WAL")
    except Exception:
        pass
    con.commit()
    con.close()


# ---- users ---------------------------------------------------------------- #
def create_user(email, pw_hash):
    db = get_db()
    cur = db.execute("INSERT INTO users(email, password_hash) VALUES (?, ?)",
                     (email, pw_hash))
    db.commit()
    return cur.lastrowid


def user_by_email(email):
    return get_db().execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()


def user_by_id(uid):
    return get_db().execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()


def user_by_customer(cid):
    return get_db().execute("SELECT * FROM users WHERE stripe_customer_id = ?",
                            (cid,)).fetchone()


def set_plan(uid, plan, customer_id=None):
    db = get_db()
    if customer_id:
        db.execute("UPDATE users SET plan = ?, stripe_customer_id = ? WHERE id = ?",
                   (plan, customer_id, uid))
    else:
        db.execute("UPDATE users SET plan = ? WHERE id = ?", (plan, uid))
    db.commit()


def set_customer(uid, customer_id):
    db = get_db()
    db.execute("UPDATE users SET stripe_customer_id = ? WHERE id = ?",
               (customer_id, uid))
    db.commit()


def set_admin(uid, val):
    db = get_db()
    db.execute("UPDATE users SET is_admin = ? WHERE id = ?", (1 if val else 0, uid))
    db.commit()


def set_password(uid, pw_hash):
    db = get_db()
    db.execute("UPDATE users SET password_hash = ? WHERE id = ?", (pw_hash, uid))
    db.commit()


# ---- google tokens --------------------------------------------------------- #
def save_google_tokens(uid, access, refresh, expires_at):
    db = get_db()
    old = db.execute("SELECT refresh_token FROM google_tokens WHERE user_id = ?", (uid,)).fetchone()
    if not refresh and old:
        refresh = old["refresh_token"]
    db.execute("INSERT OR REPLACE INTO google_tokens(user_id, access_token, refresh_token, expires_at) "
               "VALUES (?, ?, ?, ?)", (uid, access, refresh, expires_at))
    db.commit()


def get_google_tokens(uid):
    r = get_db().execute("SELECT * FROM google_tokens WHERE user_id = ?", (uid,)).fetchone()
    return dict(r) if r else None


def delete_google_tokens(uid):
    db = get_db()
    db.execute("DELETE FROM google_tokens WHERE user_id = ?", (uid,))
    db.commit()


def all_users():
    rows = get_db().execute(
        "SELECT u.id, u.email, u.plan, u.is_admin, u.created_at, "
        "(SELECT COUNT(*) FROM sites s WHERE s.user_id = u.id) AS sites "
        "FROM users u ORDER BY u.id"
    ).fetchall()
    return [dict(r) for r in rows]


# ---- sites ---------------------------------------------------------------- #
def sites_for(uid):
    return get_db().execute("SELECT * FROM sites WHERE user_id = ? ORDER BY id",
                            (uid,)).fetchall()


def site_count(uid):
    return get_db().execute("SELECT COUNT(*) AS c FROM sites WHERE user_id = ?",
                            (uid,)).fetchone()["c"]


def add_site(uid, domain, location, keywords="", markets=""):
    db = get_db()
    cur = db.execute(
        "INSERT INTO sites(user_id, domain, location, keywords, markets) VALUES (?, ?, ?, ?, ?)",
        (uid, domain, location, keywords, markets))
    db.commit()
    return cur.lastrowid


def set_targets(sid, uid, keywords, markets):
    db = get_db()
    db.execute("UPDATE sites SET keywords = ?, markets = ? WHERE id = ? AND user_id = ?",
               (keywords, markets, sid, uid))
    db.commit()


def delete_site(uid, sid):
    db = get_db()
    db.execute("DELETE FROM sites WHERE id = ? AND user_id = ?", (sid, uid))
    db.commit()


def site_by_id(sid):
    return get_db().execute("SELECT * FROM sites WHERE id = ?", (sid,)).fetchone()


# ---- scans (stored scores + daily history) -------------------------------- #
def save_scan(site_id, sc):
    day = datetime.date.today().isoformat()
    db = get_db()
    db.execute("DELETE FROM scans WHERE site_id = ? AND day = ?", (site_id, day))
    db.execute(
        "INSERT INTO scans(site_id, day, combined, seo, aeo, geo, ai, fails, warns) "
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        (site_id, day, sc["combined"], sc["seo"], sc["aeo"], sc["geo"], sc["ai"],
         sc["fails"], sc["warns"]),
    )
    db.commit()


def latest_scan(site_id):
    r = get_db().execute("SELECT * FROM scans WHERE site_id = ? ORDER BY ts DESC LIMIT 1",
                         (site_id,)).fetchone()
    return dict(r) if r else None


def scans_for(site_id, limit=60):
    rows = get_db().execute("SELECT * FROM scans WHERE site_id = ? ORDER BY day DESC LIMIT ?",
                            (site_id, limit)).fetchall()
    return [dict(r) for r in rows][::-1]


def sites_with_latest(uid):
    return [{"id": s["id"], "dom": s["domain"], "loc": s["location"],
             "scan": latest_scan(s["id"])} for s in sites_for(uid)]


def all_sites():
    """Every site, for the nightly scheduler."""
    return get_db().execute("SELECT * FROM sites ORDER BY id").fetchall()


def scan_days(site_id, limit=2):
    rows = get_db().execute("SELECT day FROM scans WHERE site_id = ? ORDER BY day DESC LIMIT ?",
                            (site_id, limit)).fetchall()
    return [r["day"] for r in rows]


# ---- scan jobs (the queue) ------------------------------------------------ #
def create_job(user_id, site_id, url, location, deep, source="manual", pillar=None,
               task=None):
    db = get_db()
    cur = db.execute(
        "INSERT INTO scan_jobs(user_id, site_id, url, location, deep, source, pillar, task) "
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        (user_id, site_id, url, location, 1 if deep else 0, source, pillar, task))
    db.commit()
    return cur.lastrowid


def job_by_id(jid):
    return get_db().execute("SELECT * FROM scan_jobs WHERE id = ?", (jid,)).fetchone()


def job_status(jid):
    """Everything about a job except its (large) result payload."""
    return get_db().execute(
        "SELECT id, user_id, site_id, url, location, deep, pillar, task, source, status, error, "
        "created_at, started_at, finished_at FROM scan_jobs WHERE id = ?", (jid,)).fetchone()


def job_result(jid):
    r = get_db().execute("SELECT result FROM scan_jobs WHERE id = ?", (jid,)).fetchone()
    return r["result"] if r else None


def start_job(jid):
    """Claim a queued job. Returns False if another worker got there first."""
    db = get_db()
    cur = db.execute("UPDATE scan_jobs SET status = 'running', started_at = CURRENT_TIMESTAMP "
                     "WHERE id = ? AND status = 'queued'", (jid,))
    db.commit()
    return cur.rowcount > 0


def finish_job(jid, result_json):
    db = get_db()
    db.execute("UPDATE scan_jobs SET status = 'done', result = ?, error = NULL, "
               "finished_at = CURRENT_TIMESTAMP WHERE id = ?", (result_json, jid))
    db.commit()


def fail_job(jid, error):
    db = get_db()
    db.execute("UPDATE scan_jobs SET status = 'error', error = ?, "
               "finished_at = CURRENT_TIMESTAMP WHERE id = ?", (str(error)[:500], jid))
    db.commit()


def next_queued_job(running_cap):
    """The next scan to run: the account using the fewest workers goes first.

    Plain FIFO lets one account's dashboard — a shallow and a deep scan per site —
    hold the queue for minutes while another account waits behind all of it. This
    orders by how many workers each account already has, so a flood self-throttles
    and anyone else jumps straight in. Accounts already at `running_cap` are
    skipped entirely.
    """
    r = get_db().execute(
        "SELECT j.id FROM scan_jobs j "
        "LEFT JOIN (SELECT user_id, COUNT(*) AS c FROM scan_jobs WHERE status = 'running' "
        "           GROUP BY user_id) r ON r.user_id = j.user_id "
        "WHERE j.status = 'queued' AND COALESCE(r.c, 0) < ? "
        "ORDER BY COALESCE(r.c, 0) ASC, j.id ASC LIMIT 1", (running_cap,)).fetchone()
    return r["id"] if r else None


def requeue_running_jobs():
    """After a restart, jobs left 'running' have no worker — put them back in line."""
    db = get_db()
    cur = db.execute("UPDATE scan_jobs SET status = 'queued', started_at = NULL "
                     "WHERE status = 'running'")
    db.commit()
    return cur.rowcount


def jobs_today(user_id):
    return get_db().execute(
        "SELECT COUNT(*) AS c FROM scan_jobs WHERE user_id = ? AND source = 'manual' "
        "AND date(created_at) = date('now')", (user_id,)).fetchone()["c"]


def jobs_running(user_id):
    return get_db().execute(
        "SELECT COUNT(*) AS c FROM scan_jobs WHERE user_id = ? AND status = 'running'",
        (user_id,)).fetchone()["c"]


def jobs_queued(user_id):
    return get_db().execute(
        "SELECT COUNT(*) AS c FROM scan_jobs WHERE user_id = ? AND status = 'queued'",
        (user_id,)).fetchone()["c"]


def site_has_inflight(site_id):
    return get_db().execute(
        "SELECT COUNT(*) AS c FROM scan_jobs WHERE site_id = ? AND status IN ('queued', 'running')",
        (site_id,)).fetchone()["c"] > 0


def latest_job_for_site(site_id, deep=None):
    q = "SELECT id, status, deep, source, error, created_at, finished_at FROM scan_jobs WHERE site_id = ?"
    args = [site_id]
    if deep is not None:
        q += " AND deep = ?"
        args.append(1 if deep else 0)
    r = get_db().execute(q + " ORDER BY id DESC LIMIT 1", args).fetchone()
    return dict(r) if r else None


def queue_depth():
    rows = get_db().execute(
        "SELECT status, COUNT(*) AS c FROM scan_jobs WHERE status IN ('queued', 'running') "
        "GROUP BY status").fetchall()
    d = {r["status"]: r["c"] for r in rows}
    return {"queued": d.get("queued", 0), "running": d.get("running", 0)}


def prune_jobs(keep_days=7):
    """Drop finished jobs (and their stored result payloads) older than keep_days."""
    db = get_db()
    cur = db.execute("DELETE FROM scan_jobs WHERE status IN ('done', 'error') "
                     "AND created_at < datetime('now', ?)", ("-%d days" % int(keep_days),))
    db.commit()
    return cur.rowcount


# ---- stored scan results -------------------------------------------------- #
def latest_result_for_site(site_id, deep=None):
    """The newest finished scan payload for a site, for reports and exports.

    Results live on the job row, so this is whatever the last successful scan
    produced — and it disappears with the job after SCAN_JOB_KEEP_DAYS. A report
    asked for after that returns nothing rather than an older, wrong audit.
    """
    q = ("SELECT id, result, finished_at, deep FROM scan_jobs WHERE site_id = ? "
         "AND status = 'done' AND result IS NOT NULL")
    args = [site_id]
    if deep is not None:
        q += " AND deep = ?"
        args.append(1 if deep else 0)
    return get_db().execute(q + " ORDER BY deep DESC, id DESC LIMIT 1", args).fetchone()


# ---- password resets ------------------------------------------------------ #
def create_reset(user_id, token, expires_at):
    db = get_db()
    # One live token per account: asking again invalidates the older link.
    db.execute("DELETE FROM password_resets WHERE user_id = ?", (user_id,))
    db.execute("INSERT INTO password_resets(token, user_id, expires_at) VALUES (?, ?, ?)",
               (token, user_id, expires_at))
    db.commit()


def reset_by_token(token):
    return get_db().execute("SELECT * FROM password_resets WHERE token = ?",
                            (token,)).fetchone()


def use_reset(token):
    db = get_db()
    cur = db.execute("UPDATE password_resets SET used_at = CURRENT_TIMESTAMP "
                     "WHERE token = ? AND used_at IS NULL", (token,))
    db.commit()
    return cur.rowcount > 0


# ---- share links ---------------------------------------------------------- #
def create_share(user_id, site_id, token, expires_at=None):
    db = get_db()
    db.execute("INSERT INTO share_links(token, site_id, user_id, expires_at) "
               "VALUES (?, ?, ?, ?)", (token, site_id, user_id, expires_at))
    db.commit()
    return token


def share_by_token(token):
    return get_db().execute("SELECT * FROM share_links WHERE token = ?",
                            (token,)).fetchone()


def shares_for_site(site_id):
    rows = get_db().execute(
        "SELECT token, expires_at, revoked_at, views, last_view, created_at "
        "FROM share_links WHERE site_id = ? ORDER BY created_at DESC, rowid DESC",
        (site_id,)).fetchall()
    return [dict(r) for r in rows]


def share_count(user_id):
    return get_db().execute(
        "SELECT COUNT(*) AS c FROM share_links WHERE user_id = ? AND revoked_at IS NULL",
        (user_id,)).fetchone()["c"]


def revoke_share(user_id, token):
    db = get_db()
    cur = db.execute("UPDATE share_links SET revoked_at = CURRENT_TIMESTAMP "
                     "WHERE token = ? AND user_id = ? AND revoked_at IS NULL",
                     (token, user_id))
    db.commit()
    return cur.rowcount > 0


def count_share_view(token):
    db = get_db()
    db.execute("UPDATE share_links SET views = views + 1, last_view = CURRENT_TIMESTAMP "
               "WHERE token = ?", (token,))
    db.commit()


# ---- white-label branding -------------------------------------------------- #
BRAND_FIELDS = ("name", "color", "logo_url", "footer", "reply_to")


def get_brand(user_id):
    r = get_db().execute("SELECT * FROM brands WHERE user_id = ?", (user_id,)).fetchone()
    if not r:
        return {"enabled": False, "name": "", "color": "", "logo_url": "", "footer": "",
                "reply_to": ""}
    d = dict(r)
    d.pop("user_id", None)
    d["enabled"] = bool(d.get("enabled"))
    return d


def save_brand(user_id, enabled, **fields):
    vals = [fields.get(f, "") or "" for f in BRAND_FIELDS]
    db = get_db()
    db.execute(
        "INSERT INTO brands(user_id, enabled, %s) VALUES (?, ?, %s) "
        "ON CONFLICT(user_id) DO UPDATE SET enabled = excluded.enabled, %s"
        % (", ".join(BRAND_FIELDS), ", ".join("?" * len(BRAND_FIELDS)),
           ", ".join("%s = excluded.%s" % (f, f) for f in BRAND_FIELDS)),
        [user_id, 1 if enabled else 0] + vals)
    db.commit()
    return get_brand(user_id)


# ---- email alerts ---------------------------------------------------------- #
def get_alerts(user_id):
    r = get_db().execute("SELECT * FROM alert_prefs WHERE user_id = ?",
                         (user_id,)).fetchone()
    if not r:
        return {"to_addr": "", "weekly": False, "on_drop": True, "drop_points": 5,
                "last_weekly": None}
    d = dict(r)
    d.pop("user_id", None)
    d["weekly"] = bool(d["weekly"])
    d["on_drop"] = bool(d["on_drop"])
    return d


def save_alerts(user_id, to_addr, weekly, on_drop, drop_points):
    db = get_db()
    db.execute(
        "INSERT INTO alert_prefs(user_id, to_addr, weekly, on_drop, drop_points) "
        "VALUES (?, ?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET "
        "to_addr = excluded.to_addr, weekly = excluded.weekly, "
        "on_drop = excluded.on_drop, drop_points = excluded.drop_points",
        (user_id, to_addr or "", 1 if weekly else 0, 1 if on_drop else 0,
         max(1, min(50, int(drop_points or 5)))))
    db.commit()
    return get_alerts(user_id)


def mark_weekly_sent(user_id, day):
    db = get_db()
    db.execute("INSERT INTO alert_prefs(user_id, last_weekly) VALUES (?, ?) "
               "ON CONFLICT(user_id) DO UPDATE SET last_weekly = excluded.last_weekly",
               (user_id, day))
    db.commit()


def users_wanting_alerts():
    """Accounts with any alert switched on — the nightly pass reads this."""
    rows = get_db().execute(
        "SELECT a.*, u.email, u.plan, u.is_admin FROM alert_prefs a "
        "JOIN users u ON u.id = a.user_id "
        "WHERE a.weekly = 1 OR a.on_drop = 1").fetchall()
    return [dict(r) for r in rows]


def log_email(user_id, kind, to_addr, subject, ok, error=None):
    db = get_db()
    db.execute("INSERT INTO email_log(user_id, kind, to_addr, subject, ok, error) "
               "VALUES (?, ?, ?, ?, ?, ?)",
               (user_id, kind, to_addr, subject, 1 if ok else 0,
                (str(error)[:300] if error else None)))
    db.commit()


def recent_emails(user_id, limit=10):
    rows = get_db().execute(
        "SELECT kind, to_addr, subject, ok, error, ts FROM email_log "
        "WHERE user_id = ? ORDER BY id DESC LIMIT ?", (user_id, limit)).fetchall()
    return [dict(r) for r in rows]


# ---- sites (labels + account deletion) ------------------------------------ #
def set_site_label(sid, uid, label):
    db = get_db()
    db.execute("UPDATE sites SET label = ? WHERE id = ? AND user_id = ?",
               (label or "", sid, uid))
    db.commit()


def delete_user(uid):
    """Remove an account and everything hanging off it (FKs cascade)."""
    db = get_db()
    db.execute("DELETE FROM users WHERE id = ?", (uid,))
    db.commit()


def two_latest_scans(site_id):
    """Today's and the previous day's scores — what a drop alert compares."""
    rows = get_db().execute(
        "SELECT day, combined, seo, aeo, geo, ai, fails, warns FROM scans "
        "WHERE site_id = ? ORDER BY day DESC LIMIT 2", (site_id,)).fetchall()
    return [dict(r) for r in rows]


# ---- AI share of voice ---------------------------------------------------- #
def ai_prompts(site_id):
    rows = get_db().execute("SELECT id, prompt FROM ai_prompts WHERE site_id = ? ORDER BY id",
                            (site_id,)).fetchall()
    return [dict(r) for r in rows]


def set_ai_prompts(site_id, prompts):
    """Replace the tracked prompt set. History keeps the prompt text, so it survives."""
    db = get_db()
    db.execute("DELETE FROM ai_prompts WHERE site_id = ?", (site_id,))
    db.executemany("INSERT INTO ai_prompts(site_id, prompt) VALUES (?, ?)",
                   [(site_id, p) for p in prompts])
    db.commit()


def set_ai_targets(site_id, brand, rivals):
    db = get_db()
    db.execute("UPDATE sites SET ai_brand = ?, ai_rivals = ? WHERE id = ?",
               (brand, rivals, site_id))
    db.commit()


def save_ai_answers(site_id, day, rows):
    """One row per prompt x engine; a re-run on the same day replaces that day."""
    db = get_db()
    db.execute("DELETE FROM ai_answers WHERE site_id = ? AND day = ?", (site_id, day))
    db.executemany(
        "INSERT INTO ai_answers(site_id, day, prompt, engine, mentioned, rank, sentiment, "
        "brands, rivals, sources, cited_you, answer) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
        [(site_id, day, r["prompt"], r["engine"], 1 if r["mentioned"] else 0, r["rank"],
          r["sentiment"], r["brands"], r["rivals"], r["sources"], 1 if r["cited_you"] else 0,
          r["answer"]) for r in rows])
    db.commit()


def ai_answers_for_day(site_id, day):
    rows = get_db().execute("SELECT * FROM ai_answers WHERE site_id = ? AND day = ? ORDER BY id",
                            (site_id, day)).fetchall()
    return [dict(r) for r in rows]


def ai_days(site_id, limit=90):
    rows = get_db().execute("SELECT DISTINCT day FROM ai_answers WHERE site_id = ? "
                            "ORDER BY day DESC LIMIT ?", (site_id, limit)).fetchall()
    return [r["day"] for r in rows][::-1]


def ai_daily_rollup(site_id, limit=90):
    """Per-day mention counts across every engine — the share-of-voice trend line."""
    rows = get_db().execute(
        "SELECT day, COUNT(*) AS answers, SUM(mentioned) AS mentions, SUM(cited_you) AS cited "
        "FROM ai_answers WHERE site_id = ? GROUP BY day ORDER BY day DESC LIMIT ?",
        (site_id, limit)).fetchall()
    return [dict(r) for r in rows][::-1]


# ---- rank history ---------------------------------------------------------- #
def save_ranks(site_id, day, rows):
    db = get_db()
    db.executemany(
        "INSERT OR REPLACE INTO rank_history(site_id, day, keyword, market, position, url) "
        "VALUES (?, ?, ?, ?, ?, ?)",
        [(site_id, day, r["keyword"], r["market"], r["position"], r.get("url")) for r in rows])
    db.commit()


def ranks_for_day(site_id, day):
    rows = get_db().execute("SELECT keyword, market, position, url FROM rank_history "
                            "WHERE site_id = ? AND day = ?", (site_id, day)).fetchall()
    return [dict(r) for r in rows]


def rank_series(site_id, days=90):
    since = (datetime.date.today() - datetime.timedelta(days=days)).isoformat()
    rows = get_db().execute(
        "SELECT day, keyword, market, position FROM rank_history "
        "WHERE site_id = ? AND day >= ? ORDER BY day", (site_id, since)).fetchall()
    return [dict(r) for r in rows]


# ---- paid research data (DataForSEO) --------------------------------------- #
def research_cached(key, max_age):
    r = get_db().execute("SELECT ts, payload FROM research_cache WHERE key = ?",
                         (key,)).fetchone()
    if r and time.time() - r["ts"] <= max_age:
        return r["payload"]
    return None


def research_store(key, payload):
    db = get_db()
    db.execute("INSERT OR REPLACE INTO research_cache(key, ts, payload) VALUES (?, ?, ?)",
               (key, time.time(), payload))
    db.commit()


def log_research(user_id, kind, target, cost):
    db = get_db()
    db.execute("INSERT INTO research_log(user_id, kind, target, cost) VALUES (?, ?, ?, ?)",
               (user_id, kind, target, cost))
    db.commit()


def research_today(user_id):
    """Paid lookups this account made today. Cache hits are free and aren't logged."""
    return get_db().execute(
        "SELECT COUNT(*) FROM research_log WHERE user_id = ? AND ts >= date('now')",
        (user_id,)).fetchone()[0]
