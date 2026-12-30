// Standalone files stay intact in the release. Publish native web assets here
// so the game and the crew guide can reuse the same figures and sheets.
import { createHash } from 'node:crypto'
import { readFileSync, mkdirSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('../', import.meta.url))
const sha = (bytes, encoding = 'hex') => createHash('sha256').update(bytes).digest(encoding)
const archive = /(<script [^>]*?type="application\/octet-stream"[^>]*>)([^<]*)(<\/script>)/g
const folder = 'play/resources'
const assetRef = /__RAIL_IMAGE_([a-f0-9]{32})__/g
const pathFor = (bytes, ext) => '/' + folder + '/' + sha(bytes).slice(0, 32) + '.' + ext
const read = (f) => readFileSync(resolve(root, f), 'utf8')
const panel = '<!--rail-start-->' + read('test/boarding.html').trim() + '<!--rail-end-->'
const runtime = read('test/boarding.js').trim()
const entries = [
  ['Crew-80.html', 'play/crew/index.html'],
  ['Rail.html', 'play/index.html'],
]
const hashes = JSON.parse(read('test/play-digests.json'))
const scripts = (manifest) =>
  '<script id="railDelivery" type="application/json">' + JSON.stringify(manifest) +
  '</script><script>' + runtime + '</script>'
const findId = (tag) => tag.match(/\bid="([a-z0-9-]+)"/)[1]

function prepare(src) {
  const output = new Set()
  function write(name, data) {
    const file = resolve(root, name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, data)
  }
  function resource(data, ext) {
    const bytes = Buffer.from(data)
    const path = pathFor(bytes, ext)
    if (!output.has(path)) write(path.slice(1), bytes)
    output.add(path)
    return { path, size: bytes.length, integrity: 'sha256-' + sha(bytes, 'base64') }
  }
  let shared
  const source = entries.map(([key]) => {
    const file = readFileSync(resolve(src, key))
    assert.equal(sha(file), hashes[key], 'Wrong offline input ' + key)
    return file.toString('utf8')
  })
  for (const [index, [, name]] of entries.entries()) {
    const crew = index === 0
    const blocks = []
    const archives = {}
    let pending = []
    let length = 0
    function flush() {
      if (!length) return
      blocks.push(resource(Buffer.concat(pending, length), 'bin'))
      pending = []
      length = 0
    }
    function record(text) {
      const raw = Buffer.from(text, 'base64')
      assert(text.length && raw.toString('base64') === text)
      if (length && length + raw.length > 3_600_000) flush()
      const pad = (3 - (raw.length % 3)) % 3
      const row = [blocks.length, length / 3 * 4, text.length - pad, pad]
      pending.push(raw, Buffer.alloc(pad))
      length += raw.length + pad
      return row
    }
    let page = source[index]
    assert(page.includes('<html lang=') && page.includes('<style>') && page.includes('<script>'))
    // The four hand props for cabin jobs are absent from the standalone
    // roster. Pack its 346 shared parts first and reuse their offsets.
    page = page.replace(archive, (_, tag, text, close) => {
      const id = findId(tag)
      assert(!Object.hasOwn(archives, id))
      if (text.startsWith('{')) {
        const data = JSON.parse(text)
        assert(JSON.stringify(data) === text)
        const people = id === 'rail-figure'
        if (people) {
          assert.equal(blocks.length, 0)
          if (!crew) {
            blocks.push(...shared.blocks)
            for (const [part, value] of Object.entries(shared.data)) assert(data[part] === value)
          }
        }
        const rows = (archives[id] = {})
        for (const [part, value] of Object.entries(data)) {
          rows[part] = people && !crew && Object.hasOwn(shared.rows, part) ? shared.rows[part] : record(value)
        }
        flush()
        if (crew && people) shared = { blocks, rows, data }
      } else {
        archives[id] = record(text)
      }
      return tag + close
    })
    flush()
    assert.equal(Object.keys(archives['rail-figure']).length, crew ? 346 : 350)
    const css = page.match(/<style>([\s\S]*?)<\/style>/)[1]
    // Preload every illustration and font. Going offline after the station
    // opens must never break a later menu, a card export or a cutscene.
    const art = {}
    const template = css.replace(/(data:(?:image\/webp|font\/woff);base64,)([a-zA-Z0-9+/=]+)/g,
      (_, prefix, data) => {
        const code = sha(data).slice(0, 32)
        art[code] = (!crew && shared.art[code]) || record(data)
        return prefix + '__RAIL_IMAGE_' + code + '__'
      })
    flush()
    if (crew) shared.art = art
    else for (const k of Object.keys(shared.art)) assert(k in art)
    const style = resource(template, 'css')
    const js = page.match(/<script>([\s\S]*?)<\/script>/)[1]
    const script = resource(js, 'js')
    const manifest = { crew, script, style, blocks, archives, art }
    assert(!JSON.stringify(manifest).includes('<'))
    page = page
      .replace('<style>' + css + '</style>', '')
      .replace('<html lang=', '<html data-boarding lang=')
      .replace(/<body[^>]*>/, (tag) => tag + panel)
      .replace('<script>' + js + '</script>', () => scripts(manifest))
    write(name, page)
    console.log(name, Buffer.byteLength(page), 'bytes of HTML,', blocks.length, 'data packs,',
      blocks.reduce((sum, b) => sum + b.size, 0), 'packed bytes,', style.size, 'CSS bytes,', script.size, 'JS bytes')
  }
  console.log(output.size, 'independently cacheable assets')
}

// Reverse the transformation. The release SHA covers all of the markup,
// game code, CSS, artwork, models, sound and the included open-source notices.
export function verifyPlay() {
  const files = new Set()
  function asset({path, integrity, size}) {
    assert.match(path, /^\/play\/resources\/[0-9a-f]{32}\.(bin|js|css|woff|webp)$/)
    const data = readFileSync(resolve(root, path.slice(1)))
    assert.equal(path, pathFor(data, path.split('.').at(-1)))
    if (integrity) {
      assert.equal(data.length, size)
      assert.equal('sha256-' + sha(data, 'base64'), integrity)
    }
    files.add(path)
    return data
  }
  let common
  for (const [key, entry] of entries) {
    let html = read(entry)
    const m = JSON.parse(html.match(/<script id="railDelivery" type="application\/json">([^<]+)<\/script>/)[1])
    assert.equal(m.crew, key === 'Crew-80.html')
    const blocks = m.blocks.map((b) => asset(b).toString('base64'))
    if (m.crew) common = m.blocks
    else assert.deepEqual(m.blocks.slice(0, common.length), common)
    const part = ([i, from, length, pad]) => blocks[i].slice(from, from + length) + '='.repeat(pad)
    html = html.replace('<html data-boarding lang=', '<html lang=').replace(panel, '')
    const sheet = asset(m.style).toString('utf8').replace(assetRef, (_, id) => part(m.art[id]))
    // Styles sit immediately after the favicon in both documents.
    html = html.replace(/(<link rel="icon"[^>]*>\s*?\n)([ \t]*)(\n[ \t]*<\/head>)/,
      (_, a, indent, tail) => a + indent + '<style>' + sheet + '</style>' + tail)
    html = html.replace(archive, (_, tag, body, close) => {
      assert.equal(body, '')
      const rows = m.archives[findId(tag)]
      const text = Array.isArray(rows) ? part(rows) :
        JSON.stringify(Object.fromEntries(Object.entries(rows).map(([k, row]) => [k, part(row)])))
      return tag + text + close
    })
    html = html.replace(scripts(m), () => '<script>' + asset(m.script).toString('utf8') + '</script>')
    assert.equal(sha(html), hashes[key], 'Offline file not reproduced exactly: ' + key)
    console.log('OK: reconstructed', key, Buffer.byteLength(html), hashes[key])
  }
  for (const file of readdirSync(resolve(root, folder))) {
    assert(files.has('/' + folder + '/' + file), 'Unreferenced asset ' + file)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2]
  if (dir) {
    assert(existsSync(dir))
    prepare(resolve(dir))
  }
  verifyPlay()
}
