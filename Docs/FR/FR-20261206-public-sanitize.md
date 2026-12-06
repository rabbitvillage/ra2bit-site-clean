# FR-20261206：公開版去敏感化（ra2bit-site）

## 1. 這次改了什麼
- 移除 `ops/`（`build-deploy-archives.sh`、`deploy-to-vps.sh`、`vps-install-ra2bit.sh`）：內含部署主機的連線方式、容器網段 IP、主機路徑與反向代理改寫流程。
- `contact-api/server.py`：收件信箱、寄件信箱、EHLO 名稱、SMTP 主機的預設值由業主實際值改為 `example.com`／`localhost` 佔位值；監聽連接埠改讀 `PORT`（預設 8080）。
- `docker-compose.yml`：郵件設定全部改由 `.env` 提供（`CONTACT_TO`、`MAIL_FROM`、`SMTP_HOST` 未設定時直接報錯）；對外連接埠改為 `${HOST_PORT:-8080}`。
- `index.html`、`assets/js/contact.js`、`assets/js/locale.js`：業主信箱改為 `contact@example.com`。
- `index.html`、`generic.html`：移除個人暱稱與社群帳號，改用「榮譽村長」「村幹部」等職稱。
- `.dockerignore` 移除內部子專案名稱；重寫 `.gitignore`；新增 `.env.example`、`README.md`、`LICENSE`（MIT，並註明版型為 CC BY 3.0）、本 FR。

## 2. 為什麼要改
準備以全新歷史公開成 `rabbitvillage/ra2bit-site-clean`，需去除業主網域、信箱、個人帳號、主機與部署細節。

## 3. 修改前行為
- 聯絡表單未設環境變數時，直接寄到業主信箱，透過特定郵件服務商的 SMTP 主機寄出。
- docker-compose 寫死業主信箱與 SMTP 主機、對外連接埠固定。
- 附帶可直接部署到特定主機的腳本。

## 4. 修改後行為
- 聯絡表單收件人、寄件人與 SMTP 主機一律由環境變數決定；docker-compose 未設定必要變數時拒絕啟動。
- 對外連接埠由 `HOST_PORT` 決定。
- 不附帶任何部署腳本。頁面顯示文字除了人名／帳號與信箱外不變。

## 5. 影響檔案
`contact-api/server.py`、`docker-compose.yml`、`index.html`、`generic.html`、`assets/js/contact.js`、`assets/js/locale.js`、`.dockerignore`、`.gitignore`、`.env.example`（新）、`README.md`（新）、`LICENSE`（新）；移除 `ops/` 三個腳本。

## 6. 是否影響交易、下單、風控或資料判斷
不影響。本專案為靜態形象網站與聯絡表單，沒有交易、下單或風控邏輯。
