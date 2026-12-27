// Run from the repository root with Node.js 20+. No packages or network access.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const origin = 'https://honmameike.github.io';
const stable = 'https://github.com/HonmaMeike/Goyyui/releases/download/v1.3.3/';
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
    if (path === 'trials/giants/index.html') {
      assert.match(id,/^(?:strider|drake|maw|weaver|citadel|arbiter)$/);
      assert.ok(read(path).includes('"giant-' + id + '.near"'));
    } else assert.ok(read(path).includes('id="' + id + '"'), path + ' missing #' + id);
  }
  links.add(path);
}
for (const path of ['index.html','privacy/index.html','privacy/en/index.html','404.html']) {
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
for (const [, file] of read('site.js').split('const gallery = [')[1].split('];')[0].matchAll(/\['([\w-]+)',/g)) {
  check('media/gallery/' + file + '.webp');
}
for (const [, href] of read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)) checkLink(href,'sitemap.xml');
for (const file of ['studio.css','info.css']) {
  for (const [, value] of read(file).matchAll(/url\("([^"]+)"\)/g)) checkLink(value,file);
}
const index = read('index.html');
for(const file of ['Field-Guide.pdf','Workshop.zip']){
  assert.ok(index.includes('/v1.3.0/Last-Train-1.3.0-'+file));
}
for (const asset of ['Last-Train-1.3.3.apk','Last-Train-1.3.3-Play.zip','Last-Train-1.3.3-SHA256SUMS.txt']) {
  assert.ok(index.includes('href="' + stable + asset + '"'), 'Missing stable asset ' + asset);
}
for (const file of ['Engine-Room.mp3']) {
  assert.ok(index.includes('Last-Train-1.1.0-' + file), 'Missing 1.1.0 asset ' + file);
}
for (const lang of ['','en/']) {
  assert.ok(read('privacy/' + lang + 'index.html').includes('1.3.3'));
}
assert.doesNotMatch(index,/AdTest|ca-app-pub-|googletagmanager|adsbygoogle/i);
assert.equal(new Set([...index.matchAll(/href="trials\/giants\/#([a-z]+)"/g)].map(m=>m[1])).size,6);
assert.doesNotMatch(read('trials/giants/index.html'),/\b(?:localStorage|sessionStorage|indexedDB)\b|<script\s+src=|<iframe\b/);
assert.equal(digest('trials/giants/index.html'),'91c52e93886db5ea3b2bfdca8a3c3e0e5231b063cceb2e20c61e4469ca25acbe');
assert.equal(digest('play/index.html'),'dcfa4767ce00b9ede4eb703fec6b6f2f7023898e472512e6bca0a2e8f19a2076');
assert.ok(index.includes('href="trials/firepower/"'));
const report = read('trials/firepower/index.html');
assert.doesNotMatch(report,/localStorage|sessionStorage|indexedDB|XMLHttpRequest|fetch\s*\(|<script\s+src=|<iframe\b/i);
assert.ok(report.includes('Last-Train-1.2.0-Main-Guns.mp4'));
assert.equal(digest('trials/compare/index.html'),'9e701108a0425e034e7682b8fe516122fc6c9102182ed692f1e52129208f4327');
assert.equal(digest('media/audio/engine-room.mp3'),'42809331dd8d4f4975a8cba632e026a5a9371f9851c119272d1188a20cadd194');
assert.deepEqual([...index.matchAll(/data-cue="([.\d]+)"/g)].map(m=>Number(m[1])),[0,5,8,11,14,17,20,23,26,29,39,43.2]);
assert.equal(digest('media/roundhouse.mp4'),'80acd913e46311e9a6aa00c4cd2df02213072b2c3f00eaea6b1eb6b46f5fde13');
assert.equal(digest('media/trailer.mp4'),'495b9d8cecd25a88d669a68f46c948d53f3b211843c7dcf13ad1f3b916188c3f');
check('media/share.jpg');
check('robots.txt');
console.log('OK: ' + links.size + ' static targets, gallery, stable release URLs, game and trailer digests');
