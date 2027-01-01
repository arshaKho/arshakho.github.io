(()=>{
 const by=id=>document.getElementById(id),root=by('academy'),side=root.querySelector('aside.sidebar'),nav=by('navBtns'),shell=root.querySelector('.shell'),toggle=by('menuToggle'),close=by('hideNav')
 if(!close)return
 // The legacy hero uses the drawer ID for an SVG gradient.
 const gradient=document.querySelector("#cover svg [id=side]")
 if(gradient){gradient.id="coverSide21";document.querySelectorAll('#cover [fill="url(#side)"]').forEach(el=>el.setAttribute("fill","url(#coverSide21)"))}
 nav.addEventListener("click",e=>{if(e.target.closest("[data-route]"))side.classList.remove("open")})
 toggle.onclick=()=>side.classList.add('open');close.onclick=()=>side.classList.remove('open')
 const media=matchMedia('(max-width:840px)')
 const shade=document.createElement('div'),bar=document.createElement('nav')
 shade.id='mobileShade';bar.id='quickNav';bar.setAttribute('aria-label','دسترسی سریع')
 root.append(shade,bar)
 toggle.setAttribute('aria-controls','side')
 close.setAttribute('aria-label','بستن منو')
 shade.onclick=()=>close.click()
 function sync(){
  const open=media.matches&&side.classList.contains('open')&&!root.hidden
  shell.inert=bar.inert=open
  toggle.setAttribute('aria-expanded',String(open))
  if(open)close.focus({preventScroll:true})
  else if(side.contains(document.activeElement)&&media.matches)toggle.focus({preventScroll:true})
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shell.inert&&!document.querySelector('dialog[open]'))close.click()})
 media.addEventListener('change',()=>{side.classList.remove('open');sync()})
 new MutationObserver(sync).observe(side,{attributes:true,attributeFilter:['class']})
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['hidden']})
 sync()
 function highlight(){
  const route=nav.querySelector('.active')?.dataset.route
  for(const b of bar.children){
   if(b.dataset.route===route)b.setAttribute('aria-current','page')
   else b.removeAttribute('aria-current')
  }
 }
 function fill(){
  bar.replaceChildren()
  const items=nav.querySelector('[data-route="control"]')?{home:'خانه',original:'بانک سؤال',live:'نظارت',directory:'کاربران',bulletin:'اعلان‌ها'}:nav.querySelector('[data-route="create"]')?{home:'خانه',events:'آزمون‌ها',create:'ساخت',live:'نظارت',chat:'چت'}:nav.querySelector('[data-route="people"]')?{home:'خانه',people:'اعضا',classes:'کلاس‌ها',live:'نظارت',report:'کارنامه'}:{home:'خانه',events:'آزمون‌ها',practice:'تمرین',chat:'گفت‌وگو',report:'کارنامه',profile:'پروفایل'}
  for(const [key,title] of Object.entries(items)){
   const src=nav.querySelector('[data-route="'+key+'"]')
   if(!src||src.hidden||bar.childElementCount>=5)continue
   const b=src.cloneNode(true);b.className='';b.removeAttribute('aria-current');b.lastChild.textContent=title;bar.append(b)
  }
  highlight()
 }
 new MutationObserver(ms=>ms.some(m=>m.type==='childList')?fill():highlight()).observe(nav,{childList:true,attributes:true,attributeFilter:['class'],subtree:true})
 fill()
})()
