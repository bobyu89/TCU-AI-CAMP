// Layouts share a single set of exercises, translations and speaker notes.
const book=$('book'),modal=$('modal')
book.style.setProperty("--hero","url("+images.hero+")")
const logo='<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 16Q15 2 30 4Q29 13 18 13Q17 6 6 6Q6 14 18 14"/><rect x="3" y="15" width="30" height="17" rx="8"/><path stroke-width="4" d="M13 23v2m10-2v2"/></svg>'
const sheetNumbers=[9,12,13,18,19,35,36,37,38,41,42,43]
const wideNumbers=[10,21,45]
const openingNumbers=[2,6,11,15,25,31,34,48]
const chapterStart=[1,6,15,25,32,35,46]
const chapterTitle=i=>lesson.chapters[i][lang]
const subheadings=()=>[
 '','研究生的書桌','線索不見了','閱讀留下的紀錄','明天的我',
 '走進圖書館','從文章到參考文獻','先查授權條件','收藏一篇文章','文獻工具比較','我的選擇','安裝 Zotero','用 DOI 加入書目','翻開原文',
 '把想法寫下來','第一本筆記','主題交集','安裝 Obsidian','記住資料夾位置','Markdown 入門','Markdown 練習','標籤與連結','整理閱讀筆記','趁我還記得',
 '我的研究故事','一週閱讀紀錄','讀過以後','補上一個細節','回頭找交集','查核 AI 初稿','機器人的工作間',
 '重複的工作','分派工作','走一次閱讀流程',
 '下載外掛','安裝外掛','設定精靈','筆記位置','核對路徑','資料與隱私','開始前的檢查','第一次同步','驗收筆記','保留自己的想法','加練 AI 筆記',
 '又過了一個月','帶著問題讀下一篇','森林裡的未來研究室'
]
const enSub=['','At the reading desk','A missing clue','Reading history','A note for tomorrow',
 'Inside the library','Citing a paper','Check your license','Saving an article','Reference managers','Choosing a tool','Zotero setup','Import by DOI','Reading the source',
 'Capture a thought','Your first vault','Shared topics','Obsidian setup','A folder address','Markdown basics','Markdown practice','Tags and links','Design a note','While it’s fresh',
 'My reading habits','A week of reading','After translation','One more detail','Finding overlap','Checking AI drafts','The robot’s workbench',
 'Repetitive work','Assign the jobs','Follow the note',
 'Get the plugin','Installation','The setup wizard','Note destination','Check the path','Privacy','Before you sync','Your first sync','Check the note','Protect your writing','Optional AI exercise',
 'One month later','Your next paper','The Forest Research Lab']
function kicker(n){
 const c=byNum(n).chapter
 const k=n===1?T('森林裡的未來研究室','The Forest Research Lab'):pad(c+1)+(c===5?' / '+pad(n-34):'')+'　'+(lang?enSub:subheadings())[n-1]
 return `<div class="kicker">${k}</div>`
}
function cover(){
 const [main,sub]=words(1).title.split('~')
 let stars=Array.from({length:18},(_,i)=>`<i style="left:${2+i*43%94}%;top:${14+i*17%83}%;animation-delay:-${(i*1.7%7).toFixed(1)}s"></i>`).join('')
 return `<div class="glints" aria-hidden="true">${stars}</div><div class="covercopy">${kicker(1)}<h1>${main}<br><span>${sub}</span></h1><p class="sub">${words(1).body}</p>${paper?`<p class="toolsLine">Zotero　×　Obsidian　×　ZotMax</p>`:btn('go',T('走進研究室','Enter the lab')+icon('forward'),'btn gold',2)}</div>`
}
function story(n){
 const later=state.flips[2]&&!paper
 return `<div class="timeline"><div class="day"><b>${later?T('11 月 8 日','8 Nov'):T('10 月 8 日','8 Oct')}</b><span>${later?T('只記得一個中文詞','One word left'):T('剛讀完一篇回顧文章','Just finished a review')}</span></div>${paper?hand(T('一個月後，哪一篇提過瑜伽？','A month later, which paper mentioned yoga?')):btn('turn',(later?T('一起找那句話','Find that line'):T('翻到一個月後','A month later'))+icon('forward'))}</div>`
}
function cap(n){
 const labels={
 12:['Windows','macOS'],13:choose(['魔術棒','Identifier'],['書目清單','Record list']),
 18:['Windows','macOS',T('第一次開啟','Welcome')],19:choose(['建立新庫','Create'],['開啟筆記庫','Vault view']),
 36:choose(['工具','Tools'],['齒輪','Gear'],['選檔','File'],['確認','Check']),
 38:choose(['筆記位置','Destination'],['資料夾','Folder']),
 41:choose(['畫線','Highlight'],['清單','Library']),42:choose(['還在精靈','Wizard'],['已回清單','Library']),
 43:choose(['文獻筆記','Note'],['重點','Overview'])
 }
 return labels[n]||[]
}
function captions(n,selected){
 const captions={
 9:['Zotero 官網。桌面版與 Connector 分開安裝。','Zotero website. Desktop and Connector install separately.'],
 12:['左側是桌面版，右側是瀏覽器擴充功能。','Desktop download on the left, browser extension on the right.'],
 13:['圖中是另一篇範例。請貼上本頁的 DOI。','This example uses a different record. Use the DOI on this slide.'],
 18:['依作業系統下載，開啟後建立空白筆記庫。','Download for your system and create an empty vault.'],
 19:['名稱與位置兩欄都要確認。','Check both the name and the location.'],
 35:['版本號會改變。請認明 .xpi 副檔名。','Version numbers change. Look for the .xpi extension.'],
 36:['圖中的版本可能不同，請照選單位置操作。','Your version may differ. Follow the menu position.'],
 37:['選「研究生論文」，再按下方較長的選項。','Select the thesis option, then the longer button below.'],
 38:['選筆記庫資料夾本身。','Select the folder that holds the vault.'],
 41:selected?['清單範例。請以自己匯入的 Hsu 書目為準。','Example list. Select the Hsu record you imported.']:['原文右邊畫線，左邊是讀者的中文註解。','The highlight is on the right. The reader’s comment is on the left.'],
 42:selected?['在工具列選單找第 5 區，再選「AI 筆記」。','Open section 5 in the toolbar menu, then AI Notes.']:['精靈示意使用其他書目。請先確認是 Hsu。','The wizard shows a different record. Check for Hsu.'],
 43:['版面範例是另一篇研究。請用自己的筆記查核。','The layout example shows a different study. Verify your own note.']
 }
 return (captions[n]||['',''])[lang]
}
function photoPanel(n){
 const p=byNum(n)
 const pick=paper?(n===36?1:0):state.shots[n]||0
 const option=cap(n)
 const file=p.shots[pick]
 const fig=`<figure>${paper||!option.length?'':tabs(option,'shot',pick)}${btn('photo',`<img data-img="${file}" alt="${captions(n,pick)}">`,'screenshot',file)}<figcaption>${captions(n,pick)} ${paper?'':T('點圖放大 ↗','Zoom ↗')}</figcaption></figure>`
 return fig
}
function renderPage(n){
 const p=byNum(n),text=words(n),onCover=n===1
 let view=onCover?'splash':sheetNumbers.includes(n)?'lesson':wideNumbers.includes(n)?'wide':openingNumbers.includes(n)?'hero':'lab'
 const older=n===2&&state.flips[2]&&!paper
 const title=older?T('「上個月那篇，~是不是提過瑜伽？」','“Which paper~mentioned yoga?”'):text.title
 const body=older?T('我翻了半天，才發現這篇早就畫過線。可是，當時為什麼會畫下那一句？','I finally found a line I had already marked. But why did I highlight it in the first place?'):text.body
 const a=art(p.art)
 const sub=kicker(n)+`<h2>${title.replace('~',(view==='wide'||view==='lesson')?T('',' '):'<br>')}</h2>`
 const intro=`<p class="explain">${body}</p>`
 const interaction=`<div class="activity">${n===2?story(n):interactive(n)}</div>`
 const stamp=`<div class="seal">${a}</div>`
 const portrait=`<div class="portrait">${a}</div>`
 const ending=`<div class="signoff">${portrait}<div class="scan">${btn('photo','<img data-img="qr" alt="QR code">','','qr')}${T('正式課程入口','Course website')}</div></div>`
 let content
 switch(view){
 case 'splash':content=cover();break
 case 'hero':content=`<div class="copy">${sub}${intro}${interaction}</div>${n===48?ending:portrait}`;break
 case 'lesson':content=`<div class="chapterhead">${sub}${stamp}</div><div class="workarea">${photoPanel(n)}<div class="copy">${intro}${interaction}</div></div>`;break
 case 'wide':content=`<div class="chapterhead">${sub}${stamp}</div>${intro}${interaction}`;break
 default:content=`<div class="copy">${sub}${intro}<div class="vignette">${a}</div></div>${interaction}`
 }
 const folio=pad(n)+' / 48'
 const tool=(k,name,iconName)=>`<button type="button" data-act="${k}" title="${name}" aria-label="${name}">${icon(iconName)}</button>`
 const bar=`<header><button class="brand" data-act="go" data-v="1">${logo}${T('Bob 的學習森林','Bob’s Learning Forest')}</button>
 ${paper?`<span class="sectionName">${onCover?T('研究筆記實作','Research notes workshop'):chapterTitle(p.chapter)}</span>`:
 `<div class="group" id="tcu-tools"><button data-act="lang" data-tcu-lang class="language">${T('EN','中文')}</button>
 <button data-act="help" data-tcu-help title="${T('我跟不上','Help me catch up')}" aria-label="${T('我跟不上','Help me catch up')}">?</button>
 ${tool('kit',T('下載簡報與教材','Downloads'),'save')}${tool('notes',T('本頁講稿','Speaker script'),'talk')}${tool('full',T('全螢幕 (F)','Full screen (F)'),'expand')}</div>`}</header>`
 const dots=chapterStart.map((k,j)=>`<button data-act="go" data-v="${k}" title="${chapterTitle(j)}" aria-label="${chapterTitle(j)}" ${j===p.chapter?'aria-current="step"':''}></button>`).join('')
 const author=`<span class="credit">${T('慈濟大學　／　游明勳 Bob','Tzu Chi University　/　Bob Yu')}</span>`
 const smallLinks=p.links.map(k=>source(k)).join('')
 let footer=paper?`<div class="sources">${onCover?author:smallLinks||chapterTitle(p.chapter)}</div><span class="folio">${folio}</span>`:
 (onCover?author:btn('toc',icon('menu')+`<span>${T('目錄','Contents')}</span>`,'indexbtn'))+
 `<div class="dots">${dots}</div>`+
 (onCover?'':`<div class="arrows"><span class="folio" aria-live="polite">${folio}</span>${tool('prev',T('上一頁','Previous'),'backward')}${tool('next',n===48?T('回封面','Cover'):T('下一頁','Next'),n===48?'again':'forward')}</div>`)
 return `<article class="page pos${n} ${view} ${paper?'static':'active'}" data-title="${escapeHTML(headline(n))}" data-page="${n}" data-chapter="${p.chapter}">${bar}<div class="spread">${content}</div>${!paper&&smallLinks?`<div class="sources">${smallLinks}</div>`:''}<footer>${footer}</footer></article>`
}
function loadImages(root){
 for(const img of root.querySelectorAll('[data-img]')){
  if(!images[img.dataset.img])throw Error('Unknown image '+img.dataset.img)
  img.src=images[img.dataset.img]
 }
}
function noteHTML(n){
 const t=words(n),p=byNum(n)
 return `<div class="spk"><small>${pad(n)} / 48　　${stamp(p.start)} – ${stamp(p.start+p.duration)}</small><h3>${headline(n)}</h3><p>${t.script}</p><b>${T('現場操作','Show the class')}</b><p>${t.action}</p><b>${T('跟不上時','If someone gets stuck')}</b><p>${t.help}</p>${inline(...p.links.map(k=>source(k)))}</div>`
}
function syncPresenter(){
 if(!presenting||presenting.closed)return
 const d=presenting.document
 if(!d.getElementById('notes'))return
 d.documentElement.lang=lang?'en':'zh-Hant'
 d.title=T('講者視窗','Presenter view')
 d.getElementById('notes').innerHTML=noteHTML(current)
 d.getElementById('previous').textContent='← '+T('上一頁','Back')
 d.getElementById('advance').textContent=T('下一頁','Next')+' →'
 d.getElementById('coming').textContent=current===48?T('最後一頁','Last slide'):T('下一頁　','Next　')+headline(current+1)
 d.getElementById('advance').disabled=current===48
 d.getElementById("previous").disabled=current===1
 updateTimer()
 d.defaultView.scrollTo(0,0)
}
// The speaker controls the stopwatch. Closing the secondary window does
// not reset the elapsed class time or introduce a timer into the slides.
let elapsedMs=0, startedAt=null
function updateTimer(){
 if(!presenting||presenting.closed)return
 const d=presenting.document
 if(!d.getElementById('elapsed'))return
 const running=startedAt!==null
 const seconds=Math.floor((elapsedMs+(running?Date.now()-startedAt:0))/1000)
 const now=d.getElementById('elapsed')
 now.textContent=stamp(Math.max(0,seconds))+' / 60:00'
 now.classList.toggle('over',seconds>3600)
 d.getElementById('timer').textContent=running?T('暫停','Pause'):elapsedMs?T('繼續','Resume'):T('開始計時','Start timer')
 d.getElementById('clear').textContent=T('歸零','Reset')
 d.getElementById('clear').disabled=running||!elapsedMs
}
function toggleTimer(){
 if(startedAt===null)startedAt=Date.now()
 else{elapsedMs+=Date.now()-startedAt;startedAt=null}
 updateTimer()
}
function presenter(){
 if(presenting&&!presenting.closed){presenting.focus();syncPresenter();return}
 presenting=window.open('','_blank','width=760,height=870')
 if(!presenting){openNotes();return}
 const d=presenting.document
 d.write(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Bob</title>
 <style>
 *{box-sizing:border-box}body{color:#163e31;background:#fff8e9;margin:0;font:21px/1.6 system-ui;overflow-wrap:anywhere}
 main,nav,.clock{padding:1em 5%}small,b,a{color:#93451f}
 h3{font-size:1.4em;margin:.45em 0;line-height:1.3}p{margin:.2em 0 .85em}
 .buttons,.clock,nav>div:first-child{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
 a{font-size:17px;text-underline-offset:4px}
 button{border:none;background:#14573f;color:white;padding:10px 20px;border-radius:6px;font:600 17px system-ui;cursor:pointer}
 button:disabled{opacity:.45;cursor:default}
 .clock{background:#133e32;color:#fffae9;position:sticky;top:0;padding-block:.7em}
 #timer{background:#ffe0a1;color:#123628}
 #clear{background:transparent;border:1px solid #a5bcad}
 #elapsed{font-variant-numeric:tabular-nums;font-weight:bold;margin-right:auto;letter-spacing:.025em}
 #elapsed.over{color:#ffb68d}
 nav{position:sticky;bottom:0;background:#fff8e9;border-top:1px solid #d4c8ad;padding-block:.7em}
 #coming{margin-top:8px;font-size:17px;color:#426354}
 </style>
 <div class="clock"><span id="elapsed"></span><button id="timer"></button><button id="clear"></button></div>
 <main id="notes"></main>
 <nav><div><button id="previous"></button><button id="advance"></button></div><div id="coming"></div></nav>`)
 d.close()
 d.getElementById('previous').onclick=()=>go(current-1)
 d.getElementById('advance').onclick=next
 d.getElementById('timer').onclick=toggleTimer
 d.getElementById('clear').onclick=()=>{elapsedMs=0;updateTimer()}
 presenting.addEventListener('keydown',keyboard)
 presenting.setInterval(updateTimer,500)
 syncPresenter()
}
let resumePage=TCU.offline?0:Number(TCU.state('literature').positions.talk)
function display(){
 const root=document.documentElement
 root.lang=lang?'en':'zh-Hant-TW';document.title=headline(1)+' · '+pad(current)
 book.innerHTML=renderPage(current);loadImages(book);syncPresenter()
 $('tcu-note')?.remove()
 if(current===1&&Number.isInteger(resumePage)&&resumePage>1&&resumePage<=pages.length){
  const note=document.createElement('aside')
  note.id='tcu-note'
  note.innerHTML=btn('go',T('繼續上次的第 '+resumePage+' 頁','Continue on slide '+resumePage),'',resumePage)+`<button data-act="dismiss" aria-label="${T('關閉','Close')}">×</button>`
  document.body.append(note)
 }
}
function go(n){
 if(paper)return
 if(modal.open)modal.close()
 current=Math.min(48,Math.max(1,+n||1))
 TCU.track(current)
 if(current>1)resumePage=0
 if(current===1)state.flips[2]=false
 display()
 try{history.replaceState(null,'','#'+current)}catch{}
 window.scrollTo(0,0)
}
// 最後一頁的下一步。下載回家的單一檔案沒有整個網站，就不放這兩個連結。
function afterClass(){
 if(TCU.offline)return ''
 const link=(path,title)=>`<a class="under" href="${TCU.site(path)}">${title} →</a>`
 return link('courses/literature/#project',T('填我的文獻卡','My source card'))+link('courses/assistant/',T('下一堂：研究 AI Agent','Next lesson'))
}
// 遙控器、空白鍵和滑動停在最後一頁。只有畫面上寫著「回封面」的按鈕會回到第 1 頁。
function next(){go(Math.min(48,current+1))}
let msgTimer
function notifyUser(s){
 $('message').textContent=s
 clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('message').textContent='',3600)
}
function show(title,html,cls=''){
 $('dialogTitle').textContent=title;$('inside').innerHTML=html;modal.className=cls
 $('close').setAttribute('aria-label',T('關閉','Close'))
 loadImages(modal);if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function openNotes(){
 show(T('逐頁講稿','Speaker script'),inline(btn('presenter',T('另開講者視窗','Open presenter view')),btn('script',T('下載完整講稿','Save script'),'under'))+noteHTML(current))
}
function contents(){
 const groups=lesson.chapters.map((ch,j)=>{
  const first=chapterStart[j],last=(chapterStart[j+1]||49)-1
  return `<details ${byNum(current).chapter===j?'open':''}><summary>${pad(j+1)}　${ch[lang]} <small>${stamp(byNum(first).start)} – ${stamp(byNum(last).start+byNum(last).duration)}</small></summary>${pages.slice(first-1,last).map(p=>btn('go',pad(p.n)+'　'+headline(p.n),'jump '+(p.n===current?'here':''),p.n)).join('')}</details>`
 }).join('')
 show(headline(1),inline(btn('map',T('森林地圖','Forest map'),'under'),btn('kit',T('下載教材','Downloads'),'under'),btn('guide',T('操作說明','Controls'),'under'))+groups+campusLinks())
}
function campusLinks(){
 if(TCU.offline)return ''
 const open=(path,title)=>`<a class="under" href="${TCU.site(path)}" target="_blank" rel="noopener">${title} ↗</a>`
 return inline(open('courses/literature/#map',T('學習地圖','Course map')),open('courses/literature/#project',T('我的作品','My project')),open('backpack/',T('學習背包','My backpack')))
}
function map(){
 const trail=chapterStart.map((n,k)=>btn('go',art(byNum(n===1?2:n).art,'thumb')+`<span>${pad(k+1)}　${chapterTitle(k)}<small>${stamp(byNum(n).start)}</small></span>`,'station',n)).join('')
 show(T('森林地圖','Forest map'),`<div class="map">${trail}</div>`,'mapModal')
}
function download(data,filename,mime){
 const a=document.createElement('a')
 if(mime)a.href=URL.createObjectURL(new Blob([data],{type:mime}))
 else a.href=data
 a.download=filename;document.body.append(a);a.click();a.remove()
 if(mime)setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function copyText(text){
 try{await navigator.clipboard.writeText(text);notifyUser(T('已複製，可直接貼上。','Copied. Ready to paste.'))}
 catch{
  show(T('請選取文字複製','Select and copy the text'),'<textarea readonly id="copyarea"></textarea>')
  $('copyarea').value=text;$('copyarea').select()
 }
}
function scriptText(){return speakerScript(lesson,lang)}
function downloads(){
 const local=TCU.offline&&!/\/slides\/(?:index|en)\.html$/i.test(location.pathname)
 const names=lang?['TCU-Tools-en','TCU-Script-en']:['TCU-Tools','TCU-Script']
 const lessonPath='https://github.com/bobyu89/TCU-AI-CAMP/blob/main/public/nursing-lab/tcu/'
 const file=(f,t,name='')=>`<a class="under" ${local?'target="_blank" rel="noopener"':'download="'+name+'"'} href="${local?lessonPath:'../'}${f}">${t} ↗</a>`
 const title=T('下載簡報與教材','Download materials')
 show(title,bold(T('手邊就能帶走','Save from this file'))+
 inline(btn('pack',T('示範包 ZIP','Practice ZIP')),btn('script',T('講稿 Markdown','Speaker script (MD)'),'outline'),btn('download',T('我的筆記','My note'),'outline'))+
 helper(T('題目與筆記都只暫存在記憶體，關閉或重新整理前請先下載。','Practice entries stay in this session. Save before closing or refreshing.'))+
 bold(T('簡報','Presentation'))+inline(file('slides/'+(lang?'en':'index')+'.html','HTML',names[0]+'.html'),file(names[0]+'.pptx','PowerPoint'),file(names[0]+'.pdf','PDF'))+
 bold(T('逐頁講稿','Speaker script'))+inline(file(names[1]+'.docx','Word'),file(names[1]+'.pdf','PDF'))+
 helper(local?T('其他格式會開啟 GitHub 檔案頁，需要連線與存取權限。','Other formats open on GitHub and need an internet connection and access.'):T('想下載另一個語言版本，請先用右上角的語言按鈕切換。','Use the language switch in the header for the other edition.'))+
 bold(T('安裝與閱讀','Software and reading'))+inline(source('zot'),source('obs'),source('max'),source('paper'))+campusLinks())
}
function controls(){
 show(T('操作說明','Controls'),`<p>${T('左右方向鍵或左右滑動換頁。Home 回封面，End 到第 48 頁。底下七個點代表七章。','Use arrow keys or swipe to change pages. Home returns to the cover. End opens slide 48. Seven dots mark the chapters.')}</p><p>${T('M 目錄、G 森林地圖、P 講者視窗、F 全螢幕、R 切換動態效果。先用延伸螢幕把講稿留在自己的電腦，按「開始計時」記錄課程進度。','M opens contents, G the forest map, P presenter view, F full screen and R toggles motion. Use an extended display to keep notes off the projector. Choose Start timer when you begin.')}</p><p>${T('畫面中的操作都是練習，不會連線讀取你的文獻庫。請在關閉前下載自己的筆記。','The exercises do not access your library. Save your note before closing.')}</p>`+inline(btn('presenter',T('講者視窗','Presenter view')),btn('motion',T('切換動態效果','Toggle motion'),'under')))
}
function manual(){
 show(T('用外掛存回 AI 筆記','Save an AI note with the plugin'),`<ol>${choose(
 ['在書目上按右鍵，選 ZotMax 的「AI 筆記（複製貼上，免 API key）」。','Right-click the record. Under ZotMax, choose the copy-and-paste AI note option that requires no key.'],
 ['先檢查提示詞包含的全文、註解和筆記。只有准許分享的資料，才能貼到核准的 AI 服務。','Check the full text, annotations and notes included in the prompt. Share only permitted material with an approved service.'],
 ['使用外掛的完整指令。把回答連同最後的 JSON 結構化資料貼回外掛，等格式檢查通過，按「儲存 AI 筆記並同步」。','Use the full plugin prompt. Paste the whole response including the final JSON block back into the plugin. Once validation passes, choose Save AI note and sync.'],
 ['展開 Zotero 書目，查看 AI 子筆記。在 Obsidian 展開同一篇的 AI 文獻筆記，逐項核對原文。','Check the child note in Zotero. Open the same paper’s AI section in Obsidian and verify each claim.']
 ).map(s=>'<li>'+s+'</li>').join('')}</ol>`+inline(...byNum(45).shots.map((v,i)=>shotButton(v,T('操作圖 ','Example ')+(i+1))),source('setup')))
}
function photo(k){
 const original=k==='yoga'
 const caption=k==='qr'?T('正式網站的課程入口','Course website'):original?T('Hsu 等人（2024）　摘要 Results，第 1 頁','Hsu et al. (2024)　Abstract, Results, p. 1'):captions(current,state.shots[current]||0)||headline(current)
 show(caption,`<button data-act="zoom" class="photo"><img data-img="${k}" alt="${escapeHTML(caption)}"></button>`+inline(helper(T('點圖放大或還原。','Select to zoom or restore.')),original?source('paper'):k==='qr'?source('site'):'',current===45?btn('manual',T('回流程','Back to steps'),'under'):''),'magnify')
}
function showRecord(){
 state.record=true
 show(titleOfRecord(),noteLead()+`<p lang="en">${quote.replace('yoga','<mark>yoga</mark>')}</p>`+bold(heading())+hand(personal())+inline(shotButton('yoga',T('回到原文','See original')),btn('go',T('想下一步','Plan next step'),'btn',47)))
}
function apply(name,v,target){
 const n=current,a=+v
 switch(name){
 case 'next':current===48?go(1):next();return
 case 'prev':go(current-1);return
 case 'go':go(a);return
 case 'turn':if(state.flips[2])go(3);else{state.flips[2]=true;display()}return
 case 'lang':{
  lang=1-lang
  TCU.setLessonLanguage(lang?'en':'zh')
  if(!TCU.offline)try{
    const url=new URL(location.href)
    url.searchParams.set('lang',TCU.lang)
    history.replaceState(null,'',url)
  }catch{}
  go(current);return
 }
 case 'help':TCU.showCoach();return
 case 'dismiss':resumePage=0;$('tcu-note')?.remove();return
 case 'toc':contents();return
 case 'kit':downloads();return
 case 'map':map();return
 case 'notes':openNotes();return
 case 'presenter':modal.close();presenter();return
 case 'photo':photo(v);return
 case 'zoom':target.classList.toggle('closer');return
 case 'guide':controls();return
 case 'manual':manual();return
 case 'motion':notifyUser(document.body.classList.toggle('still')?T('動態已關閉','Motion off'):T('已恢復系統動態偏好','System motion preference restored'));return
 case 'full':(async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notifyUser(T('請使用瀏覽器的全螢幕功能。','Use your browser’s full-screen control.'))}})();return
 case 'copy':copyText({doi,full:markdown(),short:markdown(false),template:templateText(),prompt:promptSets()[state.prompt][1]+'\n\n'+quote}[v]);return
 case 'pack':download(images.pack,'TCU-demo.zip');return
 case 'download':download(markdown(),T('Hsu-2024-護理師倦怠.md','Hsu-2024-Nurse-Burnout.md'),'text/markdown;charset=utf-8');notifyUser(T('請到下載項目找 .md 檔。','Look in Downloads for your .md file.'));return
 case 'script':download(scriptText(),T('TCU-Script.md','TCU-Script-en.md'),'text/markdown;charset=utf-8');return
 case 'shot':state.shots[n]=a;break
 case 'pick':state.picks[n]=a;break
 case 'flip':state.flips[n]=!state.flips[n];break
 case 'location':state.location=a;delete state.picks[39];break
 case 'example':state.question=sample();$('question').value=state.question;fitField($('question'));$('question').focus();return
 case 'logbook':editReadingEntry();return
 case 'forgetTime':state.session=null;modal.close();display();return
 case 'keep':if(!state.question.trim()){$('privacy').textContent=T('請寫個問題，或點「用範例」。','Enter a question or choose “Use example.”');$('question').focus();return}
 state.saved=true;$('privacy').textContent=T('已收好。複製到筆記庫，就能長期保留。','Saved here. Copy it to your vault to keep it.');return
 case 'useTask':state.todo=taskDefault();$('todo').value=state.todo;fitField($('todo'));$('todo').focus();return
 case 'addTask':if(!state.todo.trim())state.todo=taskDefault();go(48);return
 case 'job':if(a===state.task)state.task++;else state.errors[state.task]=a;break
 case 'again':state.task=0;state.errors=[];break
 case 'travel':state.unit=state.unit===4?0:state.unit+1;break
 case 'second':state.extra=!state.extra;break
 case 'sync':state.synced=true;break
 case 'prompt':state.prompt=a;break
 case 'tag':state.search=state.search===v?'':v;break
 case 'result':if(a===1)showRecord();else $('found').textContent=T('這是課堂範例。再找找有作者和年份的那篇。','That’s a practice entry. Try one with an author and year.');return
 case 'missing':show(T('我的畫線呢？','Where is my highlight?'),`<p>${words(43).help}</p>`+inline(btn('go',T('核對位置','Check path'),'btn',39),source('faq')));return
 case 'filetest':show(T('哪個檔案要裝進 Zotero？','Which file goes into Zotero?'),['Source code.zip','zotero-bridge-x.y.z.xpi','Source code.tar.gz'].map((x,k)=>btn('filepick',x,'jump',k)).join('')+'<p id="fileReply" role="status"></p>');return
 case 'filepick':$('fileReply').textContent=a===1?T('答對了。x.y.z 代表版本號，用 Zotero 開啟 .xpi。','Correct. x.y.z stands for the version. Install the .xpi inside Zotero.'):T('這是原始碼。請找 .xpi 結尾的檔案。','This is source code. Look for the .xpi extension.');return
 default:return
 }
 display()
}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-act],[data-select]')
 if(!t||paper)return
 if(t.dataset.select!==undefined)apply('pick',t.dataset.select,t)
 else apply(t.dataset.act,t.dataset.v,t)
 if(!t.isConnected&&!modal.open){
  const key=t.dataset.select!==undefined?'data-select':'data-act'
  const match=[...book.querySelectorAll('['+key+']')].find(el=>el.getAttribute(key)===t.getAttribute(key)&&el.dataset.v===t.dataset.v)
  if(match&&!['next','prev','go'].includes(t.dataset.act))match.focus({preventScroll:true})
 }
})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='query'){state.search=el.value;$('results').innerHTML=searchResults()}
 if(el.id==='question'){state.question=el.value;state.saved=false;fitField(el)}
 if(el.id==='todo'){state.todo=el.value;fitField(el)}
 if(el.hasAttribute('data-check'))state.checks[el.dataset.check]=el.checked
 if(el.hasAttribute('data-minutes')){
  const v=Math.min(100,Math.max(0,Math.round(Number(el.value)||0)))
  if(el.value!==''&&Number(el.value)!==v)el.value=v
  state.log[el.dataset.minutes]=v;el.previousElementSibling.value=v;$('total').textContent=totals()
 }
})
function keyboard(e){
 if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||paper||modal.open||e.target.matches?.('input,textarea')||(e.key===' '&&e.target.closest?.('button,a')))return
 const fn={ArrowRight:next,ArrowLeft:()=>go(current-1),PageUp:()=>go(current-1),PageDown:next,' ':next,Home:()=>go(1),End:()=>go(48),f:()=>apply('full'),p:presenter,g:map,m:contents,r:()=>apply('motion'),'?' :controls}[e.key.length===1?e.key.toLowerCase():e.key]
 if(fn){e.preventDefault();fn()}
}
$('close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
window.addEventListener('keydown',keyboard)
// 重新整理或離開簡報時，把講者視窗一起關掉，免得留下按了沒反應的舊視窗。
addEventListener('pagehide',()=>{if(presenting&&!presenting.closed)presenting.close()})
let touch
addEventListener('touchstart',e=>touch=modal.open||e.target.closest('a,button,input,textarea,table')||e.touches.length!==1?null:e.touches[0],{passive:true})
addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;touch=null;if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))dx<0?next():go(current-1)},{passive:true})
function readHash(){go(parseInt(location.hash.slice(1),10)||1)}
window.addEventListener('hashchange',readHash)
function staticPages(printAll=false,index=1){
 paper=true;document.body.classList.add('printing')
 book.innerHTML=printAll?pages.map(p=>renderPage(p.n)).join(''):renderPage(index)
 loadImages(book)
}
window.addEventListener('beforeprint',()=>{if(!paper)staticPages(true)})
window.addEventListener('afterprint',()=>{paper=false;document.body.classList.remove('printing');display()})
readHash()
