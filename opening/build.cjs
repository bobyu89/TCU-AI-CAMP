const fs=require('fs')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8')
const src=f=>fs.readFileSync('assets/'+f).toString('base64')
const embed=obj=>JSON.stringify(obj).replace(/</g,'\\u003c')
const raw={layout:read('layout.json'),creds:read('credentials.json')}
const wrap=(name,weight,file,type,range)=>'@font-face{font-family:'+name+';font-weight:'+weight+';src:url(data:font/'+type+';base64,'+src(file+'.'+type)+') format("'+type+'")'+(range?';unicode-range:'+range:'')+'}'
const han=/[\u3400-\u9fff]/

// english.json holds every fixed phrase outside copy-en.json. An unused or missing phrase stops the build.
function translate(text,pairs){
 for(const [from,to] of pairs){
  if(!text.includes(from))throw Error('Not found in the Chinese deck: '+from)
  text=text.replaceAll(from,()=>to)
 }
 return text
}
function english(layout,creds,script){
 const en=JSON.parse(read('english.json')),used=new Set()
 const phrase=x=>{if(x in en.layout){used.add(x);return en.layout[x]}return x}
 layout.rn=layout.rn.map(phrase)
 layout.refs=layout.refs.map(phrase)
 for(const s of layout.slides){
  if(s.id==='01')s.html=en.cover
  s.html=s.html.replace(/>([^<>]+)</g,(m,x)=>'>'+(x.endsWith(' ↗')&&!(x in en.layout)?phrase(x.slice(0,-2))+' ↗':phrase(x))+'<')
   .replace(/(aria-label|href)="([^"]*)"/g,(m,k,x)=>k+'="'+phrase(x).replaceAll('，',', ').replace('還沒有分數','no score yet')+'"')
  if(han.test(s.html.replace(/data-text="[^"]*"/g,'')))throw Error('Chinese text left on slide '+s.id)
 }
 for(const x of Object.keys(en.layout))if(!used.has(x))throw Error('Unused phrase: '+x)
 for(const g of creds){
  g.group=en.credentials[g.group]
  for(const item of g.items)for(const [k,n] of [['short',0],['full',1]]){
   const to=en.credentials[item[k]]
   if(to)item[k]=Array.isArray(to)?to[n]:to
   else if(han.test(item[k]))throw Error('Missing credential: '+item[k])
  }
 }
 script=translate(script,en.script)
 if(han.test(script.replace(/標題英文|標題|講稿|練習題/g,'')))throw Error('Chinese text left in the scripts')
 return {en,layout,creds,script}
}

function build(lang){
const isEn=lang==='en',copy=JSON.parse(read(isEn?'copy-en.json':'copy.json'))
let layout=JSON.parse(raw.layout),creds=JSON.parse(raw.creds),en
let script=read('design.js')+'\n'+read('render.js')+'\n'+read('viewer.js')
if(isEn)({en,layout,creds,script}=english(layout,creds,script))
let fonts=['ser','sans','bold'].map((f,i)=>wrap(i?'sansTC':'serTC',i===1?'400':'700',f,'woff')).join('')
const latin='U+0000-00FF,U+2010-2027,U+20AC,U+2212'
if(isEn)fonts+=wrap('serTC','700','latin-serif','woff2',latin)+wrap('sansTC','400','latin-sans','woff2',latin)+wrap('sansTC','700','latin-bold','woff2',latin)
let style=read('theme.css')+read('watermark.css')+(isEn?read('english.css'):'')
for(const id of ['cover','B1','B2','sky','greek','coast']){
 let done=false
 style=style.replaceAll('var(--'+id+')',()=>{done=true;return 'url("data:image/webp;base64,'+src((isEn&&id==='cover'?'cover-en':id)+'.webp')+'")'})
 if(!done)throw Error(id)
}
const qr='data:image/svg+xml;base64,'+src(isEn?'qr-en.svg':'qr.svg')
if(!layout.slides[22].html.includes('src="qr.svg"'))throw Error('Missing QR code on slide 23')
layout.slides[22].html=layout.slides[22].html.replace('src="qr.svg"',()=>'src="'+qr+'"')
for(const s of layout.slides){
 for (const m of s.html.matchAll(/data-text="([^"]+)"/g))if(typeof copy[s.id][m[1]]!=='string')throw Error('Missing '+s.id+m[1])
}
const label=x=>isEn?en.page[x]:x
const html='<!DOCTYPE html><html lang="'+(isEn?'en':'zh-Hant-TW')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+(isEn?en.title:'用 AI 做研究，從哪裡開始？｜TCU AI CAMP')+'</title><style>'+fonts+'/* Noto CJK '+read("assets/OFL.txt")+(isEn?read('assets/OFL-latin.txt'):'')+'\n */'+style+'</style></head><body data-version="ai"><main></main><nav><button data-cmd="prev">←</button><button data-cmd="list">'+label('目錄')+'</button><button data-cmd="sources">'+label('來源')+'</button><button data-cmd="lang" lang="'+(isEn?'zh-Hant-TW':'en')+'">'+(isEn?'中文':'English')+'</button><button data-cmd="exit">'+label('離開')+'</button><button data-cmd="full">'+label('全螢幕')+'</button><button data-cmd="next">→</button></nav><dialog><button onclick="this.parentNode.close()">'+label('關閉')+'</button><div id="content"></div></dialog><input id="load-copy" type="file" accept=".json,application/json" hidden><script id="copy-data" type="application/json">'+embed(copy)+'</script><script id="layout-data" type="application/json">'+embed({layout,creds})+'</script><script>'+script+'</script></body></html>'
fs.writeFileSync(isEn?'Opening-en.html':'Opening.html',html)
}
// The QR code on slide 23 opens this page. It shows the same question as the copy button.
function question(lang){
 const isEn=lang==='en',s=JSON.parse(read(isEn?'copy-en.json':'copy.json'))['23']
 const t=isEn
  ?{title:'Test your AI with one question',intro:'Open a new chat in the AI you normally use and turn off web search. Then follow the two steps.',one:'1. Paste the question and both notes',two:'2. Then ask a follow-up',copy:'Copy',done:'Copied',pick:'Text selected. Copy it now.',other:'中文',href:'question'}
  :{title:'拿一題，考考你的 AI',intro:'打開平常用的 AI，開一個新對話，關掉上網搜尋，再照兩個步驟做。',one:'1. 貼上題目和兩則筆記',two:'2. 再追問一次',copy:'複製',done:'已複製',pick:'文字已選取，請按複製',other:'English',href:'question-en'}
 const esc=x=>x.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))
 const box=(head,text,id)=>'<h2>'+head+'</h2><pre id="'+id+'">'+esc(text)+'</pre><button data-for="'+id+'">'+t.copy+'</button>'
 fs.writeFileSync(isEn?'question-en.html':'question.html','<!DOCTYPE html><html lang="'+(isEn?'en':'zh-Hant-TW')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+t.title+'｜TCU AI CAMP</title><style>'
  +'body{margin:0;background:#f7f1e3;color:#142f53;font:18px/1.75 "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}main{max-width:680px;margin:auto;padding:24px 20px 56px}h1{font-size:28px;line-height:1.4;margin:20px 0 8px}h2{font-size:20px;margin:36px 0 10px;color:#964026}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:17px;margin:0;padding:16px;background:#fffdf7;border:1px solid #d9cdb4;border-radius:6px}button{width:100%;min-height:52px;margin-top:12px;border:0;border-radius:6px;background:#142f53;color:#fff;font:inherit;font-weight:700;cursor:pointer}a{color:#964026}'
  +'</style></head><body><main><a href="'+t.href+'" lang="'+(isEn?'zh-Hant-TW':'en')+'">'+t.other+'</a><h1>'+t.title+'</h1><p>'+t.intro+'</p>'
  +box(t.one,s.練習題,'question')+box(t.two,s.追問強調.replace(/[「」“”]/g,''),'followup')
  +'</main><script>document.querySelectorAll("button").forEach(b=>b.onclick=async()=>{const el=document.getElementById(b.dataset.for);let ok=true;try{await navigator.clipboard.writeText(el.textContent)}catch{getSelection().selectAllChildren(el);ok=document.execCommand("copy")}b.textContent=ok?'+JSON.stringify(t.done)+':'+JSON.stringify(t.pick)+'})</script></body></html>')
}
for(const lang of ['zh','en']){
 build(lang)
 question(lang)
}
