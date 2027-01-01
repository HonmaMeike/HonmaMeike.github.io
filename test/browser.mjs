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
  await context.route('**/releases.json', route => route.abort());
  const fileRequests = [];
  context.on('page', tab => tab.on('pageerror', e => errors.push(e.message)));
  context.on('request', req => fileRequests.push(req.url()));
  const p = await context.newPage();
  p.setDefaultTimeout(12000);
  await p.goto(base);
  await p.waitForFunction(() => document.querySelector('.chosen').naturalWidth);
  assert.ok(!fileRequests.some(url => /(\.mp3|\.mp4|\/play\/|\/trials\/(?:compare|firepower|giants)\/)$/.test(url)), 'Unexpected media preload');
  assert.equal(new URL(await p.locator('.chosen').evaluate(el => el.currentSrc)).pathname,
    mobile ? '/media/preview/portrait.webp' : '/media/scene/spark.webp');
  assert.equal(await p.locator('#shot-picker option').count(),84);
  return p;
}

async function desktop() {
  const p = await visit(false);
  await p.click('[data-hero-step="1"]');
  await p.waitForFunction(() => document.querySelector('#slide-no').textContent === '02');
  await p.keyboard.press('ArrowLeft');
  await p.waitForFunction(() => document.querySelector('#slide-no').textContent === '01');
  await p.click('[data-slide="3"]');
  await p.waitForFunction(() => document.querySelector('#slide-no').textContent === '04');
  await p.locator('.landscape[data-art="dawn"]').evaluate(image=>image.decode());
  await p.click('[data-hero-step="1"]');
  await p.waitForFunction(() => document.querySelector('#slide-no').textContent === '01');
  await p.click('.hero [data-dialog=download]');
  assert.match(await p.locator('#download .panel').innerText(),/Separate save|独立存档/);
  assert(await p.locator('a[href="media/first-trips.pdf"]').isVisible());
  assert.equal(await p.locator('a[href="media/railway.pdf"]').count(),1);
  assert.equal(await p.locator('#download[open] .downloads a').count(), 4);
  assert.match(await p.locator('#download .panel').innerText(), /完整备份|full backup/);
  assert.match(await p.locator('#download .downloads a').first().getAttribute('href'), /2\.0\.0-Android\.apk$/);
  assert.ok(await p.locator('#download a[href$="/docs/ANDROID.md"]').isVisible());
  for (const name of ['Last-Train-2.0.0-Android.apk','Last-Train-2.0.0-Play.zip','Last-Train-2.0.0-preview.apk']) {
    assert.equal(await p.locator('#download[open] a[href$="' + name + '"]').count(), 1);
  }
  await p.keyboard.press('Escape');
  await p.click('#sound');
  await p.waitForFunction(() => document.querySelector('#theme').currentTime > 0);
  await p.click('[data-dialog=film]');
  await p.waitForFunction(() => document.querySelector('#trailer').currentTime > .2);
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  const video = p.locator('#trailer');
  const languages = ['zh-CN','en'];
  assert.deepEqual(await video.locator('track').evaluateAll(tt => tt.map(t => t.srclang)), languages);
  const captions = p.locator('#film-captions');
  const chapters = p.locator('#film-chapter');
  await video.evaluate(node => node.pause());
  const points = await chapters.locator('option').evaluateAll(list => list.map(option => Number(option.value)));
  assert.equal(points.length,7);
  assert.equal(points[0],0);
  assert(points.every((t,i) => !i || t > points[i - 1]));
  const enabled = await video.evaluate((v, last) => v.seekable.length === 1 && v.seekable.start(0) === 0 && v.seekable.end(0) > last,points.at(-1));
  assert.equal(await chapters.isEnabled(),enabled);
  for (const lang of languages) {
    await captions.selectOption(lang);
    assert.equal(await video.evaluate(node => [...node.textTracks].filter(t => t.mode === 'showing').length),1);
    await p.waitForFunction(selected => [...document.querySelectorAll('#trailer track')].some(t =>
      t.srclang === selected && t.track.mode === 'showing' && t.readyState === 2 && t.track.cues?.length > 0),lang);
    const cues = await video.evaluate((node, selected) => {
      const track = [...node.querySelectorAll('track')].find(t => t.srclang === selected);
      return {
        duration: node.duration,
        list: [...track.track.cues].map(c => [c.startTime,c.endTime,c.text]),
      };
    },lang);
    assert(cues.list.length >= 6);
    assert.equal(cues.list[0][0],0);
    assert(Math.abs(cues.list.at(-1)[1] - cues.duration) < .05);
    for (const [i,[start,end,text]] of cues.list.entries()) {
      assert(end > start && text.length);
      if (i) assert.equal(cues.list[i-1][1],start);
    }
  }
  if (enabled) {
    await chapters.selectOption({index:2});
    await p.waitForFunction(t => {
      const v = document.querySelector('#trailer');
      return !v.seeking && v.paused && Math.abs(v.currentTime - t) < .04;
    },points[2]);
  }
  await captions.selectOption('');
  assert.equal(await video.evaluate(v => [...v.textTracks].some(t => t.mode === 'showing')),false);
  console.log('OK: seven trailer chapters, optional Chinese and English subtitles, pause and seek support');
  await p.click('#film .close');
  await p.waitForFunction(() => document.querySelector('#trailer').paused && !document.querySelector('#theme').paused);
  await p.click('[data-dialog=light]');
  await p.waitForFunction(() => document.querySelector('#light-tour').currentTime > .15);
  const lightMovie = p.locator('#light-tour');
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  assert.ok(await lightMovie.evaluate(v => Math.abs(v.duration - 1280 / 24) < .08 && v.videoWidth === 1280 && v.videoHeight === 720));
  await lightMovie.evaluate(v => v.pause());
  for (const lang of languages) {
    await p.selectOption('#light-captions', lang);
    await p.waitForFunction(selected => [...document.querySelector('#light-tour').textTracks].some(t =>
      t.language === selected && t.mode === 'showing' && t.cues?.length === 21),lang);
    const lines = await lightMovie.evaluate(v => [...[...v.textTracks].find(t => t.mode === 'showing').cues]
      .map(t => ({start:t.startTime, end:t.endTime, text:t.text})));
    assert.ok(lines.every((c,i) => c.start < c.end && c.end <= 1280 / 24 && (!i || lines[i - 1].end <= c.start)));
    assert.match(lines[2].text, /Xiyue|汐月/);
    assert.equal(await video.evaluate(v => [...v.textTracks].some(t => t.mode === 'showing')),false);
  }
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.querySelector('#light-tour').paused &&
    document.querySelector('#light-tour').currentTime < .1 && !document.querySelector('#theme').paused);
  console.log('OK: 53-second Homebound, both subtitle tracks, isolated audio and Escape');
  await p.click('[data-dialog=infinity]');
  await p.waitForFunction(() => document.querySelector('#infinity-tour').currentTime > .15);
  const infinityMovie = p.locator('#infinity-tour');
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  assert.ok(await infinityMovie.evaluate(v => Math.abs(v.duration - 70) < .08 && v.videoWidth === 1280 && v.videoHeight === 720));
  await infinityMovie.evaluate(v => v.pause());
  for (const lang of languages) {
    await p.selectOption('#infinity-captions', lang);
    await p.waitForFunction(selected => [...document.querySelector('#infinity-tour').textTracks].some(t =>
      t.language === selected && t.mode === 'showing' && t.cues?.length === 26),lang);
    const lines = await infinityMovie.evaluate(v => [...[...v.textTracks].find(t => t.mode === 'showing').cues]
      .map(t => ({start:t.startTime, end:t.endTime, text:t.text})));
    assert.ok(lines.every((c,i) => c.start < c.end && c.end <= 70 && (!i || lines[i - 1].end <= c.start)));
    assert.ok(lines[5].text.includes('35%') && lines[7].text.includes('Q') && lines[12].text.includes('2,000') && lines[19].text.includes('10,000') && lines[23].text.includes('30'));
    assert.equal(await video.evaluate(v => [...v.textTracks].some(t => t.mode === 'showing')),false);
  }
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.querySelector('#infinity-tour').paused &&
    document.querySelector('#infinity-tour').currentTime < .1 && !document.querySelector('#theme').paused);
  console.log('OK: 70-second Fate at the Fork, both subtitle tracks, isolated audio and Escape');
  await p.click('[data-dialog=coach]');
  await p.waitForFunction(() => document.querySelector('#coach-tour').currentTime > .15);
  const coachMovie = p.locator('#coach-tour');
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  assert.ok(await coachMovie.evaluate(v => Math.abs(v.duration - 44) < .08 && v.videoWidth === 1280 && v.videoHeight === 720));
  await coachMovie.evaluate(v => v.pause());
  for (const lang of languages) {
    await p.selectOption('#coach-captions', lang);
    await p.waitForFunction(selected => [...document.querySelector('#coach-tour').textTracks].some(t =>
      t.language === selected && t.mode === 'showing' && t.cues?.length === 16),lang);
    const lines = await coachMovie.evaluate(v => [...[...v.textTracks].find(t => t.mode === 'showing').cues]
      .map(t => ({start:t.startTime, end:t.endTime, text:t.text})));
    assert.ok(lines.every((c,i) => c.start < c.end && c.end <= 44 && (!i || lines[i - 1].end <= c.start)));
    assert.ok(lines[2].text.includes('120') && lines[6].text.includes('Q') && lines[9].text.includes('25') && lines[10].text.includes('2') && lines[15].text.includes('3'));
    assert.equal(await video.evaluate(v => [...v.textTracks].some(t => t.mode === 'showing')),false);
  }
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.querySelector('#coach-tour').paused &&
    document.querySelector('#coach-tour').currentTime < .1 && !document.querySelector('#theme').paused);
  console.log('OK: 44-second first departure, both subtitle tracks, isolated audio and Escape');
  await p.click('[data-dialog=tide]');
  await p.waitForFunction(() => document.querySelector('#tide-tour').currentTime > .15);
  const tideMovie = p.locator('#tide-tour');
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  assert.ok(await tideMovie.evaluate(v => Math.abs(v.duration - 50) < .08 && v.videoWidth === 1280 && v.videoHeight === 720));
  await tideMovie.evaluate(v => v.pause());
  for (const lang of languages) {
    await p.selectOption('#tide-captions', lang);
    await p.waitForFunction(selected => [...document.querySelector('#tide-tour').textTracks].some(t =>
      t.language === selected && t.mode === 'showing' && t.cues?.length === 15),lang);
    const lines = await tideMovie.evaluate(v => [...[...v.textTracks].find(t => t.mode === 'showing').cues]
      .map(t => ({start:t.startTime, end:t.endTime, text:t.text})));
    assert.ok(lines.every((c,i) => c.start < c.end && c.end <= 50 && (!i || lines[i - 1].end <= c.start)));
    assert.ok(lines[2].text.includes('3,000') && lines[3].text.includes('450') && lines[6].text.includes('75%') && lines[11].text.includes('38%') && lines[12].text.includes('12'));
    assert.equal(await video.evaluate(v => [...v.textTracks].some(t => t.mode === 'showing')),false);
  }
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.querySelector('#tide-tour').paused &&
    document.querySelector('#tide-tour').currentTime < .1 && !document.querySelector('#theme').paused);
  console.log('OK: 50-second horde battle, both subtitle tracks, isolated audio and Escape');
  await p.click('[data-dialog=revival]');
  await p.waitForFunction(() => document.querySelector('#rail-tour').currentTime > .15);
  const railMovie = p.locator('#rail-tour');
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  assert.ok(await railMovie.evaluate(v => Math.abs(v.duration - 36) < .08 && v.videoWidth === 1280 && v.videoHeight === 720));
  await railMovie.evaluate(v => v.pause());
  for (const lang of languages) {
    await p.selectOption('#rail-captions', lang);
    await p.waitForFunction(selected => [...document.querySelector('#rail-tour').textTracks].some(t =>
      t.language === selected && t.mode === 'showing' && t.cues?.length === 10),lang);
    const lines = await railMovie.evaluate(v => [...[...v.textTracks].find(t => t.mode === 'showing').cues]
      .map(t => ({start:t.startTime, end:t.endTime, text:t.text})));
    assert.ok(lines.every((c,i) => c.start < c.end && c.end <= 36 && (!i || lines[i - 1].end <= c.start)));
    assert.ok(lines[4].text.includes('15') && lines[6].text.includes('10%') && lines[8].text.includes('5%') && lines[9].text.includes('45%'));
    assert.equal(await video.evaluate(v => [...v.textTracks].some(t => t.mode === 'showing')),false);
  }
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.querySelector('#rail-tour').paused &&
    document.querySelector('#rail-tour').currentTime < .1 && !document.querySelector('#theme').paused);
  console.log('OK: 36-second railway escort, both subtitle tracks, isolated audio and Escape');
  await p.click('[data-dialog=boarding]');
  await p.waitForFunction(() => document.querySelector('#boarding-tour').currentTime > .15);
  const drawMovie = p.locator('#boarding-tour');
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  assert.ok(await drawMovie.evaluate(v => Math.abs(v.duration - 20) < .08 && v.videoWidth === 1280 && v.videoHeight === 720));
  await drawMovie.evaluate(v => v.pause());
  for (const lang of languages) {
    await p.selectOption('#boarding-captions', lang);
    await p.waitForFunction(selected => [...document.querySelector('#boarding-tour').textTracks].some(t =>
      t.language === selected && t.mode === 'showing' && t.cues?.length === 8),lang);
    const lines = await drawMovie.evaluate(v => [...[...v.textTracks].find(t => t.mode === 'showing').cues]
      .map(t => ({start:t.startTime, end:t.endTime, text:t.text})));
    assert.ok(lines.every((c,i) => c.start < c.end && c.end <= 20 && (!i || lines[i - 1].end <= c.start)));
    assert.ok(lines[2].text.includes('112%') && lines[3].text.includes('118%') && lines[4].text.includes('124%'));
    assert.equal(await video.evaluate(v => [...v.textTracks].some(t => t.mode === 'showing')),false);
  }
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.querySelector('#boarding-tour').paused &&
    document.querySelector('#boarding-tour').currentTime < .1 && !document.querySelector('#theme').paused);
  console.log('OK: 20-second recruitment, both subtitle tracks, isolated audio and Escape');
  await p.click('[data-dialog=roundhouse]');
  await p.waitForFunction(() => document.querySelector('#garage-tour').currentTime > .15);
  const tour = p.locator('#garage-tour');
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  assert.ok(await tour.evaluate(v => Math.abs(v.duration - 22) < .08 && v.videoWidth === 1280 && v.videoHeight === 720));
  await tour.evaluate(v => v.pause());
  for (const lang of languages) {
    await p.selectOption('#garage-captions', lang);
    await p.waitForFunction(selected => [...document.querySelector('#garage-tour').textTracks].some(t =>
      t.language === selected && t.mode === 'showing' && t.cues?.length === 8),lang);
    const lines = await tour.evaluate(v => [...[...v.textTracks].find(t => t.mode === 'showing').cues]
      .map(t => ({start:t.startTime, end:t.endTime, text:t.text})));
    assert.ok(lines.every((c,i) => c.start < c.end && c.end <= 22 && (!i || lines[i - 1].end <= c.start)));
    assert.ok(lines[6].text.includes('25%') && lines[6].text.includes('999') && lines[7].text.includes('651'));
    assert.equal(await video.evaluate(v => [...v.textTracks].some(t => t.mode === 'showing')),false);
  }
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.querySelector('#garage-tour').paused &&
    document.querySelector('#garage-tour').currentTime < .1 && !document.querySelector('#theme').paused);
  console.log('OK: 22-second garage tour, both subtitle tracks, isolated audio and Escape');
  await p.click('[data-dialog=listen]');
  await p.waitForFunction(() => document.querySelector('#reel').currentTime > .15);
  assert.equal(await p.locator('#theme').evaluate(a => a.paused), true);
  await p.click('[data-cue="11"]');
  await p.waitForSelector('[data-cue="11"][aria-current="true"]');
  assert.ok(await p.locator('#reel').evaluate(a => a.currentTime >= 11 && !a.paused));
  assert.equal(await p.locator('#listen a[href="trials/compare/"]').count(),1);
  for (const [id, duration] of [['bell-harbor',66.21],['bell-leviathan',49.23]]) {
    await p.locator('#'+id).evaluate(a => a.play());
    await p.waitForFunction(id => document.getElementById(id).currentTime > .2, id);
    assert.ok(await p.locator('#'+id).evaluate((a,s) => Math.abs(a.duration-s)<.12, duration));
    assert.deepEqual(await p.locator('#listen audio').evaluateAll(rows => rows.filter(a => !a.paused).map(a => a.id)), [id]);
  }
  await p.click('#listen .close');
  await p.waitForFunction(() => [...document.querySelectorAll('#listen audio')].every(a => a.paused && a.currentTime < .1));
  await p.waitForFunction(() => document.querySelector('#reel').paused && !document.querySelector('#theme').paused);
  await p.click('#sound');
  await p.click('#language');
  await p.click('[data-lang=en]');
  await p.reload();
  assert.equal(await p.locator('html').getAttribute('lang'),'en');
  await p.click('#nav [href="#games"]');
  await p.click('.shot');
  assert.equal(await p.locator('#viewer .caption').textContent(),'Silence the bell');
  for (const title of ['Distress call from the old harbor', 'Queen Bee takes flight', 'Lighthouse or shore battery', 'Hold the platform', 'Twenty more aboard', 'Fire support from shore', 'Three faces, one heart', 'Outrun the wave', 'All sixty made it home', 'Last light at the station', 'Xiyue’s sailor cap', 'Qiaohe’s little helper', 'Luolan’s saxophone', 'The conductor’s coat', 'Xingyu’s planet', 'The golden phoenix', 'One last photo', 'Choose a line', 'Into the ice', 'Pair two tactics', 'Starfall', 'Furnace Tyrant', 'Interrupt the Leviathan', 'Abandoned arsenal', 'Storm Sovereign', 'God of Decay', 'Void Whale', '10,000 in the horde', 'The final phase', 'Cash out after wave 30', 'Damage by car', 'Interrupt Eclipse', 'Pick a tactic', 'A horn in the snow', 'Eclipse arrives', 'Beyond 10,000', 'Bring the loot home', 'First departure', 'Choose a lesson', 'Engine upgrade', 'Fire the main gun', 'Choose a stage', 'First clear', 'The Railbreaker', 'Evacuation order', 'Field guide', 'The horde', 'Flank attack', 'Missile barrage', 'Reactor overload', 'Raid cleared', 'Dawn Bell Viaduct', 'Track puzzle', 'Express route', 'Spark departs', 'Freight shield', 'Aurora Crossing', 'Canopy Trestle', 'Fifteen stamps', 'Five lands', 'Railway map', 'Frostcrest Ridge', 'Xuening’s notes', 'Central Station', 'On the snow line', 'Parallel pursuit', 'Peak League', 'Ring boss', 'Battle results', 'Radio desk', 'Clock tower arrival', 'Ember tickets', 'Sunburst ticket', 'Crew assignments', 'Train formation', 'Roundhouse', 'Vehicle index', 'Upgrade preview', 'Crew quarters', 'Sunset controls', 'Orchid recruitment', 'Charcoal cruise', 'Giant inspection']) {
    await p.keyboard.press('ArrowRight');
    assert.equal(await p.locator('#viewer .caption').textContent(),title);
    await p.locator('#viewer .game-shot').evaluate(el => el.decode());
  }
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
  await p.tap('[data-dialog=light]');
  await p.waitForFunction(() => document.querySelector('#light-tour').currentTime > .15);
  await p.setViewportSize({width:568,height:320});
  await p.selectOption('#light-captions','zh-CN');
  await p.waitForFunction(() => document.querySelector('#light-tour').textTracks[0].mode === 'showing');
  for (const sel of ['#light-tour','#light-captions','#light .close']) {
    const box = await p.locator(sel).boundingBox();
    assert.ok(box && box.x >= -.5 && box.y >= -.5 && box.x + box.width <= 568.5 && box.y + box.height <= 320.5,sel);
  }
  await p.tap('#light .close');
  await p.waitForFunction(() => document.querySelector('#light-tour').paused);
  await p.setViewportSize({width:390,height:844});
  await p.tap('[data-dialog=infinity]');
  await p.waitForFunction(() => document.querySelector('#infinity-tour').currentTime > .15);
  await p.setViewportSize({width:568,height:320});
  await p.selectOption('#infinity-captions','zh-CN');
  await p.waitForFunction(() => document.querySelector('#infinity-tour').textTracks[0].mode === 'showing');
  for (const sel of ['#infinity-tour','#infinity-captions','#infinity .close']) {
    const box = await p.locator(sel).boundingBox();
    assert.ok(box && box.x >= -.5 && box.y >= -.5 && box.x + box.width <= 568.5 && box.y + box.height <= 320.5,sel);
  }
  await p.tap('#infinity .close');
  await p.waitForFunction(() => document.querySelector('#infinity-tour').paused);
  await p.setViewportSize({width:390,height:844});
  assert.equal(await p.locator('#shot-picker').inputValue(),'0');
  await p.selectOption('#shot-picker','29');
  await p.waitForFunction(() => document.querySelector('.gallery .caption').textContent === '永夜君王的终夜');
  await p.selectOption('#shot-picker','0');
  await p.waitForFunction(() => document.querySelector('.gallery .caption').textContent === '打断噬钟者的钟声');
  await p.tap('[data-dialog=coach]');
  await p.waitForFunction(() => document.querySelector('#coach-tour').currentTime > .15);
  await p.setViewportSize({width:568,height:320});
  await p.selectOption('#coach-captions','zh-CN');
  await p.waitForFunction(() => document.querySelector('#coach-tour').textTracks[0].mode === 'showing');
  for (const sel of ['#coach-tour','#coach-captions','#coach .close']) {
    const box = await p.locator(sel).boundingBox();
    assert.ok(box && box.x >= -.5 && box.y >= -.5 && box.x + box.width <= 568.5 && box.y + box.height <= 320.5,sel);
  }
  await p.tap('#coach .close');
  await p.waitForFunction(() => document.querySelector('#coach-tour').paused);
  await p.tap('[data-dialog=tide]');
  await p.waitForFunction(() => document.querySelector('#tide-tour').currentTime > .15);
  await p.setViewportSize({width:568,height:320});
  await p.selectOption('#tide-captions','zh-CN');
  await p.waitForFunction(() => document.querySelector('#tide-tour').textTracks[0].mode === 'showing');
  for (const sel of ['#tide-tour','#tide-captions','#tide .close']) {
    const box = await p.locator(sel).boundingBox();
    assert.ok(box && box.x >= -.5 && box.y >= -.5 && box.x + box.width <= 568.5 && box.y + box.height <= 320.5,sel);
  }
  await p.tap('#tide .close');
  await p.waitForFunction(() => document.querySelector('#tide-tour').paused);
  await p.tap('[data-dialog=revival]');
  await p.waitForFunction(() => document.querySelector('#rail-tour').currentTime > .15);
  await p.setViewportSize({width:568,height:320});
  await p.selectOption('#rail-captions','zh-CN');
  await p.waitForFunction(() => document.querySelector('#rail-tour').textTracks[0].mode === 'showing');
  for (const sel of ['#rail-tour','#rail-captions','#revival .close']) {
    const box = await p.locator(sel).boundingBox();
    assert.ok(box && box.x >= -.5 && box.y >= -.5 && box.x + box.width <= 568.5 && box.y + box.height <= 320.5,sel);
  }
  await p.tap('#revival .close');
  await p.waitForFunction(() => document.querySelector('#rail-tour').paused);
  await p.setViewportSize({width:390,height:844});
  await p.tap('[data-dialog=boarding]');
  await p.waitForFunction(() => document.querySelector('#boarding-tour').currentTime > .15);
  await p.setViewportSize({width:568,height:320});
  await p.selectOption('#boarding-captions','zh-CN');
  await p.waitForFunction(() => document.querySelector('#boarding-tour').textTracks[0].mode === 'showing');
  for (const sel of ['#boarding-tour','#boarding-captions','#boarding .close']) {
    const box = await p.locator(sel).boundingBox();
    assert.ok(box && box.x >= -.5 && box.y >= -.5 && box.x + box.width <= 568.5 && box.y + box.height <= 320.5,sel);
  }
  await p.tap('#boarding .close');
  await p.waitForFunction(() => document.querySelector('#boarding-tour').paused);
  await p.setViewportSize({width:390,height:844});
  await p.tap('[data-dialog=roundhouse]');
  await p.waitForFunction(() => document.querySelector('#garage-tour').currentTime > .15);
  await p.setViewportSize({width:568,height:320});
  await p.selectOption('#garage-captions','zh-CN');
  await p.waitForFunction(() => document.querySelector('#garage-tour').textTracks[0].mode === 'showing');
  for (const sel of ['#garage-tour','#garage-captions','#roundhouse .close']) {
    const box = await p.locator(sel).boundingBox();
    assert.ok(box && box.x >= -.5 && box.y >= -.5 && box.x + box.width <= 568.5 && box.y + box.height <= 320.5,sel);
  }
  await p.tap('#roundhouse .close');
  await p.waitForFunction(() => document.querySelector('#garage-tour').paused);
  await p.setViewportSize({width:390,height:844});
  await p.locator('.gallery').evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
  await swipe('.shot');
  await p.waitForFunction(() => document.querySelector('.gallery .caption').textContent === '旧港的求救信号');
  assert.equal(await p.locator('dialog[open]').count(),0);
  await p.waitForTimeout(650); // end the swipe gesture before the next tap
  await p.tap('.shot');
  await p.waitForSelector('#viewer[open]');
  await p.setViewportSize({width:844,height:390});
  await p.locator('#viewer img').evaluate(img => img.decode());
  await swipe('#viewer img');
  await p.waitForFunction(() => document.querySelector('#viewer .caption').textContent === '蜂后号化身空中母舰');
  await p.tap('#viewer .close');
  await p.setViewportSize({width:390,height:844});
  const [game] = await Promise.all([p.context().waitForEvent('page'), p.tap('.feature [data-play]')]);
  await game.waitForSelector('[data-ui=arena]', {timeout:60000});
  await p.context().setOffline(true);
  game.setDefaultTimeout(45000);
  await game.tap('[data-guide-act="menu"]');
  assert.equal(await game.locator('.coachList button').count(),7);
  await game.tap('[data-ui="lesson-route"]');
  await game.tap('[data-guide-act="skip"]');
  await game.tap('[data-ui="stages"]');
  await game.locator('#fRoute').fill('25');
  await game.locator('.vBoss').filter({hasText:'首领'}).waitFor();
  assert.ok(await game.locator('[data-f="pioneer"]').isEnabled());
  await game.tap('.fDialogTop [data-f="close"]');
  assert.match(await game.locator('[data-ui="stages"]').getAttribute('aria-label'),/第 1 关 · 最高通关 0/);
  await game.tap('.st-controls [data-ui="st-work"]');
  await game.tap('[data-ui=rapid]');
  await game.tap('[data-ui=rapid-bank2]');
  assert.match(await game.locator('.quBuy').innerText(),/651/);
  await game.tap('[data-ui=rapid-apply]');
  await game.waitForSelector('.st-drawer .st-pair b:has-text("Lv.4")');
  await game.tap('[data-ui=st-close]');
  await game.tap('[data-ui=arena]');
  await game.waitForSelector('.ar-consist [data-ar="garage:engine"]');
  assert.equal(await game.locator('.ar-consist .ar-car').count(),3);
  await p.context().close();
}

async function gallery() {
  const context = await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  try {
    const p = await context.newPage();
    const calls = [];
    context.on('page', q => q.on('pageerror', e => errors.push(e.message)));
    context.on('request', r => calls.push(r.url()));
    await p.goto(base);
    assert(!calls.some(link => link.includes('/play/gallery/')));
    const [g] = await Promise.all([
      context.waitForEvent('page'),
      p.tap('a[href="play/gallery/"]'),
    ]);
    await g.waitForLoadState('load');
    assert.equal(g.url(),new URL('play/gallery/',base).href);
    await context.setOffline(true);
    assert.equal(await g.locator('#count').innerText(),'200');
    const tabs = g.locator('nav button');
    assert.equal(await tabs.count(),20);
    let n=0;
    for (let i=0;i<20;i++) {
      await tabs.nth(i).tap();
      n+=await g.locator('article button').count();
    }
    assert.equal(n,200);
    await g.locator('article button').first().tap();
    const title=g.locator('dialog[open] strong');
    const first=await title.innerText();
    await g.tap('#next');
    assert.notEqual(await title.innerText(),first);
    await g.locator('dialog img').evaluate(img => img.decode());
    await g.tap('#close');
    assert.equal(await g.locator('dialog[open]').count(),0);
    // The illustrated comparison is a separate, self-contained page.
    assert(!calls.some(link => link.includes('/play/gallery/towns.html')));
    await context.setOffline(false);
    await Promise.all([
      g.waitForURL('**/play/gallery/towns.html'),
      g.tap('.townLink'),
    ]);
    await g.waitForLoadState('load');
    await context.setOffline(true);
    const index = calls.length;
    const stage = g.locator('#stage');
    const split = () => stage.getAttribute('aria-valuenow').then(Number);
    assert.equal(await split(),50);
    await stage.press('Home');
    assert.equal(await split(),0);
    await stage.press('ArrowRight');
    assert.equal(await split(),2);
    await stage.press('End');
    assert.equal(await split(),100);
    await g.tap('.controls button[value="50"]');
    const bounds = await stage.boundingBox();
    const cdp = await context.newCDPSession(g);
    try {
      for (let i=0; i<=7; i++) {
        await cdp.send('Input.dispatchTouchEvent',{
          type:i?'touchMove':'touchStart',
          touchPoints:[{x:bounds.x + bounds.width*(0.5+i*0.05),y:bounds.y+bounds.height/2,id:5}],
        });
      }
      await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    } finally {
      await cdp.detach();
    }
    assert(Math.abs(await split()-85)<2);
    await g.tap('.controls button[value="0"]');
    assert.equal(await split(),0);
    for (const [width,height] of [[320,568],[568,320],[390,844],[844,390],[1280,720]]) {
      await g.setViewportSize({width,height});
      for (let i=0;i<5;i++) {
        await g.locator('nav button').nth(i).tap();
        const painted=await g.evaluate(async () => {
          const {scrollWidth}=document.documentElement;
          const pair=[...document.querySelectorAll('#stage img')];
          await Promise.all(pair.map(img=>img.decode()));
          return scrollWidth<=innerWidth && pair.length===2 && pair[0].src!==pair[1].src &&
            pair.every(img=>img.src.startsWith('data:image/webp;') && img.naturalWidth===1200);
        });
        assert(painted);
        assert.equal(await g.locator('#number').textContent(),'0'+(i+1)+' / 05');
      }
    }
    await g.tap('.lang');
    assert.equal(await g.locator('h2').innerText(),'Bloom Central');
    assert.equal(await g.locator('nav button[aria-current]').count(),1);
    assert.equal(calls.length,index);
  } finally {
    await context.close();
  }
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
        for (const item of document.querySelectorAll('.lineup a')) {
          const {left,right,width,height} = item.getBoundingClientRect();
          if (left<0 || right>innerWidth || width<42 || height<42 || item.scrollWidth>width+1) bad.push(item.href);
        }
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

async function giants() {
  const ids = ['strider','drake','maw','weaver','citadel','arbiter'];
  for (const en of [false, true]) {
    const page = await visit(true);
    if (en) {
      await page.tap('#language');
      await page.tap('[data-lang=en]');
    }
    const links = page.locator('.lineup a');
    const suffix = en ? '?lang=en' : '';
    assert.deepEqual(await links.evaluateAll(list => list.map(a => a.href)),
      ids.map(id => new URL('trials/giants/' + suffix + '#' + id,base).href));
    const index = en ? 5 : 1;
    await links.nth(index).tap();
    await page.waitForURL(new URL('trials/giants/' + suffix + '#' + ids[index],base).href);
    await page.waitForSelector('#targets button[aria-pressed=true]', {timeout:45000});
    assert.equal(await page.locator('#name').textContent(),en ? 'The Last Arbiter' : '天穹龙皇');
    assert.equal(await page.locator('html').getAttribute('lang'),en ? 'en' : 'zh-CN');
    await page.context().setOffline(true);
    await page.locator('#parts button').nth(1).tap();
    assert.equal(await page.locator('#hp').textContent(),'80%');
    assert.equal(await page.locator('#audio button').nth(1).isDisabled(),true);
    await page.tap('#repair');
    assert.equal(await page.locator('#hp').textContent(),'100%');
    assert.equal(await page.locator('#audio button').nth(1).isDisabled(),false);
    await page.context().close();
  }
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

async function feedCheck() {
  const versions = ['1.8.0', '1.9.0', '2.0.0', '2.0.1'];
  for (const version of versions) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage();
    await p.route('**/releases.json', route => route.fulfill({
      json: {
        games: Array.from({ length: 6 }, (_,i) => ({
          status: '已发布',
          version: i ? '9.0.0' : version,
          links: i ? [] : [{ label: '安卓正式版', url: 'https://example.org/' + version + '.apk' }],
        })),
        news: [],
      },
    }));
    await p.goto(base);
    await p.waitForFunction(() => document.querySelector('#studio-ashline .portfolio-meta span').textContent === '9.0.0');
    for (const language of ['zh-CN','en']) {
      if (language === 'en') {
        await p.click('#language');
        await p.click('[data-lang=en]');
        await p.waitForFunction(() => document.documentElement.lang === 'en');
      }
      const links = p.locator('#download .downloads a');
      if (version === '2.0.1') {
        assert.equal(await links.first().getAttribute('href'), 'https://example.org/2.0.1.apk');
        assert((await p.locator('#studio-last-train .portfolio-meta span').first().innerText()).includes(version));
      } else {
        assert.equal(await links.count(), 4);
        assert.match(await links.first().getAttribute('href'), /2\.0\.0-Android\.apk$/);
        assert((await p.locator('#studio-last-train .portfolio-meta span').first().innerText()).includes('2.0.0'));
        assert.equal(await p.locator('#download a[href$="SHA256SUMS.txt"]').count(), 1);
      }
    }
    await ctx.close();
  }
}

try {
  await feedCheck();
  console.log('OK: previous, current and newer studio feeds in both languages');
  await desktop();
  console.log('OK: audio, effects reel and cue selection, trailer, downloads, keyboard, language, support and privacy');
  await gestures();
  console.log('OK: touch, retry, landscape viewer and offline game');
  await firepower();
  console.log('OK: firepower, budget and ring comparisons offline');
  await giants();
  console.log('OK: six links, English and Chinese, touch, offline part break and restore');
  await compare();
  console.log('OK: comparison link, touch controls and offline sound');
  await gallery();
  console.log('OK: separate 200-screen album, 20 sections, offline zoom and five station comparisons');
  await layout();
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
