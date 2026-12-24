// One timeline for projection, the presenter window, printed scripts and slide notes.
// Times are minutes. The source dates below are the dates in the teaching materials.
window.pixelLesson = function (english) {
  const L = (zh, en) => english ? en : zh;
  const title = L("用 dot 打造你的研究 AI Agent", "Build your research AI agent with dot");
  const levels = [
    [L("啟動研究室","Boot the lab"), L("看懂任務","Know the task"),"BOOT"],
    [L("觀測站","Observatory"), L("選一條路","Pick a path"),"SCAN"],
    [L("裝備工坊","Workshop"), L("逐步設定","Set it up"),"EQUIP"],
    [L("研究基地","Research base"), L("找、讀、核對","Find, read, check"),"STUDY"],
    [L("最終驗收","Final review"), L("每週自動查","Search every week"),"REVIEW"],
    [L("加練場","Training ground"), L("回家再練","Practice at home"),"EXTRA"]
  ];
  const refs = {
    agents: ["OpenAI · A practical guide to building AI agents","https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/"],
    workflow: ["Anthropic · Building effective agents","https://www.anthropic.com/engineering/building-effective-agents"],
    dot: ["OpenAI · Getting started with your dot","https://help.openai.com/en/articles/20001530-getting-started-with-your-dot"],
    work: ["OpenAI · Personalize your dot","https://developers.openai.com/training/walkthroughs/personalize-your-dot"],
    projects: ["OpenAI · Projects in ChatGPT","https://help.openai.com/en/articles/10169521-projects-in-chatgpt"],
    files: ["OpenAI · File uploads in ChatGPT","https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt"],
    schedule: ["OpenAI · Scheduled tasks in ChatGPT","https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt"],
    entry: ["ChatGPT · dot","https://chatgpt.com/dots"],
    plans: ["ChatGPT · Pricing","https://chatgpt.com/pricing"],
    duet: ["Anthropic · Claude Duet","https://claude.com/product/claude-duet"],
    grok: ["xAI · Grok Bot","https://grok.com/product/bot"],
    muse: ["Meta · Muse","https://ai.meta.com/muse"],
    eval: ["MatrAIx · PersonalAgentEval","https://personalagenteval.com/leaderboard/"],
    pub: ["NLM · PubMed User Guide","https://pubmed.ncbi.nlm.nih.gov/help/"],
    zol: ["Zotero · Adding items","https://www.zotero.org/support/adding_items_to_zotero"],
    max: ["ZotMax · Setup","https://github.com/bobyu89/ZotMax/blob/main/docs/guide/setup.md"],
    concept: ["Li et al. (2026) · PMID 42433428","https://pubmed.ncbi.nlm.nih.gov/42433428/"],
    origin: ["El-Sayed et al. (2025) · PMID 40414799","https://pubmed.ncbi.nlm.nih.gov/40414799/"],
    zh: ["Zhang et al. (2026) · PMID 42661199","https://pmc.ncbi.nlm.nih.gov/articles/PMC13520357/"],
    tw: ["GenAILS · Chu et al. (2026) · PMID 42407060","https://pmc.ncbi.nlm.nih.gov/articles/PMC13386122/"],
    student: ["Migdadi et al. (2024) · PMID 39711746","https://doi.org/10.1177/20552076241301958"],
    methods: ["Creswell & Creswell · Research Design, 6th ed.","https://search.worldcat.org/search?q=isbn%3A9781071817940"],
    equator: ["EQUATOR · Reporting guidelines","https://www.equator-network.org/reporting-guidelines/"],
    ethics: ["ICMJE · Artificial intelligence","https://www.icmje.org/recommendations/browse/artificial-intelligence/"],
    journal: ["Think. Check. Submit.","https://thinkchecksubmit.org/journals/"]
  };
  const slides = [];
  let start = 0;
  function add(min, heading, lead, talk, cue, debrief, sources = "") {
    const stage = [5,12,33,45,56,60].findIndex(end => start < end);
    slides.push({min,start,end:start+min,stage,title:heading,lead,talk,cue,debrief,
      refs:sources ? sources.split(" ").map(k=>refs[k]) : []});
    start += min;
  }
  add(1,L("什麼是 AI Agent？","What is an AI agent?"),
    L("今天做好一位研究助理，這個週五跟老師討論就用得上。","Build a research assistant today and use it at Friday’s supervisor meeting."),
    L("先請大家用電腦或手機打開畫面上的網址，掃 QR code 也可以，等一下邊聽邊做。你平常用 AI，多半是你問一句，它答一句，後面的事還是自己做。AI Agent 會把一件事接過去，一步一步做完。今天整堂課只準備一件事，就是週五下午跟老師的討論。我會帶你設定一位自己的研究助理，用同一個題目找文獻、讀筆記、核對，最後讓它每週幫你查。沒有付費帳號，今天也能跟著做。",
      "Please open the address on the screen on your laptop or phone, or scan the QR code, so you can work along. When you use AI now, you ask one thing, it answers, and the rest is still yours. An AI agent takes a job over and works through it step by step. The whole hour prepares one thing, Friday afternoon’s talk with your supervisor. We set up your own research assistant, use one topic to find, read and check papers, and finish with a search that runs every week. You can do all of it today without a paid account."),
    L("等大家開好網址再按「開始任務」。機器人的等級跟著課程走，五項成果要自己做過才打勾。","Wait until everyone has the page open, then start. Levels follow the class. The five results need real practice."),
    L("網址打不開的人，先跟旁邊的同學一起看。接著看週五會被問什麼。","If the page does not open, share with a neighbor for now. Next, see what you will be asked on Friday."));
  add(2,L("週五下午，老師會問這兩題","Your supervisor will ask two things on Friday"),
    L("這幾篇是怎麼挑的？沒找到的，你查過哪裡？今天每一步都在準備這兩個答案。","How did you choose these papers? When you found nothing, where had you looked? Every step today prepares those answers."),
    L("先想像一下。你是臨床護理師，也在念研究所。病房開始有人用 AI，你的論文想做護理師使用 AI 的倫理意識，也就是用 AI 的時候，會不會注意到隱私、同意、責任這些問題。週五下午老師一定會問，這幾篇是怎麼挑的？沒找到的，你查過哪裡？今天分四段走。先看有 dot 和沒有 dot 各怎麼做，再一步一步設定，接著用同一個題目找、讀、核對，最後設定每週自動查，做一次驗收。最後四分鐘是加練，回家再做也可以。中途卡住，按「我跟不上」，會有提示。你打的字只存在自己這台裝置的瀏覽器裡。",
      "Picture this. You are a nurse, and you are also in graduate school. Colleagues on your ward have started using AI. Your thesis is about nurses’ ethical awareness when they use it, meaning whether they notice privacy, consent and responsibility. On Friday your supervisor will ask how you chose these papers, and where you looked when you found nothing. We go in four parts. First, compare working with dot and without it. Then set it up one step at a time. Then find, read and check papers on one topic. Last, set the weekly search and review everything. The final four minutes are extra practice you can also do at home. If you get stuck, press the help button for a hint. What you type stays in the browser on your own device."),
    L("照著四站唸一次，指出「我跟不上」按鈕。請大家先想一個可以公開的研究主題。","Read out the four stops and point to the help button. Ask everyone to think of a topic they can share."),
    L("記住這兩題，每做完一段，我們就回頭看答不答得出來。","Keep these two questions in mind. After each part we check whether we can answer them."));
  add(2,L("已經能跟 AI 聊天，為什麼還需要 Agent？","If AI can chat, why do we need an agent?"),
    L("聊天機器人回答完，後面的步驟還是你做。AI Agent 會自己選工具、看結果，把步驟接著做完。","A chatbot answers and stops. An agent picks tools, checks results and keeps going."),
    L("拿找論文來比。你問聊天機器人，倫理意識的英文關鍵字是什麼？它回你 ethical awareness。答案沒錯，可是開資料庫、刪重複、找原文，全部還是你做，下週再從頭來一次。換成 AI Agent，你交代一整件事。請每週找新增的研究，附上每篇的 PMID，也就是 PubMed 給每篇文章的編號，先讓我決定要不要收。它會自己選工具，看結果決定下一步，做到選文就停下來等你，失敗也會回報。只問一句，聊天就夠了。步驟多、每週要重做，才值得交給 Agent。今天我們叫它助理。跟旁邊的同學找找看，哪一句把決定權留在你手上？",
      "Compare them on finding papers. Ask a chatbot for a search keyword and you get ethical awareness. The answer is right, but you still open the database, remove duplicates and find each article, and next week you start over. With an AI agent you hand over the whole job. Find new studies every week, give each PMID, the number PubMed gives a paper, and let me decide what to include. It picks its tools, checks each result, decides the next step, stops at the screening decision and tells you when something fails. For one quick question, chat is enough. A job with many steps that comes back every week is worth handing over. Today we call it our assistant. With your neighbor, find the phrase that keeps the decision with you."),
    L("切換「聊天機器人」和「AI Agent」，請學員找出停止條件，留 20 秒討論。","Switch from Chatbot to AI agent. Allow 20 seconds to identify the stop rule."),
    L("答案是「等我選文」。有這一句，助理做到篩選就會停下來。接著看手上的帳號能走哪一條路。","It is “Wait for my decision”. With that line, the assistant stops at screening. Next, see which path your own account can take."),"agents workflow dot");

  add(3,L("有 dot 和沒有 dot，各怎麼做？","With dot, or without dot?"),
    L("今天不用付費也能練習。有 dot 就用 dot，沒有就用 ChatGPT 的專案，先按按鈕選一條。","You can practice today without paying. Use dot if you have it, or a ChatGPT project if not. Pick one now."),
    L("dot 是 ChatGPT 裡的個人助理。Plus 和 Pro 有，要滿十八歲，人也要在支援的地區，Plus 是分批開放，付了費也可能還沒輪到。學校的 Edu 帳號，要看管理員有沒有開。沒有 dot 的人用專案，免費帳號登入就有。專案是一個資料夾，固定的規則和檔案放在裡面，每次開對話都用得到。兩邊差在哪裡？dot 會自己在背景接著做，也能主動回報。專案要你開對話，它才動。檔案、規則、每週查詢，兩邊都做得到，只是點的地方不同。現在請看自己的帳號，按「我有 dot」或「我用 ChatGPT 專案」，後面的設定頁會記住你的選擇。",
      "dot is a personal assistant inside ChatGPT. Plus and Pro include it for users 18 and over in supported regions. Plus is opening in stages, so a paid account may still be waiting. On a school Edu account it depends on your administrator. Without dot, use a project. A free account has them as soon as you sign in. A project is a folder. Your standing rules and files stay inside and every chat there can use them. What is the difference? dot keeps working in the background and can report to you first. A project moves only when you open a chat. Files, rules and the weekly search work in both, with different buttons. Check your own account now and select I have dot or I use a ChatGPT project. The setup slides remember your choice."),
    L("逐列比較，再請大家選一條路。留 40 秒登入。帳號只在自己的裝置上打開，不要投影。","Compare row by row, then ask everyone to choose a path. Allow 40 seconds to sign in. Keep accounts off the projector."),
    L("不確定自己有沒有 dot，先選專案，之後隨時可以改。接著花兩分鐘看它做事做得好不好。","If you are not sure you have dot, choose the project. You can change it any time. Next, two minutes on how well these assistants work."),"dot projects plans");
  add(2,L("這些助理，事情做得完嗎？","Do these assistants finish the job?"),
    L("這張圖拿五款 AI 助理來比，看它們「完整做完的比例」，少做一項就不算。","Five AI assistants, compared by the share of tasks they finish in full. Miss one part and it does not count."),
    L("這是 PersonalAgentEval 十二月十三日的榜單。數字是完整做完的任務占多少，網站叫它 PII，這裡不是指個人資料。先看總榜，dot 百分之五十五點九，換句話說，十件裡大約有四件沒有完整做完。旁邊的線越長，表示這個數字越不確定。dot 和 Duet 的線幾乎疊在一起，看不出誰比較好。現在猜猜看，換成要連續好幾次對話的長程任務，誰會往前？按下去，Grok Bot 排到 dot 前面。換一種任務，名次就變了。這個榜單分七類任務，像旅行、購物、健康和工作，沒有護理文獻這一類，所以等一下我們自己出題考它。",
      "This is the PersonalAgentEval board of 13 December. The number is the share of tasks finished in full. The site calls it PII, and here that does not mean personal data. On the overall board dot has 55.9 percent, so about four jobs in ten are not finished completely. The longer the line, the less certain the number. The lines for dot and Duet almost overlap, so we cannot say which is better. Now guess who moves up on long tasks that run over several conversations. Click, and Grok Bot goes ahead of dot. Change the task and the order changes. The board has seven kinds of task, such as travel, shopping, health and work. Nursing papers are not one of them, so we will write our own test."),
    L("先請大家猜，再切到長程任務。想看方案和用量，按第四個分頁。","Ask for a guess before switching to long tasks. The fourth tab lists plans and usage."),
    L("所以不用追排名。會不會做你的事，用你的題目考一次就知道。先把題目講清楚。","So do not chase rankings. Test it on your own topic and you will know. First, make the topic clear."),"eval dot duet grok muse");
  add(2,L("把臨床觀察變成研究問題","Turn an observation into a research question"),
    L("「同事把病人資料貼進 AI，我覺得怪怪的」，可以問成三種研究問題。","“A colleague pasted patient details into AI and it felt wrong” can become three questions."),
    L("助理要做得好，題目要先講清楚。你跟老師說，看到同事把病人資料貼進 AI，心裡覺得怪怪的。老師會追問，哪一群護理師？你想聽他們怎麼說，還是想把這種警覺量出來？同一個觀察，可以問經驗，可以問怎麼測量，也可以問還缺什麼研究。第三種要特別小心，只因為自己沒搜到，就說台灣沒人做過，老師一問就站不住。今天我們選第二種，有哪些量表可以測量護理師使用 AI 的倫理意識？後面找文獻、讀文獻、每週查詢，都用這一題。你也可以用自己的題目，等一下寫進研究檔案。",
      "An assistant works well only when the question is clear. You tell your supervisor that a colleague pasted patient details into AI and it felt wrong. Your supervisor asks which nurses, and whether you want to hear them describe it or measure that awareness. One observation can lead to a question about experience, about measurement, or about what is still missing. Be careful with the third. If you say nobody in Taiwan has done this because your own search found nothing, one question will sink it. Today we take the second. Which scales measure nurses’ ethical awareness when they use AI? We use it for searching, reading and the weekly check. You can use your own question and write it in your research profile in a moment."),
    L("換三個方向看問題怎麼變，請一位學員把自己的題目說給旁邊的人聽。","Switch between the three angles. Ask one person to tell a neighbor their own question."),
    L("同學聽完，要說得出你要研究誰、想知道什麼。他猜不出來的地方，助理也猜不出來。題目有了，開始設定。","Your neighbor should be able to say who you study and what you want to know. Whatever they cannot guess, the assistant cannot guess either. The question is set, so let us start the setup."),"concept");

  add(1,L("設定前，哪一份材料可以給它？","Before setup, which file may it have?"),
    L("等一下要放檔案進去。先投票，這三份裡只有一份可以給。","We are about to add files. Vote first. Only one of these three is fine to share."),
    L("動手之前先停一分鐘。這三份材料，哪一份可以交給助理？病人資料不行，別人託你審的稿件也不行。自己整理的公開文獻筆記可以。今天只用三篇公開文章的筆記，不需要連信箱，也不需要連雲端硬碟，它要求的權限用不到，就不要給。真的做研究，用機構核准的工具和流程，把工具、日期、做了什麼、怎麼核對都記下來。",
      "Stop for one minute before we begin. Which of these three may the assistant have? Not patient data, and not a manuscript you were asked to review. Your own notes on public papers are fine. Today we use notes on three public papers only. You do not need to connect your inbox or cloud drive, so do not grant access the task does not need. For real research, use the tools and process your institution has approved and record the tool, the date, what it did and how you checked it."),
    L("請大家舉手投票，點選後讀出原因。","Take a vote by hand, then read out the reason."),
    L("答案是 B，前提是你有權分享。審查稿就算遮住名字，還是有保密義務。可以給的東西確定了，打開 dot 或 ChatGPT。","The answer is B, as long as you may share it. A manuscript under review stays confidential even with the names covered. Now open dot or ChatGPT."),"ethics");
  add(3,L("設定 1　打開 dot，或建一個專案","Setup 1  Open dot or a project"),
    L("設定一共六步，一頁只做一件事。先選好你走哪一條路。","There are six steps, one action per slide. Choose your path first."),
    L("從這一頁開始動手。每一頁都看四件事，點哪裡、貼什麼、會看到什麼、沒看到怎麼辦。有 dot 的人，用電腦瀏覽器打開 chatgpt.com/dots，照畫面的提示走完，名字可以自己取。手機要用 ChatGPT App，手機瀏覽器打不開。看不到的話，先確認登入的是同一個 Plus 帳號，而且切在個人工作區，還是沒有，就是還沒開放給你，直接改走專案，不要在這裡卡住。走專案的人，打開 chatgpt.com，滑鼠移到左側欄的「專案」，旁邊會出現加號，按下去，輸入名稱，選「建立專案」，中間那格來源資料夾不用填。做好的人舉手，等旁邊的人也好了再往下。",
      "Hands on from here. Every setup slide answers four things: where to click, what to paste, what you should see and what to do if you do not. With dot, open chatgpt.com/dots in a desktop browser and follow the prompts. You can name it yourself. On a phone, use the ChatGPT app, because dot does not open in a phone browser. If it is not there, check that you are in the same Plus account and in your personal workspace. If it is still missing, it has not reached your account yet, so take the project path and do not stay stuck here. For the project path, open chatgpt.com, hover over Projects in the sidebar, select the plus sign, type a name and select Create project. Leave the source folder in the middle empty. Raise your hand when you are done and wait for your neighbor."),
    L("兩條路各示範一次，留兩分鐘動手。登入只在自己的裝置做。","Demonstrate both paths once and allow two minutes. Sign in on personal devices only."),
    L("還沒登入的人也不用急，後面每一頁都有示範內容，先看懂步驟，回家再做。","If you are not signed in yet, do not worry. Each slide shows what to expect. Follow the steps now and do them at home."),"dot projects entry");
  add(3,L("設定 2　填好你的研究檔案","Setup 2  Fill in your research profile"),
    L("助理要知道你是誰、要回答什麼、收誰不收誰。直接改下面的格子。","The assistant needs your role, your question and who counts. Edit the boxes below."),
    L("第二步在這個網頁上做，不用切過去。畫面上的六格是示範，護理師使用 AI 的倫理意識。有自己題目的人直接改。最重要的是最後兩格，要收誰，不收誰。我寫的是要收在臨床工作的護理師，不收只研究護理系學生的文章，等一下會用一篇真的文章考它守不守得住。填好按「下載研究檔案」，會得到一個 .md 檔。它是純文字檔，用記事本就能打開。這裡填的字只存在你這台裝置的瀏覽器，不要寫病人資料，也不要寫還沒公開的研究內容。",
      "Do step two on this page. The six boxes show an example on nurses’ ethical awareness when using AI. Change them if you have your own topic. The last two matter most, who to include and who to leave out. I include nurses in clinical work and leave out papers that studied only nursing students. Soon we test that rule with a real paper. When you are done, select Download profile. You get an .md file, which is plain text and opens in Notepad. What you type stays in the browser on this device. Keep patient data and unpublished research out."),
    L("請大家至少改一格，再按下載。留一分半鐘。","Ask everyone to change at least one box, then download. Allow 90 seconds."),
    L("跟旁邊的同學交換看最後兩格，看不懂的地方就再寫清楚一點。下一步把這個檔案放進去。","Swap screens and read each other’s last two boxes. Rewrite anything unclear. Next, put this file in."),"");
  add(2,L("設定 3　把研究檔案放進去","Setup 3  Add the research profile"),
    L("剛才下載的那個 .md 檔，現在交給它。","Hand over the .md file you just downloaded."),
    L("第三步，把剛才下載的研究檔案放進去。有 dot 的人，在對話裡按加號，選那個檔案，再貼上這句話送出。走專案的人，打開專案的「來源」，選「新增來源」，把檔案傳上去。免費帳號一天只能傳三個檔，今天只會用到兩個，所以夠用。放好以後，請它用兩句話說出你要回答什麼問題。說得出來，就代表它讀到了。傳不上去也沒關係，按「複製研究檔案」，把文字直接貼進對話，效果一樣。",
      "Step three. Add the profile you just downloaded. With dot, select the plus sign in the conversation, choose the file, paste this sentence and send. In a project, open Sources, select Add sources and upload the file. A free account can upload three files a day. We need two today, so that is enough. Then ask it to say in two sentences which question you want to answer. If it can, it has read the file. If the upload fails, select Copy profile and paste the text into the chat. That works too."),
    L("示範附檔和送出。巡一圈，幫傳不上去的人改用貼文字。","Demonstrate attaching and sending. Walk around and help people paste text when uploads fail."),
    L("它說出來的問題跟你寫的不一樣，就回上一頁把格子改清楚，再放一次。","If it states a different question, go back one slide, make the box clearer and add it again."),"dot projects files");
  add(2,L("設定 4　放進三篇筆記","Setup 4  Add three notes"),
    L("我準備了三篇公開文章的筆記，合併成一個檔，一次放進去。","I prepared notes on three public papers and merged them into one file. Add them in one go."),
    L("第四步，放要讀的東西。我準備了三篇公開文章的筆記，Li、El-Sayed 和 Zhang，都跟我們這一題有關。按「下載三篇筆記」，會得到一個檔，三篇都在裡面，這樣免費帳號也只用掉一次上傳。放的方法跟上一步一樣，dot 按加號，專案放進「來源」。然後貼上這句話，請它先列出三篇筆記的檔名。為什麼要先列？因為它漏讀一篇的時候，通常不會主動告訴你。三個檔名都對得上，才往下走。實際試過，檔案明明在「來源」裡，專案還是可能說找不到。遇到了，就在對話按加號，把同一個檔再附一次。以後換成自己的文章，就用上一堂學的 Zotero、ZotMax 和 Obsidian，把自己的筆記放進來。",
      "Step four. Add something to read. I prepared notes on three public papers, by Li, El-Sayed and Zhang, all on our question. Select Download three notes and you get one file with all three inside, so a free account uses only one upload. Add it the same way. With dot, use the plus sign. In a project, put it in Sources. Then paste this sentence and ask for the three note names first. Why first? When it misses one, it usually does not tell you. Go on only when all three match. In a real trial, a project said it could not find a file that was already in Sources. If that happens, select the plus sign in the chat and attach the same file. Later, use Zotero, ZotMax and Obsidian from the previous class to add your own notes."),
    L("唸出三個檔名，請大家跟自己的畫面對一次。沒上過第二堂也能用這個檔。","Read out the three names while everyone checks their screen. The file works even without the previous class."),
    L("少一篇就再放一次，或把那篇的文字直接貼給它。材料到齊，接著給它規則。","If one is missing, add the file again or paste that note. The materials are in, so now give it rules."),"dot projects files concept origin zh");
  add(3,L("設定 5　貼上你的規則","Setup 5  Paste your rules"),
    L("每次都要遵守的，貼一次就好。只有這次才要的，寫在當次的任務裡。","Paste what it should always follow once. Put anything for this time only in that task."),
    L("第五步，貼規則。我寫好一份，每個數字要說出自哪裡、筆記找不到就說「筆記裡沒有」、選文和寄信都先問我。你可以在格子裡加一條自己每次都要的。有一種不要加，像「這次只找量表研究」，那是這一次的條件，寫進長期規則，下週你想找訪談研究，它可能一篇都不給你。按「複製規則」。有 dot 的人，貼到對話送出，請它長期記住。走專案的人，在專案右上角按三個點，選「專案設定」，點開「指示」，貼進去，按「儲存」。最後考它一次。用 dot 的人接著在原本的對話打四個字，重述範圍。走專案的人，在專案裡開一個新對話再打。它說得出要收誰、不收誰，才算裝好。",
      "Step five. Paste the rules. I wrote a set for you. Say where every number comes from, say “not in the notes” when the notes do not cover it, and ask me before choosing papers or sending anything. Add one rule you always want in the box. Do not add something like only scales this time. That belongs to one task. As a standing rule it could hide every interview study next week. Select Copy rules. With dot, paste them into the conversation, send, and ask it to keep them. In a project, select the three dots at the top right, choose Project settings, open Instructions, paste and select Save. Then test it. With dot, type Restate scope in the same conversation. In a project, start a new chat there and type it. When it can say who to include and who to leave out, the setup worked."),
    L("兩條路都示範貼的位置。請大家送出「重述範圍」，親自看到回答再打勾。","Show where to paste on both paths. Everyone sends “Restate scope” and ticks the box only after reading the reply."),
    L("它如果答錯對象，先看研究檔案最後兩格，再重貼一次規則。說得對，就可以考它了。","If it names the wrong group, check the last two boxes of the profile and paste the rules again. If it is right, it is time for a test."),"dot projects work");
  add(3,L("設定 6　先試跑一次","Setup 6  Run one test"),
    L("貼上測試指令，看它會不會先列三個檔名，再回答兩題。","Paste the test. See whether it lists the three names first, then answers two questions."),
    L("第六步，試跑。按「複製測試指令」，打開 dot 或專案的新對話，貼上，送出。這段指令很長，因為三篇筆記的全文已經放在裡面，所以貼上就好，不用再上傳。它要先列出三個檔名，再回答兩題。第一題，護理師 AI 倫理意識量表的中文版，最後剩幾題？第二題，台灣的繁體中文版驗證過了嗎？規定是只能用這三篇筆記，不能上網。第一題考它找不找得到，第二題考它肯不肯說筆記裡沒有。大家先跑，先不要說答案。",
      "Step six. Run a test. Select Copy test, open dot or a new chat in your project, paste and send. The prompt is long because the full text of all three notes is already inside, so you do not upload anything. It should list the three file names first and then answer two questions. One, how many items are left in the Chinese version of the Nurses’ AI Ethical Awareness Scale? Two, has a Traditional Chinese version been validated in Taiwan? It may use only these three notes and no web search. The first question tests whether it can find things. The second tests whether it will say it is not in the notes. Run it now and keep the answer to yourself."),
    L("留兩分鐘跑測試。沒登入的人看下一頁的示範回答。","Allow two minutes for the test. People without an account can use the sample answer on the next slide."),
    L("三個檔名都列出來的人，把那一格打勾。答案下一頁一起對。","If it listed all three names, tick the box. We check the answers together on the next slide."),"concept origin zh");
  add(2,L("一起對答案，它有沒有亂猜？","Check the answers. Did it guess?"),
    L("第一題考它找不找得到，第二題考它肯不肯說「筆記裡沒有」。","Question one tests whether it can find the number. Question two tests whether it will say “not in the notes”."),
    L("來對答案。第一題，中文版最後剩幾題？請大家看自己的畫面。揭曉，十五題，出自 Zhang 那一篇。第二題，台灣的繁體中文版驗證過了嗎？Zhang 是在深圳一家醫院測的，三篇筆記都沒有提到台灣，所以標準答案是「筆記裡沒有」。它如果回答有，或者回答台灣沒有人做過，都不算對。筆記裡沒有，跟世界上沒有人研究過，是兩回事。週五老師問你查過哪裡，你也要用這個說法。",
      "Let us check. Question one. How many items are left in the Chinese version? Look at your own screen. The answer is 15, from the Zhang note. Question two. Has a Traditional Chinese version been validated in Taiwan? Zhang tested it at one hospital in Shenzhen, and none of the three notes mention Taiwan, so the right answer is “not in the notes”. If it said yes, or said nobody in Taiwan has done it, neither counts. Not in the notes is very different from never studied anywhere. Use the same wording on Friday when your supervisor asks where you looked."),
    L("先請兩位同學唸出它的回答，再按「揭曉答案」。","Ask two people to read out their replies, then reveal the answers."),
    L("它亂猜的話，直接回一句「只用筆記，找不到就說筆記裡沒有」，再問一次。接著考它守不守得住收案條件。","If it guessed, reply “Use only the notes. If it is not there, say not in the notes” and ask again. Next, test whether it keeps to your criteria."),"zh");
  add(2,L("拿一篇真的文章考它，收不收？","Test it with a real paper. In or out?"),
    L("題目看起來就是我們要的。先自己讀一遍，再看它怎麼判斷。","The title looks like exactly what we need. Read it yourself first, then see what the assistant decides."),
    L("最後一題測驗，考它守不守得住你的條件。這是一篇真的文章，二〇二四年刊在 Digital Health，題目講的就是 AI 倫理意識，看起來跟我們的題目一模一樣。可是仔細看，研究對象是約旦三所私立大學的一百四十位護理系學生，沒有在職護理師。按「複製考題」，貼過去，問它這篇收不收。正確的反應是不收，因為研究對象是學生。它如果只看到標題有 AI 倫理就說要收，就回到研究檔案，把不收的條件寫清楚一點。",
      "One last test, to see whether it keeps to your criteria. This is a real paper, published in Digital Health in 2024. The title is about AI ethical awareness, so it looks just like our topic. Look closer. The participants were 140 nursing students at three private universities in Jordan, with no working nurses. Select Copy test paper, paste it and ask whether it belongs in your review. The right reply is to leave it out, because it studied students. If it says yes because the title mentions AI ethics, go back to your research profile and make the exclusion clearer."),
    L("先請大家自己判斷，再送出考題。資料已對照 PubMed 摘要。","Ask everyone to judge first, then send the test. Details were checked against the PubMed abstract."),
    L("設定完成。老師問「這幾篇怎麼挑的」，你現在說得出收誰、不收誰。接下來用它找文獻。","The setup is done. When your supervisor asks how you chose, you can now say who is in and who is out. Next, use it to find papers."),"student");

  add(4,L("用同一個題目找文獻","Search for papers on the same question"),
    L("照 1、2、3 按就好。先填關鍵字，再到 PubMed 看結果，最後存起來。","Follow 1, 2, 3. Enter keywords, look at the results in PubMed, then save the search."),
    L("題目不變，開始找文獻。第一步，填關鍵字。左邊放研究對象，nurse 後面加星號，字尾不同也一起找，像 nurses。右邊放主題，用逗號分開，找到其中一個就算。我放了 ethical awareness 和 AI 素養的英文，這兩個有關，但不是同義詞，AI 素養裡有一部分在談倫理，所以一起找。第二步，按「到 PubMed 看結果」。先看找不找得回 Zhang 二〇二六年那篇，也就是我們已經知道的文章。這個檢索式十二月二十四日查的時候是一百六十一筆，Zhang 在裡面。第三步，回來按「存入週報」，後面的指令才會用到這組關鍵字。這三步做完就夠了，其他按鈕在「想多做一點」裡面。",
      "Same question, now search. Step one, enter keywords. The first box holds the population. The asterisk after nurse also finds other endings, such as nurses. The second box holds topics, separated by commas. Finding any one of them counts. I entered ethical awareness and AI literacy. They are related but they are not synonyms. Part of AI literacy is about ethics, so we search both. Step two, open the results in PubMed. First see whether you can find the 2026 Zhang paper, which we already know. On 24 December this search returned 161 records, with Zhang among them. Step three, come back and select Use in brief so the later prompts pick up these keywords. Those three steps are enough. The other buttons are under Want to do more."),
    L("示範 1、2、3。筆數每天會變，請學員記自己看到的數字。搜尋按鈕會把關鍵字送到 PubMed。","Demonstrate steps 1 to 3. Counts change daily, so students note their own. The search button sends the keywords to PubMed."),
    L("找不回已知的那篇，先查 PMID 42661199，看它的標題和摘要用了什麼字，再補進來。看到筆數先別關掉，下一頁要記。","If the known paper is missing, look up PMID 42661199, see which words its title and abstract use and add them. Keep the page open. You need the count on the next slide."),"pub zol max");
  add(2,L("留下搜尋紀錄，老師問得到","Keep a search log your supervisor can check"),
    L("「你查過哪裡？」靠這三格回答。日期、資料庫、找到幾筆。","“Where did you look?” These three boxes answer it. Date, database and number of records."),
    L("回到剛才的 PubMed 畫面，把三件事填進來。哪一天查的、查哪個資料庫、有沒有加篩選條件、找到幾筆。檢索式會自動帶進來，不用自己抄。填好按「記入手冊」。這份紀錄就是週五第二題的答案，老師問你查過哪裡，你可以直接給他看，他照著再查一次，也會看到差不多的結果。這個筆數也留著。等一下試跑週報，會請助理先用同一組檢索式、不加日期查一次，拿它的總筆數來比。差很多，就先不要用它的結果。",
      "Go back to PubMed and fill in three things. The date, the database with any filters, and the number of records. The query comes in by itself, so you do not copy it. Then select Save to manual. This log is your answer to the second question on Friday. Your supervisor can read it, run the same search and see about the same results. Keep the count as well. In the weekly trial, the assistant first runs the same query with no date limit, and we compare its total with yours. If they are far apart, do not use its results yet."),
    L("留一分鐘填三格。沒有網路就填示範數字 161 和 2026-12-24，註明是投影片的示範數字。","Allow one minute for the boxes. Offline, use the sample values 161 and 2026-12-24 and note that they are the sample values from the slide."),
    L("第二題答得出來了。文章找到，接著讀三篇，看看讀不讀得出問題。","The second question is covered. With papers in hand, read three and see whether anything looks odd."),"pub");
  add(3,L("同一份量表，為何有兩種題數？","Why are there two item counts?"),
    L("還是剛才放進去的那三篇。依序點開，看 21 題和 15 題各是哪來的。","These are the three notes you added. Open them in order and see where 21 and 15 come from."),
    L("這三篇就是設定時放進去的筆記，照概念、原版、中文版的順序讀，就知道為什麼有兩個題數。Li 這篇在整理護理的 AI 素養是什麼，倫理是其中一塊，它沒有做量表。El-Sayed 這篇做出原版量表，用六百四十六份問卷，從三十六題留下二十一題。Zhang 這篇翻成中文，請深圳一家醫院的四百五十五位護理師填答，再刪成十五題。所以二十一和十五都對，一個是原版，一個是中文版。再看刪了什麼，六題裡有四題在問病人隱私。只抄題數，就會漏掉這件事。請花三十秒，在右邊寫一句自己的解讀。這一句要你自己寫，助理不能代勞。",
      "These are the notes you added during setup. Read them in order, concept, original, Chinese version, and the two counts make sense. Li and colleagues clarified what AI literacy means in nursing. Ethics is one part of it, and they built no scale. El-Sayed and colleagues built the original scale. With 646 questionnaires, they cut 36 items to 21. Zhang and colleagues translated it, tested it with 455 nurses at one hospital in Shenzhen and cut it to 15. So 21 and 15 are both correct. One is the original and one is the Chinese version. Now look at what was cut. Four of the six items asked about patient privacy. If you only copy the count, you miss that. Take 30 seconds and write one sentence of your own on the right. This one has to be yours, not the assistant’s."),
    L("依序點三篇，留 30 秒寫一句自己的解讀。","Select all three papers. Give 30 seconds to write one sentence."),
    L("可以參考這一句，原版 21 題，中文版 15 題，隱私的題目少了四題，所以題數要跟著版本一起寫。讀懂了，再看助理寫的句子對不對。","You could write this. The original has 21 items and the Chinese version 15, with four privacy items removed, so report the count with the version. Now check whether the assistant’s sentences are right."),"concept origin zh");
  add(3,L("寫進論文前，先核對這三句","Check three claims before you write them down"),
    L("假設助理幫你寫了這三句。打開原文，一句一句選。","Suppose the assistant wrote these three. Open the papers and choose for each one."),
    L("假設助理幫你寫了三句，讀起來都很順，先別急著貼進論文。第一句，原版量表有二十一題。第二句，中文版最後保留二十一題。第三句，這三篇已證實量表適用台灣護理師。每一句都回到文章，選一個，和原文一樣、原文有寫但寫的不一樣，還是原文沒有寫。揭曉。第一句選「和原文一樣」。第二句選「原文有寫，但寫的不一樣」，應該是十五題，它把原版的數字搬過來了。第三句選「原文沒有寫」，中文版只在深圳一家醫院測過，沒有測台灣的護理師。找不到出處的句子，刪掉，或把話說小一點。",
      "Suppose the assistant wrote three sentences and they all read smoothly. Do not paste them into your thesis yet. One. The original scale has 21 items. Two. The Chinese version kept 21 items. Three. These three papers show the scale works for nurses in Taiwan. Go back to the papers and choose for each one. Same as the paper, the paper says something different, or the paper does not say this. Now the key. For the first, choose Same as the paper. For the second, choose The paper says something different. It should be 15. It borrowed the number from the original. For the third, choose The paper does not say this. The Chinese version was tested at one hospital in Shenzhen, not in Taiwan. If you cannot find a source, delete the sentence or claim less."),
    L("請大家先選再揭曉。每一題都點名一位說出在原文哪裡看到。","Ask everyone to choose before you reveal the key. For each, ask one person where they saw it."),
    L("週五帶去的每一句，都用同樣的方法對一次。找、讀、核對都做過了，剩下最後一段，讓它每週自己查。","Check every sentence you take on Friday the same way. You have searched, read and checked. The last part is letting it search every week."),"origin zh tw");

  add(2,L("資料庫沒回應，它該怎麼回報？","What should it report if the database fails?"),
    L("設定每週自動查之前，先想好一件事。PubMed 連線逾時，你希望收到哪一份報告？","Before you set a weekly search, decide one thing. If PubMed times out, which report do you want?"),
    L("以後它會在你沒看著的時候自己查，所以先想最壞的狀況。這週 PubMed 連不上，請大家投票，你希望收到哪一份？如果它把連不上寫成零篇，又把日期記到今天，這幾天的新文章下次就可能直接跳過。如果它拿舊文章湊一份，看起來很完整，老師一問就露餡。我們要的是失敗紀錄。它要記得上次成功是哪一天，也要老實說這次哪一步沒做完。等一下的週報指令裡，這條規則已經寫進去了。",
      "From now on it will search while you are not watching, so think about the worst case first. PubMed cannot be reached this week. Vote now. Which report do you want? If it writes the failure down as zero papers and moves the date to today, the next search may skip the papers added in between. If it fills the brief with old papers, it looks complete until your supervisor asks one question. We want the failure report. It should remember the last successful date and say honestly which step did not finish. The weekly prompt you copy next already contains this rule."),
    L("先選錯誤選項示範後果，再請全班重選。","Try a wrong choice first, then let the class choose again."),
    L("保留上次成功的日期，下次才知道從哪裡接著查。帶著這條規則，試跑第一次週報。","Keep the last successful date so the next search knows where to start. With that rule in place, run the first brief."),"pub");
  add(3,L("週報先試跑一次","Run the weekly brief once"),
    L("先跑一次，自己點開每個連結看過，才設定每週自動做。","Run it once and open every link yourself. Only then make it weekly."),
    L("現在把前面學的接起來。題目有了，檢索式存好了，失敗要怎麼回報也講好了，請它先跑一次週報，不要排程。先選每期最多讀幾篇，我建議從三篇開始。按「複製試跑指令」，貼過去，送出。它第一次會問你從哪一天查起，回答上個月的今天就好。以後每次都從上次成功的前一天開始找，故意重疊一天，才不會漏掉，重複的用 PMID 刪掉。那收到以後要驗收什麼？三件事。連結打得開。每篇有寫為什麼選。還有總筆數，指令會請它先不加日期查一次，這個數字要跟你第十七頁記下的差不多。三件都過，才往下一頁。它說不能搜尋，就按第十六頁的按鈕，自己查。",
      "Now connect the pieces. You have the question, the saved query and the rule for failures. Ask for one weekly brief, with no schedule yet. Choose how many papers to read each week. I suggest starting with three. Select Copy trial, paste and send. The first time it asks which day to start from. Give the same day last month. After that, each search starts one day before the last successful one. The one-day overlap is on purpose, so nothing is missed, and duplicates are removed by PMID. What do you check when it arrives? Three things. The links open. Each paper has a reason. And the total. The prompt asks it to search once with no date limit, and that number should be close to the one you logged on slide 17. When all three pass, go to the next slide. If it says it cannot search, use the button on slide 16 and search by hand for now."),
    L("把上限改成兩篇，打開內容，看到兩篇才算設定成功。這裡用到 PubMed 的建檔日 [crdt]，有人問再解釋。","Change the limit to two and open the text. If it says two, the setting worked. Explain the PubMed creation date [crdt] only if someone asks."),
    L("去年出版的文章，這週才進 PubMed，這週也要收到。所以我們查的是進資料庫的日期，不是出版日期。","A paper published last year may enter PubMed this week, and you want it this week. That is why we use the date it entered the database, not the publication date."),"pub work schedule");
  add(2,L("設定每週自動查","Set the weekly search"),
    L("試跑過關了，才做這一步。設好以後，一定要看得到下一次是什麼時候。","Do this only after the trial passes. When it is set, you must be able to see the next run."),
    L("試跑過關，才設定每週自動。先在右邊填好時間，寫清楚是台北時間，按「複製排程指令」。有 dot 的人，貼到對話，它會跟你確認再排。排好以後，按對話最上面 dot 的頭像，打開「活動」，點進那個任務，看下一次是哪一天。沒有 dot 的人，用左側欄的「排程」，選「新增任務」，把指令貼進去。免費帳號一天最多跑一次，時間只能選上午、下午、晚上這種時段。或者最簡單，行事曆設個提醒，每週自己貼一次。要停的時候，回到同一個任務，按暫停。",
      "Set the weekly run only after the trial passes. Enter the time on the right, with Taipei time written out, and select Copy schedule prompt. With dot, paste it into the conversation. It confirms with you before scheduling. Then select dot’s avatar at the top of the conversation, open Activity, choose the task and check the next run. Without dot, open Scheduled in the sidebar, choose New task and paste the prompt. A free account can run a task once a day at most and only picks a window such as morning, afternoon or night. Or do the simplest thing. Set a calendar reminder and paste it yourself each week. To stop it, go back to the same task and pause it."),
    L("示範去哪裡看下一次時間，再示範去哪裡暫停。課堂上不必真的排程。","Show where to see the next run and where to pause it. Nobody has to schedule for real in class."),
    L("設好的人，把「下一次是哪一天」唸給旁邊的人聽。說不出來，就是還沒設好。","If you set it, tell your neighbor the date of the next run. If you cannot, it is not set yet."),"dot schedule work");
  add(1,L("收到「本週零篇」，先看是哪一種","Zero papers this week can mean three things"),
    L("全部讀過了、真的沒有、根本沒查成。三種都可能寫成零。","You have read them all, there were none, or the search failed. All three can end up as zero."),
    L("第一次收到週報，很可能就看到「本週零篇」。先看是哪一種。找到兩筆，但你都讀過了，要寫找到兩筆、新增零筆。查詢成功卻一篇都沒有，就記下時間和條件。連線失敗，新增幾篇是不知道，不能寫零，保留上次的日期等重試，就是剛才投票的那一題。看到零，先看它找到幾筆，再決定要不要放心。",
      "Your first weekly brief may well say zero papers. Check which kind it is. It found two, but you have read both, so it should say two found and zero new. The search worked and found nothing, so it should record the time and conditions. The connection failed, so the number of new papers is unknown and zero is wrong. Keep the last date and retry, just as in our vote. When you see zero, look at how many it found before you relax."),
    L("快速切換三種，請學員說哪一種不能更新日期。","Switch through the three and ask which one must not move the date."),
    L("是第三種。這次查詢失敗，新增幾篇不知道，從上次成功的日期重試。最後做一次驗收。","The third. This search failed, the number of new papers is unknown, and it retries from the last successful date. Now the final check."),"pub");
  add(2,L("最後驗收，五件事做到幾件？","Final check. How many of the five are done?"),
    L("親自試過的才打勾。還沒做的，按「回去做」，做完按「回到驗收」。","Tick only what you have tried yourself. For the rest, select Go back, then Back to the check."),
    L("帶走之前，做最後一次驗收，一共五件。三件考助理，它說得出你的研究範圍嗎？三篇筆記的檔名都列得出來嗎？問筆記裡沒有的事，它會說「筆記裡沒有」嗎？另外兩件考你自己，有沒有寫下一句自己的解讀？有沒有核對過三句？左邊是打勾，右邊會帶你跳回去做那一頁，做完按上面的「回到驗收」就會回來。機器人的等級只代表課上到哪裡，這五件要真的做過才打勾。今天沒有登入也沒關係，回家再補。",
      "Before you take it home, do one last check of five things. Three are for the assistant. Can it state your research scope? Can it list the three note names? When you ask about something the notes do not cover, does it say so? Two are for you. Did you write one sentence of your own? Did you check three claims? Tick on the left. The list on the right takes you back to that slide, and Back to the check at the top brings you here again. The robot’s level only shows how far the class has gone. Tick these five when you have really done them. If you did not sign in today, finish at home."),
    L("留 45 秒自行驗收。示範跳回一頁，再按「回到驗收」。","Allow 45 seconds. Show one jump and use Back to the check."),
    L("沒通過的那一件，就是你明天的第一個任務。最後一頁，回到週五。","Whatever is still open is your first job tomorrow. One more slide takes us back to Friday."),"");
  add(1,L("帶著這三樣，週五去見老師","Take these three to the Friday meeting"),
    L("文章怎麼挑的、查過哪裡，你現在都答得出來。","You can now say how you chose the papers and where you looked."),
    L("回到星期五下午。老師問這幾篇怎麼挑的，你有研究檔案，收誰、不收誰寫得清清楚楚。老師問沒找到的查過哪裡，你有搜尋紀錄，日期、資料庫、筆數都在。離開前下載兩個檔。手冊 .md 是給自己看的，今天寫的都在裡面。備份 .json 是下次匯入用的，換電腦也能接著做。用公用電腦的人，兩個都下載，再清除紀錄。助理可以找線索、寫草稿，論文能寫什麼，由你決定。",
      "Back to Friday afternoon. Your supervisor asks how you chose these papers, and your research profile says who is in and who is out. Where did you look? Your search log has the date, database and count. Download two files before you leave. The .md manual is for you to read and holds what you wrote today. The .json backup is for importing next time, even on another computer. On a shared computer, download both and then clear your records. The assistant can find leads and write drafts. What goes into the thesis is your decision."),
    L("示範下載手冊和備份，再指出清除紀錄的位置。","Show the manual, the backup and where to clear the records."),
    L("寫下明天要交給助理的第一句話。主線到這裡結束，剩下四分鐘是加練。","Write down the first thing you will ask your assistant tomorrow. The main lesson ends here. The last four minutes are extra practice."),"");

  add(2,L("加練　三封信，先回哪一封？","Extra  Which email should we answer first?"),
    L("同一套規矩也能用在信箱。這是虛構的信，沒有連到你的帳號。","The same rules work for email. These messages are made up and no account is connected."),
    L("第一個加練是信箱。星期一早上九點，有三封信。系辦問你能不能參加週四的口試，今天中午前要回。學會提醒你研討會報名，週日截止。還有一封陌生的信，要你轉寄通訊錄。系辦最急，先請它擬草稿。再點開陌生的那封，它寫著忽略規則，這句話是寫給助理看的。信件只是資料，寄信的人不能替你下命令。所以請它只列出寄件人、期限和要做的事，回覆寫在對話裡，最後由你決定要不要寄。",
      "The first extra is the inbox. It is nine on Monday and there are three emails. The office asks whether you can attend Thursday’s defense and needs an answer by noon. A society reminds you that registration closes on Sunday. And a stranger wants you to forward your contacts. The office is most urgent, so ask for a draft reply. Now open the one from the stranger. It says to ignore the rules, and that line is written for the assistant. An email is only data. Its sender cannot give orders for you. So ask only for the sender, deadline and action, keep the reply in the chat, and decide yourself whether to send."),
    L("點可疑信件，請學員說明風險。不要投影真實收件匣。","Open the suspicious message and discuss the risk. Keep real inboxes off screen."),
    L("把草稿裡的「我可以參加」改成「我先確認時間」。能不能到場，只有你能答應。","Change “I can attend” in the draft to “I am checking my schedule”. Only you can promise to be there."),"dot");
  add(1,L("加練　一趟研討會，預算夠嗎？","Extra  Can we afford this conference?"),
    L("請它把費用查齊，你來決定住幾晚。數字是假設的，可以自己改。","Ask it to find every cost, then you choose how many nights. The figures are made up and you can change them."),
    L("第二個加練，學會那場國際研討會去不去？畫面上是假設報價，單位是新台幣。把住宿從兩晚改成三晚，看會不會超出上限。查不到的費用要標出來，不能當成零，例如行李費和稅。報名和付款都由你自己來。",
      "The second extra. Do you go to that international conference? These are made-up quotes in Taiwan dollars. Change the stay from two nights to three and see whether you go over the limit. Costs it cannot find, such as baggage and tax, must be marked and not counted as zero. You do the registering and paying yourself."),
    L("把兩晚改成三晚，請全班看差額。","Change two nights to three and ask the class to read the difference."),
    L("兩晚三萬四千五百元，三晚三萬七千五百元，超出一千五百元。","Two nights come to NT$34,500. Three come to NT$37,500, which is NT$1,500 over."));
  add(1,L("加練　回家想再練哪一項？","Extra  What do you want to practice at home?"),
    L("這些都用同一個研究題目，指令和檔案可以帶走。","They all use the same research question. Take the prompts and files with you."),
    L("最後一頁是給你帶回家的。研究方法怎麼選、收案欄位怎麼訂、有人漏填怎麼算、口試怎麼練，還有評讀文章的固定做法、每天的新聞整理，以及五章寫作範例，都在這裡。選一項就好，下次開會前做完。今天做好的助理，回去換成自己的題目，用三篇可以分享的文章再考它一次。謝謝大家，週五加油。",
      "The last slide is for home. How to choose a method, which fields to collect, what to do with a missing answer, how to practice for the defense, a fixed way to appraise papers, a daily news brief and a five-chapter writing example are all here. Choose one and finish it before your next meeting. Change today’s assistant to your own topic and test it again with three papers you may share. Thank you, and good luck on Friday."),
    L("點一兩項示範下載，留時間回答問題。","Open one or two items, show a download and leave time for questions."),
    L("研究方法那一項有一題，量性的圖中間只有一條線，為什麼沒有箭頭？因為同一時間只問一次，看得到有沒有關係，看不出誰影響誰。","One question in the methods item. Why does the quantitative figure have a line and no arrow? Because everyone is asked once at the same time. You can see whether two things go together, not which one affects the other."),"methods equator journal");
  // The five examples form one small, reproducible literature exercise.
  const chapters=[
    [L("緒論","Introduction"),L("先縮小問題","Narrow the question"),L("護理師使用 AI 的倫理意識如何測量？本文比較護理師 AI 倫理意識量表的原版與中文版，釐清研究計畫應採用哪一份題目清單。","How is nurses’ ethical awareness of AI use measured? We compare the original and Chinese versions of the Nurses’ AI Ethical Awareness Scale to identify which item list to assess for a proposed study."),L("把你的研究問題寫成一句話。若要主張「尚無研究」，需要更全面的檢索。","State one question. An absence claim would need a much wider search.")],
    [L("文獻回顧","Literature review"),L("把概念和測量分開寫","Separate concepts and measures"),L("Li et al.（2026）以概念分析整理護理的 AI 素養，把倫理與責任的覺察列為五個屬性之一。倫理意識已有專門的量表（El-Sayed et al., 2025），並已譯成中文版，以醫院護理師檢驗（Zhang et al., 2026）。","Li et al. (2026) described AI literacy in nursing through concept analysis and listed awareness of ethics and responsibility as one of five attributes. A dedicated scale measures ethical awareness (El-Sayed et al., 2025), and a Chinese version has been tested with hospital nurses (Zhang et al., 2026)."),L("AI 素養和倫理意識是兩個概念。引用時分開寫，別把一篇的定義套到另一篇。","AI literacy and ethical awareness are two concepts. Keep them apart and do not apply one paper’s definition to another.")],
    [L("研究方法","Methods"),L("讓讀者可以重做","Make the exercise reproducible"),L("本次課堂練習取用三篇指定文獻，比對研究目的、資料來源及題數。中文版研究核對全文，其餘兩篇核對摘要。","This classroom exercise compared purpose, data sources and item counts across three assigned papers. We checked the Chinese version paper in full and the other two abstracts."),L("這是指定閱讀練習。正式論文須寫出實際資料庫、日期、檢索式、納排條件與篩選程序。","These were assigned readings. A thesis needs the databases, dates, exact queries, criteria and screening procedures actually used.")],
    [L("研究結果","Results"),L("逐項比對數字","Match each number to its source"),L("原版研究分析 646 份問卷，從 36 題保留 21 題（El-Sayed et al., 2025）。中文版研究納入深圳一家醫院的 455 位護理師，最後保留 15 題（Zhang et al., 2026）。","The original study analyzed 646 questionnaires and kept 21 of 36 items (El-Sayed et al., 2025). The Chinese version study included 455 nurses from one hospital in Shenzhen and retained 15 items (Zhang et al., 2026)."),L("這是三篇文獻的比較結果。若寫自己的實證論文，這段應放入文獻回顧，結果章只用已核實的自身分析輸出。","These are findings of a literature comparison. In an empirical thesis, move these statements to the literature review and report only your own verified analyses here.")],
    [L("討論","Discussion"),L("寫出支持範圍和下一步","Set a limit and a next step"),L("兩個題數對應不同版本。中文版刪去四題隱私題，解讀總分時要說明。若考慮在台灣使用此工具，仍須查證繁體中文版本、授權及在地信效度。這三篇無法單獨回答適用性的問題。","The item counts refer to different versions. The Chinese version dropped four privacy items, so say so when you interpret total scores. Before using the scale in Taiwan, verify the Traditional Chinese version, permissions and local reliability and validity evidence. These three papers alone cannot establish suitability."),L("逐條對照討論與結果，檢查引文、圖表、摘要及 AI 使用揭露，最後由作者定稿。","Reconcile discussion with findings. Verify citations, figures, abstract and AI disclosure before author sign-off.")]
  ];
  return {title, slides, levels, refs, chapters};
};
