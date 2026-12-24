// Written to speaker-scripts/, which git ignores. Never copy the result into public/.
export function speakerScript(lesson,lang) {
 const {pages,chapters,refs}=lesson
 const choose=(zh,en)=>lang?en:zh
 const pad=value=>String(value).padStart(2,'0')
 const time=seconds=>pad(Math.floor(seconds/60))+':'+pad(seconds%60)
 const title=p=>p.lang[lang].title.replace('~',choose('',' '))
 const span=(a,b=a)=>time(a.start)+' – '+time(b.start+b.duration)
 const outline=chapters.map((names,i)=>{
   const group=pages.filter(p=>p.chapter===i)
   const first=group[0],last=group[group.length-1]
   return '| '+span(first,last)+' | '+pad(first.n)+'–'+pad(last.n)+' | '+names[lang]+' |'
 }).join('\n')
 const intro=[
   '# '+title(pages[0])+choose('　逐頁講稿',' · Speaker script'),
   choose('游明勳 Bob　／　慈濟大學教師交流　／　60 分鐘，48 頁','Bob Yu · Tzu Chi University · 60 minutes, 48 slides'),
   choose('把電腦設成延伸顯示，用瀏覽器打開 HTML，按 P 另開講者視窗，再按「開始計時」。投影幕留給簡報。按 M 看目錄，按 G 看森林地圖，按 F 全螢幕。','Extend the display. Open the HTML file in a browser and press P to open presenter view. Choose Start timer. Project the slides and keep the script on your own screen. M opens contents, G opens the forest map and F toggles full screen.'),
   choose('先準備好 Zotero 10、Obsidian、ZotMax 的 .xpi、示範包及 Hsu 等人（2024）的公開 PDF。每段時間包含提問、等待和實作。若用靜態版本，先口頭提問或讓學員在自己的 HTML 操作，再揭示投影片裡的解答。','Have Zotero 10, Obsidian, the ZotMax .xpi, the practice ZIP and the public Hsu et al. (2024) PDF ready. The timings include discussion and practice. With a static deck, ask each question before displaying its answer or let learners follow along in the HTML edition.'),
   choose('| 課程時間 | 頁碼 | 章節 |','| Class time | Slides | Chapter |')+'\n| --- | --- | --- |\n'+outline
 ]
 const blocks=pages.map(p=>{
   const t=p.lang[lang]
   return [
    '## '+pad(p.n)+'　'+title(p)+'　'+span(p),
    t.script,
    '**'+choose('現場操作','Show the class')+'**　'+t.action,
    '**'+choose('跟不上時','If someone gets stuck')+'**　'+t.help,
    p.links.map(k=>'['+refs[k][lang]+']('+refs[k][2]+')').join('　')
   ].filter(Boolean).join('\n\n')
 })
 return [...intro,...blocks].join('\n\n')+'\n'
}
