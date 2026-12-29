(()=>{
'use strict'
const ids=['last-train','ashline','ai-park','sunset-drive','wanfa','microglow'], game=ids.indexOf(document.currentScript.dataset.game)
const $=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>[...e.querySelectorAll(s)]
const text=(el,s)=>{if(el)el.textContent=s}
function make(tag,cls,s){let e=document.createElement(tag);e.className=cls;if(s)e.textContent=s;return e}
const translate={'已发布':'Released','开发中':'In development','阶段暂停':'Paused','维护中':'Maintenance','安卓正式版':'Android stable','离线网页版':'Offline web','安卓并装预览':'Android preview','校验文件':'Checksums'}
// A cached notice feed may predate the tested APK and offline zip on this page.
// Keep the bundled downloads until a newer stable release is available.
const bundled = $('#download a[href$="-Android.apk"]')?.href.match(/Last-Train-([0-9.]+)-Android[.]apk$/)?.[1]
function newer(version, current) {
 if (!current) return true
 const next = /^v?(\d+)[.](\d+)[.](\d+)$/.exec(version)
 if (!next) return false
 const old = current.split('.').map(Number)
 for (let i=0; i<3; i++) {
  const v=Number(next[i+1])
  if (v!==old[i]) return v>old[i]
 }
 return false
}
function render({games,news}){
const useFeed=newer(games[0].version,bundled)&&games[0].links.length>0
const en=document.documentElement.lang.startsWith('en'),tr=s=>en&&Object.hasOwn(translate,s)?translate[s]:s
all('.hm-generated').forEach(n=>n.remove())
const link=l=>{const a=make('a','hm-download hm-generated',tr(l.label));a.href=l.url;a.target='_blank';a.rel='noopener noreferrer';return a}
function actions(node,g){if(!node||!g.links.length)return
 const block=make('div','hm-links hm-generated');g.links.forEach(l=>block.append(link(l)));node.after(block)}
if(game<0){
 games.forEach((g,i)=>{
 const card=$('#studio-'+ids[i]);if(!card||(!i&&!useFeed))return
 text($('.portfolio-meta span',card),g.version);text($('.portfolio-status',card),tr(g.status))
 if(i){const un=$('.portfolio-unavailable',card);if(un)un.style.display=g.links.length?'none':''
 actions($('.portfolio-actions',card),g)}
 })
 const g=games[0],box=$('#download .downloads')
 if(box&&useFeed){
 const play=$('[data-play]',box)
 const icon=name=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),use=document.createElementNS(svg.namespaceURI,'use');svg.classList.add('icon');svg.setAttribute('aria-hidden','true');use.setAttribute('href','icons/ui.svg#'+name);svg.append(use);return svg}
 all('a:not([data-play])',box).forEach(n=>n.remove())
 $('#download .dialog-links a[href*="SHA256"]')?.remove()
 g.links.forEach(l=>{const a=link(l);a.textContent='';const span=make('span','');span.append(make('strong','',tr(l.label)),make('small','',g.version+' · '+new URL(l.url).hostname));const path=new URL(l.url).pathname.toLowerCase()
 const kind=path.endsWith('.apk')?'android':path.endsWith('.txt')?'shield':'monitor'
 const desc=path.endsWith('.apk')?'APK':path.endsWith('.zip')?'ZIP':path.endsWith('.txt')?'TXT':''
 if(desc)$('small',span).textContent=desc+' · '+$('small',span).textContent
 a.append(icon(kind),span,icon('download'));box.insertBefore(a,play)})
 text(play?.querySelector('strong'),(en?'Browser':'在线试玩')+' · '+g.version)
 all('[data-dialog="download"]').forEach(a=>a.href='#download')
 const note=$('p.note');if(note)text(note,note.textContent.replace(bundled,()=>g.version))
 }
}else{
 const g=games[game],facts=all('.facts dd')
 text($('.badges .status'),tr(g.status));text($('.badges .badge:nth-child(2)'),g.version)
 text(facts[0],tr(g.status));text(facts[1],g.version)
 text(facts[3],g.links.length?(en?'Downloads available':'已提供下载'):(en?'No public downloads':'暂未开放公开下载'))
 actions($('.hero-actions'),g);actions($('.facts'),g)
 if(g.links.length||g.status==='已发布'){text($('.status-panel h2'),en?'Development notes':'开发记录');text($('.status-panel .notice'),en?'See the latest updates for current release information.':'当前版本与下载以本页最新发布信息为准。')}
}
const list=news.filter(n=>game<0||n.game===game)
if(list.length){
 const wrap=make('div','hm-news hm-generated')
 list.forEach((n,i)=>{
 const item=make('details','hm-post');item.open=i===0
 const title=make('summary',''),label=game<0?$('#studio-'+ids[n.game]+' h4')?.textContent:$('h1')?.textContent
 title.append(make('small','',label+'  /  '+new Date(n.date).toLocaleDateString(en?'en-US':'zh-CN')),make('strong','',n.title));item.append(title,make('p','',n.body));wrap.append(item)})
 const anchor=game<0?$('#news .stories'):$('.status-panel')
 anchor?.before(wrap)
 if(game<0){const hero=$('.portfolio-top');if(hero){const top=make('a','hm-alert hm-generated');top.href='#news';top.append(make('b','',en?'Latest notice':'最新公告'),make('span','',list[0].title));hero.after(top)}}
}
}
fetch('https://honmameike-releases.lusunyy.chatgpt.site/releases.json',{credentials:'omit',cache:'no-store',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(10000):undefined}).then(r=>r.json()).then(d=>{
 if(d.games.length!==6||!d.games.every(g=>g.links.every(l=>new URL(l.url).protocol==='https:')))throw Error()
 render(d);new MutationObserver(()=>render(d)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
}).catch(()=>console.warn('Release feed unavailable. Using bundled content.'))
})()