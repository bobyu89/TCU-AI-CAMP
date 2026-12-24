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
for(const s of layout.slides){
 for (const m of s.html.matchAll(/data-text="([^"]+)"/g))if(typeof copy[s.id][m[1]]!=='string')throw Error('Missing '+s.id+m[1])
}
const label=x=>isEn?en.page[x]:x
const html='<!DOCTYPE html><html lang="'+(isEn?'en':'zh-Hant-TW')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+(isEn?en.title:'用 AI 做研究，從哪裡開始？｜TCU AI CAMP')+'</title><style>'+fonts+'/* Noto CJK '+read("assets/OFL.txt")+(isEn?read('assets/OFL-latin.txt'):'')+'\n */'+style+'</style></head><body data-version="ai"><main></main><nav><button data-cmd="prev">←</button><button data-cmd="list">'+label('目錄')+'</button><button data-cmd="notes">'+label('講稿與來源')+'</button><button data-cmd="full">'+label('全螢幕')+'</button><button data-cmd="next">→</button></nav><dialog><button onclick="this.parentNode.close()">'+label('關閉')+'</button><div id="content"></div></dialog><input id="load-copy" type="file" accept=".json,application/json" hidden><script id="copy-data" type="application/json">'+embed(copy)+'</script><script id="layout-data" type="application/json">'+embed({layout,creds})+'</script><script>'+script+'</script></body></html>'
fs.writeFileSync(isEn?'Opening-en.html':'Opening.html',html)
}
build('zh')
build('en')
