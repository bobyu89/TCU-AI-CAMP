/**
 * npm run build && npm run export:decks
 * 每次在空白的瀏覽器開啟原始教材，避免把練習紀錄放進下載檔。
 * 課堂與講義沿用原本列印樣式。投影使用 16:9 截圖，PPTX 附上文字備忘稿。
 * 長提示詞另用列印文字，PDF 能完整選取，不會只印出捲動區上半部。
 * 可指定單一教材，例如 npm run export:decks -- online
 */
const fs = require("node:fs");
const path = require("node:path");
const { PDFDocument } = require("pdf-lib");
const PptxGenJS = require("pptxgenjs");
const { withSite } = require("./browser.cjs");
const { courses, units } = require("./catalog.cjs");

const only = process.argv[2];
const printStyle = `
  @page { size:1440px 810px; margin:0 }
  *, *::before, *::after { transition:none!important; animation:none!important; print-color-adjust:exact }
  #tcu-tools,#tcu-note,.tcu-end,.hud,.nav,#school .mast,#shell header,#shell footer,#school #trail { display:none!important }
  #school,#shell { min-height:100vh; height:100vh }
  #school { display:flex; flex-direction:column }
  #school #book { flex:1 }
  body::after {
    content:attr(data-number);
    position:fixed; bottom:12px; right:3.5vw; font:600 16px/1.5 monospace;
    color:inherit; opacity:.72;
  }
  #view .paper, textarea.prompt, #school textarea#promptDraft {
    field-sizing:content; max-height:none!important; height:auto!important; resize:none;
  }
  #view.lab-five { grid-template-columns:1fr 1.88fr; gap:3.5%; padding-block:4px }
  #view.lab-five .prompt { font-size:15.5px; line-height:1.18; min-height:0; padding:12px 16px }
  #view.lab-five .paper { padding:12px 18px }
  #view.wide .prompt { font-size:18px; line-height:1.38 }
  #school .sheet:has(#promptDraft) { grid-template-columns:.87fr 1.23fr; gap:3vw; padding-block:12px }
  #school .sheet:has(#promptDraft) .figbox { padding:14px 22px }
  #school .sheet textarea#promptDraft { font-size:16px; line-height:1.33; padding:10px }
`;

// Static copies use an empty browser and deliberately chosen *fictional* examples.
// Online reading, student projects and the downloadable interactive deck stay independent.
const researchPrint = `
  #tcu-note,.tcu-end,#tcu-tools,#trail #next,#trail #prev,#trail #missions,#contents svg,.mast .right,
  #book :is(#prompt,#importDraft,#exportDraft,#deleteDraft,#workHTML,#workPDF,#missions,[data-manual]),
  #book label:has([data-manual]) {display:none!important}
  #book .demo8 .clay{max-height:16em}
  .mast::after{content:"AI 時代的研究簡報表達力";font-size:1.24em;font-weight:700;color:#4330b3}
  :lang(en) .mast::after{content:"Presenting your research with AI"}
  #book .pen-note{font-size:1.39em;color:#4431b0;line-height:1.5;margin-top:.95em}
  #trail #contents{padding:0}
  #trail .row::before{content:"靜態講義　·　互動請開 HTML";font-weight:500;font-size:.88em}
  :lang(en) #trail .row::before{content:"Static copy　·　Open HTML to interact"}
  #book .practice .clock{line-height:1.05}
  *{animation:none!important;transition:none!important}
`;
function prepareResearchCopy(page){
 const en=window.TCU.en;
 const examples={2:"ch1",5:"ch2",6:"skill2",7:"ch0",12:"model",15:"ten",17:"use2",18:"angle4",19:"ch0",20:"approach1",22:"layer2",25:"compare1",26:"moreRatio",27:"month2",28:"flow1",29:"choice2",33:"ch1",34:"fill",36:"defense"};
 const click=id=>document.getElementById(id).click();
 if(examples[page])click(examples[page]);
 if(page===23&&document.querySelector("#expand").textContent.match(/補上|Add details/))click("expand");
 if(page===26)click("moreRatio");
 if(page===22){click("reveal");click("ch1");}
 if(page===32){
  const input=document.querySelector("#seek");input.value=6;input.dispatchEvent(new Event("input"));
 }
 if(page===34)click("field3");
 document.activeElement?.blur();
 if(page===38){
  const actions=document.querySelectorAll(".closing .cta");
  actions.forEach(row=>row.remove());
  const note=document.createElement("p");
  note.className="pen-note";
  note.textContent=en?"Review the quizzes on 22 and 33, your slides on 34 and your checks on 37. Save both HTML and PDF.":"核對第 22、33 頁測驗，第 34 頁內容和第 37 頁檢查。完成驗收，下載 HTML 與 PDF。";
  document.querySelector(".closing>div+div p").replaceWith(note);
 }
}


async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const images = [...document.images].filter(i => i.getBoundingClientRect().width);
    await Promise.all(images.map(i => i.decode()));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

async function print(page, key, count) {
  await page.emulateMedia({media:"print"});
  await settle(page);
  const issues = await page.evaluate(key => {
    const elements = document.querySelectorAll(".sheet");
    return [...elements].flatMap((sheet,index) => {
      const bottom = sheet.getBoundingClientRect().bottom;
      const footer = sheet.querySelector("footer,.foot");
      const max = footer?.getBoundingClientRect().top || bottom;
      const overflow = [...sheet.querySelectorAll("p,h1,h2,h3,li,td,small,button,img,input,label,dt,dd")]
        .filter(el => !footer?.contains(el) && el.getBoundingClientRect().bottom > max + 1);
      return overflow.length ? [[index+1,overflow[0].outerHTML.slice(0,110)]] : [];
    });
  },key);
  if (issues.length) throw new Error(key + " footer overlap: " + JSON.stringify(issues));
  const bytes = await page.pdf({preferCSSPageSize:true, printBackground:true, format:"A4"});
  const n = (await PDFDocument.load(bytes)).getPageCount();
  if (n !== count) throw new Error(key + " expected " + count + " pages, found " + n);
  return bytes;
}

async function deck(page, key, unit, title, pptx) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(title);
  await page.emulateMedia({media:"screen"});
  if (key === "robot") {
    await page.evaluate(() => document.documentElement.classList.add("exporting"));
  } else await page.addStyleTag({content:key==="slides"?researchPrint:printStyle});
  for (let n = 1; n <= unit.pages; n++) {
    await page.evaluate(n => {
      if (window.TcuClass) {
        TcuClass.go(n);
        document.body.dataset.number = TCU.locationText(TCU.unit, n);
      } else if (n > 1) document.querySelector("[data-next]").click();
    },n);
    if (key==="robot") await page.evaluate(require("./dot-static.cjs"),n);
    if (key==="slides") await page.evaluate(prepareResearchCopy,n);
    await settle(page);
    const current = await page.evaluate(() => ({
      number: TCU.page,
      overflow: Math.max(document.documentElement.scrollHeight - innerHeight,
        document.documentElement.scrollWidth - innerWidth),
      prompt: !!document.querySelector("#promptDraft,textarea.prompt"),
      clipped: [...document.querySelectorAll("textarea,.paper")].some(e => e.clientHeight && e.scrollHeight > e.clientHeight+3),
      notes: window.TcuClass?.pixel
        ? TcuClass.pixel.slideNotes(TCU.page-1)
        : window.TcuClass?.notes || document.querySelector(".slide.on")?.innerText.trim().replace(/\n{3,}/g,"\n\n"),
    }));
    if (current.number !== n || current.overflow > 1 || current.clipped) {
      throw new Error(title + " #" + n + " " + JSON.stringify(current));
    }
    if (current.prompt) {
      const src = await PDFDocument.load(await page.pdf({preferCSSPageSize:true, printBackground:true}));
      if (src.getPageCount() !== 1) throw new Error(title + " prompt #" + n + " exceeds a page");
      const [sheet] = await pdf.copyPages(src,[0]);
      pdf.addPage(sheet);
    } else {
      const jpeg = await page.screenshot({ type:"jpeg", quality:88 });
      const image = await pdf.embedJpg(jpeg);
      const width = image.width * .75, height = image.height * .75;
      const sheet = pdf.addPage([width,height]);
      sheet.drawImage(image,{x:0,y:0,width,height});
      if (pptx) {
        const slide = pptx.addSlide();
        slide.addImage({data:"image/jpeg;base64,"+jpeg.toString("base64"),x:0,y:0,w:13.333,h:7.5});
        slide.addNotes(current.notes);
      }
    }
  }
  return pdf.save();
}

withSite(async (browser, root) => {
  let exported = 0;
  for (const [key, unit] of Object.entries(units)) {
    if (!unit.pdf || (only && key !== only && (Object.hasOwn(units, only) || !unit.path.includes(only)))) continue;
    exported++;
    const samples=[];
    for (const en of [false,true]) {
      const out = path.join("public",unit.pdf + (en ? "-en" : ""));
      const count = unit.pages || 4;
      const title = "TCU · " + unit.label[+en];
      const url = new URL((en && unit.en) || unit.path,root);
      if (!unit.en) url.searchParams.set("lang", en ? "en" : "zh");
      const width = unit.ppt ? 1920 : 1440;
      const page = await browser.newPage({viewport:{width,height:width*9/16},reducedMotion:"reduce"});
      await page.route("https://**",route => route.abort());
      const errors = [];
      page.on("pageerror",error => errors.push(error.message));
      await page.goto(url.href,{waitUntil:"load"});
      if (key === "talk") {
        await require("./export-forest.cjs")(page,{title:courses.literature.title[+en],out});
        if (errors.length) throw new Error(title + " " + errors.join(", "));
        await page.close();
        continue;
      }
      const pptx = unit.ppt ? new PptxGenJS() : null;
      if (pptx) {
        pptx.layout = "LAYOUT_WIDE";
        pptx.title = title;
      }
      const bytes = key === "handout"
        ? await print(page,key,count)
        : await deck(page,key,unit,title,pptx);
      if (errors.length) throw new Error(title + " " + errors.join(", "));
      fs.mkdirSync(path.dirname(out),{recursive:true});
      fs.writeFileSync(out+".pdf",bytes);
      if (pptx) await pptx.writeFile({fileName:out+".pptx"});
      if (key === "robot") {
        await require("./dot-script.cjs")(browser,page,en);
        samples.push(await page.evaluate(()=>TcuClass.pixel.practice()));
      }
      await page.close();
      console.log(title + " · " + count + " pages → " + out + ".pdf" + (pptx ? " / .pptx" : ""));
    }
    if(key==="robot")await require("./dot-kit.cjs")(samples);
  }
  if (!exported) throw new Error("No such deck: " + only);
}).catch(error => { console.error(error); process.exitCode = 1; });
