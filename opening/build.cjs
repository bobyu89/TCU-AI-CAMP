const fs=require('fs')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8')
const src=f=>fs.readFileSync('assets/'+f).toString('base64')
const embed=obj=>JSON.stringify(obj).replace(/</g,'\\u003c')
const layout=JSON.parse(read('layout.json')), creds=JSON.parse(read('credentials.json')),copy=JSON.parse(read('copy.json'))
const fonts=['ser','sans','bold'].map((f,i)=>'@font-face{font-family:'+(i?'sansTC':'serTC')+';font-weight:'+(i===1?'400':'700')+';src:url(data:font/woff;base64,'+src(f+'.woff')+') format("woff")}').join('')
let style=read('theme.css')+read('watermark.css')
for(const id of ['cover','B1','B2','sky','greek','coast']){
 let done=false
 style=style.replaceAll('var(--'+id+')',()=>{done=true;return 'url("data:image/webp;base64,'+src(id+'.webp')+'")'})
 if(!done)throw Error(id)
}
for(const s of layout.slides){
 for (const m of s.html.matchAll(/data-text="([^"]+)"/g))if(typeof copy[s.id][m[1]]!=='string')throw Error('Missing '+s.id+m[1])
}
const html='<!DOCTYPE html><html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>用 AI 做研究，從哪裡開始？｜TCU AI CAMP</title><style>'+fonts+'/* Noto CJK '+read("assets/OFL.txt")+'\n */'+style+'</style></head><body data-version="ai"><main></main><nav><button data-cmd="prev">←</button><button data-cmd="list">目錄</button><button data-cmd="notes">講稿與來源</button><button data-cmd="full">全螢幕</button><button data-cmd="next">→</button></nav><dialog><button onclick="this.parentNode.close()">關閉</button><div id="content"></div></dialog><input id="load-copy" type="file" accept=".json,application/json" hidden><script id="copy-data" type="application/json">'+embed(copy)+'</script><script id="layout-data" type="application/json">'+embed({layout,creds})+'</script><script>'+read('design.js')+'\n'+read('render.js')+'\n'+read('viewer.js')+'</script></body></html>'
fs.writeFileSync('Opening.html',html)
