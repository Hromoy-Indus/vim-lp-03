const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const pad = n => String(n).padStart(2,'0')
function mount(el,id,markup){
  el.dataset.slot=id
  if(el.innerHTML!==markup)el.innerHTML=markup
  const src=window.VIM_MEDIA?.[id]
  if(!src)return
  const node=typeof src==='function'?src(el):document.createElement(/\.mp4$|\.webm$/i.test(src)?'video':'img')
  node.classList.add('asset')
  if(typeof src==='function'){el.replaceChildren(node);return}
  const video=node.tagName==='VIDEO'
  if(video)return movie(el,id,node,src)
  else node.alt=''
  node.addEventListener(video?'loadedmetadata':'load',()=>el.replaceChildren(node),{once:true})
  node.src=src
}
function list(sel,rows){
  $(sel+' dl').innerHTML=rows.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')
}
list('.features',[
 ['Три пластинки','Возьми в дорогу три альбома и выбирай между ними на ходу.'],
 ['30 мм','Плоский корпус прилегает к телу и оставляет руки свободными.'],
 ['Без иглы','Вместо иглы за дорожкой следит лазерный считыватель.'],
 ['Магнитная стабилизация','По замыслу, магнитное поле компенсирует вибрации при ходьбе.'],
 ['Два способа слушать','Подключи Bluetooth-наушники или включи боковые динамики.'],
 ['Всё под рукой','Проверь настройки на дисплее. Поставь на паузу физической кнопкой.']
])
list('#spec',[
 ['Бренд','VIM'],['Модель','LP-03'],['Тип','Носимый виниловый проигрыватель'],['Габариты','≈ 330 × 330 × 30 мм'],['Вместимость','До трёх пластинок'],['Формат','12 дюймов'],['Скорости','33⅓ / 45 RPM'],['Стороны','A / B'],['Считывание','Бесконтактное лазерное'],['Стабилизация','Магнитная'],['Управление','Дисплей и физические кнопки'],['Аудиосистема','Встроенные боковые динамики'],['Беспроводная связь','Bluetooth'],['Загрузка','Верхняя'],['Ношение','Регулируемый плечевой ремень']
])
// Front elevation and strap hardware. The window always shows the first record.
const clip = `<span class="mount"><span class="belt"></span><span class="loop"></span><span class="hook"></span></span>`
function shell(back=false){
 return `<div class="case" aria-hidden="true">${clip}${clip}${back?'':`
  <div class="window"><div class="record"><span></span></div></div>
  <img src="media/VIM_Logo.svg" alt="">`}</div>`
}
const controls = `<div class="top-view" aria-hidden="true"><span>⏻</span><span>−</span><span>+</span><div>01 / 03 <b>A</b> B <b>33</b> 45 <svg width="7%" viewBox="0 0 20 32" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7L17 23 10 30V2L17 9 2 25"/></svg></div><span>❙◀</span><span>▶Ⅱ</span><span>▶❙</span></div>`
const svg=body=>`<svg viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
const triple=fn=>[0,1,2].map(fn).join('')
$('[data-slot=final]').innerHTML=shell()
const heroFilm=$('[data-slot=hero]')
setupHero(heroFilm)
all('[data-slot]:not([data-slot=walk],[data-slot=hero])').forEach(el=>mount(el,el.dataset.slot,el.innerHTML))
const groups={
 design:[
 ['face','Спереди','Прозрачная панель открывает вид на винил. Центральное отверстие остаётся свободным.',shell()],
 ['side','Сбоку','За перфорацией скрыт динамик. Кнопка OPEN на боковой грани освобождает защёлку крышки.','<div class="edge"><b>OPEN</b></div>'],
 ['rear','Сзади','Сплошная матовая панель прилегает к телу. Металлические карабины соединяют ремень с проушинами корпуса.',shell(true)],
 ['cap','Сверху','На графитовой крышке — дисплей и шесть физических кнопок. Надписи обращены к владельцу.',controls]
 ],
 load:[
 ['load1','OPEN','Останови воспроизведение и нажми OPEN сбоку. Защёлка отпустит крышку, и та приподнимется на 15–20°.'],
 ['load2','Открой','Подними крышку рукой назад примерно до 90°. Ремень останется на корпусе.'],
 ['load3','Загрузи','Держи пластинки за края. Опускай их по одной сверху, каждую в свой отсек между стенками и двумя перегородками.'],
 ['load4','Закрой','Опусти крышку рукой и нажми до щелчка. Теперь можно выбрать пластинку на дисплее.']
 ],
 tech:[
 ['field','Стабилизация','По замыслу, магнитное поле удерживает диски с зазором от стенок и компенсирует вибрации при ходьбе.'],
 ['read','Лазер','Считыватели в стенках и перегородках следуют за звуковой дорожкой, не касаясь винила.'],
 ['spin','Вращение','В каждом отсеке свой диск. Вращается только выбранный, а два других остаются неподвижными.'],
 ['sides','Стороны A/B','При смене стороны включается считыватель с другой стороны диска. Переворачивать пластинку не нужно.']
 ],
 sound:[
 ['personal','Наушники','Личное пространство. Подключи Bluetooth-наушники, чтобы слушать в пути, не беспокоя соседей.'],
 ['shared','Динамики','Общая частота. Дома или во дворе включи боковые динамики, чтобы послушать альбом вместе с друзьями.']
 ],
 wear:[
 ['clasp','Крепление','Металлические карабины соединяют тканевый ремень с корпусом.'],
 ['front','Спереди','Ремень регулируется по длине. Вес проигрывателя приходится на плечо, а руки остаются свободными.'],
 ['profile','В профиль','Примерно 33 см по каждой стороне. Задняя стенка обращена к телу, прозрачное окно смотрит наружу.'],
 ['pov','Твой взгляд','Нажми Play большим пальцем. На дисплее видны номер пластинки, сторона и скорость.']
 ]
}
function diagram(key,i){
 if(key==='load')return '<div class="cut">'+triple(n=>`<b style="--delay:${n*.5}s"></b>`)+'</div>'
 if(key==='tech')return `<div class="section-view" aria-hidden="true">
 <div class="housing">${triple(n=>`<div class="bay"><span>${i===3&&n===1?'A':''}</span>
 <b></b><span>${i===3&&n===1?'B':''}</span></div>`)}</div>
 <div class="section-caption">${['','Считыватели по обе стороны','Активен второй отсек','Один диск · две стороны'][i]}</div></div>`
}
let timer
function stopSequence(){clearInterval(timer);timer=null;$('#sequence').textContent='Показать загрузку'}
function show(key,i){
 const root=$('#'+key),stage=root.querySelector('.stage')
 const [id,,desc,art]=groups[key][i]
 const tabs=root.querySelectorAll('.tabs button')
 const previousTab=root.querySelector('.tabs [aria-pressed=true]')
 const status=root.querySelector('p[role]')
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 status.textContent=desc
 if(previousTab && previousTab!==tabs[i] && !reducedMotion.matches){
   const from=previousTab.getBoundingClientRect(),to=tabs[i].getBoundingClientRect()
   // Only slide along one row. A wrapped tab changes in place.
   if(Math.abs(from.top-to.top)<2 && to.width){
     tabs[i].style.setProperty('--shift',(from.left-to.left)+'px')
     tabs[i].style.setProperty('--ratio',from.width/to.width)
   }else{
     tabs[i].style.removeProperty('--shift')
     tabs[i].style.removeProperty('--ratio')
   }
   status.animate([{opacity:.3,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:240,easing:'ease-out'})
 }
 if(key==='sound'){
   stage.dataset.scene=id
   stage.querySelectorAll('img').forEach((photo,j)=>photo.setAttribute('aria-hidden',j!==i))
   return
 }
 if(key==='wear'){
   root.querySelector('[data-slot=clasp]').hidden=id!=='clasp'
   stage.querySelectorAll('img').forEach(photo=>photo.setAttribute('aria-hidden',photo.dataset.view!==id))
   return
 }
 if(window.vim3d?.[key])return window.vim3d[key].select(i)
 let previous=stage.querySelector('.cut')
 const oldAngle=i===0?'0deg':previous?.style.getPropertyValue('--angle')||'0deg'
 stage.innerHTML='<div></div>'
 const el=stage.firstChild
 mount(el,id,art||diagram(key,i))
 const cut=el.querySelector('.cut')
 if(cut){
   cut.style.setProperty('--angle',oldAngle)
   if(i===3)cut.classList.add('filled')
   cut.getBoundingClientRect()
   cut.style.setProperty('--angle',[18,90,90,0][i]+'deg')
   if(i===2)cut.classList.add('filled')
 }
}
for(const [key,rows] of Object.entries(groups)){
 const tabs=$('#'+key+' .tabs')
 rows.forEach(([,name],i)=>{
  const b=document.createElement('button')
  b.textContent=name
  b.onclick=()=>{if(key==='load')stopSequence();show(key,i)}
  tabs.append(b)
 })
 show(key,0)
}
$('#sequence').onclick=()=>{
 if(window.vim3d?.load)return window.vim3d.load.toggle()
 if(timer)return stopSequence()
 let i=0
 show('load',i)
 $('#sequence').textContent='Остановить'
 timer=setInterval(()=>{show('load',++i);if(i===3)stopSequence()},3400)
}
const header=$('header')
function updateHeader(){header.classList.toggle('scrolled',scrollY>1)}
updateHeader()
addEventListener('scroll',updateHeader,{passive:true})
addEventListener('pageshow',updateHeader)
const menu=$('#menu')
function toggle(open){$('#nav').classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);state.view='home';render()}})
const dialog=$('#about')
all('[data-about]').forEach(b=>b.onclick=()=>{
 dialog.querySelector('h2').textContent=b.textContent
 dialog.querySelector('p').textContent=b.dataset.about==='brand'?'VIM — Vinyl in Motion. Концептуальный бренд аудиоустройств исследует, как меняются наши отношения с физическими носителями, когда музыка выходит за пределы дома.':'LP-03 — первая модель переносного проигрывателя бренда VIM. В основе проекта — магнитная левитация винила и бесконтактный привод. Сайт демонстрирует замысел и интерфейс устройства.'
 dialog.showModal()
})
dialog.querySelector('button').onclick=()=>dialog.close()

const order=$('#order'), orderForm=order.querySelector('form')
const orderTitle=$('#order-title'), orderDone=$('#order-done')
const phone=$('#order-phone'), telegram=$('#order-tg'), orderError=$('#order-error')
function clearOrderError(){
 orderError.textContent=''
 for(const field of [phone,telegram])field.removeAttribute('aria-invalid')
}
function invalidContact(field,message){
 orderError.textContent=message
 field.setAttribute('aria-invalid','true')
 field.focus()
}
$('#open-order').onclick=()=>{
 orderForm.hidden=false
 orderDone.hidden=true
 orderTitle.textContent='Оформить заказ'
 order.showModal()
}
order.querySelector('.order-close').onclick=orderDone.querySelector('button').onclick=()=>order.close()
order.onclose=()=>{
 orderForm.reset()
 clearOrderError()
}
orderForm.oninput=clearOrderError
orderForm.onsubmit=e=>{
 e.preventDefault()
 clearOrderError()
 const number=phone.value.trim(), username=telegram.value.trim()
 if(!number&&!username)return invalidContact(phone,'Укажите телефон или Telegram.')
 if(number&&!/^\+?\d{7,15}$/.test(number.replace(/[\s()–-]/g,'')))
   return invalidContact(phone,'Проверьте номер телефона. Введите от 7 до 15 цифр.')
 if(username&&!/^@?[a-zA-Z][a-zA-Z0-9_]{3,30}[a-zA-Z0-9]$/.test(username))
   return invalidContact(telegram,'Укажите имя в Telegram, например @username.')
 // Demo only. Discard the contacts before showing the confirmation.
 orderForm.reset()
 orderForm.hidden=true
 orderTitle.textContent='Спасибо за заказ!'
 orderDone.hidden=false
 orderDone.querySelector('button').focus({preventScroll:true})
 order.scrollTop=0
}
const state={on:true,playing:false,record:1,side:'A',rpm:33,track:1,volume:50,bt:0,view:'home'}
let ctx,gain,beat=0,pulse,back
function audio(){
 clearTimeout(pulse)
 if(!state.playing){if(gain)gain.gain.setTargetAtTime(0,ctx.currentTime,.025);return}
 if(!ctx){
   ctx=new AudioContext()
   gain=ctx.createGain()
   gain.connect(ctx.destination)
 }
 ctx.resume()
 gain.gain.setTargetAtTime(state.volume/100,ctx.currentTime,.02)
 const tick=()=>{
  const t=ctx.currentTime, speed=state.rpm===45?1.35:1
  const scale=[[0,7,10,14,12,10,7,3],[0,4,7,11,9,7,4,2],[0,3,5,10,12,15,10,5]][state.record-1]
  const root=[110,146.83,130.81][state.record-1]*speed*2**((state.track-1)/12)
  function note(f,d,v,type){
    const osc=ctx.createOscillator(),env=ctx.createGain()
    osc.type=type;osc.frequency.value=f
    env.gain.setValueAtTime(0,t)
    env.gain.linearRampToValueAtTime(v,t+.018)
    env.gain.exponentialRampToValueAtTime(.0001,t+d)
    osc.connect(env).connect(gain);osc.start(t);osc.stop(t+d)
  }
  const n=beat++%8
  note(root*2**(scale[state.side==='A'?n:7-n]/12)*2,1.2,.18,'sine')
  if(n%2===0)note(root*(n===6?.75:1),.85,.22,'triangle')
  if(n%4===0)note(59,.22,.32,'sine')
  pulse=setTimeout(tick,(365-state.record*26)/speed)
 }
 tick()
}
const player=$('.panel'),screen=$('#screen')
const button=(k,txt,selected,label)=>`<button data-k="${k}" ${selected==null?'':'aria-pressed="'+selected+'"'} ${label?'aria-label="'+label+'"':''}>${txt}</button>`
const choices=(arr,current)=>arr.map(v=>button(v,typeof v==='number'&&v<4?pad(v):v,current===v)).join('')
const devices=['Динамики','Studio Buds','Headphones 02']
function render(){
 const {on,record,side,rpm,track,volume,playing,view,bt}=state
 const focused=screen.contains(document.activeElement)?document.activeElement.dataset.k:null
 const bluetooth='<svg viewBox="0 0 20 32" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7L17 23 10 30V2L17 9 2 25"/></svg>'
 const views={
 home:`<div><small>RECORD</small>${button('records',pad(record)+' <em>/ 03 ﹀</em>',null,'Пластинка '+record+' из 3')}</div>•<div><small>SIDE</small><div class="choices">${choices(['A','B'],side)}</div></div>•<div><small>RPM</small><div class="choices">${choices([33,45],rpm)}</div></div>•${button('bt',bluetooth,!!bt,'Bluetooth')}`,
 records:`<small>RECORD</small><div class="choices records">${choices([1,2,3],record)}</div>`,
 volume:`<small>VOLUME</small><div class="meter" style="--v:${volume}%">${volume}%</div>`,
 bt:'<small>BLUETOOTH</small><div class="devices">'+devices.slice(1).map((name,j)=>button('dev'+(j+1),name+(bt===j+1?'<b>Connected</b>':'<em>Not connected</em>'))).join('')+'</div>'
 }
 screen.innerHTML=on?`<div class="lcd">${views[view]}<span class="battery">▰ 86%</span>${view==='records'||view==='bt'?'<div class="back">'+button('home','↶',null,'Назад')+'</div>':''}</div>`:''
 if(focused)(screen.querySelector('[data-k="'+focused+'"]')||screen.querySelector('[data-k="records"]')||screen.querySelector('button'))?.focus({preventScroll:true})
 all('.panel>button').forEach(b=>b.disabled=!on&&b.dataset.k!=='power')
 $('[data-k=power]').setAttribute('aria-pressed',on)
 $('[data-k=play]').textContent=playing?'Ⅱ':'▶'
 $('[data-k=play]').setAttribute('aria-label',playing?'Пауза':'Воспроизведение')
 $('#info').textContent=on?`${playing?'Играет':'Пауза'} · ${pad(record)}${side} · Трек ${pad(track)} · ${rpm===33?'33⅓':45} RPM · ${volume}% · ${devices[bt]}`:'Питание выключено'
 window.vim3d?.sync(state)
 document.body.style.setProperty('--rate',rpm===33?'1.8s':'1.333s')
 document.body.classList.toggle('playing',playing&&record===1)
}
function act(k){
 clearTimeout(back)
 const s=state
 s.view='home'
 if(k==='power'){s.on=!s.on;s.playing=false}
 if(k==='play'){s.on=true;s.playing=!s.playing}
 if(k==='records'||k==='bt')s.view=k
 if(k.startsWith('dev')){s.bt=s.bt===+k[3]?0:+k[3];s.view='bt'}
 if(['1','2','3'].includes(k)){
   s.record=+k;s.track=1;beat=0
 }
 if(k==='A'||k==='B'){s.side=k;s.track=1;beat=0}
 if(k==='33'||k==='45')s.rpm=+k
 if(k==='prev'||k==='next'){s.track=(s.track+(k==='next'?0:2))%4+1;beat=0}
 if(k==='plus'||k==='minus'){
   s.volume=Math.max(0,Math.min(100,s.volume+(k==='plus'?5:-5)))
   s.view='volume'
   back=setTimeout(()=>{s.view='home';render()},1400)
 }
 render()
 if(!['records','bt','home'].includes(k))audio()
}
player.onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k)act(k)}
render()
const observer=new IntersectionObserver(items=>items.forEach(({isIntersecting,target})=>{
 if(isIntersecting){target.classList.add('reveal');observer.unobserve(target)}
}),{threshold:.12})
document.documentElement.classList.add('titles-ready')
all('main h2,.panel').forEach(el=>observer.observe(el))

// Keep the feature text in normal document flow. The nearest row drives the cutaway.
const tour=$('.tour'),tourStage=$('.tour-stage'),rows=all('.features dl div')
const tourScenes=[
 ['face',shell()],['side',groups.design[1][3]],['read',diagram('tech',1)],
 ['field',diagram('tech',0)],['shared',svg('<rect x="102" y="102" width="196" height="196" rx="10" fill="#ef4339"/><circle cx="200" cy="200" r="80" fill="#222"/><circle cx="200" cy="200" r="29" fill="#eeeFEB"/>'+triple(i=>`<path d="M${73-i*24} ${166-i*18}q${-14-i*6} ${34+i*18} 0 ${68+i*36} M${327+i*24} ${166-i*18}q${14+i*6} ${34+i*18} 0 ${68+i*36}"/>`))],['cap',controls]
]
let active=-1,waiting=false
function drawFeature(index){
 active=index
 rows.forEach((el,i)=>el.classList.toggle('current',i===index))
 if(window.vim3d?.tour)return window.vim3d.tour.select(index)
 const frame=document.createElement('div')
 tourStage.replaceChildren(frame)
 const [id,markup]=tourScenes[index]
 const src=window.VIM_MEDIA?.[id]
 // The pinned duplicate is decorative. Keep video controls in the primary scene.
 if(typeof src==='string'&&!/\.(mp4|webm)$/i.test(src))mount(frame,id,markup)
 else {frame.dataset.slot=id;frame.innerHTML=markup}
}
drawFeature(0)
function followFeatures(){
 waiting=false
 const area=tour.getBoundingClientRect()
 if(area.bottom<0||area.top>innerHeight)return
 const line=innerWidth<=760?tourStage.getBoundingClientRect().bottom+innerHeight*.16:innerHeight*.53
 const distances=rows.map(row=>{
  const box=row.getBoundingClientRect()
  return Math.abs(box.top+box.height/2-line)
 })
 const next=distances.indexOf(Math.min(...distances))
 if(next!==active)drawFeature(next)
 if(next===0)window.vim3d?.tour.reveal(tourProgress())
}
// Start when the housing is visible and finish before the second feature.
function tourProgress(){
 const top=tourStage.getBoundingClientRect().top
 return Math.max(0,Math.min(1,(innerHeight*.66-top)/(innerHeight*.42)))
}
function scheduleTour(){
 if(!waiting){waiting=true;requestAnimationFrame(followFeatures)}
}
addEventListener('scroll',scheduleTour,{passive:true})
addEventListener('resize',scheduleTour)
followFeatures()

// Keep the original diagrams and controls functional on devices without WebGL2.
const nearProduct=new IntersectionObserver(entries=>{
 if(!entries.some(entry=>entry.isIntersecting))return
 nearProduct.disconnect()
 const script=document.createElement('script')
 script.src='media/motion/viewer.js'
 script.onload=()=>window.VIMViewer?.({show,stopSequence,state,act,reducedMotion,tourIndex:()=>active,tourProgress})
 document.head.appendChild(script)
},{rootMargin:'650px 0px'})
for(const selector of ['.tour-stage','#design','#size','#load','#tech'])nearProduct.observe($(selector))

// Keep the decorative layers out of the compositor while the film fills the screen.
// A touching edge has zero area even when isIntersecting is true.
const vinylStack=$('.vinyl-stack')
const specs=$('#spec')
let stackFrame=0
function positionStack(){
 stackFrame=0
 const rect=specs.getBoundingClientRect()
 const travel=innerWidth<=760 ? innerHeight : (innerHeight+rect.height)*.66
 const t=Math.max(0,Math.min(1,(innerHeight-rect.top)/travel))
 vinylStack.style.setProperty('--spacing',.81+.32*t*t*(3-2*t))
}
function scheduleStack(){
 if(!stackFrame)stackFrame=requestAnimationFrame(positionStack)
}
const grooveView=new IntersectionObserver(entries=>{
 for(const entry of entries){
   const visible=entry.intersectionRatio>=.001
   entry.target.classList.toggle('groove-active',visible)
   if(entry.target===specs){
     if(visible){
       positionStack()
       addEventListener('scroll',scheduleStack,{passive:true})
       addEventListener('resize',scheduleStack)
     }else{
       removeEventListener('scroll',scheduleStack)
       removeEventListener('resize',scheduleStack)
     }
   }
 }
},{threshold:.001})
all('#overview,#design,#sound,#spec').forEach(section=>grooveView.observe(section))
