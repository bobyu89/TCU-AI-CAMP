// The companion window is driven by the projector. No account, server, socket or iframe.
window.dotPresenter = function (course, L, navigate, current, fallback) {
  let win, timer, lastSlide=-1, bank=0, runAt=null;
  const elapsed=()=>bank + (runAt===null ? 0 : performance.now()-runAt);
  const stamp=n=>String(n).padStart(2,'0');
  const clock=sec=>stamp(Math.floor(sec/60))+":"+stamp(sec%60);
  const running=()=>runAt!==null;
  function get(id){return win.document.getElementById(id)}
  function tick() {
    if (!win || win.closed) { clearInterval(timer); return; }
    const sec=Math.floor(elapsed()/1000), left=3600-sec;
    get("time").textContent=(left<0?"+":"")+clock(Math.abs(left));
    const pageLeft=course.slides[current()].end*60-sec;
    get("pace").textContent=(pageLeft<0?L("超出進度 ","Behind by "):L("這頁預定結束前還有 ","Until slide cutoff "))+clock(Math.abs(pageLeft));
    get("time").style.color=left<=300?"#ff9e96":"#78ffda";
    get("toggle").textContent=running()?L("暫停","Pause"):elapsed()>0?L("繼續","Resume"):L("開始計時","Start timer");
  }
  function sync(){
    if (!win || win.closed) return;
    const i=current(),s=course.slides[i];
    get("position").textContent=stamp(i+1)+" / "+course.slides.length+"     "+clock(s.start*60)+"–"+clock(s.end*60);
    get("title").textContent=s.title;
    get("voice").textContent=s.talk;
    get("debrief").textContent=s.debrief;
    get("cue").textContent=s.cue;
    get("nextTitle").textContent=course.slides[i+1]?.title||L("完成","Done");
    get("prev").disabled=i===0;get("next").disabled=i===course.slides.length-1;
    if(i!==lastSlide)win.document.querySelector('article').scrollTop=0;
    lastSlide=i;
    tick();
  }
  function open(){
    if (win && !win.closed){win.focus();sync();return}
    win=window.open("","_blank","popup,width=1060,height=780");
    if(!win)return fallback();
    const doc=win.document;
    doc.documentElement.lang=L("zh-Hant","en");
    doc.title=L("dot 講者視窗","dot presenter");
    doc.head.innerHTML=`<meta name="viewport" content="width=device-width,initial-scale=1"><style>
      *{box-sizing:border-box}body{margin:0;padding:20px;background:#10112e;color:#fff8db;font:18px/1.55 system-ui,sans-serif;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:18px;height:100dvh}
      header,footer{display:flex;align-items:center;gap:12px;flex-wrap:wrap}div{flex:1}b{white-space:pre;color:#75fcd9;font:700 17px/1.6 monospace}
      #time{font:bold 38px monospace}h1{font-size:1.42em;line-height:1.25;margin:0 0 10px}
      article{overflow:auto;font-size:clamp(20px,2.45vw,32px);padding-right:8px}
      #debrief{color:#bcfff3;border-top:2px solid #545395;padding-top:.65em}#voice{margin:.7em 0;color:#fff}aside{padding:12px 16px;background:#2a285d;border-left:6px solid #ffda65;color:#ffe897;font-size:.83em}
      button{background:#282a5b;font:bold 16px system-ui;color:#f9f6ff;min-height:44px;padding:6px 12px;border:2px solid #6663a1;cursor:pointer}
      #next,#toggle{background:#67e5ca;color:#141339}button:disabled{opacity:.45}#nextTitle{display:block}
      @media(max-width:620px){body{padding:10px;font-size:15px}#time{font-size:28px}header,footer{gap:5px}footer div,header div{flex-basis:100%}}
    </style>`;
    doc.body.innerHTML=`<header><div><b id="position"></b><br><span id="pace"></span></div><strong id="time"></strong><button id="toggle"></button><button id="reset">${L("重設","Reset")}</button><button id="less">A−</button><button id="more">A+</button></header>
    <article><h1 id="title"></h1><aside id="cue"></aside><p id="voice"></p><p id="debrief"></p></article>
    <footer><div><b>${L("下一頁","Up next")}</b><span id="nextTitle"></span></div><button id="prev">${L("上一頁","Back")}</button><button id="next">${L("下一頁","Next")}</button></footer>`;
    get("toggle").onclick=()=>{if(running()){bank=elapsed();runAt=null}else runAt=performance.now();tick()};
    get("reset").onclick=()=>{bank=0;runAt=null;tick()};
    get("prev").onclick=()=>navigate(current()-1);
    get("next").onclick=()=>navigate(current()+1);
    for(const [id,step] of [["more",2],["less",-2]])get(id).onclick=()=>{
      const a=doc.querySelector("article");
      a.style.fontSize=Math.min(52,Math.max(16,parseFloat(win.getComputedStyle(a).fontSize)+step))+"px";
    };
    win.addEventListener("keydown",e=>{
      if(["ArrowRight","PageDown","ArrowLeft","PageUp"].includes(e.key)){
        e.preventDefault();navigate(current()+(["ArrowRight","PageDown"].includes(e.key)?1:-1));
      }
    });
    clearInterval(timer);timer=setInterval(tick,500);sync();
  }
  addEventListener("pagehide",()=>{clearInterval(timer);if(win&&!win.closed)win.close()});
  return {open,sync};
};
