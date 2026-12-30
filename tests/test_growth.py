"""
Tests for rank history, AI share of voice and the DataForSEO research layer.

No network: DataForSEO responses are fixtures shaped like the v3 docs, AI
answers are plain strings, and SERP calls are stubbed. Runs against a throwaway
SQLite file like the other suites.

    python -m unittest discover tests
"""
import datetime
import json
import os
import pathlib
import sys
import unittest
from unittest import mock

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))

from beacon import billing, dataforseo, db, engine, ranks, visibility  # noqa: E402
from test_saas import _fake_user, _fresh_db  # noqa: E402


def _envelope(*results, task_code=20000, cost=0.01):
    return {"status_code": 20000, "status_message": "Ok.", "cost": cost,
            "tasks": [{"status_code": task_code, "status_message": "Ok.", "cost": cost,
                       "result": list(results)}]}


# --------------------------------------------------------------------------- #
class DataForSEOParsing(unittest.TestCase):
    def test_envelope_checks_the_task_status_not_just_the_top_level(self):
        with self.assertRaises(dataforseo.ResearchError):
            dataforseo.parse_envelope(_envelope({}, task_code=40501))
        res, cost = dataforseo.parse_envelope(_envelope({"items": []}, cost=0.02))
        self.assertEqual(cost, 0.02)

    def test_keyword_overview_reads_volume_difficulty_and_a_chronological_trend(self):
        item = {"keyword": "prop firm",
                "keyword_info": {"search_volume": 9900, "cpc": 3.1, "competition": 0.4,
                                 "monthly_searches": [
                                     {"year": 2026, "month": 2, "search_volume": 8000},
                                     {"year": 2026, "month": 1, "search_volume": 7000}]},
                "keyword_properties": {"keyword_difficulty": 61},
                "search_intent_info": {"main_intent": "commercial"}}
        row = dataforseo.parse_keyword_overview([{"items": [item]}])[0]
        self.assertEqual((row["volume"], row["difficulty"], row["intent"]),
                         (9900, 61, "commercial"))
        self.assertEqual(row["trend"], [7000, 8000])

    def test_related_keywords_are_nested_under_keyword_data_but_suggestions_are_not(self):
        flat = {"keyword": "a", "keyword_info": {"search_volume": 10},
                "keyword_properties": {"keyword_difficulty": 5}}
        nested = {"keyword_data": flat, "depth": 1}
        self.assertEqual(dataforseo.parse_suggestions([{"items": [flat]}])[0]["volume"], 10)
        self.assertEqual(dataforseo.parse_related([{"items": [nested]}])[0]["volume"], 10)

    def test_items_are_collected_across_every_result_entry(self):
        res = [{"seed_keyword": "x", "items": [{"keyword": "a"}]}, {"items": [{"keyword": "b"}]}]
        self.assertEqual([r["keyword"] for r in dataforseo.parse_suggestions(res)], ["a", "b"])

    def test_domain_overview_sums_position_buckets(self):
        res = [{"items": [{"metrics": {"organic": {"count": 120, "etv": 456.7, "pos_1": 2,
                                                   "pos_2_3": 3, "pos_4_10": 10}}}]}]
        org = dataforseo.parse_domain_overview(res)["organic"]
        self.assertEqual((org["keywords"], org["top3"], org["top10"]), (120, 5, 15))

    def test_ranked_keywords_and_new_lost_paths(self):
        rk = [{"items": [{"keyword_data": {"keyword": "k", "keyword_info": {"search_volume": 50}},
                          "ranked_serp_element": {"serp_item": {"rank_group": 4,
                                                                "url": "https://x.com/p",
                                                                "etv": 3.2}}}]}]
        self.assertEqual(dataforseo.parse_ranked_keywords(rk)[0]["position"], 4)
        nl = [{"items": [{"date": "2026-09-30 00:00:00 +00:00", "new_backlinks": 7,
                          "lost_backlinks": 2}]}]
        self.assertEqual(dataforseo.parse_new_lost(nl)[0]["date"], "2026-09-30")

    def test_clean_target_strips_scheme_www_and_path(self):
        self.assertEqual(dataforseo.clean_target("https://www.Example.com/a?b=1"), "example.com")


class ResearchLookups(unittest.TestCase):
    def setUp(self):
        self.path = _fresh_db()
        uid = db.create_user("pro@b.co", "x")
        db.set_plan(uid, "pro")
        self.pro = db.user_by_id(uid)

    def tearDown(self):
        os.environ.pop("DATAFORSEO_LOGIN", None)
        os.environ.pop("DATAFORSEO_PASSWORD", None)

    def test_without_credentials_it_says_so_instead_of_estimating(self):
        with self.assertRaises(dataforseo.ResearchError) as e:
            dataforseo.domain_overview(self.pro, "example.com")
        self.assertIn("DATAFORSEO_LOGIN", str(e.exception))

    def test_a_cached_answer_is_served_free_and_without_credentials(self):
        db.research_store("dom|us|example.com", json.dumps({"target": "example.com"}))
        out = dataforseo.domain_overview(self.pro, "https://example.com")
        self.assertTrue(out["cached"])
        self.assertEqual(db.research_today(self.pro["id"]), 0)

    def test_paid_lookups_are_logged_and_capped_per_day(self):
        os.environ["DATAFORSEO_LOGIN"], os.environ["DATAFORSEO_PASSWORD"] = "u", "p"
        calls = []

        def fake_post(path, task):
            calls.append(path)
            return [{"items": []}], 0.01
        with mock.patch.object(dataforseo, "_post", fake_post), \
                mock.patch.dict(dataforseo.DAILY, {"pro": 1}):
            dataforseo.backlinks(self.pro, "a.com")
            self.assertEqual(len(calls), 4)
            self.assertEqual(db.research_today(self.pro["id"]), 1)
            dataforseo.backlinks(self.pro, "a.com")          # cached: no new spend
            self.assertEqual(len(calls), 4)
            with self.assertRaises(dataforseo.ResearchError):
                dataforseo.backlinks(self.pro, "b.com")      # over the cap

    def test_research_and_visibility_stop_when_the_trial_lapses(self):
        trial = _fake_user(uid=2, plan="free", age_days=2)
        lapsed = _fake_user(uid=3, plan="free", age_days=30)
        for f in ("research", "visibility"):
            self.assertTrue(billing.allows(trial, f))
            self.assertFalse(billing.allows(lapsed, f))
            self.assertTrue(billing.allows(self.pro, f))
        self.assertGreater(dataforseo.daily_limit(trial), 0)
        self.assertEqual(dataforseo.daily_limit(lapsed), 0)


# --------------------------------------------------------------------------- #
class ShareOfVoice(unittest.TestCase):
    def test_brand_matches_however_the_answer_spells_it(self):
        for text in ("Try Hola Prime.", "hola-prime is good", "HolaPrime rocks"):
            self.assertIsNotNone(visibility.first_mention(text, "Hola Prime"), text)
        self.assertIsNone(visibility.first_mention("Holapr imeX", "Hola Prime"))
        self.assertIsNone(visibility.first_mention("acme", "Ace"))

    def test_rank_is_order_of_first_mention_among_you_and_rivals(self):
        text = "Top picks: FTMO, then Hola Prime, and The5ers. See holaprime.com."
        r = visibility.read_answer(text, ["https://www.holaprime.com/faq", "https://x.com"],
                                   "Hola Prime", "holaprime.com", ["FTMO", "The5ers", "Topstep"])
        self.assertTrue(r["mentioned"])
        self.assertEqual(r["rank"], 2)
        self.assertEqual(r["rivals"], ["FTMO", "The5ers"])
        self.assertTrue(r["cited_you"])

    def test_claude_sources_come_from_citations_then_search_results(self):
        blocks = [{"type": "text", "text": "x", "citations": [{"url": "https://a.com/1"}]},
                  {"type": "web_search_tool_result",
                   "content": [{"type": "web_search_result", "url": "https://b.com/2"},
                               {"type": "web_search_result", "url": "https://a.com/1"}]},
                  {"type": "web_search_tool_result", "content": {"error_code": "max_uses_exceeded"}}]
        self.assertEqual(engine._claude_sources(blocks), ["https://a.com/1", "https://b.com/2"])

    def test_an_answer_that_skips_you_has_no_rank(self):
        r = visibility.read_answer("FTMO is best.", [], "Hola Prime", "holaprime.com", ["FTMO"])
        self.assertEqual((r["mentioned"], r["rank"], r["cited_you"]), (False, None, False))

    def test_share_of_voice_is_your_mentions_over_the_tracked_field(self):
        rows = [
            {"engine": "claude", "mentioned": 1, "rank": 1, "rivals": json.dumps(["FTMO"]),
             "sentiment": "positive", "sources": json.dumps(["https://a.com/x"]),
             "cited_you": 0, "brands": json.dumps(["Hola Prime", "FTMO", "Apex"])},
            {"engine": "chatgpt", "mentioned": 0, "rank": None, "rivals": json.dumps(["FTMO"]),
             "sentiment": None, "sources": "[]", "cited_you": 0, "brands": None},
        ]
        s = visibility.summarize(rows, "Hola Prime", ["FTMO"])
        self.assertEqual(s["mention_rate"], 50)
        self.assertEqual(s["share_of_voice"], 33)            # 1 of (1 you + 2 FTMO)
        self.assertEqual(s["sentiment"], {"positive": 1, "neutral": 0, "negative": 0})
        self.assertEqual(s["others"], [{"name": "Apex", "mentions": 1}])
        self.assertEqual(s["engines"]["chatgpt"]["rate"], 0)

    def test_no_sentiment_without_a_classifier_is_reported_as_not_measured(self):
        rows = [{"engine": "gemini", "mentioned": 1, "rank": 1, "rivals": "[]",
                 "sentiment": None, "sources": "[]", "cited_you": 0, "brands": None}]
        self.assertIsNone(visibility.summarize(rows, "X", [])["sentiment"])

    def test_a_run_stores_only_answers_that_came_back(self):
        path = _fresh_db()  # noqa: F841
        uid = db.create_user("a@b.co", "x")
        sid = db.add_site(uid, "holaprime.com", "", "prop firm", "us")
        db.set_ai_prompts(sid, ["best prop firm?"])
        db.set_ai_targets(sid, "Hola Prime", "FTMO")
        answers = {"claude": lambda q: {"text": "Hola Prime and FTMO.", "sources": []},
                   "chatgpt": lambda q: None}
        with mock.patch.dict(engine.ANSWER, answers), \
                mock.patch.object(visibility, "engines_live", lambda: ["claude", "chatgpt"]), \
                mock.patch.object(visibility, "classify", lambda t, b: {}):
            out = visibility.run(sid)
        self.assertEqual(out["answers"], 1)
        rep = visibility.report(db.site_by_id(sid))
        self.assertEqual(rep["summary"]["share_of_voice"], 50)
        self.assertEqual(list(rep["by_prompt"][0]["engines"]), ["claude"])


# --------------------------------------------------------------------------- #
class RankHistory(unittest.TestCase):
    def setUp(self):
        self.path = _fresh_db()
        uid = db.create_user("r@b.co", "x")
        self.sid = db.add_site(uid, "example.com", "", "widgets,gadgets", "us,gb")
        os.environ["SERPER_API_KEY"] = "test"

    def tearDown(self):
        os.environ.pop("SERPER_API_KEY", None)

    def test_one_check_a_day_is_reused_unless_forced(self):
        calls = []

        def fake_serper(q, domain=None, gl=None, hl=None):
            calls.append((q, gl))
            return {"position": 3 if gl == "us" else None, "url": "https://example.com/w"}
        with mock.patch.object(engine, "serper", fake_serper):
            t = ranks.table(db.site_by_id(self.sid))
            self.assertEqual(len(calls), 4)
            ranks.table(db.site_by_id(self.sid))
            self.assertEqual(len(calls), 4)
            ranks.table(db.site_by_id(self.sid), force=True)
            self.assertEqual(len(calls), 8)
        self.assertEqual(t["rows"][0]["cells"][0]["position"], 3)
        self.assertIsNone(t["rows"][0]["cells"][1]["position"])

    def test_history_is_a_daily_series_per_keyword_and_market(self):
        today = datetime.date.today()
        for back, pos in ((2, 9), (1, 6), (0, 4)):
            day = (today - datetime.timedelta(days=back)).isoformat()
            db.save_ranks(self.sid, day, [{"keyword": "widgets", "market": "us",
                                           "position": pos}])
        h = ranks.history(db.site_by_id(self.sid))["series"]
        self.assertEqual(len(h), 1)
        self.assertEqual([p["position"] for p in h[0]["points"]], [9, 6, 4])
        self.assertEqual((h[0]["best"], h[0]["first"], h[0]["last"]), (4, 9, 4))

    def test_a_failed_serp_call_is_absent_not_unranked(self):
        with mock.patch.object(engine, "serper", lambda *a, **k: None):
            self.assertEqual(ranks.check(db.site_by_id(self.sid)), [])
        self.assertEqual(db.ranks_for_day(self.sid, datetime.date.today().isoformat()), [])


if __name__ == "__main__":
    unittest.main()
