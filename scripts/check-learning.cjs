// Exercise the actual controls in fresh browser contexts. No class data or captures are committed.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { PDFDocument } = require("pdf-lib");
const { withSite } = require("./browser.cjs");
const { courses, units } = require("./catalog.cjs");

const locales = ["zh","en"];
const selector = key => ["slides","studio"].includes(key) ? "#lang" :
  key === "robot" ? "#shell header [data-do=lang]" : "[data-tcu-lang]";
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
  assert.equal(pdf.getPageCount(),key === "html" ? 5 : 1);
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
  // The old studio still reads, edits, restores and exports its original draft.
  await go("class/slide-studio.html?page=11");
  const legacy = () => page.evaluate(() => TCU.read("bob-slide-lesson-v3"));
  await click("[data-pick='0']");
  assert.ok(!(await legacy()).passed.includes(10));
  await click("[data-pick='1']");
  assert.ok((await legacy()).passed.includes(10));
  await open(22);
  await click("[data-pick='2']");
  await open(23);
  const oldTitle = "Legacy 24 → 18 範例";
  await page.locator("[data-work=title]").fill(oldTitle);
  await switchLanguage(page);
  assert.equal(await page.locator("[data-work=title]").inputValue(),oldTitle);
  await open(27);
  for (const checkbox of await page.locator("[data-check]").all()) await checkbox.check();
  assert.equal((await PDFDocument.load(await download(page,"#pdfWork"))).getPageCount(),4);
  await open(29);
  await click("#finishStudio");
  assert.ok((await legacy()).finished);
  const previous = await legacy();

  // A bookmarked student can still enter either version from the guide.
  await go("courses/html/?lang=zh");
  assert.ok(await page.locator("[data-new-talk]").isVisible());
  assert.match(await page.locator("[data-new-talk]").getAttribute("href"),/class\/slides\.html$/);
  await click("[data-new-talk]");
  await page.waitForURL(url => url.pathname.endsWith("/class/slides.html"),{waitUntil:"load"});
  assert.equal(await page.evaluate(()=>TcuClass.page),1);
  await click("#pick2");
  await open(22);
  await click("#ch0");
  assert.equal((await stats("html")).n,0);
  await click("#layer2");
  await click("#reveal");
  await click("#ch1");
  assert.equal((await stats("html")).n,1);
  await page.locator("#tcu-note").waitFor();
  assert.match(await page.locator("#tcu-note").innerText(),/任務 . 完成/);
  assert.equal(new URL(await page.locator("#tcu-note a").evaluate(a=>a.href)).origin,new URL(root).origin);
  await click("#tcu-note button[aria-label]");
  await open(33);
  await click("#ch2");
  assert.equal((await stats("html")).n,1);
  await click("#ch1");
  await open(34);
  const sample = "Example 24 → 18 範例";
  await page.locator("#workText").fill(sample);
  await switchLanguage(page);
  assert.equal(await page.locator("#workText").inputValue(),sample);
  await click("#fill");
  assert.equal(await page.locator("#workText").inputValue(),sample);
  const backup = await download(page,"#exportDraft");
  await page.locator("#workText").fill("temporary edit");
  page.once("dialog",d=>d.accept());
  await page.locator("#restore").setInputFiles({name:"research-draft.json",mimeType:"application/json",buffer:backup});
  await page.waitForFunction(s=>document.querySelector("#workText")?.value===s,sample);
  await open(35);
  await click("#mode1");
  await page.locator("#workNote").fill("How many completed follow-up?");
  await click("#mode2");
  await page.locator("#workNote").fill("Missing outcomes are unknown.");
  await click("#mode1");
  assert.equal(await page.locator("#workNote").inputValue(),"How many completed follow-up?");
  await open(37);
  for (const checkbox of await page.locator("[data-check]").all()) await checkbox.check();
  await open(38);
  assert.match(await page.locator(".closing").innerText(),/Word/);
  await click("#graduate");
  assert.ok((await stats("html")).completed);
  assert.deepEqual(await legacy(),previous);
  await go("courses/html/");
  assert.equal(await page.locator("[data-work-title]").textContent(),sample);
  assert.equal(await page.evaluate(()=>TCU.lang),"en");
  await project(page,"html",sample);
  for (const box of await page.locator("[data-checkoff]").all()) await box.check();
  assert.ok((await stats("html")).earned);
  console.log("✓ Wrong answer, retry, both quizzes, editing, language, checks, review, five slides and original four-slide studio");

  await go("class/dot-lab.html?class=1&page=18");
  await page.locator("[data-lab=myline]").fill(sample);
  await open(19);
  for (let i=0;i<3;i++) await click('[data-choose="chk'+i+'"][data-ix="'+i+'"]');
  await switchLanguage(page);
  assert.equal(await page.evaluate(()=>TCU.page),19);
  await open(24);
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
  // Addresses of the retired 90-page version open the class, on the slide last read.
  await go("class/dot-lab-en.html?page=42");
  await switchLanguage(page);
  assert.equal(await page.evaluate(()=>TCU.unit),"robot");
  assert.equal(await page.evaluate(()=>TCU.page),18);
  assert.equal(await page.locator("[data-lab=myline]").inputValue(),sample);
  assert.equal((await stats("assistant")).n,5);
  console.log("✓ Research assistant, five classroom outcomes, old addresses and resume");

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

  await go("nursing-lab/tcu/slides/?lang=en#43");
  await page.locator("#question").fill(sample);
  await switchLanguage(page);
  assert.equal(await page.locator("#question").inputValue(),sample);
  await switchLanguage(page);
  // The question carries on to the drawn note and the take-home file.
  await page.evaluate(()=>go(49));
  assert.ok((await page.locator(".activity .hand").innerText()).includes(sample));
  await page.evaluate(()=>go(6));
  await click('[data-select="1"]');
  assert.equal(await page.locator(".term.hit").innerText(),"yoga");
  await click("header [data-act=kit]");
  const pack = await download(page,"#inside [data-act=pack]");
  assert.ok(pack.equals(fs.readFileSync("dist/nursing-lab/tcu/TCU-demo.zip")));
  assert.ok(pack.includes("TCU-Demo-EN/Hsu 2024.md"));
  console.log("✓ Teacher demo, question, language, source exercise, bilingual practice pack");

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
    const reviews = await page.locator("[data-review]").all();
    assert.equal(reviews.length,key === "obsidian" ? 0 : 3);
    for (const box of reviews) {
      assert.ok(await page.locator("[data-finish]").isDisabled(),key + " finish waits for every check");
      await box.check();
    }
    await click("[data-finish]");
    for (const box of await page.locator("[data-checkoff]").all()) await box.check();
    assert.ok((await stats(key)).earned,key);
    await project(page,key,sample);
    await page.reload();
    assert.ok((await stats(key)).earned,key);
    // Editing a finished project asks for another look, but never takes the badge away.
    await page.locator("[data-answer]").first().fill(sample + " <example> 2");
    let now = await stats(key);
    assert.deepEqual([now.completed,now.earned],[false,true],key + " keeps its badge");
    assert.match(await page.locator("[data-award]").first().innerText(),/badge stays/);
    await click("[data-finish]");
    now = await stats(key);
    assert.deepEqual([now.completed,now.earned],[true,true],key);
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

// Each check uses its own learner, so saved work from the others cannot hide a problem.
async function learner(browser,root,options,run) {
  const context = await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce",...options});
  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  const issues = [];
  page.on("pageerror",e=>issues.push(e.message));
  await page.route("https://**",route=>route.abort());
  await run(page,path => page.goto(root + path,{waitUntil:"load"}));
  assert.deepEqual(issues,[]);
  await context.close();
}

async function together(jobs,limit = 4) {
  const queue = jobs.slice();
  await Promise.all(Array.from({length:limit},async () => { while (queue.length) await queue.shift()(); }));
}

async function continuity(browser,root) {
  const jobs = [];
  const visit = (options,run) => jobs.push(() => learner(browser,root,options,run));
  // The old note exercise was page 6 of 17. Carry it forward by subject,
  // preserve completed work and never save text typed in the new simulator.
  visit({},async (page,go) => {
    await go("courses/literature/?lang=zh");
    await page.evaluate(() => localStorage.setItem("tcu.learning.v1.literature",JSON.stringify({
      last:{unit:"talk",page:6,time:1},positions:{talk:6},checks:{1:true},fields:{0:"My own source"}
    })));
    await go("nursing-lab/tcu/slides/?lang=zh");
    await page.locator("#tcu-note button").first().click();
    assert.equal(await page.evaluate(()=>TCU.page),46);
    await page.evaluate(()=>go(43));
    await page.locator("#question").fill("My temporary question");
    await page.evaluate(()=>go(46));
    await switchLanguage(page);
    await page.locator("[data-tcu-help]").click();
    assert.match(await page.locator(".tcu-context").innerText(),/46 \/ 55.*sync/i);
    await page.locator(".tcu-row button").first().click();
    assert.equal(await page.evaluate(()=>TCU.page),45);
    await page.reload();
    const saved = await page.evaluate(()=>TCU.state("literature"));
    assert.equal(saved.positions.talk,45);
    assert.equal(saved.positions.talkPages,55);
    assert.equal(saved.fields[0],"My own source");
    assert.equal(saved.checks[1],true);
    assert.equal(await page.evaluate(()=>TCU.lang),"en");
    assert.ok(!await page.evaluate(()=>JSON.stringify(localStorage).includes("My temporary question")));
  });
  // The 48-slide edition kept its sync exercise on slide 44.
  visit({},async (page,go) => {
    await go("courses/literature/?lang=zh");
    await page.evaluate(() => localStorage.setItem("tcu.learning.v1.literature",JSON.stringify({
      last:{unit:"talk",page:44,time:1},positions:{talk:44,talkPages:48},checks:{0:true}
    })));
    await go("nursing-lab/tcu/slides/?lang=zh");
    await page.locator("#tcu-note button").first().click();
    assert.equal(await page.evaluate(()=>TCU.page),46);
    const saved = await page.evaluate(()=>TCU.state("literature"));
    assert.equal(saved.positions.talkPages,55);
    assert.equal(saved.checks[0],true);
  });
  // The 53-slide edition ended with four extras. The last one is now slide 55.
  visit({},async (page,go) => {
    await go("courses/literature/?lang=zh");
    for (const [old,now] of [[50,50],[51,53],[53,55],[22,22]]) {
      await page.evaluate(n => localStorage.setItem("tcu.learning.v1.literature",JSON.stringify({
        last:{unit:"talk",page:n,time:1},positions:{talk:n,talkPages:53},checks:{2:true}
      })),old);
      const saved = await page.evaluate(()=>TCU.state("literature"));
      assert.deepEqual([saved.last.page,saved.positions.talk,saved.positions.talkPages,saved.checks[2]],[now,now,55,true]);
    }
  });
  // Opening a cover must offer the bookmark, not replace it.
  for (const viewport of [{width:390,height:844},{width:1366,height:768}]) {
    for (const [path,at,unit,course] of [
      ["nursing-lab/tcu/slides/","#9","talk","literature"],
      ["class/dot-lab.html?class=1","&page=9","robot","assistant"],
      ["class/dot-lab-en.html","?page=9","robot","assistant"],
      ["class/slides.html","?page=9","slides","html"],
    ]) visit({viewport},async (page,go) => {
      const n = Number(at.match(/\d+/)[0]);
      const saved = () => page.evaluate(k => TCU.resume(k),course);
      await go(path + at);
      await page.waitForFunction(n => TCU.page === n,n);
      assert.equal((await saved()).page,n);
      await page.goto("about:blank");
      await go(path);
      assert.deepEqual([(await saved()).unit,(await saved()).page],[unit,n],path + " keeps the bookmark");
      if (unit === "talk") {
        await page.locator("#tcu-note button").first().click();
        await page.waitForFunction(n => window.TCU?.page === n,n);
      }
    });
  }

  // Records left by the retired 90-page version still count, and every link opens the class.
  visit({},async (page,go) => {
    await go("backpack/");
    await page.evaluate(() => {
      const lab = {lens:"我的解讀",agent0:"yes",agent1:"yes",agent2:"yes",agent3:"yes"};
      localStorage.setItem("bob-forest-dot-d2",JSON.stringify({version:"bob-forest-dot-d2",at:87,lab,fields:{}}));
      localStorage.setItem("tcu.learning.v1.assistant",JSON.stringify({last:{unit:"independent",page:88,time:1},positions:{independent:88}}));
    });
    await go("courses/assistant/?lang=zh");
    assert.equal((await page.evaluate(() => TCU.stats("assistant"))).n,5);
    const links = await page.locator("[data-mission] [data-open]").evaluateAll(all => all.map(a => a.getAttribute("href")));
    assert.deepEqual(links.map(href => +href.match(/dot-lab\.html\?class=1&page=(\d+)$/)?.[1]),courses.assistant.missions.map(m => m.page));
    assert.match(await page.locator("[data-resume]").first().getAttribute("href"),/dot-lab\.html\?class=1/);
    assert.doesNotMatch(await page.locator("main").innerText(),/自學版/);
  });

  // The same paragraph stays in view when the language changes.
  visit({},async (page,go) => {
    await go("courses/literature/?lang=zh");
    const top = () => page.evaluate(() => Math.round(document.querySelectorAll("[data-mission]")[3].getBoundingClientRect().top));
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = "auto";
      const row = document.querySelectorAll("[data-mission]")[3];
      scrollBy(0,row.getBoundingClientRect().top - 150);
    });
    const before = await top();
    await page.evaluate(() => TCU.changeLanguage());
    await page.waitForFunction(() => window.TCU?.lang === "en" && document.readyState === "complete");
    await page.waitForTimeout(200);
    assert.ok(Math.abs(await top() - before) < 160,"scroll after translation: " + before + " → " + await top());
  });

  // English readers never see the Chinese source text first, even on a slow connection.
  visit({},async (page,go) => {
    for (const path of ["","courses/html/","nursing-lab/tcu/","nursing-lab/tcu/slides/"]) {
      let release;
      const held = new Promise(ok => { release = ok; });
      await page.route("**/learn/translate.js",async route => { await held; await route.continue(); });
      const loading = go(path + "?lang=en");
      loading.catch(() => {});  // The awaited copy below reports it.
      await page.waitForSelector("main",{state:"attached"});
      if (path.startsWith("nursing-lab/")) {
        // These pages render English natively, with no translation request.
        await page.locator("h1:visible").first().waitFor();
        assert.equal(await page.locator("html").getAttribute("lang"),"en");
        assert.match(await page.locator("h1:visible").first().innerText(),/One Paper/i);
      } else assert.equal(await page.locator("main").first().isVisible(),false,path + " waits for English");
      release();
      await loading;
      assert.ok(await page.locator("main").first().isVisible(),path);
      await page.unroute("**/learn/translate.js");
    }
  });

  // Downloads arrive with a readable name, and show their size first.
  visit({},async (page,go) => {
    for (const [index,lang] of locales.entries()) {
      await go("courses/assistant/?lang=" + lang);
      const link = page.locator("[data-deck=robot]");
      await link.locator("small").waitFor();
      assert.match(await link.innerText(),/\d\.\d MB/);
      const [file] = await Promise.all([page.waitForEvent("download"),link.click()]);
      const expected = await link.getAttribute("download");
      assert.equal(expected,courses.assistant.title[index]+" - "+units.robot.label[index]+".html");
      // Chromium drops Chinese file names when a test machine has no UTF-8 locale.
      assert.ok([expected,"download"].includes(file.suggestedFilename()));
    }
  });

  // On a phone the lesson tools fit in one row, are easy to press, and hide nothing for good.
  for (const width of [360,390]) for (const path of ["class/slides","class/slide-studio","class/dot-lab"]) for (const lang of ["","-en"])
    visit({viewport:{width,height:844}},async (page,go) => {
      const name = path + lang + " at " + width;
      await go(path + lang + ".html?page=5");
      const small = await page.evaluate(() => {
        const bar = document.querySelector(["slides","studio"].includes(TCU.unit) ? "#school .mast" : "#shell header");
        const boxes = [...bar.querySelectorAll("button,a")].filter(e => e.checkVisibility()).map(e => e.getBoundingClientRect());
        const tops = boxes.map(b => b.top + b.height / 2);
        return {rows:Math.max(...tops) - Math.min(...tops),right:Math.max(...boxes.map(b=>b.right)),
          low:[...document.querySelectorAll("#tcu-tools > *,.tcu-more > button")].filter(e=>e.checkVisibility() && e.matches("a,button")).filter(e=>e.getBoundingClientRect().height < 44).length};
      });
      assert.ok(small.rows < 20,name + " one row");
      assert.ok(small.right <= width,name + " fits");
      assert.equal(small.low,0,name + " touch size");
      const more = page.locator(".tcu-more > button");
      await more.click();
      assert.equal(await more.getAttribute("aria-expanded"),"true");
      assert.match(await page.locator(".tcu-more-panel a").getAttribute("href"),/courses\/.+#map/);
      await page.keyboard.press("Escape");
      assert.equal(await more.getAttribute("aria-expanded"),"false");
      await more.click();
      await page.locator(".tcu-more-panel [data-tcu-downloads]").click();
      assert.ok(await page.locator(".tcu-modal a[download]").count() >= 2,name);
    });
  // The class results button must not share a name with the site-wide backpack, or wrap in the header.
  for (const width of [320,360,1024,1280]) for (const lang of locales)
    visit({viewport:{width,height:width < 800 ? 844 : 720}},async (page,go) => {
      for (const query of ["?class=1&page=8","?page=8"]) {
        await go("class/dot-lab" + (lang === "en" ? "-en" : "") + ".html" + query);
        const name = lang + " " + query + " at " + width;
        const wrapped = await page.evaluate(() => [...document.querySelectorAll("#shell header :is(button,a,#level)")]
          .filter(e => e.checkVisibility() && e.textContent.trim()).filter(e => {
            const range = document.createRange();
            range.selectNodeContents(e);
            return new Set([...range.getClientRects()].filter(r => r.width > 2 && r.height > 8).map(r => Math.round(r.top / 9))).size > 1;
          }).map(e => e.textContent.trim()));
        assert.deepEqual(wrapped,[],name);
        const button = page.locator("#shell header [data-do=bag]");
        assert.equal((await button.innerText()).trim(),lang === "en" ? "Results" : "課堂成果",name);
        await button.click();
        assert.equal(await page.locator("dialog[open] :is(h1,h2)").first().innerText(),lang === "en" ? "Class results" : "課堂成果",name);
        assert.match(await page.locator('dialog[open] a[href*="backpack/"]').innerText(),lang === "en" ? /My backpack/ : /學習背包/);
      }
    });
  await together(jobs);
  console.log("✓ Bookmarks, earlier self-study records, reading position, no language flash, file names, phone toolbar");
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
  const jobs = [];
  for (const [key,u] of Object.entries(units)) {
    if (!u.pages) continue;
    for (const lang of locales) jobs.push(async () => {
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
      if (key === "talk") {
        await page.locator("header [data-act=kit]").click();
        const kit=await download(page,"#inside [data-act=pack]");
        assert.ok(kit.includes("TCU-Demo/Hsu 2024.md") && kit.includes("TCU-Demo-EN/Hsu 2024.md"));
      }
      if (key === "slides") {
        const questions = await page.evaluate(async () => {
          const asked = new Set();
          for (let n = 1; n <= TCU.material.pages; n++) {
            TcuClass.go(n);
            await Promise.all([...document.images].map(img=>img.decode()));
            if (!TcuClass.notes.includes(TcuClass.title)) throw Error("Missing notes on " + n);
            const question = TcuClass.help[1][+TCU.en];
            document.querySelector("[data-tcu-help]").click();
            const panel = document.querySelector("dialog[open]");
            if (!question || !panel.textContent.includes(question)) throw Error("Missing question on " + n);
            panel.close();
            asked.add(question);
          }
          return asked.size;
        });
        assert.equal(questions,u.pages);
        await page.evaluate(()=>TcuClass.go(15));
        await page.locator("#ten").click();
        assert.equal(await page.locator("#miss").textContent(),"15");
        await switchLanguage(page);
        assert.equal(await page.locator("#done").textContent(),"85");
        await page.evaluate(()=>TcuClass.go(24));
        await page.locator("#route1").click();
        const title = "Example <test> & 75%";
        await page.locator("#first").fill(title);
        const first = await download(page,"#firstSave");
        assert.ok(first.toString().includes("Example &lt;test&gt; &amp; 75%"));
        await page.locator("#firstPlay").click();
        const preview = page.frameLocator("#modal iframe");
        await preview.locator("#next").click();
        await preview.locator("summary").click();
        assert.ok(await preview.locator("table").isVisible());
        await page.locator("#close").click();
        await page.evaluate(()=>TcuClass.go(34));
        await page.locator("#fill").click();
        await page.evaluate(()=>TcuClass.go(35));
        assert.equal((await PDFDocument.load(await download(page,"#workPDF"))).getPageCount(),5);
      }
      if (key === "studio") {
        await page.evaluate(()=>TcuClass.go(18));
        await page.locator("#pyImg").evaluate(e=>e.decode());
        await page.evaluate(()=>TcuClass.go(21));
        await page.frameLocator("#book .room iframe").locator("body").waitFor({state:"attached"});
        await page.evaluate(()=>TcuClass.go(27));
        const pdf=await PDFDocument.load(await download(page,"#pdfWork"));
        assert.equal(pdf.getPageCount(),4);
      }
      if (key === "robot") {
        await page.evaluate(()=>TcuClass.go(16));
        await page.locator("[data-map3d]").click();
        const map = page.frameLocator(".map3d iframe");
        await map.getByText(lang === "zh" ? "Save" : "收文獻",{exact:true}).first().waitFor();
      }
      const broken = await page.evaluate(()=>[...document.images].filter(i=>i.complete&&!i.naturalWidth).length);
      assert.equal(broken,0,name);
      assert.deepEqual(issues,[],name);
      await page.close();
    });
  }
  await together(jobs);
  console.log("✓ All " + jobs.length + " standalone files work without network access, including language and help");
}

withSite(async (browser,root) => {
  const page = await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
  page.setDefaultTimeout(7000);
  const issues = [];
  page.on("pageerror",e=>issues.push(e.message));
  page.on("response",r=>{if (r.status()>=400) issues.push(r.status()+" "+r.url());});
  await page.route("https://**",route=>route.abort());
  const online = async () => {
    await allFiles(page,root);
    await practice(page,root);
    assert.deepEqual(issues,[]);
  };
  const extra = async () => {
    await storageTest(browser,root);
    await continuity(browser,root);
  };
  await Promise.all([offlineTest(browser), ...(process.argv.includes("--offline") ? [] : [online(),extra()])]);
  await page.close();
}).catch(error => { console.error(error); process.exitCode=1; });
