// Optional integration check. Serve the repository locally as described in README.md.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.TEST_ORIGIN || 'http://127.0.0.1:4173/';
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH || undefined,
  args:['--enable-unsafe-swiftshader'],
});
const errors = [];

async function visit(mobile) {
  const context = await browser.newContext({
    viewport:mobile ? {width:390,height:844} : {width:1440,height:900},
    hasTouch:mobile,
    isMobile:mobile,
    reducedMotion:'reduce',
  });
  const fileRequests = [];
  context.on('page', tab => tab.on('pageerror', e => errors.push(e.message)));
  context.on('request', req => fileRequests.push(req.url()));
  const p = await context.newPage();
  p.setDefaultTimeout(12000);
  await p.goto(base);
  await p.waitForFunction(() => document.querySelector('.chosen').naturalWidth);
  assert.ok(!fileRequests.some(url => /(\.mp3|\.mp4|\/play\/|\/trials\/(?:compare|firepower)\/)$/.test(url)), 'Unexpected media preload');
  assert.equal(await p.locator('.chosen').evaluate(el => el.currentSrc.endsWith('spark-tall.webp')), mobile);
  return p;
}

async function desktop() {
  const p = await visit(false);
  await p.click('[data-hero-step="1"]');
  await p.waitForFunction(() => document.querySelector('#slide-no').textContent === '02');
  await p.keyboard.press('ArrowLeft');
  await p.waitForFunction(() => document.querySelector('#slide-no').textContent === '01');
  await p.click('.hero [data-dialog=download]');
  assert.equal(await p.locator('#download[open] .downloads a').count(), 3);
  for (const name of ['Last-Train-1.2.0.apk','Last-Train-1.2.0-Play.zip']) {
    assert.equal(await p.locator('#download[open] a[href$="' + name + '"]').count(), 1);
  }
  await p.keyboard.press('Escape');
  await p.click('#sound');
  await p.waitForFunction(() => document.querySelector('#theme').currentTime > 0);
  await p.click('[data-dialog=film]');
  await p.waitForFunction(() => document.querySelector('#trailer').currentTime > .2);
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  await p.click('#film .close');
  await p.waitForFunction(() => document.querySelector('#trailer').paused && !document.querySelector('#theme').paused);
  await p.click('[data-dialog=listen]');
  await p.waitForFunction(() => document.querySelector('#reel').currentTime > .15);
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  await p.click('[data-cue="11"]');
  await p.waitForSelector('[data-cue="11"][aria-current="true"]');
  assert.ok(await p.locator('#reel').evaluate(a => a.currentTime >= 11 && !a.paused));
  assert.equal(await p.locator('#listen a[href="trials/compare/"]').count(),1);
  await p.click('#listen .close');
  await p.waitForFunction(() => document.querySelector('#reel').paused && !document.querySelector('#theme').paused);
  await p.click('#sound');
  await p.click('#language');
  await p.click('[data-lang=en]');
  await p.reload();
  assert.equal(await p.locator('html').getAttribute('lang'),'en');
  await p.click('#nav [href="#games"]');
  await p.click('.shot');
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator('#viewer .caption').textContent(),'Train upgrades');
  await p.keyboard.press('Escape');
  await p.click('[data-dialog=support]');
  await p.click('#support .close');
  await p.click('.links [href^=privacy]');
  await p.waitForURL('**/privacy/en/');
  await p.click('.language-link');
  await p.waitForURL('**/privacy/');
  await p.context().close();
}

async function gestures() {
  const p = await visit(true);
  const cdp = await p.context().newCDPSession(p);
  async function swipe(locator) {
    const box = await p.locator(locator).boundingBox();
    const y = box.y + box.height / 2;
    for (let i = 0; i <= 8; i++) {
      const x = box.x + box.width * (.81 - i * .08);
      await cdp.send('Input.dispatchTouchEvent', {type:i ? 'touchMove' : 'touchStart',touchPoints:[{x,y,id:1}]});
      await p.waitForTimeout(25);
    }
    await p.waitForTimeout(100);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }
  await swipe('#home');
  await p.waitForFunction(() => document.querySelector('#slide-no').textContent === '02');
  await p.context().setOffline(true);
  await p.tap('[data-slide="2"]');
  await p.waitForFunction(() => document.querySelector('#status').textContent);
  assert.equal(await p.locator('#slide-no').textContent(),'02');
  await p.context().setOffline(false);
  await p.tap('[data-slide="2"]');
  await p.waitForFunction(() => document.querySelector('#slide-no').textContent === '03');
  await p.tap('#menu');
  await p.tap('#nav [href="#games"]');
  await p.locator('.gallery').evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
  await swipe('.shot');
  await p.waitForFunction(() => document.querySelector('.gallery .caption').textContent === '一键升级');
  assert.equal(await p.locator('dialog[open]').count(),0);
  await p.waitForTimeout(650); // end the swipe gesture before the next tap
  await p.tap('.shot');
  await p.waitForSelector('#viewer[open]');
  await p.setViewportSize({width:844,height:390});
  await p.locator('#viewer img').evaluate(img => img.decode());
  await swipe('#viewer img');
  await p.waitForFunction(() => document.querySelector('#viewer .caption').textContent === '并轨迎击');
  await p.tap('#viewer .close');
  await p.setViewportSize({width:390,height:844});
  const [game] = await Promise.all([p.context().waitForEvent('page'), p.tap('.feature [data-play]')]);
  await game.waitForSelector('[data-ui=arena]', {timeout:60000});
  await p.context().setOffline(true);
  game.setDefaultTimeout(45000);
  await game.tap('.st-controls [data-ui="st-work"]');
  await game.tap('[data-ui=rapid]');
  await game.tap('[data-ui=rapid-bank2]');
  assert.match(await game.locator('.quBuy').innerText(),/526/);
  await game.tap('[data-ui=rapid-apply]');
  await game.waitForSelector('.st-drawer .st-pair b:has-text("Lv.4")');
  await game.tap('[data-ui=st-close]');
  await game.tap('[data-ui=arena]');
  await game.waitForSelector('.ar-consist [data-ar="garage:engine"]');
  assert.equal(await game.locator('.ar-consist .ar-car').count(),3);
  await p.context().close();
}

async function layout() {
  const p = await visit(false);
  const sizes = '320x568 344x882 360x640 375x667 390x844 412x915 430x932 500x780 540x540 600x1024 690x420 700x920 710x640 720x1280 768x1024 800x800 810x1080 820x1180 834x1194 900x650 970x700 980x740 991x740 1000x920 1024x768 1024x600 1080x1920 1180x820 1200x900 1280x1024 1280x720 1366x768 1440x900 1536x864 1680x1050 1920x1080 2560x1440 2560x1080 3440x1440 3840x2160 568x320 640x360 667x375 740x360 844x390 902x412 932x430'.split(' ');
  for (const lang of ['zh-CN','en']) {
    await p.click('#language');
    await p.click('[data-lang="' + lang + '"]');
    for (const pair of sizes) {
      const [width,height] = pair.split('x').map(Number);
      await p.setViewportSize({width,height});
      const problems = await p.evaluate(() => {
        const bad = [];
        const rect = s => document.querySelector(s).getBoundingClientRect();
        if (document.body.scrollWidth > innerWidth+1) bad.push('horizontal overflow');
        for (const s of ['.hero-copy .primary','.hero-copy .ghost','.hero-copy h1','#motto','.thumbs','#sound','.brand']) {
          const r = rect(s);
          if (r.left < 0 || r.top < 0 || r.right > innerWidth+1 || r.bottom > innerHeight+1) bad.push(s);
        }
        if (rect('.pager').right > rect('.thumbs').left) bad.push('pager overlap');
        if (rect('.hero-copy').bottom > rect('.hero-footer').top) bad.push('cover overlap');
        if (rect('.feature .ghost').right > innerWidth) bad.push('download overflow');
        return bad;
      });
      assert.deepEqual(problems,[],lang + ' ' + pair);
    }
  }
  await p.context().close();
  console.log('OK: ' + sizes.length*2 + ' language and viewport combinations');
}

async function firepower() {
  const page = await visit(true);
  await page.tap('.feature a[href="trials/firepower/"]');
  await page.waitForURL(new URL('trials/firepower/',base).href);
  await page.waitForSelector('#engine button[aria-pressed="true"]');
  await page.context().setOffline(true);
  assert.equal(await page.locator('#engine button').count(),8);
  assert.equal(await page.locator('#reserves button').count(),6);
  assert.equal(await page.locator('#coins').textContent(),'526');
  assert.equal(await page.locator('#current').textContent(),'334');
  const damage = page.locator('.bar.orange strong');
  assert.equal(await damage.textContent(),'12,418');
  await page.tap('#mode button:last-child');
  assert.equal(await damage.textContent(),'15,771');
  await page.tap('#engine button:nth-child(3)');
  assert.equal(await damage.textContent(),'16,801');
  await page.tap('#reserves button:first-child');
  assert.equal(await damage.textContent(),'11,863');
  await page.setViewportSize({width:320,height:568});
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth),320);
  await page.context().close();
}

async function compare() {
  const page = await visit(true);
  await page.tap('[data-dialog=listen]');
  await page.waitForSelector('#listen[open]');
  await page.tap('#listen a[href="trials/compare/"]', {timeout:45000});
  await page.waitForURL(new URL('trials/compare/',base).href, {timeout:45000});
  await page.waitForSelector('#strip button', {timeout:45000});
  assert.equal(await page.locator('#failure').isVisible(),false);
  await page.context().setOffline(true);
  await page.tap('#next');
  assert.equal(await page.locator('#model').textContent(),'磐石号');
  await page.locator('.listen').last().tap();
  await page.waitForSelector('.listen.playing');
  await page.locator('#tabs button').nth(2).tap();
  assert.equal(await page.locator('#strip button').count(),16);
  assert.equal(await page.locator('.listen.playing').count(),0);
  await page.context().close();
}

try {
  await desktop();
  console.log('OK: audio, effects reel and cue selection, trailer, downloads, keyboard, language, support and privacy');
  await gestures();
  console.log('OK: touch, retry, landscape viewer and offline game');
  await firepower();
  console.log('OK: firepower, budget and ring comparisons offline');
  await compare();
  console.log('OK: comparison link, touch controls and offline sound');
  await layout();
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
