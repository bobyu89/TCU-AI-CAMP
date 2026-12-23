# 慈濟大學課程

Bob 在慈濟大學的教材，從 [個人網站](https://bobyu89.github.io/personal-website/) 抽出來，可以單獨打開和修改。

## 從這裡上課

從首頁選一堂課，先看課綱、準備工具與這堂課會完成的作品。進度條記錄已完成的任務，書籤另外記錄讀到哪一頁，重開封面時會問要不要接著讀。在課堂裡完成任務會跳出提示，告訴你下一步。遇到困難可以按「我跟不上」，先試著排錯，再複製問題問老師或自己選擇的 AI 工具。按複製只會把文字放到剪貼簿。

| 課程介紹與地圖 | 小專案 |
| --- | --- |
| `/courses/html/` | 四頁互動簡報，沿用作品夾、兩關測驗與五項上台前檢查 |
| `/courses/literature/` | 可回到原文的文獻卡，可選用 Hsu 等人（2024）的公開文章 |
| `/courses/assistant/` | 第一份文獻週報，可帶入研究助理課堂版的練習 |
| `/courses/obsidian/` | 筆記庫導覽，可從 Markdown 練習帶入標題與概念連結 |

Obsidian 線上課以 90 分鐘為主，`/workshop/obsidian/#short-agenda` 保留 80 分鐘參考大綱。完整四堂課共 22 個任務。完成一堂課的所有任務和專案後，會在 `/backpack/` 看到該課的徽章、續課入口和作品下載。文獻課和研究助理課交專案前，要先勾完三項自我查核。徽章拿到後會保留，之後改專案內容只會請你再確認一次。

### 語言與紀錄

- 頁首或投影工具列可切換 English／中文。共用頁面也可加 `?lang=en` 或 `?lang=zh`。原本有獨立英文檔的課程仍使用下表的網址。教師講稿與講者備註保留原文，操作截圖、文獻引用和學員的輸入也保留原樣。
- 個人進度儲存在這台裝置的瀏覽器，沒有登入、雲端同步或全班即時進度。清除網站資料、換網域或換裝置都可能看不到原紀錄。使用共用電腦時請先下載個人作品，離開前分別處理背包和原課堂的資料。
- 新地圖以 `tcu.learning.v1.<course>` 保存準備清單、手動任務、書籤與小專案。背包的清除操作只處理該課新紀錄。自動任務會讀取原課堂的練習狀態，研究助理課的課堂版和自學版都算。原課堂的清除與 JSON 備份功能仍可使用，JSON 不含地圖頁另寫的小專案。
- 不填寫病人資料、可識別個資或金鑰。教材下載檔只從建置結果產生。作品預覽、HTML 與 PDF 在目前瀏覽器產生，請自行決定是否分享。

## 一篇文章，三個工具

60 分鐘，48 頁。從一篇護理研究出發，在 Zotero 畫線、在 Obsidian 寫下問題，再用 ZotMax 同步。最後用自己的關鍵字回到原文，下載第一份 Markdown 文獻筆記。

| 語言 | 互動投影 | 簡報下載 | 逐頁講稿 |
| --- | --- | --- | --- |
| 繁體中文 | [HTML](public/nursing-lab/tcu/slides/index.html) | [PowerPoint](public/nursing-lab/tcu/TCU-Tools.pptx) · [PDF](public/nursing-lab/tcu/TCU-Tools.pdf) | [線上閱讀](public/nursing-lab/tcu/TCU-Script.md) · [Word](public/nursing-lab/tcu/TCU-Script.docx) · [PDF](public/nursing-lab/tcu/TCU-Script.pdf) |
| English | [HTML](public/nursing-lab/tcu/slides/en.html) | [PowerPoint](public/nursing-lab/tcu/TCU-Tools-en.pptx) · [PDF](public/nursing-lab/tcu/TCU-Tools-en.pdf) | [Read online](public/nursing-lab/tcu/TCU-Script-en.md) · [Word](public/nursing-lab/tcu/TCU-Script-en.docx) · [PDF](public/nursing-lab/tcu/TCU-Script-en.pdf) |

在 GitHub 檔案頁選 **Download raw file**。把 HTML 存到電腦後用瀏覽器開啟，按 **P** 另開講者視窗，按 **M** 選頁，按 **G** 看森林地圖，按 **F** 全螢幕。PowerPoint 的備忘稿也有每頁的時間、講稿、示範和備案。PDF 和 PowerPoint 會顯示練習解答，帶互動時請先開 HTML。

課前先看[講師準備與時間表](public/nursing-lab/tcu/00-Start-here.txt)，下載[雙語練習包](public/nursing-lab/tcu/TCU-demo.zip)及 [Hsu 等人（2024）的公開文章](https://pmc.ncbi.nlm.nih.gov/articles/PMC11918503/)。練習包內含 RIS 書目和示例筆記。簡報裡的同步和搜尋是課堂模擬，不會讀寫本機文獻庫。第 48 頁可以下載自己寫的筆記，請在重新整理或關閉前儲存。

**English** · See the [facilitator checklist and running order](public/nursing-lab/tcu/00-Start-here.txt). Download the raw HTML and open it in a browser. Press **P** for the timed script, **M** for contents, **G** for the chapter map, or **F** for full screen. The [practice kit](public/nursing-lab/tcu/TCU-demo.zip) includes a reference and sample notes. The simulations work offline. Save your own note on slide 48 before closing the file.

## 有哪些內容

| 內容 | 頁面路徑 | 要改哪裡 |
| --- | --- | --- |
| 入口 | `/` | `src/pages/index.astro` |
| **Obsidian 研究筆記課** 首頁 | `/workshop/obsidian/` | `src/pages/workshop/obsidian/index.astro` |
| 線上課投影 | `/workshop/obsidian/online/slides/` | `src/pages/workshop/obsidian/online/slides/index.astro` |
| Markdown 練習頁 | `/workshop/obsidian/online/practice/` | 同上資料夾的 `practice/` |
| 線上課講稿 | `/workshop/obsidian/online/script/` | `src/data/obsidian-course/online-script.md` |
| 實體工作坊步驟 | `/workshop/obsidian/workshop/` | `src/data/obsidian-course/workshop.ts` |
| 實體工作坊投影 | `/workshop/obsidian/workshop/slides/` | `src/pages/workshop/obsidian/workshop/slides/index.astro` |
| 實體工作坊講稿 | `/workshop/obsidian/workshop/script/` | `src/data/obsidian-course/workshop-script.md` |
| 課後進階 | `/workshop/obsidian/next/` | `src/data/obsidian-course/next.ts` |
| 個人 AI 助理星系圖 | `/files/obsidian-course/ai-agents/` | `public/files/obsidian-course/ai-agents/index.html` |
| **12/25 教師交流**：一篇文章，三個工具 | `/nursing-lab/tcu/` | `public/nursing-lab/tcu/` |
| **從零開始做 HTML 簡報** | `/class/slides.html`，英文 `/class/slides-en.html` | `public/class/slides.html`、`slides-en.html` |
| HTML 簡報課的附頁：立體教室、四種語言 | `/class/seats-3d.html`、`/class/four-languages.html` | `public/class/` 同名檔案 |
| **從零打造自己的研究機器人** | `/class/dot-lab.html?class=1`，英文 `/class/dot-lab-en.html?class=1` | `public/class/dot-lab.html`、`dot-lab-en.html` |
| 研究機器人的附頁：三層地圖 | `/class/research-map.html` | `public/class/research-map.html` |
| 研究機器人講義 | `/class/dot-handout.html`，英文 `/class/dot-handout-en.html` | `public/class/dot-handout*.html`、`dot-handout.css` |
| 三堂課海報 | `/class/index.html` | `public/class/index.html` |

- Obsidian 投影的 PDF 和 PPTX 在 `public/files/obsidian-course/`，教師交流的雙語投影、講稿和示範包在 `public/nursing-lab/tcu/`，其他投影 PDF 在 `public/files/course-decks/`。
- `public/class/` 是和個人網站相同的成品：一個 HTML 檔就是一整堂課，樣式和程式都寫在裡面，有些檔案快 1 MB。中文版和英文版是分開的檔案，改一邊記得改另一邊。
- 海報上的 QR code 和連結都指向個人網站。
- 課後參考的 17 堂簡報沒有放進來，頁面上的連結連到[原本的網站](https://bobyu89.github.io/obsidian-research-notes/)。

## 在自己電腦打開

需要符合 Astro 版本要求的 Node.js。這個版本使用 Node.js 24 驗證。

```bash
npm ci
```

```bash
npm run dev
```

開啟 [本機入口](http://localhost:4321/)。啟動開發伺服器前會先建置一次，讓下載連結也能用。投影修改後請重跑建置，更新離線檔。正式輸出為 `dist/`，可用 `npm run preview` 在本機檢視。若要測子路徑，請讓建置與檢查使用相同的 `BASE_PATH`，例如 `/TCU-AI-CAMP/`。

## 修改與驗證教材

設計規範見 [DESIGN.md](DESIGN.md)。`src/data/campus.ts` 集中管理四堂課的大綱、教材路徑、頁碼、任務與小專案。新頁面由 `src/pages/courses/[course].astro` 和 `src/pages/backpack.astro` 產生。原本的靜態 HTML 和 Astro 共用 `public/learn/` 的互動程式。

修改教材文字時要核對 `public/learn/english.js` 的對應翻譯，以及 `public/learn/coach.js` 的分頁提問。簡報創作課的網址第 1 頁是封面，網址第 2 頁對應畫面上的第 1 頁。不要改原有的瀏覽器存檔格式、操作截圖和正式網站 QR code。

檢查與匯出會在本機開啟 Playwright。可用 `npx playwright install chromium` 安裝瀏覽器，或設定 `CHROMIUM_PATH` 指向已安裝的 Chromium。投影或講義調整後依序執行下列指令。

```bash
npm run build
npm run export:decks
npm run build
npm run check:mobile
npm run check:decks
npm run check:learning
```

- 第一次建置產生頁面與單檔離線 HTML。匯出指令從全新的瀏覽器環境製作雙語 PDF、PPTX 和兩份 A4 講義。第二次建置將最新檔案放到 `dist/`。只改其中一套可用 `npm run export:decks -- online` 等教材代號。匯出的電腦要有蘋方、微軟正黑體或 Noto Sans CJK TC，否則 PDF 會用到其他字型，逗號和句號會偏到左下角。
- 手機檢查會把截圖放在 `.mobile-check/`。請檢視截圖，另開啟 `public/class/` 及 `public/files/` 中的獨立頁面。投影檢查逐頁比對兩種語言與六種尺寸，包含三種 16:9 投影尺寸。
- 學習流程檢查涵蓋答錯重試、語言切換與閱讀位置、課堂紀錄、續課、自學版進度、勾選、專案、徽章、下載檔名、手機工具列、匯出和離線檔。離線測試只讓瀏覽器載入指定的 HTML 檔並封鎖其他請求。
- `dist/downloads/` 有 7 套、共 14 份 HTML。建置時會把每份教材的檔案大小寫進 `dist/learn/sizes.json`，下載連結旁的大小從這裡來。簡報的樣式、翻頁、操作圖和內嵌練習跟著存進檔案。外部網站、第三方服務與進階連線示範仍需網路。個人學習地圖和背包請從網站開啟，下載的檔案不會和網站同步進度。

### 單獨更新 48 頁文獻筆記課

`src/data/forest-workshop/course.txt` 每頁依序是頁碼、中文五行與英文五行。五行分別為標題、投影片說明、講稿、示範動作和備案。`build.mjs` 管理插圖、頁面秒數、操作圖和引用。`npm run build` 會重建兩個單檔 HTML、Markdown 講稿和練習包。請保留原來的操作截圖和正式網站 QR code。

需要 Node.js 24、Chromium、LibreOffice、Noto Sans/Serif CJK TC，以及 Python 的 `python-docx`、`Pillow` 和 `PyMuPDF`。下列指令只更新這堂課的投影及講稿。`--compact` 用於剛從 Chromium 匯出的投影 PDF。

```bash
npm run build
export TCU_SHOTS_DIR="$(mktemp -d)"
npm run export:decks -- talk
python3 scripts/forest-handouts.py --shots "$TCU_SHOTS_DIR" --compact
npm run build
npm run check:forest
npm run check:decks -- talk
npm run check:learning
npm run check:mobile
```

## 還沒設定的

這個 repo 沒有自動發佈網站。目前給學員的網址和 QR code 仍然是個人網站上的那一份，在這裡改，學員看到的不會變。
