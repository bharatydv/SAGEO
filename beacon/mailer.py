"""
SAGEO email — plain SMTP, no third-party service, no dependency.

Password resets and alerts both need mail. Rather than pretend, this module has
one honest state: `configured()` is False until SMTP_HOST and MAIL_FROM are set,
and every caller shows the user that mail is off instead of silently dropping
messages. Each attempt is written to email_log so Settings can show what was
actually sent, and whether it failed.

Env:
    SMTP_HOST, SMTP_PORT (587), SMTP_USER, SMTP_PASS
    SMTP_SECURITY=tls|ssl|none   how to connect (default tls)
    MAIL_FROM="SAGEO <no-reply@yourdomain.com>"
"""
import os
import smtplib
import ssl
import threading
from email.message import EmailMessage
from email.utils import formataddr, parseaddr

from . import db

TIMEOUT = 20


def _env(name, default=""):
    return (os.getenv(name) or default).strip()


def configured():
    return bool(_env("SMTP_HOST") and _env("MAIL_FROM"))


def status():
    """What Settings shows about mail delivery."""
    return {"configured": configured(), "host": _env("SMTP_HOST"),
            "from": _env("MAIL_FROM"), "security": _env("SMTP_SECURITY", "tls")}


def _connect():
    host = _env("SMTP_HOST")
    security = _env("SMTP_SECURITY", "tls").lower()
    port = int(_env("SMTP_PORT") or (465 if security == "ssl" else 587))
    if security == "ssl":
        s = smtplib.SMTP_SSL(host, port, timeout=TIMEOUT, context=ssl.create_default_context())
    else:
        s = smtplib.SMTP(host, port, timeout=TIMEOUT)
        if security != "none":
            s.starttls(context=ssl.create_default_context())
    user, pw = _env("SMTP_USER"), _env("SMTP_PASS")
    if user:
        s.login(user, pw)
    return s


def _build(to_addr, subject, html, text, reply_to=None, from_name=None):
    msg = EmailMessage()
    name, addr = parseaddr(_env("MAIL_FROM"))
    msg["From"] = formataddr((from_name or name or "SAGEO", addr))
    msg["To"] = to_addr
    msg["Subject"] = subject
    if reply_to:
        msg["Reply-To"] = reply_to
    msg.set_content(text or _strip(html))
    if html:
        msg.add_alternative(html, subtype="html")
    return msg


def _strip(html):
    """A readable plain-text fallback, so the mail is not HTML-only.

    Link targets are written out beside their text. A reset email whose only URL
    lived in an href would be useless to anyone whose client blocks HTML — which
    is exactly the sort of person who needs the plain part to work. Table cells
    and bold labels break too, or a digest arrives as one run-on line.
    """
    import html as _html
    import re
    t = re.sub(r'<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', r"\2:\n\1", html or "", flags=re.S)
    t = re.sub(r"<br\s*/?>|</(p|div|tr|td|b|h1|h2|li)>", "\n", t)
    t = re.sub(r"<[^>]+>", "", t)
    t = _html.unescape(t)
    t = re.sub(r"[ \t\xa0]+", " ", t)
    t = "\n".join(line.strip() for line in t.split("\n"))
    return re.sub(r"\n{3,}", "\n\n", t).strip()


def send(to_addr, subject, html, text=None, user_id=None, kind="mail",
         reply_to=None, from_name=None):
    """Send one message. Returns (ok, error). Never raises."""
    if not configured():
        db.log_email(user_id, kind, to_addr, subject, False, "SMTP is not configured")
        return False, "Email is not configured on this server"
    if not to_addr:
        db.log_email(user_id, kind, to_addr, subject, False, "No recipient")
        return False, "No recipient address"
    try:
        msg = _build(to_addr, subject, html, text, reply_to, from_name)
        with _connect() as s:
            s.send_message(msg)
        db.log_email(user_id, kind, to_addr, subject, True)
        return True, None
    except Exception as e:  # noqa: BLE001
        db.log_email(user_id, kind, to_addr, subject, False, e)
        return False, "%s: %s" % (type(e).__name__, e)


def send_async(*args, **kwargs):
    """Fire and forget — an SMTP round trip must not sit inside a web request."""
    threading.Thread(target=send, args=args, kwargs=kwargs, daemon=True).start()


# ---- one shared template, so every SAGEO email looks like the product ------ #
def layout(title, body_html, brand=None, cta=None, cta_url=None, footer=None):
    b = brand or {}
    color = (b.get("color") or "#5B5BD6") if b.get("enabled") else "#5B5BD6"
    name = (b.get("name") or "SAGEO") if b.get("enabled") else "SAGEO"
    logo = b.get("logo_url") if b.get("enabled") else ""
    head = ('<img src="%s" alt="%s" style="max-height:34px">' % (logo, name)) if logo else \
           ('<span style="font:600 19px/1 -apple-system,Segoe UI,sans-serif;color:%s">%s</span>'
            % (color, name))
    button = ""
    if cta and cta_url:
        button = ('<p style="margin:26px 0 8px"><a href="%s" style="background:%s;color:#fff;'
                  'text-decoration:none;font:600 14px/1 -apple-system,Segoe UI,sans-serif;'
                  'padding:13px 22px;border-radius:9px;display:inline-block">%s</a></p>'
                  % (cta_url, color, cta))
    foot = footer or (b.get("footer") if b.get("enabled") else "") or \
        "You are getting this because you track sites on %s." % name
    return """<!doctype html><html><body style="margin:0;background:#F6F7F5;padding:28px 14px">
<div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #E8E9E4;border-radius:16px;padding:28px 30px;
font:400 14px/1.6 -apple-system,Segoe UI,Roboto,sans-serif;color:#16142B">
<div style="margin-bottom:20px">%s</div>
<h1 style="font:600 20px/1.3 -apple-system,Segoe UI,sans-serif;margin:0 0 12px">%s</h1>
%s%s
<p style="color:#71757F;font-size:12px;margin:26px 0 0;border-top:1px solid #F0F1EC;padding-top:16px">%s</p>
</div></body></html>""" % (head, title, body_html, button, foot)
