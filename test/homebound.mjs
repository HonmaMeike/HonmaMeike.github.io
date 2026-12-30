// Start the static server at the repository root first. No credentials required.
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = new URL(process.env.TEST_ORIGIN || 'http://127.0.0.1:4173/')
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
try {
  for (const touch of [false, true]) {
    const context = await browser.newContext({
      viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      isMobile: touch,
      hasTouch: touch,
    })
    try {
      const page = await context.newPage()
      const errors = [], fetched = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('request', request => {
        const uri = new URL(request.url())
        if (uri.pathname.endsWith('.mp4')) fetched.push(uri.pathname)
      })
      const press = selector => touch ? page.tap(selector) : page.click(selector)
      const video = page.locator('#movie')
      const expectPosition = (time, playing) =>
        page.waitForFunction(({ time, playing }) => {
          const v = document.querySelector('video')
          return v.readyState >= 2 && !v.seeking && v.paused !== playing &&
            v.videoWidth === 1280 && v.videoHeight === 720 &&
            Math.abs(v.duration - 1280 / 24) < .01 &&
            (playing ? v.currentTime > time : Math.abs(v.currentTime - time) < .12)
        }, { time, playing })
      await page.goto(new URL('homebound/', base).href)
      assert.deepEqual(fetched, [], 'Video bytes should only be requested on play')
      if (touch) await press('#project')
      else await page.locator('#project').press('Enter')
      await expectPosition(.1, true)
      await press('[data-frame="640"]')
      await expectPosition(26.7, true)
      const paused = await video.evaluate(v => {
        v.pause()
        return v.currentTime
      })
      await expectPosition(paused, false)
      for (const lang of ['zh-CN', 'en']) {
        await page.selectOption('#subtitle', lang)
        await page.waitForFunction(language => {
          const tracks = [...document.querySelector('video').textTracks]
          const selected = tracks.filter(t => t.mode === 'showing')
          return selected.length === 1 && selected[0].language === language && selected[0].cues?.length === 21
        }, lang)
      }
      await expectPosition(paused, false)
      await press('#language')
      assert.equal(await page.locator('h1').innerText(), 'Homebound')
      await press('[data-frame="930"]')
      await expectPosition(39, true)
      assert.ok(fetched.length > 0 && fetched.every(path => path.endsWith('/homebound/wide.mp4')))
      assert.equal(await page.getAttribute('[data-frame="930"]', 'aria-current'), 'true')
      const master = await page.getAttribute('#master', 'href')
      assert.ok(master.endsWith('-Homebound.mp4'))
      assert.ok((await page.getAttribute('#keyart', 'href')).endsWith('cover.png'))
      const shared = new URL(page.url())
      assert.equal(shared.searchParams.get('lang'), 'en')
      assert.equal(shared.searchParams.has('cut'), false)
      await video.evaluate(v => { v.currentTime = v.duration - .43 })
      await page.locator('#project').waitFor({ state: 'visible' })
      await press('#project')
      await expectPosition(.1, true)
      assert.ok(await video.evaluate(v => v.currentTime < 6))
      await page.reload()
      assert.equal(await page.locator('html').getAttribute('lang'), 'en')
      assert.equal(await page.locator('video').evaluate(v => v.paused), true)
      await page.route('**/*.mp4', route => route.fulfill({ status: 503, body: 'Unavailable' }))
      await press('#project')
      await page.locator('#problem').waitFor({ state: 'visible' })
      await page.unroute('**/*.mp4')
      await press('#project')
      await expectPosition(.1, true)
      assert.equal(await page.locator('#problem').isHidden(), true)
      assert.deepEqual(errors, [])
      console.log('PASS Homebound', touch ? 'mobile' : 'desktop', 'opening, chapters, subtitles, restart and recovery')
    } finally {
      await context.close()
    }
  }
} finally {
  await browser.close()
}
