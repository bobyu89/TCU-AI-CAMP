const slides=[...document.querySelectorAll('section')],dialog=document.querySelector('dialog'),ct=document.querySelector('#content'),nav=document.querySelector('nav')
let i=0,win,tm
function fit(){
  // On first mobile load innerWidth can include the unscaled 1600px canvas.
  const root=document.documentElement
  root.style.setProperty('--s',Math.min(root.clientWidth/1600,root.clientHeight/900))
}
function heading(){return '<h2>'+(i+1)+' ／ '+info[i][0]+'</h2>'}
// The button on the page shows this to everyone. The script needs the N or P key.
function renderSources(){let links=info[i][2];return links.length?'<h3>延伸閱讀與來源</h3>'+links.map(j=>'<a target="_blank" rel="noopener" href="'+refs[j]+'">'+rn[j]+' ↗</a>').join(''):''}
function renderNote(){return heading()+'<p>'+info[i][1]+'</p>'+renderSources()}
function update(){if(win&&!win.closed){win.document.querySelector('main').innerHTML=renderNote()+'<hr>下一頁　'+(info[i+1]?.[0]||'結束');win.scrollTo(0,0)}}
function go(j){if(document.activeElement?.closest("section,nav")) document.activeElement.blur();i=Math.min(slides.length-1,Math.max(0,j||0));slides.forEach((s,k)=>s.classList.toggle('on',i===k));if(dialog.open)dialog.close();try{history.replaceState(null,'','#'+(i+1))}catch{}update()}
function pop(content){ct.innerHTML=content;dialog.showModal();dialog.scrollTop=0}
// Same slide in the other language. A deck opened from a file may have no neighbour, so it uses the website.
function otherLang(){
 const en=document.documentElement.lang==='en'
 const page=location.protocol==='file:'?'https://tcu-ai-camp.pages.dev/opening/slides'+(en?'':'-en')+'.html'
  :location.pathname.replace(/(-en)?(\.html)?$/,(m,a,ext='')=>(en?'':'-en')+ext)
 return page+'#'+(i+1)
}
function act(cmd){
 if(cmd==='lang'||cmd==='exit'){
  if(win&&!win.closed)win.close()
  location.href=cmd==='lang'?otherLang():location.protocol==='file:'?'https://tcu-ai-camp.pages.dev/opening/':'./'
 }
 if(cmd==='credentials')showCredentials()
 if(cmd==='import')document.querySelector('#load-copy').click()
 if(cmd==='save')exportDeck()
 if(cmd==='version'){aiOnly=!aiOnly;draw();go(2)}

 if(cmd==='prev')go(i-1)
 if(cmd==='next')go(i+1)
 if(cmd==='full'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}
 if(cmd==='sources')pop(heading()+(renderSources()||'<p>這一頁沒有外部來源。</p>'))
 if(cmd==='notes')pop(renderNote()+'<hr><button data-cmd="speaker">獨立講稿視窗 P</button>')
 if(cmd==="list")pop('<h2>課程目錄</h2><div class="tools"><button data-cmd="version">第 3 頁改為'+(aiOnly?'護理與 AI':'僅 AI')+'</button><button data-cmd="import">匯入文稿</button><button data-cmd="save">另存簡報</button></div><label>浮水印濃度　[ 減淡　] 加深　<input type="range" min="20" max="125" step="5" value="'+Math.round((+document.body.style.getPropertyValue("--density")||1)*100)+'" oninput="document.body.style.setProperty(\'--density\',this.value/100)"></label><p>← → 翻頁　F 全螢幕</p><ol>'+info.map(([s],j)=>'<li><a href="#'+(j+1)+'" data-page="'+(j+1)+'">'+s+'</a></li>').join('')+'</ol>')
 if(cmd==='speaker'){
  if(dialog.open)dialog.close()
  if(!win||win.closed){win=open('','_blank','width=650,height=740');if(!win){act('notes');return}win.document.write('<!doctype html><html lang="zh-Hant"><title>講者筆記</title><style>body{font:22px/1.75 sans-serif;padding:1rem;color:#153259}p{white-space:pre-line}a{display:block}button{font-size:21px}</style><button id="prev">← 上一頁</button>　<button id="next">下一頁 →</button><main></main>');win.document.close();win.document.getElementById('prev').onclick=()=>go(i-1);win.document.getElementById('next').onclick=()=>go(i+1);win.onkeydown=e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)}}
 update();win.focus()}
}
window.onkeydown=e=>{if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;let k=e.key.toLowerCase();if(k===' '&&e.target.matches('input,button,a'))return
 if(k==='['||k===']'){
    const level=Number(document.body.style.getPropertyValue('--density'))||1
    document.body.style.setProperty('--density',Math.max(.2,Math.min(1.25,level+(k==='['?-.05:.05))).toFixed(2))
    return
 }
 if(k==='home')go(0);if(k==='end')go(99);let cmd={arrowright:'next',arrowleft:'prev',pagedown:'next',pageup:'prev',' ':'next',f:'full',m:'list',n:'notes',p:'speaker'}[k];if(cmd){e.preventDefault();act(cmd)}}
window.onclick=async e=>{let el=e.target.closest('button,a,input,label');if(!el){reveal();return}if(el.dataset.page){e.preventDefault();go(+el.dataset.page-1)}if(el.dataset.cmd)act(el.dataset.cmd)
 if(el.id==='copy'){try{await navigator.clipboard.writeText(task);el.textContent='已複製題目和筆記'}catch{pop('<h2>請選取並複製</h2><p>'+esc(task)+'</p>')}}}
let touch;window.ontouchstart=e=>{touch=e.touches[0]};window.ontouchend=e=>{if(!touch||dialog.open)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)go(i+(dx<0?1:-1))}
function reveal(){nav.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>nav.classList.remove('show'),2000)}
window.onmousemove=reveal;window.onhashchange=()=>go(parseInt(location.hash.slice(1))-1);window.onresize=fit;fit();go(parseInt(location.hash.slice(1))-1)
