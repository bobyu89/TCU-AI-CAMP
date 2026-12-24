// Follow the visible course links, including the return path through the backpack.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const JSZip = require("jszip");
const { withSite } = require("./browser.cjs");
const { courses } = require("./catalog.cjs");

// Speaker scripts are Bob's own. Nothing in the published folder may offer one.
async function checkScripts() {
  const files = fs.readdirSync("dist", { recursive: true }).map(file => file.replaceAll(path.sep, "/"));
  const read = file => fs.readFileSync(path.join("dist", file));
  const copies = names => names.filter(name => /(^|\/)script(\/|$)|script[^/]*\.(md|pdf|docx|txt)$|講稿/i.test(name));
  assert.deepEqual(copies(files), []);
  for (const file of files.filter(name => name.endsWith(".zip"))) {
    assert.deepEqual(copies(Object.keys((await JSZip.loadAsync(read(file))).files)), [], file);
  }
  const decks = files.filter(name => /(course-decks|nursing-lab\/tcu)\/[^/]+\.pptx$/.test(name));
  assert.equal(decks.length, 6);
  for (const file of decks) {
    const deck = await JSZip.loadAsync(read(file));
    for (const part of Object.keys(deck.files).filter(name => /notesSlides\/notesSlide\d+\.xml$/.test(name))) {
      const text = [...(await deck.file(part).async("string")).matchAll(/<a:t>([^<]*)/g)].map(m => m[1]).join("");
      assert.match(text, /^\d*$/, file + " " + part);
    }
  }
  for (const file of files.filter(name => name.endsWith(".html"))) {
    assert.doesNotMatch(read(file).toString(), /下載(完整|逐頁)講稿|講稿與來源|本頁講稿|(Save|Download) script\b|(TCU|dot)-Script/i, file);
  }
  console.log("No speaker scripts published · " + files.length + " files · " + decks.length + " decks with blank notes");
}

async function checkMotion(browser, root) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "no-preference"
  });
  await page.addInitScript(() => {
    window.started = [];
    document.addEventListener("animationstart", event => window.started.push(event.animationName));
  });
  await page.goto(root + "courses/assistant/");
  const task = page.locator("[data-checkoff]").first();
  await task.tap();
  await page.waitForFunction(() => window.started.includes("scatter"));
  await page.locator("[data-pulse]").first().waitFor({state: "detached"});
  assert.equal(await page.locator("progress").first().evaluate(el => el.value), 1);
  await page.reload();
  assert.ok(await task.isChecked());
  assert.ok(!await page.evaluate(() => window.started.includes("scatter")));

  // Reload with the setting on, as a visitor would have it. Switching it mid-page
  // lets a transition that already started run to its end and fail the check.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await task.press("Space");
  await task.press("Space");
  assert.ok(await task.isChecked());
  assert.equal(await page.locator("[data-pulse]").count(), 0);
  assert.deepEqual(await page.evaluate(() => document.getAnimations().map(a => a.animationName)), []);
  await page.close();
  console.log("Task feedback · touch · saved progress · keyboard · reduced motion");
}

// Every subpage carries the dock on a computer, with the right lesson marked and working links.
async function checkDock(browser, root) {
  const lesson = id => Object.values(courses[id].units)[0].path;
  const { overview, practice, workshop, next, lab } = courses.obsidian.units;
  const pages = [
    ["opening/", "opening"], ["backpack/", "backpack"],
    ...Object.keys(courses).map(id => ["courses/" + id + "/", id, lesson(id)]),
    [courses.literature.units.tools.path, "literature", lesson("literature")],
    ...[overview, practice, next].map(unit => [unit.path, "obsidian", lesson("obsidian")]),
    [workshop.path, "obsidian", lab.path],
  ];
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" });
  const links = new Set();
  for (const [path, key, deck] of pages) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(root + path);
    const dock = page.locator(".dock");
    await dock.waitFor();
    assert.deepEqual(await dock.locator("[aria-current]").evaluateAll(all => all.map(a => a.dataset.key)), [key], path);
    const open = await dock.locator(".dock-go:visible").evaluateAll(all => all.map(a => a.pathname));
    assert.deepEqual(open, deck ? [new URL(deck, root).pathname] : [], path);
    for (const href of await dock.locator("a").evaluateAll(all => all.map(a => a.href))) links.add(href);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    const covered = await page.evaluate(() => {
      const top = document.querySelector(".dock").getBoundingClientRect().top;
      return [...document.querySelectorAll("footer a")].some(a => a.getBoundingClientRect().bottom > top);
    });
    assert.ok(!covered, path + " footer hidden by the dock");
    await page.setViewportSize({ width: 390, height: 844 });
    assert.ok(!await dock.isVisible(), path + " dock shown on a phone");
  }
  // The home page has its own table of contents, and slides must stay clear.
  for (const path of ["", ...Object.keys(courses).map(lesson), lab.path]) {
    await page.goto(root + path);
    assert.equal(await page.locator('script[src$="learn/dock.js"]').count(), 0, path);
  }
  for (const href of links) assert.ok((await page.request.get(href)).ok(), href);
  await page.close();
  console.log("Dock ·", pages.length, "subpages ·", links.size, "links · hidden on phones");
}

withSite(async (browser, root) => {
  await checkScripts();
  await checkMotion(browser, root);
  await checkDock(browser, root);
  for (const width of [390, 1366]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 }, hasTouch: width < 500, reducedMotion: "reduce"
    });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("response", res => {
      if (res.url().startsWith(root) && res.status() >= 400) errors.push(res.url());
    });
    const fits = async () => {
      const size = await page.evaluate(async () => {
        await document.fonts.ready;
        return document.documentElement.scrollWidth;
      });
      assert.ok(size <= width, page.url() + " overflows at " + width);
    };
    const follow = async (selector, unit) => {
      await page.locator(selector).click();
      await page.waitForFunction(expected => window.TCU?.unit === expected, unit);
    };
    await page.goto(root);
    await follow("a.explore", "opening");
    assert.equal(await page.locator("main ol a").count(), Object.keys(courses).length);
    await fits();
    await page.locator("a.talk:visible").click();
    await page.locator("section.cover.on").waitFor();
    assert.equal(await page.locator("body > main > section").count(), 31);
    assert.equal(await page.evaluate(() => document.documentElement.lang), "zh-Hant-TW");
    await page.goBack();
    await follow("a.begin", "guide");
    for (const [id, item] of Object.entries(courses)) {
      const row = '[data-course="' + id + '"]';
      await follow("header.top .brand", "home");
      if (width === 390) await page.locator('[data-view="list"]').click();
      const first = Object.keys(item.units)[0];
      const direct = page.locator(row + ' .links [data-open="' + first + '"]');
      const destination = await direct.evaluate(link => link.pathname);
      assert.equal(destination, new URL(item.units[first].path, root).pathname);
      await follow(row + ' .links a[href$="/courses/' + id + '/"]', "guide");
      assert.equal(await page.locator("#course-title").textContent(), item.title[0]);
      await page.locator(".guide" + row + " .scene img").evaluate(img => img.decode());
      if (id === "assistant") await page.locator("#guide-dot svg").waitFor();
      await fits();
      for (const section of ["prep", "map", "project", "resources"]) {
        await page.locator('.guide-index a[href="#' + section + '"]').click();
        await page.waitForURL("**/#" + section);
        await page.locator('.guide-index [aria-current="location"][href="#' + section + '"]').waitFor();
        const visible = await page.locator("#" + section).evaluate(el => {
          const rect = el.getBoundingClientRect();
          const bar = document.querySelector(".guide-index").getBoundingClientRect();
          return Math.abs(bar.top) < 2 && rect.top >= bar.bottom - 1 && rect.top < innerHeight;
        });
        assert.ok(visible, id + " " + section + " heading hidden by navigation");
        if (section === "prep") await page.locator("[data-prep]").first().check();
        if (section === "map" && await page.locator("[data-checkoff]").count()) {
          await page.locator("[data-checkoff]").first().check();
          assert.ok(await page.locator(".is-met").count());
        }
      }
      const next = Object.keys(courses)[Object.keys(courses).indexOf(id) + 1];
      assert.equal(await page.locator(".next-course").evaluate(a => a.href),
        next ? root + "courses/" + next + "/" : root + "#courses");
      await page.locator(".top-jump").click();
      await page.waitForURL("**/#campus-start");
      assert.ok(await page.locator(".opening h1").evaluate(el => el.getBoundingClientRect().top > 0));
      await page.reload();
      assert.ok(await page.locator("[data-prep]").first().isChecked());
      await follow("[data-resume]", first);
      await page.goBack();
      await follow('header.top a[href$="/backpack/"]', "backpack");
      await fits();
      await follow(row + ' a[href$="#map"]', "guide");
      assert.equal(await page.locator(".guide").getAttribute("data-course"), id);
      assert.ok(await page.locator("[data-prep]").first().isChecked());
      console.log(width, id, "guide · tasks · lesson · backpack · map");
    }
    await follow('#resources [data-open="overview"]', "overview");
    for (const unit of ["practice", "workshop", "next"]) {
      const path = courses.obsidian.units[unit].path;
      await follow('.notes-nav a[href$="/' + path + '"]', unit);
      await fits();
      assert.ok((await page.locator(".notes-nav [aria-current]").getAttribute("href")).endsWith(path));
    }
    await follow(".notes-nav a:first-child", "guide");
    await follow("header.top .brand", "home");
    await page.locator("[data-tcu-lang]").first().click();
    await page.waitForFunction(() => document.documentElement.lang === "en");
    await follow("a.explore", "opening");
    await fits();
    assert.match(await page.locator("main h1").innerText(), /Welcome/);
    await page.locator("a.talk:visible").click();
    await page.locator("section.cover.on").waitFor();
    assert.equal(await page.locator("body > main > section").count(), 31);
    assert.equal(await page.evaluate(() => document.documentElement.lang), "en");
    assert.deepEqual(errors, []);
    await page.close();
  }
}).catch(error => { console.error(error); process.exitCode = 1; });
