const {layout,creds}=JSON.parse(document.getElementById('layout-data').textContent)
const {refs,rn}=layout,info=[]
const jsonEl=document.getElementById('copy-data')
let copy=JSON.parse(jsonEl.textContent),task,aiOnly=document.body.dataset.version==='ai'
const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function selectedGroups(){
 if(!aiOnly)return creds
 const ai=creds[3].items,lab=creds[4].items
 return [
 {group:'專業認證',items:ai.slice(0,2)},
 {group:'應用與素養',items:ai.slice(2)},
 {group:'工具與開發',items:lab.slice(0,2)},
 {group:'培訓與實作',items:lab.slice(2)},creds[5]]
}
function credentialTable(sec){
 const groups=selectedGroups()
 sec.classList.toggle('ai-only',aiOnly)
 if(aiOnly)sec.querySelector('h1 span').textContent='AI 證照與研習'
 sec.querySelector('tbody').innerHTML=groups.map(({group,items},j)=>{
 const breaks=(aiOnly?{1:[2]}:{3:[2,4],4:[2]})[j]||[]
 return '<tr><th scope="row">'+esc(group)+'</th><td>'+items.map(({short},idx)=>{
 let br=breaks.includes(idx+1)
 return '<span class="'+(br?'break':'')+'">'+esc(short)+'</span>'+(br?'<br>':'')
 }).join('')+'</td></tr>'
 }).join('')
 sec.querySelector('.details').textContent='查看 '+groups.flatMap(g=>g.items).length+' 項完整名稱　↗'
}
function showCredentials(){
 pop('<h2>'+info[2][0]+'</h2>'+selectedGroups().map(({group,items})=>'<h3>'+esc(group)+'</h3><ul>'+items.map(({full})=>'<li>'+esc(full)+'</li>').join('')+'</ul>').join(''))
}
function draw(){
 const root=document.querySelector('body>main')
 info.length=0
 task=copy['23']['練習題']
 layout.slides.forEach(({id,cls,html,ids},j)=>{
  const s=copy[id],sec=root.children[j]||document.createElement('section')
  sec.className=cls
  sec.innerHTML=html+(j?'<footer>TCU AI CAMP　 /　 '+id+'　·　'+layout.slides.length+'</footer>':'')
  for (const el of sec.querySelectorAll('[data-text]'))el.textContent=s[el.dataset.text]
  if(id==='03')credentialTable(sec)
  stylePage(sec,id)
  const title=(id==='03'&&aiOnly?'AI 證照與研習':s.標題.replaceAll('\n','')+(s.標題英文||''))
  sec.setAttribute('aria-label',(j+1)+' '+title)
  if(!sec.parentNode)root.append(sec)
  info.push([esc(title),esc(s.講稿+(s.練習題?'\n\n'+task:'')),ids])
 })
}
draw()
function exportDeck(){
 const root=document.documentElement.cloneNode(true)
 root.removeAttribute('style')
 root.querySelector('body').dataset.version=aiOnly?'ai':'both'
 root.querySelector('main').replaceChildren()
 root.querySelector('nav').removeAttribute('class')
 root.querySelector('dialog').removeAttribute('open')
 root.querySelector('#content').replaceChildren()
 root.querySelector('#copy-data').textContent=JSON.stringify(copy).replaceAll('<','\\u003c')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['<!doctype html>',root.outerHTML],{type:'text/html;charset=utf-8'}))
 a.download='Opening-'+(aiOnly?'AI':'Nursing-AI')+'.html'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
function checkFit(){
 const flags=[]
 for(const [n,s] of slides.entries()){
  s.classList.add('on')
  const rect=s.getBoundingClientRect()
  const parts=[...s.querySelectorAll('article>*,aside, .columns,.rows,.lead,table,h1,.entry,.checks, .bars, .quote')]
  if(parts.some(el=>{const a=el.getBoundingClientRect()
   return a.bottom>rect.top+rect.height*.916||a.top<rect.top+rect.height*.027||a.right>rect.right+1||el.scrollWidth>el.clientWidth+3}))flags.push(n+1)
  s.classList.toggle('on',i===n)
 }
 return flags
}
document.querySelector('#load-copy').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 try{
  const next=JSON.parse((await f.text()).replace(/^\uFEFF/,''))
  for (const [id,row] of Object.entries(copy)){
   if(!next[id]||Object.keys(row).some(k=>typeof next[id][k]!=='string')||Object.keys(next[id]).length!==Object.keys(row).length)throw Error(id)
  }
  if(next['01'].標題!==copy['01'].標題||Object.keys(next).length!==layout.slides.length)throw Error('fixed')
  copy=next
  draw();go(i)
  const issues=checkFit()
  pop('<h2>文稿已匯入</h2><p>'+(issues.length?'請檢查第 '+issues.join('、')+' 頁的文字長度。':'已套用到全套簡報。')+' 變更只在這個視窗生效，請另存簡報。</p><div class="tools"><button data-cmd="save">另存簡報</button></div>')
 }catch(ex){pop('<h2>無法匯入</h2><p>請保留原本的頁碼、欄位和封面標題，並確認檔案為有效的 JSON。</p>')}
 e.target.value=''
}
