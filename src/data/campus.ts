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
// 開場導覽和首頁共用四堂課的順序與連結。
// 開場沒有任務和徽章，所以不放進 courses。
export const opening = {
  path: "opening/",
  slides: "opening/slides.html", // prebuild 從 opening/Opening.html 複製過去
  slidesEn: "opening/slides-en.html", // prebuild 從 opening/Opening-en.html 複製過去
  title: ["開場", "Opening"] as Text,
  summary: ["先聽開場〈用 AI 做研究，從哪裡開始？〉，再看四堂課的順序。", "Start with the opening talk, then see how the four lessons fit together."] as Text,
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
      { title: ["選一個護理研究題目，可以是自己的，病人資料不能放", "Pick a nursing research topic. Your own is fine, but no patient data"] },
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
      { unit: "slides", page: 24, title: ["做出四頁練習", "Make a four-slide practice deck"], task: ["換一個標題，下載 practice-4pages.html，打開按按看按鈕。", "Change the title, save practice-4pages.html and test its button."] },
      { unit: "slides", page: 33, auto: "interaction", title: ["第二關 · 分辨追蹤完成率與成效", "Check 2 · Interpret the result"], task: ["試過九種展示後，回答模擬口試的追問。", "Try the nine demonstrations and answer the examiner’s question."] },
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
    title: ["一篇文章，三個工具", "One paper, three tools"],
    summary: ["2026 年 12 月 25 日教師交流。用 Zotero 畫線、ZotMax 同步，再從 Obsidian 找回原文。", "Faculty session · 25 December 2026. Highlight in Zotero, sync with ZotMax and return to the source from Obsidian."],
    result: ["做一張可以從自己的關鍵字找回原文頁碼的文獻卡。", "Turn a highlight into a source card you can find by keyword and trace to the original page."],
    time: ["60 分鐘 · 55 頁，含延伸 6 頁", "60 minutes · 55 slides, 6 of them extras"],
    kit: ["Zotero、ZotMax、Obsidian、公開 PDF", "Zotero, ZotMax, Obsidian and a public PDF"],
    outline: ["看做好的筆記 → 裝三個工具 → 畫一句 → 同步 → 寫下問題，再找回來", "See a finished note → Install three tools → Highlight one line → Sync → Write a question and find it again"],
    art: "search",
    prep: [
      { ...zotero, title: ["安裝 Zotero 桌面版", "Install the Zotero desktop app"] },
      zotmax,
      { ...obsidian, title: ["安裝 Obsidian", "Install Obsidian"] },
      { title: ["電腦不能安裝時，下載示範包看做好的筆記", "Can’t install? Download the demo kit to see a finished note"], url: "nursing-lab/tcu/TCU-demo.zip" },
      { title: ["先看一眼今天要用的文章，不用讀完", "Take a quick look at the paper we’ll use. No need to finish it"], url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11918503/" },
    ],
    units: {
      talk: { label: ["文獻筆記實作", "Research notes workshop"], path: "nursing-lab/tcu/slides/", pages: 55, pdf: "nursing-lab/tcu/TCU-Tools", ppt: "nursing-lab/tcu/TCU-Tools.pptx" },
      tools: { label: ["工具、示範包與參考資料", "Tools, demo kit and references"], path: "nursing-lab/tcu/" },
    },
    missions: [
      { unit: "talk", page: 22, title: ["把文章和 PDF 放在一起", "Pair the paper with its PDF"], task: ["核對作者、年份與題名，在 Zotero 畫一句並記下頁碼。", "Verify the author, year and title. Highlight one sentence in Zotero and record its page."] },
      { unit: "talk", page: 37, title: ["把畫線同步到筆記庫", "Sync your highlight"], task: ["在設定精靈按「同步這一篇」，看到「已寫入 Obsidian」。", "Choose Sync This Paper in ZotMax Setup and look for “Written to Obsidian.”"] },
      { unit: "talk", page: 42, title: ["從頁碼回到原文", "Follow the page link"], task: ["在 Obsidian 打開 Hsu 那則筆記，點頁碼，確認回到同一行。", "Open the Hsu note in Obsidian. Follow the page link back to the same line."] },
      { unit: "talk", page: 44, title: ["分開原句和自己的問題", "Separate evidence from interpretation"], task: ["把問題寫在「我的筆記」下面，再同步一次，確認自己的文字還在。", "Write your question under My Notes, sync again and check that your own text remains."] },
      { unit: "talk", page: 48, title: ["找回並核對文獻卡", "Verify your source card"], task: ["試搜「瑜伽」或 yoga，接著用自選關鍵字重做一次，完成下方文獻卡。", "Try the yoga search. Repeat with your own keyword in your vault, then fill in the source card below."] },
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
    summary: ["一步一步設定自己的研究助理。有 dot 用 dot，沒有就用 ChatGPT 專案，再用同一個題目找文獻、讀、核對，設定每週自動查。", "Set up your own research assistant step by step, with dot or a ChatGPT project. Then find, read and check papers on one question and set a weekly search."],
    result: ["寫出自己的研究助理指令，核對三句主張，完成一份附來源的文獻週報草稿。", "Design your assistant’s instructions, verify three claims and draft a weekly brief with sources."],
    time: ["60 分鐘 · 6 關", "60 min · 6 levels"],
    kit: ["瀏覽器和 ChatGPT 帳號，免費的就可以。內附示範資料", "A browser and a ChatGPT account. Free is fine. Examples included."],
    outline: ["認識 Agent → 選一條路 → 六步設定 → 找、讀、核對 → 每週自動查 → 加練", "Agents → Pick a path → Six setup steps → Find, read and check → Weekly search → Extra practice"],
    art: "robot",
    prep: [
      { title: ["先登入 ChatGPT。有 dot 用 dot，沒有就用專案，免費帳號也可以", "Sign in to ChatGPT first. Use dot if you have it, or a project. A free account works."], url: "https://chatgpt.com/" },
      { title: ["想一個研究問題，沒有的話，用課堂的示範題目和第 11 頁的三篇公開筆記", "Bring a research question, or use the sample question and the three public notes on slide 11."] },
      { title: ["若要用自己的文獻，可準備 Zotero、ZotMax 和 Obsidian", "For your own papers, you can use Zotero, ZotMax and Obsidian."] },
      { title: ["下載四頁講義，留下自己的搜尋和查核紀錄", "Download the four-page worksheet to log your search and check the claims."], url: "class/dot-handout.pdf" },
    ],
    units: {
      robot: { label: ["dot 像素研究室", "dot pixel lab"], path: "class/dot-lab.html?class=1", en: "class/dot-lab-en.html?class=1", pages: 28, pdf: "files/course-decks/robot", ppt: "files/course-decks/robot.pptx" },
      handout: { label: ["A4 講義", "A4 handout"], path: "class/dot-handout.html", en: "class/dot-handout-en.html", pdf: "class/dot-handout" },
      map: { label: ["三層地圖", "Three-layer map"], path: "class/research-map.html" },
    },
    missions: [
      { unit: "robot", page: 9, title: ["填好研究檔案", "Fill in your profile"], task: ["照設定 1 到 3 做，把研究檔案放進 dot 或 ChatGPT 專案。", "Follow Setup 1 to 3 and add your profile to dot or a ChatGPT project."] },
      { unit: "robot", page: 12, auto: "agent0", title: ["貼上規則", "Paste your rules"], task: ["貼上規則，請助理「重述範圍」，說對了就打勾。", "Paste the rules and ask the assistant to restate the scope. Tick it when the answer is right."] },
      { unit: "robot", page: 13, auto: "agent1", title: ["讓助理列出三個檔名", "Ask for the three names"], task: ["貼上測試指令，確認助理先列出三個檔名，再回答。", "Paste the test. Check that the assistant names all three files before answering."] },
      { unit: "robot", page: 14, auto: "agent3", title: ["問筆記裡沒有的事", "Ask what the notes lack"], task: ["問一題筆記沒寫的，確認它會說「筆記裡沒有」。", "Ask something the notes do not cover. Check that it says “not in the notes”."] },
      { unit: "robot", page: 18, auto: "myline", title: ["把文章變成自己的筆記", "Make the notes your own"], task: ["閱讀範例筆記或同步自己的畫線，在第 18 頁親自寫一句解讀。", "Read a sample note or sync your highlights. Add your own interpretation on slide 18."] },
      { unit: "robot", page: 19, auto: "chk", title: ["逐句查核", "Check three claims"], task: ["抽查三句，每句選擇原文與回答的吻合程度。", "Choose three claims and record how each compares with the source."] },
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
