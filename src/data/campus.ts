// 課程地圖的頁碼與網址從 1 開始。每個教材的「封面」算第一頁。
export type Text = [string, string];
type Material = {
  label: Text;
  path: string;
  en?: string;
  pages?: number;
  pdf?: string;
  ppt?: string;
  kind?: "steps" | "practice";
};
type Mission = {
  title: Text;
  task: Text;
  unit: string;
  page: number;
  // 同一個任務在自學版的位置。最近讀的是自學版時，學習地圖改用這一組。
  self?: { page: number; task: Text };
  auto?: "layout" | "interaction" | "ready" | "graduate" | "markdown" | "workshop" | "advanced" | "agent0" | "agent1" | "myline" | "chk" | "agent3";
};
export type Course = {
  title: Text;
  summary: Text;
  result: Text;
  time: Text;
  kit: Text;
  outline: Text;
  art: "slides" | "search" | "robot" | "notes";
  prep: { title: Text; url?: string }[];
  units: Record<string, Material>;
  missions: Mission[];
  badge: Text;
  // review：按「完成專案」之前，學員自己確認的事。
  project: { title: Text; brief: Text; fields: { label: Text; hint: Text }[]; review?: Text[] };
};
const zotero = { title: ["安裝 Zotero 並匯入一篇公開文獻", "Install Zotero and import a public paper"] as Text, url: "https://www.zotero.org/download/" };
const zotmax = { title: ["下載 ZotMax 外掛（.xpi）", "Download the ZotMax extension (.xpi)"] as Text, url: "https://github.com/bobyu89/ZotMax/releases/latest" };
const obsidian = { title: ["安裝 Obsidian，建立本機筆記庫", "Install Obsidian and create a local vault"] as Text, url: "https://obsidian.md/download" };
export const courses: Record<string, Course> = {
  html: {
    title: ["AI 時代的研究簡報表達力", "Presenting your research with AI"],
    summary: ["從聽眾想知道的問題出發，練習用 HTML 講清楚護理研究。無需程式背景。", "Build an interactive HTML talk around your audience’s questions. No coding experience needed."],
    result: ["完成五頁互動研究簡報，試講三分鐘。", "Rehearse a three-minute talk using your five interactive slides."],
    time: ["100 分鐘 · 6 章 · 38 頁", "100 min · 6 chapters · 38 slides"],
    kit: ["電腦、瀏覽器、常用的 AI 工具和研究題目", "A computer, browser, AI tool and research topic"],
    outline: ["簡報的意義 → 研究表達 → 認識 HTML → AI 實作 → 九種展示 → 試講", "Purpose → Communication → HTML → AI practice → Nine techniques → Rehearsal"],
    art: "slides",
    prep: [
      { title: ["用電腦開啟瀏覽器，確認能下載並開啟 .html 檔", "Open a browser and check that you can download and open an .html file"] },
      { title: ["準備常用的 AI 工具，或使用課內離線範例", "Choose an AI tool or use the offline example"] },
      { title: ["選一個護理研究題目，練習只用虛構資料", "Pick a nursing research topic and practice with fictional data only"] },
    ],
    units: {
      slides: { label: ["研究簡報表達力", "Research slides"], path: "class/slides.html", en: "class/slides-en.html", pages: 38, pdf: "files/course-decks/slides", ppt: "files/course-decks/slides.pptx" },
      studio: { label: ["延伸練習 · 原四頁作品夾", "Optional · Original four-slide studio"], path: "class/slide-studio.html", en: "class/slide-studio-en.html", pages: 29, pdf: "files/course-decks/studio" },
      techniques: { label: ["同一題，四種語言", "One problem, four languages"], path: "class/four-languages.html" },
      seats: { label: ["立體教室", "3D classroom"], path: "class/seats-3d.html" },
    },
    missions: [
      { unit: "slides", page: 9, title: ["說出一句重點", "Make one point"], task: ["選一位聽眾，寫下想讓對方記得的一句話。", "Choose a listener and write one sentence for them to remember."] },
      { unit: "slides", page: 22, auto: "layout", title: ["第一關 · 讓按鈕動起來", "Check 1 · Make the button work"], task: ["切換內容、外觀、互動三層，答對第一關。", "Explore structure, style and behavior. Pass the first quiz."] },
      { unit: "slides", page: 24, title: ["試做四頁草稿", "Make a four-slide draft"], task: ["換一個標題，下載 first.html，打開測試按鈕。", "Change the title, save first.html and test its button."] },
      { unit: "slides", page: 33, auto: "interaction", title: ["第二關 · 分辨追蹤率與成效", "Check 2 · Interpret the result"], task: ["試過九種展示後，回答模擬口試的追問。", "Try the nine demonstrations and answer the examiner’s question."] },
      { unit: "slides", page: 34, auto: "ready", title: ["完成五頁研究簡報", "Build a five-slide research talk"], task: ["第 34–37 頁編輯、加互動、試講並完成五項檢查。", "On slides 34–37, write, add interaction, rehearse and check five items."] },
      { unit: "slides", page: 38, auto: "graduate", title: ["驗收作品", "Review your work"], task: ["確認兩關與五項檢查都已通過，驗收並下載。", "Pass both quizzes and the five checks, then review and download."] },
    ],
    badge: ["互動簡報設計師", "Interactive slide designer"],
    project: {
      title: ["我的五頁研究簡報", "My five-slide research talk"],
      brief: ["用研究題目、動機、方法、結果與臨床意義串起三分鐘報告。加上互動，再請同學試聽一次。", "Connect your topic, motivation, methods, findings and clinical implications. Add an interaction and rehearse with a classmate."],
      fields: [],
    },
  },
  literature: {
    title: ["一篇文獻，三個工具", "One paper, three tools"],
    summary: ["2026 年 12 月 25 日教師交流。用 Zotero 畫線、ZotMax 同步，再從 Obsidian 找回原文。", "Faculty session · 25 December 2026. Highlight in Zotero, sync with ZotMax and return to the source from Obsidian."],
    result: ["做一張可以從自己的關鍵字找回原文頁碼的文獻卡。", "Turn a highlight into a source card you can find by keyword and trace to the original page."],
    time: ["14 頁主講 · 3 頁附錄", "14 slides · 3 appendix pages"],
    kit: ["Zotero、ZotMax、Obsidian、公開 PDF", "Zotero, ZotMax, Obsidian and a public PDF"],
    outline: ["收文獻 → 同步畫線 → 找回原句", "Collect a paper → Sync highlights → Trace the passage"],
    art: "search",
    prep: [
      zotero, zotmax, obsidian,
      { title: ["下載教師交流示範包，在電腦解壓縮", "Download the demo kit and unzip it on a computer"], url: "nursing-lab/tcu/TCU-demo.zip" },
      { title: ["打開示範文章，選一句想在課堂引用的原文", "Open the demo paper. Choose one sentence to discuss in class"], url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11918503/" },
    ],
    units: {
      talk: { label: ["教師交流簡報", "Faculty slides"], path: "nursing-lab/tcu/slides/", pages: 17, pdf: "nursing-lab/tcu/TCU-Tools" },
      tools: { label: ["工具、示範包與參考資料", "Tools, demo kit and references"], path: "nursing-lab/tcu/" },
    },
    missions: [
      { unit: "talk", page: 3, title: ["把文章和 PDF 放在一起", "Pair the paper with its PDF"], task: ["核對作者、年份與題名，在 Zotero 畫一句並記下頁碼。", "Verify the author, year and title. Highlight one sentence in Zotero and record its page."] },
      { unit: "talk", page: 5, title: ["把畫線同步到筆記庫", "Sync your highlight"], task: ["改寫「我的筆記」後再同步一次，確認自己的文字還在。", "Edit My Notes and sync again. Check that your own text remains."] },
      { unit: "talk", page: 7, title: ["從關鍵字回到原文", "Find the source by keyword"], task: ["在 Obsidian 用自己的詞搜尋，點頁碼確認回到同一行。", "Search in Obsidian using your own term. Follow the page link back to the same line."] },
      { unit: "talk", page: 9, title: ["分開原句、AI 建議和自己的解讀", "Separate evidence from interpretation"], task: ["只用公開句子練習，對照原文，標出哪些內容是自己的判斷。", "Work with a public sentence. Check it against the source and label your own interpretation."] },
      { unit: "talk", page: 13, title: ["找回並核對文獻卡", "Verify your source card"], task: ["試搜「瑜伽」或 yoga，接著用自選關鍵字重做一次，完成下方文獻卡。", "Try the yoga search. Repeat with your own keyword in your vault, then fill in the source card below."] },
    ],
    badge: ["文獻查證員", "Source checker"],
    project: { title: ["我的文獻追溯卡", "My traceable source card"], brief: ["挑一句公開原文，留下完整的查證路線。請同事只靠這張卡找到同一句。", "Choose one public sentence. Leave a trail that lets a colleague find the same passage."],
      fields: [
        { label: ["文獻與出處", "Citation and source"], hint: ["作者、年份、題名、DOI 或公開網址", "Author, year, title, DOI or public URL"] },
        { label: ["原文與頁碼", "Passage and page"], hint: ["短引一句，加上 PDF 頁碼或段落位置", "Quote one short sentence and include the PDF page or paragraph"] },
        { label: ["找回原文的關鍵字", "Search term"], hint: ["例如「瑜伽」或 yoga", "For example, yoga"] },
        { label: ["我的解讀與限制", "My interpretation and its limits"], hint: ["這句話能支持什麼？還不能推論什麼？", "What does the passage support? What remains unknown?"] },
      ],
      review: [
        ["我回原文對過，這句話和頁碼都一致", "I checked the paper. The sentence and page number match"],
        ["我用自己的關鍵字，從筆記找回同一句", "I searched my notes with my own keyword and found the same sentence"],
        ["解讀是我自己寫的，也寫了還不能推論什麼", "I wrote the interpretation myself and noted what it cannot support"],
      ],
    },
  },
  assistant: {
    title: ["用 dot 打造你的研究 AI Agent", "Build your research AI agent with dot"],
    summary: ["帶著 dot 闖過六關，從收件匣練到文獻搜尋、研究設計與論文查核。", "Level up dot in six quests, from email triage to literature searches, study design and thesis review."],
    result: ["寫出自己的研究助理指令，核對三句主張，完成一份附來源的文獻週報草稿。", "Design your assistant’s instructions, verify three claims and draft a weekly brief with sources."],
    time: ["60 分鐘 · 6 關", "60 min · 6 levels"],
    kit: ["瀏覽器與研究問題，內附示範資料", "A browser and a research question. Examples included."],
    outline: ["認識 Agent → 比較四款 → 設定 dot → 日常實作 → 研究與寫作 → 驗收", "Agents → Four tools → Setup → Everyday tasks → Research and writing → Review"],
    art: "robot",
    prep: [
      { title: ["用瀏覽器打開課堂版，有 dot 或 ChatGPT 也可跟著試跑", "Open the class in a browser. Optionally try the prompts in dot or ChatGPT."], url: "https://chatgpt.com/" },
      { title: ["想一個研究問題，或使用第 7、18 頁的三篇公開示範筆記", "Bring a research question or use the three public sample notes on slides 7 and 18."] },
      { title: ["若要用自己的文獻，可準備 Zotero、ZotMax 和 Obsidian", "For your own papers, you can use Zotero, ZotMax and Obsidian."] },
      { title: ["下載四頁講義，留下自己的搜尋和查核紀錄", "Download the four-page worksheet to log your search and check the claims."], url: "class/dot-handout.pdf" },
    ],
    units: {
      robot: { label: ["dot 像素研究室", "dot pixel lab"], path: "class/dot-lab.html?class=1", en: "class/dot-lab-en.html?class=1", pages: 28, pdf: "files/course-decks/robot", ppt: "files/course-decks/robot.pptx" },
      independent: { label: ["自學版", "Self-study"], path: "class/dot-lab.html", en: "class/dot-lab-en.html", pages: 90, pdf: "files/course-decks/independent" },
      handout: { label: ["A4 講義", "A4 handout"], path: "class/dot-handout.html", en: "class/dot-handout-en.html", pdf: "class/dot-handout" },
      map: { label: ["三層地圖", "Three-layer map"], path: "class/research-map.html" },
    },
    missions: [
      { unit: "robot", page: 7, title: ["用三篇示範筆記測試", "Test three demo notes"], task: ["請助理回答兩個問題，確認它會說「筆記裡沒有」。", "Ask both questions. Check that it says when an answer is missing."], self: { page: 53, task: ["下載三份示範筆記交給助理，問兩個問題，確認它會說「筆記裡沒有」。", "Give the three demo notes to your assistant and ask two questions. Check that it says when an answer is missing."] } },
      { unit: "robot", page: 16, auto: "agent0", title: ["定義研究範圍", "Set a research scope"], task: ["設定研究者檔案，請助理重述範圍，在課堂版驗收。", "Build a profile, ask the assistant to restate its scope and check it in class."], self: { page: 19, task: ["寫好研究範圍，請助理重述一次，再到第 88 頁打勾。", "Write your research scope and ask the assistant to restate it. Then tick it on page 88."] } },
      { unit: "robot", page: 18, auto: "myline", title: ["把文章變成自己的筆記", "Make the notes your own"], task: ["閱讀範例筆記或同步自己的畫線，在第 18 頁親自寫一句解讀。", "Read a sample note or sync your highlights. Add your own interpretation on slide 18."], self: { page: 51, task: ["在第 51、52 頁畫線、同步，再到第 53 頁寫一句自己的解讀。", "Highlight and sync on pages 51 and 52, then write your own interpretation on page 53."] } },
      { unit: "robot", page: 18, auto: "agent1", title: ["讓助理列出來源", "Ask for a source list"], task: ["附上三篇筆記，確認助理列得出三個檔名。", "Attach three notes. Check that the assistant can name all three files."], self: { page: 53, task: ["附上三篇筆記，確認助理列得出三個檔名，再到第 88 頁打勾。", "Attach three notes and check that the assistant names all three files. Then tick it on page 88."] } },
      { unit: "robot", page: 22, auto: "chk", title: ["逐句查核", "Check three claims"], task: ["抽查三句，每句選擇原文與回答的吻合程度。", "Choose three claims and record how each compares with the source."], self: { page: 88, task: ["從回答挑三句，點回原文對過，再打勾。", "Choose three claims, check each against the source, then tick the box."] } },
      { unit: "robot", page: 27, auto: "agent3", title: ["驗收研究助理", "Review your assistant"], task: ["測試筆記沒有提到的問題，確認它願意說不知道，整理週報。", "Test an unsupported question, check that it acknowledges the gap, then prepare your brief."], self: { page: 88, task: ["問一件筆記裡沒有的事，確認它說不知道，再打勾，整理週報。", "Ask about something not in your notes and check that it says so. Tick the box, then prepare your brief."] } },
    ],
    badge: ["研究助理訓練師", "Research assistant coach"],
    project: { title: ["第一份文獻週報", "My first research brief"], brief: ["先完成課堂中的五項成果檢查，再把三篇筆記能支持的結論整理成週報。自行核對後再分享。", "Review the five class outcomes, then summarize what the three notes support. Verify the brief before sharing."],
      fields: [
        { label: ["研究問題與範圍", "Question and scope"], hint: ["這週要回答的問題、研究對象與限制", "This week’s question, population and limits"] },
        { label: ["三篇文獻", "Three sources"], hint: ["每行一篇，記下作者、年份與 DOI 或 PMID", "One per line, with author, year and DOI or PMID"] },
        { label: ["查核後的發現", "Verified findings"], hint: ["列出三句，逐句註明出處及核對結果", "Three claims, each with its source and verification result"] },
        { label: ["下週要追蹤什麼", "Next week"], hint: ["仍缺的證據、下一步、要和老師討論的事", "Missing evidence, one next action and a question for your instructor"] },
      ],
      review: [
        ["三篇文獻的作者、年份、DOI 或 PMID 都對過", "I checked the author, year and DOI or PMID of all three papers"],
        ["三句發現都回原文核對過，也寫了出處", "I checked all three findings against the papers and cited each one"],
        ["裡面沒有病人資料、個資或金鑰", "It contains no patient data, personal details or keys"],
      ],
    },
  },
  obsidian: {
    title: ["Obsidian 研究筆記課", "Research notes with Obsidian"],
    summary: ["用 Zotero、ZotMax、Obsidian，打造你自己的研究第二大腦。線上課、實體工作坊，加上課後自學。", "Build a research vault with Zotero, ZotMax and Obsidian in an online lesson, workshop and independent practice."],
    result: ["從一則 Markdown 筆記開始，建立能查證來源、連結概念和備份的研究筆記庫。", "Start with one Markdown note. Build a vault with source links, connected ideas and a backup."],
    time: ["線上 90 分鐘 · 實作約 3 小時", "90 min online · 3 hr workshop"],
    kit: ["電腦、Obsidian、Zotero、ZotMax", "Computer, Obsidian, Zotero and ZotMax"],
    outline: ["第二大腦 → Markdown → 工具串接與備份", "Second brain → Markdown → Connect and back up your tools"],
    art: "notes",
    prep: [
      { title: ["線上課直接參加，實體課帶自己的電腦", "Join the online session without setup. Bring a computer to the workshop"] },
      obsidian, zotero, zotmax,
      { title: ["在 OpenRouter 自行註冊，金鑰只存放在自己的工具中", "Create your own OpenRouter account. Keep keys in your own tools"], url: "https://openrouter.ai/" },
    ],
    units: {
      online: { label: ["線上課投影（90 分鐘）", "Online slides (90 min)"], path: "workshop/obsidian/online/slides/", pages: 38, pdf: "files/obsidian-course/online-slides", ppt: "files/obsidian-course/online-slides.pptx" },
      overview: { label: ["完整課綱與延伸閱讀", "Syllabus and further reading"], path: "workshop/obsidian/" },
      practice: { label: ["Markdown 練習頁", "Markdown lab"], path: "workshop/obsidian/online/practice/", kind: "practice" },
      stars: { label: ["個人 AI 助理星系圖", "Personal AI agents"], path: "files/obsidian-course/ai-agents/", pages: 24, pdf: "files/course-decks/stars" },
      lab: { label: ["實體工作坊投影", "Workshop slides"], path: "workshop/obsidian/workshop/slides/", pages: 64, pdf: "files/obsidian-course/workshop-slides", ppt: "files/obsidian-course/workshop-slides.pptx" },
      workshop: { label: ["實體工作坊步驟", "Workshop checklist"], path: "workshop/obsidian/workshop/", kind: "steps" },
      next: { label: ["課後進階", "Independent practice"], path: "workshop/obsidian/next/", kind: "steps" },
    },
    missions: [
      { unit: "online", page: 3, title: ["設計自己的第二大腦", "Plan your second brain"], task: ["用 CODE 與 PARA 整理一個研究問題，建立儲存庫。", "Use CODE and PARA to organize a research question and create a vault."] },
      { unit: "practice", page: 1, auto: "markdown", title: ["完成 Markdown 六個練習", "Complete the six Markdown tasks"], task: ["加上標題、清單、粗體、表格和待辦，在練習頁逐項確認。", "Add headings, a list, bold text, a table and a task. Check the six live indicators."] },
      { unit: "online", page: 35, title: ["串起三個工具", "Connect three tools"], task: ["分清楚書目、同步和個人筆記各放在哪裡，再看星系圖比較助理。", "Trace where references, highlights and notes go. Use the agent map to compare tools."] },
      { unit: "workshop", page: 1, auto: "workshop", title: ["實體工作坊 · 走完 48 步", "Workshop · Complete 48 steps"], task: ["跟著實作頁打勾，從設定工具到查證、備份與日常流程。", "Check off the workshop steps, from setup through verification and backup."] },
      { unit: "next", page: 1, auto: "advanced", title: ["課後自學 · 13 個進階操作", "Independent study · 13 steps"], task: ["練習搜尋、建立概念卡、整理文獻矩陣，核對筆記連結。", "Practice retrieval, concept links and the literature matrix. Check the links in your notes."] },
    ],
    badge: ["研究筆記建築師", "Vault builder"],
    project: { title: ["我的研究筆記庫導覽", "My research vault guide"], brief: ["選一篇公開文獻，建立一則有來源的筆記，連到一張概念卡。用這份導覽測試下週能否再找到它。", "Use a public paper to write one traceable note and link it to a concept card. Test whether this guide can get you back there next week."],
      fields: [
        { label: ["研究主題與資料夾", "Topic and folder"], hint: ["研究問題與筆記在庫內的相對位置", "Research question and relative path in your vault"] },
        { label: ["來源與摘記", "Source and note"], hint: ["作者、年份、頁碼及自己的摘要", "Author, year, page and a summary in your own words"] },
        { label: ["概念連結", "Concept link"], hint: ["例如 [[倫理意識]]，並寫下兩則筆記的關聯", "For example, [[Ethical awareness]]. Explain how the two notes connect"] },
        { label: ["找回與備份", "Retrieval and backup"], hint: ["記下搜尋詞、如何回到 PDF、如何復原筆記", "Search term, path to the PDF and how to restore the note"] },
      ],
    },
  },
};
