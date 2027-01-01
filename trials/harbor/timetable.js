/* Page-local planning tool. No save access, uploads or random rolls. */
'use strict'
;(() => {
  const el = (id) => document.getElementById(id)
  const names = ['原装星火号', '开局一键升级', '已强化的值守车']
  const policies = { early: '稳妥', watch: '应变', all: '全员' }
  const number = (n) => n.toLocaleString('zh-CN')
  const fields = el('inputs')
  const people = Array.from({ length: 3 }, () => {
    const row = document.createElement('div')
    row.className = 'group'
    for (let i = 0; i < 20; i++) row.append(document.createElement('span'))
    el('crowd').append(row)
    return row
  })
  function recalculate() {
    const level = archive.levels[el('sea').selectedIndex]
    const hp = el('hp').valueAsNumber
    const policy = fields.elements.policy.value
    const power = el('power').valueAsNumber
    const first = el('bonus').checked
    el('percent').textContent = hp + '%'
    el('ticket-name').textContent = level.name + '　/　' + policies[policy]
    const valid = el('power').validity.valid && Number.isFinite(power)
    for (const btn of el('presets').querySelectorAll('button')) {
      btn.setAttribute('aria-pressed', String(valid && +btn.value === power))
    }
    const target = power < level.second || hp < 45 ? 20 : power < level.power || hp <= 60 ? 40 : 60
    const total = valid ? { early: 20, watch: target, all: 60 }[policy] : 0
    const awards = total ? level.awards[Number(first)][total / 20 - 1] : null
    el('people').textContent = total || '—'
    for (const key of ['coins', 'stars', 'alloy']) el(key).textContent = awards ? number(awards[key]) : '—'
    for (const [i, row] of people.entries()) row.classList.toggle('on', total > i * 20)
    let reason
    if (!valid) reason = '请输入 0 到 999,999,999 之间的整数秒伤。'
    else if (policy === 'early') reason = '按稳妥方案，首批 20 人上车就走。下一趟会优先接应还在等待的人。'
    else if (policy === 'all' && target < 60)
      reason = '「全员」会鸣笛增援。按当前车况，「应变」会在接回 ' + target + ' 人时撤离。'
    else if (policy === 'all' || target === 60)
      reason = '等到 40 人时鸣笛。接齐最后一批人，还要守住返程和钟楼决战。'
    else if (hp < 45) reason = '耐久低于 45%，先护送这一批回家。还能抢修的话，修好再看。'
    else if (power < level.second)
      reason = '全车秒伤到 ' + number(level.second) + '，耐久至少 45%，列车长才会再等一批。'
    else if (hp <= 60 && power >= level.power)
      reason = '火力够了。鸣笛前先把车体耐久修到 60% 以上，再看能不能等到最后。'
    else
      reason =
        '接满 40 人就走。要让列车长等到 60 人，需要秒伤至少 ' + number(level.power) + '，耐久超过 60%。'
    el('explain').textContent = reason
    el('warning').textContent =
      level.name +
      '满载建议秒伤 ' +
      number(level.power) +
      '。鸣笛会再引来 ' +
      number(level.extra) +
      ' 名追兵。'
  }
  fields.addEventListener('input', recalculate)
  fields.addEventListener('change', recalculate)
  fields.addEventListener('submit', (event) => event.preventDefault())
  for (const btn of el('presets').querySelectorAll('button'))
    btn.addEventListener('click', () => {
      el('power').value = btn.value
      recalculate()
    })
  function risk() {
    el('rescues').innerHTML = archive.trials[el('steps').value]
      .map(
        ([dps, full, boarded, safer], i) =>
          `<div class="risk"><span>${names[i]} · ${dps}</span><b>${full} / 16</b>
      <div class="meter" aria-hidden="true"><span style="width:${(full / 16) * 100}%"></span></div>
      <small>应变选择接回 ${boarded} 人，成功 ${safer} 趟</small></div>`,
      )
      .join('')
  }
  el('steps').addEventListener('change', risk)
  const palettes = ['#6f4a77', '#bc3714', '#10639a']
  const plans = ['原装 · 不升级', '默认 · 战败整备', '开局配装']
  const sample = el('sample'),
    count = archive.samples.length
  for (let i = 0; i < count; i++)
    sample.add(new Option(String(i + 1).padStart(2, '0') + ' / ' + count, String(i)))
  const y = (n) => 256 - 13.2 * n
  const x = (n) => 43 + 32.4 * (n - 1)
  const maxOf = (r, t) => Math.max(0, ...r.slice(0, t))
  function chart() {
    const r = archive.samples[sample.selectedIndex],
      t = el('trip').valueAsNumber
    el('number').textContent = t
    const grid = [0, 5, 10, 15].map(
      (n) => `<path d="M38 ${y(n)} H804" stroke="#dec7aa" />
        <text fill="#6c4a52" text-anchor="end" x="31" y="${y(n) + 7}">${n}</text>`,
    )
    for (const n of [1, 6, 12, 18, 24])
      grid.push(`<text fill="#6c4a52" x="${x(n)}" y="285" text-anchor="middle">${n}</text>`)
    const lines = r.map((a, index) => {
      const d = a.map((v, i) => (i ? 'L' : 'M') + x(i + 1) + ' ' + y(maxOf(a, i + 1))).join(' ')
      return `<path fill="none" stroke="${palettes[index]}" stroke-linejoin="round" stroke-linecap="round" stroke-width="${[11, 7, 4][index]}" d="${d}"/>`
    })
    const markers = r.map(
      (a, index) =>
        `<circle cx="${x(t)}" cy="${y(maxOf(a, t))}" r="${[11, 8, 5][index]}" stroke="#fff8e8" stroke-width="2" fill="${palettes[index]}"/>`,
    )
    el('history').innerHTML =
      `<g font-size="24">${grid.join('')}</g>${lines.join('')}<rect x="${x(t)}" y="8" width="${804 - x(t)}" height="257" fill="#fff8e8" opacity=".65"/>
       <path stroke="#44283a" stroke-width="2" stroke-dasharray="5,5" d="M${x(t)} 12V264"/>${markers.join('')}`
    el('table').innerHTML = r
      .map((a, i) => {
        const result = a[t - 1]
        return `<div class="run" style="--color:${palettes[i]}"><b>${plans[i]}</b><h3>最远 ${maxOf(a, t)} 站</h3>
        <p>本趟第 ${Math.abs(result)} 站 · ${result < 0 ? '战败' : '胜利'}</p></div>`
      })
      .join('')
  }
  el('trip').addEventListener('input', chart)
  sample.addEventListener('change', chart)
  for (const [k, delta] of [
    ['prev', -1],
    ['next', 1],
  ])
    el(k).addEventListener('click', () => {
      sample.selectedIndex = (sample.selectedIndex + delta + count) % count
      chart()
    })
  el('endstat').innerHTML = archive.waves
    .map(
      ([waves, kills], i) =>
        `<div><dt>${i ? '满编车' : '原装车'}</dt><dd>通过 ${waves} 波　击破 ${number(kills)}</dd></div>`,
    )
    .join('')
  const jump = el('jumpStage')
  const setupLabels = ['原装车', '只花铆币升级', '赠券配装后升级']
  function lamps(bits) {
    const lit = bits.split('').filter((v) => v === '1').length
    const bulbs = Array.from(bits, (bit) => (bit === '1' ? '<i class="lit"></i>' : '<i></i>')).join('')
    return `<div role="cell" class="jumpTally"><div class="lamps" aria-hidden="true">${bulbs}</div><output>${lit} / 16</output></div>`
  }
  function tripBoard() {
    const rows = archive.direct[jump.value]
    const board = rows
      .map(
        ([old, now], i) =>
          `<div role="row" class="jumpRow"><b role="rowheader">${setupLabels[i]}</b>${lamps(old)}${lamps(now)}</div>`,
      )
      .join('')
    const tip =
      jump.value === '5'
        ? '试试「编组 → 一键升级」。初始铆币就够，不用先抽装备。'
        : jump.value === '8' || jump.value === '10' || jump.value === 't2'
          ? '先用赠券抽车厢、炮塔各五次，再点「一键最佳配装」。'
          : jump.value === '1' || jump.value === '3' || jump.value === 't1'
            ? '原装车就能出发，先练习集火和主炮时机。'
            : '这批新车都没守住。试试先巡航攒经验和铆币，再来挑战。'
    el('jumpBoard').innerHTML =
      `<div role="row" class="jumpRow jumpHeader"><b role="columnheader">首趟出车</b><b role="columnheader">1.9.0 到站</b><b role="columnheader">2.0.0 到站</b></div>${board}`
    el('jumpTip').textContent = tip
  }
  jump.addEventListener('change', tripBoard)
  for (const [id, step] of [
    ['jumpPrev', -1],
    ['jumpNext', 1],
  ])
    el(id).addEventListener('click', () => {
      jump.selectedIndex = (jump.selectedIndex + step + jump.length) % jump.length
      tripBoard()
    })
  // The bars are recorded outcomes of the same 16 starts for every plan.
  // Timing changes only the manual group. No local save or network is used.
  const salvoKeys = Array.from(el('salvoChart').querySelectorAll('button'))
  function salvoBoard() {
    const stage = el('salvoStage').value
    const runs = archive.salvo[stage][el('salvoTrain').selectedIndex]
    const pace = el('salvoClock').checked ? 'varied' : 'fixed'
    for (const button of salvoKeys) {
      if (!button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', 'false')
      const auto = button.value === 'auto'
      const [count, first, last] = auto ? [runs.auto] : runs[button.value][pace]
      const stamp = auto ? '自动' : button.value + ' 秒'
      const label = auto ? '自动战斗' : '最早第 ' + stamp + '开炮'
      button.setAttribute('aria-label', label + '，16 趟到站 ' + count + ' 趟')
      button.innerHTML = `<b>${count}</b><span><i style="height:${count * 100 / 16}%"></i></span>${stamp}`
      if (button.getAttribute('aria-pressed') !== 'true') continue
      el('salvoCount').textContent = label + '　·　' + count + ' / 16 趟到站'
      const when = first === last ? first : first + ' 至 ' + last
      el('salvoNote').textContent = auto
        ? '自动组的开炮和抢修时机由列车长决定，反应速度不会影响这组结果。'
        : '第一炮实际发射于第 ' + when + ' 秒。' +
          (stage === '10'
            ? '这批新车都没到站，试试开局赠券配装。'
            : stage === '8'
              ? '同样的操作，切换到另一种编组看差别。'
              : '主炮开火时锁定目标，晚进场的敌人不会被这一炮命中。')
    }
  }
  for (const key of salvoKeys)
    key.addEventListener('click', () => {
      for (const b of salvoKeys) b.setAttribute('aria-pressed', String(b === key))
      salvoBoard()
    })
  for (const id of ['salvoStage', 'salvoTrain', 'salvoClock']) el(id).addEventListener('change', salvoBoard)
  function refresh() {
    salvoBoard()
    tripBoard()
    recalculate()
    risk()
    chart()
  }
  refresh()
  window.addEventListener('pageshow', refresh)
})()
