// Serve the website locally. Exercise the actual controls on an isolated,
// touch-capable page and also check the figures at both transition points.
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const base = process.env.TEST_ORIGIN || 'http://127.0.0.1:4173/'
const output = process.env.PLAY_OUTPUT
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
try {
  if (output) await mkdir(output, { recursive: true })
  const p = await browser.newPage({ hasTouch: true, reducedMotion: 'reduce', locale: 'zh-CN' })
  const errors = []
  p.on('pageerror', (error) => errors.push(error.message))
  p.on('requestfailed', (request) => errors.push(request.url()))
  await p.goto(new URL('trials/harbor/', base).href, { waitUntil: 'load' })
  await p.waitForSelector('#table h3')
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [360, 800],
    [390, 844],
    [412, 915],
    [844, 390],
    [768, 1024],
    [800, 1000],
    [1366, 768],
    [1920, 1080],
  ]) {
    await p.setViewportSize({ width, height })
    const overflow = await p.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, (img) => img.decode()))
      const items = [
        document.body,
        ...document.querySelectorAll('button,.run,.ticket,nav,.heading,h1,h2,.risk'),
      ]
      return items
        .filter(
          (e) => e.scrollWidth > e.clientWidth + 2 || e.getBoundingClientRect().right > innerWidth + 1,
        )
        .map((e) => [e.className || e.tagName, e.clientWidth, e.scrollWidth])
    })
    assert.deepEqual(overflow, [], String(width))
    if (output && [320, 390, 800, 1366].includes(width))
      await p.screenshot({ path: output + '/harbor-' + width + '.png', fullPage: true })
  }
  await p.setViewportSize({ width: 390, height: 844 })
  const value = (id) => p.locator('#' + id).textContent()
  const tally = async () =>
    (await value('people')) +
    ' / ' +
    (await value('coins')) +
    ' / ' +
    (await value('stars')) +
    ' / ' +
    (await value('alloy'))
  assert.equal(await tally(), '20 / 304 / 30 / 2')
  await p.tap('#presets button[value="150"]')
  assert.equal(await value('people'), '40')
  await p.tap('#presets button[value="227"]')
  assert.equal(await tally(), '60 / 494 / 30 / 3')
  await p.tap('#bonus')
  assert.equal(await tally(), '60 / 494 / 0 / 1')
  await p.tap('[name=policy][value=early]')
  assert.equal(await value('people'), '20')
  await p.tap('[name=policy][value=all]')
  await p.selectOption('#sea', '4')
  assert.equal(await value('people'), '60')
  assert.match(await value('explain'), /20 人/)
  await p.tap('[name=policy][value=watch]')
  await p.fill('#power', '')
  assert.equal(await value('people'), '—')
  await p.fill('#power', '5900')
  assert.equal(await value('people'), '60')
  await p.focus('#hp')
  await p.keyboard.press('Home')
  assert.equal(await value('people'), '20')
  await p.keyboard.press('End')
  assert.equal(await value('people'), '60')
  const cases = await p.evaluate(() => {
    const change = (id, v) => {
      const input = document.getElementById(id)
      input.value = v
      input.dispatchEvent(new Event('input', { bubbles: true }))
    }
    const levels = [180, 400, 1050, 2650, 5900],
      bad = []
    let inspected = 0
    for (const [id, d] of levels.entries()) {
      change('sea', id)
      for (const power of [0, d * 0.7 - 1, d * 0.7, d - 1, d, d * 2]) {
        change('power', power)
        for (const hp of [1, 44, 45, 60, 61, 100]) {
          change('hp', hp)
          const seats = Number(document.getElementById('people').textContent)
          const target = hp < 45 || power * 10 < d * 7 ? 20 : hp > 60 && power >= d ? 60 : 40
          inspected++
          if (seats !== target || document.querySelectorAll('.group.on span').length !== target)
            bad.push([id, power, hp, seats, target])
        }
      }
    }
    return { inspected, bad }
  })
  assert.equal(cases.inspected, 180)
  assert.deepEqual(cases.bad, [])
  await p.selectOption('#steps', '30')
  assert.match(await value('rescues'), /12 \/ 16/)
  await p.selectOption('#steps', '60')
  assert.match(await value('rescues'), /10 \/ 16/)
  await p.tap('#prev')
  assert.equal(await p.inputValue('#sample'), '15')
  await p.tap('#next')
  assert.equal(await p.inputValue('#sample'), '0')
  await p.selectOption('#sample', '7')
  await p.focus('#trip')
  await p.keyboard.press('Home')
  assert.equal(await value('number'), '1')
  assert.equal(await p.locator('#table h3').filter({ hasText: '最远 1 站' }).count(), 3)
  await p.keyboard.press('End')
  assert.equal(await value('number'), '24')
  assert.equal(await p.locator('#table h3').first().textContent(), '最远 7 站')
  assert.match(await value('endstat'), /70,520/)
  const victoryRows = [
    [16, 16, 16, 16, 16, 16],
    [16, 16, 16, 16, 16, 16],
    [16, 0, 16, 16, 16, 16],
    [0, 0, 8, 0, 16, 16],
    [0, 0, 0, 0, 15, 15],
    [0, 0, 0, 0, 6, 0],
    ...Array.from({ length: 3 }, () => Array(6).fill(0)),
    [16, 16, 16, 16, 16, 16],
    [0, 0, 0, 0, 16, 15],
    [0, 0, 0, 0, 6, 0],
    Array(6).fill(0),
    Array(6).fill(0),
  ]
  assert.equal(await p.inputValue('#jumpStage'), '5')
  assert.equal(await p.locator('#jumpStage option').count(), 14)
  await p.tap('#jumpNext')
  assert.equal(await p.inputValue('#jumpStage'), '8')
  await p.tap('#jumpPrev')
  assert.equal(await p.inputValue('#jumpStage'), '5')
  await p.selectOption('#jumpStage', '1')
  await p.tap('#jumpPrev')
  assert.equal(await p.inputValue('#jumpStage'), 't5')
  await p.tap('#jumpNext')
  assert.equal(await p.inputValue('#jumpStage'), '1')
  for (const [index, wanted] of victoryRows.entries()) {
    await p.selectOption('#jumpStage', { index })
    assert.deepEqual(
      await p.locator('.jumpTally output').allTextContents(),
      wanted.map((v) => v + ' / 16'),
    )
    assert.deepEqual(
      await p.locator('.lamps').evaluateAll((rows) => rows.map((r) => r.querySelectorAll('.lit').length)),
      wanted,
    )
    assert.equal(await p.locator('.lamps i').count(), 96)
  }
  await p.selectOption('#jumpStage', '5')
  assert.match(await value('jumpTip'), /初始铆币/)
  for (const width of [320, 390, 560, 640, 800, 902, 1366]) {
    await p.setViewportSize({ width, height: 844 })
    const bad = await p.locator('#jump').evaluate((parent) =>
      Array.from(parent.querySelectorAll('select,button,b,.jumpTally,.lamps,.jumpRow,output'))
        .filter((n) => n.scrollWidth > n.clientWidth + 2 || n.getBoundingClientRect().right > innerWidth)
        .map((n) => n.className || n.tagName),
    )
    assert.deepEqual(bad, [], String(width))
    if (output && [320, 640, 1366].includes(width))
      await p.locator('#jump').screenshot({ path: output + '/dispatch-' + width + '.png' })
  }
  console.log(
    'PASS 14 independent starts, 84 recorded arrival counts across both versions, seven widths and switch controls',
  )
  const chart = p.locator('#salvoChart')
  const buttons = chart.locator('button')
  const bars = () => buttons.locator('b').allTextContents()
  assert.deepEqual(await bars(), ['0', '0', '6', '16', '10'])
  assert.match(await value('salvoNote'), /5.2 至 5.63/)
  // Recorded fixed and variable cadence outcomes. Automatic support is
  // unchanged when the player's input pace is switched.
  for (const [station, train, auto, fixed, varied] of [
    ['5', '0', 0, [0, 0, 16, 16], [0, 6, 16, 10]],
    ['5', '1', 16, [0, 0, 16, 16], [12, 16, 16, 16]],
    ['8', '0', 0, [0, 0, 0, 0], [0, 2, 5, 5]],
    ['8', '1', 0, [16, 16, 16, 16], [16, 16, 16, 16]],
    ['10', '0', 0, [0, 0, 0, 0], [0, 0, 0, 0]],
    ['10', '1', 0, [0, 0, 0, 0], [0, 0, 0, 0]],
  ]) {
    await p.selectOption('#salvoStage', station)
    await p.selectOption('#salvoTrain', train)
    for (const line of [fixed, varied]) {
      await p.tap('#salvoClock')
      const counts = [auto, ...line]
      assert.deepEqual(await bars(), counts.map(String))
      for (const [index, expected] of counts.entries()) {
        const button = buttons.nth(index)
        await button.tap()
        assert.equal(await chart.locator('[aria-pressed=true]').count(), 1)
        assert.equal(await button.getAttribute('aria-pressed'), 'true')
        assert((await value('salvoCount')).endsWith(expected + ' / 16 趟到站'))
        assert.equal(await button.locator('i').evaluate((n) => parseFloat(n.style.height)), expected * 6.25)
      }
    }
  }
  await p.selectOption('#salvoStage', '5')
  await p.selectOption('#salvoTrain', '0')
  await buttons.nth(3).press('Enter')
  assert.match(await value('salvoNote'), /5.2 至 5.63/)
  for (const width of [320, 360, 390, 568, 768, 900, 1366]) {
    await p.setViewportSize({ width, height: 844 })
    const fit = await p.locator('#salvo').evaluate((root) =>
      [root, ...root.querySelectorAll('button,select,strong,p')].every(
        (e) => e.scrollWidth <= e.clientWidth + 2 && e.getBoundingClientRect().right <= innerWidth,
      ),
    )
    assert(fit, 'main cannon controls at ' + width)
    if (output && [320, 390, 1366].includes(width))
      await p.locator('#salvo').screenshot({ path: output + '/salvo-' + width + '.png' })
  }
  console.log('PASS 864 departures, 54 main cannon cases, 2 cadences, 7 widths, touch and keyboard')
  assert.equal(await p.evaluate(() => localStorage.length + sessionStorage.length), 0)
  assert.deepEqual(errors, [])
  console.log(
    'PASS harbor planner, 10 layouts, 180 decision boundaries, prizes, 16 routes, touch and keyboard',
  )
} finally {
  await browser.close()
}
