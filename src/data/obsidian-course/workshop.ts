/**
 * Obsidian 研究筆記課：實體工作坊。帶學員一路做完：裝好 Obsidian 和 Zotero → 裝 ZotMax →
 * 申請 OpenRouter API key → 跑設定精靈 → 請 AI 寫讀書筆記 → 自己查核。
 *
 * 截圖來源：
 * - ws-or-*、ws-ob-*：Bob 的 Windows 11 電腦實際操作（2026-11-30）：OpenRouter、Obsidian 下載與選資料夾。
 * - ws-wiz*、ws-toolbar、ws-menu、ws-generating、ws-note*、ws-settings、ws-zm-installed：
 *   雲端環境實際操作 ZotMax 1.0.0（Zotero 10、Obsidian 1.15.1，2026-12-04），OpenRouter 免費模型真的產生了 Xiong 2024 的 AI 筆記。
 * - git-*：雲端環境實際操作 Obsidian Git 外掛 2.44.0（備份到本機的示範遠端）；
 * - gd-*：Bob 的 Windows 電腦實際操作 GitHub Desktop 3.7.1 與 Obsidian Git（2026-12-04），標註設定在 scripts/kit-shots/spec-obsidian.json。
 *   git-scm.com、desktop.github.com 官網畫面。標註設定在 scripts/obsidian-shots/workshop-v1-spec.json。
 *   原始檔不進 repo；標註設定在 scripts/obsidian-shots/workshop-spec.json。畫面上的字照 notes.md 一字不差抄。
 * - ob-*：雲端環境實際操作 Obsidian 1.15.1（介面跟 Windows 相同）。
 * - zm-*：工具準備站的截圖（public/img/zotmax/）。
 * 時間有彈性，不卡死；每一步都可以停下來等大家。
 */

export interface WsStep {
  part: number;
  title: string;
  /** 為什麼要做這一步：一句話 */
  why: string;
  do: string[];
  /** 沒有截圖的步驟（例如 GitHub Desktop）可以不放 */
  img?: string;
  /** 圖在哪個資料夾：oc＝obsidian-course，zm＝zotmax */
  from?: "oc" | "zm";
  note?: string;
  warn?: string;
  /** 要貼上的文字（顯示成可複製的區塊） */
  code?: string;
  /** 用 Mac 的人要注意的地方 */
  mac?: string;
  /** 這一頁另外列出三篇示範文獻的 DOI */
  dois?: boolean;
}

export const wsParts = [
  { no: 1, title: "裝好 Obsidian 和 Zotero" },
  { no: 2, title: "裝 ZotMax" },
  { no: 3, title: "認識 OpenRouter，拿 API key" },
  { no: 4, title: "跑設定精靈" },
  { no: 5, title: "讓 AI 寫讀書筆記" },
  { no: 6, title: "自己查核" },
  { no: 7, title: "把第二大腦備份到 GitHub" },
  { no: 8, title: "之後怎麼用" },
];

/** 開場的三條規則 */
export const wsRules = [
  { t: "不放病人資料", d: "去掉名字的也不行。" },
  { t: "API key 不外流", d: "它像信用卡，誰拿到誰能用。" },
  { t: "AI 寫的是初稿", d: "每一句都要對回原文。" },
];

/** 三篇開放取用的示範文獻（跟課前準備頁相同） */
export const demoDois = [
  { doi: "10.1001/jamanetworkopen.2021.38911", what: "Montero-Odasso 等（2021），跌倒預防臨床指引的系統性回顧，JAMA Network Open" },
  { doi: "10.1136/bmjoq-2024-003006", what: "Spoon 等（2024），醫院跌倒預防措施的導入策略，BMJ Open Quality" },
  { doi: "10.1186/s12877-024-04882-w", what: "Xiong 等（2024），長者害怕跌倒的盛行率與危險因子，BMC Geriatrics" },
];

/** OpenRouter 介紹（第 3 段開頭的兩頁） */
export const openrouterIntro = {
  what: [
    { k: "一張卡", d: "一個帳號、一把 key" },
    { k: "很多家", d: "OpenAI、Anthropic、Google、NVIDIA… 600 多種模型" },
    { k: "有免費的", d: "免費模型不用錢，也不用綁信用卡" },
  ],
  why: [
    { k: "不用花錢", d: "免費模型每天 50 次，上課夠用" },
    { k: "不用綁卡", d: "學員不會卡在信用卡這一關" },
    { k: "隨時換模型", d: "改一個設定就好，不用重新申請" },
  ],
  caution: "免費模型可能保留你送出的內容：病人資料一律不送。",
  source: "額度：OpenRouter 官方文件 Limits；模型數：openrouter.ai 首頁（2026-11-30）",
};

/** 第 7 段要貼進 .gitignore 的內容 */
export const gitignoreText = `# Obsidian 的視窗設定：每台電腦不同，不要同步
.obsidian/workspace.json
.obsidian/workspace-mobile.json
# PDF 這類大檔案留在 Zotero
*.pdf
.trash/
.DS_Store`;

export const wsSteps: WsStep[] = [
  /* 1 裝好 Obsidian 和 Zotero */
  {
    part: 1,
    title: "下載 Obsidian",
    why: "Obsidian 是筆記本，AI 寫好的讀書筆記會放進來。",
    do: ["打開 obsidian.md/download", "按 Download for Windows", "照一般程式安裝"],
    img: "ws-ob-download",
    note: "線上課裝好了的，跳過這段。",
    mac: "網站會顯示 Mac 版。下載 .dmg，打開後把 Obsidian 拖進「應用程式」。",
  },
  {
    part: 1,
    title: "建立儲存庫",
    why: "儲存庫就是放筆記的資料夾。",
    do: ["按「建立新的儲存庫」", "名稱：研究筆記", "位置：按「瀏覽」"],
    img: "ob-02-vault",
  },
  {
    part: 1,
    title: "位置選「文件」",
    why: "放在好找的地方，等一下 ZotMax 要找到它。",
    do: ["左邊點「文件」", "按「選擇資料夾」", "回到 Obsidian 按「建立」"],
    img: "ws-ob-picker",
    mac: "跳出的是 Finder 視窗：左邊點「文件」，再按右下角的確認按鈕。",
  },
  {
    part: 1,
    title: "建四個資料夾",
    why: "PARA：照「要拿來做什麼」分類，之後好找。",
    do: ["按「新增資料夾」", "1 專案、2 領域、3 資源、4 封存"],
    img: "ob-04-new-folder",
    note: "ZotMax 會自己再建一個「Zotero」資料夾。",
  },
  {
    part: 1,
    title: "下載 Zotero",
    why: "Zotero 是書櫃，幫你收文獻、記好作者年份。",
    do: ["打開 zotero.org/download", "下載 Zotero，安裝（現在是 11，10 也可以用）", "右邊的 Connector 也裝"],
    img: "zm-01-zotero-win",
    from: "zm",
    mac: "網站會自動給 Mac 版（.dmg），打開後拖進「應用程式」。",
  },
  {
    part: 1,
    title: "放三篇文獻",
    why: "書櫃要先有書，AI 才有東西可以讀。",
    do: ["① 按魔術棒", "② 貼上 DOI，按 Enter", "三篇都加進來"],
    img: "ws-add-doi",
    dois: true,
    note: "有開放取用的 PDF，Zotero 會自己下載。",
  },

  /* 2 裝 ZotMax */
  {
    part: 2,
    title: "下載 ZotMax",
    why: "ZotMax 是小幫手，把書櫃的文獻搬進筆記本。",
    do: ["打開 ZotMax 下載頁", "點 zotero-bridge-x.y.z.xpi", "存在「下載」，不用解壓縮"],
    img: "zm-03-zotmax-release",
    from: "zm",
    warn: "用 Firefox：右鍵 →「另存連結為…」。",
    mac: "用 Safari 也可以，下載後確認檔名結尾還是 .xpi。",
  },
  {
    part: 2,
    title: "打開附加元件",
    why: "ZotMax 是 Zotero 的外掛，要從這裡裝。",
    do: ["Zotero 選單：工具", "附加元件"],
    img: "zm-04-tools-menu",
    from: "zm",
    mac: "選單在螢幕最上方：工具（Tools）› 附加元件（Plugins）。",
  },
  {
    part: 2,
    title: "從檔案安裝",
    why: "剛剛下載的是檔案，所以選「從檔案」。",
    do: ["右上角齒輪", "Install Plugin From File…"],
    img: "zm-05-gear",
    from: "zm",
  },
  {
    part: 2,
    title: "選 .xpi 檔",
    why: "就是剛剛下載的那個。",
    do: ["到「下載」資料夾", "選 zotero-bridge-x.y.z.xpi", "按 Open"],
    img: "zm-06-pick-xpi",
    from: "zm",
  },
  {
    part: 2,
    title: "裝好了",
    why: "開關是藍色，代表 ZotMax 開著。",
    do: ["清單出現 ZotMax", "開關是藍色"],
    img: "ws-zm-installed",
    note: "設定精靈會跳出來。先放著，去拿 API key。",
  },

  /* 3 OpenRouter */
  {
    part: 3,
    title: "到 OpenRouter 註冊",
    why: "要有帳號，才能拿 key。",
    do: ["打開 openrouter.ai", "右上角 Sign up"],
    img: "ws-or-home",
  },
  {
    part: 3,
    title: "用 Google 登入",
    why: "最快，不用另外記密碼。",
    do: ["按 Google 的「G」", "選你的帳號"],
    img: "ws-or-signin",
  },
  {
    part: 3,
    title: "到 Keys 頁",
    why: "key 都在這裡建、在這裡刪。",
    do: ["左邊選 Keys", "右上角 + New key"],
    img: "ws-or-keys",
    warn: "跳出 No user or org id found：重新整理，再按一次。",
  },
  {
    part: 3,
    title: "填三個欄位",
    why: "設到期和上限：就算 key 外流，損失也有限。",
    do: ["① Name：AI課程", "② Expiration：30 days", "③ Credit limit：Custom amount，填 1"],
    img: "ws-or-create",
    note: "上限 1 美元：最多花 1 美元。",
  },
  {
    part: 3,
    title: "按 Create",
    why: "按下去才會產生 key。",
    do: ["往下捲", "④ 按 Create"],
    img: "ws-or-create2",
  },
  {
    part: 3,
    title: "立刻複製",
    why: "key 只顯示這一次，關掉就看不到了。",
    do: ["① sk-or-v1- 開頭", "② 按複製鈕", "貼到記事本存好"],
    img: "ws-or-key-once",
    warn: "忘了存：刪掉，再建一把。",
  },
  {
    part: 3,
    title: "要儲值嗎？先不用",
    why: "免費模型每天 50 次，上課夠用。",
    do: ["不儲值：每天 50 次", "累計儲值滿 10 美元：每天 1,000 次", "要儲值：Credits → Add credits"],
    img: "ws-or-credits",
  },

  /* 4 設定精靈（ZotMax 1.0.0：五步） */
  {
    part: 4,
    title: "第 1 步　你主要用它做什麼？",
    why: "選身分，ZotMax 只打開你會用到的功能，畫面比較乾淨。",
    do: ["回到 Zotero 的設定精靈", "① 選「🎓 研究生論文」", "② 按「套用，再接上筆記工具和 AI」"],
    img: "ws-wiz1",
    note: "寫實證報告的人選「🩺 臨床 EBP 報告」也可以，之後在設定裡隨時改。",
    mac: "找不到精靈：快速指令 ⇧⌘P（Windows 是 Ctrl+Shift+P），打「設定精靈」。",
  },
  {
    part: 4,
    title: "第 2 步　筆記放哪裡",
    why: "告訴 ZotMax 筆記本在哪裡。",
    do: ["① 選 Obsidian", "② 選擇資料夾 → 研究筆記", "③ 看到「是 Obsidian vault」", "④ 下一步"],
    img: "ws-wiz2",
    warn: "選「研究筆記」那一層，不是裡面的資料夾。",
  },
  {
    part: 4,
    title: "第 3 步　接上 AI",
    why: "把 key 交給小幫手，它才能請 AI 寫筆記。",
    do: ["① 選 OpenRouter（有免費模型）", "② 貼上 key", "③ 儲存並繼續"],
    img: "ws-wiz3",
  },
  {
    part: 4,
    title: "第 4 步　試一篇",
    why: "先確認筆記放得進 Obsidian。這次不叫 AI，不花錢。",
    do: ["① 同步這一篇", "② 看到「已寫入 Obsidian」", "③ 下一步"],
    img: "ws-wiz4",
  },
  {
    part: 4,
    title: "第 5 步　設定好了",
    why: "確認三件事都對：身分、筆記、AI。",
    do: ["① 目前的設定：研究生論文、Obsidian、OpenRouter", "② 按「完成」"],
    img: "ws-wiz5",
  },
  {
    part: 4,
    title: "工具列：照研究的六個階段排",
    why: "以後要找功能，從這顆按鈕找就對了。",
    do: ["① 文獻清單上方的 ZotMax 按鈕", "② 1 研究問題 … 6 寫作，今天用「5 閱讀與評讀」", "③ 想重跑精靈也在這裡"],
    img: "ws-toolbar",
  },

  /* 5 AI 寫讀書筆記 */
  {
    part: 5,
    title: "按右鍵，請 AI 寫",
    why: "這一項會叫 AI 寫筆記，再同步進 Obsidian。",
    do: ["在文獻上按右鍵", "① ZotMax", "② 同步（沒有 AI 筆記才產生）"],
    img: "ws-menu",
    note: "它在「5 閱讀與評讀」那一區。「只同步到 Obsidian」不會叫 AI。",
  },
  {
    part: 5,
    title: "等 AI 寫完",
    why: "AI 要讀完整篇，一篇大約 1 到 3 分鐘（示範這篇花了 2 分半）。",
    do: ["右下角「AI 產生筆記中…」", "等完成提示"],
    img: "ws-generating",
    note: "等的時候，先打開 PDF 看摘要。",
  },
  {
    part: 5,
    title: "卡住了？改用網頁版",
    why: "全班同時用免費模型，可能被限流或等很久。網頁版一樣做得出筆記。",
    do: ["右鍵 › ZotMax › AI 筆記（複製貼上，免 API key）", "① 複製提示詞", "② 貼到 ChatGPT、Claude 或 Gemini", "③ 把回答整段貼回來"],
    img: "zm-19-manual-ai",
    from: "zm",
    warn: "錯誤訊息有 429（太多請求）、等超過 5 分鐘、或額度用完，就換這個方法。",
  },
  {
    part: 5,
    title: "在 Obsidian 打開",
    why: "一頁看完一篇文獻的重點。",
    do: ["Zotero 資料夾裡的筆記", "① 研究設計　② 一句話", "③ PICO　④ 評讀初稿"],
    img: "ws-note1",
  },
  {
    part: 5,
    title: "往下看",
    why: "AI 的內容和你的想法分開放。",
    do: ["① AI 文獻筆記：點開看全部", "② 我的筆記：你寫的放這裡"],
    img: "ws-note2",
    note: "重新同步不會蓋掉「我的筆記」。",
  },

  /* 6 查核 */
  {
    part: 6,
    title: "AI 給的頁碼不一定對",
    why: "這是今天實際產生的筆記：28 頁的文章，可引用句的頁碼卻都寫「文中未報告」。",
    do: ["① ✅ 代表原文找得到這句話", "頁碼要自己翻 PDF 補上", "寫報告引用時，頁碼一定要對"],
    img: "ws-note3",
  },
  {
    part: 6,
    title: "換你查核",
    why: "AI 寫初稿，判斷是你的。",
    do: ["對一句可引用句，補上頁碼", "對一個數字", "對一個結論", "對不上的，寫進「我的筆記」"],
    img: "ws-note1",
  },

  /* 7 Git 備份 */
  {
    part: 7,
    title: "下載 Git",
    why: "Obsidian 的備份外掛要靠 Git 才能動。只裝 GitHub Desktop 不夠。",
    do: ["打開 git-scm.com/install", "Windows：按 Click here to download，一路按 Next", "安裝時的選項都用預設值"],
    img: "git-01-win",
    mac: "打開「終端機」，貼上 xcode-select --install，按 Enter，照畫面安裝。",
  },
  {
    part: 7,
    title: "下載 GitHub Desktop、登入",
    why: "用滑鼠就能把資料夾放上 GitHub，不用打指令。",
    do: ["打開 desktop.github.com", "下載、安裝", "用 GitHub 帳號登入（沒有就先到 github.com 註冊）"],
    img: "git-03-desktop",
  },
  {
    part: 7,
    title: "把「研究筆記」加進 GitHub Desktop",
    why: "直接用今天建好的資料夾，不用搬家，ZotMax 也不用重設。",
    do: ["GitHub Desktop：File › Add local repository…", "① 按 Choose… 選「文件」裡的「研究筆記」", "② 下面出現紅字，按 create a repository"],
    img: "gd-01-add-local",
  },
  {
    part: 7,
    title: "在電腦上建立儲存庫",
    why: "這一步只在你的電腦上建，還沒有上傳。",
    do: ["① Name、② Local path 已經自動填好，不用改", "③ 按 Create repository"],
    img: "gd-02-create",
    note: "它會自動做第一次存檔（commit），連 .obsidian 設定資料夾也一起。",
  },
  {
    part: 7,
    title: "發布成私人儲存庫",
    why: "儲存庫＝GitHub 上的保險箱。勾 private，只有你看得到。",
    do: [
      "① 按上方 Publish repository",
      "② Name 改成英文，例如 research-notes",
      "③ Keep this code private 要勾著（預設就勾）",
      "④ 按 Publish repository",
    ],
    img: "gd-03-publish",
    warn: "Name 留中文，GitHub 上的名字會變成「-------」，一定要改英文。病人資料一律不放進筆記。",
    note: "發布完，上方按鈕變成 Fetch origin 就好了。",
  },
  {
    part: 7,
    title: "打開第三方外掛",
    why: "Git 備份是社群做的外掛，要先允許。",
    do: ["Obsidian 設定 › 第三方外掛程式", "① 離開受限模式"],
    img: "git-04-restricted",
  },
  {
    part: 7,
    title: "安裝 Git 外掛",
    why: "選下載最多、作者是 Vinzent 的那一個。",
    do: ["社群外掛程式：瀏覽", "① 搜尋 Git", "② 點作者 Vinzent 的「Git」"],
    img: "git-05-browse",
  },
  {
    part: 7,
    title: "安裝，再啟用",
    why: "裝好不等於打開，兩個按鈕都要按。",
    do: ["① 按「安裝」", "再按「啟用」"],
    img: "git-06-install",
  },
  {
    part: 7,
    title: "開關變紫色就是開了",
    why: "右下角出現 main，代表 Obsidian 認得這個儲存庫了。",
    do: ["① 開關是紫色", "② 左邊多了「Git」，設定都在這裡"],
    img: "git-07-enabled",
  },
  {
    part: 7,
    title: "設定：停筆 1 分鐘後自動備份",
    why: "打字到一半不會卡；停下來 1 分鐘，它就自動存上 GitHub。",
    do: ["Git › Automatic", "① Auto commit-and-sync interval：填 1", "② Auto commit-and-sync after stopping file edits：打開"],
    img: "git-08-auto",
  },
  {
    part: 7,
    title: "設定：先拉取，再存",
    why: "家裡和醫院兩台電腦輪流用，才不會互相蓋掉。",
    do: ["Git › Sync", "① Pull on startup：打開", "② Pull on commit-and-sync：保持打開"],
    img: "git-09-sync",
  },
  {
    part: 7,
    title: "設定：不要上傳的東西",
    why: "視窗設定每台電腦不同，PDF 太大，都不要放上去。",
    do: ["命令面板（Ctrl+P）打「Edit .gitignore」", "① 貼上講稿附的幾行", "② Save"],
    img: "git-13-gitignore",
    code: gitignoreText,
    mac: "命令面板是 ⌘P。",
  },
  {
    part: 7,
    title: "先手動備份一次",
    why: "不用等 1 分鐘，馬上確認備份接得通。",
    do: ["命令面板（Ctrl+P）打「commit-and-sync」", "① 選 Git: Commit-and-sync"],
    img: "gd-05b-commit-and-sync",
    mac: "命令面板是 ⌘P。",
  },
  {
    part: 7,
    title: "看到這三行就成功了",
    why: "停筆 1 分鐘後，右上角會跳出備份結果。",
    do: ["① Committed：存好了", "Pull：雲端沒有更新的版本", "Pushed：已經送上 GitHub", "右下角狀態列也會顯示進度"],
    img: "git-11-done",
    warn: "第一次推上去，可能會跳出 GitHub 登入視窗，按 Sign in with your browser 登入一次就好。GitHub Desktop 已經登入過的電腦，通常不會再問。",
  },
  {
    part: 7,
    title: "刪錯了也找得回來",
    why: "每一次備份都留著，像病歷的歷次紀錄。",
    do: ["命令面板打「Git: Open history view」", "① 每一次備份都在這裡", "點開看改了哪些檔案"],
    img: "git-12-history",
  },
  {
    part: 7,
    title: "兩台電腦的規矩",
    why: "兩台同時改同一則筆記，就會打架（出現紅字）。",
    do: ["寫完等 1 分鐘，右下角備份成功再關機", "換電腦時，先等它自動拉取再開始寫", "出現紅字：截圖丟給 AI 問，或課後問我"],
    warn: "手機版的 Git 外掛不穩定，手機先不要用這個方法同步。",
  },

  /* 8 之後怎麼用 */
  {
    part: 8,
    title: "換模型、換 key",
    why: "免費模型不穩時，可以換一個。",
    do: ["Zotero：編輯 › 設定 › ZotMax › AI", "① 服務商　② key", "③ 模型：空白＝免費模型"],
    img: "ws-settings",
    mac: "螢幕最上方：Zotero › 設定（Settings）› ZotMax › AI。",
  },
];

/** 收尾：每天的流程 */
export const dailyFlow = [
  "看到好文獻：存進 Zotero",
  "按右鍵：AI 先寫讀書筆記",
  "到 Obsidian：一句一句對回原文",
  "在「我的筆記」寫你的想法",
  "寫報告時拿出來用",
  "寫完等 1 分鐘，看到備份成功再關機",
];

/** 17 堂課後參考簡報（在舊網站 obsidian-research-notes，每堂一頁） */
export const afterLessons = {
  base: "https://bobyu89.github.io/obsidian-research-notes/lessons/",
  modules: [
    { name: "起步", items: [[0, "你的筆記現在散在哪裡？"], [1, "Obsidian 是什麼"], [2, "安裝與 vault，先亂玩五分鐘"], [3, "Markdown 最小語法"]] },
    { name: "連結", items: [[4, "雙向連結"], [5, "Graph view 與 Canvas"], [6, "反向連結"], [7, "資料夾、標籤、連結怎麼分工"]] },
    { name: "結構", items: [[8, "Properties：幫筆記加欄位"], [9, "範本"], [10, "搜尋與快速切換"], [11, "Bases 表格"], [12, "Bases 看板"]] },
    { name: "輸出與 AI", items: [[13, "主控文檔"], [14, "從筆記組出一段文字"], [15, "讓 AI 讀你的筆記"], [16, "隱私與查核"]] },
  ] as { name: string; items: [number, string][] }[],
};

export const wsCheck = [
  "Obsidian 裡有 Zotero 資料夾",
  "Zotero 有三篇文獻",
  "設定精靈跑完",
  "至少一篇有 AI 讀書筆記",
  "查核過一句、一個數字",
  "右上角跳出 Pushed：第二大腦已經備份到 GitHub",
];

