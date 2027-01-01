// Local Playwright integration. Only test the static site, with one simulated
// transport interruption. Keep all player storage in fresh browser contexts.
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright'

const base = process.env.TEST_ORIGIN || 'http://127.0.0.1:4173/'
const output = process.env.PLAY_OUTPUT
if (output) mkdirSync(output, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ['--enable-unsafe-swiftshader'],
})
const errors = []
async function open(crew) {
  const opts = { width: crew ? 1200 : 390, height: crew ? 760 : 844 }
  const p = await browser.newPage({
    viewport: opts, hasTouch: !crew, isMobile: !crew, reducedMotion: 'reduce', acceptDownloads: true,
  })
  p.setDefaultTimeout(90000)
  const title = crew ? 'album' : 'game'
  const shot = async (name) => {
    if (output) await p.screenshot({ path: join(output, 'loading-' + title + '-' + name + '.jpg'), quality: 91 })
  }
  p.on('pageerror', (err) => errors.push(err.message))
  p.on('request', (r) => {
    if (/^https?:/.test(r.url())) assert.equal(new URL(r.url()).origin, new URL(base).origin)
  })
  const hits = new Map()
  let first
  let proceed
  const hold = new Promise((resolve) => { proceed = resolve })
  await p.route('**/play/resources/*.bin', async (r) => {
    const path = r.request().url()
    hits.set(path, 1 + (hits.get(path) || 0))
    const interrupt = !first
    if (interrupt) first = path
    await hold
    return interrupt ? r.abort('internetdisconnected') : r.continue()
  })
  const start = p.waitForRequest('**/play/resources/*.bin')
  await p.goto(new URL(crew ? 'play/crew/#compare-13' : 'play/', base).href, { waitUntil: 'domcontentloaded' })
  await start
  try {
    assert.equal(await p.locator('progress').first().getAttribute('value'), '0')
    await p.locator('#railBoarding').evaluate(async () => {
      const bg = new Image()
      bg.src = getComputedStyle(document.getElementById('railBoarding')).backgroundImage.slice(5, -2)
      await bg.decode()
    })
    await shot('initial')
  } finally {
    proceed()
  }
  const retry = p.locator('#railRetry')
  await retry.waitFor({ state: 'visible' })
  assert.match(await p.locator('#railStatus').innerText(), /重试/)
  assert.equal(await p.evaluate(() => localStorage.length), 0)
  const partial = await p.locator('#railBoarding progress').evaluate((el) => el.value)
  assert(partial > 0 && partial < 100)
  assert.equal(hits.size, crew ? 10 : 24)
  for (const [width, height] of [[320, 568], [568, 320], [320, 320], [844, 390], [opts.width, opts.height]]) {
    await p.setViewportSize({ width, height })
    assert(await p.locator('#railBoarding').evaluate((el) => {
      const button = el.querySelector('button').getBoundingClientRect()
      return el.scrollWidth <= innerWidth && button.top >= 0 && button.bottom <= innerHeight
    }), 'Retry inaccessible at ' + width + 'x' + height)
    if ([320, 844, opts.width].includes(width)) await shot('retry-' + width + '-' + height)
  }
  console.log('OK: interrupted', title, partial + '% verified, empty storage, retry accessible on five screens')
  if (process.env.ONLY_LOADING === '1') return p.context().close()
  if (crew) await retry.press('Enter')
  else await retry.tap()
  await p.locator('#railBoarding').waitFor({ state: 'detached' })
  for (const [path, n] of hits) assert.equal(n, path === first ? 2 : 1, 'Redownloaded a verified pack')
  assert.equal(await p.locator('script#railDelivery').count(), 0)
  const unexpected = []
  await p.context().setOffline(true)
  p.on('request', (r) => {
    if (/^https?:/.test(r.url())) unexpected.push(r.url())
  })
  if (crew) {
    await p.locator('dialog .cmExhibit.paired canvas').waitFor()
    assert.equal(await p.locator('.cmExhibitName b').innerText(), '汐月')
    await p.keyboard.press('d')
    await shot('paired')
    await p.keyboard.press('Escape')
    await p.keyboard.press('Escape')
    await p.evaluate(() => { location.hash = '#figure-80' })
    await p.locator('dialog .cmExhibit canvas').waitFor()
    assert.equal(await p.locator('.cmExhibitName b').innerText(), '朝歌')
    await shot('last')
  } else {
    await p.locator('[data-ui=arena]').waitFor()
    await p.tap('[data-guide-act="menu"]')
    await p.tap('[data-ui="lesson-route"]')
    await p.tap('[data-guide-act="skip"]')
    // The harbor artwork and deployable 3D locomotives use the same checked packs.
    await p.tap('[data-ui=st-bell]')
    await p.tap('[data-ui=st-bellForm]')
    await p.tap('[data-ui=st-bellHead5]')
    assert.equal(await p.locator('.brProfile h2').innerText(), '空中母舰')
    await shot('carrier')
    await p.tap('[data-ui=st-bellCenter]')
    await p.tap('[data-ui=st-close]')
    await p.locator('[data-ui="st-camera"]:visible').first().tap()
    await p.tap('[data-ui=st-optics]')
    await p.tap('[data-ui=st-shot5]')
    await p.tap('[data-ui=st-optics]')
    await p.tap('[data-ui=st-lightcinema]')
    await p.locator('.st-guest select').selectOption({ index: 12 })
    await p.waitForFunction(() => localStorage.getItem('goyyui.rail.graphics') === 'cinema')
    await shot('portrait')
    const [image] = await Promise.all([p.waitForEvent('download'), p.tap('[data-ui=st-expose]')])
    assert.match(image.suggestedFilename(), /人像-汐月-.*\.webp$/)
    assert.equal(await image.failure(), null)
  }
  assert.deepEqual(unexpected, [])
  await p.context().close()
  console.log('OK: retry fetched only the missing pack, offline', crew ? 'two roster profiles' : 'mobile photograph')
}
try {
  await open(true)
  await open(false)
  assert.deepEqual(errors, [])
  console.log(process.env.ONLY_LOADING === '1' ? 'OK: interrupted loading layouts' : 'OK: game and guide launch')
} finally {
  await browser.close()
}
