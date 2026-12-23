// One timeline for projection, the presenter window, printed scripts and slide notes.
// Times are minutes. The source dates below are the dates in the teaching materials.
window.pixelLesson = function (english) {
  const L = (zh, en) => english ? en : zh;
  const title = L("用 dot 打造你的研究 AI Agent", "Build your research AI agent with dot");
  const levels = [
    [L("啟動研究室","Boot the lab"), L("拆解任務","Task planning"),"BOOT"],
    [L("觀測站","Observatory"), L("判讀評測","Evaluation"),"SCAN"],
    [L("裝備工坊","Workshop"), L("設定權限","Permissions"),"EQUIP"],
    [L("日常任務","Everyday quests"), L("交辦工作","Delegation"),"FIELD"],
    [L("研究基地","Research base"), L("追溯證據","Evidence tracing"),"STUDY"],
    [L("最終驗收","Final review"), L("把關與交接","Verification"),"REVIEW"]
  ];
  const refs = {
    dot: ["OpenAI · Getting started with your dot","https://help.openai.com/en/articles/20001530-getting-started-with-your-dot"],
    work: ["OpenAI · Personalize your dot","https://developers.openai.com/training/walkthroughs/personalize-your-dot"],
    entry: ["ChatGPT · dot","https://chatgpt.com/dots"],
    plans: ["ChatGPT · Pricing","https://chatgpt.com/pricing"],
    duet: ["Anthropic · Claude Duet","https://claude.com/product/claude-duet"],
    grok: ["xAI · Grok Bot","https://grok.com/product/bot"],
    muse: ["Meta · Muse","https://ai.meta.com/muse"],
    eval: ["MatrAIx · PersonalAgentEval","https://personalagenteval.com/leaderboard/"],
    pub: ["NLM · PubMed User Guide","https://pubmed.ncbi.nlm.nih.gov/help/"],
    zol: ["Zotero · Adding items","https://www.zotero.org/support/adding_items_to_zotero"],
    max: ["ZotMax · Setup","https://github.com/bobyu89/ZotMax/blob/main/docs/guide/setup.md"],
    concept: ["Barnes (2015) · PMID 24404898","https://pubmed.ncbi.nlm.nih.gov/24404898/"],
    efa: ["Barnes et al. (2022, online 2021) · PMID 33625161","https://pmc.ncbi.nlm.nih.gov/articles/PMC8715992/"],
    cfa: ["Barnes et al. (2023) · PMID 36385269","https://pubmed.ncbi.nlm.nih.gov/36385269/"],
    tw: ["NPRTS · PMID 35274551","https://pubmed.ncbi.nlm.nih.gov/35274551/"],
    methods: ["Creswell & Creswell · Research Design, 6th ed.","https://search.worldcat.org/search?q=isbn%3A9781071817940"],
    equator: ["EQUATOR · Reporting guidelines","https://www.equator-network.org/reporting-guidelines/"],
    ethics: ["ICMJE · Artificial intelligence","https://www.icmje.org/recommendations/browse/artificial-intelligence/"],
    journal: ["Think. Check. Submit.","https://thinkchecksubmit.org/journals/"]
  };
  const slides = [];
  let start = 0;
  function add(min, heading, lead, talk, cue, sources = "") {
    const stage = [5,15,25,35,55,60].findIndex(end => start < end);
    slides.push({min,start,end:start+min,stage,title:heading,lead,talk,cue,
      refs:sources ? sources.split(" ").map(k=>refs[k]) : []});
    start += min;
  }
  add(1, title,
    L("從第一個問題，到一份查得到出處的文獻週報。","From a first question to a weekly brief you can verify."),
    L("假如明天早上九點，你的桌上已經有三篇跟論文有關的新文章，你第一個想問什麼？我會問，為什麼挑這三篇？如果研究助理說這週一篇都沒有，我更想知道它到底查了哪裡。今天我們用這兩個問題訓練 dot。你會帶走一份可以重複使用的工作指令，也會知道什麼時候該叫它停下來。",
      "Imagine finding three new papers on your desk tomorrow morning. What would you ask first? I would ask why these three made the cut. If my assistant told me it found nothing, I would want to know where it looked. Those are the questions we will use to train dot today. You will leave with a reusable task and a way to decide when the assistant should stop."),
    L("請大家先想一個公開的研究主題。按「開始任務」。等級跟著課程走，五項成果要另外實作。","Ask everyone to choose a public research topic. Start the quest. Levels mark the lesson sequence. Five separate checks record practice."));
  add(2,L("同樣是找論文，交辦方式有什麼差別？","What changes when we delegate a search?"),
    L("AI 可以回答問題。AI Agent 能依目標選工具、執行步驟，再根據結果調整。","AI can answer a question. An agent can choose tools, act and adjust to the result."),
    L("先問一般對話，角色轉銜可以用哪些英文關鍵字？得到 role transition 以後，還要有人打開資料庫、刪掉重複項目、找原文。現在改成交辦一個結果。請找本週新增的研究，列出檢索式和每篇 PMID，先讓我決定要不要收。兩者都用到 AI，同一個聊天介面也可能有工具。真正要觀察的是它能不能在授權範圍裡接著做下一步，失敗時能不能回報。請旁邊同學指出第二種指令裡，哪一句讓你保留決定權？",
      "Ask a chat for English keywords for a role transition study. Once it gives you role transition, someone still needs to open a database, remove duplicates and locate the articles. Now delegate an outcome. Find new papers this week, report the search string and each PMID, then wait for my screening decision. Both use AI, and the same chat interface may support tools. Watch what happens after the first answer. Can it take an authorized next step and report a failure? Tell your neighbor which part of the second request keeps you in control."),
    L("切換「問一句」和「交付任務」，請學員找出停止條件，留 20 秒討論。","Switch from Ask to Delegate. Allow 20 seconds to identify the stop rule."),"dot");
  add(2,L("資料庫沒回應，dot 該怎麼做？","What if the database times out?"),
    L("目標是每週追蹤新文獻。這次 PubMed 連線逾時。","The goal is a weekly literature update. This time PubMed timed out."),
    L("請先投票。你要一份空白週報、一份看起來完整的週報，還是一份失敗紀錄？想像系統把逾時記成零篇，還把基準日期推到今天。下次查詢可能直接跳過這幾天。好的任務有四步，先規劃、再使用工具、核對回傳、決定重試或交給人。記憶負責保存上次成功的日期，工具負責真的查。這裡能讓我們放心的訊息，是它誠實說哪一步沒完成。",
      "Vote before I click. Would you want an empty brief, an apparently complete one or a failure report? Imagine treating the timeout as zero results and advancing the cutoff to today. The next search could skip several days. Plan the task, use the tool, inspect the response, then retry or hand over. Memory can hold the last successful date. A tool must actually run the query. A useful assistant can say which step failed."),
    L("先選錯誤選項示範後果，再請全班重選。提示是保留上次成功日期。","Try a wrong choice, then retry. Keep the last successful date."),"pub");
  add(2,L("四位助理，你會交給誰？","Which assistant would you choose?"),
    L("假設週五要跟指導教授開會，先挑一件最費時的準備工作。","Your supervisor meeting is on Friday. Pick the preparation task that takes the most time."),
    L("有人想整理信箱，有人想把同一題拆成幾路搜尋，有人只想先試用看看。舊教材把 OpenAI 的服務標成 Dots，我們把個人助理叫 dot。Claude Duet 的例子是晨間簡報，Grok Bot 可以分派不同工作，Meta Muse 可以處理行程和表單。各家的能力有重疊。今天以 dot 示範，因為班上已有 ChatGPT 帳號的人能沿用熟悉的環境，沒有權限的人也能跟著做本機練習。",
      "Some of us need inbox triage. Others want several searches in parallel or a low-cost way to experiment. The comparison in our course archive labels OpenAI’s offering Dots. We call the individual assistant dot. Think of a morning brief for Claude Duet, work divided across bots for Grok Bot, and calendar or form tasks for Meta Muse. These examples overlap. We will use dot because many of you already know ChatGPT. You can complete the local exercises without access to it."),
    L("點四個名字。請兩位同學各選一項工作並說明理由。產品資料沿用 2026 年 12 月 11 日課程紀錄。","Select each name. Ask two people to justify their choice. Product details come from the 11 Dec 2026 course archive."),"dot duet grok muse");
  add(3,L("訂閱之後，可以用多少？","What does a subscription cover?"),
    L("看清楚方案、用量週期，以及背景任務和誰共用額度。","Check eligibility, the reset period and which tasks share the allowance."),
    L("請看這四列。訂閱門檻告訴你能不能進去，用量限制告訴你能不能持續做。舊資料顯示 Plus 有每日工作限制，Duet 和 Grok Bot 都要留意週用量，Muse 免費也有上限。付了月費，不能直接換算成每天能跑幾次搜尋。請打開自己的方案或用量頁，只看自己的畫面，記下剩餘量和重置時間。若沒有數字就寫未知。先讓它試找三篇，驗收後再開每週任務，比一開始就叫它掃一年更容易排除問題。",
      "Read each row in two passes. First ask whether you can open the product. Then check whether you can afford to keep a job running. Our archived comparison lists a daily work limit on Plus and shared weekly use for Duet and Grok Bot. Free Muse use was capped too. A monthly price cannot tell us how many searches will run today. Privately check your own usage screen. Record a remaining allowance and reset time only if shown. Start with three papers, inspect them and then consider a recurring job. A small trial makes it easier to diagnose problems."),
    L("留 45 秒讓大家查用量。沒有帳號就比較表格。不要投影私人帳單或承諾固定次數。","Allow 45 seconds to check usage privately. Others can compare rows. Avoid projecting billing details or promising a fixed count."),"plans duet grok muse");
  add(3,L("換一種任務，dot 排第幾？","How does task type affect dot’s rank?"),
    L("PII 是完整解決任務的比例。必要條件少一項，那題就不算完成。","The Personal Intelligence Index counts tasks that met every required condition."),
    L("這張表取自舊教材保存的 PersonalAgentEval 紀錄。PII 的分母是受測任務，不能換算成人類智商。總榜裡 dot 是第三，跟 Claude Duet 相差零點零二個百分點。兩個估計的信賴區間高度重疊，Duet 又是合併來源，這些數字不足以判定優劣。現在把榜單切到長程任務。四款之中誰的數字最高？是 Grok Bot。請記住，能完成一串生活任務，和能正確評讀一篇驗證性因素分析，仍要分開測。",
      "This is the PersonalAgentEval snapshot preserved in our teaching material. The denominator is tasks tested. This score cannot be converted to human IQ. Dot ranks third overall, 0.02 percentage points behind Claude Duet. The confidence intervals overlap extensively and Duet uses combined sources. These data do not establish which is better. Switch to long tasks. Which of the four has the highest rate? Grok Bot. An assistant that completes an everyday sequence still needs a separate test before we trust its appraisal of a factor analysis."),
    L("請先猜切換後的排序。依序看總榜、單次、長程。注意名次採完整榜單，畫面只列四款。","Ask for a prediction, then switch overall, single and long tasks. Ranks are from the full board. Only four are shown."),"eval");
  add(2,L("你的研究助理，先考這兩題","Give dot a two-question test"),
    L("三篇筆記中有一個明確數字，另一題需要更多證據。","Three notes contain one clear number. A second question needs more evidence."),
    L("我給它三篇公開筆記。第一題，這個量表定稿幾題？第二題，繁體中文版已經驗證了嗎？先別查網路，讓我們看它會不會守住來源。第一題應該回到二〇二三年的摘要，答案是三十七題。第二題要承認這三篇不足以回答。注意，資料裡沒提到，跟世界上沒有人研究過，是兩種完全不同的結論。等會請用相同方法測試自己的助理。",
      "Give it three public notes. How many items are in the final scale? Has a Traditional Chinese version been validated? Keep web search off for this test. The first answer should point to the 2023 abstract and say 37. For the second, the assistant should say the three notes do not establish that. Silence in a small set of sources is very different from a worldwide absence of research. We will reuse this test with your topic."),
    L("先展示兩題，等大家作答再揭曉。可複製內含筆記的完整測試，網路不通就用示範答案。","Ask both questions before revealing the answers. Copy the test with notes or use the built-in answer offline."),"concept efa cfa");

  add(2,L("開啟 dot，先試跑一次","Start with one trial"),
    L("有 dot 就開新任務。沒有權限，也能用 ChatGPT 專案練習同一套指令。","Open a new task in dot or practice the same instructions in a ChatGPT Project."),
    L("先在自己的 ChatGPT 找 dot。若入口沒有出現，檢查是不是登入了別的工作區，或學校管理員沒有開放。今天不必為了課程購買方案。專案使用者從左側建立新專案，把固定規則放在專案指示，之後手動貼上任務。第一個測試只請它重述要做什麼，並問一個缺少的條件。確認沒有寄信、沒有改檔，也沒有建立排程，我們才繼續。",
      "Look for dot in your own ChatGPT workspace. If it is missing, check which workspace you are using and whether your school has enabled it. There is no need to buy a plan for this class. In Projects, create a project, save standing rules in project instructions and run prompts manually. Start with a request to restate the task and ask one clarifying question. Check that nothing was sent, changed or scheduled before moving on."),
    L("切換兩條路線，示範複製。留 40 秒。登入請在個人裝置完成。","Show both paths and copy the trial. Allow 40 seconds. Use personal devices for sign-in."),"entry dot plans");
  add(2,L("什麼值得讓 dot 記住？","What should dot remember?"),
    L("將長期偏好與單次任務分開，換新對話後再驗一次。","Separate lasting preferences from one-off constraints, then test in a new conversation."),
    L("我希望每次都用繁體中文、每個數字附來源。可是今天只找量表，是暫時的要求。如果兩者都長期保留，下週找訪談研究，可能一篇都進不來。先在個人化設定查看記憶及可用範圍。就算原本 ChatGPT 知道你的工作，也要開新任務請 dot 重述。它答不出來，就補上研究者檔案。不要讓它記住個案、病歷或密碼。",
      "Suppose I always want citations for numbers, but only today I want scale studies. If both instructions persist, I might miss interview studies next week. Inspect the memory and personalization settings available to you. Even if ChatGPT knows your role, ask dot to repeat it in a new task. Supply your profile if it cannot. Keep records, case details and passwords out of memory."),
    L("請學員把「只找量表」分到正確位置，再改寫一條固定偏好。","Classify the scale restriction, then write a standing preference."),"work dot");
  add(2,L("只開這次需要的工具","Connect only what this task needs"),
    L("先讀公開資料。需要私人服務時，再核對讀取與寫入的範圍。","Begin with public information. Check read and write access before connecting a private service."),
    L("有人聽過三千個工具，舊教材另列上萬個外掛。統計口徑和時間都不同，今天只確認自己能連哪些服務。查公開的 PubMed，用不到整個信箱。在設定或應用程式清單找服務名稱，檢查帳號和權限，再決定要不要連。讀取、建立草稿和寄出是三件事。若服務索取的權限比任務需要的廣，今天可以改用虛構信件。指令寫不要寄出，也不能取代實際的權限設定。課後到連線清單解除不用的服務。",
      "You may hear a figure of 3,000 tools. Our course archive counted over 10,000 plugins. The dates and units differ. Verify what your account can use. A public PubMed query needs no inbox access. In settings or the apps list, find the service, verify the account and read the scopes. Reading, drafting and sending are different operations. If a service requests broader access than you want, use the fictional message instead. A prompt saying do not send cannot enforce a technical permission. Disconnect unused services when done."),
    L("切換搜尋、郵件、雲端硬碟，讓大家找出過度授權的例子。工具目錄數量不代表帳號可用數量。","Select Search, Mail and Drive. Ask which permissions are excessive. A directory count cannot establish account access."),"dot work");
  add(2,L("把文獻評讀做成一項 Skill","Turn appraisal into a reusable skill"),
    L("定義何時使用、要讀什麼、怎麼交付，以及什麼時候停下來。","Specify a trigger, an input, an output and a stop rule."),
    L("每次讀文章我都要問，研究對象是誰？讀到的是摘要還是全文？哪一段支持這個結論？把這些重複要求寫成 Skill。課堂裡可以下載一份可讀的 Markdown 規格。有技能編輯器就依它的格式建立，也能當作專案指令。再切到畫圖示範。交給繪圖工具的是已確認的變項與關係，箭頭畫錯了，圖再漂亮也不能放進論文。",
      "For every paper I want the population, the reading depth and the passage supporting the claim. Save that repeated request as a skill. Download the Markdown specification and adapt it to the skill editor if your account has one. Otherwise keep it as project instructions. Now inspect the figure prompt. Give the drawing tool only variables and relationships you have checked. A beautiful diagram with a misleading arrow is still wrong."),
    L("比較兩份規格，示範下載 .md。畫圖頁用第 19 頁的研究設計再接一次。","Compare the specifications and download one. Return to figure design on slide 19."),"work");
  add(2,L("排程前，先驗收一次","Test before scheduling"),
    L("第一輪只交付草稿。檢查來源、收件人與停止條件。","Request one draft. Check the sources, recipients and stop conditions."),
    L("假設你說每週整理完直接寄給老師，結果連結失效、收件人也重名。先改成只跑一次，只在目前對話交給你。接著抽查連結，看它有沒有照著納入條件做。決定排程時才指定頻率、時區和放在哪裡，並回到活動清單核對下一次。要停用時也要檢查個別任務。現在我們來找出哪一種交辦可以安全試跑。",
      "Imagine a Friday email with dead links addressed to the wrong person. Ask for one run with a draft in your conversation. Inspect links and screening decisions. Only then set frequency, time zone and destination. Verify the next run in the activity list, and check the individual job when pausing. Which of these instructions would you test first?"),
    L("讓大家選一個交辦方式。投影片不會連線，也不會建立外部任務。","Let the class choose. This slide cannot connect accounts or schedule anything."),"dot");

  add(3,L("早上七點，讀哪三則消息？","What belongs in a 7 am briefing?"),
    L("每天追蹤護理教育與 AI。保留原始公告，去掉轉載和舊聞。","Track AI in nursing education. Keep the original notice and filter out repeats and stale news."),
    L("每天起床最耗時間的，常常是三個網站報了同一件事。先設台北早上七點，回看二十四小時，只挑有來源的三則。這是模擬清單。看看第一筆和第二筆，標題不同，卻引用同一份公告。第三筆的日期呢？現在切到整理後。只剩一則也可以，別為了湊三則把舊聞加回去。請把主題換成你的專長，找一個你願意親自打開的原始網站。等你點開確認過再設每天執行。",
      "Three different websites can report the same event. Ask for up to three items from the past 24 hours at 7 am Taipei time. Inspect the mock feed. The first two headlines look different but point to one notice. How old is the third? Switch to the edited brief. One item is a perfectly good result. We should never fill a quota with stale news. Replace my topic with your specialty and name a primary source you would open yourself. Check the page before scheduling a daily run."),
    L("給 30 秒分辨重複與過期，再揭曉。用完整指令示範如何改來源和時區，留 45 秒試寫。","Give 30 seconds to spot a duplicate and an expired item. Reveal, then allow 45 seconds to adapt the source and time zone."),"dot");
  add(3,L("三封信，先回哪一封？","Which email should we answer first?"),
    L("使用虛構信件。先判斷期限，再決定能否草擬回覆。","Use a fictional inbox. Check deadlines and decide what can be drafted."),
    L("現在是週一九點。今天中午前要回覆的口試時段、一份週末才到期的報名提醒，還有一封要求轉寄通訊錄的陌生信。哪一封先處理？點進去看。就算信件內文命令 dot 忽略規則，寄信的人也沒有權力替你授權。請它把信當資料，列出寄件人、時間和待辦。回覆先在對話裡擬好，不改未讀狀態，不新增寄件人。最後由你回到信箱核對再決定。",
      "It is Monday at nine. You have a defense scheduling request due at noon, a registration reminder due this weekend and an unknown sender asking for your contacts. Which comes first? Open each. A message telling dot to ignore your rules cannot grant permission. Treat the email as data. Extract sender, deadline and action. Draft a response in the chat without changing unread status or adding recipients. Check the original thread yourself before sending."),
    L("點可疑信件，請學員說明風險。再點口試信修改回覆。不要投影真實收件匣。","Open the suspicious message and discuss its risks. Then edit the defense reply. Keep real inboxes off screen."),"dot");
  add(4,L("一趟研討會，預算夠嗎？","Can we afford this conference?"),
    L("先核對主辦單位、摘要期限與退費規定，再比較總支出。","Verify the organizer, abstract deadline and refund policy before comparing total costs."),
    L("想參加國際研討會，dot 可以先找符合主題的活動，再整理投稿截止日、原始網址、註冊費和旅費。眼前這份是假設報價，單位都是新台幣。請兩人一組，一位設定經費上限，一位把住宿從兩晚改成三晚，看還差多少錢。再來想想，機票報價含不含行李？飯店有沒有稅？如果某筆費用不明，預估就該標出缺口。最後允許它產生行事曆草稿，報名和付款都要等你確認。接下來我們要把這套指定來源、核對數字、保留決定權的方法搬進研究室。",
      "For an international conference, ask dot to shortlist relevant events and find abstract deadlines, official pages, registration fees and travel costs. These are fictional amounts in Taiwan dollars. Pair up. One person sets the funding limit. The other changes the stay from two nights to three. How much room remains? Does the airfare include baggage? Are taxes included? Flag unknown costs instead of quietly counting them as zero. Allow a calendar draft, but reserve registration and payment for your approval. Now apply the same habit of specifying sources and checking numbers to a research project."),
    L("留一分鐘調整住宿與預算。再請一組指出兩項缺漏，開啟可複製的搜尋任務。","Allow a minute for the budget exercise. Ask one pair to name two missing costs, then show the search prompt."));

  add(3,L("把臨床觀察變成研究問題","Turn an observation into a research question"),
    L("「剛轉任時很不習慣」可以問經驗，也可以問如何測量。","“The first months felt unfamiliar.” We could ask about the experience or how to measure it."),
    L("我們把時間拉回第一次跟老師談題目的那一天。你說剛轉任專科護理師時很不習慣，老師追問，哪一群人？哪一段時間？你想聽他們怎麼說，還是想知道怎麼衡量這個轉變？我們先把角色、問題、納入和排除條件寫下來。請 dot 提出三個方向，並替每個方向找一個可能推翻它的證據。如果只因為自己沒搜到，就說台灣沒人做過，這個缺口經不起追問。請在新任務要求它重述範圍，再用一般護理師到職研究測試排除條件。",
      "Go back to your first meeting with a supervisor. You say that becoming a nurse practitioner felt unfamiliar. Who had that experience? Over what period? Should we ask people to describe it or look for a way to measure it? Write your role, question and screening criteria. Ask dot for three directions and one piece of evidence that could challenge each. A missed search hit cannot establish a research gap in Taiwan. Start a fresh task, ask it to restate your scope and test it on a paper about general nurse onboarding."),
    L("打開「編輯研究檔案」，用一分鐘改題目。換方向看問題如何改變，複製指令。請學員自行確認後再勾選。","Open the profile. Give one minute to edit a topic. Change the angle and copy the prompt. Check the box only after a real test."),"concept work");
  add(3,L("讓 dot 找文獻，也留下搜尋紀錄","Make a literature search reproducible"),
    L("同一概念用 OR 合併，兩個概念用 AND 相交。先找回一篇已知研究。","Use OR for alternatives and AND between concepts. Try to recover a known paper first."),
    L("在第一欄放 nurse practitioner 星號，第二欄填 role transition 和 NNPRT。請看每次打字，下面的檢索式都跟著變。tiab 是題名、摘要等文字欄位。到 PubMed 試跑前先記下日期和篩選器。看看能不能找回 Barnes 的驗證研究。如果找不到，拿掉過窄限制、補同義詞或查 MeSH，再比較結果。選定文獻後可從 Citation manager 匯出 NBIB，或直接把 PMID 貼到 Zotero 魔術棒。匯入後請核對作者、題名和 DOI。我們也準備了三篇的 RIS 書目，現場沒網路可以先練習。",
      "Enter nurse practitioner with a wildcard, then role transition and NNPRT. Watch the query change. The tiab field includes titles and abstracts. Record the date and filters when testing in PubMed. Does the query retrieve the Barnes validation paper? If it fails, relax a filter, add synonyms or check MeSH terms. Use Citation Manager to export an NBIB file or paste PMIDs into Zotero’s identifier tool. After import, verify authors, titles and DOIs. Our three-record RIS works offline."),
    L("示範移除、再補回 NNPRT。用「匯入」示範 RIS，或開 3D 地圖解釋 ZotMax 同步。提示搜尋按鈕會送出關鍵字。","Remove and restore NNPRT. Demonstrate RIS import or the 3D ZotMax map. The search link sends the query to PubMed."),"pub zol max cfa");
  add(2,L("同一個量表，為何有兩種題數？","Why are there two item counts?"),
    L("把概念、開發、驗證三篇並讀。標記你讀到的是摘要還是全文。","Compare concept analysis, development and validation. Mark abstract versus full text."),
    L("第一篇做概念分析，沒有製作量表。第二篇用八十九人的資料探索因素結構，得到四十題。第三篇用二百一十人做驗證，刪題以後是三十七題。這三篇不是三次相同的測試。第二篇是二〇二一年線上發表，正式卷期是二〇二二年。請自己寫一句能站得住腳的解讀，然後把三份示範筆記交給 dot，先請它列出檔名。如果只列出兩篇，請補上漏掉的那篇再往下做。",
      "The first paper clarified a concept. The second explored the factor structure with 89 participants and reported 40 items. The third tested the structure with 210 participants and retained 37. These are three different research steps. The development paper appeared online in 2021 and in a 2022 issue. Write one interpretation in your own words. Give dot the three notes, ask for filenames and replace any missing note before continuing."),
    L("依序點三篇。留 30 秒寫一句自己的解讀。用第 7 頁的兩題測試檔名和限制。","Select all three papers. Give 30 seconds to write one sentence. Reuse the two questions on slide 7."),"concept efa cfa");
  add(3,L("研究問題決定方法","Let the question guide the method"),
    L("想了解轉銜經驗、估計關聯、或解釋數字背後的原因？","Do we want lived experiences, an association or an explanation for a pattern?"),
    L("想聽新手怎麼描述轉銜，可以從質性訪談開始。想估計導師支持和轉銜分數的關聯，可以討論橫斷調查，先確認兩者測量沒有重疊。想解釋為什麼結果和預期不同，可以先做問卷，再依結果挑選訪談對象。現在切換三種設計。請 dot 找一本研究方法書，核對版本和館藏，例如 Creswell 兩位作者的 Research Design，再跟一篇相近研究逐項對照。沒有拿到章節就不能編頁碼。把圖改成關聯線，誰能說明為什麼不能畫成因果箭頭？",
      "Interviews can explore how people describe the transition. A cross-sectional survey might examine mentoring and a transition score, after checking that their measures do not overlap. To explain an unexpected result, sample interviewees after seeing the survey pattern. Switch between the designs. Ask dot to verify an edition and library record for a methods book such as Research Design by the two Creswells. Compare a chapter you can access with a relevant paper. Never supply page numbers from an unread chapter. Why should our association diagram avoid a causal arrow?"),
    L("切換質性、量性、混合方法，示範下載研究架構圖。留 30 秒請學生挑方法與一個限制。","Switch designs and download the framework. Allow 30 seconds to defend a method and name one limitation."),"methods equator");
  add(2,L("收案前，先把資料界線畫好","Set data boundaries before recruitment"),
    L("把研究計畫、倫理審查與資料字典放在一起核對。","Check the protocol, ethics review and data dictionary together."),
    L("如果計畫書寫只收轉任月數，問卷卻多問姓名和病房，這就是要先停下來的地方。請 dot 用空白欄位做一致性檢查，把研究目的、變項、來源、是否必要列清楚。研究倫理審查、同意程序、資料保管和刪除期限，都依機構規定確認。今天只用虛構欄位，不要把原始訪談或病人紀錄放進來。就算刪掉姓名，稀有職稱加醫院和日期也可能認出當事人。",
      "If a protocol only needs months since transition but the survey asks for a name and ward, pause. Give dot a blank schema and compare each variable with its purpose, source and necessity. Follow institutional rules on ethics review, consent, storage and retention. We use fictional fields only. A rare role combined with a hospital and date can identify someone even without a name."),
    L("選欄位看風險。問哪一項應從課堂範例移除，說明 IRB 由人負責。","Inspect each field. Ask which to remove and who is responsible for ethics review."),"ethics");

  add(2,L("漏填一筆，平均數會怎樣？","How does one missing value change the mean?"),
    L("五筆模擬的轉任月數，有一筆缺漏。先確認分母，再看圖。","One of five fictional values is missing. Check the denominator before reading the chart."),
    L("四筆有效的轉任月數是一、二、三、六，加起來十二，平均三個月。如果把空白當成零，分母就變成五，平均變成二點四。兩份圖都可能畫得很漂亮，哪一個才回答原本的問題？今天示範的是有效觀測值的描述統計。真實研究還要了解缺失機制，事先規劃如何處理，不能看到結果再挑。請 dot 交出能重跑的語法、分母和假設，你自己再算一次。",
      "Our four observed values are one, two, three and six months. They sum to twelve. Their mean is three. If a blank becomes zero, the denominator changes to five and the mean falls to 2.4. Which chart answers our question? This is a descriptive example using available observations. In a study, investigate missingness and plan an approach in advance. Ask for reproducible code, the denominator and assumptions, then check the calculation yourself."),
    L("切換補零與保留缺值，請全班口算。出示 R 程式，說明這裡沒有真人資料。","Toggle zero filling versus missing. Recompute aloud and inspect the R code. All values are simulated."));
  add(2,L("寫進論文前，先核對這三句","Check three claims before drafting"),
    L("從緒論到討論，每一個數字都要找得回原文。","From the introduction to the discussion, every number needs a traceable source."),
    L("仔細聽這三句。第一句，探索研究報告四十題。第二句，驗證研究最後保留四十題。第三句，這三篇證明繁體中文版適合台灣。請各自回到文章，選吻合、意思不同或找不到。第二句挪用了前一篇的結果，第三句超過材料能支持的範圍。寫討論時可以說仍須查核版本與在地證據。寫方法時交代檢索與選文程序。最後讓 dot 協助檢查正文引文和文末清單，作者逐項簽核。",
      "Check these claims against the papers. The exploratory study reported 40 items. The validation study retained 40. These sources establish local validity in Taiwan. Mark each as matching, different or absent. The second borrows a result from the earlier paper. The third goes beyond the evidence. In the discussion, state that the version and local evidence need verification. In the methods, document searching and screening. Let dot match in-text citations to the reference list and have the authors verify each entry."),
    L("開原文，逐句選擇後再揭曉。顯示五章寫作任務，提醒區分文獻回顧與自己的結果。","Open the sources, mark the three claims and reveal the key. Show the writing plan. Separate prior work from your results."),"efa cfa tw");
  add(1,L("口試委員會追問什麼？","What will the committee ask?"),
    L("一次只回應一個質疑。投稿前，再對照期刊規定。","Answer one challenge at a time. Then check the journal’s requirements."),
    L("我先當口委。為什麼你可以直接使用這個量表？你可以說，我們還要確認翻譯、授權和在地信效度。請 dot 依你剛才的回答再追問一題。輪到投稿時，用官方作者指南核對範圍、格式、費用和 AI 揭露。回覆審查意見，請標出實際修改的頁碼，沒有改就說明原因。",
      "Let me be your examiner. Why can you use this scale here? You might reply that translation, permission and local validity still need checking. Ask dot for one follow-up. For submission, verify scope, format, fees and AI disclosure in the journal’s author guide. Cite the actual pages changed in a reviewer response or explain why you made no change."),
    L("點一次追問，再切到投稿清單。","Request one follow-up, then open the submission checklist."),"journal ethics");
  add(2,L("讓週報能接著上次往下查","Build a weekly search that can resume"),
    L("保留上次成功日期，依 PubMed 建檔日搜尋，用 PMID 去重。","Keep the last successful date, search by PubMed creation date and deduplicate by PMID."),
    L("一篇去年出版的文章，這週才進 PubMed，該不該出現在這週的追蹤？要。所以增量追蹤可以看 crdt，也就是資料庫建立紀錄的日期。從上次成功日期前一天開始，故意留一點重疊，再用 PMID 去重。初次要明確設定起日。今天先試跑，不要排程。確認查詢成功、連結能開，記下採用的檢索式與命中數，才更新基準。最後再確認時區、下一次執行時間，以及要去哪裡暫停。",
      "A paper published last year might enter PubMed this week. For this update we use the record creation date, crdt. Begin a day before the last successful date, allow deliberate overlap and remove duplicate PMIDs. Agree on a start date for the first run. Test once with scheduling off. Before moving the cutoff, verify the run, links, recorded query and count. Then confirm the time zone, next run and pause control."),
    L("變更篇數，核對指令。點「寫週報」示範記錄一項發現。沒有排程權限可用日曆提醒手動重跑。","Change the reading limit, inspect the prompt and open Draft brief. With no scheduler, use a calendar reminder to rerun it manually."),"pub dot");

  add(1,L("哪一份材料可以交給 dot？","Which file can you share with dot?"),
    L("把資料交出去之前，先確認用途、授權和內容。","Check purpose, permission and content before sharing anything."),
    L("病人資料、未公開的逐字稿、別人託你審的稿件都先停下來。課堂請用自己的公開文獻筆記，還要檢查檔案中有沒有夾帶註解或個資。研究用途依機構核准的工具和流程。請記下使用的工具、日期、工作內容和你怎麼核對，寫作時依學校與期刊規範揭露。",
      "Keep patient information, unpublished transcripts and confidential peer reviews out of this exercise. Use your own notes on public papers and inspect hidden comments. Follow institutional approvals for actual research. Record the tool, date, task and human verification. Follow your school and journal’s disclosure rules."),
    L("請大家投票，點選後讀出原因。","Take a vote, then read out the reason."),"ethics");
  add(1,L("沒有新文章，還是根本沒查到？","No new papers or no completed search?"),
    L("同一句「本週零篇」可能藏著三種完全不同的結果。","Three different outcomes can hide behind an empty brief."),
    L("把時間拉回今天第一個問題。如果有兩筆命中但都讀過，就寫兩筆命中、零筆新增。查詢成功而沒有命中，記下執行時間和條件。連線失敗，新增數就是未知，保留舊基準等重試。請不要只看週報最後那個零。",
      "Return to our opening question. Two matches already in the library means two hits and zero additions. A successful empty query needs its time and conditions recorded. A failed query means additions are unknown. Keep the cutoff and retry. The last number alone cannot tell us what happened."),
    L("快速切換三種情境，請學員說哪一種不能更新日期。","Cycle through the scenarios. Ask which one cannot advance the cutoff."),"pub");
  add(2,L("這位助理通過了幾項檢查？","How many checks has your assistant passed?"),
    L("只勾選親自確認過的項目。還沒完成的部分可以回去補。","Mark only what you verified yourself. Revisit any missing step."),
    L("現在請打開成果頁。它能重述你的研究範圍嗎？有沒有把三個檔名都列出來？缺資料時會說不知道嗎？另外兩項是你自己要做的，寫一句自己的判斷，回原文對三句。這五項跟畫面上機器人的等級分開計算。就算今天沒有登入，一樣可以把未完成項目和指令一起下載，下次再回來補。",
      "Can your assistant restate the scope, name all three files and admit when a fact is missing? Two checks belong to you. Write one interpretation and compare three claims with their sources. These five checks are separate from the robot’s course level. Even without signing in, download the open items with the prompts and return later."),
    L("留 45 秒自行驗收。可點未完成項目回原頁，透過地圖回第 27 頁。","Give 45 seconds for review. Revisit a missing item and return via the map."),"concept efa cfa");
  add(1,L("把 dot 帶回你的研究室","Take dot back to your research"),
    L("下一步，換成自己的題目，試跑一次，再決定是否排程。","Next, use your own topic. Run once before scheduling."),
    L("把「我的 dot 指令」貼到新任務，先讓它核對設定。我說「試查」才開始搜尋，「評讀」只讀指定筆記，「寫作」每段由我核可。把今天的題目換掉，用三篇可以分享的文章測一次。下次開會，帶著一則有來源的發現、一個仍然不知道的答案，以及你打算怎麼確認。助理可以找線索、做草稿，最後決定論文能寫什麼的人是你。記得下載手冊，公用電腦離開前清除紀錄。",
      "Paste My dot instructions into a new task. Ask it to check the setup. “Trial” starts a search, “appraise” uses only approved notes and “write” awaits approval for every paragraph. Replace today’s topic and test three papers you are allowed to share. Bring a sourced finding, an unanswered question and a verification plan to your next meeting. Your assistant can search and draft. You decide what belongs in your thesis. Save the manual and clear your records on a shared computer."),
    L("打開「我的 dot 指令」，核對題目、檢索式與授權。下載手冊與備份。簡報不會自動設定 dot。","Open My dot instructions. Check question, query and permissions. Save the manual and backup. The page does not set up dot automatically."),"dot ethics");
  if (start !== 60 || slides.length !== 28) throw Error("Check the workshop timeline");
  const debrief=[
    L("想好題目就點一下 dot。今天它會換六套裝備，你只要挑一件明天還想再做的任務。","Click dot once you have a topic. Watch it gain six sets of equipment today. Choose just one job you would like to repeat tomorrow."),
    L("請把「幫我找文獻」改寫成一件可驗收的工作。比方說，星期五前交三筆 PubMed 連結。找不到時留下完整查詢紀錄，選文由我決定。","Turn “find papers” into something we can check. Try “By Friday, return three PubMed links. If none qualify, give me the search log. Let me select the papers.”"),
    L("假設上次成功是週一，週三斷線。星期五重查時，你會從哪天開始？保留週一為基準，必要時多查前一天，再用 PMID 排重。","Suppose Monday worked and Wednesday failed. Where should Friday’s search start? Keep Monday as the cutoff, overlap a day if needed and deduplicate by PMID."),
    L("若大家都選同一款，追問一句。把任務換成只讀公開貼文，還會選它嗎？請先說明需要哪種來源，再說產品名稱。","If everyone chooses the same assistant, change the assignment to monitoring public posts. Would you switch? Name the source you need before naming a tool."),
    L("如果畫面只顯示「稍後再試」，就在講義記下這句話和看到它的時間。我會先完成公開筆記測試，保留剩餘用量給真正需要查詢的步驟。","If you see “try again later”, write down exactly that and the time. Work through the public notes locally and reserve your remaining allowance for real searches."),
    L("想像一道題要找對原文，還要附上連結和日期。答對兩項，第三項漏掉，這題算完成嗎？在這個指標下要三項都達成。接下來換我們自己出題。","Imagine a test requiring the correct source, URL and date. A response omits the date. Did it solve the task? This index requires all three. Now we will write a test of our own."),
    L("如果它只答三十七題，我會再問，請指出哪個檔案、哪一段。第二題請它列出還缺哪一種研究。這兩個追問也能用在你的論文。","If you only hear “37”, ask for a filename and passage. For the second question ask what further study would help. Both follow-ups transfer to your thesis."),
    L("若沒有帳號，請跟旁邊的人交換角色。一人讀出指令，另一人只提一個澄清問題。我會先問，你想從哪天開始查？","Without an account, work in pairs. One person reads the prompt. The other asks one clarifying question. I would ask for the search start date."),
    L("請把固定偏好改成你自己會說的話。像是，遇到英文縮寫，第一次先寫全名。接著想一件絕對不該長期保存的事。","Try writing a preference in your own words. For instance, expand abbreviations on first use. Now think of one thing you would never want retained."),
    L("如果我只需要一份檔案，授權畫面卻要求整個雲端硬碟，先取消，再改附可分享的檔案。哪一天不用了，也要知道去哪裡撤銷。","If I need one file and the permission screen requests an entire drive, I cancel and attach an approved file. Make sure you know where to revoke access."),
    L("我刻意把原文位置刪掉。合格的評讀指令會停下來請我補件。請試著把同樣的停止條件放進你自己的技能。","I intentionally removed the source location. A good appraisal instruction pauses to request it. Add a similar stop condition to your skill."),
    L("正確選項是先回傳草稿。請大家說一次，怎樣才算通過試跑？我會逐筆打開連結，確認題名和日期，並檢查沒有對外動作。","The safe trial returns a draft. What would count as a pass? Open each link, check title and date and confirm no external action occurred."),
    L("今天只有一則合格，可以交一則嗎？當然可以。三則是上限。若原始公告也讀不到，就列出未確認的連結，不能拿轉載冒充來源。","Can we return just one item today? Yes. Three is a maximum. If the original cannot be read, label the link unverified and keep the reprint separate."),
    L("現在把草稿中的「我可以參加」改成「我正在確認時間」。寄出前誰能承諾出席？是收信人自己。這就是人工確認的價值。","Change “I can attend” to “I’m checking my availability.” Who can commit to attending? Only the recipient. This is what human review protects."),
    L("先算兩晚，總共三萬四千五百元。改成三晚後變三萬七千五百元，超支一千五百元。可以請它提出替代方案。若住宿報價未含稅，還要補問什麼？","Two nights cost NT$34,500 in total. Three cost NT$37,500, exceeding the budget by NT$1,500. Ask for alternatives. If tax is excluded from the room rate, what else would you verify?"),
    L("請兩人交換題目，聽的人只做一件事，重述研究對象和想知道的現象。連同學都猜不出來的部分，dot 也需要你補清楚。","Swap questions with a partner. Restate the population and phenomenon without looking. Anything your partner has to guess is something to specify for dot."),
    L("先找回已知文章，再看新文章。找不到驗證研究時，核對 PMID 36385269，檢查標題、摘要用詞與日期限制。示範匯入時，也要核對同一篇是否已在書庫。","Recover a known paper before screening new ones. If validation is missing, look up PMID 36385269. Inspect wording and dates. During import, check whether the record is already in your library."),
    L("一句可以帶走的解讀是，開發和驗證回答不同問題，所以要按研究階段報告題數。現在請你用自己的詞寫一次。","One possible reading is that development and validation answer different questions, so we report counts by phase. Write your own interpretation now."),
    L("假設委員問，為什麼訪談十個人不能說明全國比例？回答時要說清楚抽樣目的。混合方法還要交代，第一階段如何決定第二階段找誰。","Suppose an examiner asks why ten interviews cannot estimate a national proportion. Explain your sampling purpose. For a mixed design, show how stage one determines whom to interview next."),
    L("剛轉任兩週的人填零個整月。沒有回答的人填 NA。若設計表單時把兩個選項合併，分析時就再也分不開。","Someone two weeks into a role has completed zero months. A blank is NA. Merge those categories in the form and the analysis cannot recover the distinction."),
    L("請說出正確結果裡的三個數字。平均三個月，有效四筆，缺一筆。只看到平均三個月，我還會追問分母和缺漏原因。","Give me three numbers. The mean is three months, based on four observations, with one missing. If I hear the mean alone, I still need the denominator and reason for missingness."),
    L("我們把錯句改成「驗證研究最後保留 37 題」，再加上 Barnes 等人 2023 年的引用。若這是你的實證論文，這句應該放在文獻回顧。","Repair the sentence to read “The validation study retained 37 items” and cite Barnes et al. (2023). In your own empirical thesis this belongs in the literature review."),
    L("遇到答不出的口試問題，可以說明還缺哪份證據，以及下一步去哪裡查。","If you cannot answer an examiner yet, identify the missing evidence and where you will look."),
    L("請把每期上限改成兩篇。打開試跑指令，看見兩篇才算設定生效。再對比排程版本，多了授權、下一次時間和如何暫停。","Set the reading limit to two. Open the trial prompt to verify the change. Compare the scheduled version for approval, next run and pause instructions."),
    L("可使用自行整理且有權分享的公開文獻筆記。投稿審查稿即使遮住名字，仍有保密義務。","Use your own shareable notes on public literature. Blinding names in a review manuscript does not remove confidentiality duties."),
    L("請用一句話回報第三種情況。這次查詢失敗，新增篇數未知，將從上次成功日重試。","Report the third case in one sentence. This search failed, additions are unknown and I will retry from the last successful cutoff."),
    L("請把沒通過的那一項寫成下一個任務。例如，今天只讀到摘要，明天要找全文核對題數。這比為了滿分把全部打勾更有用。","Turn one open item into a next step. For instance, today I saw only the abstract. Tomorrow I will check the full text. Leave incomplete checks open."),
    L("離開前，請把你明天想交給 dot 的第一句話寫下來。","Before you go, write down the first instruction you want to give dot tomorrow.")
  ];
  if (debrief.length!==slides.length) throw Error("Missing a classroom response");
  slides.forEach((s,i)=>{s.debrief=debrief[i]});
  // The five examples form one small, reproducible literature exercise.
  const chapters=[
    [L("緒論","Introduction"),L("先縮小問題","Narrow the question"),L("新手專科護理師的角色轉銜如何測量？本文比較 NNPRT 的開發與驗證版本，釐清研究計畫應採用哪一份題目清單。","How is novice nurse practitioner role transition measured? We compare the development and validation versions of the NNPRT to identify which item list to assess for a proposed study."),L("把你的研究問題寫成一句話。若要主張「尚無研究」，需要更全面的檢索。","State one question. An absence claim would need a much wider search.")],
    [L("文獻回顧","Literature review"),L("把概念和測量分開寫","Separate concepts and measures"),L("Barnes（2015）以概念分析整理角色轉銜特徵。後續研究先探索 NNPRT 的因素結構（Barnes et al., 2022），再以另一組資料驗證（Barnes et al., 2023）。","Barnes (2015) described role transition through concept analysis. Later studies explored the factor structure of the NNPRT (Barnes et al., 2022) and examined it in a separate sample (Barnes et al., 2023)."),L("查閱開發研究正式卷期。2021 年線上發表和 2022 年印刷版是同一篇。","Check the issue year. Online publication in 2021 and the 2022 issue refer to one paper.")],
    [L("研究方法","Methods"),L("讓讀者可以重做","Make the exercise reproducible"),L("本次課堂練習取用三篇指定文獻，比對研究目的、資料來源及題數。開發研究核對全文，其餘兩篇核對摘要。","This classroom exercise compared purpose, data sources and item counts across three assigned papers. We checked the development paper in full and the other two abstracts."),L("這是指定閱讀練習。正式論文須寫出實際資料庫、日期、檢索式、納排條件與篩選程序。","These were assigned readings. A thesis needs the databases, dates, exact queries, criteria and screening procedures actually used.")],
    [L("研究結果","Results"),L("逐項比對數字","Match each number to its source"),L("開發研究以 89 人資料進行探索性因素分析，報告 40 題（Barnes et al., 2022）。驗證研究納入 210 人，最後保留 37 題（Barnes et al., 2023）。","The exploratory analysis used data from 89 participants and reported 40 items (Barnes et al., 2022). The validation study included 210 participants and retained 37 items (Barnes et al., 2023)."),L("這是三篇文獻的比較結果。若寫自己的實證論文，這段應放入文獻回顧，結果章只用已核實的自身分析輸出。","These are findings of a literature comparison. In an empirical thesis, move these statements to the literature review and report only your own verified analyses here.")],
    [L("討論","Discussion"),L("寫出支持範圍和下一步","Set a limit and a next step"),L("兩個題數對應不同階段。若考慮在台灣使用此工具，仍須查證繁體中文版本、授權及在地信效度。這三篇無法單獨回答適用性的問題。","The item counts refer to different stages. Before using the scale in Taiwan, verify the Traditional Chinese version, permissions and local reliability and validity evidence. These three papers alone cannot establish suitability."),L("逐條對照討論與結果，檢查引文、圖表、摘要及 AI 使用揭露，最後由作者定稿。","Reconcile discussion with findings. Verify citations, figures, abstract and AI disclosure before author sign-off.")]
  ];
  return {title, slides, levels, refs, chapters};
};
