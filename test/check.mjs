// Run from the repository root with Node.js 20+. No packages or network access.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const origin = 'https://honmameike.github.io';
const read = path => readFileSync(path, 'utf8');
const check = path => assert.ok(statSync(path).size, path + ' should not be empty');
const digest = path => createHash('sha256').update(readFileSync(path)).digest('hex');
const links = new Set();

function checkLink(value, page) {
  const url = new URL(value, origin + '/' + page);
  if (url.origin !== origin) {
    assert.equal(url.protocol, 'https:', 'Remote links must use HTTPS');
    return;
  }
  let path = decodeURIComponent(url.pathname.slice(1));
  if (!path || path.endsWith('/')) path += 'index.html';
  check(path);
  if (url.hash) {
    const id = decodeURIComponent(url.hash.slice(1));
    if (path === 'play/crew/index.html') {
      assert.match(id,/^(?:compare|figure)-(?:[1-9]|[1-7]\d|80)$/);
    } else if (path === 'trials/giants/index.html') {
      assert.match(id,/^(?:strider|drake|maw|weaver|citadel|arbiter)$/);
      assert.ok(read(path).includes('"giant-' + id + '.near"'));
    } else assert.ok(read(path).includes('id="' + id + '"'), path + ' missing #' + id);
  }
  links.add(path);
}
for (const path of ['index.html','privacy/index.html','privacy/en/index.html','404.html','homebound/index.html','trials/harbor/index.html']) {
  const html = read(path);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicated IDs in ' + path);
  for (const [, ref] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) checkLink(ref,path);
  for (const [, srcset] of html.matchAll(/\bsrcset="([^"]+)"/g)) {
    for (const item of srcset.split(',')) checkLink(item.trim().split(/\s/)[0],path);
  }
  for (const [, id] of html.matchAll(/(?:data-dialog|aria-controls|aria-labelledby)="([^"]+)"/g)) {
    assert.ok(ids.includes(id), 'Missing control target ' + id);
  }
  for (const [, art] of html.matchAll(/data-art="([^"]+)"/g)) {
    check('media/scene/' + art + '.webp');
    check('media/scene/' + art + '-1080.webp');
  }
}
for (const [, file] of read('site.js').split('const gallery = [')[1].split('];')[0].matchAll(/\['([\w.-]+)',/g)) {
  check('media/gallery/' + (file.endsWith('.jpg') ? file : file + '.webp'));
}
for (const [, href] of read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)) checkLink(href,'sitemap.xml');
for (const file of ['studio.css','info.css']) {
  for (const [, value] of read(file).matchAll(/url\("([^"]+)"\)/g)) checkLink(value,file);
}
const index = read('index.html');
const release = 'https://github.com/HonmaMeike/Goyyui/releases/download/v2.0.0/';
for (const asset of ['Last-Train-2.0.0-Android.apk','Last-Train-2.0.0-preview.apk','Last-Train-2.0.0-Play.zip','Last-Train-2.0.0-SHA256SUMS.txt']) {
  assert.ok(index.includes('href="' + release + asset + '"'), 'Missing 2.0.0 release asset ' + asset);
}
assert.ok(!index.includes('Last-Train-2.0.0.apk'));
for (const lang of ['','en/']) assert.ok(read('privacy/' + lang + 'index.html').includes('2.0.0'));
for(const file of ['Field-Guide.pdf','Workshop.zip']){
  assert.ok(index.includes('/v1.3.0/Last-Train-1.3.0-'+file));
}
assert.ok(!index.includes('Last-Train-1.3.3.apk'));
assert.ok(index.includes('href="https://github.com/HonmaMeike/Goyyui/blob/main/docs/ANDROID.md"'));
assert.ok(index.includes('签名') && index.includes('signing key'));
for (const file of ['Engine-Room.mp3']) {
  assert.ok(index.includes('Last-Train-1.1.0-' + file), 'Missing 1.1.0 asset ' + file);
}
for (const lang of ['','en/']) {
  assert.ok(read('privacy/' + lang + 'index.html').includes('1.3.3'));
}
assert.doesNotMatch(index,/AdTest|ca-app-pub-|googletagmanager|adsbygoogle/i);
assert.equal(new Set([...index.matchAll(/href="trials\/giants\/#([a-z]+)"/g)].map(m=>m[1])).size,6);
assert.doesNotMatch(read('trials/giants/index.html'),/\b(?:localStorage|sessionStorage|indexedDB)\b|<script\s+src=|<iframe\b/);
assert.equal(digest('trials/giants/index.html'),'2bfc74b10f63439b2049bd1873107fc7e35a12499ca53351e158dac8e8a92eee');
assert.match(read('play/gallery/index.html'), /href="towns\.html"/);
assert.equal(digest('play/gallery/towns.html'),'2399379521104f03b9b525dbf1a4585980e908e3c3f45462321f844780bae398');
assert.doesNotMatch(read('play/gallery/towns.html'), /\b(?:localStorage|sessionStorage|indexedDB|fetch)\b|<script\s+src=|<iframe\b/);
assert.equal(digest('play/gallery/index.html'),'ebed11a41f1ad43c6c1d0f84035a29a8d1f0f066a45addb5ac6d67077f876952');
import { verifyPlay } from './prepare-play.mjs';
verifyPlay();
assert.ok(index.includes('href="trials/harbor/"'));
assert.ok(index.includes('href="trials/endless/"'));
assert.ok(index.includes('href="play/crew/#compare-13"'));
assert.ok(index.includes('href="play/portraits/"'));
const album = read('play/portraits/index.html');
const roster = JSON.parse(album.match(/<script id="roster"[^>]*>([^<]+)<\/script>/)[1]);
assert.equal(roster.people.length,80);
assert.ok(roster.quality);
assert.ok(index.includes('href="play/portraits/quality.html"'));
check('play/portraits/quality.html');
const comparison=JSON.parse(read('play/portraits/quality.html').match(/<script id="photos"[^>]*>([^<]+)<\/script>/)[1]);
assert.equal(new Set(Object.values(comparison).flatMap(Object.values)).size,20);
for(const [file,mode] of [['left','lite'],['right','cinema']]) {
  assert.equal('data:image/webp;base64,'+readFileSync('media/light-'+file+'.webp').toString('base64'),comparison.cannon[mode]);
}
assert.deepEqual(Object.keys(roster.labels),['front','side','back','portrait']);
for (let i=0;i<13;i++) check('play/portraits/art/'+i+'.webp');
for (const person of roster.people) {
  for (const angle of Object.keys(roster.labels)) check('play/portraits/'+angle+'/'+String(person.id).padStart(2,'0')+'.webp');
}
for (const shot of roster.pages) check('play/portraits/'+shot.file);
const waves = read('trials/endless/index.html');
assert.doesNotMatch(waves,/localStorage|sessionStorage|indexedDB|XMLHttpRequest|fetch\s*\(|<script\s+src=|<iframe\b/i);
assert.ok(waves.includes('../../media/updates/fate.webp'));
assert.ok(index.includes('href="trials/firepower/"'));
const report = read('trials/firepower/index.html');
assert.doesNotMatch(report,/localStorage|sessionStorage|indexedDB|XMLHttpRequest|fetch\s*\(|<script\s+src=|<iframe\b/i);
assert.ok(report.includes('Last-Train-1.2.0-Main-Guns.mp4'));
assert.equal(digest('trials/compare/index.html'),'9e701108a0425e034e7682b8fe516122fc6c9102182ed692f1e52129208f4327');
assert.equal(digest('media/audio/engine-room.mp3'),'42809331dd8d4f4975a8cba632e026a5a9371f9851c119272d1188a20cadd194');
assert.deepEqual([...index.matchAll(/data-cue="([.\d]+)"/g)].map(m=>Number(m[1])),[0,5,8,11,14,17,20,23,26,29,39,43.2]);
assert.equal(digest('media/first-trips.pdf'),'82bb2c740128e4eb5bea175c6853fc606da3c44693af372158b77bd307b2dbb1');
assert.equal(digest('media/tide-guide.pdf'),'ecd6d6d944403d52b3dbb8d312acbaef73baae76b2c78d2ba17264569291e6a6');
assert.equal(digest('media/railway.pdf'),'4d9ac07843e3895bbc06fc55bd23d2d52697b08b9e086a0d5a4b7ccd31e35c1a');
assert.equal(digest('media/boarding.mp4'),'c7c2e791d52a7f4c8b07cc123288fc015f0853a6f22ea5f616994eaafceae061');
assert.equal(digest('media/audio/tide.mp3'),'8f2a2a84c912fb661a27e8c25c72374e55a2db1705aba3ef644501ad61da852f');
assert.equal(digest('media/fate.mp4'),'80e5db1c26f88d4a237c621fe71bd2243616434da29d92035f8443cd506d7d27');
assert.equal(digest('media/fate-zh.vtt'),'a5494f042122bc10e5a5370264187d6bd18d777ac312c4171468872ec6bcd524');
assert.equal(digest('media/fate-en.vtt'),'4ba769fb1eaa08caed7bd317a4045ce9fcc84cbc05fdcaaecd558641a2427f6f');
assert.equal(digest('media/updates/fate.webp'),'c72649c55e725935b46d788b70be04c2e7a094f3dc5aeab9fde6272dc698e49d');
assert.equal(digest('media/updates/fate-routes.webp'),'2a3323ad92ea8b1c47920fd8fc93ed4bde354733aeeea92c4ccc8b6cfe201f8a');
assert.equal(digest('media/infinity.mp4'),'b555807ba2af9ceb45d5eb72020007a9f2311e63b4546bb034db64b9a2395f3d');
assert.equal(digest('media/infinity-zh.vtt'),'15b532b987ec0cfb1fa2c5ab07d5b43ff53a37557912cac0c659b7329ec419da');
assert.equal(digest('media/infinity-en.vtt'),'fea7b923fc72a94d7b034c14e5d78bc7ef3e32d6bdb25efc68e5da195ed8dbc5');
assert.equal(digest('media/coach.mp4'),'9a42a73ec48bef6f3577513d4f634595d77591682ade69919a9c88d3502e8123');
assert.equal(digest('media/coach-zh.vtt'),'7756c739f7c714c30143a96e02240f5317407c9617f4ef4252bdcf5cea699f6e');
assert.equal(digest('media/coach-en.vtt'),'9138e9eb47b3a8ebace459a4a33ca215a8afe3eaa89c960499045f198cf3ca39');
assert.equal(digest('media/tide.mp4'),'831e38ef881f21e6c2c489b9e6bdfd797b878d0870cdf6661645d1b6af9ee03d');
assert.equal(digest('media/revival.mp4'),'878ac60addfba339e9786b46f8784a1f4424751c029dd524db12920f4db664aa');
assert.equal(digest('media/meridian.mp4'),'bb5d6ead1aa6e5aae3e728a0d7a64f2324aa179aea0ad7e53eea007c3b0113ce');
assert.equal(digest('media/roundhouse.mp4'),'80acd913e46311e9a6aa00c4cd2df02213072b2c3f00eaea6b1eb6b46f5fde13');
assert.equal(digest('media/trailer.mp4'),'495b9d8cecd25a88d669a68f46c948d53f3b211843c7dcf13ad1f3b916188c3f');
check('media/share.jpg');
check('robots.txt');


assert.equal(digest('play/index.html'),'0e706d7e8deaec6d15485e0f9aaf6f10748afe2ba8140d203d635bdabbecbab9');
assert.equal(digest('play/crew/index.html'),'0f02e485771ed0ae5b6d7d95e1fd856cc229d98f86739de0e3f557129f421fb5');
assert.equal(digest('play/portraits/index.html'),'9485bfee79076ca08a76ed31df2bb19721f2ee702ccac21afc9ca5993a9b1a96');
assert.equal(digest('play/portraits/quality.html'),'fa070f9751751e5aab804c78a3f0741e74915c465e93a4ec5f7aa98f619b07fd');

assert.equal(digest('media/audio/rail-music-harbor.mp3'),'a894edc47ca401c3058b4e72b807e74587f82f5f438a4ad3f56cf539b338b78c');
assert.equal(digest('media/audio/rail-music-leviathan.mp3'),'56382d43ec8cb0a89786af5eaea62a47a6e51ee27f79ffac9a7b5252bfdc2b16');
assert.equal(digest('media/scene/bell-return.webp'),'d60dec34f10aa4eaa77c5d3bbc0ffaa4c6aeb3c08f19ac05bc63ce4e7edbc76f');
// The inline player and film page play the same 53-second trailer.
assert.equal((index.match(/data-film="homebound"/g) || []).length, 1);
assert.ok(index.includes('href="homebound/"'));
const film = read('homebound/index.html');
assert.match(film, /<video[^>]*preload="none"/);
assert.deepEqual([...film.matchAll(/data-frame="(\d+)"/g)].map(m => Number(m[1])), [0,100,400,640,930]);
const poster = read('homebound/projection.js');
assert.ok(film.includes('releases/download/v1.9.0/Last-Train-1.9.0-Homebound.mp4'));
assert.equal((film.match(/releases\/download\/v1\.9\.0\/[^"]+\.mp4/g) || []).length, 1);
assert.ok(index.includes('id="light-tour" src="homebound/wide.mp4"'));
assert.ok(film.includes('id="direct" href="wide.mp4"'));
assert.ok(!film.includes('data-cut=') && !poster.includes('data-cut'));
const cues = lang => read('homebound/' + lang + '.vtt').split('\n').filter(s => s.includes(' --> '));
assert.equal(cues('zh').length,21);
assert.deepEqual(cues('en'),cues('zh'));
assert.ok(statSync('homebound/wide.mp4').size < 32*1024*1024);
assert.equal(digest('homebound/cover.png'),'d0e8ccca2c42bc80d8dd6892a8468a9da1d486ecd28f247e6b1c1b817c337435');
assert.equal(digest('homebound/cover.webp'),'60f27e67f27b1e60df15c2a502ffa63c6539fb5aabbe2869c7efcd2e8e65c23d');
assert.equal(digest('homebound/wide.mp4'),'c12db9562f7219ce1a54933b264f80f7f7c2d4b5e6fbe00d2f4f550901c8caf7');
assert.equal(digest('homebound/zh.vtt'),'6379618d0a20c6869ff0f9d201e49b77873a2aed95111b44d40a082c62802c4a');
assert.equal(digest('homebound/en.vtt'),'206c43d12a1bd0d643b1c3ab76031f0a2580e8913b3baba8caf4c79d893429b0');
console.log('OK: ' + links.size + ' static targets, gallery, stable release URLs, game and trailer digests');
