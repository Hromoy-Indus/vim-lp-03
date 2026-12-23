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
// Append the same fragmented MP4 to a continuous timeline. Keep native
// playback for local files and browsers without compatible MediaSource support.
function continuousFilm(video, cycle){
 const mobile=matchMedia(video.querySelector('source').media).matches
 const codec=mobile?'640020':'64002a'
 const mime='video/mp4; codecs="avc1.'+codec+'"'
 if(location.protocol==='file:' || !window.MediaSource?.isTypeSupported(mime)){
   video.preload='auto'
   return
 }
 const url=video.querySelectorAll('source')[mobile?0:1].src
 const source=new MediaSource()
 const objectURL=URL.createObjectURL(source)
 const controller=new AbortController()
 const {signal}=controller
 function fallback(){
   if(signal.aborted)return
   controller.abort()
   const resume=!video.paused
   video.src=url
   video.preload='auto'
   URL.revokeObjectURL(objectURL)
   if(resume)video.play().catch(()=>{})
 }
 video.addEventListener('error',fallback,{signal})
 source.addEventListener('sourceopen',async()=>{
   try{
     const buffer=source.addSourceBuffer(mime)
     const chunks=[]
     let complete=false
     let cursor=0
     let end=0
     function pump(){
       if(signal.aborted || buffer.updating || source.readyState!=='open')return
       try{
         if(cursor<chunks.length){
           buffer.appendBuffer(chunks[cursor++])
         }else if(complete){
           if(end>=cycle*2 && buffer.buffered.length && buffer.buffered.start(0)<end-cycle*2){
             buffer.remove(0,end-cycle*2)
           }else if(end-video.currentTime<5){
             buffer.timestampOffset=end
             end+=cycle
             cursor=0
             pump()
           }
         }
       }catch{fallback()}
     }
     buffer.addEventListener('error',fallback,{signal})
     buffer.addEventListener('updateend',pump,{signal})
     video.addEventListener('timeupdate',pump,{signal})
     const response=await fetch(url,{signal})
     if(!response.ok)throw Error('Film unavailable')
     const reader=response.body.getReader()
     while(!signal.aborted){
       const {done,value}=await reader.read()
       if(done)break
       chunks.push(value)
       pump()
     }
     if(!chunks.length)throw Error('Empty film')
     end=cycle
     complete=true
     pump()
   }catch{fallback()}
 },{once:true,signal})
 video.src=objectURL
}

function setupHero(el){
 const video=el.querySelector('video')
 const cycle=29
 continuousFilm(video,cycle)
 const play=el.querySelector('.hero-play')
 // Let the browser prepare the first video frame underneath the cover.
 function revealFilm(){
   const poster=el.querySelector('.hero-poster')
   if(reducedMotion.matches || !poster.animate)return poster.remove()
   const fade=poster.animate([{opacity:1},{opacity:0}],{duration:200,easing:'ease-in-out'})
   fade.onfinish=()=>poster.remove()
 }
 video.addEventListener('playing',()=>{
   // Keep the poster opaque while the browser switches from a still to playback.
   if(!video.requestVideoFrameCallback || !video.src.startsWith('blob:'))return revealFilm()
   let pending=video.requestVideoFrameCallback(frame)
   const timeout=setTimeout(()=>{
     video.cancelVideoFrameCallback(pending)
     revealFilm()
   },250)
   function frame(now,metadata){
     if(metadata.mediaTime===0){
       pending=video.requestVideoFrameCallback(frame)
       return
     }
     clearTimeout(timeout)
     revealFilm()
   }
 },{once:true})
 // Bridge the native seek with the final still, without a second decoder.
 const bridge=new Image()
 bridge.className='asset'
 bridge.alt=''
 bridge.style.opacity='0'
 video.after(bridge)
 let covering=false
 video.addEventListener('timeupdate',()=>{
   const left=cycle-video.currentTime%cycle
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
 // On the first MSE start, let the compositor present the still frame,
 // then start the media clock between two display refreshes.
 async function startFilm(){
   if(!video.src.startsWith('blob:'))return start()
   play.hidden=true
   if(video.readyState<video.HAVE_FUTURE_DATA){
     await new Promise(resolve=>{
       const events=new AbortController()
       const timeout=setTimeout(finish,2000)
       function finish(){
         clearTimeout(timeout)
         events.abort()
         resolve()
       }
       video.addEventListener('canplay',finish,{signal:events.signal})
       video.addEventListener('error',finish,{signal:events.signal})
     })
   }
   requestAnimationFrame(()=>{
     setTimeout(()=>{
       if(document.hidden)play.hidden=false
       else start()
     },1000 / 60 / 2)
   })
 }
 play.onclick=startFilm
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
