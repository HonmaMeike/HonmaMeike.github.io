// Online delivery only. Load the assets shared by the game and the standalone
// roster. The verified script gets the exact inline data from the release ZIP.
;(() => {
  const manifest = JSON.parse(document.querySelector('#railDelivery').textContent)
  const view = document.getElementById('railBoarding')
  const status = view.querySelector('#railStatus')
  if (manifest.crew) {
    view.querySelector('strong').textContent = '乘务图鉴'
    view.style.setProperty('--rail-land', "url('/media/gallery/light-platform.jpg')")
    view.style.setProperty('--rail-focus', 'center')
    view.style.setProperty('--rail-photo', "url('/play/portraits/front/13.webp')")
    const who = location.hash.match(/^#(?:compare|figure)-([1-9]|[1-7][0-9]|80)$/)
    if (who) view.style.setProperty('--rail-photo', "url('/play/portraits/front/" + who[1].padStart(2, '0') + ".webp')")
  } else {
    document.title = '末日列车 · 鸣钟归航'
  }
  const retry = view.querySelector('#railRetry')
  const progress = view.querySelector('progress')
  const percent = view.querySelector('output')
  const html = document.documentElement
  const { blocks, archives, script, style } = manifest
  const total = blocks.reduce((n, b) => n + b.size, 0)
  const data = []
  let received = 0
  let prepared = false
  let template
  let busy = false
  let tries = 0

  // Converting a whole pack once avoids per-vertex base64 work. Every record
  // starts at a multiple of three bytes. Restore the stripped '=' suffixes.
  function encoded(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onerror = reader.onabort = reject
      reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1))
      reader.readAsDataURL(blob)
    })
  }
  function part([i, from, count, pad]) {
    return data[i].slice(from, from + count) + '='.repeat(pad)
  }
  async function load(i) {
    const block = blocks[i]
    const response = await fetch(block.path, {
      integrity: block.integrity,
      credentials: 'same-origin',
      cache: tries > 1 ? 'reload' : 'default',
    })
    if (!response.ok) throw Error('Resource unavailable')
    const blob = await response.blob()
    if (blob.size !== block.size) throw Error('Incomplete resource')
    data[i] = await encoded(blob)
    received += blob.size
    progress.value = Math.floor((received / total) * 100)
    percent.textContent = progress.value + '%'
  }
  async function prepare() {
    let next = 0
    async function worker() {
      while (next < blocks.length) {
        const i = next++
        if (data[i]) continue
        await load(i)
      }
    }
    const workers = await Promise.allSettled(Array.from({ length: Math.min(blocks.length, 4) }, worker))
    if (workers.some((w) => w.status === 'rejected') || received !== total) throw Error('Incomplete download')
    for (const [id, rows] of Object.entries(archives)) {
      document.getElementById(id).textContent = Array.isArray(rows)
        ? part(rows)
        : JSON.stringify(Object.fromEntries(Object.entries(rows).map(([k, value]) => [k, part(value)])))
    }
    const rules = document.createElement('style')
    rules.textContent = template.replace(/__RAIL_IMAGE_([a-f0-9]{32})__/g, (_, id) => part(manifest.art[id]))
    document.head.append(rules)
    prepared = true
    data.length = 0
    template = null
  }
  function launch() {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script')
      el.integrity = script.integrity
      el.crossOrigin = 'anonymous'
      el.src = script.path
      el.onload = resolve
      el.onerror = () => {
        el.remove()
        reject(Error('Resource unavailable'))
      }
      document.head.append(el)
    })
  }
  async function start() {
    if (busy) return
    busy = true
    tries++
    retry.hidden = true
    status.textContent = manifest.crew ? '载入乘客手办' : '载入列车、乘客和声音'
    try {
      if (!prepared) {
        if (!template) {
          const css = await fetch(style.path, { integrity: style.integrity, cache: tries > 1 ? 'reload' : 'default' })
          if (!css.ok) throw Error('Style unavailable')
          template = await css.text()
        }
        await prepare()
      }
      status.textContent = manifest.crew ? '正在打开图鉴…' : '正在进入车站…'
      html.removeAttribute('data-boarding')
      await launch()
      view.remove()
      document.getElementById('railDelivery').remove()
    } catch {
      html.setAttribute('data-boarding', '')
      status.textContent = navigator.onLine ? '部分资源未能加载，请重试' : '连接已断开，请联网重试'
      busy = false
      retry.hidden = false
      retry.focus({ preventScroll: true })
    }
  }
  retry.addEventListener('click', start)
  start()
})()
