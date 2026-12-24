/** Run with npm run check:forest. All teaching resources are served from disk. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const JSZip = require("jszip");
const { chromium } = require("playwright");

const root = path.resolve("public/nursing-lab/tcu");
const base = "https://workshop.test/";
const widths = [[800,600],[1280,720],[1366,768],[1920,1080],[1920,1200],[1024,768],[844,390],[768,1024],[430,932],[390,844],[360,800],[320,640]];
const shots = process.env.TCU_CHECK_DIR;
const read = file => fs.readFileSync(path.join(root,file));
const act = name => '[data-act="'+name+'"]';
const val = (name,k) => act(name)+'[data-v="'+k+'"]';

async function measure(withAllStates) {
  let checks = 0;
  const bad = new Set();
  const check = async label => {
    await Promise.all(Array.from(document.images,i => i.decode()));
    await document.fonts.ready;
    const pg = document.querySelector(".page");
    const rect = sel => pg.querySelector(sel)?.getBoundingClientRect();
    const frame = pg.getBoundingClientRect(), foot = rect("footer"), hdr = rect("header"), ref = rect(":scope>.sources");
    const test = (condition,text) => {
      if (condition) bad.add([current,label,text].join(" "));
    };
    test(document.documentElement.scrollWidth>innerWidth+2,"horizontal scroll");
    test(innerWidth/innerHeight > 11/9 && frame.height > innerHeight+2,"height");
    const mobile = innerWidth/innerHeight <= 11/9;
    for(const t of pg.querySelectorAll(".spread *, header *, footer *, :scope>.sources *")) {
      const box = t.getBoundingClientRect();
      if(!box.width || !box.height || t.closest(".glints")) continue;
      const cls = t.className && typeof t.className==="string" ? t.className : t.localName;
      if(t.closest(".spread")) {
        test(box.top<hdr.bottom-4 || box.bottom>foot.top+3,cls+" header/footer");
        test(ref && box.bottom>ref.top+1 && box.right>ref.left && box.left<ref.right && box.top<ref.bottom-1 && !t.childElementCount,cls+" sources");
      }
      test(box.right>frame.right+3||box.left<frame.left-3,cls+" edge");
      if(!t.matches("textarea,input,svg") && t.clientWidth>0) test(t.scrollWidth>t.clientWidth+4,cls+" width");
      // On a projector nobody can scroll inside a card. The whole answer must show.
      if(!mobile && /auto|scroll/.test(getComputedStyle(t).overflowY)) test(t.scrollHeight>t.clientHeight+2,cls+" hidden text");
    }
    if(mobile) {
      const thumb=rect(".vignette")||rect(".seal"), desc=rect(".explain");
      test(thumb&&desc&&thumb.bottom>desc.top+2&&thumb.left<desc.right-2,"image over explanation");
    }
    checks++;
  };
  for(let n=1;n<=pages.length;n++) {
    go(n);
    await check("base");
    if(!withAllStates) continue;
    const selectors = ".spread [data-select],.spread [data-act=flip],.spread [data-act=prompt],.spread [data-act=turn],.spread [data-act=location]";
    const buttons = Array.from(document.querySelectorAll(selectors),t=>[t.dataset.act||"pick",t.dataset.select??t.dataset.v]);
    for(const [key,value] of buttons) {
      apply(key,value);
      await check(key+value);
    }
    if(byNum(n).id==="jobs")for(const choice of [1,0,1,2]){apply("job",choice);await check("job"+choice)}
  }
  if(withAllStates){
    state.question = (lang ? "What about shift workers who are home on weekends? " : "輪班的人若只有週末才有空，可以怎麼安排課程？").repeat(3).slice(0,60);
    for(const id of ["question","mine","kept","end"]){go(pageOf(id));await check("long answer")}
    state.question="";
  }
  return {checks,bad:[...bad]};
}

async function getFile(page, selector) {
  const event = page.waitForEvent("download");
  await page.locator(selector).first().click();
  const file = await event;
  const bytes = fs.readFileSync(await file.path());
  await file.delete();
  return bytes;
}

async function exercises(page,en) {
  await page.reload({waitUntil:"load"});
  const at = await page.evaluate(()=>Object.fromEntries(pages.map(p=>[p.id,p.n])));
  const count = Object.keys(at).length;
  const to = id => page.evaluate(n=>go(n),at[id]);
  const check = async id => assert.equal(await page.evaluate(()=>byNum(current).id),id);
  const click = async name => page.locator(act(name)).first().click();
  const one = async selector => page.locator(selector).first().click();
  await to("cover");
  assert.equal(await page.evaluate(()=>initialLanguage),en);
  assert.equal(await page.evaluate(()=>pages.reduce((a,p)=>a+p.duration,0)),3600);
  assert.match((await page.locator(".address").innerText()).replace(/\s/g,""),/tcu-ai-camp\.pages\.dev\/nursing-lab\/tcu\/slides\//);
  await one(".openScan button");
  assert.equal(await page.locator("#inside img").getAttribute("data-img"),"open");
  await page.keyboard.press("Escape");
  await page.keyboard.press("ArrowRight"); await check("desk");
  await click("turn");
  assert.match(await page.locator("h2").innerText(), /瑜伽|yoga/i);
  await click("turn"); await check("find");
  // Every slide keeps its promise about whether it touches the computer.
  for (const p of await page.evaluate(()=>pages.map(p=>({id:p.id,kind:p.kind,shot:p.shot,where:p.lang[lang].where})))) {
    await to(p.id);
    const badge = page.locator(".where");
    assert.equal(await badge.count(),p.kind==="story"?0:1,p.id);
    if (p.kind==="play") assert.match(await badge.innerText(),/練習|Practice/,p.id);
    if (p.kind!=="do") continue;
    assert.ok((await badge.innerText()).includes(p.where),p.id);
    assert.ok(p.shot,p.id+" has no picture");
    assert.equal(await page.locator("figure img, figure .mock").count(),1,p.id);
    assert.ok(await page.locator("figure img, figure .mock").first().evaluate(t=>(t.alt||t.getAttribute("aria-label")||"").length>4),p.id);
    assert.equal(await page.locator(".see span").count()+await page.locator(".stuck span").count(),2,p.id);
  }
  await page.keyboard.press("m");
  assert.equal(await page.locator("#inside .jump").count(),count);
  await one("#inside "+act("map"));
  assert.equal(await page.locator("#inside .station").count(),7);
  await one("#inside "+val("go",at.prep)); await check("prep");
  for(const input of await page.locator(".activity input").all()) await input.check();
  const pop = page.waitForEvent("popup");
  await page.keyboard.press("p");
  const sp = await pop;
  if(shots) await sp.screenshot({path:path.join(shots,"presenter-"+en+".jpg"),fullPage:true});
  await sp.locator("#timer").click();
  assert.equal(await sp.locator("#clear").isDisabled(),true);
  await sp.locator("#timer").click();
  await sp.locator("#clear").click();
  assert.match(await sp.locator("#elapsed").textContent(),/00:00.*60:00/);
  await sp.locator("#advance").click(); await check("zotero");
  assert.ok((await sp.locator("#notes").innerText()).includes(at.zotero+" / "+count));
  await click("lang");
  assert.equal(await sp.locator("#notes h3").innerText(),await page.evaluate(()=>headline(current)));
  await click("lang"); await sp.close();
  await to("result"); await click("flip");
  assert.equal(await page.locator(".by").count(),3);
  await to("source"); await one("[data-select='1']");
  assert.equal(await page.locator(".term.hit").innerText(),"yoga");
  await click("photo"); await click("zoom");
  assert.equal(await page.locator(".closer img").count(),1);
  await page.keyboard.press("Escape");
  await to("jobs"); for(const k of [1,0,1,2]) await one(val("job",k));
  assert.equal(await page.locator(".lineRow").count(),3);
  await to("xpi"); await click("filetest"); await one(val("filepick",1));
  assert.match(await page.locator("#fileReply").innerText(),/答對|Correct/);
  await page.keyboard.press("Escape");
  await to("path"); await one(val("location",1)); await one("[data-select='1']");
  assert.match(await page.locator(".choice[aria-pressed=true]").innerText(),/Desktop|桌面/);
  await to("pause");
  assert.equal(await page.locator(".jumpTo").count(),5);
  await one(".jumpTo "+"span"); await check("file");
  await click("help");
  assert.ok((await page.locator(".tcu-modal").innerText()).includes(await page.evaluate(()=>words(current).help)));
  await page.keyboard.press("Escape");
  await to("question");
  const q = en?"What about the night shift?":"夜班護理師下班後能去上瑜伽課嗎？";
  await page.fill("#question",q); await page.press("#question","ArrowRight"); await check("question");
  await click("lang"); await check("question");
  assert.equal(await page.inputValue("#question"),q);
  await click("lang");
  // The mock note repeats the learner's words, or the sample while nothing is typed.
  await to("ai");
  assert.equal(await page.locator('.tabs [aria-pressed=true]').getAttribute("data-v"),"2");
  assert.match(await page.locator(".aiPanel .response").innerText(),/neither|沒有寫/);
  await one(val("prompt",0));
  assert.match(await page.locator(".aiPanel .response").innerText(),/Mindfulness|正念減壓/);
  await click("manual"); assert.equal(await page.locator("#inside li").count(),4);
  await page.keyboard.press("Escape");
  await to("end"); assert.ok((await page.locator(".activity .hand").innerText()).includes(q));
  await one(".scan button");
  assert.match(await page.locator("#inside a").getAttribute("href"),/personal-website/);
  await page.keyboard.press("Escape");
  const text = (await getFile(page,".activity "+act("download"))).toString();
  for(const s of [q,en?"#yoga":"#瑜伽","10.1155/2024/8544725","PMC11918503","yoga for physical activities"])assert.ok(text.includes(s),s);
  await one("header "+act("kit"));
  const zip = await getFile(page,"#inside "+act("pack")); assert.ok(zip.equals(read("TCU-demo.zip")));
  const md = (await getFile(page,"#inside "+act("script"))).toString();
  assert.equal(md,read(en?"TCU-Script-en.md":"TCU-Script.md").toString());
  assert.equal(md.match(/^## /gm).length,count); assert.ok(md.includes("60:00"));
  await page.keyboard.press("Escape");
  await page.keyboard.press("Home"); await check("cover");
  await page.keyboard.press("End"); await check("end");
  await page.keyboard.press("ArrowRight"); await check("connector");
  await to("ai"); await page.keyboard.press("ArrowRight"); await check("cover");
  await page.evaluate(()=>{staticPages(true)});
  assert.equal(await page.locator("article").count(),count);
  await page.evaluate(()=>{window.dispatchEvent(new Event("afterprint"))});
  assert.equal(await page.locator("article").count(),1);
  await to("question"); assert.equal(await page.inputValue("#question"),q);
}

async function main() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  const errors = [];
  try {
    const context = await browser.newContext({reducedMotion:"reduce",acceptDownloads:true});
    await context.route("**/*", route=>{
      const url = new URL(route.request().url());
      const file = path.resolve(root, "." + decodeURIComponent(url.pathname).replace(/\/$/,"/index.html"));
      if(url.origin !== base.slice(0,-1) || !file.startsWith(root+path.sep) || !fs.existsSync(file)){
        errors.push("Unexpected request "+url.pathname.slice(0,120));return route.abort();
      }
      return route.fulfill({path:file});
    });
    context.on("page",p=>p.on("pageerror",e=>errors.push(e.message.slice(0,160))));
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    if(shots) fs.mkdirSync(shots,{recursive:true});
    await page.goto(base);
    for(const w of [1440,390,320]){
      await page.setViewportSize({width:w,height:w>500?900:844});
      for(const lang of ["zh","en"]){
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        if(shots) await page.screenshot({fullPage:true,path:path.join(shots,`home-${lang}-${w}.jpg`)});
        await page.locator("#language").click();
      }
    }
    const files=await page.locator("a[download]").evaluateAll(links=>links.map(a=>a.getAttribute("href")));
    const editions=["","-en"].flatMap(suffix=>[
      "./slides/"+(suffix?"en":"index")+".html",
      ...["pptx","pdf"].map(ext=>"./TCU-Tools"+suffix+"."+ext),
      ...["docx","pdf","md"].map(ext=>"./TCU-Script"+suffix+"."+ext)
    ]);
    assert.deepEqual(files.sort(),editions.concat("./TCU-demo.zip").sort());
    for (const file of files) assert.ok(read(file).length>1500,file);
    const demo=await JSZip.loadAsync(read("TCU-demo.zip"),{checkCRC32:true});
    const english=await JSZip.loadAsync(read("TCU-demo-en.zip"),{checkCRC32:true});
    for(const file of ["00-Start-here.txt","01-AI-EN.txt","Hsu-2024.ris","TCU-Demo-EN/Hsu 2024.md","TCU-Demo-EN/Teaching.md"]) {
      assert.ok(english.file(file),file);
      assert.equal(await english.file(file).async("string"),await demo.file(file).async("string"),file);
    }
    for(const file of ["00-開始使用.txt","00-Start-here.txt","Hsu-2024.ris","TCU-Demo/Hsu 2024.md","TCU-Demo-EN/Hsu 2024.md"]) assert.ok(demo.file(file),file);
    for(const en of [0,1]) {
      const edition=en?"en":"zh";
      const url=base+"slides/"+(en?"en":"index")+".html";
      await page.goto(url);
      await page.evaluate(async()=>{await Promise.all(Object.entries(images).filter(([k])=>k!=="pack").map(async([k,url])=>{const im=new Image();im.src=url;await im.decode()}))});
      let total=0;
      for(const [width,height] of widths) {
        await page.setViewportSize({width,height});
        await page.goto(url+"?w="+width);
        const {checks,bad}=await page.evaluate(measure,[1280,1920,390,320].includes(width));
        if(shots&&[1280,390].includes(width)) {
          await page.reload();
          for(const i of [1,4,5,11,20,22,29,31,37,40,43,46,49,53]){
            await page.evaluate(async i=>{go(i);await Promise.all(Array.from(document.images,t=>t.decode()));await document.fonts.ready},i);
            await page.screenshot({path:path.join(shots,"latest-"+edition+width+"-"+i+".jpg"),fullPage:true,quality:86});
          }
        }
        total+=checks;
        if(bad.length)errors.push(edition+" "+width+" "+bad.slice(0,25).join(", "));
        console.log(edition,width,checks,"states",bad.length,"issues",bad.slice(0,4).join(", "));
      }
      await page.setViewportSize({width:1280,height:720});
      await exercises(page,en);
      console.log(edition,total,"layout checks · navigation, presenter, prompts and downloads OK");
    }
    assert.deepEqual(errors,[]);
  } finally { await browser.close() }
}
main().catch(e=>{console.error(e.stack.slice(0,3800));process.exitCode=1});
