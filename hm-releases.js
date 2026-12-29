// Shared by the studio home and all five project pages. No account or player IDs.
(() => {
  'use strict'
  const feedURL='https://honmameike-releases.lusunyy.chatgpt.site/releases.json'
  const slugs=['last-train','ashline','ai-park','sunset-drive','wanfa','microglow']
  const game=slugs.indexOf(document.currentScript.dataset.game)
  const home=game===-1
  const one=(s,e=document)=>e.querySelector(s)
  const all=(s,e=document)=>Array.from(e.querySelectorAll(s))
  const element=(tag,cls='',text='')=>{
    const el=document.createElement(tag)
    if(cls)el.className=cls
    if(text)el.textContent=text
    return el
  }
  const label=(node,str)=>{if(node && node.textContent!==str)node.textContent=str}
  const english=()=>document.documentElement.lang.startsWith('en')
  const say=(zh,en)=>english()?en:zh
  const dictionary={
    '已发布':'Released','开发中':'In development','阶段暂停':'Paused','维护中':'Maintenance',
    '安卓正式版':'Android stable','离线网页版':'Offline web',
    '安卓并装预览':'Android preview','校验文件':'Checksums'
  }
  const tr=s=>english() && Object.hasOwn(dictionary,s)?dictionary[s]:s
  const states=['已发布','开发中','阶段暂停','维护中']
  const cards=all('.portfolio-card')
  const statusFilter=one('#game-filters')
  const dialog=one('#download')
  const originalDownloads=all('#download .downloads a:not([data-play]),#download .dialog-links a[href*="SHA256"]')
  const downloadSlots=originalDownloads.map(node=>{
    const marker=document.createComment('original download')
    node.before(marker)
    return {node,marker}
  })
  const openers=all('[data-dialog="download"]').map(a=>[a,a.href])
  const bundled=one('#download a[href$="-Android.apk"]')?.href.match(/Last-Train-([0-9.]+)-Android[.]apk$/)?.[1]
  const versionRx=/^v?(\d+)\.(\d+)\.(\d+)$/i
  let data=null,selected='',refreshing=false,loadedAt=0
  const statusIsValid=x=>states.includes(x)
  function acceptable(g){
    if(!bundled || g.webBase===bundled)return true
    const version=versionRx.exec(g.version)
    if(!version)return false
    const old=bundled.split('.').map(Number)
    for (let i=0;i<3;i++){
      const part=Number(version[i+1])
      if(part!==old[i])return part>old[i]
    }
    // Only a committed revision may replace a matching built-in release.
    // Older, unversioned feeds still work for newer releases.
    return typeof data?.revision==='string' && !!data.revision
  }
  function validate(d){
    if(!Array.isArray(d.games)||d.games.length!==slugs.length||!Array.isArray(d.news))return false
    return d.games.every(g=>statusIsValid(g.status) && typeof g.version==='string' &&
      Array.isArray(g.links) && g.links.length<=8 && g.links.every(l=>{
        const u=new URL(l.url)
        return u.protocol==='https:'&&!u.username&&!u.password&&typeof l.label==='string'
      })) && d.news.every(n=>Number.isInteger(n.game)&&slugs[n.game]&&
      typeof n.title==='string'&&typeof n.body==='string'&&typeof n.id==='string'&&Number.isFinite(Date.parse(n.date)))
  }
  function filter(){
    if(!statusFilter)return
    const counts=states.map(s=>cards.filter(c=>c.dataset.status===s).length)
    if(selected&&!counts[states.indexOf(selected)])selected=''
    const choices=['',...states.filter((_,i)=>counts[i])]
    const focused=document.activeElement?.dataset.choice
    const controls=choices.map(s=>{
      const btn=element('button','hm-choice',s?tr(s):say('全部作品','All games'))
      btn.dataset.choice=s
      btn.type='button'
      btn.setAttribute('aria-pressed',String(s===selected))
      btn.addEventListener('click',()=>{selected=s;filter()})
      return btn
    })
    statusFilter.replaceChildren(...controls)
    let visible=0
    for(const card of cards){
      card.hidden=!!selected && card.dataset.status!==selected
      if(!card.hidden)visible++
    }
    if(focused!==undefined)controls.find(b=>b.dataset.choice===focused)?.focus({preventScroll:true})
    label(one('#game-results'),say('共 '+visible+' 款游戏',visible+(visible===1?' game':' games')))
  }
  function link(item){
    const a=element('a','hm-download',tr(item.label))
    a.href=item.url
    a.target='_blank'
    a.rel='noopener noreferrer'
    return a
  }
  function icon(name){
    const ns='http://www.w3.org/2000/svg'
    const svg=document.createElementNS(ns,'svg'),use=document.createElementNS(ns,'use')
    svg.setAttribute('class','icon')
    svg.setAttribute('aria-hidden','true')
    use.setAttribute('href','icons/ui.svg#'+name)
    svg.append(use)
    return svg
  }
  function downloads(g){
    if(!dialog)return
    const box=one('.downloads',dialog),play=one('[data-play]',box)
    // Keep the built-in size, platform requirements and migration advice when unchanged.
    const same=!acceptable(g)||bundled===g.version.replace(/^v/i,'') && g.links.length===originalDownloads.length &&
      g.links.every((l,i)=>l.url===originalDownloads[i].href &&
        ['安卓正式版','离线网页版','安卓并装预览','校验文件'][i]===l.label)
    for(const {node,marker} of downloadSlots){
      if(same&&!node.isConnected)marker.after(node)
      if(!same)node.remove()
    }
    for(const [a,href] of openers)a.href=same?href:g.links[0]?.url||'play/'
    all('.hm-generated',dialog).forEach(el=>el.remove())
    if(same){
      if(acceptable(g)&&g.status!=='已发布')box.before(element('p','hm-generated hm-build',tr(g.status)+' · '+g.version))
      return
    }
    const info=element('p','hm-generated hm-build',g.links.length
      ?tr(g.status)+' · '+say('下载版本 ','Download version ')+g.version
      :say('暂未提供安装包，仍可在线试玩。','No packages available. You can still play online.'))
    box.before(info)
    for(const item of g.links){
      const a=link(item),u=new URL(item.url),file=u.pathname.toLowerCase()
      const type=file.endsWith('.apk')?'APK':file.endsWith('.zip')?'ZIP':file.endsWith('.txt')?'TXT':''
      const detail=element('span')
      detail.append(element('strong','',tr(item.label)),element('small','',[type,g.version,u.hostname].filter(Boolean).join(' · ')))
      a.classList.add('hm-generated')
      a.replaceChildren(icon(type==='APK'?'android':type==='TXT'?'shield':'monitor'),detail,icon('download'))
      box.insertBefore(a,play)
    }
    // Web play points at a separately shipped build. Never relabel it as a new APK.

  }
  function profile(g){
    const facts=all('.facts dd')
    label(one('.badges .status'),tr(g.status))
    label(one('.badges .badge:nth-child(2)'),g.version)
    label(facts[0],tr(g.status));label(facts[1],g.version)
    label(facts[3],g.links.length?say('已提供下载','Downloads available'):say('暂未开放公开下载','No public downloads'))
    all('.hm-links').forEach(n=>n.remove())
    if(g.links.length){
      for(const anchor of [one('.hero-actions'),one('.facts')]){
        if(!anchor)continue
        const links=element('div','hm-links')
        g.links.forEach(item=>links.append(link(item)))
        anchor.after(links)
      }
    }
    const panel=one('.status-panel')
    if(panel){
      // Development prose documents the original build; status and availability come from the feed.
      const oldState=panel.dataset.originalState
      if(g.links.length||oldState!==g.status){
        label(one('h2',panel),say('开发记录','Development notes'))
        label(one('.notice',panel),say('当前版本与下载以本页最新发布信息为准。','See current release information on this page.'))
      }else{
        label(one('h2',panel),say(panel.dataset.title,one('h2',panel).dataset.en))
        label(one('.notice',panel),say(panel.dataset.notice,one('.notice',panel).dataset.en))
      }
    }
  }
  function announcements(news){
    const open=new Set(all('.hm-post[open]').map(n=>n.id))
    const hadPosts=!!one('.hm-news')
    const expanded=all('.hm-post').length>6&&!one('.hm-more')
    all('.hm-news,.hm-alert').forEach(n=>n.remove())
    const list=news.filter(n=>home||n.game===game)
    if(!list.length)return
    const title=n=>english()&&n.titleEn?n.titleEn:n.title
    const board=element('section','hm-news')
    board.append(element(home?'h3':'h2','',say('游戏公告','Game notices')))
    const group=element('div','hm-news-items')
    const count=6
    list.forEach((n,i)=>{
      const item=element('details','hm-post')
      item.id='notice-'+n.id
      item.hidden=!expanded&&i>=count&&!open.has(item.id)&&location.hash!=='#'+item.id
      item.open=open.has(item.id)||(!hadPosts&&i===0)||location.hash==='#'+item.id
      const summary=element('summary')
      const name=home?one('#studio-'+slugs[n.game]+' h3')?.textContent:one('h1')?.textContent
      summary.append(element('small','',name+'  /  '+new Date(n.date).toLocaleDateString(english()?'en-US':'zh-CN')),element('strong','',title(n)))
      const body=element('p','',english()&&n.bodyEn?n.bodyEn:n.body)
      if(english()&&!n.bodyEn)body.lang='zh-CN'
      const share=element('a','notice-link',say('复制公告链接','Copy notice link'))
      share.href='#'+item.id
      share.addEventListener('click',async event=>{
        if(event.ctrlKey||event.metaKey||event.shiftKey||!navigator.clipboard?.writeText)return
        event.preventDefault()
        try{
          await navigator.clipboard.writeText(share.href)
          label(share,say('链接已复制','Link copied'))
          setTimeout(()=>label(share,say('复制公告链接','Copy notice link')),2200)
        }catch{location.hash=item.id;label(share,say('可复制地址栏中的链接','Copy the URL from the address bar'))}
      })
      item.append(summary,body,share)
      group.append(item)
    })
    board.append(group)
    if(!expanded&&list.length>count){
      const more=element('button','hm-more',say('展开全部公告','Show all notices'))
      more.onclick=()=>{all('details',group).forEach(n=>n.hidden=false);one('details:nth-child(7) summary',group)?.focus();more.remove()}
      board.append(more)
    }
    const anchor=home?one('#news .stories'):one('.status-panel')
    anchor?.before(board)
    if(home){
      const top=element('a','hm-alert')
      top.href='#news'
      top.append(element('b','',say('最新公告','Latest notice')),element('span','',title(list[0])))
      one('.portfolio-top')?.after(top)
    }
  }
  const firstCard=one('#studio-last-train')
  const fallbackStatus=firstCard?.dataset.status
  function render(){
    if(home){
      if(data){
        data.games.forEach((g,i)=>{
          const card=one('#studio-'+slugs[i])
          if(!card)return
          if(!i&&!acceptable(g)){
            card.dataset.status=fallbackStatus
            label(one('.portfolio-meta span',card),say('网页版 ','Web ')+bundled)
            label(one('.portfolio-status',card),tr(fallbackStatus))
            return
          }
          card.dataset.status=g.status
          label(one('.portfolio-meta span',card),g.version)
          label(one('.portfolio-status',card),tr(g.status))
          if(i){
            const note=one('.portfolio-unavailable',card)
            if(note)note.hidden=!!g.links.length
            one('.hm-card-download',card)?.remove()
            if(g.links.length){
              const jump=element('a','portfolio-link hm-card-download',say('下载选项','Downloads'))
              jump.href='games/'+slugs[i]+'/'+(english()?'?lang=en':'')+'#status'
              one('.portfolio-actions',card).prepend(jump)
            }
          }
        })
        downloads(data.games[0])
      }
      filter()
    }else if(data)profile(data.games[game])
    if(data)announcements(data.news)
  }
  async function refresh(){
    if(refreshing)return
    refreshing=true
    const controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),8500)
    try{
      const res=await fetch(feedURL,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache',signal:controller.signal})
      if(!res.ok)throw Error()
      const next=await res.json()
      if(!validate(next))throw Error()
      if(!data||!next.revision||data.revision!==next.revision){
        const initial=!data
        data=next
        render()
        if(initial)noticeJump()
      }
      loadedAt=Date.now()
      document.documentElement.dataset.releases='current'
    }catch{
      document.documentElement.dataset.releases='fallback'
    }finally{
      clearTimeout(timeout)
      refreshing=false
    }
  }
  function noticeJump(){
    if(!location.hash.startsWith('#notice-'))return
    const post=document.getElementById(location.hash.slice(1))
    if(post?.classList.contains('hm-post')){
      post.hidden=false
      post.open=true
      post.scrollIntoView({block:'start',behavior:'instant'})
    }
  }
  addEventListener('hashchange',noticeJump)
  if(home)filter()
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  refresh()
  const stale=()=>Date.now()-loadedAt>60000
  addEventListener('online',refresh)
  addEventListener('pageshow',e=>{if(e.persisted&&stale())refresh()})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&stale())refresh()})
  all('[data-dialog="download"]').forEach(button=>button.addEventListener('click',()=>{if(stale())refresh()}))
})()
