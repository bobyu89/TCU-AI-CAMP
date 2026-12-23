# AGENTS.md

給 Codex 和其他 AI 助手的規則。用繁體中文、白話跟 Bob 溝通。先讀 `README.md`。

## 風格

- Bob 喜歡圖片很多的風格：用插圖和大圖帶著讀者走，不要整頁都是文字和框框。
- 要有設計感，不要一排排一樣的圓角卡片、膠囊標籤、淺綠配淡黃這種 AI 常見的樣子。
- 現在的樣子記在 `DESIGN.md`，可以整個換掉。插畫在 `public/img/forest/`（熊、兔子、狗），新圖要讓角色長得一致。
- 先做一頁首頁和一段投影給 Bob 看，Bob 說可以再做其他頁。

## 不要改

- 課程文字、講稿、文獻引用。要改內容先問 Bob。
- `public/img/obsidian-course/`、`public/img/zotmax/` 的操作截圖和上面的標註。
- 頁面路徑。之後要搬回個人網站，路徑一樣才接得回去。
- 練習頁、打勾進度、投影翻頁、講者視窗、下載按鈕這些功能。
- `public/nursing-lab/tcu/qr.svg`、海報和講義上的 QR code 連到正式網站，不要重做。
- `public/class/dot-lab*.html` 的學員紀錄存在瀏覽器裡，不要改存檔的名稱和格式。

## `public/class/` 怎麼改

一個 HTML 檔就是一整堂課，樣式和程式都寫在裡面，有的內容是程式畫出來的。先用程式搜尋要改的樣式，不要整份讀進來，也不要重新排版或壓縮沒改到的地方。中文版和英文版要一起改。

## 一定要遵守

- 不放病人資料、學員作業、API key。
- 開分支、開 PR。Bob 說「合併」才合併。
- 沒有經過 Bob 同意，不要公開網站或打開 GitHub Pages。

## 每次改完都要檢查

學員多半用手機直著看。

1. `npm run build`
2. `npm run check:mobile`（需要 Playwright 和 Chromium），再用眼睛看 `.mobile-check/` 的截圖。`public/files/`、`public/class/` 裡的 HTML 要另外打開看，檢查工具不會逐頁檢查。
3. 投影頁在 1280×720、1366×768、1920×1080 都不能被切掉。
4. 改了投影的樣子，要跑 `npm run export:decks`，PDF 和 PPT 才會跟著更新。講義 PDF（`public/class/dot-handout*.pdf`）要自己從瀏覽器重新列印成 A4。
5. 回報時寫上檢查結果，沒做的也要說。
