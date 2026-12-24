# 慈濟大學課程

Bob 在慈濟大學的教材，從 [個人網站](https://bobyu89.github.io/personal-website/) 抽出來，可以單獨打開和修改。

## 開場簡報｜用 AI 做研究，從哪裡開始？

[31 頁互動簡報](opening/Opening.html)（[英文版](opening/Opening-en.html)） · [逐頁文案與講稿](opening/copy.json)（[英文](opening/copy-en.json)） · [編輯指引](opening/CLAUDE.md)

在 GitHub 檔案頁選 **Download raw file**，用瀏覽器開啟下載的 HTML。按 M 開目錄、N 看講稿、P 開講者視窗。簡報可離線播放，外部教材連結需網路。網站建置時會把 `Opening.html`、`Opening-en.html` 複製到 `/opening/slides.html`、`/opening/slides-en.html`，從「開場」頁打開。

更新文案時，同時修改 `opening/copy.json` 和 `opening/copy-en.json`，在根目錄執行 `node opening/build.cjs` 產生中英文兩個單檔和第 23 頁的題目頁，再執行 `node opening/check.cjs` 檢查投影、手機尺寸和互動。請將文案與重新產生的 HTML 一起提交。

## 從這裡上課

從首頁的「開場」開始，或直接選一堂課。先看課綱、準備工具與這堂課會完成的作品。進度條記錄已完成的任務，書籤另外記錄讀到哪一頁，重開封面時會問要不要接著讀。在課堂裡完成任務會跳出提示，告訴你下一步。遇到困難可以按「我跟不上」，先試著排錯，再複製問題問老師或自己選擇的 AI 工具。按複製只會把文字放到剪貼簿。

| 課程介紹與地圖 | 小專案 |
| --- | --- |
| `/courses/html/` | 完成五頁互動研究簡報，通過兩關測驗與五項上台前檢查，試講三分鐘 |
| `/courses/literature/` | 可回到原文的文獻卡，可選用 Hsu 等人（2024）的公開文章 |
| `/courses/assistant/` | 第一份文獻週報，可帶入研究助理課堂版的練習 |
| `/courses/obsidian/` | 筆記庫導覽，可從 Markdown 練習帶入標題與概念連結 |

Obsidian 線上課以 90 分鐘為主，`/workshop/obsidian/#short-agenda` 保留 80 分鐘參考大綱。完整四堂課共 22 個任務。完成一堂課的所有任務和專案後，會在 `/backpack/` 看到該課的徽章、續課入口和作品下載。文獻課和研究助理課交專案前，要先勾完三項自我查核。徽章拿到後會保留，之後改專案內容只會請你再確認一次。

### AI 時代的研究簡報表達力

這堂課有 38 頁，共 100 分鐘。對象是第一次做網頁簡報的護理研究生。開場讓大家舉手選擇平常的報告方式，投影只會記住講者在這台裝置上的選擇。最後一頁回到同一題，請大家說說理由。

| 頁碼 | 分鐘 | 在課堂上做什麼 |
| --- | ---: | --- |
| 1–4 | 10 | 從 PPT、PDF、Word、論文與口頭報告，談簡報對報告者與聽眾的幫助。 |
| 5–12 | 20 | 換位思考，寫一句重點。把同一組數字換成文字、表格和百人圖，試講 30 秒。 |
| 13–19 | 15 | 認識瀏覽器和 HTML，用滑桿試算後，比較不同報告場合適合的工具。 |
| 20–24 | 20 | 示範內容、外觀與互動，說明要請 AI 做什麼。用課內範例完成四頁練習 `practice-4pages.html`，再教把 AI 給的程式碼存成網頁。 |
| 25–33 | 10 | 操作九種展示。練習分辨「75% 完成追蹤」和「衛教有效」所需的證據。 |
| 34–38 | 25 | 寫五頁簡報，選一種互動，模擬口試和三分鐘試講，驗收並下載。 |

- 投影可用方向鍵、左右滑動或下方頁名跳頁。上方有「講者提示」和含下一頁預告的「講者視窗」。手機可從「更多」開啟。每頁「我跟不上」都附一個可以問老師的問題。
- 上課可開 `/class/slides.html?page=15`。帶到沒有網路的教室，請用建置後的 `dist/downloads/slides.html`，兩種語言都在同一檔。PDF 和 PPTX 採用固定示範畫面，PPTX 另有對應語言的逐頁講者備註。需要實際操作時請用 HTML。
- 練習採用虛構數字。第 24 頁的範例在瀏覽器產生，課內的複製功能不會自動把資料送給 AI。第 32 頁有字幕，裝置備有對應語言的本機語音時也能朗讀。
- 第 34 頁可備份與還原 `research-draft.json`，包含草稿、練習、測驗與檢查。備份不含網站地圖。第 35、38 頁下載的 HTML 是播放版，PDF 是閱讀版。舊四頁作品夾保留在延伸教材，和新作業分開。

### 語言與紀錄

- 頁首或投影工具列可切換 English／中文。共用頁面也可加 `?lang=en` 或 `?lang=zh`。原本有獨立英文檔的課程仍使用下表的網址。研究簡報課的講者提示可隨語言切換，dot 課堂版有中英文講稿。其餘教師講稿與講者備註保留原文，操作截圖、文獻引用和學員的輸入也保留原樣。
- 個人進度儲存在這台裝置的瀏覽器，沒有登入、雲端同步或全班即時進度。清除網站資料、換網域或換裝置都可能看不到原紀錄。使用共用電腦時請先下載個人作品，離開前分別處理背包和原課堂的資料。
- 研究簡報課用 `tcu.learning.v2.html` 記錄地圖與書籤，`tcu.research.v1` 儲存五頁作業。離線作業使用 `tcu.research.offline.v1`，另存檔案或更換瀏覽器前請備份。原四頁作品夾維持 `bob-slide-lesson-v3`。
- 其他課程的地圖以 `tcu.learning.v1.<course>` 保存準備清單、手動任務、書籤與小專案。背包的清除操作只處理該課新紀錄。自動任務會讀取原課堂的練習狀態。研究助理課的 90 頁自學版已經停用，學員以前在自學版完成、還留在瀏覽器裡的成果照樣算。原課堂的清除與 JSON 備份功能仍可使用，JSON 不含地圖頁另寫的小專案。
- 不填寫病人資料、可識別個資或金鑰。教材下載檔只從建置結果產生。作品預覽、HTML 與 PDF 在目前瀏覽器產生，請自行決定是否分享。

## 一篇文章，三個工具

60 分鐘，上課 49 頁，另有課後延伸 4 頁。先看做好的筆記，再一次裝好 Zotero、Obsidian、ZotMax，收一篇護理研究、畫一句，同步到 Obsidian，寫下自己的問題，最後用「瑜伽」找回來。標「真的操作」的頁面一頁一個動作，標「練習」的頁面不會動到電腦。

| 語言 | 互動投影 | 簡報下載 | 逐頁講稿 |
| --- | --- | --- | --- |
| 繁體中文 | [HTML](public/nursing-lab/tcu/slides/index.html) | [PowerPoint](public/nursing-lab/tcu/TCU-Tools.pptx) · [PDF](public/nursing-lab/tcu/TCU-Tools.pdf) | [線上閱讀](public/nursing-lab/tcu/TCU-Script.md) · [Word](public/nursing-lab/tcu/TCU-Script.docx) · [PDF](public/nursing-lab/tcu/TCU-Script.pdf) |
| English | [HTML](public/nursing-lab/tcu/slides/en.html) | [PowerPoint](public/nursing-lab/tcu/TCU-Tools-en.pptx) · [PDF](public/nursing-lab/tcu/TCU-Tools-en.pdf) | [Read online](public/nursing-lab/tcu/TCU-Script-en.md) · [Word](public/nursing-lab/tcu/TCU-Script-en.docx) · [PDF](public/nursing-lab/tcu/TCU-Script-en.pdf) |

在 GitHub 檔案頁選 **Download raw file**。把 HTML 存到電腦後用瀏覽器開啟，按 **P** 另開講者視窗，按 **M** 選頁，按 **G** 看森林地圖，按 **F** 全螢幕。PowerPoint 的備忘稿也有每頁的時間、講稿、示範和備案。PDF 和 PowerPoint 會顯示練習解答，帶互動時請先開 HTML。

課前先看[講師準備與時間表](public/nursing-lab/tcu/00-Start-here.txt)，下載[雙語練習包](public/nursing-lab/tcu/TCU-demo.zip)及 [Hsu 等人（2024）的公開文章](https://pmc.ncbi.nlm.nih.gov/articles/PMC11918503/)。練習包內含 RIS 書目和示例筆記。簡報裡標「練習」的頁面不會讀寫本機文獻庫。標「真的操作」的頁面，請換到自己的 Zotero 和 Obsidian 做。第 49 頁可以下載自己寫的筆記，請在重新整理或關閉前儲存。

**English** · See the [facilitator checklist and running order](public/nursing-lab/tcu/00-Start-here.txt). Download the raw HTML and open it in a browser. Press **P** for the timed script, **M** for contents, **G** for the chapter map, or **F** for full screen. The [practice kit](public/nursing-lab/tcu/TCU-demo.zip) includes a reference and sample notes. Slides marked Practice work offline and never touch your library. Slides marked Do it for real are done in your own Zotero and Obsidian. Save your own note on slide 49 before closing the file.

## 有哪些內容

| 內容 | 頁面路徑 | 要改哪裡 |
| --- | --- | --- |
| 入口 | `/` | `src/pages/index.astro` |
| 開場與選課導覽 | `/opening/` | `src/pages/opening.astro` |
| 開場簡報 | `/opening/slides.html`、`/opening/slides-en.html` | `opening/`，改完要重新產生兩個 HTML |
| 開場簡報第 23 頁的題目 | `/opening/question.html`、`/opening/question-en.html` | `opening/`，和簡報一起產生 |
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
| **AI 時代的研究簡報表達力** | `/class/slides.html`，英文 `/class/slides-en.html` | `public/class/slides.html`、`slides-en.html` |
| 原四頁作品夾與延伸教材 | `/class/slide-studio.html`，英文 `/class/slide-studio-en.html` | `public/class/slide-studio*.html` |
| HTML 簡報課的附頁：立體教室、四種語言 | `/class/seats-3d.html`、`/class/four-languages.html` | `public/class/` 同名檔案 |
| **用 dot 打造你的研究 AI Agent** | `/class/dot-lab.html?class=1`，英文 `/class/dot-lab-en.html?class=1` | `public/class/dot-lab.html`、`dot-lab-en.html` |
| dot 逐頁講稿 | [中文](public/class/dot-script.pdf) · [English](public/class/dot-script-en.pdf) | `public/class/pixel/lesson.js` 產生 PDF 和 Markdown |
| 研究機器人的附頁：三層地圖 | `/class/research-map.html` | `public/class/research-map.html` |
| 研究機器人講義 | `/class/dot-handout.html`，英文 `/class/dot-handout-en.html` | `public/class/dot-handout*.html`、`dot-handout.css` |
| 三堂課海報 | `/class/index.html` | `public/class/index.html` |

- Obsidian 投影的 PDF 和 PPTX 在 `public/files/obsidian-course/`，教師交流的雙語投影、講稿和示範包在 `public/nursing-lab/tcu/`，其他投影 PDF 在 `public/files/course-decks/`。
- `public/class/` 使用個人網站的課程路徑，多數檔案是一個 HTML 就是一整堂課，樣式和程式都寫在裡面，有些檔案快 1 MB。dot 的像素課堂版另讀取同目錄下的 `pixel/`，離線檔會把資源全部內嵌。大部分課程的中英文版各自維護，改一邊記得改另一邊。研究簡報課的兩種語言均在 `slides.html`，英文入口由 `scripts/sync-slides.mjs` 於建置前同步產生。
- 海報上的 QR code 和連結都指向個人網站。
- 課後參考的 17 堂簡報沒有放進來，頁面上的連結連到[原本的網站](https://bobyu89.github.io/obsidian-research-notes/)。

## dot 像素研究室

[下載雙語離線簡報與練習檔](public/files/course-decks/dot-student-kit.zip) · [中文講稿](public/class/dot-script.pdf) · [English script](public/class/dot-script-en.pdf) · [中文講義](public/class/dot-handout.pdf) · [English worksheet](public/class/dot-handout-en.pdf)

解壓縮後，以瀏覽器開啟 `zh-Hant/START.html` 或 `en/START.html`。兩個單檔都能切換語言。講者按 S 開啟講稿和 60 分鐘計時器，按 M 選關、F 切換全螢幕。請只分享投影分頁。切換語言會重新載入，建議開始計時前先選語言。無法使用彈出視窗時，從「工具」讀本頁講稿或下載全份。

| 時間 | 頁碼 | 實作 |
| --- | --- | --- |
| 00–05 | 01–03 | 週五見老師要答的兩題，聊天機器人和 AI Agent 的差別 |
| 05–12 | 04–06 | dot 和 ChatGPT 專案並排比較，一頁榜單，選題目 |
| 12–33 | 07–15 | 六步設定：打開、填研究檔案、放檔案、放三篇筆記、貼規則、試跑，再對答案 |
| 33–45 | 16–19 | 用同一個題目找文獻、留搜尋紀錄、讀三篇、核對三句 |
| 45–56 | 20–25 | 週報試跑、設定每週自動查、最後驗收 |
| 56–60 | 26–28 | 加練：信件、差旅、研究方法和寫作 |

dot 和 ChatGPT 專案的真實截圖放在 `public/class/pixel/shots/`，檔名是 `g1.webp` 到 `g12.webp`，英文版加 `-en`。放進去再執行 `npm run build` 就會出現，沒有檔案的頁面維持插圖。每一張要拍什麼，寫在 `public/class/pixel/views.js` 的 `shotInfo`。

六種裝備顯示章節，實作紀錄仍由課堂五項檢查及原本的學習背包管理。沿用 `bob-forest-dot-class1` 的格式。90 頁自學版已經停用，`/class/dot-lab.html` 不論有沒有 `?class=1` 都會打開這堂課，舊連結不會失效。改版前的課堂畫面，可在課堂網址加上 `&classic=1` 查看。轉換版本時以頁碼保留筆記，兩堂課同頁碼的主題可能不同。

dot、ChatGPT 專案、排程與 PersonalAgentEval 在 2026 年 12 月 24 日查過，其他產品的方案取自[2026 年 12 月 11 日課程存檔](public/files/obsidian-course/ai-agents/index.html)。授課前請複核官網及帳號用量。公開搜尋會開啟外部服務，其他課堂操作使用本機示範，不會連接信箱、寄信、付款或建立排程。請勿輸入個資或機密。

課程內容與講稿共用 `public/class/pixel/lesson.js`，`prompts.js` 提供可帶走的工作指令。更新兩個版本後依序執行下面的指令。PPTX 每頁是一張靜態投影片，講稿在備忘稿，課堂互動請使用 HTML。

```bash
npm run build
npm run export:decks -- handout
npm run export:decks -- robot
npm run build
npm run check:dot
npm run package:dot
```

最後一行會在 `dist/downloads/dot-workshop-60.zip` 產生完整教師包。解壓縮後開啟 `index.html` 即可切換兩種語言、預覽六個等級並開啟講稿、投影片和講義。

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

修改教材文字時要核對 `public/learn/english.js` 的對應翻譯，以及 `public/learn/coach.js` 的分頁提問。研究簡報課的頁碼與網址一致（1–38），雙語提示及轉場在 `public/class/slides.html`，作品輸出在 `public/learn/research.js`。原四頁作品夾的網址第 1 頁是封面，網址第 2 頁對應畫面上的第 1 頁。不要改原有的瀏覽器存檔格式、操作截圖和正式網站 QR code。

檢查與匯出會在本機開啟 Playwright。可用 `npx playwright install chromium` 安裝瀏覽器，或設定 `CHROMIUM_PATH` 指向已安裝的 Chromium。投影或講義調整後依序執行下列指令。

```bash
npm run build
npm run export:decks
npm run build
npm run check:mobile
npm run check:campus  # 從首頁走到課程、教材和背包，確認進度保留；檢查每個子頁面的懸浮欄
npm run check:decks
npm run check:learning
```

- 第一次建置產生頁面與單檔離線 HTML。匯出指令從全新的瀏覽器環境製作雙語 PDF、PPTX 和兩份 A4 講義。第二次建置將最新檔案放到 `dist/`。只改其中一套可用 `npm run export:decks -- slides` 等教材代號。匯出的電腦要有蘋方、微軟正黑體或 Noto Sans CJK TC，否則 PDF 會用到其他字型，逗號和句號會偏到左下角。
- 手機檢查會把截圖放在 `.mobile-check/`。請檢視截圖，另開啟 `public/class/` 及 `public/files/` 中的獨立頁面。投影檢查逐頁比對兩種語言與六種尺寸，包含三種 16:9 投影尺寸。
- 學習流程檢查涵蓋答錯重試、語言切換與閱讀位置、課堂紀錄、續課、以前的自學版紀錄、勾選、專案、徽章、下載檔名、手機工具列、匯出和離線檔。離線測試只讓瀏覽器載入指定的 HTML 檔並封鎖其他請求。
- `dist/downloads/` 有 7 套、共 14 份 HTML。建置時會把每份教材的檔案大小寫進 `dist/learn/sizes.json`，下載連結旁的大小從這裡來。簡報的樣式、翻頁、操作圖和內嵌練習跟著存進檔案。外部網站、第三方服務與進階連線示範仍需網路。個人學習地圖和背包請從網站開啟，下載的檔案不會和網站同步進度。

### 單獨更新文獻筆記課

`src/data/forest-workshop/course.txt` 每頁有代號、章、秒數、版面、插圖、截圖代號和來源，接著是中文與英文的內容，欄位說明寫在檔案開頭。頁碼自動計算，增減頁後要一起改 `campus.ts` 的頁數與任務頁碼、`core.js` 的書籤對照和 `coach.js` 的範圍。操作圖放在 `shots/`，檔名是代號，做法見 [shots/README.txt](src/data/forest-workshop/shots/README.txt)。還沒有截圖的步驟會先用舊圖或示意圖。`npm run build` 會重建兩個單檔 HTML、Markdown 講稿和練習包。請保留原來的操作截圖和正式網站 QR code。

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
