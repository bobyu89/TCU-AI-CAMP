// Exercise the actual controls in fresh browser contexts. No class data or captures are committed.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { PDFDocument } = require("pdf-lib");
const { withSite } = require("./browser.cjs");
const { courses, units } = require("./catalog.cjs");

const locales = ["zh","en"];
const selector = key => key === "slides" ? "#lang" :
  ["robot","independent"].includes(key) ? "#shell header [data-do=lang]" : "[data-tcu-lang]";
async function switchLanguage(page) {
  const [unit,lang] = await page.evaluate(() => [TCU.unit,TCU.lang]);
  await page.locator(selector(unit)).first().click();
  await page.waitForFunction(([key,old]) =>
    window.TCU?.unit === key && TCU.lang !== old && document.readyState === "complete", [unit,lang]);
}
async function download(page,selector) {
  const [file] = await Promise.all([page.waitForEvent("download"),page.locator(selector).first().click()]);
  const bytes = fs.readFileSync(await file.path());
  assert.ok(bytes.length > 500, file.suggestedFilename());
  return bytes;
}
async function allFiles(page,root) {
  for (const lang of locales) for (const key of Object.keys(courses)) {
    await page.goto(root + "courses/" + key + "/?lang=" + lang);
    const files = await page.locator("a[download],a[data-open],a[data-resume],.memo a").evaluateAll(links => links.map(a=>a.href));
    for (const file of files) {
      if (!file.startsWith(root)) continue;
      assert.ok((await fetch(file,{method:"HEAD"})).ok,"Missing " + file);
    }
    const expected = Object.values(courses[key].units).filter(u => u.pages).length;
    assert.equal(await page.locator("a[data-deck]").count(), expected);
  }
  for (const u of Object.values(units)) {
    if (!u.pdf) continue;
    for (const suffix of ["","-en"]) {
      const path = "dist/" + u.pdf + suffix;
      const doc = await PDFDocument.load(fs.readFileSync(path+".pdf"));
      assert.equal(doc.getPageCount(), u.pages || 4,path);
      if (u.ppt) assert.ok(fs.existsSync(path+".pptx"),path);
    }
  }
  console.log("✓ Course links, slides, PDFs and handouts in both languages");
}

async function project(page,key,sample) {
  const html = await download(page,"[data-work=html]");
  assert.ok(html.toString().includes(sample), key + " saved project");
  if (key !== "html") assert.ok(html.toString().includes("&lt;example&gt;"));
  const pdf = await PDFDocument.load(await download(page,"[data-work=pdf]"));
  assert.equal(pdf.getPageCount(),key === "html" ? 4 : 1);
  await page.locator("[data-work=preview]").click();
  const preview = page.frameLocator(".tcu-modal iframe");
  await preview.locator("body").waitFor();
  assert.ok((await preview.locator("body").textContent()).includes(sample));
  await page.locator(".tcu-modal-head button").click();
}

async function practice(page,root) {
  const go = path => page.goto(root + path,{waitUntil:"load"});
  const open = n => page.evaluate(n => TcuClass.go(n),n);
  const stats = key => page.evaluate(k => TCU.stats(k),key);
  const click = sel => page.locator(sel).first().click();
  await go("class/slides.html?page=11");
  await click("[data-pick='0']");
  assert.equal((await stats("html")).n,0);
  await click("[data-pick='1']");
  assert.equal((await stats("html")).n,1);
  await open(22);
  await click("[data-pick='2']");
  await open(23);
  const sample = "Example 24 → 18 範例";
  await click("[data-work=title]");
  await page.locator("[data-work=title]").fill(sample);
  await switchLanguage(page);
  assert.equal(await page.locator("[data-work=title]").inputValue(),sample);
  await open(27);
  for (const checkbox of await page.locator("[data-check]").all()) await checkbox.check();
  await open(29);
  await click("#finishStudio");
  assert.ok((await stats("html")).completed);
  await go("courses/html/");
  assert.equal(await page.locator("[data-work-title]").textContent(),sample);
  assert.equal(await page.evaluate(()=>TCU.lang),"en");
  await project(page,"html",sample);
  for (const box of await page.locator("[data-checkoff]").all()) await box.check();
  assert.ok((await stats("html")).earned);
  console.log("✓ Wrong answer, retry, both quizzes, editing, language, checks, review and four slides");

  await go("class/dot-lab.html?class=1&page=18");
  await page.locator("[data-lab=myline]").fill(sample);
  await open(22);
  for (let i=0;i<3;i++) await click('[data-choose="chk'+i+'"][data-ix="'+i+'"]');
  await switchLanguage(page);
  assert.equal(await page.evaluate(()=>TCU.page),22);
  await open(27);
  for (const i of [0,1,3]) await click('[data-tick="agent'+i+'"]');
  await open(18);
  assert.equal(await page.locator("[data-lab=myline]").inputValue(),sample);
  assert.equal((await stats("assistant")).n,5);
  await go("backpack/");
  await click("[data-course=assistant] [data-resume]");
  await page.waitForURL(url => url.pathname.endsWith("/class/dot-lab-en.html"),{waitUntil:"load"});
  await page.waitForSelector("#tcu-position");
  assert.equal(await page.evaluate(()=>TCU.page),18);
  assert.equal(await page.evaluate(()=>TCU.unit),"robot");
  await go("class/dot-lab-en.html?page=42");
  await switchLanguage(page);
  assert.equal(await page.evaluate(()=>TCU.unit),"independent");
  assert.equal(await page.evaluate(()=>TCU.page),42);
  assert.equal((await stats("assistant")).n,5);
  console.log("✓ Research assistant, five classroom outcomes, independent mode and resume");

  await go("workshop/obsidian/?lang=zh#short-agenda");
  assert.ok(await page.locator("#short-agenda").evaluate(e=>e.open));
  assert.match(await page.locator(".part-h").first().innerText(),/90/);
  assert.match(await page.locator("#short-agenda summary").innerText(),/80/);
  await go("workshop/obsidian/online/practice/?lang=en");
  const md = "# Title\n## First\n- One **idea**\n## Second\n| A | B |\n| --- | --- |\n| x | y |\n- [ ] Check";
  await page.locator("[data-src]").fill(md);
  assert.equal(await page.locator("[data-task].ok").count(),6);
  assert.equal((await stats("obsidian")).counters.markdown,"6 / 6");
  await switchLanguage(page);
  assert.equal(await page.locator("[data-src]").inputValue(),md);
  for (const [path,name,count] of [["workshop","workshop",48],["next","advanced",13]]) {
    await go("workshop/obsidian/" + path + "/?lang=en#s12");
    await page.waitForFunction(()=>TCU.page===12);
    await click("[data-tcu-help]");
    const context = await page.locator(".tcu-context").innerText();
    assert.match(context,/Step 12/);
    assert.doesNotMatch(context,/Step 12 · Step 12/);
    assert.equal(await page.locator(".tcu-modal section button").count(),2);
    await page.keyboard.press("Escape");
    await page.locator("[data-step]").evaluateAll(boxes => boxes.forEach(box => box.click()));
    assert.equal((await stats("obsidian")).counters[name],count+" / "+count);
  }
  console.log("✓ Both agendas, Markdown practice, contextual help, 48 workshop and 13 follow-up steps");

  await go("nursing-lab/tcu/slides/?lang=en#6");
  await page.locator("#mine").fill(sample);
  await click("#sync");
  await switchLanguage(page);
  assert.equal(await page.locator("#mine").inputValue(),sample);
  assert.ok(await page.locator("#received").evaluate(e=>e.classList.contains("on")));
  await switchLanguage(page);
  await page.evaluate(()=>go(12));
  await page.locator("#term").fill("yoga");
  await click("#find");
  assert.match(await page.locator("#found").innerText(),/My annotation/);
  assert.equal(await page.locator("#found mark").innerText(),"yoga");
  await page.locator("#term").fill("abcxyz");
  await click("#find");
  assert.match(await page.locator("#found").innerText(),/No match/);
  const pack = await page.locator("#pack").getAttribute("href");
  assert.ok(pack.endsWith("TCU-demo-en.zip"));
  console.log("✓ Teacher demo, sync, language, local search, English practice pack");

  for (const key of ["assistant","literature","obsidian"]) {
    await go("courses/"+key+"/?lang=zh#project");
    const original = key === "assistant" ? 3 : 1;
    await page.locator("[data-answer]").nth(original).fill("Keep this");
    await click("[data-import]");
    const reused = (await stats(key)).project;
    assert.equal(reused[original],"Keep this");
    assert.ok(reused.includes(key === "assistant" ? sample : key === "literature" ? "yoga" : "Title"));
    for (const field of await page.locator("[data-answer]").all()) await field.fill(sample + " <example>");
    await switchLanguage(page);
    await click("[data-finish]");
    for (const box of await page.locator("[data-checkoff]").all()) await box.check();
    assert.ok((await stats(key)).earned,key);
    await project(page,key,sample);
    await page.reload();
    assert.ok((await stats(key)).earned,key);
  }
  await go("backpack/");
  assert.equal(await page.locator(".earned").count(),4);
  await click("[data-course=literature] [data-forget]");
  await page.keyboard.press("Escape");
  assert.equal((await stats("literature")).filled,4);
  await click("[data-course=literature] [data-forget]");
  await click("[data-confirm-forget]");
  assert.equal((await stats("literature")).filled,0);
  assert.equal(await page.locator(".earned").count(),3);
  console.log("✓ All four badges, local project previews, HTML, PDF, reload and scoped reset");
}


async function storageTest(browser,root) {
  const page = await browser.newPage({reducedMotion:"reduce"});
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.route("https://**",route=>route.abort());
  await page.addInitScript(() => {
    for (const name of ["localStorage","sessionStorage"]) {
      Object.defineProperty(window,name,{get() { throw new DOMException("Storage unavailable","SecurityError"); }});
    }
  });
  await page.goto(root+"courses/literature/?lang=en#project");
  assert.match(await page.locator("[data-storage-note]").innerText(),/Storage unavailable/);
  const sample = "A local draft <example>";
  await page.locator("[data-answer]").first().fill(sample);
  assert.match(await page.locator("[data-work-status]").innerText(),/Temporary only/);
  await project(page,"literature","A local draft");
  page.once("dialog", dialog => dialog.dismiss());
  await page.locator("[data-tcu-lang]").first().click();
  assert.equal(await page.locator("[data-answer]").first().inputValue(),sample);
  await page.reload();
  assert.equal(await page.locator("[data-answer]").first().inputValue(),"");
  assert.deepEqual(errors,[]);
  await page.close();
  console.log("✓ Blocked storage, unsaved changes warning and temporary project downloads");
}

async function offlineTest(browser) {
  for (const [key,u] of Object.entries(units)) {
    if (!u.pages) continue;
    for (const lang of locales) {
      const name = key + (lang==="en" ? "-en" : "") + ".html";
      const page = await browser.newPage({offline:true,reducedMotion:"reduce"});
      page.setDefaultTimeout(7000);
      const issues = [];
      page.on("pageerror",e => issues.push(e.message));
      // Only the single downloaded document exists. No network, server, sibling files or CDN.
      await page.route("**/*",route=>{
        const req=route.request();
        if (req.isNavigationRequest() && req.frame()===page.mainFrame() && new URL(req.url()).pathname==="/lesson.html")
          return route.fulfill({path:"dist/downloads/"+name,contentType:"text/html; charset=utf-8"});
        issues.push(req.url().slice(0,80));
        return route.abort();
      });
      await page.goto("http://localhost/lesson.html");
      await page.waitForSelector("#tcu-tools");
      assert.deepEqual(await page.evaluate(()=>[TCU.unit,TCU.lang]),[key,lang],name);
      await page.keyboard.press("ArrowRight");
      await page.waitForFunction(()=>TCU.page===2);
      await page.locator("[data-tcu-help]").first().click();
      await page.keyboard.press("ArrowRight");
      assert.equal(await page.evaluate(()=>TCU.page),2);
      await page.keyboard.press("Escape");
      await switchLanguage(page);
      assert.equal(await page.evaluate(()=>TCU.page),2,name);
      if (key === "talk") assert.match(await page.locator("#pack").getAttribute("href"),/^data:application\/zip/);
      if (key === "slides") {
        await page.evaluate(()=>TcuClass.go(18));
        await page.locator("#pyImg").evaluate(e=>e.decode());
        await page.evaluate(()=>TcuClass.go(21));
        await page.frameLocator("#book .room iframe").locator("body").waitFor({state:"attached"});
        await page.evaluate(()=>TcuClass.go(27));
        const pdf=await PDFDocument.load(await download(page,"#pdfWork"));
        assert.equal(pdf.getPageCount(),4);
      }
      if (key === "robot" || key === "independent") {
        await page.evaluate(n=>TcuClass.go(n),key === "robot" ? 17 : 52);
        await page.locator("[data-map3d]").click();
        const map = page.frameLocator(".map3d iframe");
        await map.getByText(lang === "zh" ? "Save" : "收文獻",{exact:true}).first().waitFor();
      }
      const broken = await page.evaluate(()=>[...document.images].filter(i=>i.complete&&!i.naturalWidth).length);
      assert.equal(broken,0,name);
      assert.deepEqual(issues,[],name);
      await page.close();
    }
  }
  console.log("✓ All 14 standalone files work without network access, including language and help");
}

withSite(async (browser,root) => {
  const page = await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
  page.setDefaultTimeout(7000);
  const issues = [];
  page.on("pageerror",e=>issues.push(e.message));
  page.on("response",r=>{if (r.status()>=400) issues.push(r.status()+" "+r.url());});
  await page.route("https://**",route=>route.abort());
  if (!process.argv.includes("--offline")) {
    await allFiles(page,root);
    await practice(page,root);
    assert.deepEqual(issues,[]);
    await storageTest(browser,root);
  }
  await page.close();
  await offlineTest(browser);
}).catch(error => { console.error(error); process.exitCode=1; });
