import json
import os
import re
import smtplib
import ssl
import sys
from email.message import EmailMessage
from email.headerregistry import Address
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse


# All mail settings come from environment variables (see .env.example).
CONTACT_TO = os.environ.get("CONTACT_TO", "contact@example.com")
MAIL_FROM = os.environ.get("MAIL_FROM", "website@example.com")
MAIL_EHLO = os.environ.get("MAIL_EHLO", "example.com")
SMTP_HOST = os.environ.get("SMTP_HOST", "localhost")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "25"))
LISTEN_PORT = int(os.environ.get("PORT", "8080"))
MAX_BODY = 32 * 1024
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def clean(value, limit):
    value = str(value or "").replace("\r", "").strip()
    return value[:limit]


def json_response(handler, status, payload):
    body = json.dumps(payload).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Cache-Control", "no-store")
    handler.end_headers()
    handler.wfile.write(body)


def read_payload(handler):
    content_length = int(handler.headers.get("Content-Length", "0") or "0")

    if content_length <= 0 or content_length > MAX_BODY:
        raise ValueError("invalid payload size")

    raw = handler.rfile.read(content_length)
    return json.loads(raw.decode("utf-8"))


def send_contact(payload, remote_ip):
    name = clean(payload.get("name"), 80).replace("\n", " ")
    email = clean(payload.get("email"), 160).replace("\n", " ")
    subject = clean(payload.get("subject"), 120).replace("\n", " ") or "新三核動力兔子村服務需求"
    message = clean(payload.get("message"), 4000)
    honeypot = clean(payload.get("company"), 120).replace("\n", " ")

    if honeypot:
        return

    if not name or not email or not message or not EMAIL_RE.match(email):
        raise ValueError("invalid contact fields")

    mail = EmailMessage()
    mail["From"] = Address(display_name="新三核動力兔子村網站", addr_spec=MAIL_FROM)
    mail["To"] = CONTACT_TO
    mail["Reply-To"] = Address(display_name=name, addr_spec=email)
    mail["Subject"] = subject
    mail.set_content(
        "\n".join(
            [
                f"姓名：{name}",
                f"Email：{email}",
                f"來源 IP：{remote_ip}",
                "",
                "需求訊息：",
                message,
                "",
                "---",
                "此信由新三核動力兔子村網站表單產生。",
            ]
        ),
        subtype="plain",
        charset="utf-8",
    )

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=12) as smtp:
        smtp.ehlo(MAIL_EHLO)
        try:
            smtp.starttls(context=ssl.create_default_context())
            smtp.ehlo(MAIL_EHLO)
        except smtplib.SMTPNotSupportedError:
            pass
        smtp.send_message(mail, from_addr=MAIL_FROM, to_addrs=[CONTACT_TO])


class Handler(BaseHTTPRequestHandler):
    server_version = "RabbitContact/1.0"

    def do_GET(self):
        if urlparse(self.path).path == "/health":
            json_response(self, 200, {"ok": True})
            return

        json_response(self, 404, {"ok": False})

    def do_POST(self):
        if urlparse(self.path).path != "/api/contact":
            json_response(self, 404, {"ok": False})
            return

        try:
            payload = read_payload(self)
            remote_ip = clean(
                self.headers.get("X-Forwarded-For", "").split(",")[0]
                or self.headers.get("X-Real-IP")
                or self.client_address[0],
                80,
            )
            send_contact(payload, remote_ip)
        except ValueError:
            json_response(self, 400, {"ok": False})
            return
        except Exception as error:
            print(f"contact send failed: {error}", file=sys.stderr, flush=True)
            json_response(self, 502, {"ok": False})
            return

        json_response(self, 200, {"ok": True})

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args), flush=True)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", LISTEN_PORT), Handler)
    print(f"contact api listening on :{LISTEN_PORT}", flush=True)
    server.serve_forever()
