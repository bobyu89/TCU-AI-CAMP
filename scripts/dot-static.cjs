// Run in the clean projector tab only. Turn interactive states into worked examples
// for the PDF and PPTX, while keeping the live HTML untouched.
module.exports=function staticSlide(n) {
  const {course}=TcuClass.pixel;
  const s=course.slides[n-1];
  const en=document.documentElement.lang.startsWith("en"),l=(zh,eng)=>en?eng:zh;
  const root=document.querySelector("#view");
  const find=q=>root.querySelector(q);
  const choose=(k,index)=>find('[data-px="'+k+'"][data-id="'+index+'"]')?.click();
  const heading=t=>'<h3>'+t+'</h3>';
  const p=t=>'<p class="cue-line">'+t+'</p>';
  const list=items=>'<ol class="proof">'+items.map(([label,text])=>'<li><b>'+label+'</b><span>'+text+'</span></li>').join('')+'</ol>';
  if(n===1) {
    const style=document.createElement("style");
    style.textContent=`html.pixel.exporting {
      #view .meta{margin-bottom:.55em}
      #view .meta .bot{width:2.2em;margin-right:-.55em}
      #view .row,#view .modes,#view .map3d button,#view .ticks{display:none!important}
      #view .cue-line{border-left:4px solid #68f7cf;padding-left:.8em;margin-top:1em;color:#90f5e0}
      #view .proof{list-style:none;padding:0;display:grid;gap:.95em;font-size:.98em}
      #view .proof li{display:grid;gap:.7em;align-items:baseline;grid-template-columns:27% 1fr;border-bottom:1px solid var(--line);padding-bottom:.65em}
      #view .proof li:last-child{border:none}
      #view .proof b{color:var(--gold)}
      #view .play .story>.scene{width:min(100%,29.6vw)}
      #view .screen .meta button{font-size:1.08em}
      #view .audit strong{font-size:1.15em}
      #view .audit>div{display:flex;gap:1.2em}
      #view .audit .verdict{color:var(--gold)}
      #view .review-list{margin:0;padding:0;display:grid;gap:.63em;list-style:none;}
      #view .review-list li{display:flex;align-items:baseline;gap:1.1em}
      #view .review-list b{font: .88em DotStart,monospace;color:var(--gold)}
      #view .cover-level{width:20vw;display:block;margin:auto}
      #view .link-copy{color:var(--gold);font:1em monospace}
    }`;
    document.head.append(style);
    return;
  }
  if (n===7||n===22)choose("reveal","");
  if ([2,9,13].includes(n))choose("pick",1);
  if (n===3||n===25)choose("answer",1);
  if (n===12)choose("answer",2);
  // Reuse the labels and responses from each live tab before simplifying the print copy.
  function tabs(){
    return [...root.querySelectorAll(".modes button")].map((btn,i)=>{
      const name=btn.textContent;
      choose("pick",i);
      const active=find(".changed");
      const summary=active.querySelector("p")?.textContent||active.textContent;
      return [name,summary,active.querySelector("h3")?.textContent];
    });
  }
  if(n===2){
    const pair=tabs();
    find(".story section").innerHTML=pair.map(([,text,title])=>heading(title)+"<p>"+text+"</p>").join("<br>")+p(l("誰負責下一步？在哪一步要等你同意？","Who acts next? Which step needs your approval?"));
  }
  if(n===4){
    const rows=tabs().map(([,text,title])=>[title.split("　")[0],text]);
    const date=find("small").outerHTML;
    find(".story section").innerHTML=list(rows)+date;
  }
  if(n===6){
    const names=[...root.querySelectorAll(".modes button")].map(b=>b.textContent);
    const ranks=names.map((name,i)=>{
      choose("pick",i);
      return name+" "+find(".focus b").textContent;
    });
    choose("pick",0);
    find(".scores").insertAdjacentHTML("afterbegin",heading("dot　·　"+ranks.join("　/　")));
  }
  if(n===8)find(".story section").insertAdjacentHTML("beforeend",p(l("沒有 dot 權限時，建立 ChatGPT 專案，存入固定指示，手動執行任務。","Without dot access, save standing instructions in a ChatGPT Project and run tasks manually.")));
  if(n===9)find(".changed").innerHTML=p(l("把「只找量表」放在本次任務。換題時，確認這條限制沒有延續。","Keep “only scales” in this task. On a new topic, check that the restriction has expired."));
  if(n===10){
    const choices=tabs();
    find(".story section").innerHTML=list(choices)+p(l("在 Apps 核對帳號與權限。試跑後移除不用的連線。","Check the account and permissions in Apps. Revoke unused connections after testing."));
  }
  if(n===11)find(".story section").insertAdjacentHTML("beforeend",p(l("製圖時提供確認過的變項和標籤。只估計關聯時，使用沒有箭頭的線。","Supply verified variables and labels for figures. Use an undirected line to represent an association.")));
  if(n===13){
    const result=find(".changed").innerHTML;
    choose("pick",0);
    find(".changed").insertAdjacentHTML("beforeend","<br>"+result);
  }
  if(n===14){
    const text=find("textarea").value;
    find(".story section").innerHTML=list([
      [l("中午前","By noon"),l("先回覆系辦的口試邀請。","Respond to the department’s defense invitation first.")],
      [l("本週日","By Sunday"),l("到學會官網核對報名資訊。","Verify registration on the society website.")],
      [l("可疑要求","Suspicious"),l("不要依照信件要求轉寄通訊錄。","Ignore a request to forward contacts.")]
    ])+p(l("草稿　","Draft　")+text);
  }
  if(n===15)find(".story section").insertAdjacentHTML("beforeend",p(l("若住三晚，合計 NT$37,500，超出 NT$1,500。","Three nights bring the total to NT$37,500, over budget by NT$1,500.")));
  if(n===16){
    const choices=tabs();
    find(".story section").innerHTML=list(choices)+p(l("把對象、問題、納入和排除條件寫進研究者檔案，再請 dot 重述。","Specify population, question, inclusion and exclusion. Ask dot to restate your scope."));
  }
  if(n===17){
    find(".search-lab .muted").remove();
    find(".search-lab section").insertAdjacentHTML("beforeend",p(l("記錄搜尋日期、篩選條件和命中數。用 NBIB 或 RIS 匯入 Zotero，再依 PMID 去重。","Log date, filters and hits. Import NBIB or RIS into Zotero and deduplicate by PMID.")));
  }
  if(n===18){
    const rows=tabs().map(([year,text])=>[year,text]);
    find(".play").innerHTML='<div class="evidence"><section>'+list(rows)+'</section><section>'+
      heading(l("我的解讀","Interpretation"))+l("開發和驗證回答不同問題，題數要跟著研究階段報告。","Development and validation answer different questions. Report each count with its phase.")+
      p(l("概念分析、開發與驗證　PMID 24404898、33625161、36385269","Concept, development and validation　PMIDs 24404898, 33625161, 36385269"))+'</section></div>';
  }
  if(n===19){
    const rows=tabs().map(([name,,question])=>[name,question]);
    choose("pick",1);
    find(".methods section").innerHTML=list(rows)+p(l("右圖以導師支持為例。橫斷研究只能估計關聯。","The diagram shows mentoring as an example. A cross-sectional design can estimate an association."));
  }
  if(n===20){
    const choices=tabs();
    find(".story section").innerHTML=list([[l("收案前","Before entry"),l("確認收案條件、同意、退出方式和倫理審查。","Confirm eligibility, consent, withdrawal and ethics review.")],choices[1],[choices[2][0],l("姓名、病房和精確到職日與本例無關。","Name, ward and exact hire date are unnecessary here.")]]);
  }
  if(n===21){
    find(".play section").insertAdjacentHTML("beforeend",p(l("誤把缺值當成零，平均數就會變成 12 ÷ 5 ＝ 2.4 個月。","Filling the missing value with zero changes the mean to 12 ÷ 5 = 2.4 months.")));
  }
  if(n===22){
    [...root.querySelectorAll(".audit>div")].forEach((row,i)=>{
      const label=row.querySelector('[data-ix="'+i+'"]').textContent;
      row.insertAdjacentHTML("beforeend",'<span class="verdict">'+label+'</span>');
    });
  }
  if(n===23||n===26){
    const choices=tabs().map(([name,text,title])=>[name,n===23&&title?title+" "+text:text]);
    find(".story section").innerHTML=list(choices);
  }
  if(n===27){
    const items=[...root.querySelectorAll(".results [data-go]")].map(b=>b.textContent.slice(2));
    find(".play").innerHTML='<div class="story"><ol class="review-list">'+items.map((label,i)=>'<li><b>0'+(i+1)+'</b>'+label+'</li>').join("")+'</ol><div class="cover-level">'+window.dotSprite(5)+'</div></div>';
  }
  if(n===28)find(".story section").insertAdjacentHTML("beforeend",p(l("在 HTML 版第 28 頁匯出「我的 dot 指令」。先核對設定，再輸入「試查」。","Export My dot instructions on slide 28 in the HTML version. Check the settings before asking for a trial.")));
  find(".meta").insertAdjacentHTML("afterbegin",window.dotSprite(s.stage));
};
