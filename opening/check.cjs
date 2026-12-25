// Run after node opening/build.cjs. No network requests or changes to student data.
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { join } = require('node:path')
const { chromium } = require('playwright')

async function check(file, source) {
  const executablePath = process.env.CHROMIUM_PATH ||
    (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
  const browser = await chromium.launch({ executablePath })
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    page.setDefaultTimeout(10000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const url = 'http://opening.test/'
    const offline = route => route.request().url() === url
      ? route.fulfill({ path: join(__dirname, file), contentType: 'text/html' })
      : route.abort()
    await page.route('**/*', offline)
    await page.goto(url)
    assert.deepEqual(await page.evaluate(() => copy), source, 'Rebuild ' + file)
    assert.equal(await page.locator('section').count(), 31)
    if (file === 'Opening-en.html') {
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'en')
      // Notes may quote an original Chinese certificate name. The slides and controls may not.
      const left = await page.evaluate(() => [...document.querySelectorAll('section, nav button:not([data-cmd="lang"])')]
        .filter(el => /[\u3400-\u9fff]/.test(el.textContent + el.innerHTML.replace(/data-text="[^"]*"/g, '')))
        .map(el => el.id || el.dataset.id || el.tagName))
      assert.deepEqual(left, [], 'Chinese text left in the English deck')
    }
    await page.evaluate(() => Promise.all([...document.fonts].map(f => f.load())))

    for (const [width, height] of [[1280,720], [1366,768], [1920,1080], [390,844]]) {
      await page.setViewportSize({ width, height })
      await page.waitForFunction(() => Number(document.documentElement.style.getPropertyValue('--s'))
        === Math.min(innerWidth / 1600, innerHeight / 900))
      const issues = await page.evaluate(() => {
        const flags = new Set(checkFit())
        for (const [index, slide] of slides.entries()) {
          go(index)
          const box = slide.getBoundingClientRect()
          const aside = slide.querySelector('aside')?.getBoundingClientRect()
          const price = slide.querySelector('.price')?.getBoundingClientRect()
          if (box.left < -1 || box.top < -1 || box.right > innerWidth+1 || box.bottom > innerHeight+1 ||
              (price && aside && price.top < aside.bottom)) flags.add(index+1)
        }
        return [...flags]
      })
      assert.deepEqual(issues, [], 'Check slide layout at '+width+'×'+height)
      console.log(width+'×'+height+' OK')
    }
    // Start on a phone without resizing first. A resize can mask initial overflow.
    const phone = await browser.newPage({
      viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce'
    })
    phone.on('pageerror', error => errors.push(error.message))
    await phone.route('**/*', offline)
    await phone.goto(url)
    for (const [width, height] of [[390,844], [844,390]]) {
      if (width > height) await phone.setViewportSize({ width, height })
      await phone.waitForFunction(([w,h]) => {
        const box = document.querySelector('main').getBoundingClientRect()
        return box.width > 0 && box.left >= -1 && box.top >= -1 &&
          box.right <= w+1 && box.bottom <= h+1 && document.documentElement.scrollWidth <= w
      }, [width,height], {timeout: 5000})
      console.log('Touch '+width+'×'+height+' OK')
    }
    await phone.close()
    await page.keyboard.press('Home')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await page.locator('.on .details').click()
    assert.equal(await page.locator('dialog li').count(), 12)
    await page.keyboard.press('Escape')
    const both = await page.evaluate(() => {
      act('version')
      const issues = checkFit(), rows = document.querySelector('.on table').getBoundingClientRect().bottom
      const clear = rows <= document.querySelector('.on footer').getBoundingClientRect().top
      act('version')
      return { issues, clear }
    })
    assert.deepEqual(both, { issues: [], clear: true }, 'Check slide 3 with all 22 credentials')
    await page.keyboard.press('m')
    await page.locator('dialog [data-page="10"]').click()
    await page.locator('.on .hit').nth(1).click()
    assert.match(await page.locator('.on .point-readout').innerText(), /Sonnet/)
    await page.locator('.on .families button').first().click()
    assert.equal(await page.evaluate(() => location.hash), '#9')
    await page.keyboard.press('m')
    await page.locator('dialog [data-page="18"]').click()
    await page.locator('.on .legend > div').nth(2).click()
    await page.locator('.on [data-page="19"]').click()
    assert.match(await page.locator('.on .legend .picked').innerText(), /Gemini/)
    // The visible button lists sources. The script only opens with the presenter's keys.
    const script = await page.evaluate(() => info[i][1].slice(0, 40))
    await page.evaluate(() => reveal())
    await page.locator('nav [data-cmd="sources"]').click()
    assert.ok(await page.locator('dialog a').count() > 0)
    assert.ok(!(await page.locator('dialog').innerHTML()).includes(script))
    assert.equal(await page.locator('nav [data-cmd="notes"]').count(), 0)
    await page.keyboard.press('Escape')
    await page.keyboard.press('n')
    await page.locator('dialog[open] h2').waitFor()
    assert.ok((await page.locator('dialog').innerHTML()).includes(script))
    await page.keyboard.press('Escape')
    // The language button opens the same slide in the other deck.
    const desk = await browser.newContext(), touch = await browser.newContext({ isMobile: true, hasTouch: true })
    for (const site of [desk, touch]) await site.route('**/*', route => {
      const name = new URL(route.request().url()).pathname
      const deck = { '/opening/slides': 'Opening.html', '/opening/slides-en': 'Opening-en.html' }[name.replace(/\.html$/, '')]
      if (name === '/opening/') return route.fulfill({ body: 'opening', contentType: 'text/html' })
      return deck ? route.fulfill({ path: join(__dirname, deck), contentType: 'text/html' }) : route.abort()
    })
    const isEn = file === 'Opening-en.html'
    for (const ext of ['', '.html']) for (const [width, height] of [[1366,768], [320,568], [390,844], [844,390]]) {
      const site = width > 1000 ? desk : touch
      const lang = await site.newPage()
      lang.on('pageerror', error => errors.push(error.message))
      await lang.setViewportSize({ width, height })
      await lang.goto('http://opening.test/opening/slides' + (isEn ? '-en' : '') + ext + '#17')
      await lang.evaluate(() => reveal())
      const nav = await lang.locator('nav').boundingBox()
      assert.ok(nav.x >= 0 && nav.x + nav.width <= width, 'Controls overflow at ' + width)
      await lang.locator('nav [data-cmd="lang"]').click()
      await lang.waitForURL('http://opening.test/opening/slides' + (isEn ? '' : '-en') + ext + '#17')
      assert.equal(await lang.evaluate(() => document.documentElement.lang), isEn ? 'zh-Hant-TW' : 'en')
      await lang.evaluate(() => reveal())
      await lang.locator('nav [data-cmd="lang"]').click()
      await lang.waitForURL('http://opening.test/opening/slides' + (isEn ? '-en' : '') + ext + '#17')
      await lang.evaluate(() => reveal())
      await lang.locator('nav [data-cmd="exit"]').click()
      await lang.waitForURL('http://opening.test/opening/')
      await lang.close()
    }
    // The QR code page must show the text that the copy button on slide 23 gives.
    const ask = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
    ask.on('pageerror', error => errors.push(error.message))
    await ask.goto('file://' + join(__dirname, file === 'Opening.html' ? 'question.html' : 'question-en.html'))
    assert.equal(await ask.locator('#question').textContent(), source['23'].練習題)
    assert.ok(source['23'].追問強調.includes(await ask.locator('#followup').textContent()))
    assert.ok(await ask.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await ask.locator('button').first().tap()
    await ask.locator('button', { hasText: /已複製|Copied/ }).first().waitFor()
    assert.deepEqual(errors, [])
    console.log(file + ': 31 slides, AI credentials, navigation, charts and notes OK')
  } finally {
    await browser.close()
  }
}
async function checkAll() {
  await check('Opening.html', require('./copy.json'))
  await check('Opening-en.html', require('./copy-en.json'))
}
checkAll().catch(error => { console.error(error); process.exitCode = 1 })
