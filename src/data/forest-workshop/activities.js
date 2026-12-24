// The class exercises run locally. No network requests or user data storage.
const $ = id => document.getElementById(id)
const all = selector => Array.from(document.querySelectorAll(selector))
const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const pad = n=>String(n).padStart(2,'0')
const stamp = seconds=>pad(Math.floor(seconds/60))+':'+pad(seconds%60)
let lang=Number(window.TCU.en), current=1, presenting=null, paper=false
const T=(zh,en)=>lang?en:zh
const choose=(...pairs)=>pairs.map(x=>x[lang])
const pages=lesson.pages
const byNum=n=>pages[n-1]
const words=n=>byNum(n).lang[lang]
const headline=n=>words(n).title.replace('~',T('',' '))
const icon=name=>`<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`
const btn=(act,text,cls='btn',v='')=>`<button type="button" data-act="${act}" data-v="${escapeHTML(v)}" class="${cls}">${text}</button>`
const source=(k,name)=>`<a class="ref" href="${lesson.refs[k][2]}" target="_blank" rel="noopener noreferrer">${name||lesson.refs[k][lang]} ↗</a>`
const link=(k,name)=>`<a class="btn" href="${lesson.refs[k][2]}" rel="noopener noreferrer" target="_blank">${name||lesson.refs[k][lang]} ↗</a>`
const state={
 picks:{},shots:{},flips:{},checks:{}, log:[25,15,10],location:0, session:null, task:0, errors:[], synced:false,
 prompt:0, question:'',todo:'', saved:false, search:'', record:false, extra:false, unit:0
}
const sample=()=>T('輪班護理師能固定參加瑜伽課嗎？','Can nurses on rotating shifts attend a regular yoga class?')
const taskDefault=()=>T('查全文是否交代瑜伽課的次數和出席率。','Check the full paper for session frequency and attendance.')
const personal=()=>paper?sample():state.question.trim()||sample()
const nextTask=()=>paper?taskDefault():state.todo.trim()||taskDefault()
const doi='10.1155/2024/8544725'
const quote='The interventions most identified were mindfulness-based stress reduction for mental health, yoga for physical activities, and professional competence education.'
const nameOfPaper='Effectiveness of Individual-Based Strategies to Reduce Nurse Burnout: An Umbrella Review'
const localTag=()=>T('#護理師 #職業倦怠 #瑜伽','#nursing #burnout #yoga')
const heading=()=>T('我的問題','My question')
const titleOfRecord=()=>T('護理師倦怠的介入方式','Interventions for nurse burnout')
const safely=(s)=>s.trim().split(/\s*\n\s*/).join(' ').replace(/([\\\[\]<>!*_`~#|])/g,'\\$1')
function markdown(full=true){
 const scope=T('這句列出瑜伽，沒有比較介入的效果。','The sentence mentions yoga but does not compare effectiveness.')
 const currentQ=T('## 我的問題','## My question')
 const lines=['# '+titleOfRecord(),'','Hsu et al. (2024). *'+nameOfPaper+'*. Journal of Nursing Management, 2024, 8544725.','https://doi.org/'+doi,'']
 if(full)lines.push('## '+T('原文摘錄','Source excerpt'),'['+T('摘要 Results，第 1 頁','Abstract, Results, p. 1')+']('+lesson.refs.paper[2]+')','','> '+quote,'')
 lines.push('## '+T('閱讀註解','Reading note'),scope,'',currentQ,safely(personal()),'',localTag())
 if(full&&state.session)lines.push('','## '+T('閱讀紀錄','Reading log'),readingEntry())
 if(full)lines.push('','## '+T('下次閱讀','Next time'),'- [ ] '+safely(nextTask()))
 return lines.join('\n')+'\n'
}
function templateText(){
 return (lang?['Title and authors','Year, DOI and page','Aim and background','Methods and population','Results and limitations','Source excerpt','My question','Next step']:['篇名與作者','年份、DOI 與頁碼','研究目的與背景','研究方法與對象','結果與限制','原句摘錄','我的問題','下一步']).map((s,i)=>(i?'## ':'# ')+s+'\n').join('\n')
}
function art(name,cls='art'){
 return `<img class="${cls}" data-img="${name}" alt="">`
}
function pathOptions(){
 const path=lang?['Documents','Desktop']:['文件','桌面']
 const vault=T('研究筆記','Research Notes'), loc=state.location
 return [path[1-loc]+' / '+vault,path[loc]+' / '+vault,path[loc]+' / '+vault+' / '+T('文獻筆記','Papers')]
}
function quizData(n){
 const bank={
 3:[
  ['查 PDF 檔名','Search file names','檔名只有年份和作者。就算文章有寫 yoga，也查不到。','Names and years alone won’t match a word in the article.'],
  ['重搜整個資料庫','Search the database again','會找到更多文章，但很難認出上次讀過的是哪一篇。','You may find many more papers without recognizing the one you read.'],
  ['搜尋我留下的註解','Search my own comments','如果曾把「瑜伽」寫在原句旁，就能從熟悉的詞找到那條線。','A comment such as “yoga for nurses” can take you back to the marked passage.']],
 4:[
  ['我讀完了嗎？','Did I finish it?','留下閱讀日期和「待讀、讀到哪裡、已讀」其中一種狀態。','Record the date and a status such as “stopped at Methods.”'],
  ['哪幾篇談同一件事？','Which papers overlap?','在每一篇放入一致的主題詞，例如「瑜伽」。','Use a consistent topic word like “yoga” on each relevant note.'],
  ['讀了多久？','How long did I spend?','每次讀完記下花費的分鐘數。存檔時間無法告訴你讀了多久。','Write down minutes after each session. A file date cannot tell you how long you read.']],
 6:[
  ['要核對原句','Check exact wording','回到 PDF，核對段落、頁碼和上下文。','Open the PDF to check the words, page and context.'],
  ['要比較樣本','Compare samples','整理表一篇一列，把樣本數和研究對象分欄記錄。','Put one study per row with separate columns for size and population.'],
  ['要插入引用','Insert a citation','從文獻管理工具選書目，在 Word 插入引用。','Choose the record in your reference manager to cite it in Word.']],
 8:[
  ['誰有使用權？','Who qualifies?','確認學生、教職員、附設醫院人員與校友是否適用同一份授權。','Ask whether students, staff, hospital employees and alumni have the same rights.'],
  ['適用哪一版？','Which version?','記下版本和取得方式，向圖書館查合約期間及重裝條件。','Note the version and how you obtained it. Check the license period and reinstall terms.'],
  ['換電腦怎麼辦？','Moving computers?','先備份原始庫與附件，確認新電腦可用的版本，再測試少量資料。','Back up the library and attachments. Check the new installation, then test a few records.']],
 11:[
  ['先試一篇','Test one paper','保留原始庫。用一篇公開文章，先試能否找回自己的畫線。','Keep the original library intact. Test whether you can recover one public paper and a highlight.'],
  ['現在搬整個研究室','Move the entire lab now','先停一下。RIS 能轉書目，附件、群組和註解仍需逐項核對。','Pause first. RIS transfers records. Attachments, groups and comments need separate checks.']],
 15:[
  ['「文中提到瑜伽。」','“The paper mentions yoga.”','這是讀者對原文的簡述，可在摘要核對。哪一個才是讀者想追問的事？','This is a paraphrase you can check in the abstract. Which one is a new question?'],
  ['「輪班的人能參加嗎？」','“Could shift workers attend?”','這是我的問題。下次可以接著找排班和出席紀錄。','This is my question. It gives me a reason to look up scheduling and attendance.']],
 23:[
  ['研究結果','Reported result','摘要這一句沒提供夜班出席資料，不能把猜想寫成結果。','This sentence contains no night-shift attendance data. It cannot support that finding.'],
  ['我的問題','My question','把疑問放在這裡，原文摘錄另外保留作者和頁碼。','Keep the question here. File the quote with the author and page number separately.']],
 30:[
  ['研究者直接招募護理師上課。','The authors recruited a yoga class.','題名沒有這樣說。這種說法把回顧研究寫成了介入試驗。','That turns a review into an intervention trial. The title does not support it.'],
  ['研究者整理既有的回顧研究。','The authors synthesized reviews.','題名的 Umbrella Review 是線索。要確認納入標準，還得回到方法段。','“Umbrella Review” is the clue. Read the methods for the inclusion criteria.']],
 37:[
  ['開始使用','Start using','這會先結束精靈。想指定筆記位置，請選另一條路。','That finishes setup early. Try the other path to choose a notes folder.'],
  ['套用，再接上筆記工具和 AI','Apply and continue to notes and AI','接下來會問筆記放在哪裡。選 Obsidian，AI 可以稍後決定。','The next screen asks where your notes go. Choose Obsidian. AI is optional.']],
 39:pathOptions().map((v,j)=>[v,v,...[['同名但位置不同。先核對最前面的資料夾。','Same name, different parent. Check the first folder.'],['對！這是正在開啟的筆記庫。按下一步儲存。','Correct. This is the open vault. Choose Next to save it.'],['多了一層。回到包含 .obsidian 的筆記庫根目錄。','One level too deep. Go back to the folder containing .obsidian.']][j]]),
 40:[
  ['先不用 AI','Leave AI off','先這樣做。基本同步不會向 AI 服務傳送文字。','Use this today. The basic sync sends no text to an AI service.'],
  ['網頁版 AI','Web AI','選用。要手動複製貼上，先檢查是否能分享文字和註解。','Optional. Check permission to share text and comments before pasting.'],
  ['API 金鑰','API key','選用。費用依服務而定，請勿把私人金鑰貼進投影或聊天。','Optional. Terms and fees vary. Keep your key off slides and chats.']]
 }
 return bank[n]
}
const solutions={3:2,4:1,6:2,8:0,11:0,15:1,23:1,30:1,37:1,39:1,40:0}
function quiz(n,initial=''){
 const data=quizData(n)
 const selection=paper?solutions[n]:state.picks[n]
 const explanation=data[selection]?.[2+lang]
 const buttons=data.map((item,i)=>`<button class="choice" data-select="${i}" aria-pressed="${selection===i}"><span>${String.fromCharCode(65+i)}</span>${item[lang]}</button>`).join('')
 return `<div class="choices">${buttons}</div><div class="response" aria-live="polite">${explanation||initial||T('選一項，看看會發生什麼事。','Choose an option to see what happens.')}</div>`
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
function actionLabel(n){
 return ({
 5:T('看線索','Reveal clues'),7:T('插入引用','Insert citation'),9:T('只有書目怎麼辦？','Missing the PDF?'),16:T('打開資料夾','Open the folder'),20:T('加上標題','Add heading'),
 25:T('再讀自己的問題','Read my question'),27:T('翻開我的註解','Reveal my comment'),31:T('看它整理了什麼','What does it collect?'),32:T('再讀一次','Read again'),
 44:T('模擬第二次同步','Simulate another sync')
 })[n]
}
const flipped=n=>paper||state.flips[n]
const flipBtn=n=>paper?'':btn('flip',state.flips[n]?T('回到原來的畫面','Show original'):actionLabel(n),'under')
const hand=text=>`<p class="hand${isLong(text)?' long':''}">${escapeHTML(text)}</p>`
const row=(label,text)=>`<div class="lineRow"><b>${label}</b><div>${text}</div></div>`
const helper=t=>`<p class="tiny">${t}</p>`
const bold=t=>`<p class="em">${t}</p>`
const paperContent=html=>`<div class="slip">${html}</div>`
const inline=(...parts)=>`<div class="buttons">${parts.join('')}</div>`
const noteLead=()=>helper(T('Hsu 等人（2024）　摘要第 1 頁','Hsu et al. (2024)　Abstract, p. 1'))
const shotButton=(k,label)=>btn('photo',label||T('看操作圖','See screenshot'),'under',k)
function intervention(){
 const value=paper?1:state.picks[14]
 const word=(i,w)=>`<button class="term ${value===i?(i===1?'hit':'miss'):''}" data-select="${i}" aria-pressed="${value===i}">${w}</button>`
 const q=`The interventions most identified were ${word(0,'mindfulness-based stress reduction')} for mental health, ${word(1,'yoga')} for physical activities, and ${word(2,'professional competence education')}.`
 const feedback=choose(['這是正念減壓。再找找身體活動那一段。','That is mindfulness-based stress reduction. Look near physical activities.'],['找到了！這句提到了瑜伽，但還不能判斷哪種方法最有效。','Yes. This sentence mentions yoga. It does not rank the interventions by effectiveness.'],['這是專業能力教育。試試看身體活動旁的字。','That refers to professional competence education. Try the word near physical activities.'])
 return paperContent(noteLead()+`<blockquote lang="en">${q}</blockquote><div class="response" aria-live="polite">${feedback[value]||T('點有虛線的英文詞，試著畫線。','Choose an underlined term to mark it.')}</div>`+inline(shotButton('yoga',T('放大原文截圖','See the marked PDF')),value===1&&!paper?btn('go',T('留下想法','Add a thought'),'btn',15):''))
}
function formatPractice(){
 let t=flipped(20)
 const line=T('輪班護理師能固定參加嗎？','Can shift nurses attend regularly?')
 return paperContent(helper(T('我打的字','What I type'))+`<pre>${t?'## '+heading()+'\n':''}${line}</pre>`+helper(T('閱讀時看到的樣子','Reading view'))+(t?`<h3>${heading()}</h3>`:'')+hand(line)+inline(flipBtn(20),shotButton('md-head-reading')))
}
function exampleList(){
 return choose(
 [['# 護理師倦怠','大標題'],['# Nurse burnout','Heading']],
 [['## 方法','小標題'],['## Methods','Section']],
 [['### 研究對象','小節'],['### Participants','Subsection']],
 [['**輪班**','粗體'],['**Shift work**','Bold']],
 [['- 瑜伽','項目清單'],['- Yoga','List']],
 [['1. 查文獻','編號清單'],['1. Search','Numbered list']],
 [['- [ ] 回到原文','待辦事項'],['- [ ] Check the paper','Task']],
 [['> 原文摘錄','引文'],['> Quote','Quotation']]
 )
}
function mdPractice(){
 const m=paper?6:state.picks[21]??6, rows=exampleList()
 const preview=[`<h2>${rows[0][0].slice(2)}</h2>`,`<h3>${rows[1][0].slice(3)}</h3>`,bold(rows[2][0].slice(4)),`<strong>${rows[3][0].slice(2,-2)}</strong>`,'• '+rows[4][0].slice(2),rows[5][0],`<label><input type="checkbox" data-check="task" ${!paper&&state.checks.task?'checked':''}> ${rows[6][0].slice(6)}</label>`,`<blockquote>${rows[7][0].slice(2)}</blockquote>`]
 return `<div class="mdTable">${rows.map(([code,name],j)=>`<button data-select="${j}" aria-pressed="${j===m}"><code>${escapeHTML(code)}</code><span>${name}</span></button>`).join('')}</div>`+paperContent(helper(T('你會看到','What you see'))+`<div class="preview">${preview[m]}</div>`+helper(m===6?T('中括號裡留一個空格。方框用來標示進度。','Leave a space between the brackets. The box tracks progress.'):m===7?T('請另外寫作者、年份和頁碼。','Include an author, year and page number.'):T('試著在自己的筆記打一遍。','Type it in your own note.')))
}
function tags(){
 return choose(['瑜伽','Yoga'],['護理師','Nurses'],['睡眠品質','Sleep quality'])
}
function noteFilter(n){
 const sel=paper?(n===29?1:0):state.picks[n]??(n===17?-1:0)
 const items=choose(['護理師的職業倦怠與瑜伽','Nurse burnout and yoga'],['輪班護理師的睡眠品質','Sleep quality in shift nurses'],['瑜伽與睡眠品質','Yoga and sleep quality'])
 const labels=n===29?choose(['符合任一個','Either tag'],['兩個都符合','Both tags']):tags()
 const fields=[[0,1],[1,2],[0,2]]
 const list=items.map((t,i)=>{
  const match=sel<0|| (n===29?!sel||i===2:fields[i].includes(sel))
  return `<div class="match ${match?'yes':'no'}"><span>${String.fromCharCode(65+i)}</span>${t}<strong>${sel<0?'':match?'✓':'–'}</strong></div>`
 }).join('')
 return `<div class="filterNotes">${helper(n===29?T('選定的主題　瑜伽、睡眠品質','Topics selected: yoga and sleep quality'):T('三則練習筆記，打勾的符合標籤。','A check marks each matching practice note.'))}${tabs(labels,'pick',sel)}${list}${helper(n===29?sel?T('C 同時談兩個主題，還要查文章才知道結果。','Only C covers both. Check the paper before drawing a conclusion.'):T('三則都至少談到其中一個主題。','All three cover at least one topic.'):sel===-1?T('先猜猜看，再選一個主題。','Make a prediction, then choose a topic.'):sel===1?T('A 和 B 都提到護理師。','A and B both mention nurses.'):sel===0&&!paper?T('A 和 C 都談瑜伽。換成睡眠品質試試。','A and C mention yoga. Try Sleep quality next.'):T('A 和 C 都談瑜伽。B 和 C 都談睡眠品質。','A and C mention yoga. B and C mention sleep quality.'))}</div>`
}
function tagTypes(){
 const all=choose(
 [['# 瑜伽','大標題','井字號後留空格，替這一頁分段。'],['# Yoga','Heading','A space makes it a heading on this page.']],
 [['#瑜伽','標籤','點標籤，可以找到標過這個主題的其他筆記。'],['#yoga','Tag','Choose a tag to find every note that carries it.']],
 [['[[瑜伽]]','內部連結','點連結可以打開「瑜伽」主題筆記，還沒寫就建立一則。'],['[[Yoga]]','Internal link','Follow the link to open or create the Yoga note.']])
 const value=paper?1:state.picks[22]??0
 return all.map(([x,y],i)=>`<button class="termRow" data-select="${i}" aria-pressed="${value===i}"><code>${x}</code>${y}</button>`).join('')+`<div class="response">${all[value][2]}</div>`
}
function writeQuestion(n){
 const update=n===28
 const content=paper?hand(sample()):field('question',state.question,sample())
 return paperContent(noteLead()+`<p class="smallLead">${T('原句提到','The paper mentions')} <mark>yoga${T('（瑜伽）','')}</mark>${T('。','.')}</p>`+bold(heading())+content+
 helper(localTag())+(paper?helper(T('把這一段貼進自己的筆記庫。','Add your question to your own vault.')):inline(btn('example',T('用範例','Use example'),'under'),btn('keep',update?T('更新我的問題','Update question'):T('收好問題','Save question')),btn('copy',T('複製這則筆記','Copy note'),'under','short'))+
 `<div class="tiny" id="privacy" role="status">${T('這次練習暫存於瀏覽器。請勿填寫個資。','Held for this session only. Omit personal details.')}</div>`))
}

function progressLabels(){
 return choose(['讀到摘要','Read the abstract'],['讀到方法','Read through Methods'],['讀到結果','Read through Results'],['已讀完全文','Finished the paper'])
}
function readingEntry(){
 const item=state.session
 if(!item)return ''
 return [item.date,progressLabels()[item.stage],item.minutes+T(' 分鐘',' min')].join(' · ')
}
function editReadingEntry(){
 const now=new Date()
 const today=[now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-')
 const item=state.session||{date:today,minutes:'',stage:0}
 const input=(caption,body)=>`<label>${caption}${body}</label>`
 const steps=progressLabels().map((s,j)=>`<option value="${j}" ${j===item.stage?'selected':''}>${s}</option>`).join('')
 show(T('幫這篇文章記一筆','Log this reading session'),
   noteLead()+bold(titleOfRecord())+helper(T('只填你自己讀這篇的時間。上面三筆是一週範例，不會寫進你的筆記。','Enter only the time you spent on this paper. The three examples for the week stay out of your note.'))+
   `<form id="entryForm">
    ${input(T('閱讀日期','Date'),`<input type="date" id="logDate" value="${item.date}" required>`)}
    ${input(T('我讀到哪裡','Progress'),`<select id="stage">${steps}</select>`)}
    ${input(T('花了幾分鐘','Minutes spent reading'),`<input id="minutes" inputmode="numeric" type="number" value="${item.minutes}" min="1" max="1440" required step="1">`)}
    <div class="buttons"><button type="submit" class="btn">${T('加入我的筆記','Add to my note')}</button>${state.session?btn('forgetTime',T('移除這筆紀錄','Remove entry'),'under'):''}</div>
    </form>`+helper(T('第 48 頁下載 .md 才會留下紀錄。重新整理後內容會清除。','Download the .md file on slide 48 to keep this entry. A page refresh clears it.')))
 $('entryForm').onsubmit=e=>{
   e.preventDefault()
   state.session={date:$('logDate').value,stage:Number($('stage').value),minutes:Number($('minutes').value)}
   modal.close();display()
   notifyUser(T('已加入。最後請記得下載筆記。','Added. Remember to download the note at the end.'))
 }
}
function readingLog(){
 const topics=choose(['瑜伽','Yoga'],['輪班','Shift work'],['睡眠','Sleep'])
 return paperContent(helper(T('一週範例，單位是分鐘','Example week, in minutes'))+
 topics.map((x,k)=>`<label class="log"><span>${x}</span><meter min="0" max="100" value="${state.log[k]}"></meter><input aria-label="${x}" type="number" inputmode="numeric" data-minutes="${k}" min="0" max="100" value="${state.log[k]}"></label>`).join('')+
 `<p class="em" id="total" aria-live="polite">${totals()}</p>`+helper(T('同一次閱讀只算一次。','Count each session once.'))+
 (paper?helper(T('在筆記補上日期、讀到哪裡和花了幾分鐘。','Note the date, where you stopped and minutes spent.')):btn('logbook',state.session?readingEntry()+' · '+T('修改','Edit'):T('幫這篇文章記一筆','Log my own reading'),'under')))
}
function totals(){
 const count=state.log.filter(n=>n>0).length,time=state.log.reduce((sum,n)=>sum+n,0)
 return T('合計 '+time+' 分鐘，讀了 '+count+' 個主題。',time+' minutes across '+count+(count===1?' topic.':' topics.'))
}
function assignment(){
 const jobs=choose(['在哪裡畫下英文原句？','Where do you highlight the PDF?'],['誰把畫線寫進 .md 檔？','Which tool writes the .md file?'],['在哪裡接著寫問題？','Where do you continue writing?'])
 const tools=['Zotero','ZotMax','Obsidian']
 const correct=choose(['它保管書目與 PDF。','It keeps the record and PDF.'],['外掛把畫線和出處寫入檔案。','The plugin writes the highlight and its source.'],['筆記庫讓你補上問題和連結。','The vault holds your questions and links.'])
 const j=paper?3:state.task
 if(j===3)return jobs.map((x,k)=>row(tools[k],correct[k])).join('')+(paper?'':btn('again',T('再做一次','Try again'),'under'))
 return helper(T('任務 ','Task ')+(j+1)+' / 3')+`<h3>${jobs[j]}</h3>`+inline(...[1,0,2].map(k=>btn('job',tools[k],'outline',k)))+`<p class="response" role="status">${state.errors[j]!=null?correct[state.errors[j]]+T(' 再試一次。',' Try again.'):j?correct[j-1]:T('請按一個工具的名字。','Choose the tool that handles this step.')}</p>`
}
function travel(){
 const stages=choose(
  ['Zotero：把 yoga 畫起來。','Zotero holds the highlighted word yoga.'],
  ['ZotMax：取出書目、註解和頁碼。','ZotMax collects the record, comment and page.'],
  ['研究筆記：多出一個 .md 檔。','A new .md file appears in the vault.'],
  ['Obsidian：加上問題，點頁碼回去。','In Obsidian, add a question and follow the page link.'])
 const k=paper?4:state.unit
 return `<ol class="track">${stages.map((s,j)=>`<li class="${j<k?'past':''} ${j===k-1?'now':''}">${s}</li>`).join('')}</ol>`+
 (paper?'':btn('travel',k===4?T('再走一次','Start over'):k===0?T('走一次','Follow the note'):T('下一步','Next step')))
}
function syncSim(n){
 const second=n===44
 const changed=second?(paper||state.extra):flipped(n)

 return paperContent(noteLead()+bold(T('我的劃線與筆記','Highlights and comments'))+
 `<p>${T('① 文中提到瑜伽。','① The paper mentions yoga.')}</p>`+
 (changed?`<p class="new">${T('② 同一句也提到正念減壓。','② The same sentence mentions mindfulness-based stress reduction.')}</p>`:helper(T('下一條畫線還沒加進來。','The next highlight has not arrived yet.')))+bold(T('我的筆記','My notes'))+
 (second&&!paper?field('question',personal(),sample()):hand(personal()))+helper(localTag())+
 (second?paper?helper(T('第二次同步後，手寫的問題仍在。','The question remains after the second sync.')):inline(btn('second',changed?T('回到同步前','Before sync'):T('模擬第二次同步','Simulate another sync')),btn('copy',T('複製筆記','Copy note'),'under','short')):flipBtn(n)))
}
const promptSets=()=>choose(
 [['找介入','請只按下方句子依序列出介入，保留英文原詞，不比較效果。','正念減壓、瑜伽、專業能力教育。'],['List interventions','List the interventions in this sentence in order. Do not rank effectiveness.','Mindfulness-based stress reduction, yoga and professional competence education.']],
 [['找英文詞','只用下方原句，找出「正念減壓」和「瑜伽」對應的英文。','mindfulness-based stress reduction 和 yoga。'],['Find a term','Quote the exact terms for the mental health and physical activity examples.','“mindfulness-based stress reduction” and “yoga”']],
 [['查缺漏','只看下方原句。瑜伽課每週幾次、每次幾分鐘？沒有就說未提供。','每週次數和每次時間都未提供。'],['Check gaps','How often and how long were the yoga sessions? Use only this sentence. Identify missing details.','The sentence gives neither frequency nor duration.']]
)
function aiPractice(){
 const a=promptSets(), index=paper?2:state.prompt
 return `<div class="excerpt">${noteLead()}<blockquote lang="en">${quote.replace('yoga','<mark>yoga</mark>')}</blockquote>${shotButton('yoga',T('看原文截圖','View the excerpt'))}</div><div class="aiPanel">${tabs(a.map(x=>x[0]),'prompt',index)}<p>${a[index][1]}</p><div class="response">${bold(T('回覆範例','Example reply'))}${a[index][2]}</div>${inline(btn('copy',T('複製指令和原句','Copy prompt'),'under','prompt'),btn('manual',T('免金鑰流程','Without a key'),'under'))}${helper(T('這裡不連線。單句範例不能直接匯入外掛。','Offline example. A short answer cannot be imported as a full ZotMax note.'))}</div>`
}
function records(){
 return [
  [T('一堂睡前練習','A bedtime routine'),T('課堂範例　#瑜伽　#睡眠品質','Practice entry　#yoga　#sleep-quality')],
  [titleOfRecord(),T('Hsu 等人（2024）　#護理師　#瑜伽','Hsu et al. (2024)　#nurses　#yoga')],
  [T('輪班後的休息時間','Rest after a shift'),T('課堂範例　#護理師　#睡眠品質','Practice entry　#nurses　#sleep-quality')]]
}
function searchResults(){
 const word=(paper?T('瑜伽','yoga'):state.search).trim().toLowerCase().replace(/^#/,'').replaceAll(' ','-')
 let count=0
 const rows=records().map(([title,info],k)=>{
  let content=(title+' '+info+(k===1?' yoga 瑜伽 Hsu 護理師 nurses '+nameOfPaper+' '+quote+' '+personal()+' '+localTag():'')).toLowerCase().replaceAll(' ','-')
  if(!content.includes(word))return ''
  count++
  return btn('result',`<span>${title}<small>${info}</small></span>${paper?k===1?'✓':'':icon('forward')}`,'result',k)
 }).join('')
 return rows+`<p id="found" class="response" role="status">${paper?T('回查 Hsu 等人（2024）摘要第 1 頁。','Check the Hsu et al. (2024) abstract on page 1.'):count?T('找到 '+count+' 則。打開那篇提到護理師倦怠的文章。',count+' found. Open the record about nurse burnout.'):T('沒找到。試試「瑜伽」，或你的問題裡出現過的詞。','No match. Try “yoga” or a word in your question.')}</p>`
}
function recall(){
 return `<label class="tiny" for="query">${T('搜尋三則練習筆記','Search three practice notes')}</label><input id="query" type="search" autocomplete="off" maxlength="70" placeholder="${T('你還記得什麼？','What else do you remember?')}" value="${escapeHTML(paper?T('瑜伽','yoga'):state.search)}">${inline(...tags().map(t=>btn('tag','#'+t,'outline',t)))}<div id="results">${searchResults()}</div>`
}
function compare(){
 const mat=choose(
  [['研究需求','EndNote','Zotero'],['Research need','EndNote','Zotero']],
  [['取得方式','購買或使用機構授權','免費、開放原始碼'],['Access','Purchase or institutional license','Free and open source']],
  [['閱讀文章','書目、PDF、註解','書目、PDF、註解'],['Reading','References, PDFs and notes','References, PDFs and notes']],
  [['寫論文','Word、Google Docs 等，先查版本','Word、LibreOffice、Google Docs'],['Writing','Word and Google Docs. Check version.','Word, LibreOffice and Google Docs']],
  [['離開學校','先確認授權與重裝條件','本機桌面版可繼續使用'],['After graduation','Check license and reinstall terms','Keep using the local desktop app']],
  [['額外需求','留意版本與團隊慣用格式','可加外掛。雲端附件有免費額度。'],['Other needs','Check team workflow and version','Plugins available. Free online file storage has a limit.']])
 return `<table>${mat.map((r,i)=>`<tr>${r.map((s,j)=>i&&j?`<td>${s}</td>`:`<th scope="${i?'row':'col'}">${s}</th>`).join('')}</tr>`).join('')}</table>`
}
function interactive(n){
 const chosen=flipped(n),p=state.picks[n]
 switch(n){
 case 8:return quiz(n)+helper(T('臺大圖書館講義　2025/10/16，第 71 頁。2025/11/05，第 4–8 頁。','NTU Library handouts, 16 Oct 2025, p. 71 and 5 Nov 2025, pp. 4–8.'))
 case 3:case 4:case 6:case 11:case 15:case 37:case 40:return quiz(n)
 case 5:return paperContent(noteLead()+bold(titleOfRecord())+`<p>${T('回顧文章列出的身體活動包括瑜伽。','The review lists yoga under physical activities.')}</p>`+hand(sample())+helper(localTag())+(chosen?`<div class="response">${T('第一行是出處。中間是重點。問號是我自己的想法。','The top line is the source. The summary follows. The question belongs to the reader.')}</div>`:'')+flipBtn(n))
 case 7:return paperContent(helper(T('Word 引用示意','Word citation example'))+`<p>${T('文獻回顧提到瑜伽','The review mentions yoga')}${chosen?' <mark>(Hsu et al., 2024)</mark>':''}${T('。','.')}</p>`+(chosen?bold(T('參考文獻節錄','Reference list excerpt'))+`<p class="fine">Hsu, H.-C., et al. (2024). ${nameOfPaper}. <i>Journal of Nursing Management</i>. ${doi}</p>`:helper(T('在句末放入引用，觀察文末如何改變。','Insert the citation and watch the reference list.')))+flipBtn(7))
 case 9:return chosen?`<div class="response">${T('從有權限的來源取得 PDF，拖到正確的書目上，再展開確認。','Obtain a permitted copy, drag the PDF onto the correct record and expand the record to check.')}</div>`+flipBtn(9):flipBtn(9)
 case 10:return compare()
 case 12:case 18:return link(n===12?'zot':'obs')
 case 13:return `<p class="doi">${doi}</p>`+inline(btn('copy',T('複製 DOI','Copy DOI'),'btn','doi'),source('paper',T('取得全文','Get the PDF')))
 case 14:return intervention()
 case 16:return paperContent(bold(T('文件','Documents'))+`<div class="tree"><b>${T('研究筆記　／　筆記庫','Research Notes　/　vault')}</b>${chosen?`<div class="tree">${T('護理師倦怠.md<br>睡眠品質.md','Nurse burnout.md<br>Sleep quality.md')}</div>`:''}</div>`+flipBtn(16))
 case 17:case 29:return noteFilter(n)
 case 19:return helper(T('練習一下，你選了哪個位置？','Practice location for slide 39'))+tabs(choose(['文件','Documents'],['桌面','Desktop']),'location',state.location)+bold(pathOptions()[1])
 case 20:return formatPractice()
 case 21:return mdPractice()
 case 22:return tagTypes()
 case 23:return paperContent(hand(T('夜班護理師能出席嗎？','Can night nurses attend?'))+quiz(n)+btn('copy',T('複製範本','Copy template'),'under','template'))
 case 24:case 28:return writeQuestion(n)
 case 25:return (chosen?hand(personal()):'')+flipBtn(n)
 case 26:return readingLog()
 case 27:return paperContent(noteLead()+`<blockquote lang="en">… yoga for physical activities …</blockquote><p lang="zh-Hant">身體活動方面，文中提到瑜伽。</p>${lang?helper('Chinese translation of the line above.'):''}`+(chosen?bold(T('讀到這裡，我在想……','What I wondered'))+hand(personal()):'')+flipBtn(n))
 case 30:return helper('An Umbrella Review')+quiz(n)
 case 31:return chosen?row(T('外掛整理','Plugin'),T('書目、畫線、頁碼','Record, highlights and pages'))+row(T('我來補充','Reader'),T('問題與判斷','Questions and judgments'))+flipBtn(31):inline(flipBtn(31),shotButton('ws-toolbar'))
 case 32:case 44:return syncSim(n)
 case 33:return assignment()
 case 34:return travel()
 case 35:return inline(link('max'),btn('filetest',T('練習選檔','Pick the file'),'under'))
 case 36:return helper(T('最後在清單確認 ZotMax 已啟用。','Check that ZotMax is enabled in the list.'))
 case 38:return bold(pathOptions()[1])+helper(T('看到「是 Obsidian vault」後按下一步。','Look for a recognized vault before continuing.'))
 case 39:return helper(T('目前開啟的筆記庫','Current vault'))+bold(pathOptions()[1])+quiz(n)
 case 41:return choose(['第一作者 Hsu，年份 2024','First author Hsu, published in 2024'],['篇名含有 Nurse Burnout','Title includes Nurse Burnout'],['PDF 有畫線和我的註解','My highlight and comment appear']).map((t,i)=>`<label class="check"><input type="checkbox" data-check="check${i}" ${paper||state.checks['check'+i]?'checked':''}>${t}</label>`).join('')
 case 42:return (paper?helper(T('看見寫入位置後，到筆記庫搜尋 Hsu。','When the destination appears, search your vault for Hsu.')):inline(btn('sync',T('模擬同步','Simulate sync')),state.synced?btn('go',T('看筆記','See note'),'under',43):''))+(!paper&&state.synced?`<p class="tiny new">${T('模擬寫入','Simulated file')}　${pathOptions()[1]} / Hsu 2024.md</p>`:'')
 case 43:return inline(shotButton('yoga',T('對照這次的原文','Compare the source')),btn('missing',T('少了畫線？','Missing highlight?'),'under'))
 case 45:return aiPractice()
 case 46:return recall()
 case 47:return paperContent(bold(heading())+hand(personal())+bold(T('下一次，我要查……','Next, I’ll check…'))+(paper?`<p>☐ ${taskDefault()}</p>`:field('todo',state.todo,taskDefault(),70)+inline(btn('useTask',T('用範例','Use example'),'under'),btn('addTask',T('加入待辦','Add task')))))
 case 48:return hand(personal())+helper('☐ '+escapeHTML(nextTask()))+inline(btn('download',icon('save')+T('下載我的筆記','Download note')),btn('copy',T('複製筆記','Copy note'),'under','full'),shotButton('yoga',T('回到原文','Check source')))+(paper?source('paper'):inline(btn('kit',T('下載簡報與示範包','Slides and practice files'),'under'),afterClass()))
 default:return ''
 }
}
