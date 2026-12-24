/**
 * Render the answer state for the printed lesson. The main headline and
 * explanation remain native PowerPoint text. The illustrated exercise layer
 * uses the same browser rendering as the live deck.
 */
const fs = require("node:fs");
const path = require("node:path");
const PptxGenJS = require("pptxgenjs");
const inch = px => px / 144; // 1920 × 1080 at 13 1/3 × 7 1/2 in.

async function selectSlide(n) {
  staticPages(n === 0, n);
  await Promise.all(Array.from(document.images, img => img.decode()));
  const cover = new Image();
  cover.src = images.hero;
  await cover.decode();
  await document.fonts.ready;
  await new Promise(done => requestAnimationFrame(done));
}

// Executed in the page. Wrapping is measured before anything is hidden.
function measureSlide() {
  const p = byNum(+document.querySelector("article").dataset.page);
  const t = p.lang[lang];
  const lines = [], links = [];
  const title = headline(p.n);
  const range = document.createRange();
  const selector = ".chapterhead>h2,.copy>h2,.copy>.explain,.wide .spread>.explain,.steps span,.see span,.stuck span,.covercopy>h1,.covercopy>.sub";
  for (const el of document.querySelectorAll(selector)) {
    const heading = /^H/.test(el.tagName);
    const cover = el.matches("h1");
    const tree = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = tree.nextNode())) {
      const style = getComputedStyle(textNode.parentElement);
      const size = parseFloat(style.fontSize);
      const rgb = style.color.match(/\d+/g).slice(0,3).map(v => Number(v).toString(16).padStart(2,"0")).join("");
      let line = null;
      for (let start = 0; start < textNode.length;) {
        const c = String.fromCodePoint(textNode.textContent.codePointAt(start));
        range.setStart(textNode,start);
        start += c.length;
        range.setEnd(textNode,start);
        const r = range.getBoundingClientRect();
        if (!r.width && c.trim() === "") continue;
        const mid = r.top + r.height / 2;
        if (!line || Math.abs(line.cy - mid) > size * .6) {
          line = {x:r.left,cy:mid,w:r.width,text:"",size,rgb,heading,cover,sub:el.matches(".sub")};
          lines.push(line);
        }
        line.text += c;
        line.w = Math.max(line.w, r.right - line.x);
      }
    }
    // Remove both the glyphs and their shadows from the image layer.
    el.style.visibility = "hidden";
  }
  for (const link of document.querySelectorAll("article a[href^=http]")) {
    const r = link.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) links.push({x:r.x,y:r.y,w:r.width,h:r.height,url:link.href,label:link.innerText});
  }
  const action = lang ? "Show the class" : "現場操作";
  const support = lang ? "If someone gets stuck" : "跟不上時";
  const notes = [
    pad(p.n)+" / "+pages.length+"   "+clock(p)+"   "+title,
    "",t.script,"",action,t.action,"",support,t.help,"",
    ...p.links.map(k => lesson.refs[k][lang]+"   "+lesson.refs[k][2]),
  ].join("\n").trim();
  return {lines,links,title,notes};
}

module.exports = async function exportForest(page,deck) {
  const {count,en,minutes} = await page.evaluate(()=>({
    count:pages.length,en:!!lang,minutes:pages.reduce((s,p)=>s+p.duration,0)/60
  }));
  if (count < 1 || minutes !== 60 || en !== deck.out.endsWith("-en")) throw Error("Edition or length mismatch");
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.title = deck.title;
  pptx.author = "Bob Yu";
  pptx.subject = en ? "Research notes workshop · Tzu Chi University" : "慈濟大學教師交流 · 研究筆記實作";
  const locale = en ? "en-US" : "zh-TW";
  pptx.theme = {headFontFace: en ? "Georgia" : "Noto Serif CJK TC",bodyFontFace: en ? "Arial" : "Noto Sans CJK TC",lang:locale};
  const shots = process.env.TCU_SHOTS_DIR;
  if (shots) fs.mkdirSync(shots,{recursive:true});
  for (let n = 1; n <= count; n++) {
    await page.evaluate(selectSlide,n);
    if (shots) await page.screenshot({type:"jpeg",quality:90,path:path.join(shots,(en?"en":"zh")+"-"+n+".jpg")});
    const meta = await page.evaluate(measureSlide);
    const background = await page.screenshot({type:"jpeg",quality:91});
    const slide = pptx.addSlide();
    slide.addImage({
      data:"image/jpeg;base64,"+background.toString("base64"),x:0,y:0,w:40/3,h:7.5,
      altText:meta.title,objectName:en?"Illustration and worked example":"課堂插圖與解答"
    });
    for (const line of meta.lines) {
      if (!line.text.trim()) continue;
      const height = line.size * 1.3;
      const width = Math.min(1920-line.x-24,line.w+Math.max(line.size*1.5,line.w*.07));
      slide.addText(line.text.trimEnd(),{
        x:inch(line.x),y:inch(line.cy-height/2),w:inch(width),h:inch(height),
        fontSize:line.size * .492,margin:0,padding:0,align:"left",valign:"middle",
        fontFace:line.heading?(en?"Georgia":"Noto Serif CJK TC"):(en?(line.sub?"Georgia":"Arial"):"Noto Sans CJK TC"),
        bold:line.heading,italic:line.sub&&en,lang:locale,wrap:false,
        color:line.rgb,paraSpaceAfter:0,paraSpaceBefore:0,
        objectName:line.heading?(en?"Headline":"投影片標題"):(en?"Explanation":"操作說明"),
      });
    }
    // Transparent click regions deliberately cover only the printed links.
    for (const link of meta.links) slide.addShape(pptx.ShapeType.rect,{
      x:inch(link.x),y:inch(link.y),w:inch(link.w),h:inch(link.h),
      line:{transparency:100},fill:{color:"FFFFFF",transparency:100},
      hyperlink:{url:link.url,tooltip:link.label},objectName:link.label
    });
    slide.addNotes(meta.notes);
  }
  fs.mkdirSync(path.dirname(deck.out),{recursive:true});
  await pptx.writeFile({fileName:deck.out+".pptx",compression:true});
  await page.emulateMedia({media:"print"});
  await page.evaluate(selectSlide,0);
  await page.pdf({path:deck.out+".pdf",preferCSSPageSize:true,printBackground:true,tagged:true,outline:true});
  console.log(`${deck.title} · ${count} · ${minutes} min → ${deck.out}.pdf / .pptx`);
};
