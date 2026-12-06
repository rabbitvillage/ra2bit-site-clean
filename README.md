# ra2bit-site

Static marketing website for a community service brand ("Rabbit Village"), with a
tiny contact-form backend. The page describes service modules (network/VPN,
currency exchange, automated strategies, AI information, project management) and
lets visitors submit a contact request that is forwarded by email.

The front-end is based on the **Hyperspace** template by [HTML5 UP](https://html5up.net)
(CC BY 3.0). A small script (`assets/js/locale.js`) switches between Traditional and
Simplified Chinese based on `?lang=` or a best-effort IP-country lookup.

## Architecture

| Part | Tech | Location |
|------|------|----------|
| Static site | HTML + CSS (Sass sources) + jQuery | `*.html`, `assets/`, `images/` |
| Web server | nginx (serves files, proxies `/api/contact`) | `Dockerfile`, `nginx.conf` |
| Contact API | Python 3 standard library (`http.server` + `smtplib`) | `contact-api/` |
| Orchestration | Docker Compose | `docker-compose.yml` |

`POST /api/contact` accepts JSON `{name, email, subject?, message, company?}`
(`company` is a honeypot) and sends a plain-text email to `CONTACT_TO` via SMTP.
`GET /health` returns `{"ok": true}`.

## Setup & run

```bash
cp .env.example .env     # fill in mail settings
docker compose up -d --build
# site: http://localhost:${HOST_PORT:-8080}
```

Run the contact API alone (no Docker):

```bash
CONTACT_TO=you@example.com MAIL_FROM=web@example.com SMTP_HOST=smtp.example.com \
  python3 contact-api/server.py
```

Opening `index.html` directly in a browser also works for the static pages
(the contact form needs the API).

## Environment variables

| Name | Required | Description |
|------|----------|-------------|
| `HOST_PORT` | no | Host port for the site container (default 8080) |
| `CONTACT_TO` | yes | Inbox that receives contact form submissions |
| `MAIL_FROM` | yes | Sender address used for the notification email |
| `MAIL_EHLO` | no | EHLO hostname sent to the SMTP server |
| `SMTP_HOST` | yes | SMTP relay host |
| `SMTP_PORT` | no | SMTP port (default 25; STARTTLS is used when offered) |
| `PORT` | no | Listen port of the contact API process (default 8080) |

The fallback address shown in the form error message is a placeholder
(`contact@example.com`); change it in `index.html`, `assets/js/contact.js` and
`assets/js/locale.js` before deploying.

## License

Original code: MIT — see [LICENSE](LICENSE).
Template: "Hyperspace" by HTML5 UP, CC BY 3.0 — see [LICENSE.txt](LICENSE.txt) and [README.txt](README.txt).

---

## 繁體中文說明

這是「兔子村」服務品牌的靜態形象網站，介紹 VPN、匯兌、自動化策略、AI 資訊與專案管理等服務模組，
並附一個極小的聯絡表單後端（Python 標準函式庫），把訪客需求以 Email 轉寄給指定信箱。
版型來自 HTML5 UP 的 Hyperspace（CC BY 3.0，需保留出處）；`locale.js` 會依網址參數或 IP 所在地切換繁／簡體。

使用方式：複製 `.env.example` 為 `.env`，填入收件信箱與 SMTP 設定後執行 `docker compose up -d --build`。
原始碼不含任何實際網域、信箱、主機位址或部署腳本；頁面中的信箱為佔位字，部署前請自行替換。
