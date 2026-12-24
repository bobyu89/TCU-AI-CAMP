// Each checkpoint has an immediate diagnostic and a concrete question. Page numbers
// include the cover here. The UI uses the same numbering students see in their deck.
(() => {
  "use strict";
  const app = window.TCU;
  if (!app) return;
  const {id, unit, t, word, units, site, openUnit, files, course, stats, offline} = app;
  const hints = {
    message: [
      ["先選一位聽眾，寫出希望對方記住的一句話。","Choose a listener. Write one sentence for them to remember."],
      ["我有三個重點，怎麼決定先說哪一個？","I have three points. Which should come first?"]
    ],
    choose: [
      ["想想你要照順序講，還是讓聽眾改數字試算。","Decide whether to present in sequence or let someone change a number."],
      ["我的報告需要現場操作嗎？用哪種格式合適？","Does my talk need live input? Which format suits it?"]
    ],
    explain: [
      ["先辨認分母和分子，再挑選適合聽眾的圖。","Identify the denominator and numerator before choosing a chart."],
      ["怎麼讓聽眾看懂追蹤完成率和衛教成效的差別？","How can I distinguish follow-up from intervention outcomes?"]
    ],
    research: [
      ["第 34 頁寫五個段落，第 35 頁加互動，第 37 頁試講並打勾。","Write five parts on slide 34. Add interaction on 35 and rehearse on 37."],
      ["我的五頁有沒有回答研究問題？上台前還缺哪個檢查？","Do my slides answer the question? Which preflight check am I missing?"]
    ],
    file: [
      ["存檔類型選「所有檔案」，確認檔名最後是 .html，沒有多一個 .txt。再點兩下，用瀏覽器打開。","Set the file type to All files. Check that the name ends in .html with no .txt after it. Then double-click to open it in your browser."],
      ["我看到的是程式碼。可以示範怎麼檢查副檔名，再用瀏覽器開一次嗎？","I see code on screen. Could you show me how to check the extension and reopen the file?"]
    ],
    layers: [
      ["只改標題文字並重新整理，再試改顏色。最後按按鈕，分清楚哪一個變化需要 JavaScript。","Change just the heading, reload, then try a color. Click a button and identify the one change that requires JavaScript."],
      ["如果我只想改按鈕按下去的結果，要看 HTML、CSS 還是 JavaScript？可以對著這頁指給我看嗎？","Which layer controls the result of a click? Could you point to it in this example?"]
    ],
    gallery: [
      ["先用同一組數字看兩種呈現，分辨要讓聽眾比較、預測，還是親自改變條件。","Compare the same numbers in two formats. Decide whether the audience should compare, predict or change a variable."],
      ["我的重點是讓觀眾先猜再看答案。哪一種做法最簡單？如果不能連網呢？","I want the audience to guess before I reveal the answer. What is the simplest approach, including offline?"]
    ],
    story: [
      ["每頁只留一件事。先填標題與解釋，再寫一題有兩個不同選項的問題，最後加一個行動。","Give each slide one job. Write a title, an explanation, a question with two different choices and one action."],
      ["這兩個選項能測出剛剛教的觀念嗎？答錯時，要補哪一句提示才有幫助？","Do the choices test the idea I just taught? What hint would help someone who picked the other answer?"]
    ],
    review: [
      ["兩關測驗、五個檢查都要完成。若修改內容，請重新預演兩個選項，再回到最後一頁驗收。","Pass both quizzes and all five checks. After an edit, rehearse both answers again and return to the last page for review."],
      ["我已經能播放四頁了。作品夾還缺哪一項檢查？HTML、PDF、JSON 各是什麼時候用？","All four slides play. Which check is still missing? When should I use HTML, PDF and JSON?"]
    ],
    paper: [
      ["展開 Zotero 書目列，確認下面有 PDF，並核對作者和年份。從 Zotero 內開啟，搜尋 yoga。","Expand the Zotero record. Check its attachment, authors and year. Open the PDF inside Zotero and search for yoga."],
      ["我找到書目卻看不到畫線工具，怎麼確認 PDF 已經附在正確的文獻下？","I see a reference but no highlighter. How can I check the PDF is attached to the right record?"]
    ],
    sync: [
      ["比對 ZotMax 指定的目錄和 Obsidian 正在開啟的筆記庫，先同步一篇。自己的文字要寫在「我的筆記」。","Compare ZotMax’s output folder with the vault open in Obsidian. Sync one paper. Write your own text under My Notes."],
      ["同步後找不到畫線，該怎麼分辨是路徑不一致、附件選錯，還是註記沒存到？","After syncing, how can I tell whether a missing highlight is a path, attachment or annotation problem?"]
    ],
    retrieve: [
      ["先搜尋篇名或 yoga，再展開畫線。點頁碼後，對照 PDF 上下兩句，確認找回同一段。","Search for the title or yoga. Expand the highlights and follow the page link. Compare the sentences on either side with the PDF."],
      ["我已經找到筆記，點頁碼卻沒跳到原句。可以帶我檢查連結和 Zotero 閱讀器嗎？","I found the note, but the page link misses the passage. Could we check the link and Zotero reader together?"]
    ],
    verify: [
      ["圈出回答中的一個數字或結論。回原文核對族群、時間與單位，還沒確認的先標「待查」。","Choose one number or claim. Check its population, time and units in the source. Mark unresolved details as unverified."],
      ["這句是研究的原始結果、AI 的摘要，還是我的推論？要回到哪個段落確認？","Is this a reported result, an AI summary or my interpretation? Which passage would verify it?"]
    ],
    scope: [
      ["先用示範筆記，把研究對象、資料來源、不能做的事寫清楚，請助理用一句話重述。","Use the demo notes. Specify the population, allowed sources and limits. Ask the assistant to repeat its scope in one sentence."],
      ["助理一直回答題目以外的事。怎麼寫一條可以用反例測試的限制？","The assistant keeps going beyond my question. How do I write a limit that I can test with a counterexample?"]
    ],
    attach: [
      ["先請助理逐一列出三個檔名，再問一題筆記沒有寫的事。若它猜答案，先重申只能引用附件。","Ask for the three filenames first. Ask one question the notes do not answer. If it guesses, restate the attachment-only rule."],
      ["它能說出三個檔名，卻引用了外面的資訊。我可以怎麼設計一題找出問題？","It names all three files but uses outside information. What test question could expose that?"]
    ],
    search: [
      ["先拆成兩個搜尋概念，各留一個英文詞。分開在 PubMed 搜尋，最後用 AND 合併，記下日期與筆數。","Pick two concepts and one English term for each. Try each in PubMed, join them with AND and record the date and count."],
      ["我的檢索結果是零筆。能帶我一次只改一個條件，找出限制太緊的地方嗎？","I got no results. Could we change one filter at a time to see which one is too restrictive?"]
    ],
    report: [
      ["用 PMID 對照這週和上週。分開記錄「查無新增」與「搜尋失敗」，在送出前自己核對原文。","Compare this week’s PMIDs with last week’s. Distinguish no new papers from a failed search. Check the sources before sharing."],
      ["我怎麼用兩週的搜尋紀錄，分辨重複文章、新文章和這週沒有查成功？","How can I use two search logs to tell repeat papers, new papers and a failed search apart?"]
    ],
    handover: [
      ["把一個待決定的問題、可追溯的來源、負責人與下一個日期放在同一張會前單。請自己作最後確認。","Put one decision, its evidence, an owner and a due date on the meeting sheet. Review the sheet yourself."],
      ["老師要做決定時，這張會前單還缺哪一項可以核對的證據？","What verifiable evidence does this meeting sheet still need before a decision?"]
    ],
    vault: [
      ["先選一個本機資料夾當筆記庫，建一則測試筆記。關掉重開，用標題找到它，再決定應放在哪個 PARA 資料夾。","Open a local folder as a vault. Create one note, reopen the vault and find the note by title. Then assign a PARA folder."],
      ["同一篇文章同時和專案及長期主題有關，我可以把它放一處，再從另一處連過去嗎？","A paper belongs to a project and a longer-term topic. How can I store it once and link it from the other place?"]
    ],
    markdown: [
      ["在新的一行打半形 #，空一格再寫標題。中標題要兩個，清單與待辦請各寫一行。表格記得加分隔列。","On a fresh line, type # and a space before the heading. Add two subheadings, a list and a separate task. Include a table separator row."],
      ["我有輸入符號但預覽沒有變。可以幫我對照全半形、空格和換行嗎？","I typed the symbols but nothing changed in preview. Could you check character width, spaces and line breaks?"]
    ],
    manager: [
      ["列出目前團隊使用的引用格式、共用方式和授權。試把同一篇文章匯入，再看能不能在 Word 插入。","List your team’s citation style, sharing needs and licenses. Try importing one paper and citing it in Word."],
      ["如果研究室已經在用 EndNote，我可以先用哪一篇文獻試著和 Zotero 交換資料？","Our lab already uses EndNote. What is a safe way to test exchanging one reference with Zotero?"]
    ],
    plugin: [
      ["確認使用 Zotero 桌面版，下載副檔名 .xpi 的外掛。在附加元件裡選從檔案安裝，確認外掛已啟用。","Use Zotero desktop and the .xpi file. Select Install Add-on From File in Plugins, then verify that the plugin is enabled."],
      ["我下載到 ZIP 或看不到 ZotMax，能帶我核對檔案類型和外掛清單嗎？","I downloaded a ZIP or cannot see ZotMax. Could we verify the file type and plugin list?"]
    ],
    key: [
      ["只檢查服務名稱、模型與金鑰是否已設定。不要顯示或複製金鑰給別人。遇到 429 可先走免金鑰的示範。","Check the provider, model and whether a key is configured. Never show the key. For a 429 response, try the no-key demo."],
      ["我可以只提供錯誤代碼，請你帶我判斷是模型、流量限制，還是路徑設定嗎？","Can I show only the error code so we can check the model, rate limit and output path?"]
    ],
    backup: [
      ["確認使用私人儲存庫，先檢查要備份的檔案。只用一則安全的測試筆記，查看歷史紀錄並試著找回舊版。","Check that the repository is private. Review the file list. Use one safe test note to verify history and retrieve a previous version."],
      ["我看見 Commit 了，怎麼確認遠端也有這次備份？換電腦前還要檢查哪一步？","I see a commit. How do I verify it reached the remote and know when it is safe to switch computers?"]
    ],
    matrix: [
      ["先打開一則文獻筆記的屬性，再對照文獻矩陣同一欄。從表格回到原文，分開記錄 AI 填寫與自己核對的內容。","Inspect one note’s properties and compare the same column in the matrix. Return to the paper and distinguish generated entries from checked ones."],
      ["同一個欄位在筆記有值，矩陣裡卻是空的。我可以從哪裡檢查欄位名稱和篩選條件？","A field has a value in the note but is blank in the matrix. Where do I check property names and filters?"]
    ],
    agents: [
      ["先看這張圖的分母、任務長度和測試限制。選同一項工作比較兩個助理，記下要自己確認的操作。","Check the denominator, task length and test limits. Compare two assistants on the same job and list what you must review."],
      ["這個排名能回答我想做的事嗎？如果換成多步驟的任務，還需要看哪一個指標？","Does this ranking apply to my task? Which other measure matters for a multi-step task?"]
    ],
    privacy: [
      ["改用虛構資料，列出助理能讀和能做的事。寄信、改檔或分享前都要先停下來確認。","Use fictional data. List what the assistant may read or do. Require confirmation before sending, editing or sharing."],
      ["我可以怎麼改寫這個任務，讓助理只做草稿，最後由我核對和決定？","How can I rewrite this task so the assistant drafts it and I make the final decision?"]
    ]
  };
  const ranges = {
    slides: [[12,"message"],[19,"choose"],[22,"layers"],[24,"file"],[33,"explain"],[38,"research"]],
    studio: [[6,"file"],[11,"layers"],[22,"gallery"],[25,"story"],[29,"review"]],
    talk: [[4,"retrieve"],[6,"verify"],[9,"vault"],[18,"plugin"],[25,"paper"],[29,"vault"],[31,"plugin"],[35,"vault"],[36,"key"],[41,"sync"],[42,"retrieve"],[43,"verify"],[47,"sync"],[49,"retrieve"],[51,"manager"],[52,"markdown"],[53,"verify"]],
    tools: [[1,"paper"]],
    robot: [[5,"agents"],[6,"scope"],[7,"privacy"],[9,"scope"],[11,"attach"],[12,"scope"],[15,"attach"],[17,"search"],[18,"attach"],[19,"verify"],[24,"report"],[25,"attach"],[27,"privacy"],[28,"verify"]],
    handout: [[1,"attach"]],
    online: [[15,"vault"],[24,"markdown"],[33,"manager"],[35,"sync"],[36,"key"],[38,"vault"]],
    workshop: [[4,"vault"],[6,"paper"],[11,"plugin"],[18,"key"],[20,"sync"],[21,"key"],[24,"sync"],[27,"key"],[29,"sync"],[31,"verify"],[47,"backup"],[48,"key"]],
    lab: [[8,"vault"],[10,"paper"],[16,"plugin"],[26,"key"],[29,"sync"],[30,"key"],[33,"sync"],[37,"key"],[39,"sync"],[42,"verify"],[59,"backup"],[61,"key"],[64,"verify"]],
    next: [[4,"retrieve"],[9,"matrix"],[12,"privacy"],[13,"verify"]],
    practice: [[1,"markdown"]],
    stars: [[10,"agents"],[11,"privacy"],[18,"agents"],[24,"privacy"]],
    overview: [[1,"vault"]]
  };
  const node = (tag, text = "", props = {}) => Object.assign(document.createElement(tag),{textContent:text},props);
  const action = (text, run) => {
    const button = node("button",text,{type:"button"});
    button.addEventListener("click",run);
    return button;
  };
  const link = (text, href) => node("a",text,{href});
  function dialog(title) {
    const d = node("dialog");
    d.className = "tcu-modal";
    d.dataset.tcuUi = "";
    d.setAttribute("aria-labelledby","tcu-dialog-title");
    const head = node("div");
    head.className = "tcu-modal-head";
    const close = action(t("關閉 ×","Close ×"),() => d.close());
    head.append(node("h2",title,{id:"tcu-dialog-title"}),close);
    d.append(head);
    const body = node("div","",{className:"tcu-modal-body"});
    d.append(body);
    document.body.append(d);
    // Keep presenter shortcuts and swipe handlers off the active dialog.
    const shield = event => { if (d.open) event.stopPropagation(); };
    const events = ["keydown","keyup","touchstart","touchend"];
    for (const name of events) window.addEventListener(name,shield,true);
    d.addEventListener("close", () => {
      for (const name of events) window.removeEventListener(name,shield,true);
      d.remove();
    },{once:true});
    d.addEventListener("click",event => { if (event.target === d) d.close(); });
    d.showModal();
    close.focus();
    return body;
  }
  app.dialog = dialog;

  function copyBlock(parent, title, question) {
    const section = node("section");
    section.append(node("h3",title));
    const text = node("p",question);
    const copy = action(t("複製問題","Copy question"),async () => {
      try {
        await navigator.clipboard.writeText(question);
        copy.textContent = t("已複製 ✓","Copied ✓");
      } catch {
        const range = document.createRange();
        range.selectNodeContents(text);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        copy.textContent = t("已選取，請按複製","Selected. Copy the text.");
      }
    });
    copy.setAttribute("aria-live","polite");
    section.append(text,copy);
    parent.append(section);
  }

  function downloads(parent, key) {
    const row = node("div","",{className:"tcu-row"});
    for (const format of ["deck","pdf","ppt"]) {
      if (format === "deck" ? !units[key].pages : !units[key][format]) continue;
      const label = {deck:t("離線 HTML","Offline HTML"),pdf:"PDF",ppt:"PPTX"}[format];
      const a = link(label + " ↓",files(key,format));
      a.download = app.fileName(key,format);
      app.fileSize(key,format).then(size => { if (size) a.append(" " + size); });
      row.append(a);
    }
    if (row.children.length) {
      parent.append(node("h3",word(units[key].label)),row);
    }
  }

  function titleHere(key,page) {
    if (key !== unit || page !== app.page) return "";
    if (window.TcuClass) return window.TcuClass.title;
    const cur = document.querySelector(key === "talk" ? "article.active" : key === "stars" ? ".slide:nth-of-type("+page+")" : units[key]?.kind === "steps" ? "#s"+page : ".slide.on");
    if (cur?.dataset.title) return cur.dataset.title;
    const heading = cur?.querySelector("h1,h2,h3")?.cloneNode(true);
    heading?.querySelectorAll("small").forEach(node => node.remove());
    heading?.querySelectorAll("br").forEach(node => node.replaceWith(" "));
    return heading?.textContent.trim() || "";
  }
  app.showCoach = (index, onlyDownloads) => {
    if (onlyDownloads) {
      const body = dialog(t("下載教學簡報","Download lesson slides"));
      body.append(node("p",t("下載的是這份教材的乾淨版本。離線 HTML 可翻頁、操作，PDF 可列印。外部網站仍需網路。","These are clean copies of the teaching materials. Use HTML for offline interaction or PDF for print. External sites still require a connection.")));
      downloads(body,unit);
      body.append(link(t("前往我的專案與作品下載 →","Open my project and exports →"),site("courses/"+id+"/#project")));
      return;
    }
    const {checks,n,total} = stats(id);
    const selected = index !== "" && index != null;
    const active = selected ? course.missions[+index] : !app.material && checks.includes(false) ? course.missions[checks.indexOf(false)] : null;
    const last = app.resume(id);
    const key = active?.unit || (app.material ? unit : last?.unit || course.missions[0].unit);
    const page = active?.page || (app.material ? app.page : last?.page || 1);
    const pageHelp = key === unit && page === app.page && !selected && window.TcuClass?.help;
    const [hint, ask] = pageHelp || hints[ranges[key]?.find(([end]) => page <= end)?.[1] || "verify"];
    // The literature deck carries its own “what to check” line for every slide.
    const check = key === unit && page === app.page && !selected && window.TcuSlideHelp?.(page) || hint;
    const name = active ? word(active.title) : titleHere(key,page);
    const context = [word(units[key].label), app.locationText(key,page), name].filter(Boolean).join(" · ");
    const body = dialog(t("我跟不上","Help me catch up"));
    body.append(node("p",context,{className:"tcu-context"}));
    body.append(node("h3",t("先檢查這一步","Try this first")),node("p",word(check)));
    const row = node("div","",{className:"tcu-row"});
    if (!offline && (!app.material || selected)) row.append(link(t("打開這一步 →","Open this step →"),openUnit(key,page)));
    else if (page > 1) row.append(action(t("← 重看前一步","← Review previous step"), () => {
        body.closest("dialog").close();
        if (window.TcuClass) window.TcuClass.go(page-1);
        else if (key === "talk") window.go(page-1);
        else if (units[key].kind === "steps") location.hash = "s"+(page-1);
        else if (key === "stars" && innerWidth <= 820) document.querySelectorAll(".slide")[page-2].scrollIntoView();
        else document.querySelector("[data-prev]").click();
      }));
    if (!offline) {
      row.append(link(t("學習地圖 ","Map ") + n + " / " + total,site("courses/"+id+"/#map")));
      row.append(link(t("我的作品","My project"),site("courses/"+id+"/#project")));
    }
    if (row.childElementCount) body.append(row);
    copyBlock(body,t("可以這樣問老師","Ask the instructor"),context + "\n" + word(ask));
    const prompt = t(
      "我正在學「"+context+"」。"+word(ask)+"\n我試過的步驟是［請補上］，現在看到［只寫現象或錯誤代碼］。請先問我一個釐清問題，再一次帶我做一個檢查，告訴我應該看到什麼。不要替我完成作業或捏造來源，也不要索取個資、病人資料或金鑰。",
      "I’m working on “"+context+"”. "+word(ask)+"\nI tried [add a step] and see [symptom or error code only]. Ask one clarifying question, then guide me through one check at a time and describe the expected result. Do not do the assignment, invent sources or request personal data, patient information or keys."
    );
    copyBlock(body,t("貼給 ChatGPT、Claude 或 Gemini","Ask ChatGPT, Claude or Gemini"),prompt);
    body.append(node("small",t("只會複製文字，不會傳送。請先補上方括號的內容，移除病人資料、個資和金鑰。","Copying sends nothing. Complete the brackets and remove personal information, patient data and keys before sharing.")));
    if (!offline && app.material) {
      downloads(body,key);
      body.append(link(t("回學習背包 →","My backpack →"),site("backpack/")));
    }
  };
})();
