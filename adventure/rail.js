const rail=$('rail'), car=$('car'), platform=$('platform')
const lastStop=chapters.length-1
let stop=lastStop
const visited=new Set()
const ticketNumber=i=>String(i+1).padStart(2,'0')
function roleDetails(i){
 const c=chapters[i]
 return [c.company+' · '+c.dates,c.title,(c.team?'<h3>'+c.team+'</h3>':'')+
  c.details.map(p=>'<p>'+p+'</p>').join('')+'<hr><b>'+c.tools+'</b>']
}

function showPlatform(){
 if(dialog.open)dialog.close()
 if(!hall.hidden)exitHall()
 $('resumeTrain').hidden=true
 $('island').hidden=true
 rail.hidden=false
 car.hidden=true
 platform.hidden=false
 clearPreview()
 rail.scrollTop=0
 $('departures').children[stop].focus({preventScroll:true})
 chime()
}
function leaveRail(){
 clearPreview()
 rail.hidden=true
 $('island').hidden=false
 draw()
 promptDoor()
 $('hint').focus({preventScroll:true})
}
function board(index){
 if(index<0||index>lastStop)return
 clearPreview()
 const direction=index<stop?-1:1
 stop=index
 visited.add(index)
 const c=chapters[index]
 platform.hidden=true
 car.hidden=false
 rail.scrollTop=0
 $('scenery').className=c.scene
 $('scenery').setAttribute('aria-label',c.view)
 $('pass').innerHTML=`
  <small>Stop ${ticketNumber(index)} · ${c.company}</small>
  <h2>${c.title}</h2>
  <div>${c.team?c.team+' · ':''}${c.dates}</div>
  <hr><p>${c.summary}</p>
  ${c.highlights.map(line=>'<strong>'+line+'</strong>').join('')}
  ${c.link?'<button id="connection" class="primary">Visit '+c.link+' →</button>':''}
  <button class="link" data-open="role">Read role details</button>`
 if(c.link)$('connection').onclick=connect
 Array.from($('line').children).forEach((item,i)=>item.setAttribute('aria-current',i===index?'step':'false'))
 $('departures').children[index].classList.add('visited')
 $('prior').disabled=index===0
 $('next').disabled=index===lastStop
 $('counter').textContent=visited.size===chapters.length?'All stops visited ✓':visited.size+' of '+chapters.length+' visited'
 if(!reduced.matches){
  $('scenery').animate([{opacity:.45,transform:'translateX('+direction*3+'%) scale(1.1)'},{opacity:1,transform:'none'}],{duration:690,easing:'ease-out'})
  $('pass').animate([{opacity:0,transform:'translateY(20px) rotate(-2deg)'},{opacity:1,transform:'none'}],{duration:370,easing:'ease-out'})
 }
 if(!car.contains(document.activeElement)||document.activeElement.disabled)$('pass').focus({preventScroll:true})
 chime()
}
function connect(){
 if(chapters[stop].link==='Observatory')return openPage('sky')
 rail.hidden=true
 $('resumeTrain').hidden=false
 openPage('factory')
 if(chapters[stop].link==='Signal Tower')approach(machines.indexOf('signal'),true)
}
function backToTicket(){
 exitHall()
 $('island').hidden=true
 rail.hidden=false
 board(stop)
}
chapters.forEach((c,i)=>{
 const row=document.createElement('button')
 row.innerHTML='<time>'+c.year+'</time><span>'+c.stop+'</span>'
 row.onclick=()=>board(i)
 $('departures').append(row)
 describe(row,c.title+' · '+c.company)
 const marker=document.createElement('button')
 marker.textContent=c.year
 marker.setAttribute('aria-label',c.year+' · '+c.stop)
 marker.onclick=row.onclick
 $('line').append(marker)
})
$('railExit').onclick=leaveRail
$('allStops').onclick=showPlatform
$('boardTrain').onclick=$('current').onclick=()=>board(lastStop)
$('prior').onclick=()=>board(stop-1)
$('next').onclick=()=>board(stop+1)
$('resumeTrain').onclick=backToTicket
document.addEventListener('keydown',event=>{
 if(rail.hidden||dialog.open||event.altKey||event.metaKey||event.ctrlKey)return
 if(event.key==='Escape')return car.hidden?leaveRail():showPlatform()
 if(car.hidden){
  if(['ArrowUp','ArrowDown'].includes(event.key)){
   event.preventDefault()
   const rows=Array.from($('departures').children)
   const index=rows.indexOf(document.activeElement)
   rows[Math.max(0,Math.min(lastStop,index+(event.key==='ArrowDown'?1:-1)))].focus()
  }
 }else if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
  event.preventDefault()
  board(stop+(event.key==='ArrowRight'?1:-1))
 }
})
let touchOrigin
car.addEventListener('touchstart',e=>{touchOrigin=e.touches.length===1?e.touches[0]:null},{passive:true})
car.addEventListener('touchend',e=>{
 if(!touchOrigin)return
 const end=e.changedTouches[0], dx=end.clientX-touchOrigin.clientX
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(end.clientY-touchOrigin.clientY)*1.5)board(stop-Math.sign(dx))
 touchOrigin=null
},{passive:true})
