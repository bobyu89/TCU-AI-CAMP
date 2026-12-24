// npm run package:dot. Combine the independently downloadable course files
// and a local launcher. It contains the script, so it stays in speaker-scripts/,
// which git ignores. Never write it to dist/ or public/.
const JSZip = require("jszip");
const path=require('node:path'),fs=require('node:fs');
global.window=global;
const src='public/class/pixel/';
require(path.resolve(src+'lesson.js'));require(path.resolve(src+'robot.js'));
const zh=pixelLesson(false),en=pixelLesson(true);
const asset=(name,mime)=>'data:'+mime+';base64,'+fs.readFileSync(src+name).toString('base64');
const link=(href,title)=>`<a href="${href}">${title}</a>`;
const launch=(dir,txt)=>`<div class="launch">
<a class="start" href="${dir}/START.html">▶　${txt[0]}</a>
<div class="links">${["script.pdf","script.md","worksheet.pdf","slides.pdf","slides.pptx"].map((f,i)=>link(dir+'/'+f,txt[i+1])).join('')}</div></div>`;
const content=`<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DOT LAB · 研究 AI Agent / Research AI agent</title><style>
@font-face{font-family:Pixel;src:url(${asset("fusion.woff2","font/woff2")}) format("woff2")}
*{box-sizing:border-box}body{margin:0;background:#0b092a;color:#faf5e7;font:16px/1.5 system-ui,'Noto Sans CJK TC',sans-serif}
main{width:min(100%,1200px);margin:auto;padding:25px 30px;--aqua:#72f7d4;--gold:#ffe265}
header{height:345px;position:relative;overflow:hidden;background:linear-gradient(90deg,#0e0b37e8 2%,#0e0b3795 33%,transparent 74%),url(${asset("lab.webp","image/webp")}) center 54%/cover;image-rendering:pixelated;border-bottom:4px solid var(--aqua);display:flex;align-items:center}
.title{margin-left:5%;position:relative;z-index:1}.title small{font:bold 15px monospace;letter-spacing:.12em;color:var(--aqua)}
h1{font:normal clamp(34px,5.1vw,66px)/1.08 Pixel,monospace;margin:22px 0 13px;text-shadow:3px 4px #362778}
em{color:var(--gold);font-style:normal}.title p{font:normal clamp(15px,2.3vw,29px) Pixel,monospace;text-shadow:1px 2px #1b134c}
#robot{width:min(18vw,198px);position:absolute;left:60%;top:12%;filter:drop-shadow(0 0 18px #91fbdf60);animation:float 3s steps(14) infinite alternate;rotate:-6deg}
@keyframes float{to{transform:translateY(13px)}}@media(prefers-reduced-motion:reduce){#robot{animation:none}}
.chapters{display:grid;grid-template-columns:repeat(6,1fr);border-bottom:1px solid #514880;padding:12px 0 17px}
button{background:transparent;color:#f5f0ff;text-align:center;border:0;padding:0 0 6px;font:normal 17px/1.4 Pixel,monospace;cursor:pointer}
button span,button b{display:block;font-size:14px;color:#bdb5ee}button b{font-size:17px;color:var(--gold)}
button svg{display:block;width:74px;margin:0 auto 3px}button:hover,button[aria-pressed=true]{background:#201b4e;color:var(--aqua)}
a,button{touch-action:manipulation}a{color:#ddd9fa;text-underline-offset:4px}
a:focus-visible,button:focus-visible{outline:3px solid var(--gold)}
.launch{display:grid;grid-template-columns:30% 1fr;align-items:center;gap:3%;margin-top:19px}
.start{display:block;background:var(--aqua);color:#111138;box-shadow:0 4px #228d9a;text-decoration:none;font:23px/1.6 Pixel,monospace;padding:9px 18px}
.start:hover{background:#fff29c}.links{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.75em;font-size:16px}
aside{border-top:1px solid #514880;margin-top:26px;padding:18px 0 4px;color:#d3cffa;font-size:15px}aside p{margin:0 0 .5em}kbd{font:bold 16px monospace;color:var(--gold)}
@media(max-width:790px){main{padding:13px}header{height:290px;background-position:65% 55%}h1{font-size:7vw}.title{margin-left:4%}.title p{width:62%;line-height:1.3}.title small{font-size:11px}#robot{left:63%;top:26%;width:30vw}.chapters{grid-template-columns:repeat(3,1fr)}.launch{display:block}.links{justify-content:start;gap:12px 22px;padding-top:16px}.start{font-size:21px}.links a{font-size:15px}.chapters button{font-size:16px}button svg{width:55px}button span{font-size:13px}}
</style></head>
<body><main>
<header><div class="title"><small>DOT LAB　/　60 MIN　/　28 SLIDES</small>
<h1>用 <em>dot</em> 打造你的<br>研究 <em>AI Agent</em></h1><p lang="en">Build your research AI agent with dot</p></div><div id="robot">${dotSprite(0)}</div></header>
<nav class="chapters" aria-label="裝備預覽 / Equipment preview">${zh.levels.map(([a],i)=>`<button aria-pressed="${i===0}">${dotSprite(i)}<b>LV.0${i+1}　${['00–05','05–12','12–33','33–45','45–56','56–60'][i]}</b>${a}<span lang="en">${en.levels[i][0]}</span></button>`).join("")}</nav>
${launch('zh-Hant',['開啟中文簡報','講稿 PDF','講稿 Markdown','學員講義','投影片 PDF','PowerPoint'])}
${launch('en',['Start in English','Script PDF','Script Markdown','Worksheet','Slides PDF','PowerPoint'])}
<aside>
<p><kbd>S</kbd> 講者視窗　<kbd>F</kbd> 全螢幕　<kbd>M</kbd> 六關地圖　<kbd>←　→</kbd> 翻頁　｜　只分享簡報分頁，講者視窗留在自己的螢幕。</p>
<p lang="en"><kbd>S</kbd> Presenter　 <kbd>F</kbd> Fullscreen　 <kbd>M</kbd> Map　 <kbd>←　→</kbd> Navigate　 ·　 Share only the slide tab.</p>
<p>各語言的 practice 資料夾附練習檔。dot、專案、排程與評比在 2026-12-24 查過，其他產品的方案整理於 2026-12-11。</p>
<p lang="en">Each language folder contains practice files. dot, projects, scheduling and the benchmark were checked on 24 Dec 2026. Other product plans date from 11 Dec 2026.</p>
</aside></main><script>
const bots=document.querySelectorAll(".chapters button");
bots.forEach(b=>b.onclick=()=>{
 bots.forEach(el=>el.setAttribute("aria-pressed",el===b?"true":"false"));
 document.getElementById("robot").replaceChildren(b.querySelector("svg").cloneNode(true));
});
</script></body></html>`;

async function pack(){
  const decks="public/files/course-decks/";
  const kit=await JSZip.loadAsync(fs.readFileSync(decks+"dot-student-kit.zip"),{checkCRC32:true});
  const put=(name,data)=>kit.file(name,data,{date:new Date("2026-12-11T00:00:00Z"),createFolders:false});
  put("index.html",content);
  for(const [lang,suffix] of [["zh-Hant",""],["en","-en"]]){
    const lesson=await kit.file(lang+"/START.html").async("nodebuffer");
    const built=fs.readFileSync("dist/downloads/robot"+suffix+".html");
    if(!lesson.equals(built))throw Error("Student archive is stale. Run npm run export:decks -- robot.");
    for(const ext of ["pdf","md"])put(lang+"/script."+ext,fs.readFileSync("speaker-scripts/dot-script"+suffix+"."+ext));
    for(const ext of ["pdf","pptx"])put(lang+"/slides."+ext,fs.readFileSync(decks+"robot"+suffix+"."+ext));
    put(lang+"/worksheet.pdf",fs.readFileSync("public/class/dot-handout"+suffix+".pdf"));
  }
  for(const [,name] of content.matchAll(/href="([^"]+)"/g)){
    if(!kit.file(name))throw Error("Missing teacher file "+name);
  }
  const dest="speaker-scripts/dot-workshop-60.zip";
  const bytes=await kit.generateAsync({type:"nodebuffer",compression:"DEFLATE",compressionOptions:{level:7}});
  fs.writeFileSync(dest,bytes);
  console.log("Bilingual teacher archive → "+dest);
}
pack().catch(error=>{console.error(error);process.exitCode=1});
