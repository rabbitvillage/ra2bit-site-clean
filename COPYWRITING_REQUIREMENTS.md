# Hyperspace 網站文案填表需求書

版本：1.0  
適用範圍：`index.html`、`generic.html`、`elements.html`  
目的：讓填寫者只要依照本文件的欄位與字數規格填入文字，就能穩定適配 HTML5 UP Hyperspace 版型，不需要重新設計版面。

## 1. 使用方式

1. 先填寫「全站共用文案」。
2. 再依序填寫「首頁」、「通用內容頁」、「元件展示頁」。
3. 若某個欄位沒有實際內容，請填寫「不顯示」；不要留下預設 lorem ipsum。
4. 每個 CTA 都必須同時提供「按鈕文字」與「連結目標」。
5. 圖片欄位都必須提供替代文字 `alt`，即使目前範例檔是空值。

## 2. 全站文案原則

### 2.1 文字長度單位

- 中文長度以「全形字、半形字、標點、空白」都算 1 字。
- 英文長度以單字數估算，但按鈕、導覽仍以字元數控制。
- 文案可以短於建議長度，但不要超過上限；這個版型的按鈕與導覽有大寫、字距與不換行設定，過長會擠壓。

### 2.2 語氣

| 項目 | 標準 |
|---|---|
| 語氣 | 明確、直接、偏專業，不使用口號堆疊 |
| 句型 | 每段 1 到 3 句，先說結果或價值，再補方法 |
| 對象 | 預設面向第一次認識品牌或服務的人 |
| 禁用 | 空泛形容詞、無指向的「最佳解決方案」、過多驚嘆號 |
| CTA | 使用動詞開頭，例如「了解服務」、「查看案例」、「立即聯繫」 |

### 2.3 字數總表

| 元件 | 建議長度 |
|---|---:|
| 品牌名稱 / Header title | 中文 2-10 字，英文 1-3 字 |
| 導覽項目 | 中文 2-6 字，英文 1-2 words |
| 主標 H1 | 中文 4-18 字，英文 1-5 words |
| 區塊標題 H2 | 中文 4-14 字，英文 2-5 words |
| 卡片標題 H3 | 中文 4-12 字，英文 2-5 words |
| Hero lead | 中文 40-90 字，英文 12-28 words |
| 一般段落 | 中文 80-180 字，英文 35-80 words |
| Spotlight 段落 | 中文 45-90 字，英文 16-36 words |
| Feature 段落 | 中文 35-75 字，英文 12-28 words |
| 按鈕文字 | 中文 2-6 字，英文 1-3 words |
| 表格欄名 | 中文 2-6 字，英文 1-2 words |
| 表格短描述 | 中文 12-32 字，英文 4-12 words |
| 表單標籤 | 中文 2-6 字，英文 1-2 words |
| Placeholder | 中文 4-14 字，英文 2-5 words |

## 3. 全站共用文案填表

| 欄位 ID | 對應位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| site.name | 網站 / 品牌名稱 | 中文 2-10 字 |  |
| site.short_name | Header 左上角短名稱 | 中文 2-8 字 |  |
| site.meta_title_home | 首頁 `<title>` | 中文 12-32 字 |  |
| site.meta_title_generic | 通用內容頁 `<title>` | 中文 12-32 字 |  |
| site.meta_title_elements | 元件展示頁 `<title>` | 中文 12-32 字 |  |
| site.footer_copyright | Footer 版權文字 | 中文 8-28 字 |  |
| site.footer_credit | Footer 設計授權文字 | 固定或短句 | Design: HTML5 UP |

### 3.1 首頁側欄導覽

首頁側欄在桌面為左側固定欄，在平板為頂部橫向導覽，小螢幕會隱藏；因此每個項目必須很短。

| 欄位 ID | 對應錨點 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| nav.home_intro | `#intro` | 中文 2-6 字 |  |
| nav.home_one | `#one` | 中文 2-6 字 |  |
| nav.home_two | `#two` | 中文 2-6 字 |  |
| nav.home_three | `#three` | 中文 2-6 字 |  |

### 3.2 子頁頂部導覽

子頁 Header 會在手機寬度變成上下兩列，導覽文字仍不可過長。

| 欄位 ID | 連結 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| nav.sub_home | `index.html` | 中文 2-6 字 |  |
| nav.sub_generic | `generic.html` | 中文 2-6 字 |  |
| nav.sub_elements | `elements.html` | 中文 2-6 字 |  |

## 4. 首頁 `index.html` 文案標準

首頁由 4 個主要區塊組成：Hero、Spotlights、Features、Contact。建議保留區塊數量，避免破壞版型節奏。

### 4.1 Hero / Intro

結構位置：`#intro.wrapper.style1.fullscreen.fade-up`

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| home.hero.h1 | `#intro h1` | 中文 4-18 字 |  |
| home.hero.lead_line_1 | `#intro p` 第一句 | 中文 20-45 字 |  |
| home.hero.lead_line_2 | `#intro p` 第二句 | 中文 20-45 字 |  |
| home.hero.primary_cta.label | Hero 按鈕 | 中文 2-6 字 |  |
| home.hero.primary_cta.href | Hero 按鈕連結 | 錨點或 URL |  |

填寫規則：

- H1 要能單獨說明品牌、產品或服務核心。
- Lead 建議拆成 2 行，第一行說明服務對象或核心價值，第二行說明差異或成果。
- Hero CTA 建議連到 `#one` 或主要轉換區塊。

### 4.2 Spotlights / 三段圖文介紹

結構位置：`#one.wrapper.style2.spotlights`  
版型限制：桌面圖左文右，圖片區寬度約 `25em`；中小螢幕改為圖片在上、文字在下。建議固定 3 筆。

| 欄位 ID | 說明 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| home.spotlight_1.image | 圖片路徑 | 建議 438x438 或可裁切方圖 |  |
| home.spotlight_1.image_alt | 圖片替代文字 | 中文 8-24 字 |  |
| home.spotlight_1.image_position | `data-position` | 例如 `center center` |  |
| home.spotlight_1.title | H2 | 中文 4-14 字 |  |
| home.spotlight_1.body | 段落 | 中文 45-90 字 |  |
| home.spotlight_1.cta.label | 按鈕文字 | 中文 2-6 字 |  |
| home.spotlight_1.cta.href | 按鈕連結 | URL 或頁面 |  |
| home.spotlight_2.image | 圖片路徑 | 建議 438x438 或可裁切方圖 |  |
| home.spotlight_2.image_alt | 圖片替代文字 | 中文 8-24 字 |  |
| home.spotlight_2.image_position | `data-position` | 例如 `top center` |  |
| home.spotlight_2.title | H2 | 中文 4-14 字 |  |
| home.spotlight_2.body | 段落 | 中文 45-90 字 |  |
| home.spotlight_2.cta.label | 按鈕文字 | 中文 2-6 字 |  |
| home.spotlight_2.cta.href | 按鈕連結 | URL 或頁面 |  |
| home.spotlight_3.image | 圖片路徑 | 建議 438x438 或可裁切方圖 |  |
| home.spotlight_3.image_alt | 圖片替代文字 | 中文 8-24 字 |  |
| home.spotlight_3.image_position | `data-position` | 例如 `25% 25%` |  |
| home.spotlight_3.title | H2 | 中文 4-14 字 |  |
| home.spotlight_3.body | 段落 | 中文 45-90 字 |  |
| home.spotlight_3.cta.label | 按鈕文字 | 中文 2-6 字 |  |
| home.spotlight_3.cta.href | 按鈕連結 | URL 或頁面 |  |

填寫規則：

- 三段建議依序安排為「問題 / 方法 / 成果」或「服務一 / 服務二 / 服務三」。
- 三段文字長度需接近，避免某段高度明顯失衡。
- 圖片若是裝飾性圖片，`alt` 仍填寫圖片主題，例如「團隊討論系統架構」。

### 4.3 Features / 六格能力或賣點

結構位置：`#two.wrapper.style3.fade-up .features`  
版型限制：桌面 2 欄 x 3 列，中小螢幕改為單欄。建議固定 6 筆。

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| home.features.title | 區塊 H2 | 中文 4-14 字 |  |
| home.features.intro | 區塊前言 | 中文 70-130 字 |  |
| home.features.final_cta.label | 區塊按鈕 | 中文 2-6 字 |  |
| home.features.final_cta.href | 區塊按鈕連結 | URL 或頁面 |  |

#### Feature 項目填表

| 欄位 ID | icon class | 標題，中文 4-12 字 | 內文，中文 35-75 字 |
|---|---|---|---|
| home.feature_1 | `fa-code` |  |  |
| home.feature_2 | `fa-lock` |  |  |
| home.feature_3 | `fa-cog` |  |  |
| home.feature_4 | `fa-desktop` |  |  |
| home.feature_5 | `fa-link` |  |  |
| home.feature_6 | `fa-gem` |  |  |

填寫規則：

- 每格只表達一個能力、流程或利益點。
- Feature 標題不要使用完整句，應像能力名稱。
- Feature 內文以「能做什麼 + 對使用者的好處」為主。

### 4.4 Contact / 聯絡區

結構位置：`#three.wrapper.style1.fade-up`

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| home.contact.title | H2 | 中文 4-14 字 |  |
| home.contact.intro | 前言段落 | 中文 60-120 字 |  |
| home.contact.form.name_label | 姓名欄 label | 中文 2-6 字 |  |
| home.contact.form.email_label | Email 欄 label | 中文 2-8 字 |  |
| home.contact.form.message_label | 訊息欄 label | 中文 2-8 字 |  |
| home.contact.form.submit_label | 送出按鈕 | 中文 2-6 字 |  |
| home.contact.address_label | 聯絡資訊標題 | 中文 2-6 字 |  |
| home.contact.address_value | 地址內容 | 每行中文 8-24 字 |  |
| home.contact.email_label | Email 標題 | 中文 2-8 字 |  |
| home.contact.email_value | Email | 有效 email |  |
| home.contact.phone_label | 電話標題 | 中文 2-6 字 |  |
| home.contact.phone_value | 電話 | 有效電話 |  |
| home.contact.social_label | 社群標題 | 中文 2-6 字 |  |

#### Social links

| 欄位 ID | icon class | 平台名稱 | URL |
|---|---|---|---|
| home.social_1 | `fa-twitter` |  |  |
| home.social_2 | `fa-facebook-f` |  |  |
| home.social_3 | `fa-github` |  |  |
| home.social_4 | `fa-instagram` |  |  |
| home.social_5 | `fa-linkedin-in` |  |  |

填寫規則：

- 若社群平台不存在，該列填「不顯示」。
- 表單 label 應明確，不建議只用 placeholder。
- 送出按鈕用短動詞，例如「送出」、「聯繫我」、「預約」。

## 5. 通用內容頁 `generic.html` 文案標準

此頁適合「關於我們」、「服務介紹」、「單一案例」、「條款說明」等長文內容。原版型只有 1 張主圖與 2 段正文，若需要更多段落可複製 `<p>`，但建議維持簡潔。

結構位置：`#main.wrapper .inner`

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| generic.header.title | Header 左側標題 | 中文 2-8 字 |  |
| generic.nav.active_label | 當前頁導覽文字 | 中文 2-6 字 |  |
| generic.h1 | `h1.major` | 中文 6-18 字 |  |
| generic.hero_image | 主圖路徑 | 建議 1040x388 或寬圖 |  |
| generic.hero_image_alt | 主圖替代文字 | 中文 8-28 字 |  |
| generic.paragraph_1 | 第一段 | 中文 100-180 字 |  |
| generic.paragraph_2 | 第二段 | 中文 90-170 字 |  |
| generic.optional_cta.label | 可選 CTA | 中文 2-6 字 |  |
| generic.optional_cta.href | 可選 CTA 連結 | URL 或頁面 |  |

填寫規則：

- H1 要是頁面主題，不要使用「更多資訊」這類泛稱。
- 第一段說明背景與價值，第二段說明細節、流程或下一步。
- 主圖若有文字或產品截圖，需確保手機寬度仍能辨識重點。
- 若使用 CTA，建議放在第二段後方，使用 `.actions` 與 `.button` 既有樣式。

## 6. 元件展示頁 `elements.html` 文案標準

此頁是版型元件展示頁，也可改造成「設計系統」、「服務細項」、「報價表」、「表單申請頁」或「內容範例頁」。若保留此頁，需完整填寫以下所有示範文字，避免頁面出現預設英文範例。

### 6.1 頁面主資訊

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| elements.header.title | Header 左側標題 | 中文 2-8 字 |  |
| elements.nav.active_label | 當前頁導覽文字 | 中文 2-6 字 |  |
| elements.h1 | `h1.major` | 中文 4-18 字 |  |

### 6.2 Text / 文字樣式示範

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| elements.text.section_title | H2 | 中文 2-8 字 |  |
| elements.text.rich_paragraph | 包含 bold、strong、italic、code、link 的段落 | 中文 80-150 字 |  |
| elements.text.body_paragraph | 一般段落 | 中文 90-170 字 |  |
| elements.text.heading_2 | H2 示範標題 | 中文 4-14 字 |  |
| elements.text.heading_3 | H3 示範標題 | 中文 4-12 字 |  |
| elements.text.heading_4 | H4 示範標題 | 中文 4-10 字 |  |
| elements.text.blockquote_title | Blockquote 小標 | 中文 4-10 字 |  |
| elements.text.blockquote | 引言文字 | 中文 50-120 字 |  |
| elements.text.pre_title | 程式碼小標 | 中文 4-10 字 |  |
| elements.text.pre_code | 程式碼內容 | 每行 12-60 字元 |  |

填寫規則：

- Rich paragraph 可示範文案中的重點字、連結、程式碼或專有名詞。
- Blockquote 適合放客戶證言、理念引用或重要原則。
- 程式碼區塊若不是技術網站，可改放等寬格式的流程、命令或設定範例。

### 6.3 Lists / 清單示範

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| elements.lists.section_title | H2 | 中文 2-8 字 |  |
| elements.lists.unordered_title | H3 | 中文 2-8 字 |  |
| elements.lists.alt_title | H3 | 中文 2-8 字 |  |
| elements.lists.ordered_title | H3 | 中文 2-8 字 |  |
| elements.lists.icons_title | H3 | 中文 2-8 字 |  |

#### Unordered list

| 欄位 ID | 建議長度 | 填寫內容 |
|---|---:|---|
| elements.unordered_1 | 中文 6-18 字 |  |
| elements.unordered_2 | 中文 6-18 字 |  |
| elements.unordered_3 | 中文 6-18 字 |  |

#### Alternate list

| 欄位 ID | 建議長度 | 填寫內容 |
|---|---:|---|
| elements.alternate_1 | 中文 6-18 字 |  |
| elements.alternate_2 | 中文 6-18 字 |  |
| elements.alternate_3 | 中文 6-18 字 |  |

#### Ordered list

| 欄位 ID | 建議長度 | 填寫內容 |
|---|---:|---|
| elements.ordered_1 | 中文 6-18 字 |  |
| elements.ordered_2 | 中文 6-18 字 |  |
| elements.ordered_3 | 中文 6-18 字 |  |
| elements.ordered_4 | 中文 6-18 字 |  |
| elements.ordered_5 | 中文 6-18 字 |  |
| elements.ordered_6 | 中文 6-18 字 |  |

#### Icons

| 欄位 ID | icon class | 平台 / 動作名稱 | URL |
|---|---|---|---|
| elements.icon_1 | `fa-twitter` |  |  |
| elements.icon_2 | `fa-facebook-f` |  |  |
| elements.icon_3 | `fa-instagram` |  |  |
| elements.icon_4 | `fa-github` |  |  |

### 6.4 Actions / 按鈕組示範

按鈕文字在此版型會大寫、加字距且不換行，請保持非常短。

| 欄位 ID | 用途 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| elements.actions.primary_default | 主要按鈕 | 中文 2-6 字 |  |
| elements.actions.secondary_default | 次要按鈕 | 中文 2-6 字 |  |
| elements.actions.primary_small | 小主要按鈕 | 中文 2-5 字 |  |
| elements.actions.secondary_small | 小次要按鈕 | 中文 2-5 字 |  |
| elements.actions.fit_primary | 滿版主要按鈕 | 中文 2-6 字 |  |
| elements.actions.fit_secondary | 滿版次要按鈕 | 中文 2-6 字 |  |

### 6.5 Table / 表格示範

表格外層具備水平捲動容器，但欄位仍應短，避免手機閱讀成本過高。

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| elements.table.section_title | H2 | 中文 2-8 字 |  |
| elements.table.default_title | H3 | 中文 2-8 字 |  |
| elements.table.alt_title | H3 | 中文 2-8 字 |  |
| elements.table.col_1 | 欄名 1 | 中文 2-6 字 |  |
| elements.table.col_2 | 欄名 2 | 中文 2-6 字 |  |
| elements.table.col_3 | 欄名 3 | 中文 2-6 字 |  |

#### Table rows

| 欄位 ID | 第一欄，中文 4-14 字 | 第二欄，中文 12-32 字 | 第三欄，數字 / 短字串 |
|---|---|---|---|
| elements.table.row_1 |  |  |  |
| elements.table.row_2 |  |  |  |
| elements.table.row_3 |  |  |  |
| elements.table.row_4 |  |  |  |
| elements.table.row_5 |  |  |  |
| elements.table.footer_total |  |  |  |

填寫規則：

- 若第三欄是價格，請統一幣別與小數位。
- 若第三欄不是價格，可改為狀態、數量、等級或連結文字。
- Default table 與 Alternate table 可使用同一組資料，或填寫兩組不同資料。

### 6.6 Buttons / 按鈕樣式頁

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| elements.buttons.section_title | H3 | 中文 2-8 字 |  |
| elements.buttons.primary | Primary | 中文 2-6 字 |  |
| elements.buttons.default | Default | 中文 2-6 字 |  |
| elements.buttons.large | Large | 中文 2-6 字 |  |
| elements.buttons.small | Small | 中文 2-5 字 |  |
| elements.buttons.fit | Fit | 中文 2-6 字 |  |
| elements.buttons.fit_small | Fit + Small | 中文 2-5 字 |  |
| elements.buttons.download | Icon download | 中文 2-6 字 |  |
| elements.buttons.upload | Icon upload | 中文 2-6 字 |  |
| elements.buttons.save | Icon save | 中文 2-6 字 |  |
| elements.buttons.disabled_primary | Disabled primary | 中文 2-6 字 |  |
| elements.buttons.disabled_default | Disabled default | 中文 2-6 字 |  |

### 6.7 Form / 表單示範

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| elements.form.section_title | H2 | 中文 2-8 字 |  |
| elements.form.name_placeholder | Name placeholder | 中文 2-8 字 |  |
| elements.form.email_placeholder | Email placeholder | 中文 2-10 字 |  |
| elements.form.category_placeholder | Select 預設項 | 中文 4-12 字 |  |
| elements.form.category_1 | 選項 1 | 中文 2-10 字 |  |
| elements.form.category_2 | 選項 2 | 中文 2-10 字 |  |
| elements.form.category_3 | 選項 3 | 中文 2-10 字 |  |
| elements.form.category_4 | 選項 4 | 中文 2-10 字 |  |
| elements.form.radio_1 | 單選 1 | 中文 2-8 字 |  |
| elements.form.radio_2 | 單選 2 | 中文 2-8 字 |  |
| elements.form.radio_3 | 單選 3 | 中文 2-8 字 |  |
| elements.form.checkbox_1 | 勾選 1 | 中文 4-14 字 |  |
| elements.form.checkbox_2 | 勾選 2 | 中文 4-14 字 |  |
| elements.form.message_placeholder | Textarea placeholder | 中文 6-18 字 |  |
| elements.form.submit_label | Submit | 中文 2-6 字 |  |
| elements.form.reset_label | Reset | 中文 2-6 字 |  |

填寫規則：

- Select 選項建議 4 筆以內，避免手機選單過長。
- Radio 三選一適合「優先度 / 預算 / 方案 / 時程」。
- Checkbox 適合「同意條款 / 寄送副本 / 訂閱更新」。

### 6.8 Image / 圖片示範

| 欄位 ID | HTML 位置 | 建議長度 | 填寫內容 |
|---|---|---:|---|
| elements.image.section_title | H2 | 中文 2-8 字 |  |
| elements.image.fit_title | H3 | 中文 2-8 字 |  |
| elements.image.left_right_title | H3 | 中文 2-8 字 |  |
| elements.image.hero | 大圖路徑 | 建議 1040x388 |  |
| elements.image.hero_alt | 大圖 alt | 中文 8-28 字 |  |
| elements.image.thumb_1 | 小圖 1 路徑 | 建議 438x438 |  |
| elements.image.thumb_1_alt | 小圖 1 alt | 中文 8-24 字 |  |
| elements.image.thumb_2 | 小圖 2 路徑 | 建議 438x438 |  |
| elements.image.thumb_2_alt | 小圖 2 alt | 中文 8-24 字 |  |
| elements.image.thumb_3 | 小圖 3 路徑 | 建議 438x438 |  |
| elements.image.thumb_3_alt | 小圖 3 alt | 中文 8-24 字 |  |
| elements.image.left_float_image | 左浮動圖 | 建議 219x219 |  |
| elements.image.left_float_alt | 左浮動圖 alt | 中文 8-24 字 |  |
| elements.image.left_float_body | 左圖搭配段落 | 中文 220-420 字 |  |
| elements.image.right_float_image | 右浮動圖 | 建議 219x219 |  |
| elements.image.right_float_alt | 右浮動圖 alt | 中文 8-24 字 |  |
| elements.image.right_float_body | 右圖搭配段落 | 中文 220-420 字 |  |

填寫規則：

- `.image.left` 與 `.image.right` 最寬 40%，段落必須夠長才會形成自然環繞。
- 小圖格狀區建議至少 9 張；若只有 3 張，可重排 HTML 或重複展示不同裁切。
- 所有圖片都應避免把關鍵文字放在邊緣，因為部分位置會被裁切。

## 7. 交付檢查表

| 檢查項目 | 標準 | 完成 |
|---|---|---|
| 全站名稱已填 | Header、title、footer 使用一致名稱 |  |
| 首頁 4 個導覽項目已填 | 每項中文 2-6 字 |  |
| 首頁 Hero 已填 | H1、2 行 lead、CTA 完整 |  |
| Spotlights 已填 3 筆 | 每筆有圖、alt、標題、段落、CTA |  |
| Features 已填 6 筆 | 每筆有 icon、標題、段落 |  |
| Contact 已填 | 表單 label、地址、email、電話、社群 |  |
| Generic 頁已填 | H1、主圖、alt、兩段正文 |  |
| Elements 頁已填 | Text、Lists、Actions、Table、Buttons、Form、Image 全部替換 |  |
| CTA 連結有效 | 不留 `href="#"`，除非是刻意停用 |  |
| 圖片 alt 有意義 | 不留空，不只寫「圖片」 |  |
| 無預設範例文字 | 不留 Hyperspace、Lorem ipsum、Untitled 等預設字 |  |
| 手機寬度可讀 | 導覽、按鈕、表格與長段落沒有水平溢出 |  |

## 8. 建議文案產出順序

1. 先定義 `site.name` 與三個頁面的用途。
2. 寫首頁 Hero，確認核心定位。
3. 將核心服務拆成 3 個 Spotlight。
4. 將支撐能力拆成 6 個 Feature。
5. 補齊 Contact 與 footer。
6. 再寫 Generic 頁作為深入說明。
7. 最後處理 Elements 頁，決定它要保留為元件示範頁或改成資料/申請/報價頁。

