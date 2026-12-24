// 操作圖一律用代號取用。新截圖放進 shots/ 後重建即可：
//   shots/<代號>.webp      中文介面
//   shots/<代號>-en.webp   英文介面
//   shots/manifest.json    alt 是替代文字，marks 是圖上每個編號的意思
// 還沒有截圖時，先用 standIn 指定的舊圖，並在圖說寫明哪裡不一樣。
// 沒有列在 standIn 的代號，改用 activities.js 的 sketch() 畫出示意圖，
// 因為手邊的舊圖框的是別的按鈕，或拍的是別篇文章。
import fs from 'node:fs'
import path from 'node:path'
export const standIn={
 a1:['zm-01-zotero-win','舊圖，寫的是第 10 版。現在會寫 11。今天只按 1 號。','An older picture that says version 10. The page now says 11. Today you only need number 1.'],
 a2:['zm-01-zotero-win','看右邊 2 號，瀏覽器用的 Connector。','See number 2 on the right, the browser Connector.'],
 a3:['ws-ob-download','網頁會認出你的電腦。Mac 選 macOS。','The page recognizes your computer. On a Mac choose macOS.'],
 a4:['zm-03-zotmax-release','舊圖，版本號會不一樣。認最後的 .xpi。','An older picture. The version number changes, so look for .xpi.'],
 a6:['zm-04-tools-menu','先按「工具」，再選「附加元件」。','Tools first, then Plugins.'],
 a7:['zm-05-gear','齒輪在右上角。','The gear is at the top right.'],
 a8:['zm-06-pick-xpi','版本號會不一樣。認 zotero-bridge 和 .xpi。','The version number may differ. Look for zotero-bridge and .xpi.'],
 a9:['zm-07-installed','開關是藍色就好了。','A blue switch means it is on.'],
 b1:['ws-add-doi','圖裡是別篇的號碼。先找到魔術棒就好。','The number shown is another paper’s. For now just find the wand.'],
 b5:['yoga','這張已經畫好線了。你現在只要找到這一句。','This one is already highlighted. For now just find the sentence.'],
 b6:['yoga','右邊是畫好的樣子。','The finished highlight is on the right.'],
 b7:['yoga','左邊就是寫好的註解。','The finished comment is on the left.'],
 c1:['ob-01-welcome','「儲存庫」就是筆記庫。','This screen creates or opens a vault.'],
 c2:['ob-02-vault','名稱和位置都要看。','Check both the name and the location.'],
 c4:['ob-05-new-note','新增筆記在檔案清單上面。','The new note icon is above the file list.'],
 d1:['ws-wiz1','先選，再按比較長的按鈕。','Choose the option, then the longer button.'],
 d3:['ws-wiz2','先看 1 號和 2 號，選 Obsidian，再選資料夾。','Start with numbers 1 and 2. Choose Obsidian, then the folder.'],
 d5:['ws-wiz2','看「是 Obsidian vault」那一行，再按下一步。','Find the line about the Obsidian vault, then choose Next.']
}
const text=v=>typeof v==='string'?v:v?.text??v?.label??v?.meaning??''
const pair=(entry,name)=>{
 const v=entry?.[name],cap=l=>entry?.[name+l]??entry?.[name+'_'+l.toLowerCase()]
 if(Array.isArray(v)&&v.length&&v.every(x=>x&&typeof x==='object'&&!Array.isArray(x)&&('zh' in x||'en' in x)))
  return [v.map(x=>text(x.zh)),v.map(x=>text(x.en))]
 if(Array.isArray(v))return [v[0],v[1]]
 if(v&&typeof v==='object')return [v.zh,v.en]
 return [cap('Zh')??v,cap('En')??v]
}
const line=v=>(Array.isArray(v)?v.map(text).filter(Boolean).map((s,i)=>/^\d/.test(s)?s:(i+1)+' '+s).join('　'):text(v))
// The capture script writes a list. Hand-written entries use an object. Accept both.
export function readShots(dir){
 const file=path.join(dir,'manifest.json')
 let list=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{}
 list=list.shots??list
 const entries=Array.isArray(list)?Object.fromEntries(list.map(x=>[x.id,x])):list
 return id=>{
  const entry=entries[id]||{},twin=entries[id+'-en']||{}
  const alt=pair(entry,'alt'),marks=pair(entry,'marks')
  const own=(e,name)=>{const p=pair(e,name);return p[1]??p[0]}
  return {
   files:[id+'.webp',id+'-en.webp'].map(f=>fs.existsSync(path.join(dir,f))?path.join(dir,f):null),
   alt:[alt[0]??'',own(twin,'alt')??alt[1]??''].map(text),
   marks:[line(marks[0]),line(own(twin,'marks')??marks[1])]
  }
 }
}
