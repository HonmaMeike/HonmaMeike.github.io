// Node.js 20+ / Offline structural checks for the player website.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {Script} from 'node:vm'

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const size=file=>statSync(new URL('../'+file,import.meta.url)).size
const pages=['ashline','ai-park','sunset-drive','wanfa','microglow']
const html=read('index.html'), feed=read('hm-releases.js')
test('one public card per game, in release API order',()=>{
  const names=['last-train',...pages]
  const cards=Array.from(html.matchAll(/<article class="portfolio-card"[^>]*id="studio-([^"]+)"/g),m=>m[1])
  assert.deepEqual(cards,names)
  assert.ok(feed.includes(JSON.stringify(names).replaceAll('"',"'")))
  assert.match(html,/id="game-filters"/)
  assert.match(html,/id="shot-picker"/)
})
test('static fallback downloads retain Android, offline web, preview, checksums and online play',()=>{
  const dialog=html.match(/<dialog id="download"[\s\S]+?<\/dialog>/)[0]
  const version=dialog.match(/\/Last-Train-([\d.]+)-Android\.apk/)[1]
  for(const suffix of ['Android.apk','Play.zip','preview.apk','SHA256SUMS.txt']){
    const url='https://github.com/HonmaMeike/Goyyui/releases/download/v'+version+'/Last-Train-'+version+'-'+suffix
    assert.ok(dialog.includes('href="'+url+'"'))
  }
  assert.ok(dialog.includes('data-play'))
})
test('mobile card previews are lightweight and keep an original fallback',()=>{
  const cards=Array.from(html.matchAll(/<article class="portfolio-card"[\s\S]*?<\/article>/g),m=>m[0])
  let bytes=0
  for(const card of cards){
    const url=card.match(/srcset="(media\/preview\/[\w.-]+\.webp)"/)[1]
    const original=card.match(/<img [^>]*src="(media\/[^"]+)"/)[1]
    assert.ok(size(original)>size(url),original)
    bytes+=size(url)
  }
  assert.ok(bytes<420000,'Preview budget exceeded: '+bytes)
})
test('all project pages have accessible native image links, a player feed, and canonical metadata',()=>{
  for(const name of pages){
    const page=read('games/'+name+'/index.html')
    const url='https://honmameike.github.io/games/'+name+'/'
    assert.ok(read('sitemap.xml').includes('<loc>'+url+'</loc>'))
    assert.ok(page.includes('data-profile="'+name+'"'))
    assert.ok(page.includes('data-game="'+name+'"'))
    assert.ok(page.includes('property="og:url" content="'+url+'"'))
    assert.ok(page.includes('src="../../studio-viewer.js"'))
    assert.ok(page.includes('href="../../hm-releases.css"'))
    const shots=Array.from(page.matchAll(/<figure class="real-shot"><a href="\.\.\/\.\.\/([^"]+)"/g))
    assert.ok(shots.length>=2)
    for(const shot of shots)assert.ok(size(shot[1])>0)
  }
})
test('the public release client is read-only, anonymous and has no private routes',()=>{
  assert.match(feed,/honmameike-releases\.lusunyy\.chatgpt\.site\/releases\.json/)
  assert.match(feed,/credentials:'omit'/)
  assert.doesNotMatch(feed,/\.innerHTML|\/publish\b|\/journal\b|\/api\/history|HM_PUBLISH_KEY|x-hm-write|method:\s*['"]POST/)
  for(const file of ['site.js','hm-releases.js','studio-viewer.js'])new Script(read(file),{filename:file})
})
