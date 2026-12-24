// Build both self-contained HTML editions from the same bilingual lesson.
import fs from 'node:fs'
import JSZip from 'jszip'
import {speakerScript} from './speaker.mjs'
import {courses} from '../campus.ts'
import {readShots,standIn} from './shots.mjs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(here, '../../..')
const out = path.join(root, 'public/nursing-lab/tcu')
const read = f => fs.readFileSync(path.join(here,f),'utf8')
const write = (f,data) => fs.writeFileSync(path.join(out,f),data)
// Bob's own copies. The folder is in .gitignore and is never published.
const scripts = path.join(root,'speaker-scripts')
fs.mkdirSync(scripts,{recursive:true})
const chapters = [
  ['找不到那句話','The lost sentence'],
  ['做好的筆記','The finished note'],
  ['裝好三個工具','Install three tools'],
  ['收一篇，畫一句','One paper, one highlight'],
  ['接起來，同步','Connect and sync'],
  ['一個月後找得回來','Find it a month later'],
  ['延伸，課後再看','Extras for after class']
]
const slidesURL='https://tcu-ai-camp.pages.dev/nursing-lab/tcu/slides/'
const zot='https://www.zotero.org/', obs='https://help.obsidian.md/', git='https://github.com/bobyu89/ZotMax/', guide=git+'blob/main/docs/guide/'
const refs={
 site:['正式網站','Course website','https://bobyu89.github.io/personal-website/nursing-lab/tcu/'],
 paper:['公開全文','Full text','https://pmc.ncbi.nlm.nih.gov/articles/PMC11918503/'],
 doi:['文章 DOI','Paper DOI','https://doi.org/10.1155/2024/8544725'],
 zot:['Zotero 下載','Get Zotero',zot+'download/'],
 start:['Zotero 入門','Zotero guide',zot+'support/quick_start_guide'],
 end:['EndNote 官網','EndNote','https://endnote.com/'],
 ntu:['臺大圖書館','NTU Library','https://www.lib.ntu.edu.tw/'],
 new:['Zotero 11 公告','Zotero 11 announcement',zot+'blog/zotero-11/'],
 log:['完整更新紀錄','Full changelog',zot+'support/changelog'],
 buy:['EndNote 價錢','EndNote prices','https://endnote.com/buy/'],
 store:['Zotero 雲端價錢','Zotero storage',zot+'storage'],
 fusion:['EndNote Fusion','EndNote Fusion','https://endnote.com/fusion/'],
 migrate:['轉移書目','Importing records',zot+'support/kb/endnote_import'],
 storage:['附件空間','File storage',zot+'storage'],
 word:['插入引用','Citing sources',zot+'support/word_processor_integration'],
 pdf:['PDF 閱讀器','PDF reader',zot+'support/pdf_reader'],
 obs:['Obsidian 下載','Get Obsidian','https://obsidian.md/download'],
 intro:['Obsidian 說明','Obsidian Help',obs],
 md:['Markdown 語法','Formatting',obs+'syntax'],
 tag:['標籤','Tags',obs+'tags'],
 link:['內部連結','Internal links',obs+'links'],
 max:['ZotMax 外掛','Get ZotMax',git+'releases/latest'],
 project:['ZotMax 專案','ZotMax project',git],
 setup:['設定說明','Setup guide',guide+'setup.md'],
 read:['閱讀與評讀','Reading guide',guide+'5-read.md'],
 faq:['常見問題','Troubleshooting',guide+'faq.md']
}
// course.txt keeps every page's words, layout and time together. Pages are
// addressed by name, so adding one never means renumbering the exercises.
const keys={T:'title',W:'where',B:'body',S:'see',N:'stuck',K:'script',A:'action',H:'help'}
const views=['splash','hero','lab','sheet','wide'], kinds=['story','play','do']
let elapsed=0
const pages=read('course.txt').split(/\r?\n/).filter(l=>!l.startsWith('# ')&&l!=='#').join('\n').trim().split(/\n(?=\[)/).map((entry,i)=>{
 const [head,...rest]=entry.trim().split('\n')
 const [,id,chapter,seconds,view,kind,extra]=head.match(/^\[(\w+)\] (\d) (\d+) (\w+) (\w+)(.*)$/)||[]
 if(!id||!views.includes(view)||!kinds.includes(kind))throw Error('Check the heading '+head)
 const option=Object.fromEntries(extra.trim().split(/\s+/).map(x=>x.split('=')))
 const lang=rest.join('\n').split('\n--\n').map(block=>{
  const words=Object.fromEntries(block.trim().split('\n').map(l=>{
   if(!keys[l[0]]||l[1]!==' ')throw Error(id+' has an unknown line: '+l)
   return [keys[l[0]],l.slice(2).trim()]
  }))
  words.help||=words.stuck
  for(const k of ['title','body','script','action','help',...(kind==='do'?['where','see','stuck']:[])])if(!words[k])throw Error(id+' needs '+k)
  return words
 })
 if(lang.length!==2)throw Error(id+' needs both languages')
 const page={id,n:i+1,chapter:chapter-1,duration:+seconds,start:elapsed,view,kind,lang,art:option.art,shot:option.shot||'',links:(option.links||'').split(',').filter(Boolean)}
 elapsed+=page.duration
 return page
})
const numbers=Object.fromEntries(pages.map(p=>[p.id,p.n]))
for(const p of pages)for(const t of p.lang)for(const k in t)t[k]=t[k].replace(/\{(\w+)\}/g,(_,id)=>{
 if(!numbers[id])throw Error(p.id+' points to a missing page '+id)
 return numbers[id]
})
const last=pages.findIndex(p=>p.chapter===chapters.length-1)
if(elapsed!==3600||pages.some((p,i)=>i&&(p.chapter<pages[i-1].chapter||p.chapter>pages[i-1].chapter+1))||pages.slice(last).some(p=>p.duration)) throw Error('Check timing and chapter order: '+elapsed+' seconds')
if(pages.length!==courses.literature.units.talk.pages) throw Error('Update the page count in campus.ts to '+pages.length)
for(const p of pages)for(const k of p.links)if(!refs[k])throw Error(p.id+' has an unknown source '+k)
const materials={chapters,pages,refs,classPages:last}
const asset=(file)=>{
 const mime={woff:'font/woff',jpg:'image/jpeg',webp:'image/webp',png:'image/png',svg:'image/svg+xml',zip:'application/zip'}[file.split('.').pop()]
 return 'data:'+mime+';base64,'+fs.readFileSync(file).toString('base64')
}
// Set fixed dates so unchanged teaching materials produce identical downloads.
const zip = new JSZip()
const englishZip = new JSZip()
const kitDir = path.join(here, 'practice')
for (const file of fs.readdirSync(kitDir, {recursive:true}).sort()) {
 const diskPath = path.join(kitDir, file)
 if (!fs.statSync(diskPath).isFile()) continue
 const name=file.replaceAll(path.sep,'/')
 const bytes=fs.readFileSync(diskPath)
 const options={createFolders:false,date:new Date('2026-12-23T00:00:00Z')}
 zip.file(name,bytes,options)
 if (name.startsWith('TCU-Demo-EN/') || ['00-Start-here.txt','01-AI-EN.txt','Hsu-2024.ris'].includes(name)) {
  englishZip.file(name,bytes,options)
 }
}
write('TCU-demo.zip',await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}))
write('TCU-demo-en.zip',await englishZip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}))
const assets={qr:asset(path.join(out,'qr.svg')),open:asset(path.join(out,'slides-qr.svg')),pack:asset(path.join(out,'TCU-demo.zip'))}
const picture=name=>{
 const file=name==='yoga'?'yoga.jpg':name+'.webp'
 const location=name.startsWith('zm-')?'zotmax':/^(ob|md|ws|zt)-/.test(name)?'obsidian-course':''
 assets[name]=asset(name==='hero'?path.join(out,'forest.webp'):location?path.join(root,'public/img',location,file):path.join(here,'art',file))
}
for(const name of new Set([...pages.map(p=>p.art),'yoga','zm-19-manual-ai','zm-20-pasted','zm-21-saved']))picture(name)
// Per language: [image, caption, alternative text]. No image means a drawn sketch.
const shotOf=readShots(path.join(here,'shots')), shots={}, waiting=[]
for(const id of new Set(pages.map(p=>p.shot).filter(Boolean))){
 const {files,alt,marks}=shotOf(id), old=standIn[id]
 shots[id]=[0,1].map(l=>{
  if(files[l]){assets[id+(l?'-en':'')]=asset(files[l]);return [id+(l?'-en':''),marks[l],alt[l]]}
  if(l&&files[0]&&old){assets[id]=asset(files[0]);return [id,'Screenshot in Chinese. The buttons are in the same places.',alt[1]]}
  if(old){picture(old[0]);return [old[0],old[1+l],alt[l]]}
  return ['','',alt[l]]
 })
 if(!files[0])waiting.push(id)
}
Object.assign(materials,{shots,slidesURL})
if(process.argv[2]==='--meta'&&process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(materials))
const shell=read('shell.html')
const js=[read('activities.js'),read('player.js')].join('\n')
const css=read('style.css').replace(/@@([\w.-]+)/g,(_,f)=>asset(path.join(here,'art',f)))
const licenses=read('art/fonts.txt').replaceAll('--','—')
// Keep help, page tracking and the language switch available in a single HTML.
// Only the hosted course writes a bookmark. Exercises never leave the page.
const catalog=JSON.stringify({literature:courses.literature}).replaceAll('<','\\u003c')
const shared=filename=>fs.readFileSync(path.join(root,'public/learn',filename),'utf8')
const campus=code=>`<script>
window.TcuCourses=${catalog}
if(location.protocol==='file:'||!location.pathname.includes('/nursing-lab/tcu/slides/')) document.documentElement.dataset.offline||='${code}'
</script>
<script data-tcu="talk" data-campus-base="../../../" data-language="${code}">${shared('core.js')}</script>
<script>${shared('coach.js')}</script>`
for(const lang of [0,1]){
 fs.writeFileSync(path.join(scripts,lang?'TCU-Script-en.md':'TCU-Script.md'),speakerScript(materials,lang))
 const html=shell.replace('@@locale',lang?'en':'zh-Hant-TW').replace('@@title',lang?'One Paper, Three Tools':'一篇文章，三個工具')
  .replace('@@campus',()=>campus(lang?'en':'zh')).replace('@@style',()=>css).replace('@@script',()=>[
    'const initialLanguage='+lang,
    'const lesson='+JSON.stringify(materials).replaceAll('<','\\u003c'),
    'const images='+JSON.stringify(assets),js
  ].join('\n')).replace('@@licenses',()=>licenses)
 write(lang?'slides/en.html':'slides/index.html',html)
}
console.log('Forest workshop · 2 × '+pages.length+' slides · '+elapsed/60+' minutes')
if(waiting.length)console.log('Waiting for screenshots: '+waiting.join(' '))
