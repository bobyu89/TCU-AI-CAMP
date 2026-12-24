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
      #view .row,#view .modes,#view .map3d button,#view .side .ownRule,#view .ticks{display:none!important}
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
  if ([14,15,19].includes(n))choose("reveal","");
  if (n===7||n===20)choose("answer",1);
  // Reuse the labels and responses from each live tab before simplifying the print copy.
  function tabs(){
    return [...root.querySelectorAll('.modes [data-px="pick"]')].map((btn,i)=>{
      const name=btn.textContent;
      choose("pick",i);
      const active=find(".changed");
      const summary=active.querySelector("p")?.textContent||active.textContent;
      return [name,summary,active.querySelector("h3")?.textContent];
    });
  }
  if(n===3){
    const pair=tabs(), insight=find(".insight").textContent;
    find(".story section").innerHTML=pair.map(([name,text,title])=>heading(name+"　"+title)+"<p>"+text+"</p>").join("<br>")+p(insight);
  }
  if(n===5){
    const names=[...root.querySelectorAll(".modes button")].slice(0,3).map(b=>b.textContent);
    const ranks=names.map((name,i)=>{
      choose("pick",i);
      return name+" "+find(".focus b").textContent;
    });
    choose("pick",0);
    find(".scores").insertAdjacentHTML("afterbegin",heading("dot　·　"+ranks.join("　/　")));
  }
  if(n===6||n===23){
    const choices=tabs().map(([name,text,title])=>[name,title?title+" "+text:text]);
    find(".story section").innerHTML=list(choices);
  }
  if(find(".setup")){
    // Print both paths side by side. The live page shows one at a time.
    const ways=["dot","project"].map(way=>{
      choose("route",way);
      return [...root.querySelectorAll(".do>div")].map(row=>{
        const copy=row.querySelector("dd").cloneNode(true);
        copy.querySelectorAll(".quick").forEach(el=>el.remove());
        return [row.querySelector("dt").textContent,copy.textContent.trim()];
      });
    });
    const labels=[...new Set(ways.flat().map(([label])=>label))].sort((x,y)=>{
      const order=ways[1].map(([label])=>label);
      return order.indexOf(x)-order.indexOf(y);
    });
    const cell=(way,label)=>way.find(([name])=>name===label)?.[1]||"—";
    find(".play").innerHTML='<div class="paths both"><table><thead><tr><th></th><th>dot</th><th>'+l("ChatGPT 專案","ChatGPT project")+'</th></tr></thead><tbody>'+
      labels.map(label=>'<tr><th>'+label+'</th><td>'+cell(ways[0],label)+'</td><td>'+cell(ways[1],label)+'</td></tr>').join('')+'</tbody></table>'+
      p(l("要貼的文字都在 HTML 版這一頁，按「複製」就有。","The text to paste is on this slide in the HTML version. Select the Copy button."))+'</div>';
  }
  if(n===16)find(".search-lab section").insertAdjacentHTML("beforeend",p(l("到 PubMed 看結果，再回來按「存入週報」。後面的指令會用到這組關鍵字。","Check the results in PubMed, then select Use in brief. Later prompts use these keywords.")));
  if(n===18){
    const rows=tabs().map(([year,text])=>[year,text]);
    find(".play").innerHTML='<div class="evidence"><section>'+list(rows)+'</section><section>'+
      heading(l("我的解讀","Interpretation"))+l("原版和中文版的題數不同，報告時要跟著版本寫，也要交代刪了哪些題。","Report each count with its version and say which items were removed.")+
      p(l("概念、原版與中文版　PMID 42433428、40414799、42661199","PMIDs 42433428, 40414799, 42661199"))+'</section></div>';
  }
  if(n===24){
    const items=[...root.querySelectorAll(".results [data-go]")].map(b=>b.textContent.replace(/^(✓ |回去做：|Go back: )/,""));
    find(".play").innerHTML='<div class="story"><ol class="review-list">'+items.map((label,i)=>'<li><b>0'+(i+1)+'</b>'+label+'</li>').join("")+'</ol><div class="cover-level">'+window.dotSprite(4)+'</div></div>';
  }
  if(n===25)find(".story section").insertAdjacentHTML("beforeend",p(l("手冊、備份和你的助理指令，都在 HTML 版第 25 頁下載。","Download the manual, the backup and your instructions on slide 25 of the HTML version.")));
  if(n===26){
    const text=find("textarea").value;
    find(".story section").innerHTML=list([
      [l("中午前","By noon"),l("先回覆系辦的口試邀請。","Respond to the department’s defense invitation first.")],
      [l("本週日","By Sunday"),l("到學會官網核對報名資訊。","Verify registration on the society website.")],
      [l("可疑要求","Suspicious"),l("不要依照信件要求轉寄通訊錄。","Ignore a request to forward contacts.")]
    ])+p(l("草稿　","Draft　")+text);
  }
  if(n===27)find(".story section").insertAdjacentHTML("beforeend",p(l("住三晚的話，合計 NT$37,500，超出 NT$1,500。","Three nights bring the total to NT$37,500, over budget by NT$1,500.")));
  if(n===28){
    const rows=tabs().map(([name,,title])=>[name,title]);
    choose("pick",0);
    find(".extras section").innerHTML=list(rows).replace("class=\"proof\"","class=\"proof\" style=\"gap:.42em;font-size:.88em\"");
  }
  find(".meta").insertAdjacentHTML("afterbegin",window.dotSprite(s.stage));
};
