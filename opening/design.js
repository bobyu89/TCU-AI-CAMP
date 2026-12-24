// HTML / SVG layers are independent of the image assets and the copy.
function stylePage(sec,id){
 sec.dataset.id=id
 if(id==='01')return
 let kind=sec.classList
 if(kind.contains('model')){
   const n=+id-9
   const hue=['#86E5D4','#FFC18B','#A8C5FF','#DAE4FA','#8FDCFF','#99C8FF','#C6B9FA','#FFBE80'][n]
   sec.style.setProperty('--tone',hue)
   sec.insertAdjacentHTML('afterbegin','<div class="art a'+[7,6,8,5,6,8,7,5][n]+'" aria-hidden="true"></div>')
   addChart(sec,layout.slides[+id-1].points,id)
 }
 if(kind.contains('quad'))addScatter(sec)
 if(kind.contains('ethics'))sec.insertAdjacentHTML('afterbegin','<div class="art a4" aria-hidden="true"></div>')
 if(kind.contains('comparison')||kind.contains('scores')||kind.contains('quad'))sec.insertAdjacentHTML('afterbegin','<div class="art a'+(id==='21'?7:id==='22'?6:8)+'" aria-hidden="true"></div>')
 if(kind.contains('credentials')&&kind.contains('ai-only')){
   sec.querySelector('thead').remove()
   const rows=sec.querySelectorAll('tr')
   rows.forEach((r,j)=>{
    r.style.setProperty('--order',j)
    r.querySelector('th').insertAdjacentHTML('afterbegin','<em>0'+(j+1)+'</em>')
    const td=r.querySelector('td')
    td.replaceChildren(...td.querySelectorAll('span'))
    const button=document.createElement('button')
    button.className='group-link'
    button.innerHTML=r.querySelector('th').innerHTML
    button.onclick=()=>{const g=selectedGroups()[j];pop('<h2>'+esc(g.group)+'</h2><ul>'+g.items.map(x=>'<li>'+esc(x.full)+'</li>').join('')+'</ul><div class="tools"><button data-cmd="credentials">所有項目</button></div>')}
    r.querySelector('th').replaceChildren(button)
    td.onclick=()=>button.click()
   })
   sec.querySelector('h1 span').innerHTML='<em>AI</em> 證照與研習'
 }
 if(kind.contains('scene')||kind.contains('model')||kind.contains('gate')){
   sec.insertAdjacentHTML('afterbegin','<div class="orbit" aria-hidden="true"><i></i><i></i><i></i></div><div class="rule" aria-hidden="true"></div>')
 }
 sec.querySelectorAll('.rows>div,.checks label,.columns>div,.bars>div').forEach((el,j)=>el.style.setProperty('--order',j))
}
function activate(el,fn){
 el.setAttribute('role','button')
 el.tabIndex=0
 el.onclick=fn
 el.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.stopPropagation();e.preventDefault();fn()}}
}
function addChart(sec,points,id){
 const svg=sec.querySelector('.linechart svg'),dots=[...svg.querySelectorAll('circle')]
 const line=svg.querySelector('polyline'),price=sec.querySelector('.price')
 const first=dots[0].getAttribute('cx'),last=dots.at(-1).getAttribute('cx')
 line.insertAdjacentHTML('beforebegin','<defs><linearGradient id="fill'+id+'" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="var(--tone)" stop-opacity=".19"/><stop offset="100%" stop-color="var(--tone)" stop-opacity="0"/></linearGradient></defs><polygon fill="url(#fill'+id+')" points="'+line.getAttribute('points')+' '+last+',348 '+first+',348"/>')
 svg.querySelectorAll('text[x="37"]').forEach(label=>label.setAttribute('x','20'))
 const tabs=document.createElement('div')
 tabs.className='families'
 tabs.innerHTML=['GPT','Claude','Gemini','Grok','Muse','DeepSeek','Qwen','Mistral'].map((name,j)=>'<button data-page="'+(9+j)+'" '+(j+9===Number(id)?'aria-current="page"':'')+'>'+name+'</button>').join('')
 sec.append(tabs)
 const focus=document.createElement('div')
 focus.className='point-readout'
 focus.setAttribute('aria-live','polite')
 sec.append(focus)
 svg.setAttribute('role','group')
 function pick(index){
   const item=points[index]
   dots.forEach((dot,j)=>{
    dot.classList.toggle('chosen',j===index)
    dot.nextElementSibling.classList.toggle('chosen',j===index)
    dot.nextElementSibling.nextElementSibling.classList.toggle('chosen',j===index)
   })
   focus.classList.remove('renew')
   void focus.offsetWidth
   focus.classList.add('renew')
   focus.innerHTML='<strong>'+esc(item.name)+'</strong><span>'+item.score+' 分</span><i></i><small>固定用量</small><b>'+(item.price?'US$'+item.price:'無對應費率')+'</b>'
 }
 dots.forEach((dot,j)=>{
   const cx=dot.getAttribute('cx')
   svg.insertAdjacentHTML('beforeend','<rect x="'+(cx-74)+'" y="4" width="148" height="423" fill="transparent" class="hit"/>')
   const box=svg.lastElementChild
   box.setAttribute('aria-label',points[j].name+'，'+points[j].score+' 分')
   activate(box,()=>pick(j))
   box.onpointerenter=()=>pick(j)
   box.onfocus=()=>pick(j)
 })
 pick(points.findIndex(x=>+x.score===Math.max(...points.map(q=>+q.score))))
 price.querySelector('span').textContent='固定用量估算　／　USD'
 sec.querySelector('.linechart p').insertAdjacentHTML('beforeend','<small>選取資料點查看費用</small>')
}
function addScatter(sec){
 const points=[...sec.querySelectorAll('svg g')],rows=[...sec.querySelectorAll('.legend>div')].slice(1)
 if(points.length!==rows.length)return
 rows.forEach((row,j)=>{
   function select(){
     const de=points[j].classList.contains('picked')
     document.querySelectorAll('.quad').forEach(s=>{
       for(const sel of ['svg g','.legend>div:not(:first-child)'])
         s.querySelectorAll(sel).forEach((el,k)=>{el.classList.toggle('picked',!de&&k===j);el.classList.toggle('muted',!de&&k!==j)})
     })
   }
   activate(row,select)
   points[j].onclick=select
 })
}
