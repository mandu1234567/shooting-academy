"""
email_service.py — Sends HTML emails via SMTP (Gmail / SES compatible).
  1. Confirmation email to the registrant
  2. Notification email to the academy owner
"""

import os
import smtplib
import logging
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from dotenv import load_dotenv

load_dotenv()
logger = logging.getLogger(__name__)

SMTP_HOST     = os.getenv("SMTP_HOST",     "smtp.gmail.com")
SMTP_PORT     = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER     = os.getenv("SMTP_USER",     "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
OWNER_EMAIL   = os.getenv("OWNER_EMAIL",   "")
ACADEMY_NAME  = os.getenv("ACADEMY_NAME",  "Shiv Shakti Shooting Academy")
ACADEMY_ADDR  = os.getenv("ACADEMY_ADDRESS","Plot 47, Shooting Range Road, Shamshabad, Hyderabad")
ACADEMY_PHONE = os.getenv("ACADEMY_PHONE", "+91 XXXXX XXXXX")


# ─── HTML Templates ────────────────────────────────────────────────────────────

def _user_confirmation_html(name: str, interest: str, experience: str) -> str:
    return f"""
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Registration Confirmed — {ACADEMY_NAME}</title>
  <style>
    body {{ margin:0; padding:0; background:#060708; font-family:'Segoe UI',Arial,sans-serif; color:#c8cdd6; }}
    .wrap {{ max-width:600px; margin:40px auto; background:#0d0f11; border:1px solid rgba(200,137,42,0.25); }}
    .header {{ background:#111518; border-bottom:2px solid #c8892a; padding:32px 40px; text-align:center; }}
    .logo {{ font-size:28px; font-weight:900; letter-spacing:6px; color:#eef0f3; text-transform:uppercase; }}
    .logo span {{ color:#c8892a; }}
    .tagline {{ font-size:11px; letter-spacing:4px; text-transform:uppercase; color:#4a5260; margin-top:6px; }}
    .body {{ padding:40px; }}
    .greeting {{ font-size:22px; font-weight:700; color:#eef0f3; margin-bottom:8px; }}
    .intro {{ font-size:14px; color:#7a8394; line-height:1.8; margin-bottom:28px; }}
    .card {{ background:#1a1d21; border-left:3px solid #c8892a; padding:20px 24px; margin:24px 0; }}
    .card-row {{ display:flex; gap:12px; margin-bottom:8px; font-size:13px; }}
    .card-label {{ color:#4a5260; letter-spacing:2px; text-transform:uppercase; font-size:10px; min-width:90px; padding-top:2px; }}
    .card-value {{ color:#c8cdd6; }}
    .cta-section {{ text-align:center; margin:32px 0; }}
    .cta-btn {{ display:inline-block; background:#c8892a; color:#060708; font-weight:700; font-size:13px;
                letter-spacing:3px; text-transform:uppercase; padding:14px 36px; text-decoration:none; }}
    .divider {{ border:none; border-top:1px solid rgba(200,137,42,0.1); margin:28px 0; }}
    .info-block {{ font-size:13px; color:#4a5260; line-height:2; }}
    .info-block strong {{ color:#7a8394; }}
    .footer {{ background:#060708; padding:24px 40px; text-align:center; font-size:11px;
               letter-spacing:2px; text-transform:uppercase; color:#2c3038; border-top:1px solid rgba(200,137,42,0.08); }}
    .crosshair {{ font-size:40px; margin-bottom:12px; }}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <div class="crosshair">🎯</div>
      <div class="logo">APEX <span>ARMS</span></div>
      <div class="tagline">Shooting Academy · Hyderabad</div>
    </div>
    <div class="body">
      <div class="greeting">Welcome, {name}.</div>
      <p class="intro">
        Your registration with <strong style="color:#c8892a">{ACADEMY_NAME}</strong> has been received.
        Our team will review your details and reach out within <strong style="color:#eef0f3">24–48 hours</strong>
        to schedule your introductory range visit and complete your enrollment.
      </p>

      <div class="card">
        <div class="card-row">
          <span class="card-label">Name</span>
          <span class="card-value">{name}</span>
        </div>
        <div class="card-row">
          <span class="card-label">Interest</span>
          <span class="card-value" style="text-transform:capitalize">{interest.replace('_',' ')}</span>
        </div>
        <div class="card-row">
          <span class="card-label">Level</span>
          <span class="card-value" style="text-transform:capitalize">{experience}</span>
        </div>
        <div class="card-row" style="margin-bottom:0">
          <span class="card-label">Status</span>
          <span class="card-value" style="color:#c8892a">Pending Review</span>
        </div>
      </div>

      <div class="cta-section">
        <a href="https://maps.google.com/?q=Shamshabad+Hyderabad" class="cta-btn">Get Directions →</a>
      </div>

      <hr class="divider"/>

      <div class="info-block">
        <strong>📍 Address</strong><br/>{ACADEMY_ADDR}<br/><br/>
        <strong>🕐 Range Hours</strong><br/>Tuesday – Sunday &nbsp;·&nbsp; 7:00 AM – 8:00 PM<br/><br/>
        <strong>📞 Phone</strong><br/>{ACADEMY_PHONE}<br/><br/>
        <strong>📋 What to Bring</strong><br/>
        Government-issued ID &nbsp;·&nbsp; Comfortable closed-toe shoes &nbsp;·&nbsp; Eye protection (loaner pairs available)
      </div>
    </div>
    <div class="footer">{ACADEMY_NAME} &nbsp;·&nbsp; NRAI Affiliated &nbsp;·&nbsp; Est. 2018</div>
  </div>
</body>
</html>
"""


def _owner_notification_html(reg: dict) -> str:
    return f"""
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>New Registration — {ACADEMY_NAME}</title>
  <style>
    body {{ margin:0; padding:0; background:#f4f4f5; font-family:'Segoe UI',Arial,sans-serif; color:#1a1d21; }}
    .wrap {{ max-width:560px; margin:30px auto; background:#fff; border-top:4px solid #c8892a; }}
    .header {{ padding:24px 32px 20px; border-bottom:1px solid #e5e7eb; }}
    .title {{ font-size:20px; font-weight:800; color:#060708; letter-spacing:1px; }}
    .badge {{ display:inline-block; background:#c8892a; color:#fff; font-size:10px; font-weight:700;
              letter-spacing:2px; text-transform:uppercase; padding:3px 10px; margin-left:10px; vertical-align:middle; }}
    .body {{ padding:24px 32px; }}
    table {{ width:100%; border-collapse:collapse; font-size:14px; }}
    td {{ padding:10px 12px; border-bottom:1px solid #f0f0f0; }}
    td:first-child {{ color:#6b7280; font-weight:600; width:130px; text-transform:uppercase;
                      font-size:11px; letter-spacing:1px; }}
    td:last-child {{ color:#111; }}
    .msg-box {{ background:#f9f9f9; border-left:3px solid #c8892a; padding:12px 16px;
                font-size:13px; color:#374151; margin-top:20px; line-height:1.7; }}
    .footer {{ padding:16px 32px; background:#f9fafb; border-top:1px solid #e5e7eb;
               font-size:11px; color:#9ca3af; letter-spacing:1px; text-transform:uppercase; }}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <span class="title">New Registration</span>
      <span class="badge">Action Required</span>
    </div>
    <div class="body">
      <table>
        <tr><td>Name</td><td><strong>{reg['name']}</strong></td></tr>
        <tr><td>Email</td><td><a href="mailto:{reg['email']}" style="color:#c8892a">{reg['email']}</a></td></tr>
        <tr><td>Phone</td><td><a href="tel:{reg['phone']}" style="color:#c8892a">{reg['phone']}</a></td></tr>
        <tr><td>Age</td><td>{reg['age']} years</td></tr>
        <tr><td>Experience</td><td style="text-transform:capitalize">{reg['experience']}</td></tr>
        <tr><td>Interest</td><td style="text-transform:capitalize">{reg['interest'].replace('_',' ')}</td></tr>
        <tr><td>Submitted</td><td>{reg['created_at']}</td></tr>
      </table>
      {"<div class='msg-box'><strong>Message:</strong><br/>" + reg['message'] + "</div>" if reg.get('message') else ""}
    </div>
    <div class="footer">{ACADEMY_NAME} Registration System</div>
  </div>
</body>
</html>
"""


# ─── Send helpers ──────────────────────────────────────────────────────────────

def _build_message(from_addr: str, to_addr: str, subject: str, html: str) -> MIMEMultipart:
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"]    = f"{ACADEMY_NAME} <{from_addr}>"
    msg["To"]      = to_addr
    msg.attach(MIMEText(html, "html"))
    return msg


def send_emails(reg_data: dict) -> None:
    """
    Send both emails (user confirmation + owner notification).
    Called in a background task so it never blocks the HTTP response.
    """
    if not SMTP_USER or not SMTP_PASSWORD:
        logger.warning("SMTP credentials not configured — skipping email send.")
        return

    try:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=15) as server:
            server.ehlo()
            server.starttls()
            server.login(SMTP_USER, SMTP_PASSWORD)

            # 1. Confirmation to user
            user_msg = _build_message(
                from_addr = SMTP_USER,
                to_addr   = reg_data["email"],
                subject   = f"🎯 Registration Confirmed — {ACADEMY_NAME}",
                html      = _user_confirmation_html(
                    name       = reg_data["name"],
                    interest   = reg_data["interest"],
                    experience = reg_data["experience"]
                )
            )
            server.sendmail(SMTP_USER, reg_data["email"], user_msg.as_string())
            logger.info(f"Confirmation email sent to {reg_data['email']}")

            # 2. Notification to owner
            if OWNER_EMAIL:
                owner_msg = _build_message(
                    from_addr = SMTP_USER,
                    to_addr   = OWNER_EMAIL,
                    subject   = f"[APEX] New Registration — {reg_data['name']}",
                    html      = _owner_notification_html(reg_data)
                )
                server.sendmail(SMTP_USER, OWNER_EMAIL, owner_msg.as_string())
                logger.info(f"Owner notification sent to {OWNER_EMAIL}")

    except smtplib.SMTPAuthenticationError:
        logger.error("SMTP authentication failed. Check SMTP_USER / SMTP_PASSWORD.")
    except smtplib.SMTPException as exc:
        logger.error(f"SMTP error: {exc}")
    except Exception as exc:
        logger.error(f"Unexpected email error: {exc}")
