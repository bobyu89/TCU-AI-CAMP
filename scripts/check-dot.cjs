// npm run build && npm run check:dot. No external service is contacted.
const {withSite}=require("./browser.cjs");
const fs=require("node:fs");
const assert=require("node:assert/strict");
const {PDFDocument}=require("pdf-lib");

async function exercise(browser,root,en,offline){
  const suffix=en?"-en":"";
  const url=offline?"http://localhost/standalone.html":
    root+"class/dot-lab"+suffix+".html?class=1";
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:"reduce"});
  page.setDefaultTimeout(6000);
  if(offline)await page.context().setOffline(true);
  const faults=[];
  page.on("pageerror",error=>faults.push(error.message));
  if (offline) {
    await page.route("**/*",route=>{
      if(route.request().url()===url && route.request().isNavigationRequest())
        return route.fulfill({path:"dist/downloads/robot"+suffix+".html",contentType:"text/html; charset=utf-8"});
      faults.push(route.request().url().slice(0,100));
      return route.abort();
    });
  } else await page.route("https://**",route=>route.abort());
  await page.goto(url);
  await page.waitForFunction(()=>!!window.TcuClass?.pixel);
  const click=q=>page.locator(q).first().click();
  const px=(k,id)=>'[data-px="'+k+'"]'+(id===undefined?"":'[data-id="'+id+'"]');
  const key=k=>page.keyboard.press(k);
  const go=n=>page.evaluate(n=>TcuClass.go(n),n);
  const fill=(q,txt)=>page.locator(q).fill(txt);
  const modal=(k,id)=>click("#modal "+px(k,id));
  const task=k=>click("#view "+px("task",k));
  const getPrompt=()=>page.locator("#taskText").inputValue();
  const download=async selector=>{
    const [file]=await Promise.all([page.waitForEvent("download"),click(selector)]);
    return fs.readFileSync(await file.path(),"utf8");
  };
  const {slides,levels,chapters}=await page.evaluate(()=>TcuClass.pixel.course);
  assert.equal(slides.length,28);
  assert.equal(levels.length,6);
  assert.equal(chapters.length,5);
  assert.deepEqual(slides.filter((v,i)=>!i||v.stage!==slides[i-1].stage).map(v=>v.start),[0,5,12,33,45,56]);
  assert.equal(slides.at(-1).end,60);
  assert.ok(slides.every(v=>v.talk&&v.cue&&v.debrief&&v.refs.every(x=>x[1].startsWith("https://"))));
  await click("#level");
  assert.equal(await page.locator("#modal .gear svg").count(),6);
  await key("Escape");
  await key("m");
  assert.equal(await page.locator("#modal .questmap [data-go]").count(),28);
  await key("Escape");
  const [popup]=await Promise.all([page.waitForEvent("popup"),key("s")]);
  popup.on("pageerror",err=>faults.push(err.message));
  assert.equal(await popup.locator("#time").innerText(),"60:00");
  await popup.click("#toggle");
  await popup.waitForFunction(()=>document.querySelector("#time").textContent.startsWith("59:"),null,{timeout:3200});
  await popup.click("#toggle");
  await popup.click("#next");
  assert.equal(await page.evaluate(()=>TcuClass.page),2);
  await popup.keyboard.press("ArrowLeft");
  assert.equal(await page.evaluate(()=>TcuClass.page),1);
  await popup.click("#reset");
  assert.equal(await popup.locator("#time").innerText(),"60:00");
  await go(4);
  assert.equal(await popup.locator("#title").textContent(),slides[3].title);
  assert.equal(await popup.locator("#debrief").textContent(),slides[3].debrief);
  assert.equal(await popup.locator("#nextTitle").textContent(),slides[4].title);
  await popup.close();
  // Quizzes on 7 and 20.
  for(const n of [7,20]){
    await go(n);
    await click(px("answer",0));
    assert.equal(await page.locator("#view .miss").count(),1);
    await click(px("answer",1));
    assert.equal(await page.locator("#view .hit").count(),1);
  }
  await go(5);
  await click(px("pick",2));
  assert.deepEqual(await page.locator(".barline strong").allInnerTexts(),["Muse Wonder","Grok Bot","OpenAI Dots","Claude Duet","Muse Spark"]);
  // Setup. The path choice follows the student and each slide has a copy button.
  await go(8);
  await click(px("route","project"));
  await go(9);
  await fill("#view [data-key=name]","Pixel 2");
  await fill("#view [data-key=topic]","Teaching <test>");
  await task("profile");
  assert.ok((await getPrompt()).includes("Teaching <test>"));
  await key("Escape");
  assert.ok((await download("#view "+px("downloadProfile"))).includes("Teaching <test>"));
  for(const n of [8,10,11,12,13,22]){
    await go(n);
    for(const way of ["dot","project"]){
      await click(px("route",way));
      assert.equal(await page.locator("#view .do dt").count(),n===8&&way==="dot"?3:4,"setup rows on "+n);
      if(n!==8||way==="project")assert.ok(await page.locator("#view .do "+px("copyTask")).count()>0,"copy button on "+n);
    }
  }
  await go(11);
  const files=await download("#view "+px("saveNotes"));
  assert.ok(["42433428","40414799","42661199"].every(x=>files.includes(x)));
  await go(12);
  await fill("[data-lab=standing]","cite the original source");
  await click(px("route","dot"));
  await task("rules");
  assert.ok((await getPrompt()).includes("cite the original source"));
  // Copying works with the clipboard and, without it, through the selected text.
  await modal("copy");
  await page.waitForFunction(()=>document.querySelector("#copyStatus").textContent.length>4);
  await key("Escape");
  await click("#view "+px("copyTask","rules"));
  await page.waitForFunction(()=>document.querySelector("#notice").textContent||document.querySelector("#modal").open);
  if(await page.locator("#modal[open]").count())await key("Escape");
  await go(13);
  await task("notes");
  const test=await getPrompt();
  assert.ok(["42433428","40414799","42661199"].every(x=>test.includes(x)));
  await key("Escape");
  await go(14);
  await click(px("reveal"));
  assert.match(await page.locator("#view").innerText(),/15 (題|items)/);
  await go(15);
  await task("paper");assert.match(await getPrompt(),/39711746/);
  await key("Escape");
  await go(16);
  await fill("[data-lab=concept]","");
  assert.equal(await page.locator("#search").getAttribute("href"),null);
  await fill("[data-lab=concept]","education,teaching,teaching");
  const query=new URL(await page.locator("#search").getAttribute("href")).searchParams.get("term");
  assert.equal(query.match(/teaching/g).length,1);
  assert.match(query,/ AND .* OR /);
  await click(px("apply"));
  await click(px("moreSearch"));
  await modal("refs");
  const bib=await download("#modal "+px("ris"));
  assert.equal(bib.match(/TY  - JOUR/g).length,3);
  assert.ok(bib.includes("10.1186/s12912-026-05036-6")&&bib.includes("AU  - El-Sayed, A. A. I."));
  for(const [name,txt] of [
    ["sample.csv",'PMID,Title\n40414799,"Teaching, example"\n40414799,Duplicate'],
    ["example.nbib","PMID- 42661199\nTI  - Validation\nPMID- 40414799\nTI  - Duplicate"]]){
    await page.locator("#importBib").setInputFiles({name,mimeType:"text/plain",buffer:Buffer.from(txt)});
    await page.locator("#importStatus button").waitFor();
    assert.match(await page.locator("#importStatus").innerText(),/1 \/ 1 \/ 0/);
    await click("#importStatus button");
  }
  assert.equal(await page.locator("#modal ol li").count(),2);
  await key("Escape");
  await go(17);
  await click(px("saveLog"));
  assert.equal(await page.locator("#view .sheetText").count(),0,"an incomplete log must not be saved");
  await fill("[data-lab=when]","2026-12-01");
  await fill("[data-lab=criteria]","PubMed");
  await fill("[data-lab=hits]","9");
  await click(px("saveLog"));
  assert.match(await page.locator("#view .sheetText").innerText(),/2026-12-01[\s\S]*teaching/);
  await go(19);
  await click(px("reveal"));
  assert.equal(await page.locator("#view .audit .key").count(),3);
  await go(21);
  await page.locator("[data-key=limit]").selectOption("2");
  await task("search");assert.match(await getPrompt(),/最多 2 篇|(at most|up to) 2/i);
  await key("Escape");
  await click(px("briefEditor"));
  await fill("[data-lab=loc]","42661199, abstract");
  await fill("[data-lab=finding]","Verify 15 items");
  await modal("viewBrief");
  const brief=await download("#modal "+px("downloadBrief"));
  assert.ok(brief.includes("Verify 15 items")&&brief.includes("Validation")&&!brief.includes("Teaching, example"));
  await key("Escape");
  await go(22);
  await fill("[data-key=period]","Tuesday 12:00 UTC");
  await task("schedule");assert.ok((await getPrompt()).includes("Tuesday 12:00 UTC"));
  await key("Escape");
  await click(px("route","project"));
  await task("weekTask");assert.ok((await getPrompt()).includes(query));
  await key("Escape");
  // Every checklist item leads to its slide and back again.
  for(const [i,n] of [12,13,18,19,14].entries()){
    await go(24);
    await page.locator("#view .results [data-go]").nth(i).click();
    assert.equal(await page.evaluate(()=>TcuClass.page),n);
    await click(px("back"));
    assert.equal(await page.evaluate(()=>TcuClass.page),24);
  }
  await go(12);
  assert.equal(await page.locator(px("back")).count(),0);
  await go(25);
  await task("agent");
  const agent=await getPrompt();
  for(const value of [query,"Pixel 2","Tuesday 12:00 UTC","cite the original source","Teaching <test>"])assert.ok(agent.includes(value),value);
  assert.equal(await download("#modal "+px("downloadTask")),agent);
  await key("Escape");
  const manual=await download("#view [data-do=md]");
  assert.ok(manual.includes("2026-12-01")&&manual.includes("Teaching <test>"));
  // Extra practice.
  await go(26);
  await fill("[data-reply]","Draft only");
  await click(px("pick",2));await click(px("pick",0));
  assert.equal(await page.locator("[data-reply]").inputValue(),"Draft only");
  await task("mail");assert.match(await getPrompt(),/09:00/);
  await key("Escape");
  await go(27);
  assert.match(await page.locator("#budget").innerText(),/34,500/);
  await fill('[data-trip="3"]',"3");
  assert.match(await page.locator("#budget.over").innerText(),/37,500.*1,500/);
  await click(px("resetTrip"));
  await go(28);
  await click(px("method",2));
  assert.match(await download(px("diagram")),/樣|Survey/);
  await click(px("pick",2));
  assert.match(await page.locator("#view").innerText(),/2\.4/);
  assert.match(await download(px("csv")),/6\r?\nNA/);
  await click(px("pick",6));
  await click("#view "+px("writing"));
  await modal("writing",3);
  assert.match(await page.locator("#modal .writing").innerText(),/455/);
  await key("Escape");
  assert.deepEqual(faults,[]);
  console.log("✓",en?"en":"zh",offline?"standalone":"site","· presenter, timer, quizzes, both setup paths, search, checklist return, RIS, CSV/NBIB, SVG, notes and personalized brief");
  await page.close();
}


async function layout(browser,root,en){
  const page=await browser.newPage({reducedMotion:"reduce"});
  const suffix=en?"-en":"";
  await page.goto(root+"class/dot-lab"+suffix+".html?class=1");
  const issues=[];
  let count=0;
  for(const width of [320,390,768,1280,1366,1920]){
    await page.setViewportSize({width,height:width<800?844:Math.round(width*9/16)});
    const res=await page.evaluate(async()=>{
      const issues=[];
      let count=0;
      await document.fonts.ready;
      for(let i=1;i<=28;i++){
        TcuClass.go(i);
        for(const k of ["route","pick","method","answer","reveal"]){
          const selector='#view [data-px="'+k+'"]';
          for(let t=0;t<document.querySelectorAll(selector).length;t++){
            document.querySelectorAll(selector)[t].click();
            await document.fonts.ready;
            count++;
            const x=document.documentElement.scrollWidth-innerWidth;
            const y=document.documentElement.scrollHeight-innerHeight;
            if(x>1||innerWidth>900&&y>1)issues.push({width:innerWidth,i,k,t,x,y});
          }
        }
      }
      return {issues,count};
    });
    count+=res.count;issues.push(...res.issues);
  }
  assert.deepEqual(issues,[]);
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:844});
    await page.goto(root+"class/dot-handout"+suffix+".html");
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"worksheet "+width);
    assert.equal(await page.locator(".sheet").count(),4);
  }
  await page.close();
  const script=fs.readFileSync("dist/class/dot-script"+suffix+".md","utf8");
  assert.equal(script.match(/^## /gm).length,28);
  assert.equal((await PDFDocument.load(fs.readFileSync("dist/class/dot-script"+suffix+".pdf"))).getPageCount(),16);
  console.log("✓",en?"en":"zh","·",count,"alternate slide states, responsive worksheet and 16 script pages");
}
withSite(async (browser,root)=>{
  for(const en of [false,true])await layout(browser,root,en);
  for(const offline of [false,true])for(const en of [false,true])await exercise(browser,root,en,offline);
}).catch(err=>{console.error(err);process.exitCode=1});
