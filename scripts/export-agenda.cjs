// npm run build && node scripts/export-agenda.cjs
// Use the original, already printed links and QR artwork from the class poster.
const fs = require("node:fs");
const path = require("node:path");
const { PDFDocument } = require("pdf-lib");
const { withSite } = require("./browser.cjs");

const copy = {
  zh: {
    brand:"慈濟大學", title:["今天用 AI","做三件事"], instruction:"掃描右側 QR Code，打開這堂課。",
    footer:["上課前","準備電腦、瀏覽器和一個想教的題目。","Bob 的護理研究室"],
    rows:[
      ["做一份 HTML 簡報","從標題開始，加上按鈕和小測驗，\n讓同學作答後立刻看到回饋。","帶走四頁互動簡報"],
      ["用三個工具讀一篇文獻","在 Zotero 畫線，用 ZotMax 同步，\n再從 Obsidian 找回原文那句話。","完成一張文獻追溯卡"],
      ["打造研究機器人","請 AI 只根據三篇筆記回答，\n再挑三句話，逐句核對出處。","寫出第一份文獻週報"]
    ]
  },
  en: {
    brand:"Tzu Chi University", title:["Three things","to do with AI"], instruction:"Scan a QR code to open the lesson.",
    footer:["Before class","Bring a laptop and a topic to teach.","Bob’s Nursing Research Lab"],
    rows:[
      ["Make HTML slides","Start with a heading. Add a button and a quiz that gives feedback after each answer.","Take home four interactive slides"],
      ["One paper, three tools","Highlight a line in Zotero, sync with ZotMax and follow the link from Obsidian back to the paper.","Make a source card"],
      ["Build a research assistant","Limit AI answers to three notes. Pick three claims and check each one against its source.","Write your first weekly brief"]
    ]
  }
};

const dir = "public/files/agenda";
const read = file => fs.readFileSync(file,"utf8");
const data = (file,type) => "data:"+type+";base64,"+fs.readFileSync(file).toString("base64");
const image = name => data("public/img/studio/"+name+".webp","image/webp");
const template = read(path.join(__dirname,"agenda.html"))
  .replace("{{book}}",data("public/img/studio/book.svg","image/svg+xml"))
  .replace("{{laptop}}",image("laptop"))
  .replace("{{numberFont}}",data("node_modules/@fontsource/young-serif/files/young-serif-latin-400-normal.woff2","font/woff2"));

async function render(page, {lang,links,wide}) {
  await page.setContent(template);
  await page.evaluate(async ({lang,content,links,wide}) => {
    const el = s => document.querySelector(s);
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hant-TW";
    document.title = content.title.join(lang === "en" ? " " : "");
    el("main").classList.toggle("wide",wide);
    el(".brand span").textContent = content.brand;
    const focus = document.createElement("span");
    focus.textContent = content.title[1];
    el("h1").append(content.title[0],focus);
    el(".instruction").textContent = content.instruction;
    ["footer strong","footer span",".by"].forEach((s,i)=>el(s).textContent=content.footer[i]);
    links.forEach(({href,qr,art},i) => {
      const row = el("template").content.firstElementChild.cloneNode(true);
      const [name,task,result] = content.rows[i];
      row.href = href;
      row.querySelector(".art").src = art;
      row.querySelector(".code").innerHTML = qr;
      row.querySelector("h2 b").textContent = "0"+(i+1);
      row.querySelector("h2 span").textContent = name;
      row.querySelector(".copy p").textContent = task;
      row.querySelector(".outcome span").textContent = result;
      el("section").append(row);
    });
    await Promise.all([...document.images].map(img=>img.decode()));
    await document.fonts.ready;
    for (const s of ["h1",".instruction",".copy","footer p",".by",".code"]) {
      for (const item of document.querySelectorAll(s)) {
        const b = item.getBoundingClientRect();
        const parent = item.parentElement.getBoundingClientRect();
        if (b.top < parent.top || b.bottom > parent.bottom || item.scrollWidth > item.clientWidth + 1)
          throw Error("Poster overflow: "+s+" "+lang);
      }
    }
  },{lang,content:copy[lang],links,wide});
}

withSite(async browser => {
  const src = await browser.newPage();
  const qr = await src.evaluate(html=>{
    const doc = new DOMParser().parseFromString(html,"text/html");
    return [...doc.querySelectorAll(".poster .c")].map(el=>({
      href:el.getAttribute("href"),qr:el.querySelector(".qr svg").outerHTML
    }));
  },read("public/class/index.html"));
  await src.close();
  if (qr.length!==3) throw Error("Expected three original course links");
  const links = ["slides","search","robot"].map((art,i)=>{
    if (!qr[i].href.endsWith(["/class/slides/","/nursing-lab/tcu/","/class/agent/"][i]))
      throw Error("Original poster order changed");
    return {...qr[i],art:image(art)};
  });
  fs.mkdirSync(dir,{recursive:true});
  for (const lang of ["zh","en"]) {
    const base = dir+"/today-"+lang;
    const page = await browser.newPage({viewport:{width:1122,height:1586},deviceScaleFactor:2});
    await render(page,{lang,links,wide:false});
    const bytes = await page.pdf({preferCSSPageSize:true,printBackground:true});
    const pdf = await PDFDocument.load(bytes);
    if (pdf.getPageCount()!==1) throw Error("Expected one A3 page");
    fs.writeFileSync(base+".pdf",bytes);
    await page.screenshot({path:base+".png"});
    await page.close();
    const screen = await browser.newPage({viewport:{width:1920,height:1080}});
    await render(screen,{lang,links,wide:true});
    await screen.screenshot({path:base+"-wide.png"});
    await screen.close();
    console.log(lang+" · A3 PDF, portrait PNG and 16:9 PNG");
  }
}).catch(err=>{console.error(err);process.exitCode=1});
