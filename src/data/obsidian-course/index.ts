/**
 * Obsidian 研究筆記課（慈濟大學）：線上課 90 分鐘＋實體工作坊。
 * 線上課講概念：第二大腦、Obsidian、Markdown、Zotero 和 EndNote，最後說三個工具怎麼串。
 * 實體工作坊動手做：下載安裝、ZotMax、OpenRouter API key，把 Zotero、ZotMax、Obsidian 串起來。
 *
 * 截圖都是實際操作或實際打開官網截的（2026 年 11 月）：
 * Obsidian 1.15.1、Zotero 10、各官網頁面。標註圖在 public/img/obsidian-course/，
 * 產生方式見 scripts/obsidian-shots/annotate-spec.json 和 scripts/annotate.py。
 * 價格、額度以官網為準，查證日期 2026-11-30。
 */

export const course = {
  slug: "obsidian",
  title: "Obsidian 研究筆記課",
  sub: "用 Zotero、ZotMax、Obsidian，打造你自己的研究第二大腦",
  school: "慈濟大學",
  checked: "價格與額度查證日期：2026 年 11 月 30 日，以各官網為準",
};

/** 三個工具，國中生也聽得懂的說法 */
export const trio = [
  { name: "Zotero", role: "書櫃", what: "幫你收文獻、自動記好作者年份，Word 裡一鍵插引用。", tone: "rust" },
  { name: "ZotMax", role: "搬書的小幫手", what: "把書櫃裡的文獻搬進筆記本，順便請 AI 先寫一份讀書筆記。", tone: "ginkgo" },
  { name: "Obsidian", role: "你的筆記本（第二大腦）", what: "你自己的想法寫在這裡，筆記之間可以互相連起來。", tone: "moss" },
];

/* ── 線上課 ─────────────────────────────────────────── */

export const onlineParts = [
  { no: 1, title: "第二大腦" },
  { no: 2, title: "Obsidian" },
  { no: 3, title: "Markdown" },
  { no: 4, title: "Zotero 和 EndNote" },
  { no: 5, title: "串起來" },
];

export const onlineAgenda: [string, string][] = [
  ["0–5", "開場：讀過的文獻，要用的時候找不到"],
  ["5–25", "第二大腦是什麼：CODE 四個步驟、PARA 四個資料夾"],
  ["25–35", "Obsidian 是什麼、為什麼大家拿它當第二大腦"],
  ["35–60", "Markdown：用幾個符號寫出有結構的筆記（一起練）"],
  ["60–80", "Zotero 是什麼，跟 EndNote 比一比"],
  ["80–90", "三個工具怎麼串，實體課前要準備什麼"],
];

/** 課程首頁顯示的線上課時間（2026-12-11 改為 80 分鐘：Markdown 只示範，加上 AI 助理星系圖和下次方向投票） */
export const onlineHomeAgenda: [string, string][] = [
  ["0–4", "開場：讀過的文獻，要用的時候找不到"],
  ["4–16", "第二大腦是什麼：CODE 四個步驟、PARA 四個資料夾"],
  ["16–24", "Obsidian 是什麼、為什麼大家拿它當第二大腦"],
  ["24–36", "Markdown：用幾個符號寫出有結構的筆記（講師示範，練習回家做）"],
  ["36–50", "Zotero 是什麼，跟 EndNote 比一比"],
  ["50–58", "三個工具怎麼串"],
  ["58–76", "個人 AI 助理星系圖：四個助理、跑分、風險、老師怎麼開始用"],
  ["76–80", "下一次實體課：大家選方向"],
];

/** Markdown 語法總表：線上課投影、練習頁共用 */
export const mdSyntax = [
  { type: "# 大標題", means: "最大的標題，一則筆記通常只用一次", group: "標題" },
  { type: "## 中標題", means: "分段，像書的「章」", group: "標題" },
  { type: "### 小標題", means: "段落裡再分小段，像書的「節」", group: "標題" },
  { type: "- 項目", means: "清單（減號後面空一格）", group: "清單" },
  { type: "1. 項目", means: "有順序的清單", group: "清單" },
  { type: "**粗體**", means: "重點字", group: "強調" },
  { type: "*斜體*", means: "輕輕強調", group: "強調" },
  { type: "==螢光筆==", means: "Obsidian 專用的螢光標記", group: "強調" },
  { type: "> 引用", means: "貼原文，之後找得回出處", group: "引用" },
  { type: "- [ ] 待辦", means: "打勾清單，做完改成 - [x]", group: "待辦" },
  { type: "| 欄 | 欄 |", means: "表格：直線分欄，第二行用 --- 分隔表頭", group: "表格" },
  { type: "[[筆記名稱]]", means: "連到另一則筆記（Obsidian 專用）", group: "連結" },
];

/** Zotero 和 EndNote 比較（數字來源：官網，2026-11-30） */
export const compare = {
  head: ["", "Zotero", "EndNote 2025"],
  rows: [
    ["誰做的", "非營利組織（Corporation for Digital Scholarship），開放原始碼", "Clarivate 公司，商業軟體"],
    ["價格", "軟體免費；雲端同步 PDF 的空間 300 MB 免費，不夠再買（2 GB 一年 20 美元）", "完整版原價 275 美元、學生版 150 美元，一次買斷（官網常有折扣）"],
    ["內建 AI", "沒有，靠外掛自己選", "有：Key Takeaway 摘要、Research Assistant 和 PDF 對話"],
    ["接其他 AI 工具", "容易：有外掛、資料存在自己電腦，ZotMax、各種 AI 工具都接得上", "沒有像 Zotero 那樣開放的外掛生態，主要用官方內建的 AI"],
    ["接 Obsidian", "可以，這門課用 ZotMax", "官方沒有提供"],
    ["Word 插引用", "有", "有"],
  ],
  bottom: "要接 Obsidian、要自己選 AI、預算有限：選 Zotero。學校如果有 EndNote 授權（不確定就問圖書館），或指導老師在用，繼續用也沒關係，兩邊都能用 RIS 檔互相匯出匯入。",
  sources: [
    { label: "Zotero 官網", href: "https://www.zotero.org/" },
    { label: "Zotero Storage 價格", href: "https://www.zotero.org/storage" },
    { label: "EndNote 購買頁", href: "https://endnote.com/buy/" },
    { label: "EndNote 2025 新功能", href: "https://endnote.com/blog/introducing-endnote-2025-ai-powered-reference-management/" },
  ],
};

/** 線上課結束前，請學員在實體課前做好的事 */
export const beforeWorkshop = [
  "筆電一台（Windows 或 Mac 都可以），實體課要帶",
  "裝好 Obsidian，建好「研究筆記」儲存庫和四個資料夾（線上課做過的）",
  "到 zotero.org 下載 Zotero（現在下載到的是 11，10 也可以用），先裝起來就好",
  "到 openrouter.ai 用 Google 帳號註冊（先不用付錢），實體課一起拿 API key",
  "想好一個你正在讀、或想讀的題目，實體課會放三篇文獻進 Zotero",
];

/** 第二大腦的出處 */
export const basbSource = {
  label: "Forte, T. (2023). Building a Second Brain: The definitive introductory guide. Forte Labs.",
  href: "https://fortelabs.com/blog/basboverview/",
  book: "Forte, T. (2022). Building a second brain: A proven method to organize your digital life and unlock your creative potential. Atria Books.",
};
