// Every slide in both languages. A phone can scroll vertically, a 16:9 projector cannot.
const { withSite } = require("./browser.cjs");
const { units } = require("./catalog.cjs");
const sizes = [[1280,720], [1366,768], [1920,1080], [320,640], [390,844], [768,1024]];

async function inspect({key,width}) {
  const mobile = width <= 820;
  const native = !!window.TcuClass;
  const talk = key === "talk";
  const stars = key === "stars";
  const problems = [];
  if (native) {
    // The catalog must not list fewer pages than the deck, or the last ones go unchecked.
    TcuClass.go(TCU.material.pages + 1);
    if (TcuClass.page > TCU.material.pages) problems.push("more pages than the catalog lists");
  }
  const slides = document.querySelectorAll(talk ? "article" : ".slide");
  const count = TCU.material.pages;
  const available = talk ? pages.length : slides.length;
  if (!native && available !== count) problems.push("page count " + available);
  const rect = node => node.getBoundingClientRect();
  const shown = node => node && rect(node).width && node.checkVisibility({visibilityProperty:true});
  const overlap = (a,b) => a.left < b.right - 1 && a.top < b.bottom - 1 && a.right > b.left + 1 && a.bottom > b.top + 1;
  const edge = node => {
    const b = rect(node);
    return b.left < -1 || b.right > innerWidth+1 || !mobile && (b.top < -1 || b.bottom > innerHeight+1);
  };
  const label = el => (el.id || el.classList[0] || el.tagName) + "(" + el.textContent.trim().slice(0,18) + ")";
  const tools = [...document.querySelectorAll("#tcu-tools,.parts,.hud,.nav,#school .mast,#trail,#shell header,#shell footer,main nav")];
  for (let n=1; n<=count; n++) {
    if (talk) {
      window.go(n);
      await Promise.all(Array.from(document.images,i=>i.decode()));
    } else if (native) TcuClass.go(n);
    else if (n>1 && !(stars && mobile)) document.querySelector("[data-next]").click();
    await Promise.resolve();
    const page = talk ? document.querySelector("article.active") : native ? document.querySelector(["slides","studio"].includes(key) ? "#book" : "#view") : slides[n-1];
    if (!page || !shown(page)) { problems.push(n+" missing"); continue; }
    await document.fonts.ready;
    const hits = [];
    const controls = (talk ? [...document.querySelectorAll("#tcu-tools")] : tools).filter(shown);
    if (!(stars && mobile) && TCU.page !== n) hits.push("tracked " + TCU.page);
    const dx = document.documentElement.scrollWidth - innerWidth;
    const dy = document.documentElement.scrollHeight - innerHeight;
    if (dx > 1 || (!mobile && dy > 1)) {
      const wide = [...document.body.querySelectorAll("*")].filter(e => shown(e) && rect(e).right > innerWidth+1);
      hits.push("overflow " + dx + "x" + dy + " " + wide.slice(-3).map(label).join(" "));
    }
    const clipped = [...page.querySelectorAll(".paper,h1,h2,p,li,figure,pre,.figbox")].filter(e =>
      e.clientHeight > 0 && e.scrollHeight > e.clientHeight+4 && /hidden|scroll|auto/.test(getComputedStyle(e).overflowY));
    if (clipped.length) hits.push("clipped " + clipped.map(label).join(" "));
    if (!mobile) {
      const content = [...page.querySelectorAll("h1,h2,h3,p,li,dt,dd,pre,td,th,button,label,img,small,input,textarea,.src,.lead,.question")].filter(shown);
      const outside = content.filter(edge);
      if (outside.length) hits.push("edge " + outside.slice(0,3).map(label).join(" "));
      const art = page.querySelector(".chapter-art");
      if (shown(art)) controls.push(art);
      for (const control of controls) {
        const b = rect(control);
        const covered = content.filter(e => control !== e && !control.contains(e) && !e.contains(control) && overlap(rect(e),b));
        if (covered.length) hits.push(label(control) + " touches " + covered.slice(0,2).map(label).join(" "));
      }
    }
    if (hits.length) problems.push(n+" "+hits.join(", "));
  }
  return problems;
}

withSite(async (browser,root) => {
  const work = [];
  const wanted = process.argv[2]?.split(",") || [];
  const unknown = wanted.filter(key => !units[key]?.pages);
  if (unknown.length) throw new Error("No such deck: " + unknown.join(", "));
  let errors = 0, total = 0;
  for (const [key,unit] of Object.entries(units)) {
    if (!unit.pages || (wanted.length && !wanted.includes(key))) continue;
    for (const en of [false,true]) for (const [width,height] of sizes) {
      const url = new URL(en && unit.en || unit.path,root);
      if (!unit.en) url.searchParams.set("lang",en ? "en" : "zh");
      work.push({key,width,height,en,url:url.href});
    }
  }
  async function run() {
    while (work.length) {
      const job = work.shift();
      const {key,width,height,en,url} = job;
      const page = await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
      const issues = [];
      page.on("pageerror",e => issues.push(e.message));
      await page.route("https://**",route => route.abort());
      await page.goto(url,{waitUntil:"load"});
      await page.addStyleTag({content:"*,*::before,*::after{animation:none!important;transition:none!important}"});
      await page.evaluate(() => document.fonts.ready);
      issues.push(...await page.evaluate(inspect,job));
      if (issues.length) console.error(key, en ? "en" : "zh",width,issues.length, issues.slice(0,6).join(" | "));
      errors += issues.length;
      total += units[key].pages;
      await page.close();
    }
  }
  await Promise.all([run(),run(),run()]);
  console.log(total + " slide views · " + errors + " issues");
  if (errors) process.exitCode=1;
}).catch(e => {console.error(e);process.exitCode=1;});
