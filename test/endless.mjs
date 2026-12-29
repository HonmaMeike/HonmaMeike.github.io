// From a local copy use TEST_ORIGIN=http://127.0.0.1:4173/ node test/endless.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium, firefox, webkit } from 'playwright';

const engine = process.argv[2] || 'chromium';
const browser = await { chromium, firefox, webkit }[engine].launch({
  executablePath: engine === 'chromium' ? process.env.CHROME_PATH : undefined,
});
const base = new URL(process.env.TEST_ORIGIN || 'http://127.0.0.1:4173/');
const report = new URL('trials/endless/', base);
if (process.env.EDITION) report.searchParams.set('v', process.env.EDITION);
const shots = process.env.REPORT_SHOTS;
const errors = [];
const n = (x) => x.toLocaleString('en-US');
async function measure(page) {
  const failures = await page.evaluate(() => {
    const failures = [];
    if (document.documentElement.scrollWidth > innerWidth + 1) failures.push('page');
    for (const e of document.querySelectorAll('button, h1, h2, h3, dt, dd, .mini, a, p, strong')) {
      if (e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1)
        failures.push(e.tagName + ' overflow ' + e.textContent.slice(0, 45));
    }
    return failures;
  });
  assert.deepEqual(failures, [], JSON.stringify(page.viewportSize()) + ': ' + failures.join(', '));
}
async function visit(language) {
  const en = language === 'en';
  const url = new URL(report);
  if (en) url.searchParams.set('lang', 'en');
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  try {
    // Once art and built-in results are visible no other resources are needed.
    let loaded = false;
    await ctx.route('**/*', (route) => {
      const request = new URL(route.request().url());
      if (loaded || request.origin !== url.origin) {
        errors.push(request.pathname);
        return route.abort();
      }
      return route.continue();
    });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.name));
    const get = (id) => page.locator('#' + id);
    const response = await page.goto(url.href, { waitUntil: 'load' });
    assert(response.ok());
    await page.waitForFunction(() => document.querySelector('#plot path'));
    await page.locator('img').evaluate((img) => img.decode());
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    assert.equal(await page.evaluate(() => document.images[0].naturalWidth), 1672);
    if (process.env.EXPECTED_DATA) {
      const actual = await page.evaluate(() => JSON.parse(document.querySelector('script#data').textContent));
      assert.deepEqual(actual, JSON.parse(readFileSync(process.env.EXPECTED_DATA, 'utf8')));
    }
    loaded = true;
    if (engine !== 'webkit') await ctx.setOffline(true);
    assert.equal(await get('wave').inputValue(), '17');
    assert.match(await get('result').innerText(), /12,731/);
    await get('next').tap();
    assert.match(await get('read').innerText(), en ? /no horn call/ : /没有鸣笛/);
    await get('prev').click();
    await get('wave').focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await get('wave').inputValue(), '18');
    await get('language').click();
    assert.equal(await page.locator('html').getAttribute('lang'), en ? 'zh-CN' : 'en');
    assert.equal(await get('wave').inputValue(), '18');
    await get('language').click();
    await get('wave').focus();
    await page.keyboard.press('End');
    assert.equal(await get('wave').inputValue(), '103');
    assert(await get('next').isDisabled());
    await page.keyboard.press('Home');
    assert.equal(await get('wave').inputValue(), '1');
    assert(await get('prev').isDisabled());
    await page.locator('[data-wave="17"]').tap();
    assert.match(await get('district').innerText(),en ? /horde/ : /巨型怪潮/);
    await page.locator('[data-wave="30"]').tap();
    assert.match(await get('district').innerText(),en ? /King of Endless Night/ : /永夜君王/);
    await page.locator('[data-wave="17"]').tap();
    const sizes = [
      [320, 568],
      [360, 812],
      [390, 844],
      [568, 320],
      [750, 800],
      [751, 800],
      [844, 390],
      [1024, 600],
      [1440, 960],
    ];
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      await measure(page);
      assert(await get('vista').evaluate(el => el.offsetWidth >= 85 && el.offsetHeight >= 74 && getComputedStyle(el).backgroundImage.includes('fate-routes.webp')));
      if (shots && [320, 390, 751, 1440].includes(width))
        await page.screenshot({
          path: shots + '/' + language + '-' + width + '.jpg',
          fullPage: true,
          quality: 90,
        });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await get('plot').tap({ position: { x: 50, y: 30 } });
    assert(Number(await get('wave').inputValue()) < 10);
    let checked = 0;
    for (const [id, runs] of [
      [
        'starter',
        [
          [34773, 4128, 40],
          [4960, 516, 10],
        ],
      ],
      [
        'veteran',
        [
          [125806, 17384, 103],
          [139886, 17488, 93],
          [128416, 17792, 103],
        ],
      ],
    ]) {
      await page.locator('[data-fleet="' + id + '"]').tap();
      assert.equal(await page.locator('[data-test]').count(), runs.length);
      for (const [i, [kills, coins, last]] of runs.entries()) {
        await page.locator('[data-test="' + i + '"]').tap();
        await page.locator('[data-wave="' + last + '"]').click();
        await measure(page);
        assert.match(await get('outcome').innerText(), en ? /Defeat/ : /战败/);
        assert((await get('cargo').innerText()).includes(n(coins)));
        assert((await get('result').innerText()).includes(n(kills)));
        const records = await page.evaluate(() => {
          const select = document.getElementById('wave'),
            rows = [];
          for (let j = 1; j <= Number(select.max); j++) {
            select.value = j;
            select.dispatchEvent(new Event('input'));
            rows.push({
              values: [...document.querySelectorAll('#result dd')].map((el) => el.textContent),
              text: document.querySelector('.graph').innerText,
              outcome: document.getElementById('outcome').textContent,
            });
          }
          return rows;
        });
        assert.equal(records.length, last);
        let total = 0;
        for (const [j, record] of records.entries()) {
          assert.doesNotMatch(record.text, /undefined|NaN|\bnull\b/);
          if (en) assert.doesNotMatch(record.text, /[\u4e00-\u9fff]/);
          total += Number(record.values[0].replaceAll(',', ''));
          assert.equal(record.values[1], n(total));
          assert.equal(record.outcome.includes(en ? 'Boss wave' : '首领波'), (j + 1) % 5 === 0);
        }
        assert.equal(total, kills);
        checked += records.length;
      }
    }
    assert.equal(checked, 349);
    await page.locator('summary').tap();
    assert(await page.locator('details').evaluate((d) => d.open));
    console.log('PASS', engine, language, 'offline report, 9 layouts, 5 runs, 349 waves');
  } finally {
    await ctx.close();
  }
}
try {
  await visit('zh-CN');
  await visit('en');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
