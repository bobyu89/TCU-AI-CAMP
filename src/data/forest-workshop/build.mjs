// Build both self-contained HTML editions from the same bilingual lesson.
import fs from 'node:fs'
import JSZip from 'jszip'
import {speakerScript} from './speaker.mjs'
import {courses} from '../campus.ts'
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
const timing = [
  [55,80,75,80,70],
  [50,55,65,55,90,45,125,125,110],
  [50,55,60,75,90,70,70,60,70,120],
  [55,60,50,60,60,65,70],
  [65,85,90],
  [80,100,80,85,75,65,70,115,90,100,100],
  [65,55,60]
]
const chapters = [
  ['那句話在哪裡？','Finding the lost sentence'],
  ['文獻管理','Reference management'],
  ['研究筆記','A notebook for research'],
  ['我為什麼做 ZotMax','Why I built ZotMax'],
  ['三個工具的分工','How the tools work together'],
  ['跟著做一遍','Your first sync'],
  ['找回原文','Back to the paper']
]
const art = [
 'hero','pile','field3','lab1','lab0',
 'shelves0','shelves3','shelves2','shelves3','shelves1','shelves1','shelves0','shelves3','lab3',
 'writing0','writing3','writing1','writing0','writing3','lab2','writing0','writing1','writing2','lab2',
 'memory0','return0','memory2','memory1','writing2','return2','memory3',
 'link0','link1','link2',
 'field0','link3','field0','writing0','field1','field2','lab3','link2','field3','return1','return2',
 'lab4','return3','lab5'
]
const zot='https://www.zotero.org/', obs='https://help.obsidian.md/', git='https://github.com/bobyu89/ZotMax/', guide=git+'blob/main/docs/guide/'
const refs={
 site:['正式網站','Course website','https://bobyu89.github.io/personal-website/nursing-lab/tcu/'],
 paper:['公開全文','Full text','https://pmc.ncbi.nlm.nih.gov/articles/PMC11918503/'],
 doi:['文章 DOI','Paper DOI','https://doi.org/10.1155/2024/8544725'],
 zot:['Zotero 下載','Get Zotero',zot+'download/'],
 start:['Zotero 入門','Zotero guide',zot+'support/quick_start_guide'],
 end:['EndNote 官網','EndNote','https://endnote.com/'],
 ntu:['臺大圖書館','NTU Library','https://www.lib.ntu.edu.tw/'],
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
const sources=[
 '','','','','paper','start','end','ntu','start','end word storage','migrate','zot','paper doi','paper pdf',
 'paper','intro','tag','obs','intro','md','md','tag link','md','tag',
 '','','','','tag','paper','project','read','setup','setup',
 'max setup','setup','setup','setup','setup','setup faq','paper','read setup','read','read','paper setup','paper','paper','paper doi'
]
const shots = {
 9:['zt-01-home'],12:['zm-01-zotero-win','zm-01-zotero-mac'],13:['zm-14-wand','zm-15-library'],14:['yoga'],
 18:['zm-02-obsidian-win','zm-02-obsidian-mac','ob-01-welcome'],19:['ob-02-vault','ob-03-first-open'],
 20:['md-head-reading'],31:['ws-toolbar'],
 35:['zm-03-zotmax-release'],36:['zm-04-tools-menu','zm-05-gear','zm-06-pick-xpi','zm-07-installed'],
 37:['ws-wiz1'],38:['ws-wiz2','ws-ob-picker'],41:['yoga','zm-15-library'],
 42:['ws-wiz4','ws-toolbar'],43:['note','ws-note1'],44:['note'],
 45:['zm-19-manual-ai','zm-20-pasted','zm-21-saved'],46:['yoga'],48:['yoga']
}
const times=timing.flatMap((sec,chapter)=>sec.map(duration=>({chapter,duration})))
let elapsed=0
const pages=read('course.txt').trim().split(/\r?\n\s*\r?\n/).map((entry,i)=>{
 const lines=entry.split(/\r?\n/)
 const n=i+1
 if (+lines.shift()!==n||lines.length!==10) throw Error('Expected a number and ten lines for slide '+n)
 const lang=[0,5].map(j=>({title:lines[j],body:lines[j+1],script:lines[j+2],action:lines[j+3],help:lines[j+4]}))
 const page={n, ...times[i],start:elapsed,lang,art:art[i],shots:shots[n]||[],links:sources[i].split(' ').filter(Boolean)}
 elapsed+=page.duration
 return page
})
if(elapsed!==3600||pages.length!==48||art.length!==48||sources.length!==48) throw Error('Check timing, pages, art or source links')
const materials={chapters,pages,refs}
if(process.argv[2]==='--meta'&&process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(materials))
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
const assets={qr:asset(path.join(out,'qr.svg')),pack:asset(path.join(out,'TCU-demo.zip'))}
for(const name of new Set([...art,...Object.values(shots).flat()])){
 const file=name==='yoga'?'yoga.jpg':name==='note'?'note.png':name+'.webp'
 const location=name.startsWith('zm-')?'zotmax':/^(ob|md|ws|zt)-/.test(name)?'obsidian-course':''
 assets[name]=asset(name==='hero'?path.join(out,'forest.webp'):location?path.join(root,'public/img',location,file):path.join(here,'art',file))
}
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
