// Build the printable instructor copy from the same timeline as the live presenter.
// Only the public, fixed course data is used. Learner notes are never included.
const fs = require("node:fs");
const { PDFDocument } = require("pdf-lib");

module.exports = async function script(browser, projector, en) {
  const l=(zh,eng)=>en?eng:zh;
  const {title,slides,levels,refs,sprites}=await projector.evaluate(() => {
    const {title,slides,levels,refs}=TcuClass.pixel.course;
    return {title,slides,levels,refs,sprites:levels.map((_,i)=>window.dotSprite(i))};
  });
  const esc=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const number=n=>String(n).padStart(2,"0");
  const span=(a,b)=>number(a)+":00–"+number(b)+":00";
  const speaker=l("講者手冊","Instructor guide");
  const goal=l(["看懂今天要準備什麼","選一條路，選好題目","六步設定，試跑一次","用同一題找、讀、核對","每週自動查，最後驗收","信件、差旅與其他練習"],
    ["See what we prepare","Pick a path and question","Six setup steps, one test","Find, read and check","Weekly search, final check","Inbox, travel and more"]);
  const pages=[];
  const sheet=(caption,content,cl="")=>pages.push(`<section class="sheet ${cl}">
    <header><b>DOT LAB　/　${speaker}</b><span>${esc(caption)}</span></header>
    <main>${content}</main>
    <footer><span>${esc(title)}　·　60 MIN</span><b>${number(pages.length+1)} / 16</b></footer></section>`);
  const heading=l("上台前的三件事","Three things to do before class");
  const before=[
    l("先開 HTML，按 S 開啟講者視窗，把它留在自己的螢幕。只投影簡報分頁。到第 1 頁按「開始計時」。","Open the HTML file and press S. Keep the presenter window on your own display. Share just the slide tab. Start the timer on slide 1."),
    l("方向鍵或簡報筆翻頁，F 全螢幕，M 開地圖。音效預設關閉。手機可滑動翻頁。允許彈出視窗，或用這份紙本講稿。","Use arrow keys or a clicker. F toggles fullscreen and M opens the map. Sound starts off. Swipe on phones. Allow the pop-up or keep this script nearby."),
    l("請備妥四頁講義。有 dot 和沒有 dot 的步驟都要示範。沒網路時用內建三篇筆記和示範數字，搜尋與帳號操作留到課後。","Have the four-page worksheet ready. Demonstrate both the dot and project paths. Offline, use the three sample notes and sample numbers, and leave searches and account steps for later.")
  ];
  sheet(l("控時表","Run of show"),
    `<h1>${esc(title)}</h1><p class="deck">${l("六關 · 28 頁 · 中英文版共用同一時間軸","Six levels · 28 slides · One timeline in both languages")}</p>
    <div class="run">${levels.map(([name],i)=>{
      const from=slides.findIndex(s=>s.stage===i);
      const to=slides.findLastIndex(s=>s.stage===i);
      return `<div>${sprites[i]}<b>${span(slides[from].start,slides[to].end)}</b><strong>${esc(name)}</strong><span>${goal[i]}</span><b>${number(from+1)}–${number(to+1)}</b></div>`;
    }).join("")}</div>
    <h2>${heading}</h2><ol>${before.map(x=>"<li>"+esc(x)+"</li>").join("")}</ol>
    <aside>${l("時間不夠時，保留第 8 到 14 頁的設定和試跑、第 18 頁文獻比較與第 19 頁查核。第 26 到 28 頁是加練，可以整段留到課後。","Short on time? Keep the setup and test on slides 8 to 14, the comparison on 18 and the claim check on 19. Slides 26 to 28 are extra practice and can wait until after class.")}</aside>`,"intro");
  function entry(s,i){
    return `<article><div class="metadata"><b>${number(i+1)}</b> ${span(s.start,s.end)}　·　${s.min} ${l("分鐘","min")} <span>LV.${number(s.stage+1)}　${levels[s.stage][0]}</span></div>
      <h2>${esc(s.title)}</h2>
      <aside><strong>${l("操作","Cue")}　</strong>${esc(s.cue)}</aside>
      <p>${esc(s.talk)}</p><p class="follow">${esc(s.debrief)}</p>
    </article>`;
  }
  for (let i=0;i<slides.length;i+=2)
    sheet(l("投影片 ","Slides ")+number(i+1)+" / "+number(i+2),entry(slides[i],i)+entry(slides[i+1],i+1),"script");
  const group=(label,keys)=>`<h2>${label}</h2><div class="links">${keys.map(k=>`<a href="${esc(refs[k][1])}">${esc(refs[k][0])} ↗</a>`).join("")}</div>`;
  sheet(l("來源與更新","Sources and updates"),
    `<h1>${l("授課前再查一次","Recheck before teaching")}</h1>
    <aside>${l("dot、專案、排程的步驟和榜單在 2026-12-24 查過官方說明，Duet、Grok 和 Muse 的方案整理於 2026-12-11。上課當天請用自己的帳號再走一次入口和按鈕名稱。以下連結須連網。","Steps for dot, projects and scheduling, and the leaderboard, were checked on 24 Dec 2026. Plans for Duet, Grok and Muse date from 11 Dec 2026. Walk through the buttons with your own account on the teaching day. The links below need internet access.")}</aside>
    ${group(l("產品與評比","Products and benchmark"),["dot","entry","projects","files","schedule","plans","work","duet","grok","muse","eval"])}
    ${group(l("公開研究與工具","Papers and tools"),["concept","origin","zh","student","tw","pub","zol","max","methods"])}
    ${group(l("撰寫與投稿","Reporting and submission"),["equator","ethics","journal"])}
    <h2>${l("下課前","Before leaving")}</h2>
    <p>${l("用「課堂成果」下載手冊和備份，再確認檔案能讀取。教室共用電腦請清除課堂紀錄和個人下載。學員不必登入，也能完成本機練習。","Download the manual and backup from Results. Check the files before clearing class records and personal downloads on a shared device. Local practice requires no login.")}</p>`,"references");
  const pdf=await browser.newPage({viewport:{width:960,height:1250}});
  await pdf.emulateMedia({media:"print"});
  await pdf.setContent(`<!doctype html><html lang="${en?"en":"zh-Hant"}"><meta charset="UTF-8">
    <title>${esc(title)} · ${speaker}</title><style>
    @page{size:A4;margin:0}
    *{box-sizing:border-box;print-color-adjust:exact}
    body{margin:0;font:${en?"12pt/1.46 Arial":"12.3pt/1.63 'Noto Sans CJK TC'"},'Noto Sans CJK TC',sans-serif;color:#182042}
    section{width:210mm;height:296.8mm;padding:12mm 16mm 10mm;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:5.5mm;break-after:page}
    section:last-of-type{break-after:auto}
    header,footer,.metadata{display:flex;align-items:center;justify-content:space-between;gap:3mm}
    header{color:white;background:#17153f;border-left:3mm solid #47dfbd;font-size:10.5pt;padding:2.6mm 4mm}
    header b{letter-spacing:.06em}
    footer{border-top:.4mm solid #9fa5c8;padding-top:2.3mm;color:#535b79;font-size:9.3pt}
    .metadata{justify-content:start;font:700 10.4pt 'Liberation Mono','Noto Sans CJK TC',monospace;color:#185959}
    .metadata b{padding:1.2mm 2mm;background:#30268d;color:white;font-size:12pt}
    .metadata span{margin-left:auto;color:#43359b}
    article{min-height:0}article+article{border-top:.45mm dashed #9fa5c8;padding-top:5.6mm}
    .script main{display:flex;flex-direction:column;justify-content:space-evenly;gap:5mm}
    h1,h2{color:#21174d;line-height:1.21;letter-spacing:-.02em}
    h1{font-size:24pt;margin:2mm 0 3mm}h2{font-size:17pt;margin:2.1mm 0}
    p{margin:2.2mm 0 0;text-wrap:pretty}
    aside{padding:2.4mm 3.6mm;background:#f1efff;font-size:.94em;border-left:1.35mm solid #6d5eb5}
    aside strong{color:#362377}
    p.follow{color:#00524e;border-left:1.1mm solid #53ccb6;padding-left:3.2mm}
    .run{margin:5mm 0 8mm}
    .run div{display:grid;grid-template-columns:14mm 36mm 42mm auto 15mm;align-items:center;gap:2.5mm;border-bottom:.35mm solid #c9c7e1;min-height:16.7mm;font-size:10.8pt}
    .run b{font:700 10.7pt 'Liberation Mono',monospace;color:#403785}.run svg{width:13mm;background:#211c53}
    .deck{font-size:13.5pt;color:#225654}ol{padding-inline-start:6mm}li{margin:2mm 0}
    .links{display:grid;grid-template-columns:1fr 1fr;gap:3mm}
    a{display:block;color:#26605a;font-size:10.4pt;text-decoration:underline;text-underline-offset:2px}
    .references h2{font-size:15.8pt;margin-top:7mm}
    </style><body>${pages.join("")}</body></html>`);
  const fit = await pdf.evaluate(async()=>{
    await document.fonts.ready;
    const bad=[];
    for(const [i,main] of [...document.querySelectorAll("main")].entries()){
      let size=parseFloat(getComputedStyle(main).fontSize);
      const exceeds=()=>main.scrollHeight>main.clientHeight+1||[...main.children].some((el,j)=>el.getBoundingClientRect().bottom > (main.children[j+1]||main.parentElement.querySelector("footer")).getBoundingClientRect().top);
      for(let j=0;j<8&&exceeds();j++)main.style.fontSize=(size-=.28)+"px";
      if(exceeds()||size<13)bad.push(i+1);
    }
    return bad;
  });
  if(fit.length)throw Error("Script overflows on "+fit);
  const bytes=await pdf.pdf({preferCSSPageSize:true,printBackground:true,tagged:true});
  if((await PDFDocument.load(bytes)).getPageCount()!==pages.length)throw Error("Unexpected instructor PDF page count");
  fs.mkdirSync("speaker-scripts",{recursive:true}); // In .gitignore. Never published.
  const path="speaker-scripts/dot-script"+(en?"-en":"");
  fs.writeFileSync(path+".pdf",bytes);
  fs.writeFileSync(path+".md",await projector.evaluate(()=>TcuClass.pixel.transcript())+"\n");
  await pdf.close();
  console.log("Instructor notes · "+pages.length+" pages → "+path+".pdf / .md");
};
