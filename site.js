'use strict';

// Navigation and UI language are independent of the game's own save.
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const header = $('.site-header');
const menu = $('#menu');
const language = $('#language');
const locales = $('#locales');
const nav = all('#nav a');
const zhTitle = document.title;
let english = false;
let statusTimeout;
const say = (zh, en) => english ? en : zh;
function notify(zh, en) {
  $('#status').textContent = say(zh, en);
  clearTimeout(statusTimeout);
  statusTimeout = setTimeout(() => { $('#status').textContent = ''; }, 3200);
}

function toggleMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
function toggleLanguages(open) {
  locales.hidden = !open;
  language.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', event => {
  toggleMenu(!header.classList.contains('open'));
  if (event.detail === 0 && header.classList.contains('open')) nav[0].focus();
});
language.addEventListener('click', () => toggleLanguages(locales.hidden));
document.addEventListener('click', event => {
  if (!event.target.closest('#menu')) toggleMenu(false);
  if (!event.target.closest('.languages')) toggleLanguages(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) toggleMenu(false);
  if (!$('.languages').contains(event.relatedTarget)) toggleLanguages(false);
});
const narrow = matchMedia('(max-width:990px)');
narrow.addEventListener('change', () => toggleMenu(false));

function updateNav() {
  header.classList.toggle('stuck', scrollY > 26);
  const cutoff = Math.max(innerHeight * .36, header.offsetHeight + 15);
  let active = nav[0];
  for (const link of nav) if ($(link.hash).getBoundingClientRect().top <= cutoff) active = link;
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) active = nav.at(-1);
  for (const a of nav) {
    if (a === active) { if (!a.hasAttribute('aria-current')) a.setAttribute('aria-current','page'); }
    else if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
  }
}
let navFrame=0;
function queueNav(){
  if(navFrame)return;
  navFrame=requestAnimationFrame(()=>{navFrame=0;updateNav()});
}
addEventListener('scroll', queueNav, {passive:true});
addEventListener('resize', updateNav);
addEventListener('pageshow', updateNav);

// No timer advances the cover or changes the player's reading position.
const covers = all('.landscape');
const taglines = [
  ['载着最后的希望，驶向下一个黎明。', 'Carry hope into the next dawn.'],
  ['当双轨交汇，守住身后的每节车厢。', 'Side by side. Defend every car.'],
  ['只要餐车的灯还亮着，这里就是家。', 'A warm meal. A home on rails.'],
  ['六点零二分，第一班车准时过桥。', 'At 6:02, the first train crossed the bridge.'],
];
let slide = 0;
let pending = 0;
const padded = number => String(number).padStart(2, '0');
function paintSlide() {
  covers.forEach((cover,i) => cover.classList.toggle('chosen',i === slide));
  all('[data-slide]').forEach((button, i) => button.setAttribute('aria-pressed', String(i === slide)));
  $('#slide-no').textContent = padded(slide+1);
  $('.counter i').style.transform = 'translateX(' + slide*100 + '%)';
  $('#motto').textContent = say(...taglines[slide]);
}
async function goToSlide(next) {
  const index = pending = (next + covers.length) % covers.length;
  const cover = covers[index];
  if (index === slide) return;
  if (!cover.complete || !cover.naturalWidth) {
    const name = cover.dataset.art;
    if (name && (!cover.hasAttribute('src') || (cover.complete && !cover.naturalWidth))) {
      cover.srcset = 'media/scene/' + name + '-1080.webp 1080w, media/scene/' + name + '.webp 1672w';
      cover.src = 'media/scene/' + name + '.webp';
    }
    try { await cover.decode(); }
    catch {
      if (pending === index) {
        pending = slide;
        notify('画面加载失败，请稍后重试。','Could not load artwork. Please retry.');
      }
      return;
    }
  }
  if (index !== pending) return;
  slide = index;
  paintSlide();
}
all('[data-hero-step]').forEach(button => {
  button.addEventListener('click', () => goToSlide(pending + Number(button.dataset.heroStep)));
});
all('[data-slide]').forEach(button => {
  button.addEventListener('click', () => goToSlide(Number(button.dataset.slide)));
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const sparks = $('.sparks');
  for (let i=0; i<16; i++) {
    const spark = document.createElement('i');
    spark.style.left = ((i*47) % 92) + '%';
    spark.style.top = (49 + ((i*31) % 56)) + '%';
    spark.style.setProperty('--size', (2 + (i*17)%7) + 'px');
    spark.style.setProperty('--duration', (6 + (i*5)%7) + 's');
    spark.style.setProperty('--delay', (-i*.93) + 's');
    sparks.append(spark);
  }
}

// Both views of the screenshots share a single current image.
const gallery = [
  ['bell-toll.jpg', '打断噬钟者的钟声', 'Silence the bell'],
  ['bell-orders.jpg', '旧港的求救信号', 'Distress call from the old harbor'],
  ['bell-engine5.jpg', '蜂后号化身空中母舰', 'Queen Bee takes flight'],
  ['bell-electricity.jpg', '灯塔还是岸炮', 'Lighthouse or shore battery'],
  ['bell-quay.jpg', '在旧港停车布防', 'Hold the platform'],
  ['bell-last-call.jpg', '再等二十人', 'Twenty more aboard'],
  ['bell-convoy.jpg', '岸炮掩护撤离', 'Fire support from shore'],
  ['bell-echo.jpg', '三枚钟面，只有一颗真心', 'Three faces, one heart'],
  ['bell-storm.jpg', '躲开最后的巨浪', 'Outrun the wave'],
  ['bell-home.jpg', '六十人平安抵达', 'All sixty made it home'],
  ['light-platform.jpg', '夕阳下的站台', 'Last light at the station'],
  ['light-xiyue.jpg', '汐月的水手帽', 'Xiyue’s sailor cap'],
  ['light-qiaohe.jpg', '乔禾的小搭档', 'Qiaohe’s little helper'],
  ['light-luolan.jpg', '洛蓝的萨克斯', 'Luolan’s saxophone'],
  ['light-zhuang.jpg', '庄伯的燕尾服', 'The conductor’s coat'],
  ['light-xingyu.jpg', '杏宇掌心的行星', 'Xingyu’s planet'],
  ['light-zhaoge.jpg', '朝歌与金凤', 'The golden phoenix'],
  ['light-pair.jpg', '出发前的合影', 'One last photo'],
  ['fate-signals.jpg', '信号灯下的选择', 'Choose a line'],
  ['fate-turn.jpg', '开进极寒冻土', 'Into the ice'],
  ['fate-fusion.jpg', '两张战术的组合', 'Pair two tactics'],
  ['fate-merge.jpg', '灭世陨星', 'Starfall'],
  ['fate-furnace.jpg', '熔炉暴君', 'Furnace Tyrant'],
  ['fate-disrupt.jpg', '打断冰晶利维坦', 'Interrupt the Leviathan'],
  ['fate-arsenal.jpg', '废弃军火库', 'Abandoned arsenal'],
  ['fate-thunder.jpg', '雷霆主宰', 'Storm Sovereign'],
  ['fate-decay.jpg', '腐朽之神', 'God of Decay'],
  ['fate-whale.jpg', '虚空巨鲸', 'Void Whale'],
  ['fate-break.jpg', '巨潮中突破万杀', '10,000 in the horde'],
  ['fate-last.jpg', '永夜君王的终夜', 'The final phase'],
  ['fate-reward.jpg', '第 30 波撤离', 'Cash out after wave 30'],
  ['fate-report.jpg', '每节车厢的贡献', 'Damage by car'],
  ['infinity-core.jpg','打断蚀日母体','Interrupt Eclipse'],
  ['infinity-cast.jpg','战术三选一','Pick a tactic'],
  ['infinity-rush.jpg','雪地鸣笛','A horn in the snow'],
  ['infinity-signal.jpg','首领降临','Eclipse arrives'],
  ['infinity-ten.jpg','突破万杀','Beyond 10,000'],
  ['infinity-home.jpg','战利品入库','Bring the loot home'],
  ['coach-welcome','跟汐月出发','First departure'],
  ['coach-book','实操选课','Choose a lesson'],
  ['coach-engine','升级车头','Engine upgrade'],
  ['coach-first-shot','手动开炮','Fire the main gun'],
  ['coach-jump','自由选关','Choose a stage'],
  ['coach-arrival','首通记录','First clear'],
  ['tide-railbreaker','断轨巨神','The Railbreaker'],
  ['tide-order','狂潮出击','Evacuation order'],
  ['tide-field','怪物图鉴','Field guide'],
  ['tide-swarm','天灾降临','The horde'],
  ['tide-flank','侧翼围攻','Flank attack'],
  ['tide-missiles','导弹齐射','Missile barrage'],
  ['tide-core','反应堆暴走','Reactor overload'],
  ['tide-arrival','突破狂潮','Raid cleared'],
  ['revival-yard','晨钟高架通车','Dawn Bell Viaduct'],
  ['revival-table','转动轨道','Track puzzle'],
  ['revival-map','专线行程','Express route'],
  ['revival-launch','星火号出发','Spark departs'],
  ['revival-guard','工务车护盾','Freight shield'],
  ['revival-polar','极光天堑','Aurora Crossing'],
  ['revival-canopy','云冠栈道','Canopy Trestle'],
  ['revival-album','十五枚印章','Fifteen stamps'],
  ['meridian-atlas','五境总览','Five lands'],
  ['meridian-net','全线图','Railway map'],
  ['meridian-ice','霜冠山脊','Frostcrest Ridge'],
  ['meridian-post','雪宁的手记','Xuening’s notes'],
  ['meridian-station','中央车站','Central Station'],
  ['meridian-cruise','雪线巡航','On the snow line'],
  ['meridian-chase','双车追猎','Parallel pursuit'],
  ['meridian-peak','巅峰争霸','Peak League'],
  ['meridian-boss','环轨世界 BOSS','Ring boss'],
  ['meridian-score','战斗结算','Battle results'],
  ['meridian-radio','招募广播台','Radio desk'],
  ['meridian-arrival','钟楼站进站','Clock tower arrival'],
  ['meridian-tickets','星火号车票','Ember tickets'],
  ['meridian-guest','日冕车票','Sunburst ticket'],
  ['meridian-crew','乘务排班','Crew assignments'],
  ['meridian-assembly','列车编组','Train formation'],
  ['meridian-garage','整备车库','Roundhouse'],
  ['meridian-index','车辆一览','Vehicle index'],
  ['meridian-forecast','升级预览','Upgrade preview'],
  ['meridian-lounge','乘客宿舍','Crew quarters'],
  ['meridian-sunset','日落橙 · 界面配色','Sunset controls'],
  ['meridian-orchid','紫晶 · 招募','Orchid recruitment'],
  ['meridian-carbon','炭黑 · 巡航','Charcoal cruise'],
  ['meridian-guide','巨兽拆解','Giant inspection'],
];
let shot = 0;
const picker = $('#shot-picker');
if(picker)picker.addEventListener('change',()=>showShot(Number(picker.value)-shot));
function updatePicker(){
  if(!picker)return;
  const choices=gallery.map((item,i)=>new Option(padded(i+1)+'  ·  '+say(item[1],item[2]),String(i)));
  picker.replaceChildren(...choices);
  picker.value=String(shot);
}
const viewer = $('#viewer');
function showShot(delta=0) {
  shot = (shot + delta + gallery.length) % gallery.length;
  if(picker)picker.value=String(shot);
  const [file, zh, en] = gallery[shot];
  const caption = say(zh, en);
  const src = 'media/gallery/' + (file.endsWith('.jpg') ? file : file + '.webp');
  for (const img of all('.game-shot')) {
    if (viewer.contains(img) && !viewer.open) continue;
    if (img.getAttribute('src') !== src) img.src = src;
    img.alt = caption;
  }
  all('.caption').forEach(el => { el.textContent = caption; });
  all('.image-num').forEach(el => { el.textContent = padded(shot+1) + ' / ' + padded(gallery.length); });
}
all('[data-shot]').forEach(button => {
  button.addEventListener('click', () => showShot(Number(button.dataset.shot)));
});

function swipe(element, move) {
  let start;
  element.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  element.addEventListener('touchcancel', () => { start = null; }, {passive:true});
  element.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 46 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      if (event.cancelable) event.preventDefault();
      move(dx > 0 ? -1 : 1);
    }
  }, {passive:false});
}
swipe($('.hero'), step => goToSlide(pending + step));
all('.shot, #viewer .game-shot').forEach(element => swipe(element, showShot));

// Sound is opt-in for this visit. The trailer and sound effects each get a clear audio channel.
const theme = $('#theme');
const sound = $('#sound');
const film = $('#film');
const boarding = $('#boarding');
const boardingTour = $('#boarding-tour');
const light = $('#light');
const lightTour = $('#light-tour');
const infinity = $('#infinity');
const infinityTour = $('#infinity-tour');
const coach = $('#coach');
const coachTour = $('#coach-tour');
const tide = $('#tide');
const tideTour = $('#tide-tour');
const revival = $('#revival');
const railTour = $('#rail-tour');
const roundhouse = $('#roundhouse');
const garageTour = $('#garage-tour');
const trailer = $('#trailer');
const listening = $('#listen');
// The chapter times are the same edit points as the downloadable MP4.
// Keep native pause, fullscreen and language controls in sync with the bar.
const chapters = $('#film-chapter');
function showScene() {
  const current = Array.from(chapters.options).filter(option => Number(option.value) <= trailer.currentTime).pop();
  if (current && !current.selected) current.selected = true;
}
// Some local servers cannot seek. They still get a live scene index.
function updateSceneAccess() {
  const ranges = trailer.seekable;
  const last = Number(chapters.lastElementChild.value);
  chapters.disabled = !(ranges.length === 1 && ranges.start(0) <= 0 && ranges.end(0) > last);
}
chapters.addEventListener('change', () => {
  updateSceneAccess();
  if (chapters.disabled) return showScene();
  // Seek just inside the first frame so a paused cut has a single subtitle.
  trailer.currentTime = Number(chapters.value) + 0.012;
});
chapters.addEventListener('blur', showScene);
for (const event of ['loadedmetadata','progress','canplay','durationchange','emptied']) {
  trailer.addEventListener(event, updateSceneAccess);
}
trailer.addEventListener('loadedmetadata', showScene);
trailer.addEventListener('timeupdate', () => {
  if (document.activeElement !== chapters) showScene();
});
trailer.addEventListener('seeked', showScene);
function setupCaptions(video, captionMenu) {
  const captionFiles = [...video.querySelectorAll('track')];
  function readCaptions() {
    const selected = Array.from(video.textTracks).find(track => track.mode === 'showing');
    const code = selected?.language?.toLowerCase() || '';
    captionMenu.value = code.startsWith('zh') ? 'zh-CN' : code.startsWith('en') ? 'en' : '';
  }
  captionMenu.addEventListener('change', () => {
    const active = captionFiles.find(file => file.srclang === captionMenu.value);
    for (const track of video.textTracks) {
      if (track.kind === 'subtitles' || track.kind === 'captions') {
        track.mode = active?.track === track ? 'showing' : 'disabled';
      }
    }
  });
  video.textTracks.addEventListener('change', readCaptions);
  for (const track of captionFiles) {
    track.addEventListener('error', () => {
      track.track.mode = 'disabled';
      readCaptions();
      notify('字幕加载失败，仍可继续播放。', 'Subtitles unavailable. Playback can continue.');
    });
  }
}
setupCaptions(trailer, $('#film-captions'));
setupCaptions(boardingTour, $('#boarding-captions'));
setupCaptions(lightTour, $('#light-captions'));
setupCaptions(infinityTour, $('#infinity-captions'));
setupCaptions(coachTour, $('#coach-captions'));
setupCaptions(tideTour, $('#tide-captions'));
setupCaptions(railTour, $('#rail-captions'));
setupCaptions(garageTour, $('#garage-captions'));


const reel = $('#reel');
const cues = all('[data-cue]');
function showCue() {
  const current = cues.filter(item => Number(item.dataset.cue) <= reel.currentTime).pop();
  for (const item of cues) {
    if (current === item && !reel.ended) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  }
}
// Some static servers ignore byte ranges. A local blob lets the native
// controls seek to each cannon even on those hosts. Fetch only on request.
const directReel = reel.src;
let reelData, playRequest = 0;
const scores = all('.bell-music audio');
for (const player of [reel, ...scores]) {
  player.addEventListener('play', () => {
    if (player.paused) return;
    if (document.hidden || !listening.open) { player.pause(); return; }
    if (player !== reel) {
      // A delayed sound-effects fetch must not restart over the selected music.
      playRequest++;
      reel.removeAttribute('aria-busy');
    }
    for (const other of [reel, ...scores]) if (player !== other) other.pause();
  });
}
async function loadReel() {
  if (!/^https?:$/.test(location.protocol)) return directReel;
  try {
    const response = await fetch(directReel);
    if (!response.ok) throw Error(response.status);
    return URL.createObjectURL(await response.blob());
  } catch {
    reelData = undefined;
    return directReel;
  }
}
async function playCue(seconds) {
  const request = ++playRequest;
  reel.setAttribute('aria-busy','true');
  const source = await (reelData ||= loadReel());
  if (request !== playRequest) return;
  reel.removeAttribute('aria-busy');
  if (!listening.open || document.hidden) return;
  if (reel.src !== source) reel.src = source;
  else if (reel.error) reel.load();
  reel.currentTime = seconds;
  reel.play().catch(error => {
    if (error.name !== 'AbortError' && request === playRequest && listening.open)
      notify('请用播放器重试或下载试听。','Try the player again or download the MP3.');
  });
}
cues.forEach(item => item.addEventListener('click', () => playCue(Number(item.dataset.cue))));
for (const event of ['playing','seeked','timeupdate','ended']) reel.addEventListener(event,showCue);
let musicOn = false;
theme.volume = .44;
function updateMusic() {
  sound.setAttribute('aria-pressed', String(musicOn));
  if (!musicOn || document.hidden || film.open || roundhouse.open || light.open || infinity.open || coach.open || tide.open || revival.open || boarding.open || listening.open) {
    theme.pause();
    return;
  }
  if (theme.error) theme.load();
  theme.play().catch(error => {
    if (error.name === 'AbortError') return;
    musicOn = false;
    sound.setAttribute('aria-pressed','false');
    notify('暂时无法播放配乐，请重试。','Could not play the music. Please retry.');
  });
}
sound.addEventListener('click', () => {
  musicOn = !musicOn;
  updateMusic();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { trailer.pause(); garageTour.pause(); lightTour.pause(); infinityTour.pause(); coachTour.pause(); tideTour.pause(); railTour.pause(); boardingTour.pause(); reel.pause(); scores.forEach(a => a.pause()); }
  updateMusic();
});
for (const [dialog,media] of [[film,trailer],[roundhouse,garageTour],[light,lightTour],[infinity,infinityTour],[coach,coachTour],[tide,tideTour],[revival,railTour],[boarding,boardingTour],[listening,reel]]) {
  dialog.addEventListener('close', () => {
    if (media === reel) {
      for (const score of scores) {
        score.pause();
        if (score.readyState) score.currentTime = 0;
      }
      playRequest++;
      reel.removeAttribute('aria-busy');
    }
    media.pause();
    if (media.readyState) media.currentTime = 0;
    updateMusic();
  });
}
for (const opener of all('[data-dialog]')) {
  const dialog = document.getElementById(opener.dataset.dialog);
  if (!dialog.showModal) continue; // links still go to the underlying release or file
  opener.setAttribute('aria-haspopup', 'dialog');
  opener.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    dialog.scrollTop = 0;
    if (dialog === viewer) showShot();
    if (dialog === listening) {
      updateMusic();
      playCue(0);
    }
    if (dialog === film || dialog === roundhouse || dialog === light || dialog === infinity || dialog === coach || dialog === tide || dialog === revival || dialog === boarding) {
      const video = dialog.querySelector('video');
      updateMusic();
      // Browsers that block playback still show native video controls.
      if (video.error) video.load();
      video.play().catch(() => {});
    }
  });
}
all('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.target.closest('input,select,textarea,[contenteditable]')) return;
  if (event.key === 'Escape' && !$('dialog[open]')) {
    if (!locales.hidden) {
      toggleLanguages(false);
      language.focus();
    } else if (header.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
    return;
  }
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
  if (!step) return;
  if (viewer.open || event.target.closest('.gallery')) showShot(step);
  else if (!$('dialog[open]') && $('#home').getBoundingClientRect().bottom > innerHeight*.55) goToSlide(pending + step);
  else return;
  event.preventDefault();
});

// Keep translated copy alongside the default, indexable Chinese HTML.
const translations = all('[data-en]').map(node => [node, node.textContent, node.dataset.en]);
const labels = all('[data-label]').map(node => [node, node.getAttribute('aria-label'), node.dataset.label]);
function localize(locale) {
  english = locale === 'en';
  document.documentElement.lang = english ? 'en' : 'zh-CN';
  document.title = say(zhTitle, 'HonmaMeike Studio · Independent Games');
  for (const [node,zh,en] of translations) node.textContent = say(zh,en);
  for (const [node,zh,en] of labels) node.setAttribute('aria-label', say(zh,en));
  for (const node of all('[data-lang]')) node.setAttribute('aria-pressed', String(node.dataset.lang === document.documentElement.lang));
  for (const a of all('a[href^="privacy/"]')) a.href = say('privacy/', 'privacy/en/');
  for (const link of all('.lineup a, [data-wave-report], [data-film]')) {
    link.search = say('', '?lang=en');
  }
  sound.title = sound.getAttribute('aria-label');
  paintSlide();
  updatePicker();
  showShot();
  updateNav();
}
all('[data-lang]').forEach(option => {
  option.addEventListener('click', () => {
    localize(option.dataset.lang);
    toggleLanguages(false);
    language.focus();
    try { localStorage.setItem('hm-studio-language', option.dataset.lang); } catch {}
  });
});
let savedLocale;
try { savedLocale = localStorage.getItem('hm-studio-language'); } catch {}
localize(new URL(location.href).searchParams.get('lang')||savedLocale);
