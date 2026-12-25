// 中英並排播放：翻頁、點選、輸入兩邊要一致，離開和全螢幕要作用在整個視窗。
const { withSite } = require('./browser.cjs');
const DECKS = { opening: 31, slides: 38, tools: 55, dot: 28 };
const CONTROLS = 'button,a,input,select,textarea,summary,label,[data-act],[data-select]';
const SKIP = /lang|full|exit|leave|speaker|presenter|notes|copy|download|pack|save|import|wipe|clear|reset|delete|credentials|version|map3d/i;

async function check(browser, base, key, total) {
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce', acceptDownloads: true });
  const page = await context.newPage(), problems = [];
  page.on('pageerror', e => problems.push('程式錯誤 ' + e.message));
  await page.goto(base + 'dual/index.html?deck=' + key);
  await page.waitForFunction(() => document.querySelectorAll('iframe').length === 2);
  const frames = async () => Promise.all((await page.$$('iframe')).map(f => f.contentFrame()));
  await page.waitForTimeout(2500);
  const [zh, en] = await frames();
  // 每一邊的狀態：控制項數量、選了哪些、勾了哪些、填了什麼、對話框有沒有開
  const state = f => f.evaluate(sel => JSON.stringify([
    [...document.querySelectorAll(sel)].filter(e => e.getClientRects().length).map(e => [e.tagName, e.getAttribute('aria-pressed') || e.getAttribute('aria-selected') || '', !!e.checked, !!e.disabled]),
    !!document.querySelector('dialog[open]'),
  ]), CONTROLS);
  const at = () => page.evaluate(k => {
    const [a, b] = [...document.querySelectorAll('iframe')].map(f => f.contentWindow);
    const get = { opening: w => +w.location.hash.slice(1), tools: w => +w.location.hash.slice(1), slides: w => w.TcuClass.page, dot: w => w.eval('d.at') + 1 }[k];
    return [get(a), get(b), +location.hash.slice(1)];
  }, key);
  let clicks = 0;
  for (let n = 1; n <= total; n++) {
    if (n > 1) { await page.keyboard.press(n % 2 ? 'ArrowRight' : 'PageDown'); await page.waitForTimeout(130); }
    const p = await at();
    if (p.some(x => x !== n)) { problems.push(`翻到第 ${n} 頁，實際是 ${p}`); await page.evaluate(x => { location.hash = x; }, n); await page.waitForTimeout(200); }
    if (await state(zh) !== await state(en)) problems.push(`第 ${n} 頁一開始就不同`);
    // 輪流在中文、英文那一邊點課堂內容的按鈕
    const side = n % 2 ? zh : en;
    const list = await side.evaluate(sel => {
      const stage = document.querySelector('section.on,article.active,#book,#view') || document.body;
      return [...stage.querySelectorAll(sel)].map((e, i) => [i, e]).filter(([, e]) => e.getClientRects().length && e.matches('button') && !e.disabled).map(([i, e]) => [i, [e.id, e.dataset.act, e.dataset.cmd, e.dataset.do, e.dataset.px, 'map3d' in e.dataset ? 'map3d' : ''].join(' ')]);
    }, CONTROLS);
    for (const [i, id] of list.filter(x => !SKIP.test(x[1])).slice(0, 5)) {
      const h = await side.evaluateHandle(([sel, i]) => (document.querySelector('section.on,article.active,#book,#view') || document.body).querySelectorAll(sel)[i], [CONTROLS, i]);
      const el = h.asElement(); if (!el || !await el.isVisible() || !await el.isEnabled()) continue;
      try { await el.click({ timeout: 1500 }); } catch { continue; }
      clicks++; await page.waitForTimeout(110);
      const q = await at();
      if (q[0] !== q[1]) problems.push(`第 ${n} 頁按 ${id} 後頁碼 ${q}`);
      else if (await state(zh) !== await state(en)) problems.push(`第 ${n} 頁按「${id.trim()}」後兩邊不同`);
      if (await side.evaluate(() => !!document.querySelector('dialog[open]'))) { await page.keyboard.press('Escape'); await page.waitForTimeout(80); }
      if (q[0] !== n) { await page.evaluate(x => { location.hash = x; }, n); await page.waitForTimeout(200); break; }
    }
  }
  for (const [w, h] of [[1920, 1080], [1366, 768], [1280, 720], [1024, 768], [1920, 1200]]) for (const v of ['both', 'zh', 'en']) {
    await page.setViewportSize({ width: w, height: h }); await page.mouse.move(w / 2, h - 60);
    await page.evaluate(v => document.querySelector(`[data-view=${v}]`).click(), v);
    const bad = await page.evaluate(() => { const [a, b] = [...document.querySelectorAll('iframe')].map(f => f.getBoundingClientRect());
      return [a, b].some(r => r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) || a.right > b.left + 1 && a.bottom > b.top + 1; });
    if (bad) problems.push(`${w}×${h} ${v} 超出畫面或重疊`);
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.evaluate(() => { location.hash = 5; }); await page.waitForTimeout(200);
  // 講者視窗翻頁
  const popup = context.waitForEvent('page', { timeout: 4000 }).catch(() => null);
  await page.mouse.move(900, 1000); await page.click('[data-do=notes]');
  const pop = await popup;
  if (!pop) problems.push('講者視窗沒有開');
  else { await pop.waitForTimeout(300); await pop.bringToFront(); await pop.keyboard.press('ArrowRight'); await page.waitForTimeout(400); const q = await at(); if (q.some(x => x !== 6)) problems.push('講者視窗翻頁後 ' + q); await pop.close().catch(() => {}); }
  await page.bringToFront(); await page.mouse.move(900, 900); await page.click('[data-do=full]'); await page.waitForTimeout(300);
  if (!await page.evaluate(() => document.fullscreenElement === document.documentElement)) problems.push('全螢幕沒有作用');
  await zh.locator('body').press('f'); await page.waitForTimeout(300);
  if (await page.evaluate(() => !!document.fullscreenElement)) problems.push('按 F 沒有離開全螢幕');
  await page.mouse.move(900, 950); await page.click('[data-do=exit]'); await page.waitForTimeout(600);
  if (page.url().includes('/dual/') || (await page.goto(page.url())).status() !== 200) problems.push('離開後的網址 ' + page.url());
  await context.close();
  return { key, clicks, problems };
}
withSite(async (browser, base) => {
  const only = process.argv[2];
  const out = await Promise.all(Object.entries(DECKS).filter(([k]) => !only || k === only).map(([k, n]) => check(browser, base, k, n)));
  let bad = 0;
  for (const r of out) { bad += r.problems.length; console.log(`${r.key}：${DECKS[r.key]} 頁，點了 ${r.clicks} 次，${r.problems.length} 個問題`); r.problems.slice(0, 40).forEach(p => console.log('  ' + p)); }
  if (bad) process.exitCode = 1;
});
