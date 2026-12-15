const $ = id => document.getElementById(id)
const world = $('world'), actor = $('actor'), dialog = document.querySelector('dialog')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
// Ordered junctions along the roads. Neighbors include shortcuts across the plaza.
// First seven nodes are entrances, then junctions clockwise from the train.
const points = [
 [200,157],[402,149],[580,153],[624,242],[549,357],[287,360],[149,260],
 [234,197],[304,161],[495,165],[537,219],[469,257],[431,305],
 [459,361],[382,329],[313,294],[270,250],[222,233],[308,209],[385,263]
]
const roads=[[0,7,8,1,9,2],[9,10,3],[10,11,12,13,4],[13,14,5],
 [14,15,16,17,6],[17,7],[8,18,16],[16,19,11],[19,14],[19,15],[19,12],[7,18]]
const graph=points.map(()=>[])
for(const road of roads) road.slice(1).forEach((b,i)=>{
 const a=road[i];graph[a].push(b);graph[b].push(a)
})
const entries=Object.entries(places)
const distance=([x,y],[a,b])=>Math.hypot(x-a,y-b)
let node=14, position=points[node], frame, held, audio, sound=false
const stamps=new Set()
function chime(){
 if(!sound)return
 const oscillator=audio.createOscillator(), gain=audio.createGain()
 oscillator.connect(gain).connect(audio.destination)
 gain.gain.value=.055
 gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.45)
 oscillator.frequency.value=660
 oscillator.start();oscillator.stop(audio.currentTime+.5)
}
$('sound').onclick=()=>{
 audio ??= new AudioContext()
 audio.resume()
 sound=!sound
 $('sound').setAttribute('aria-pressed',sound)
 $('sound').title=sound?'Mute sound':'Turn sound on'
 chime()
}
function place(element,[x,y]){
 element.style.left=x/8+'%'
 element.style.top=y/4.5+'%'
}
function addSubtitle(button,key){
 const subtitle=document.createElement('span')
 subtitle.className='destination-subtitle'
 subtitle.textContent=destinationSubtitles[key]
 button.append(subtitle)
}
addSubtitle(document.querySelector('#island [data-open="bag"]'),'bag')
for(const [key,[title,x,y]] of entries){
 const button=document.createElement('button')
 button.textContent=title
 addSubtitle(button,key)
 button.id='door-'+key
 button.className='stop'
 button.onclick=()=>visit(key)
 place(button,[x,y])
 world.append(button)
}
for(const parent of [$('arrival')]){
 for(let i=0;i<4;i++){
  const leaf=document.createElement('i')
  leaf.className='leaf'
  leaf.style.left=(18+i*24)+'%'
  leaf.style.animationDelay=-Math.random()*12+'s'
  parent.append(leaf)
 }
}
function draw(){
 place(actor,position)
 const view=$('viewport')
 view.scrollLeft=actor.offsetLeft-view.clientWidth/2
 view.scrollTop=world.offsetTop+actor.offsetTop-view.clientHeight/2
}
function nearby(){return entries.find(([,p])=>p[3]===node)}
function promptDoor(){
 const door=nearby()
 $('hint').textContent=door?'Enter '+door[1][0]+' →':'Choose a stop · '+stamps.size+'/7'
}
function route(target){
 const queue=[[node]], seen=new Set([node])
 for(const path of queue){
  const last=path[path.length-1]
  if(last===target)return path.slice(1)
  for(const next of graph[last])if(!seen.has(next)){
   seen.add(next);queue.push([...path,next])
  }
 }
}
function walk(target,done){
 actor.classList.remove('welcome')
 cancelAnimationFrame(frame)
 $('hint').textContent='Walking…'
 const path=route(target)
 if(distance(position,points[node])>0)path.unshift(node)
 actor.classList.add('walk')
 let time=performance.now()
 function step(now){
  let budget=reduced.matches?Infinity:Math.min(50,now-time)*.29
  time=now
  while(path.length){
   const next=points[path[0]], length=distance(next,position)
   actor.style.setProperty('--face',next[0]<position[0]?-1:1)
   if(length>budget){
    position=position.map((v,i)=>v+(next[i]-v)*budget/length)
    break
   }
   position=next;node=path.shift();budget-=length
  }
  draw()
  if(path.length)frame=requestAnimationFrame(step)
  else{
   frame=null;actor.classList.remove('walk');promptDoor()
   if(done)done()
   else if(held)move(held)
  }
 }
 frame=requestAnimationFrame(step)
}
function visit(key){
 held=null
 walk(places[key][3],()=>openPage(key))
}
function mapPoint(e){
 const rect=world.getBoundingClientRect()
 return [800*(e.clientX-rect.left)/rect.width,450*(e.clientY-rect.top)/rect.height]
}
function doorAt(p){
 return entries.find(([,v])=>distance(p,[v[1],v[2]+27])<46)
}
world.onclick=e=>{
 if(e.target!==world)return
 const p=mapPoint(e)
 const door=doorAt(p)
 if(door)visit(door[0])
 else walk(points.map((_,i)=>i).sort((a,b)=>distance(points[a],p)-distance(points[b],p))[0])
}

// Reuse map copy and hit areas for mouse, keyboard and the touch travel menu.
const tips=new Map()
let inspecting=null
function clearPreview(){
 if(!inspecting)return
 tips.get(inspecting).hidden=true
 inspecting.classList.remove('inspecting')
 world.classList.remove('inspecting')
 inspecting=null
}
function preview(control){
 if(control===inspecting)return
 clearPreview()
 if(!control||dialog.open||frame)return
 inspecting=control
 const tip=tips.get(control)
 const box=control.getBoundingClientRect()
 control.classList.add('inspecting')
 world.classList.toggle('inspecting',world.contains(control))
 tip.hidden=false
 const x=box.left+(box.width-tip.offsetWidth)/2
 const above=box.top-tip.offsetHeight-12
 tip.style.left=Math.max(12,Math.min(x,innerWidth-tip.offsetWidth-12))+'px'
 tip.style.top=Math.max(8,Math.min(above>8?above:box.bottom+14,innerHeight-tip.offsetHeight-8))+'px'
}
function describe(control,copy){
 const tip=document.createElement('div')
 tip.className='preview'
 tip.id='preview-'+tips.size
 tip.setAttribute('role','tooltip')
 tip.textContent=copy
 tip.hidden=true
 document.body.append(tip)
 tips.set(control,tip)
 control.setAttribute('aria-describedby',tip.id)
 control.addEventListener('focus',()=>{if(control.matches(':focus-visible'))preview(control)})
 control.addEventListener('blur',clearPreview)
}
for(const [key,v] of entries)describe($('door-'+key),v[4])
for(const control of document.querySelectorAll('main [data-open]'))describe(control,previews[control.dataset.open])
document.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||e.buttons)return
 const control=e.target.closest('button')
 const door=e.target===world && doorAt(mapPoint(e))
 preview(door?$('door-'+door[0]):tips.has(control)?control:null)
})
document.addEventListener('pointerdown',clearPreview)
document.addEventListener('keydown',clearPreview)
document.documentElement.addEventListener('pointerleave',clearPreview)
$('viewport').addEventListener('scroll',clearPreview)
window.addEventListener('resize',clearPreview)
window.addEventListener('blur',clearPreview)
const directions={arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}
function move([dx,dy]){
 const [x,y]=points[node]
 const score=i=>((points[i][0]-x)*dx+(points[i][1]-y)*dy)/distance(points[i],points[node])
 const best=graph[node].slice().sort((a,b)=>score(b)-score(a))[0]
 if(score(best)>.15)walk(best)
}
document.addEventListener('keydown',e=>{
 if(dialog.open||$('island').hidden||e.metaKey||e.ctrlKey||e.altKey)return
 const key=e.key.toLowerCase()
 const dir=directions[({w:'arrowup',a:'arrowleft',s:'arrowdown',d:'arrowright'})[key]||key]
 if(dir){
  e.preventDefault()
  held=dir
  if(!frame)move(dir)
 }else if(!e.repeat){
  if(key==='e'&&!frame)$('hint').click()
  if(key==='m')openPage('map')
  if(key==='b')openPage('bag')
 }
})
window.onkeyup=window.onblur=()=>held=null
$('start').onclick=()=>{
 actor.classList.toggle('welcome',node===14)
 $('arrival').hidden=true;$('island').hidden=false
 promptDoor();draw();$('hint').focus({preventScroll:true});chime()
}
$('return').onclick=()=>{
 cancelAnimationFrame(frame);frame=null;held=null;actor.classList.remove('walk')
 $('island').hidden=true;$('arrival').hidden=false;$('start').focus()
}
$('hint').onclick=()=>openPage(nearby()?.[0]||'map')
window.onresize=()=>{if(!$('island').hidden)draw()}

const button=(id,label)=>'<button data-open="'+id+'">'+label+'</button>'
const story=([title,problem,approach,result,tools])=>
 '<h3>'+title+'</h3><p>'+problem+'</p><p>'+approach+'</p><p><b>'+result+'</b></p><small>'+tools+'</small>'
const timeline=chapters.slice().reverse().map(c=>
 '<details><summary>'+c.dates+' · '+c.company+'<br><b>'+c.title+'</b></summary><p>'+c.details.join('</p><p>')+'</p></details>').join('')
const studyStations=Object.fromEntries(Object.entries(observations).map(([id,o])=>[o.study,id]))
const skills=Object.entries(cases).map(([id,c])=>button(studyStations[id]||(id==='factory'?'notes':id),c[4])).join('')
function openPage(key){
 actor.classList.remove('welcome')
 clearPreview()
 if(!hall.hidden)stopJourney()
 held=null;cancelAnimationFrame(frame);frame=null;actor.classList.remove('walk')
 if(places[key]){
  stamps.add(key);$('door-'+key).classList.add('visited');promptDoor()
 }
 if(key==='station')return showPlatform()
 if(key==='factory'){
  if(dialog.open)dialog.close()
  return enterHall()
 }
 const visual=factoryVisual(key)
 const pages={
  projects:['Selected work','Projects',Object.values(cases).map(([title,problem,approach,result,tools])=>
   '<details class="project"><summary><b>'+title+'</b><span>'+result+'</span></summary><p>'+problem+'</p><p>'+approach+'</p><small>'+tools+'</small></details>').join('')+button('factory','Explore Data Factory')+button('sky','Explore Observatory')],
  home:['Joanna’s cottage','Meet Joanna','<p>'+profile+'</p><p>MS in Business Analytics · UC Irvine</p>'+button('station','Career journey')+button('post','Get in touch')],
  role:roleDetails(stop),
  cafe:['Coffee Shop · West Pier','Take a window seat','<p>A ferry glides past the window. Something stirs beneath the table.</p>'+button('cat','Peek under the table')],
  cat:['West Pier · Discovery','A regular at the café','<p>A sleepy tabby blinks at you. A tiny brass tag reads “Joins”. Apparently, this cat brings tables together.</p>'+button('cafe','Back to the window')],
  post:['Post Office · Seattle, WA','Let’s talk','<p>Open to Analytics and Data Engineering roles.</p>'+contactLinks],
  bag:['Backpack · Select a skill set','Tools in use',skills+'<p>Also in my kit · Go, gRPC, Kafka, AWS, Terraform and Grafana.</p>'+button('station','See career history')],
  map:['Town map · '+stamps.size+' of 7 visited','Fast travel','<p>Walk with arrows or WASD. Press E at a door. Tap the paths or choose a stop below.</p>'+entries.map(([k,v])=>'<button data-travel="'+k+'">'+(stamps.has(k)?'✓ ':'')+v[0]+' · '+v[4]+'</button>').join('')],
  recruit:['Seattle · Analytics & Data Engineering','Joanna Yeh','<p>'+profile+'</p>'+contactLinks+'<h3>Experience</h3>'+timeline+'<h3>Projects</h3>'+Object.values(cases).map(c=>'<details><summary>'+c[0]+'</summary>'+story(c)+'</details>').join('')+button('bag','Technical skills')],
 }
 const observation=observatoryPage(key)
 const workshop=workshopPage(key)
 const [label,title,body]=workshop||observation||factoryPage(key)||pages[key]||[places[key]?.[0]||'Data Factory','Project notes',story(cases[key==='notes'?'factory':key])]
 dialog.classList.toggle('observatory',!!observation||!!workshop)
 dialog.classList.toggle('demo',!!visual)
 $('page').innerHTML=visual+'<article><small>'+label+'</small><h2 id="heading" tabindex="-1">'+title+'</h2>'+body+'</article>'
 if(observation)connectObservation(key)
 if(key==='cleaning/review')connectReview()
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('heading').focus({preventScroll:true});chime()
}
document.onclick=e=>{
 const {open,travel,station}=e.target.closest('button')?.dataset||{}
 if(station){dialog.close();approach(machines.indexOf(station),true)}
 if(open)openPage(open)
 if(travel){dialog.close();if(!hall.hidden)exitHall();if(!rail.hidden)leaveRail();visit(travel)}
 if(e.target===dialog||e.target===$('close'))dialog.close()
}
