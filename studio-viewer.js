// Keep every original image link available without JavaScript and on modified clicks.
(() => {
  const shots=Array.from(document.querySelectorAll('.real-shot'))
  if(!shots.length || !window.HTMLDialogElement)return
  const en=()=>document.documentElement.lang==='en'
  const caption=i=>shots[i].querySelector('figcaption span').textContent
  const anchor=i=>shots[i].querySelector('a')
  const frame=document.createElement('dialog')
  frame.className='studio-viewer'
  frame.setAttribute('aria-labelledby','view-title')
  frame.innerHTML='<header><div><small></small><h2 id="view-title" aria-live="polite"></h2></div><button type="button" data-zoom aria-pressed="false">＋</button><button type="button" data-close>×</button></header>'+
    '<div class="view-stage"><img alt=""><p role="status" hidden></p></div>'+
    '<footer><button type="button" data-back>‹</button><div class="view-count"></div><button type="button" data-next>›</button><a target="_blank" rel="noopener noreferrer"></a></footer>'
  const get=s=>frame.querySelector(s)
  const stage=get('.view-stage'),img=get('img'),close=get('[data-close]')
  const full=document.createElement('button')
  full.className='expand-art'
  full.type='button'
  full.setAttribute('aria-haspopup','dialog')
  full.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9V3h6M15 3h6v6m0 6v6h-6m-6 0H3v-6"/></svg>'
  document.querySelector('.hero-art').append(full)
  let index=0,start=null,expanded=false,drag=null
  const zoom=get('[data-zoom]')
  function scale(active){
    expanded=active
    zoom.setAttribute('aria-pressed',String(active))
    zoom.setAttribute('aria-label',active?(en()?'Fit to screen':'适应屏幕'):(en()?'Zoom in':'放大图片'))
    zoom.textContent=active?'−':'＋'
    stage.classList.toggle('large',active)
    if(!active){img.style.removeProperty('--zoom');return}
    const ratio=Math.min(stage.clientWidth/img.naturalWidth,stage.clientHeight/img.naturalHeight)
    img.style.setProperty('--zoom',Math.max(1.65,Math.min(3.5,1/ratio)))
    stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2
    stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2
  }
  zoom.onclick=()=>scale(!expanded)
  img.draggable=false
  img.addEventListener('dblclick',()=>scale(!expanded))
  img.addEventListener('pointerdown',e=>{
    if(!expanded||e.pointerType!=='mouse'||e.button!==0)return
    drag={x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop}
    img.setPointerCapture(e.pointerId)
  })
  img.addEventListener('pointermove',e=>{
    if(!drag)return
    stage.scrollLeft=drag.left+drag.x-e.clientX
    stage.scrollTop=drag.top+drag.y-e.clientY
  })
  img.addEventListener('lostpointercapture',()=>drag=null)
  img.addEventListener('load',()=>{zoom.disabled=false})
  frame.addEventListener('close',()=>scale(false))
  function show(i){
    index=(i+shots.length)%shots.length
    const href=anchor(index).href
    get('h2').textContent=img.alt=caption(index)
    get('small').textContent=document.querySelector('h1').textContent
    get('.view-count').textContent=(index+1)+' / '+shots.length
    get('a').href=href
    if(img.src!==href){
      get('p').hidden=true
      img.hidden=false
      scale(false)
      zoom.disabled=true
      img.src=href
    }
  }
  img.addEventListener('error',()=>{
    zoom.disabled=true
    img.hidden=true
    get('p').hidden=false
    get('p').textContent=en()?'Image unavailable. Try the original link.':'图片暂时无法载入，可尝试打开原图。'
  })
  function language(){
    document.querySelector('.hero-art img').alt=document.querySelector('.hero-art figcaption').textContent
    scale(false)
    get('a').textContent=en()?'Open original':'打开原图'
    close.setAttribute('aria-label',en()?'Close gallery':'关闭图集')
    get('[data-back]').setAttribute('aria-label',en()?'Previous image':'上一张')
    get('[data-next]').setAttribute('aria-label',en()?'Next image':'下一张')
    full.setAttribute('aria-label',en()?'Enlarge gameplay image':'放大实机画面')
    shots.forEach((shot,i)=>{
      anchor(i).setAttribute('aria-label',caption(i))
      anchor(i).setAttribute('aria-haspopup','dialog')
      shot.querySelector('img').alt=caption(i)
    })
    if(frame.open)show(index)
  }
  document.body.append(frame)
  function open(i){show(i);frame.showModal();close.focus({preventScroll:true})}
  shots.forEach((shot,i)=>anchor(i).addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
    e.preventDefault()
    open(i)
  }))
  full.onclick=()=>open(0)
  close.onclick=()=>frame.close()
  get('[data-back]').onclick=()=>show(index-1)
  get('[data-next]').onclick=()=>show(index+1)
  frame.addEventListener('click',e=>{if(e.target===frame||e.target===stage)frame.close()})
  frame.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    if(e.key==='+'||e.key==='='||e.key==='-'){
      if(!zoom.disabled)scale(e.key!=='-')
      e.preventDefault()
      return
    }
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      show(index+(e.key==='ArrowRight'?1:-1))
    }
  })
  stage.addEventListener('touchstart',e=>{
    start=!expanded&&e.touches.length===1?e.touches[0]:null
  },{passive:true})
  stage.addEventListener('touchend',e=>{
    if(!start)return
    const touch=e.changedTouches[0],dx=touch.clientX-start.clientX,dy=touch.clientY-start.clientY
    start=null
    if(Math.abs(dx)>45 && Math.abs(dx)>1.4*Math.abs(dy))show(index+(dx<0?1:-1))
  },{passive:true})
  stage.addEventListener('touchcancel',()=>start=null)
  new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  language()
})()
