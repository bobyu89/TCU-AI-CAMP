/**
 * Obsidian 研究筆記課：回家後的進階（課後自學的網頁版步驟）。
 * 接在實體工作坊後面，用工作坊做好的「研究筆記」（三篇跌倒文獻、ZotMax 產生的筆記與 .base）練習：
 * 1 找得回來　2 ZotMax 已經排好的文獻矩陣　3 讓 Claude Code 讀你的筆記庫
 *
 * 跟「課後想再多學：17 堂簡報」的分工：那 17 堂用虛構的「文獻A」從零教功能；這一頁直接用學員自己的筆記庫，
 * 每一步都連回對應的那一堂。
 *
 * 截圖：雲端環境實際操作 Obsidian 1.15.1＋ZotMax 1.0.0（2026-12-05），三篇示範文獻的 AI 筆記是 OpenRouter
 * 免費模型真的產生的。標註設定在 scripts/obsidian-shots/next-spec.json。
 *
 * ZotMax 的行為（照 ZotMax 原始碼 core.js 的 MANAGED_KEYS／STUDY_KEYS 寫）：
 * study_design、evidence_level 等欄位歸 ZotMax 管，重新同步時會被 AI 筆記的新值蓋掉；
 * status（閱讀狀態）只在第一次建立筆記時填，之後歸學員；學員自己加的欄位重新同步也會留著。
 */
import type { WsStep } from "./workshop";

export const nextParts = [
  { no: 1, title: "找得回來" },
  { no: 2, title: "ZotMax 已經幫你排好的文獻矩陣" },
  { no: 3, title: "讓 Claude Code 讀你的筆記庫" },
];

const lesson = (n: number) => `https://bobyu89.github.io/obsidian-research-notes/lessons/${n}/`;

/** 每一段對應的 17 堂簡報 */
export const nextLessons: Record<number, { n: number; t: string; href: string }[]> = {
  1: [
    { n: 10, t: "搜尋與快速切換", href: lesson(10) },
    { n: 6, t: "反向連結", href: lesson(6) },
  ],
  2: [
    { n: 8, t: "Properties：幫筆記加欄位", href: lesson(8) },
    { n: 11, t: "Bases 表格", href: lesson(11) },
    { n: 12, t: "Bases 看板", href: lesson(12) },
  ],
  3: [
    { n: 15, t: "讓 AI 讀你的筆記", href: lesson(15) },
    { n: 16, t: "隱私與查核", href: lesson(16) },
  ],
};

export const claudeMd = `# 研究筆記的規則

這是我的研究筆記庫，主題是：＿＿＿＿（例如：住院老人跌倒預防）

## 你可以做的
- 讀「Zotero/10 文獻」和「Zotero/20 概念」裡的筆記，幫我找出處、做比較、找缺口
- 每一句話後面都寫出處，用 [[筆記名稱]]
- 筆記裡沒有寫的事，直接說「筆記裡沒有」，不要自己補

## 不可以做的
- 不要改 %% zotero-bridge:start %% 到 %% zotero-bridge:end %% 之間的內容（ZotMax 會重寫）
- 不要改筆記最上面 ZotMax 管的欄位（study_design、evidence_level 這些）
- 不要讀「4 封存」資料夾
- 要新增或修改任何檔案，先告訴我要改什麼，等我同意`;

export const askPrompts = [
  {
    t: "找出處",
    p: "我的筆記裡，哪幾篇提到住院病人跌倒的預防措施？每一篇用一句話說它提到什麼，附 [[筆記名稱]]。",
  },
  {
    t: "做比較",
    p: "把「Zotero/10 文獻」裡的三篇做成一張表：研究設計、對象、主要發現、限制。每一格都要能在筆記裡找到，找不到的寫「筆記裡沒有」。",
  },
  {
    t: "找缺口",
    p: "如果我的問題是「住院老人夜間跌倒怎麼預防」，這三篇還缺什麼樣的研究？只根據筆記回答，不要列新的文獻給我。",
  },
];

export const nextSteps: WsStep[] = [
  /* 1 找得回來 */
  {
    part: 1,
    title: "知道名稱：快速切換",
    why: "筆記一多，用滑鼠一層一層點資料夾太慢。",
    do: ["按 Ctrl＋O", "打筆記名稱的幾個字，例如 xiong", "用方向鍵選，按 Enter 打開"],
    img: "nx-switcher",
    mac: "Ctrl 換成 Command（⌘）。",
  },
  {
    part: 1,
    title: "只記得特徵：搜尋",
    why: "只記得「有一篇是統合分析」，不記得是哪一篇。",
    do: ["按 Ctrl＋Shift＋F", "打 [study_design:meta-analysis]（中括號＝用欄位找）", "點結果，直接打開那則筆記"],
    img: "nx-search",
    note: "找字也可以：打 \"fear of falling\"（加引號，找完全相同的一串字）。有全文筆記的話結果會很多，用欄位找比較乾淨。",
    mac: "Command＋Shift＋F。",
  },
  {
    part: 1,
    title: "從概念回到文獻：概念卡片",
    why: "ZotMax 會把 AI 筆記裡的關鍵概念做成卡片，一張卡片列出所有提到它的文獻。",
    do: ["左邊打開「Zotero › 20 概念」", "點一張概念卡片，例如 Fall prevention", "往下看，列出了哪幾篇文獻提到它"],
    img: "nx-concept",
    note: "最上面「我的定義」是留給你寫的，ZotMax 重新同步不會蓋掉。",
  },
  {
    part: 1,
    title: "常用的釘起來：書籤",
    why: "每天都會打開的筆記，例如研究儀表板，放進書籤一鍵就到。",
    do: ["在左邊的檔案上按右鍵", "選「書籤…」，跳出的視窗按「儲存」", "左上角換到書籤分頁就看得到"],
    img: "nx-bookmark",
  },

  /* 2 文獻矩陣 */
  {
    part: 2,
    title: "打開 ZotMax 做好的文獻總表",
    why: "不用自己建表：ZotMax 同步時已經做好一個 base，每多一篇文獻就多一列。",
    do: ["左邊打開「Zotero › 90 系統」", "點「Zotero 文獻庫」", "第一個檢視「文獻總表」：一列一篇，欄位是研究設計、樣本數、證據等級"],
    img: "nx-base-table",
    note: "標題、作者、年份來自 Zotero；研究設計、樣本數、證據等級是 AI 讀摘要或全文後填的。格子空白，代表 AI 沒找到，回原文查。",
  },
  {
    part: 2,
    title: "AI 填的欄位，一格一格對",
    why: "研究設計、證據等級是 AI 判斷的，可能錯。表格好看，不代表內容對。",
    do: ["點一篇的名稱，打開那則筆記", "看「重點」裡的卡片：研究設計、樣本數、證據等級", "打開摘要或全文，確認研究設計和樣本數對不對；「評讀」寫著 AI 初評、待核對"],
    img: "nx-props",
    warn: "這幾個欄位歸 ZotMax 管，在 Obsidian 改了，下次重新產生 AI 筆記會被蓋掉。要改評讀結果，到 Zotero 的 ZotMax 面板打開「文獻評讀表」，逐題確認後勾「我已核對」。",
  },
  {
    part: 2,
    title: "加一欄你自己的：對我的問題",
    why: "AI 寫的「一句話」是這篇在講什麼；矩陣最有用的那一欄，是你寫的：這篇對我的問題有什麼用。",
    do: ["在筆記最上面的「屬性」按「新增屬性」", "名稱打「對我的問題」，值用一句話寫這篇對你的問題有什麼用", "三篇都寫"],
    img: "nx-mine",
    note: "你自己加的欄位，ZotMax 重新同步會留著。",
  },
  {
    part: 2,
    title: "把這一欄放進文獻總表",
    why: "三篇並排，一眼比較：這就是你的文獻矩陣。",
    do: ["回到「Zotero 文獻庫」的文獻總表", "按右上角「屬性」，把「對我的問題」勾起來", "欄位太多看不完，就把標題、作者、分類取消勾選"],
    img: "nx-matrix",
    note: "取消勾選只是不顯示，筆記裡的資料都還在。",
  },
  {
    part: 2,
    title: "閱讀進度：換成看板",
    why: "一眼看到哪些還沒讀，決定這週讀哪一篇。",
    do: ["按左上角的檢視名稱，換成「閱讀進度」", "把讀完的那一張卡片，從「待讀」拖到「已讀」", "打開那則筆記，閱讀狀態已經跟著改了"],
    img: "nx-kanban",
    note: "閱讀狀態是你的，ZotMax 只在第一次建立筆記時填「待讀」。",
  },

  /* 3 Claude Code */
  {
    part: 3,
    title: "先想清楚：哪些可以給 AI 讀",
    why: "Claude Code 讀的是你電腦裡的檔案，內容會送到雲端的模型。",
    do: ["筆記庫裡不放病人資料，去掉名字的也一樣", "還沒發表的研究資料，先確認指導老師同意", "不想給 AI 讀的，放在一個資料夾，等一下寫進規則"],
    warn: "這一段需要 Claude 的付費方案。還沒裝 Claude Code 的，先看「打造你的 AI 研究團隊」第 6 站。",
  },
  {
    part: 3,
    title: "在筆記庫放一份 CLAUDE.md",
    why: "Claude Code 每次開始工作，都會先讀資料夾最上層的 CLAUDE.md。規則寫一次，每次都照做。",
    do: ["在 Obsidian 的「研究筆記」最上層，新增一則筆記，命名為 CLAUDE", "把下面的內容貼進去，第一行的主題改成你的", "存檔後，檔案就是「研究筆記/CLAUDE.md」"],
    code: claudeMd,
    note: "最重要的一條：每一句話後面都要附 [[筆記名稱]]。這樣你才點得回去查。",
  },
  {
    part: 3,
    title: "在筆記庫打開 Claude Code",
    why: "從「研究筆記」這個資料夾打開，它才讀得到你的筆記和規則。",
    do: ["打開終端機，切到「研究筆記」資料夾", "輸入 claude，按 Enter", "第一句先問：你讀到哪些規則？確認它讀到 CLAUDE.md"],
    code: "cd ~/Documents/研究筆記\nclaude",
    note: "不想用終端機：Claude 桌面版的 Code 分頁也可以選「研究筆記」資料夾開始。",
    mac: "終端機在「應用程式 › 工具程式」。Windows 用 PowerShell，路徑寫成 cd $HOME\\Documents\\研究筆記。",
  },
  {
    part: 3,
    title: "問三種問題，每一句都點回去對",
    why: "讀過筆記的 AI，用你讀過的東西回答；但它還是可能說錯。",
    do: ["挑下面一個問題貼給它", "看回答裡的 [[筆記名稱]]，點回那則筆記確認", "筆記裡沒有的內容，回原始文獻查"],
    note: "它要改檔案之前，會先讓你看、等你同意。不確定就按拒絕。",
  },
];

export const nextCheck = [
  "用 Ctrl＋O 和搜尋，各找到一則筆記",
  "打開過一張概念卡片，看到哪幾篇文獻提到它",
  "對過一篇 AI 填的研究設計和樣本數",
  "三篇都寫了「對我的問題」，文獻總表上看得到",
  "在看板上拖過一張卡片",
  "筆記庫裡有 CLAUDE.md，Claude Code 說得出它讀到的規則",
];
