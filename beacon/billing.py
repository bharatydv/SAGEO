"""
SAGEO billing — a 7-day free trial, two monthly plans via Stripe (with a free test
mode), and a custom plan that's agreed by email and set by an admin.

Every tier below is enforced somewhere: site count in app.py, scans per day in
jobs.py, and the feature flags by `allows()`. Nothing is advertised that the
code doesn't actually gate — a "Growth" price with no Growth behaviour behind
it is the fastest way to make a product feel fake.

The trial is the "free" plan plus the account's age: after TRIAL_DAYS it turns
into "expired", which keeps the account readable but runs nothing new — no
scans, no new sites, no paid lookups — until a plan is chosen.

Without Stripe keys, "upgrade" flips the account to that plan so the whole flow
can be walked through for free. Set STRIPE_SECRET_KEY plus a price id per paid
plan to turn on real billing.
"""
import datetime
import os

from flask import request, jsonify

from . import db, auth

TRIAL_DAYS = 7
_ALL = ["export", "share", "alerts", "scheduled", "visibility", "research", "whitelabel"]

# name, price, site limit, and the features the plan unlocks. The keys stay
# free/pro/agency so stored accounts and STRIPE_PRICE_* settings keep working.
PLANS = {
    "free": {
        "name": "Free trial",
        "price": 0,
        "sites": 1,
        "blurb": "The whole product on one site for %d days. No card." % TRIAL_DAYS,
        "features": list(_ALL),
        "includes": ["1 site", "%d days, every feature" % TRIAL_DAYS, "All 184 checks",
                     "AI share of voice", "Keyword, backlink & domain research",
                     "Read-only when it ends"],
    },
    "pro": {
        "name": "Starter",
        "price": 19,
        "sites": 3,
        "blurb": "For a business looking after its own sites.",
        "features": [f for f in _ALL if f != "whitelabel"],
        "includes": ["3 sites", "All 184 checks", "Nightly re-scans + rank tracking",
                     "AI share of voice", "Keyword, backlink & domain research",
                     "Shareable reports + email alerts"],
    },
    "agency": {
        "name": "Growth",
        "price": 79,
        "sites": 10,
        "blurb": "More sites, and reports under your own brand.",
        "features": list(_ALL),
        "includes": ["10 sites", "Everything in Starter", "White-label reports",
                     "Your logo, colour and footer", "6x the daily research lookups"],
    },
    "custom": {
        "name": "Custom",
        "price": None,
        "sites": int(os.getenv("CUSTOM_SITE_LIMIT", "100") or 100),
        "blurb": "More than 10 sites, or something specific. Tell us what you need.",
        "features": list(_ALL),
        "includes": ["As many sites as you need", "Everything in Growth",
                     "Research limits set for you", "Invoiced billing"],
    },
}
# What a lapsed trial gets: its data stays visible (and exportable), nothing new runs.
EXPIRED = {"name": "Trial ended", "price": 0, "sites": 0, "features": ["export"]}
PAID = ("pro", "agency")
ADMIN_LIMIT = 100000
# Kept as the legacy single-price variable so an existing .env keeps working.
PRICE_ENV = {"pro": ("STRIPE_PRICE_PRO", "STRIPE_PRICE_ID"),
             "agency": ("STRIPE_PRICE_AGENCY",)}

FREE_LIMIT = PLANS["free"]["sites"]      # kept: imported by older call sites
PRO_LIMIT = PLANS["pro"]["sites"]


def trial_ends(user):
    """When this account's free trial runs out (UTC), or None if it can't be told."""
    raw = (user["created_at"] or "") if "created_at" in user.keys() else ""
    try:
        start = datetime.datetime.strptime(raw[:19], "%Y-%m-%d %H:%M:%S")
    except ValueError:
        return None
    return start + datetime.timedelta(days=TRIAL_DAYS)


def plan_of(user):
    """The plan actually in force. Admins get the top tier, not a fake one; a free
    account past its trial is "expired"."""
    if user is None:
        return "free"
    if "is_admin" in user.keys() and user["is_admin"]:
        return "agency"
    p = user["plan"]
    if p not in PLANS:
        p = "free"
    if p == "free":
        ends = trial_ends(user)
        if ends is not None and datetime.datetime.utcnow() >= ends:
            return "expired"
    return p


def plan_info(plan):
    return EXPIRED if plan == "expired" else PLANS.get(plan, PLANS["free"])


def active(user):
    """False once a trial has lapsed: the account may look, but not run anything."""
    return plan_of(user) != "expired"


def plan_limit(plan):
    return plan_info(plan)["sites"]


def effective_limit(user):
    """How many sites this specific user may have."""
    if user is not None and "is_admin" in user.keys() and user["is_admin"]:
        return ADMIN_LIMIT
    return plan_limit(plan_of(user))


def allows(user, feature):
    """Is a feature on for this account? The single source of truth for gating."""
    return feature in plan_info(plan_of(user))["features"]


def price_id(plan):
    for var in PRICE_ENV.get(plan, ()):
        v = os.getenv(var)
        if v:
            return v
    return None


def catalogue():
    """The plans, for the pricing page and the upgrade modal."""
    out = []
    for key, p in PLANS.items():
        out.append({"key": key, "name": p["name"], "price": p["price"],
                    "sites": p["sites"], "blurb": p["blurb"],
                    "includes": p["includes"],
                    "live": bool(_stripe() and price_id(key)) if key in PAID else True})
    return out


def contact_email():
    """Where the Custom plan's "Contact us" button writes to."""
    return (os.getenv("CONTACT_EMAIL") or "").strip()


def _stripe():
    key = os.getenv("STRIPE_SECRET_KEY")
    if not key:
        return None
    try:
        import stripe
        stripe.api_key = key
        return stripe
    except Exception:  # noqa: BLE001
        return None


def configured():
    return bool(_stripe() and any(price_id(p) for p in PAID))


def _customer(stripe, u):
    cid = u["stripe_customer_id"]
    if not cid:
        cid = stripe.Customer.create(email=u["email"]).id
        db.set_customer(u["id"], cid)
    return cid


def checkout():
    u = auth.current_user()
    if not u:
        return jsonify({"error": "login required"}), 401

    d = request.get_json(force=True, silent=True) or {}
    plan = (d.get("plan") or "pro").lower()
    if plan not in PAID:
        return jsonify({"error": "unknown plan"}), 400

    stripe = _stripe()
    price = price_id(plan)
    app_url = os.getenv("APP_URL", "http://localhost:5000")

    if not stripe or not price:
        db.set_plan(u["id"], plan)             # test upgrade
        return jsonify({"demo": True, "plan": plan})

    try:
        sess = stripe.checkout.Session.create(
            mode="subscription",
            customer=_customer(stripe, u),
            line_items=[{"price": price, "quantity": 1}],
            # The plan is carried on the subscription so the webhook knows which
            # tier was bought — price ids alone would mean mapping them back.
            subscription_data={"metadata": {"plan": plan, "user_id": str(u["id"])}},
            metadata={"plan": plan, "user_id": str(u["id"])},
            success_url=app_url + "/?billing=success",
            cancel_url=app_url + "/?billing=cancel",
        )
        return jsonify({"url": sess.url})
    except Exception as e:  # noqa: BLE001
        return jsonify({"error": str(e)}), 400


def portal():
    """Stripe's own billing portal — cancel, change card, download invoices."""
    u = auth.current_user()
    if not u:
        return jsonify({"error": "login required"}), 401
    stripe = _stripe()
    if not stripe:
        return jsonify({"error": "Billing is not configured on this server"}), 400
    if not u["stripe_customer_id"]:
        return jsonify({"error": "No billing account yet — subscribe first"}), 400
    try:
        s = stripe.billing_portal.Session.create(
            customer=u["stripe_customer_id"],
            return_url=os.getenv("APP_URL", "http://localhost:5000") + "/#/settings")
        return jsonify({"url": s.url})
    except Exception as e:  # noqa: BLE001
        return jsonify({"error": str(e)}), 400


def _plan_from(obj):
    meta = obj.get("metadata") or {}
    plan = (meta.get("plan") or "").lower()
    return plan if plan in PAID else "pro"


def webhook():
    stripe = _stripe()
    if not stripe:
        return jsonify({"error": "stripe not configured"}), 400
    secret = os.getenv("STRIPE_WEBHOOK_SECRET")
    try:
        if secret:
            event = stripe.Webhook.construct_event(
                request.data, request.headers.get("Stripe-Signature", ""), secret)
        else:
            event = request.get_json(force=True)
    except Exception as e:  # noqa: BLE001
        return jsonify({"error": str(e)}), 400

    etype = event["type"]
    obj = event["data"]["object"]
    cid = obj.get("customer")
    user = db.user_by_customer(cid) if cid else None
    if not user:
        return jsonify({"received": True})
    if etype in ("checkout.session.completed", "customer.subscription.created",
                 "customer.subscription.updated"):
        db.set_plan(user["id"], _plan_from(obj), cid)
    elif etype == "customer.subscription.deleted":
        db.set_plan(user["id"], "free")
    return jsonify({"received": True})
