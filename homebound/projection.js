(() => {
  'use strict'
  const find = selector => document.querySelector(selector)
  const all = selector => Array.from(document.querySelectorAll(selector))
  const root = document.documentElement
  const movie = find('#movie')
  const opener = find('#project')
  const lang = find('#language')
  const subtitle = find('#subtitle')
  const chapters = all('[data-frame]')
  const scrubber = find('.track')
  const feedback = find('#feedback')
  const manual = find('#manual')
  const params = new URL(location.href).searchParams
  const labels = all('[data-en],[data-label]').map(node => ({
    node, attr: node.hasAttribute('data-label'), zh: node.getAttribute('aria-label') || node.textContent,
    en: node.dataset.label || node.dataset.en
  }))
  let language
  try { language = localStorage.getItem('hm-studio-language') } catch {}
  let english = (params.get('lang') || language) === 'en'
  let pending = null
  let desiredCaption = english ? 'en' : 'off'
  const read = (zh, en) => english ? en : zh
  const title = () => read('带他们回家 · 《末日列车》游戏宣传片', 'Homebound · Last Train trailer')
  const getLink = () => {
    const u = new URL(location.pathname, location.href)
    u.searchParams.set('lang', english ? 'en' : 'zh-CN')
    return u
  }
  function syncLink() {
    try { history.replaceState(null, '', getLink()) } catch {}
    feedback.hidden = manual.hidden = true
  }
  function localize() {
    root.lang = english ? 'en' : 'zh-CN'
    lang.lang = english ? 'zh-CN' : 'en'
    lang.textContent = english ? '中文' : 'EN'
    lang.setAttribute('aria-label', english ? '切换到中文' : 'View in English')
    document.title = title() + ' | HonmaMeike Studio'
    for (const entry of labels) {
      let value = english ? entry.en : entry.zh
      if (entry.attr) entry.node.setAttribute('aria-label', value)
      else entry.node.textContent = value
    }
    syncLink()
  }
  function captions() {
    for (const track of movie.textTracks) {
      const next = track.language === desiredCaption ? 'showing' : 'disabled'
      if (track.mode !== next) track.mode = next
    }
    subtitle.value = desiredCaption
  }
  lang.addEventListener('click', () => {
    english = !english
    desiredCaption = english ? 'en' : 'zh-CN'
    try { localStorage.setItem('hm-studio-language', english ? 'en' : 'zh-CN') } catch {}
    localize()
    captions()
  })
  subtitle.addEventListener('change', () => {
    desiredCaption = subtitle.value
    captions()
  })
  movie.textTracks.addEventListener('change', () => {
    if (movie.readyState === 0) return
    const active = Array.from(movie.textTracks).find(t => t.mode === 'showing')
    desiredCaption = active?.language || 'off'
    subtitle.value = desiredCaption
  })

  function updatePosition() {
    const seconds = pending ?? movie.currentTime
    const t = Math.round(seconds * 24)
    let current = chapters[0]
    for (const node of chapters) {
      if (Number(node.dataset.frame) <= t) current = node
      node.removeAttribute('aria-current')
    }
    current.setAttribute('aria-current', 'true')
    const index = chapters.indexOf(current)
    const next = chapters[index + 1]
    const f = Number(current.dataset.frame)
    const at = button => button.offsetLeft + (button === chapters.at(-1) ? button.offsetWidth - 5 : button === chapters[0] ? 5 : (innerWidth <= 680 ? button.offsetWidth / 2 : 5))
    const x = at(current)
    const progress = next ? Math.max(0, (t - f) / (Number(next.dataset.frame) - f)) : 1
    const end = next ? at(next) : scrubber.clientWidth
    scrubber.style.setProperty('--head', Math.min(scrubber.clientWidth, x + (end - x) * progress) + 'px')
  }
  function begin() {
    find('#problem').hidden = true
    if (!movie.hasAttribute('src') || movie.error) {
      movie.src = find('#direct').getAttribute('href')
      movie.load()
    }
    movie.controls = true
    opener.hidden = true
    movie.play().catch(error => {
      if (error.name === 'AbortError') return
      opener.hidden = false
      movie.controls = false
      if (error.name !== 'NotAllowedError') find('#problem').hidden = false
    })
  }
  function cue(time) {
    const at = Math.min(53.2, Math.max(0, time))
    if (movie.readyState >= 1) {
      pending = null
      movie.currentTime = at
    } else {
      pending = at
    }
    updatePosition()
  }
  movie.addEventListener('loadedmetadata', () => {
    if (pending !== null) cue(pending)
    captions()
  })
  movie.addEventListener('error', () => {
    if (!movie.error || !movie.hasAttribute('src')) return
    pending = null
    find('#problem').hidden = false
    opener.hidden = false
    movie.controls = false
  })
  movie.addEventListener('timeupdate', updatePosition)
  movie.addEventListener('ended', () => {
    movie.controls = false
    opener.hidden = false
    movie.preload = 'none'
    movie.removeAttribute('src')
    movie.load()
    updatePosition()
  })
  window.addEventListener('resize', updatePosition)
  opener.addEventListener('click', () => {
    begin()
    movie.focus({preventScroll:true})
  })
  for (const button of chapters) button.addEventListener('click', () => {
    cue(Number(button.dataset.frame) / 24)
    begin()
  })
  find('#copy').addEventListener('click', async () => {
    const u = String(getLink())
    try {
      await navigator.clipboard.writeText(u)
      feedback.textContent = read('已复制宣传片链接', 'Trailer link copied')
    } catch {
      manual.value = u
      manual.hidden = false
      manual.focus()
      manual.select()
      feedback.textContent = read('长按或用键盘复制下方链接', 'Select and copy this link')
    }
    feedback.hidden = false
  })
  movie.controls = false
  opener.hidden = false
  localize()
  captions()
  updatePosition()
})()
