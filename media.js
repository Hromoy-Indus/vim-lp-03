window.VIM_MEDIA = {
 panel: 'media/motion/panel.mp4',
 clasp: 'media/motion/clasp.mp4',
 final: 'media/motion/final.mp4'
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
const films=new Map()
const filmView=new IntersectionObserver(entries=>{
 for(const entry of entries) films.get(entry.target)?.visibility(entry.isIntersecting)
},{threshold:0})
// Buffer the close-ups shortly before they enter the viewport.
const nearDetail=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   if(!reducedMotion.matches)target.preload='auto'
   nearDetail.unobserve(target)
 }
},{rootMargin:'600px 0px'})
// The opening film has a one-time start, independent of the final film's controls.
function setupHero(el){
 const video=el.querySelector('video')
 const play=el.querySelector('.hero-play')
 // Let the browser prepare the first video frame underneath the cover.
 video.addEventListener('playing',()=>{
   const poster=el.querySelector('.hero-poster')
   if(reducedMotion.matches || !poster.animate)return poster.remove()
   const fade=poster.animate([{opacity:1},{opacity:0}],{duration:200,easing:'ease-in-out'})
   fade.onfinish=()=>poster.remove()
 },{once:true})
 // Bridge the native seek with the final still, without a second decoder.
 const bridge=new Image()
 bridge.className='asset'
 bridge.alt=''
 bridge.style.opacity='0'
 video.after(bridge)
 let covering=false
 video.addEventListener('timeupdate',()=>{
   const left=video.duration-video.currentTime
   if(covering && left>1 && !video.seeking)uncover()
   if(left<5 && !bridge.src)bridge.src='media/motion/lp03-loop.png'
   if(left<.4 && !covering && bridge.naturalWidth){
     covering=true
     bridge.style.transition='opacity 100ms linear'
     bridge.style.opacity='1'
   }
 })
 video.addEventListener('seeked',uncover)
 function uncover(){
   if(!covering)return
   covering=false
   bridge.style.transition='opacity 420ms ease-in-out'
   bridge.style.opacity='0'
 }
 let started=false
 async function start(){
   play.hidden=true
   try{
     await video.play()
     started=true
   }catch{
     play.hidden=false
   }
 }
 function resume(){
   if(started && video.paused && !document.hidden)start()
 }
 play.onclick=start
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden)video.pause()
   else resume()
 })
 window.addEventListener('pageshow',resume)
 new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting)resume()
 }).observe(video)
}
function movie(el,id,video,src){
 Object.assign(video,{muted:true,defaultMuted:true,playsInline:true,loop:true,preload:'none',poster:src.replace(/\.\w+$/,'.jpg'),src})
 video.setAttribute('aria-label',({final:'LP-03 в контровом свете',panel:'Дисплей и кнопки LP-03 крупным планом',clasp:'Карабин и крепление ремня LP-03'})[id]||'LP-03')
 el.replaceChildren(video)
 const button=document.createElement('button')
 button.className='transport'
 if(id==='panel'||id==='clasp')nearDetail.observe(video)
 let visible=false,enabled=!reducedMotion.matches
 function sync(){
   button.setAttribute('aria-label',enabled?'Приостановить видео':'Воспроизвести видео')
   button.dataset.run=enabled
   if(visible&&enabled&&!document.hidden)video.play().catch(e=>{
     if(e.name==='NotAllowedError'){enabled=false;sync()}
   })
   else video.pause()
 }
 button.onclick=()=>{enabled=!enabled;sync()}
 video.onerror=()=>{button.hidden=true}
 films.set(video,{visibility(v){visible=v;sync()},reduce(){enabled=!reducedMotion.matches;sync()},sync})
 el.append(button)
 filmView.observe(video)
 sync()
}
document.addEventListener('visibilitychange',()=>films.forEach(f=>f.sync()))
reducedMotion.addEventListener('change',()=>films.forEach(f=>f.reduce()))
