"""
Tests for the SaaS layer: plan gating, reports, share links and alerts.

Everything here runs against a throwaway SQLite file, so it never touches the
real beacon.db. No network, no SMTP — mailer is stubbed where a send matters.

    python -m unittest discover tests
"""
import datetime
import os
import pathlib
import sqlite3
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

from beacon import db  # noqa: E402


def _fresh_db():
    """Point the db module at an empty file and build the schema in it."""
    fd, path = tempfile.mkstemp(suffix=".db")
    os.close(fd)
    db.DB_PATH = pathlib.Path(path)
    if hasattr(db._local, "conn"):
        db._local.conn.close()
        del db._local.conn
    db.init_db()
    return path


def _fake_user(uid=1, plan="free", admin=0, email="a@b.co", age_days=0):
    """A sqlite3.Row-alike: billing/alerts call .keys() and index by name.
    `age_days` sets created_at, which is what the free trial counts from."""
    created = (datetime.datetime.utcnow() - datetime.timedelta(days=age_days)
               ).strftime("%Y-%m-%d %H:%M:%S")
    con = sqlite3.connect(":memory:")
    con.row_factory = sqlite3.Row
    con.execute("CREATE TABLE u (id INT, email TEXT, plan TEXT, is_admin INT, created_at TEXT)")
    con.execute("INSERT INTO u VALUES (?,?,?,?,?)", (uid, email, plan, admin, created))
    return con.execute("SELECT * FROM u").fetchone()


# --------------------------------------------------------------------------- #
class PlanGating(unittest.TestCase):
    """Every advertised feature must be gated by real code, not a marketing list."""

    def setUp(self):
        from beacon import billing
        self.b = billing

    def test_trial_gets_every_feature_on_one_site(self):
        u = _fake_user(plan="free", age_days=3)
        self.assertEqual(self.b.plan_of(u), "free")
        self.assertTrue(self.b.active(u))
        for f in self.b._ALL:
            self.assertTrue(self.b.allows(u, f), f)
        self.assertEqual(self.b.effective_limit(u), 1)

    def test_trial_lapses_after_seven_days_into_read_only(self):
        u = _fake_user(plan="free", age_days=self.b.TRIAL_DAYS + 1)
        self.assertEqual(self.b.plan_of(u), "expired")
        self.assertFalse(self.b.active(u))
        self.assertEqual(self.b.effective_limit(u), 0)
        self.assertTrue(self.b.allows(u, "export"))        # its own data stays exportable
        for f in ("share", "alerts", "scheduled", "visibility", "research", "whitelabel"):
            self.assertFalse(self.b.allows(u, f), f)

    def test_a_lapsed_trial_cannot_queue_a_scan(self):
        from beacon import jobs
        u = _fake_user(plan="free", age_days=30)
        with self.assertRaises(jobs.RateLimited) as e:
            jobs._check_limits(u)
        self.assertEqual(e.exception.reason, "trial")

    def test_paying_never_expires(self):
        for plan in ("pro", "agency", "custom"):
            self.assertEqual(self.b.plan_of(_fake_user(plan=plan, age_days=400)), plan)

    def test_starter_gets_everything_but_whitelabel(self):
        u = _fake_user(plan="pro")
        for f in ("export", "share", "alerts", "scheduled", "visibility", "research"):
            self.assertTrue(self.b.allows(u, f), f)
        self.assertFalse(self.b.allows(u, "whitelabel"))

    def test_growth_and_custom_get_everything(self):
        for plan in ("agency", "custom"):
            u = _fake_user(plan=plan)
            for f in self.b._ALL:
                self.assertTrue(self.b.allows(u, f), (plan, f))

    def test_only_starter_and_growth_can_be_bought(self):
        self.assertEqual(self.b.PAID, ("pro", "agency"))
        prices = {p["key"]: p["price"] for p in self.b.catalogue()}
        self.assertEqual(prices, {"free": 0, "pro": 19, "agency": 79, "custom": None})

    def test_admin_is_treated_as_top_tier(self):
        u = _fake_user(plan="free", admin=1)
        self.assertEqual(self.b.plan_of(u), "agency")
        self.assertTrue(self.b.allows(u, "whitelabel"))
        self.assertEqual(self.b.effective_limit(u), self.b.ADMIN_LIMIT)

    def test_unknown_plan_falls_back_to_free(self):
        self.assertEqual(self.b.plan_of(_fake_user(plan="platinum")), "free")

    def test_site_limits_rise_with_the_tier(self):
        limits = [self.b.plan_limit(p) for p in ("free", "pro", "agency")]
        self.assertEqual(limits, [1, 3, 10])
        self.assertGreater(self.b.plan_limit("custom"), 10)

    def test_every_paid_only_feature_is_actually_gated(self):
        """A feature sold on one tier but never checked is a promise nothing keeps.

        Features present on every plan (exports) need no gate — the invariant is
        that anything NOT universal is asked about somewhere in the code.
        """
        every = [set(p["features"]) for p in self.b.PLANS.values()] + [set(self.b.EXPIRED["features"])]
        universal = set.intersection(*every)
        paid_only = set.union(*every) - universal
        src = pathlib.Path(__file__).resolve().parent.parent
        code = "".join((src / f).read_text(encoding="utf-8")
                       for f in ("app.py", "beacon/alerts.py", "beacon/jobs.py"))
        self.assertTrue(paid_only, "no paid-only features left to check")
        for f in sorted(paid_only):
            self.assertTrue('"%s"' % f in code,
                            "%s is advertised on a paid tier but never gated" % f)


# --------------------------------------------------------------------------- #
def _result(combined=62, statuses=("pass", "warn", "fail", "nd", "na")):
    """A scan payload shaped exactly like audits.run_all returns."""
    def checks():
        return [{"n": "Check %s" % s, "d": "found %s" % s, "s": s,
                 "fix": ("do the thing" if s in ("fail", "warn") else "")}
                for s in statuses]
    pillar = lambda name: {"name": name, "title": name, "sub": name.lower(),  # noqa: E731
                           "overall": combined, "acc": "#000", "soft": "#eee",
                           "accd": "#111",
                           "cats": [{"name": "Category one", "icon": "doc",
                                     "score": combined, "checks": checks()}]}
    return {"mode": "live", "combined": combined, "deep": True,
            "pages_crawled": 12, "pages_total": 40,
            "site": {"url": "example.com"}, "fetch": {"ok": True},
            "pillars": {"seo": pillar("SEO"), "aeo": pillar("AEO"),
                        "geo": pillar("GEO"), "ai": pillar("AI Search")}}


class Reports(unittest.TestCase):
    def setUp(self):
        _fresh_db()
        from beacon import reports
        self.r = reports
        self.res = _result()

    def test_counts_exclude_ungraded_checks_from_graded(self):
        c = self.r.counts(self.res)
        self.assertEqual(c["pass"], 4)          # one per pillar
        self.assertEqual(c["nd"], 4)
        self.assertEqual(c["na"], 4)
        self.assertEqual(c["graded"], c["pass"] + c["warn"] + c["fail"])
        self.assertEqual(c["graded"], 12)       # nd and na stay out of the score

    def test_issues_put_failures_first(self):
        rows = self.r.issues(self.res)
        self.assertEqual(rows[0]["status"], "fail")
        self.assertTrue(all(r["status"] in ("fail", "warn") for r in rows))

    def test_csv_has_one_row_per_check_plus_a_header(self):
        text = self.r.csv_checks(self.res, "example.com")
        lines = [ln for ln in text.strip().split("\n") if ln]
        self.assertEqual(len(lines), 1 + 4 * 5)
        self.assertIn("How to fix", lines[0])
        self.assertIn("Not measured", text)

    def test_report_html_is_a_whole_page_and_escapes_site_input(self):
        html = self.r.report_html({"domain": "<script>x</script>.com", "location": ""},
                                  self.res, scanned_at="2026-09-03 10:00")
        self.assertTrue(html.startswith("<!doctype html>"))
        self.assertIn("</html>", html)
        self.assertNotIn("<script>x</script>", html)
        self.assertIn("&lt;script&gt;", html)

    def test_report_carries_branding_only_when_enabled(self):
        site = {"domain": "example.com", "location": "Austin"}
        brand = {"enabled": False, "name": "Northwind", "color": "#7A4BD6",
                 "logo_url": "", "footer": "by Northwind"}
        off = self.r.report_html(site, self.res, brand=brand)
        self.assertIn("SAGEO", off)
        self.assertNotIn("Northwind", off)
        brand["enabled"] = True
        on = self.r.report_html(site, self.res, brand=brand)
        self.assertIn("Northwind", on)
        self.assertIn("#7A4BD6", on)

    def test_no_stored_scan_means_no_report(self):
        self.assertEqual(self.r.load(999), (None, None))


# --------------------------------------------------------------------------- #
class ShareLinks(unittest.TestCase):
    def setUp(self):
        _fresh_db()
        from beacon import reports
        self.r = reports
        self.uid = db.create_user("owner@example.com", "x")
        self.sid = db.add_site(self.uid, "example.com", "Austin")

    def test_a_fresh_link_resolves_to_its_site(self):
        t = self.r.create_share(self.uid, self.sid, "30")
        site, owner = self.r.resolve_share(t)
        self.assertEqual(site["id"], self.sid)
        self.assertEqual(owner, self.uid)

    def test_revoked_link_stops_resolving(self):
        t = self.r.create_share(self.uid, self.sid, "30")
        self.assertTrue(db.revoke_share(self.uid, t))
        self.assertEqual(self.r.resolve_share(t), (None, "revoked"))

    def test_expired_link_stops_resolving(self):
        t = self.r.create_share(self.uid, self.sid, "7")
        db.get_db().execute("UPDATE share_links SET expires_at = 1 WHERE token = ?", (t,))
        db.get_db().commit()
        self.assertEqual(self.r.resolve_share(t), (None, "expired"))

    def test_never_expiring_is_opt_in(self):
        default = db.share_by_token(self.r.create_share(self.uid, self.sid))
        forever = db.share_by_token(self.r.create_share(self.uid, self.sid, "never"))
        self.assertIsNotNone(default["expires_at"])
        self.assertIsNone(forever["expires_at"])

    def test_unknown_token_is_not_an_error(self):
        self.assertEqual(self.r.resolve_share("nope"), (None, "unknown"))

    def test_views_are_counted(self):
        t = self.r.create_share(self.uid, self.sid)
        db.count_share_view(t)
        db.count_share_view(t)
        self.assertEqual(db.share_by_token(t)["views"], 2)

    def test_deleting_a_site_takes_its_links_with_it(self):
        t = self.r.create_share(self.uid, self.sid)
        db.delete_site(self.uid, self.sid)
        self.assertEqual(self.r.resolve_share(t)[0], None)


# --------------------------------------------------------------------------- #
class Alerts(unittest.TestCase):
    def setUp(self):
        _fresh_db()
        from beacon import alerts
        self.a = alerts
        self.uid = db.create_user("owner@example.com", "x")
        self.sid = db.add_site(self.uid, "example.com", "")

    def _score(self, day, combined):
        db.get_db().execute(
            "INSERT INTO scans(site_id, day, combined, seo, aeo, geo, ai, fails, warns) "
            "VALUES (?,?,?,?,?,?,?,?,?)",
            (self.sid, day, combined, combined, combined, combined, combined, 3, 4))
        db.get_db().commit()

    def test_a_drop_below_the_threshold_is_ignored(self):
        self._score("2026-09-01", 70)
        self._score("2026-09-02", 67)
        self.assertEqual(self.a.find_drops(self.uid, 5), [])

    def test_a_drop_at_or_over_the_threshold_is_reported(self):
        self._score("2026-09-01", 70)
        self._score("2026-09-02", 58)
        drops = self.a.find_drops(self.uid, 5)
        self.assertEqual(len(drops), 1)
        self.assertEqual(drops[0]["drop"], 12)
        self.assertEqual(drops[0]["now"], 58)

    def test_a_rise_is_never_a_drop(self):
        self._score("2026-09-01", 50)
        self._score("2026-09-02", 80)
        self.assertEqual(self.a.find_drops(self.uid, 1), [])

    def test_one_day_of_history_cannot_produce_an_alert(self):
        self._score("2026-09-02", 40)
        self.assertEqual(self.a.find_drops(self.uid, 1), [])

    def test_nothing_is_sent_when_mail_is_not_configured(self):
        self._score("2026-09-01", 90)
        self._score("2026-09-02", 40)
        db.save_alerts(self.uid, "", False, True, 5)
        self.assertEqual(self.a.run_pass(), {"drop": 0, "weekly": 0, "skipped": 0})

    def test_a_lapsed_trial_is_skipped_even_with_mail_on(self):
        from beacon import mailer
        db.get_db().execute("UPDATE users SET created_at='2026-01-01 00:00:00' WHERE id=?",
                            (self.uid,))
        db.get_db().commit()
        self._score("2026-09-01", 90)
        self._score("2026-09-02", 40)
        db.save_alerts(self.uid, "", False, True, 5)
        real = mailer.configured
        mailer.configured = lambda: True
        try:
            self.assertEqual(self.a.run_pass()["skipped"], 1)
        finally:
            mailer.configured = real

    def test_weekly_is_only_due_on_its_day_and_once_a_week(self):
        monday = datetime.date(2026, 9, 7)
        self.assertTrue(self.a._weekly_due({"weekly": True, "last_weekly": None}, monday))
        self.assertFalse(self.a._weekly_due({"weekly": False, "last_weekly": None}, monday))
        self.assertFalse(self.a._weekly_due(
            {"weekly": True, "last_weekly": None}, monday + datetime.timedelta(days=1)))
        self.assertFalse(self.a._weekly_due(
            {"weekly": True, "last_weekly": monday.isoformat()}, monday))


# --------------------------------------------------------------------------- #
class Mailer(unittest.TestCase):
    def setUp(self):
        _fresh_db()
        from beacon import mailer
        self.m = mailer
        for k in ("SMTP_HOST", "MAIL_FROM"):
            os.environ.pop(k, None)

    def test_unconfigured_send_fails_loudly_and_is_logged(self):
        uid = db.create_user("owner@example.com", "x")
        ok, err = self.m.send("a@b.co", "Hi", "<p>hi</p>", user_id=uid, kind="test")
        self.assertFalse(ok)
        self.assertIn("not configured", err)
        log = db.recent_emails(uid)
        self.assertEqual(len(log), 1)
        self.assertEqual(log[0]["ok"], 0)

    def test_html_gets_a_readable_plain_text_fallback(self):
        text = self.m._strip("<p>Hello <b>there</b></p><p>Second</p>")
        self.assertIn("Hello there", text)
        self.assertNotIn("<", text)

    def test_layout_uses_the_brand_when_one_is_enabled(self):
        html = self.m.layout("T", "<p>b</p>",
                             brand={"enabled": True, "name": "Northwind", "color": "#123456"})
        self.assertIn("Northwind", html)
        self.assertIn("#123456", html)
        self.assertNotIn("SAGEO", html)


# --------------------------------------------------------------------------- #
class CheckCatalogue(unittest.TestCase):
    """The public check list: every check, and nothing that looks like a result."""

    def test_lists_every_check_without_verdicts(self):
        import json
        from beacon import audits
        raw = json.loads((pathlib.Path(audits.__file__).parent / "data" / "audits.json")
                         .read_text(encoding="utf-8"))
        cat = audits.catalogue()
        self.assertEqual(list(cat), audits.PILLARS)
        for p in audits.PILLARS:
            want = sum(len(c["checks"]) for c in raw[p]["cats"])
            got = [ch for c in cat[p]["cats"] for ch in c["checks"]]
            self.assertEqual(len(got), want)
            for ch in got:
                self.assertEqual(set(ch), {"n"})


if __name__ == "__main__":
    unittest.main()
