// Run after node opening/build.cjs. No network requests or changes to student data.
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { join } = require('node:path')
const { chromium } = require('playwright')

async function check() {
  const executablePath = process.env.CHROMIUM_PATH ||
    (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
  const browser = await chromium.launch({ executablePath })
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    page.setDefaultTimeout(10000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const url = 'http://opening.test/'
    await page.route('**/*', route => route.request().url() === url
      ? route.fulfill({ path: join(__dirname, 'Opening.html'), contentType: 'text/html' })
      : route.abort())
    await page.goto(url)
    assert.deepEqual(await page.evaluate(() => copy), require('./copy.json'), 'Rebuild Opening.html')
    assert.equal(await page.locator('section').count(), 31)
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
    await page.keyboard.press('Home')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await page.locator('.on .details').click()
    assert.equal(await page.locator('dialog li').count(), 12)
    await page.keyboard.press('Escape')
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
    await page.keyboard.press('n')
    await page.locator('dialog[open] h2').waitFor()
    assert.deepEqual(errors, [])
    console.log('31 slides, AI credentials, navigation, charts and notes OK')
  } finally {
    await browser.close()
  }
}
check().catch(error => { console.error(error); process.exitCode = 1 })
