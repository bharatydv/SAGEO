"""
Beacon auth — email + password accounts, with admin support.

Admins are set by the ADMIN_EMAILS env var. They automatically get Premium
(unlimited sites) and access to the Admin page. Passwords are hashed with
Werkzeug (bundled with Flask); the user id lives in a signed session cookie.
"""
import functools
import os
import secrets
import time

from flask import session, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash

from . import db, mailer

RESET_TTL = 60 * 60          # a reset link is good for one hour


def current_user():
    uid = session.get("uid")
    return db.user_by_id(uid) if uid else None


def login_required(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        if not session.get("uid"):
            return jsonify({"error": "login required"}), 401
        return fn(*args, **kwargs)
    return wrapper


def admin_emails():
    s = {e.strip().lower() for e in (os.getenv("ADMIN_EMAILS") or "").split(",") if e.strip()}
    solo = (os.getenv("ADMIN_EMAIL") or "").strip().lower()
    if solo:
        s.add(solo)
    return s


def seed_admin():
    """Create or refresh the admin account from ADMIN_EMAIL + ADMIN_PASSWORD on startup."""
    email = (os.getenv("ADMIN_EMAIL") or "").strip().lower()
    pw = os.getenv("ADMIN_PASSWORD") or ""
    if not email or not pw:
        return
    u = db.user_by_email(email)
    if u:
        db.set_admin(u["id"], True)
        db.set_plan(u["id"], "pro")
        db.set_password(u["id"], generate_password_hash(pw))
    else:
        uid = db.create_user(email, generate_password_hash(pw))
        db.set_admin(uid, True)
        db.set_plan(uid, "pro")


def _apply_admin(uid, email):
    """If this email is listed as an admin, grant admin + premium."""
    if email in admin_emails():
        db.set_admin(uid, True)
        db.set_plan(uid, "pro")
        return True
    return False


def admin_required(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        u = current_user()
        if not u or not u["is_admin"]:
            return jsonify({"error": "admin only"}), 403
        return fn(*args, **kwargs)
    return wrapper


def _user_out(u):
    from . import billing
    plan = billing.plan_of(u)
    ends = billing.trial_ends(u) if u["plan"] == "free" else None
    return {"email": u["email"], "plan": plan, "admin": bool(u["is_admin"]),
            "billing_plan": u["plan"], "sites_limit": billing.effective_limit(u),
            "features": billing.plan_info(plan)["features"],
            "trial_ends": ends.strftime("%Y-%m-%dT%H:%M:%SZ") if ends else None,
            "created": (u["created_at"] or "")[:10] if "created_at" in u.keys() else ""}


def _payload():
    d = request.get_json(force=True, silent=True) or {}
    return (d.get("email") or "").strip().lower(), (d.get("password") or "")


def signup():
    email, pw = _payload()
    if "@" not in email or "." not in email:
        return jsonify({"error": "Enter a valid email address"}), 400
    if len(pw) < 8:
        return jsonify({"error": "Password must be at least 8 characters"}), 400
    if db.user_by_email(email):
        return jsonify({"error": "That email already has an account — sign in instead"}), 400
    uid = db.create_user(email, generate_password_hash(pw))
    session["uid"] = uid
    _apply_admin(uid, email)
    return jsonify(_user_out(db.user_by_id(uid)))


def login():
    email, pw = _payload()
    u = db.user_by_email(email)
    if not u or not check_password_hash(u["password_hash"], pw):
        return jsonify({"error": "Wrong email or password"}), 401
    session["uid"] = u["id"]
    _apply_admin(u["id"], email)          # honour ADMIN_EMAILS added later
    return jsonify(_user_out(db.user_by_id(u["id"])))


def logout():
    session.clear()
    return jsonify({"ok": True})


def me():
    u = current_user()
    if not u:
        return jsonify({"error": "not logged in"}), 401
    return jsonify(_user_out(u))


# ---- password management --------------------------------------------------- #
def change_password():
    """Change the password of the account that is already signed in."""
    u = current_user()
    if not u:
        return jsonify({"error": "login required"}), 401
    d = request.get_json(force=True, silent=True) or {}
    current = d.get("current") or ""
    new = d.get("new") or ""
    if not check_password_hash(u["password_hash"], current):
        return jsonify({"error": "Your current password is wrong"}), 400
    if len(new) < 8:
        return jsonify({"error": "New password must be at least 8 characters"}), 400
    if new == current:
        return jsonify({"error": "That is the password you already have"}), 400
    db.set_password(u["id"], generate_password_hash(new))
    return jsonify({"ok": True})


def _reset_link(token):
    base = (os.getenv("APP_URL") or "http://localhost:5000").rstrip("/")
    return "%s/#/reset/%s" % (base, token)


def forgot_password():
    """Email a one-hour reset link.

    The reply never says whether the address has an account — that would turn
    this endpoint into a way to enumerate customers. The only thing it reports
    honestly is whether this server can send mail at all, because a user staring
    at a link that will never arrive is worse than being told mail is off.
    """
    email = (request.get_json(force=True, silent=True) or {}).get("email", "").strip().lower()
    if not mailer.configured():
        return jsonify({"error": "This server can't send email yet. Ask your "
                                 "administrator to set SMTP_HOST and MAIL_FROM.",
                        "mail_off": True}), 503
    u = db.user_by_email(email)
    if u:
        token = secrets.token_urlsafe(32)
        db.create_reset(u["id"], token, time.time() + RESET_TTL)
        link = _reset_link(token)
        html = mailer.layout(
            "Reset your password",
            "<p>Someone asked to reset the password for <b>%s</b>. The link below "
            "works once and expires in an hour.</p>"
            "<p style='color:#71757F;font-size:12.5px'>If that wasn't you, ignore "
            "this email — nothing has changed.</p>" % u["email"],
            cta="Choose a new password", cta_url=link,
            footer="This link expires in 1 hour and can only be used once.")
        mailer.send_async(u["email"], "Reset your SAGEO password", html,
                          user_id=u["id"], kind="reset")
    return jsonify({"ok": True, "sent": True})


def reset_password():
    """Consume a reset token and set the new password."""
    d = request.get_json(force=True, silent=True) or {}
    token = (d.get("token") or "").strip()
    new = d.get("password") or ""
    row = db.reset_by_token(token) if token else None
    if not row or row["used_at"] or row["expires_at"] < time.time():
        return jsonify({"error": "That reset link has expired or was already used. "
                                 "Ask for a new one."}), 400
    if len(new) < 8:
        return jsonify({"error": "Password must be at least 8 characters"}), 400
    if not db.use_reset(token):           # lost the race with another tab
        return jsonify({"error": "That reset link was already used"}), 400
    db.set_password(row["user_id"], generate_password_hash(new))
    session["uid"] = row["user_id"]       # sign them straight in
    return jsonify(_user_out(db.user_by_id(row["user_id"])))


def delete_account():
    """Close the account. Sites, scans, share links and tokens go with it."""
    u = current_user()
    if not u:
        return jsonify({"error": "login required"}), 401
    d = request.get_json(force=True, silent=True) or {}
    if not check_password_hash(u["password_hash"], d.get("password") or ""):
        return jsonify({"error": "Enter your password to confirm"}), 400
    if u["is_admin"]:
        return jsonify({"error": "Admin accounts can't be deleted from here"}), 400
    db.delete_user(u["id"])
    session.clear()
    return jsonify({"ok": True})
