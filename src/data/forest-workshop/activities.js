// The class exercises run locally. No network requests or user data storage.
const $ = id => document.getElementById(id)
const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const pad = n=>String(n).padStart(2,'0')
const stamp = seconds=>pad(Math.floor(seconds/60))+':'+pad(seconds%60)
let lang=Number(window.TCU.en), current=1, presenting=null, paper=false
const T=(zh,en)=>lang?en:zh
const choose=(...pairs)=>pairs.map(x=>x[lang])
const pages=lesson.pages
const byNum=n=>pages[n-1]
const byId=id=>pages.find(p=>p.id===id)
const pageOf=id=>byId(id).n
const words=n=>byNum(n).lang[lang]
const headline=n=>words(n).title.replace('~',T('',' '))
const icon=name=>`<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`
const btn=(act,text,cls='btn',v='')=>`<button type="button" data-act="${act}" data-v="${escapeHTML(v)}" class="${cls}">${text}</button>`
const source=(k,name)=>`<a class="ref" href="${lesson.refs[k][2]}" target="_blank" rel="noopener noreferrer">${name||lesson.refs[k][lang]} ↗</a>`
const link=(k,name)=>`<a class="btn" href="${lesson.refs[k][2]}" rel="noopener noreferrer" target="_blank">${name||lesson.refs[k][lang]} ↗</a>`
const state={picks:{},flips:{},checks:{},location:0,task:0,errors:[],prompt:2,question:''}
const sample=()=>T('輪大夜班的護理師，能固定參加瑜伽課嗎？','Can nurses on rotating night shifts attend a regular yoga class?')
const personal=()=>paper?sample():state.question.trim()||sample()
const doi='10.1155/2024/8544725'
const quote='The interventions most identified were mindfulness-based stress reduction for mental health, yoga for physical activities, and professional competence education.'
const nameOfPaper='Effectiveness of Individual-Based Strategies to Reduce Nurse Burnout: An Umbrella Review'
const localTag=()=>T('#瑜伽','#yoga')
const vaultName=()=>T('研究筆記','Research Notes')
const safely=(s)=>s.trim().split(/\s*\n\s*/).join(' ').replace(/([\\\[\]<>!*_`~#|])/g,'\\$1')
function markdown(full=true){
 const ask=[safely(personal()),'',localTag()]
 if(!full)return ask.join('\n')+'\n'
 return ['# '+T('護理師倦怠的介入方式','Interventions for nurse burnout'),'','Hsu et al. (2024). *'+nameOfPaper+'*. Journal of Nursing Management, 2024, 8544725.','https://doi.org/'+doi,'',
  '## '+T('我的劃線','My highlights'),'> '+quote,'','['+T('摘要 Results，第 1 頁','Abstract, Results, p. 1')+']('+lesson.refs.paper[2]+')','',T('註解：瑜伽。這句只列出介入，沒有比較效果。','Comment: yoga. The sentence lists interventions without comparing them.'),'',
  '## '+T('我的筆記','My notes'),...ask].join('\n')+'\n'
}
const art=(name,cls='art')=>`<img class="${cls}" data-img="${name}" alt="">`
const places=()=>choose(['文件','Documents'],['桌面','Desktop'])
function pathOptions(){
 const path=places(), loc=state.location
 return [path[1-loc]+' / '+vaultName(),path[loc]+' / '+vaultName(),path[loc]+' / '+vaultName()+' / Zotero']
}
function quizData(id){
 return {
 find:[
  ['查 PDF 檔名','Search file names','檔名只有年份和作者。就算文章有寫 yoga，也查不到。','Names and years alone won’t match a word in the article.'],
  ['重搜整個資料庫','Search the database again','會找到更多文章，但很難認出上次讀過的是哪一篇。','You may find many more papers without recognizing the one you read.'],
  ['搜尋我留下的註解','Search my own comments','如果當時在那句旁邊寫了「瑜伽」，搜尋這兩個字就找得到。','If you wrote “yoga” beside the sentence, one search takes you back to it.']],
 path:pathOptions().map((v,j)=>[v,v,...[['名字一樣，位置不一樣。看最前面那個資料夾。','Same name, different place. Check the first folder.'],['對，這就是 Obsidian 打開的那一個。','Yes. This is the folder Obsidian has open.'],['多點進去一層了。回到「研究筆記」這一層。','One level too deep. Go back to Research Notes.']][j]])
 }[id]
}
const solutions={find:2,path:1}
function quiz(id){
 const data=quizData(id)
 const selection=paper?solutions[id]:state.picks[id]
 const buttons=data.map((item,i)=>`<button class="choice" data-select="${i}" aria-pressed="${selection===i}"><span>${String.fromCharCode(65+i)}</span>${item[lang]}</button>`).join('')
 return `<div class="choices">${buttons}</div><div class="response" aria-live="polite">${data[selection]?.[2+lang]||T('選一個試試看。','Choose one and see.')}</div>`
}
function tabs(list,kind,selected){
 return `<div class="tabs">${list.map((name,k)=>`<button data-act="${kind}" data-v="${k}" aria-pressed="${selected===k}">${name}</button>`).join('')}</div>`
}
// Learners may fill the whole limit. Longer answers use smaller handwriting so every word stays on the slide.
const isLong=text=>Array.from(String(text)).reduce((n,c)=>n+(c>'\u2e7f'?1:.55),0)>36
const fitField=el=>el.classList.toggle('long',isLong(el.value))
function field(id,text,desc,limit=60){
 return `<textarea id="${id}" class="${isLong(text)?'long':''}" rows="2" maxlength="${limit}" aria-label="${desc}" placeholder="${desc}">${escapeHTML(text)}</textarea>`
}
const flipped=id=>paper||state.flips[id]
const flipBtn=(id,label)=>paper?'':btn('flip',state.flips[id]?T('收起來','Hide'):label,'under')
const hand=text=>`<p class="hand${isLong(text)?' long':''}">${escapeHTML(text)}</p>`
const row=(label,text)=>`<div class="lineRow"><b>${label}</b><div>${text}</div></div>`
const helper=t=>`<p class="tiny">${t}</p>`
const bold=t=>`<p class="em">${t}</p>`
const paperContent=html=>`<div class="slip">${html}</div>`
const inline=(...parts)=>`<div class="buttons">${parts.join('')}</div>`
const noteLead=()=>helper(T('Hsu 等人（2024）　摘要第 1 頁','Hsu et al. (2024)　Abstract, p. 1'))
const shotButton=(k,label)=>btn('photo',label,'under',k)
// The same two labels run through the whole lesson.
function badge(p){
 return p.kind==='do'?`<p class="where"><b>${T('真的操作','Do it for real')}</b><span>${T('現在看：','Look at: ')}${words(p.n).where}</span></p>`:
  p.kind==='play'?`<p class="where play"><b>${T('練習','Practice')}</b><span>${T('不會動到你的電腦','Nothing changes on your computer')}</span></p>`:''
}
function intervention(){
 const value=paper?1:state.picks.source
 const word=(i,w)=>`<button class="term ${value===i?(i===1?'hit':'miss'):''}" data-select="${i}" aria-pressed="${value===i}">${w}</button>`
 const q=`The interventions most identified were ${word(0,'mindfulness-based stress reduction')} for mental health, ${word(1,'yoga')} for physical activities, and ${word(2,'professional competence education')}.`
 const feedback=choose(['這是正念減壓。看看 physical activities 前面那個詞。','That is mindfulness-based stress reduction. Look before “physical activities.”'],['找到了。這句提到瑜伽，但沒有說哪一種最有效。','Yes. The sentence mentions yoga. It doesn’t say which one works best.'],['這是專業能力教育。看看 physical activities 前面那個詞。','That is professional competence education. Look before “physical activities.”'])
 return paperContent(noteLead()+`<blockquote lang="en">${q}</blockquote><div class="response" aria-live="polite">${feedback[value]||T('點有虛線的英文詞。','Choose an underlined term.')}</div>`+inline(shotButton('yoga',T('放大原文截圖','Enlarge the PDF'))))
}
function finished(){
 const who=flipped('result'), mark=(a,b)=>who?`<span class="by">${T(a,b)}</span>`:''
 return paperContent(bold('Hsu 2024')+
  `<p class="fine"><mark>… yoga for physical activities …</mark>　<u>p. 1</u>${mark('作者寫的','From the authors')}</p>`+
  `<p class="fine">${T('瑜伽','yoga')}${mark('我讀的時候加的','Added while reading')}</p>`+
  bold(T('我的筆記','My notes'))+hand(sample())+mark('我想問的','My question')+helper(localTag())+
  flipBtn('result',T('看哪一段是誰寫的','Who wrote what?')))
}
function writeQuestion(){
 const content=paper?hand(sample()):field('question',state.question,sample())
 return paperContent(noteLead()+`<p class="smallLead">${T('原文提到','The paper mentions')} <mark>yoga${T('（瑜伽）','')}</mark>${T('。','.')}</p>`+bold(T('我想問','My question'))+content+
 helper(localTag())+(paper?'':inline(btn('copy',T('複製這則筆記','Copy this note'),'btn','short'),btn('example',T('用範例','Use example'),'under')))+
 `<div class="warn" id="privacy" role="status">${T('重新整理就會不見，請先複製。不要寫個人資料。','A refresh clears this, so copy it first. Leave out personal details.')}</div>`)
}
function assignment(){
 const jobs=choose(['在哪裡讀 PDF、畫線？','Where do you read and highlight?'],['誰把畫線搬進筆記？','Which one moves highlights into a note?'],['在哪裡寫自己的問題？','Where do you write your question?'])
 const tools=['Zotero','ZotMax','Obsidian']
 const correct=choose(['Zotero 放文章，也在裡面畫線。','Zotero keeps the paper and your highlights.'],['ZotMax 裝在 Zotero 裡，負責搬。','ZotMax sits inside Zotero and does the moving.'],['Obsidian 打開筆記，讓你接著寫。','Obsidian opens the note so you can write.'])
 const j=paper?3:state.task
 if(j===3)return jobs.map((x,k)=>row(tools[k],correct[k])).join('')+(paper?'':btn('again',T('再做一次','Try again'),'under'))
 return helper(T('第 ','Question ')+(j+1)+T(' 題，共 3 題',' of 3'))+`<h3>${jobs[j]}</h3>`+inline(...[1,0,2].map(k=>btn('job',tools[k],'outline',k)))+`<p class="response" role="status">${state.errors[j]!=null?correct[state.errors[j]]+T('再選一次。',' Try again.'):j?correct[j-1]:T('選一個工具。','Choose a tool.')}</p>`
}
const promptSets=()=>choose(
 [['找介入','只看下面這句，照順序列出三種介入，保留英文原文，後面加中文。不要比較效果。','mindfulness-based stress reduction（正念減壓）、yoga（瑜伽）、professional competence education（專業能力教育）'],['List them','List the three interventions in this sentence in order, in the authors’ words. Do not compare them.','Mindfulness-based stress reduction, yoga and professional competence education.']],
 [['找英文詞','只看下面這句，「正念減壓」和「瑜伽」的英文是哪幾個字？照抄。','mindfulness-based stress reduction（正念減壓）、yoga（瑜伽）'],['Find a term','Copy the exact words for the mental health and physical activity examples.','“mindfulness-based stress reduction” and “yoga”']],
 [['查缺漏','只看下面這句，瑜伽課每週幾次、每次幾分鐘？沒有寫就說沒有寫。','每週幾次、每次幾分鐘，這句都沒有寫。'],['Check gaps','How often and how long were the yoga sessions? Use only this sentence. Say so if it isn’t there.','The sentence gives neither frequency nor duration.']]
)
function aiPractice(){
 const a=promptSets(), index=paper?2:state.prompt
 return `<div class="excerpt">${noteLead()}<blockquote lang="en">${quote.replace('yoga','<mark>yoga</mark>')}</blockquote>${shotButton('yoga',T('看原文截圖','View the excerpt'))}</div><div class="aiPanel">${tabs(a.map(x=>x[0]),'prompt',index)}<p>${a[index][1]}</p><div class="response">${bold(T('回答的範例','Example reply'))}${a[index][2]}</div>${inline(btn('copy',T('複製指令和原句','Copy prompt'),'under','prompt'),btn('manual',T('免金鑰流程','Without a key'),'under'))}</div>`
}
// Prices and features were read on the two official sites on 24 December 2026.
function comparison(){
 const head=['','Zotero 11','EndNote 2025']
 const rows=[choose(['價錢','Price'],['軟體免費。雲端送 300 MB，2 GB 一年 20 美元','Free, with 300 MB online. 2 GB is US$20 a year'],['原價 275 美元，學生 150 美元，買一次就好','US$275, or US$150 for students, paid once']),
  choose(['AI','AI'],['靠外掛，要自己裝、自己選','Through plugins you install and choose'],['內建，能摘要、問 PDF、翻譯','Built in. Summarize, ask and translate']),
  choose(['最近的新東西','What’s new'],['搜尋、多視窗、引用帶頁碼','Search, windows and page numbers in citations'],['另外推出雲端版 EndNote Fusion','A separate cloud version, EndNote Fusion']),
  choose(['接 Obsidian','Obsidian'],['可以，今天用的是 ZotMax','Yes, with ZotMax as we did today'],['官網沒有提到','Not mentioned on its website'])]
 return `<table class="versus"><thead><tr>${head.map(h=>h?`<th scope="col">${h}</th>`:'<td></td>').join('')}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${r[0]}</th><td data-name="${head[1]}">${r[1]}</td><td data-name="${head[2]}">${r[2]}</td></tr>`).join('')}</tbody></table>`+
  helper(T('2026 年 12 月 24 日查的官網。價錢會變，學校有沒有授權請問圖書館。','From both websites on 24 December 2026. Prices change. Ask your library about a campus licence.'))
}
const chapterStart=lesson.chapters.map((_,c)=>pages.find(p=>p.chapter===c).n)
function interactive(id){
 const jump=(to,text)=>btn('go',text+icon('forward'),'jumpTo',pageOf(to))
 switch(id){
 case 'find':return quiz(id)
 case 'plan':return `<ol class="track">${lesson.chapters.slice(0,6).map(c=>`<li>${c[lang]}</li>`).join('')}</ol>`+helper(T('跟不上，按右上角的「?」。它會告訴你這一頁先檢查什麼。','Lost? Press “?” at the top right. It tells you what to check on that slide.'))
 case 'result':return finished()
 case 'source':return intervention()
 case 'why':return row('ZotMax',T('搬篇名、句子、頁碼','Moves the title, sentence and page'))+row(T('我','Me'),T('寫自己的問題','Write my own question'))
 case 'jobs':return assignment()
 case 'folder':return paperContent(bold(T('文件','Documents'))+`<div class="tree"><b>${T('研究筆記　←　這個資料夾就是筆記庫','Research Notes　←　this folder is the vault')}</b>${flipped(id)?`<div class="tree">Zotero<br>Hsu 2024.md　←　${T('一則筆記','one note')}</div>`:''}</div>`+flipBtn(id,T('打開資料夾','Open the folder')))
 case 'prep':return choose(['Zotero，放文章和 PDF','Zotero, for papers and PDFs'],['Obsidian，寫筆記','Obsidian, for notes'],['ZotMax，裝在 Zotero 裡的外掛','ZotMax, a plugin inside Zotero']).map((t,i)=>`<label class="check"><input type="checkbox" data-check="prep${i}" ${state.checks['prep'+i]?'checked':''}>${t}</label>`).join('')+
  helper(T('瀏覽器的 Zotero Connector 可以之後再裝，今天用不到。','The Zotero Connector for your browser can wait. We don’t need it today.'))
 case 'zotero':case 'connector':return inline(link('zot'))
 case 'obsidian':return inline(link('obs'))
 case 'xpi':return inline(link('max',T('ZotMax 下載頁','ZotMax release page')),btn('filetest',T('練習選檔','Pick the file'),'under'))
 case 'doi':return `<p class="doi">${doi}</p>`+inline(btn('copy',T('複製 DOI','Copy DOI'),'btn','doi'))
 case 'pdf':return inline(link('paper',T('取得全文','Get the PDF')))
 case 'path':return helper(T('我的筆記庫建在','I created my vault in'))+tabs(places(),'location',state.location)+helper(T('那 ZotMax 要選哪一個？','So which one should ZotMax use?'))+quiz(id)
 case 'pause':return `<div class="rescue">${[
   ['file','清單裡沒有 ZotMax','ZotMax is not in the list'],['pdf','Hsu 下面沒有 PDF','There is no PDF under Hsu'],['wizard','找不到設定精靈','I can’t find ZotMax Setup'],['target','它說這不是 Obsidian vault','It says this is not an Obsidian vault'],['sync','沒有出現「已寫入 Obsidian」','“Written to Obsidian” never appeared']
  ].map(([to,zh,en])=>jump(to,`<span>${T(zh,en)}<small>${T('回第 '+pageOf(to)+' 頁','Slide '+pageOf(to))}</small></span>`)).join('')}</div>`
 case 'question':return writeQuestion()
 case 'mine':return inline(btn('copy',T('再複製一次問題','Copy my question again'),'btn','short'),btn('download',T('下載練習筆記','Download practice note'),'under'))
 case 'ai':return aiPractice()
 case 'new11':return row(T('插入引用','Citing'),T('邊看 PDF 邊引用，它會建議你正在看的那一頁','With a PDF open, it suggests the page you’re reading'))+
  row(T('搜尋列','Search bar'),T('一次打好幾個條件，例如','Type several conditions, such as')+' <code>burnout by:hsu after:2020</code>')+
  row(T('視窗和分頁','Windows and tabs'),T('可以開好幾個視窗，把文獻庫和文章分開看','Open several windows to keep the library and a paper apart'))+
  row(T('文獻很多時','Large libraries'),T('官方說，2 萬筆的文獻庫打開快了約 30%','Zotero says a 20,000-item library appears about 30% sooner'))+
  helper(T('官方的更新說明沒有提到 AI。想用 AI，還是靠 ZotMax 這類外掛。','The release notes don’t mention AI. That still comes from plugins such as ZotMax.'))
 case 'compare':return comparison()
 case 'end':return hand(personal())+inline(btn('download',icon('save')+T('下載練習筆記','Download practice note')),btn('copy',T('複製筆記','Copy note'),'under','full'))+helper(T('下載的是練習用的。已經同步的人，以 Obsidian 裡 Hsu 那則為準。','The download is for practice. If you synced, use the Hsu note in Obsidian.'))+(paper?source('paper'):btn('kit',T('下載簡報與示範包','Slides and practice files'),'under'))
 default:return ''
 }
}
// Drawn stand-ins for screens we have no matching screenshot of. They use the
// programs' real labels and disappear once shots/<id>.webp exists.
// A red number always means the step with the same number beside it.
function sketch(id,at){
 const hit=(n,t)=>n?`<b class="hit"><i>${n}</i>${t}</b>`:`<b class="hit bare">${t}</b>`
 const grey=(...w)=>w.map(x=>`<s style="width:${x}%"></s>`).join('')
 const win=(title,body,note='')=>`<div class="mock" role="img" aria-label="${escapeHTML(lesson.shots[id][lang][2])}"><div class="mockbar"><span>${title}</span><small>${note}</small></div>${body}</div>`
 const shortTitle='Effectiveness of Individual-Based…', by=T('Hsu 等','Hsu et al.')
 const list=body=>win('Zotero',`<div class="cols three"><div>${T('我的文獻庫','My Library')}</div><div>${body}</div><div class="side">${id==='b3'&&at!=='pick'?hit(2,`${T('標題','Title')}　…Nurse Burnout…<br>${T('作者','Author')}　Hsu<br>${T('日期','Date')}　2024`):grey(80,60,70)}</div></div>`)
 const wizard=(step,body,buttons)=>win(T('ZotMax 設定精靈','ZotMax Setup'),`<div class="mockin">${body}</div><div class="mockfoot">${buttons}</div>`,T(`第 ${step} 步，共 5 步`,`Step ${step} of 5`))
 const plain=t=>`<span class="key">${t}</span>`
 const bar=button=>`<div class="mocktools"><s></s><s></s><s></s><span>${T('新增筆記','New Note')}</span>${button}</div>`
 const note=body=>win('Obsidian',`<div class="cols two"><div class="treeList">Zotero<br>　10 文獻<br>　　未分類<br>　　　${id==='e2'?hit(3,'Hsu 2024 -…'):'Hsu 2024 -…'}<br>　　　<em>Hsu …· 全文</em></div><div>${body}</div></div>`,vaultName())
 const marks=n=>`我的劃線（${n}）`, own='✍️ 我的筆記'
 const line=`<p><mark>The interventions most identified were … yoga …</mark> ${id==='e3'?hit(3,'p. 1'):'p. 1'}<br>💬 ${T('瑜伽','yoga')}</p>`
 const upper=n=>`<p class="faint">${marks(n)}　The interventions most identified were…</p>`
 const q=escapeHTML(sample())
 switch(id){
 case 'a5':return win('Zotero',`<div class="cols three tall"><div>${hit(1,T('我的文獻庫','My Library'))}</div><div>${hit(2,T('文章清單','List of papers'))}<p class="faint">${T('剛裝好是空的','Empty at first')}</p></div><div class="side">${hit(3,T('這一篇的資料','Details'))}</div></div>`)
 case 'b2':return win('Zotero',`<div class="mockin">${T('輸入 ISBN、DOI、PMID……來加入到您的文獻庫：','Enter ISBNs, DOIs, PMIDs… to add to your library:')}<div class="slot">${hit(2,doi)}</div>${hit(3,T('按 Enter','Press Enter'))}</div>`)
 case 'b3':return list(`${hit(at==='pick'?3:1,shortTitle+'　'+by)}`)
 case 'b4':return list(`<b>▾ ${shortTitle}　${by}</b><p>　${hit(1,'PDF')}</p><p class="faint">${T('沒有的話，把下載的 PDF 拖到 Hsu 這一筆上','If it is missing, drop the downloaded PDF on Hsu')}</p>`)
 case 'c3':return win('Obsidian',`<div class="cols two tall"><div class="treeList"><p class="faint">${T('檔案清單，幾乎是空的','File list, almost empty')}</p></div><div>${grey(45,80,65)}</div></div><div class="mockfoot left">${hit(1,vaultName())}<span class="faint">${T('左下角','Lower left')}</span></div>`)
 case 'd2':return win('Zotero',`${bar(hit(1,'ZotMax ▾'))}<div class="menu">${grey(70,55,80,60)}${hit(2,T('設定精靈…','Setup Wizard…'))}${grey(35)}</div>`)
 case 'd4':return win(T('選擇資料夾','Choose a folder'),`<div class="cols two"><div>${T('桌面','Desktop')}<br>${hit(1,T('文件','Documents'))}<br>${T('下載','Downloads')}</div><div>${hit(2,vaultName())}<p class="faint">${T('點一下就好，不要點進去','Click once. Don’t go inside.')}</p></div></div><div class="mockfoot">${hit(3,T('選擇資料夾','Select Folder'))}</div>`)
 case 'd6':return wizard(3,`<h4>${T('AI（選填）','AI (optional)')}</h4>API key<div class="slot"></div><p class="faint">${T('整頁都不用填','Leave this empty')}</p>`,hit(2,T('先不用 AI','No AI for now'))+plain(T('儲存並繼續','Save and Continue')))
 case 'd7':return wizard(4,`<h4>${T('同步一篇看看','Sync one paper')}</h4><p>${hit(1,T('你選取的：','Selected: ')+shortTitle)}</p><p>${hit(2,T('同步這一篇','Sync This Paper'))} ${plain(T('改用目前選取的文獻','Use the Item Selected Now'))}</p>`,plain(T('下一步','Next')))
 case 'd8':return wizard(4,`<h4>${T('同步一篇看看','Sync one paper')}</h4><p>${plain(T('同步這一篇','Sync This Paper'))}</p><p>${hit(1,T('已寫入 Obsidian：','Written to Obsidian: ')+'Zotero/10 文獻/未分類/Hsu 2024 - …')}</p><p>${plain(T('在 Obsidian 開啟','Open in Obsidian'))}</p>`,hit(2,T('下一步','Next')))
 case 'd9':return wizard(5,`<h4>${T('設定好了','All set')}</h4><p>${T('筆記：Obsidian','Notes: Obsidian')}</p><p>${hit(1,T('AI：不使用（不花錢）','AI: not used (costs nothing)'))}</p>`,hit(2,T('完成','Finish')))
 case 'e1':return win('Zotero',`${bar(hit(2,'ZotMax ▾'))}<div class="menuPair"><div class="menu">${grey(60,75)}<small>${T('5 閱讀與評讀','5 Reading and appraisal')}</small>${hit(2,T('AI 筆記 ▸','AI notes ▸'))}${grey(70,50)}</div><div class="menu">${grey(85,70)}${hit(3,T('同步但不呼叫 AI<br>（沿用既有 AI 筆記）','Sync Without AI<br>(reuse existing AI note)'))}</div></div>`)
 case 'e2':return note(`<h4>Effectiveness of Individual-Based Strategies to Reduce Nurse Burnout…</h4><p>${hit(0,marks(1))}</p>${grey(80)}<p class="faint">▸ ${marks(1)}</p><p class="faint">${own}</p>`)
 case 'e3':return note(`${upper(1)}<p>${hit(1,'▾ '+marks(1))}</p>${line}`)
 case 'e4':return note(`<p class="faint">▸ ${marks(1)}</p>${grey(80)}<p>${hit(1,own)}</p><p>${hit(2,q)}</p><p>${hit(3,localTag())}</p>`)
 case 'e5':return note(`<p>${hit(1,marks(2))}</p><p><mark>The interventions most identified…</mark> p. 1</p><p><mark>${T('剛才多畫的那一句','The sentence you just added')}</mark> p. 1</p><p class="faint">${own}</p><p>${hit(2,q)}</p>`)
 case 'e6':return win('Obsidian',`<div class="cols two wideLeft"><div>${hit(1,T('放大鏡','Search'))}<div class="slot">${hit(2,T('瑜伽','yoga'))}</div>${hit(3,'Hsu 2024 - …')}<p class="faint">… <mark>${T('瑜伽','yoga')}</mark> …</p></div><div><p class="faint">${own}</p><p>${q}</p><p>${localTag()}</p></div></div>`,vaultName())
 }
 return ''
}
