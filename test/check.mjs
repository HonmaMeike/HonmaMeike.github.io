// Run from the repository root with Node.js 20+. No packages or network access.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const origin = 'https://honmameike.github.io';
const stable = 'https://github.com/HonmaMeike/Goyyui/releases/download/v1.0.1/';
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
    assert.ok(read(path).includes('id="' + id + '"'), path + ' missing #' + id);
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
for (const asset of ['Last-Train-1.0.1.apk','Last-Train-1.0.1-Play.zip','Last-Train-1.0.1-SHA256SUMS.txt']) {
  assert.ok(index.includes('href="' + stable + asset + '"'), 'Missing stable asset ' + asset);
}
assert.doesNotMatch(index,/AdTest|ca-app-pub-|googletagmanager|adsbygoogle/i);
assert.equal(digest('play/index.html'),'e5d41f4c83b0eb9856bcb936c99dfcc20b1951298c615db6bd728d0b662d1477');
assert.equal(digest('media/trailer.mp4'),'0641986c37665ba296741505c7363f987a85ff05a66f25ff2f4d86951aaab45f');
check('media/share.jpg');
check('robots.txt');
console.log('OK: ' + links.size + ' static targets, gallery, stable release URLs, game and trailer digests');
