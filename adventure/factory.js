// The player follows the central aisle and approaches either side of a machine.
const hall=$('hall'), floor=$('floor'), visitor=$('visitor')
const machines=Object.keys(exhibits)
let selected=-1, journey
function stationLabel(id){
 const item=exhibits[id]
 return item.title+'<span>'+item.subtitle+'</span>'
}
machines.forEach((id,i)=>{
 const target=document.createElement('button')
 target.className='station '+id
 target.innerHTML='<b>'+stationLabel(id)+'</b>'
 target.onclick=()=>approach(i,true)
 floor.append(target)
 describe(target,exhibits[id].tip)
})
floor.addEventListener('click',e=>{
 if(e.target!==floor)return
 const rect=floor.getBoundingClientRect()
 const x=(e.clientX-rect.left)/rect.width
 const y=(e.clientY-rect.top)/rect.height
 if(Math.abs(x-.49)<.06){
  stopJourney()
  selected=-1
  place(visitor,[390,286])
  $('operate').textContent='Choose a station'
 }else approach((y>.56?2:0)+(x>.49?1:0),false)
})
function stopJourney(){
 journey?.cancel()
 journey=null
 visitor.classList.remove('walk')
}
function enterHall(){
 clearPreview()
 $('island').hidden=true
 hall.hidden=false
 selected=-1
 place(visitor,[390,286])
 $('operate').textContent='Choose a station'
 $('operate').focus({preventScroll:true})
 chime()
}
function exitHall(){
 $('resumeTrain').hidden=true
 stopJourney()
 clearPreview()
 hall.hidden=true
 $('island').hidden=false
 draw()
 promptDoor()
 $('hint').focus({preventScroll:true})
}
$('exit').onclick=exitHall
function approach(index,activate){
 stopJourney()
 clearPreview()
 const side=index%2?1:-1
 const x=390+side*101, y=index<2?245:292
 visitor.style.setProperty('--face',side)
 const start={left:visitor.style.left,top:visitor.style.top}
 selected=index
 const id=machines[index]
 $('operate').textContent='Open '+exhibits[id].title+' →'
 function arrive(){
  place(visitor,[x,y])
  stopJourney()
  if(activate)openPage(id)
 }
 if(reduced.matches||!floor.offsetWidth)return arrive()
 visitor.classList.add('walk')
 journey=visitor.animate([start,{left:start.left,top:'59%'},{left:x/8+'%',top:'59%'},{left:x/8+'%',top:y/4.5+'%'}],{duration:550,easing:'ease-in-out'})
 journey.onfinish=arrive
}
$('operate').onclick=()=>openPage(machines[selected]||'guide')
document.addEventListener('keydown',e=>{
 if(hall.hidden||dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
 const key=e.key.toLowerCase()
 const dir=directions[({w:'arrowup',a:'arrowleft',s:'arrowdown',d:'arrowright'})[key]||key]
 if(dir){
  e.preventDefault()
  const i=Math.max(0,selected)
  approach(dir[0]?i-i%2+Number(dir[0]>0):i%2+2*Number(dir[1]>0),false)
  $('operate').focus({preventScroll:true})
 }else if(key==='e')$('operate').click()
 else if(key==='escape')exitHall()
 else if(key==='m')openPage('guide')
 else if(key==='b')openPage('bag')
})
const projectIds=machines.filter(id=>exhibits[id].study)
const steps=(labels,active)=>'<div class="strip">'+labels.map((name,i)=>'<span class="'+(i<=active?'lit':'')+'">'+name+'</span>').join('')+'</div>'
function factoryPage(key){
 const [action,id,number]=key.split('/')
 if(action==='guide')return ['Data Factory','Station guide',machines.map(k=>'<button data-station="'+k+'">'+stationLabel(k)+'</button>').join('')+button('map','Town map')]
 if(action==='study'){
  const item=exhibits[id]
  const [title,...details]=cases[item.study]
  return [item.title,title,story(['Business problem',...details])+button(id,'Try simulation')+button('diagram/'+id,'View architecture')]
 }
 if(action==='diagram'||action==='plans'){
  const project=id||projectIds[0]
  const item=exhibits[project], n=Number(number||0)
  const choices=projectIds.map(k=>'<button aria-pressed="'+(project===k)+'" data-open="diagram/'+k+'">'+exhibits[k].title+'</button>').join('')
  return ['Blueprint Table · Illustrative flow',item.title,'<h3>'+item.flow[n]+'</h3><p>'+item.notes[n]+'</p><hr><div class="sheets">'+choices+'</div>'+button('study/'+project,'Read case study')]
 }
 const item=exhibits[action]
 if(!item)return
 const state=id||'0'
 let body=''
 if(action==='control'){
  const n=Number(state)
  const [title,copy,next]=migrationSteps[n]
  body=steps(['Inspect','Map','Validate','Switch'],n-1)+'<h3>'+title+'</h3><p>'+copy+'</p>'+button('control/'+((n+1)%5),next)
 }else if(action==='sorter'){
  const done=state==='batch', single=state==='single'
  body='<p>Each letter is an account ID. Compare the lookup strategies.</p>'
  if(done)body+='<p>One batch, three unique accounts. Two repeats flagged. Production matching went from up to a week to under five minutes.</p>'
  if(single)body+='<p>Five separate lookups, including repeated checks for A and B. Each request adds waiting time.</p>'
  body+=button('sorter/single','Check one by one')+button('sorter/batch','Run batch match')
  body+='<hr>'+button('cleaning','Explore lead cleaning · Pilot')
 }else{
  const failed=state==='fail', delivered=state==='sent'
  body=steps(item.flow,failed?2:delivered?3:0)+'<p>'+ (failed?'The destination timed out. Retry event #42 with the same ID to avoid a duplicate update.':delivered?'Delivered · Salesforce received the sample status update for merchant #42.':'Merchant #42 is ready for onboarding. Send a status update or simulate a timeout.')+'</p>'
  body+=delivered?button('signal','Reset demo'):button('signal/sent',failed?'Retry delivery':'Send event')+(failed?'':button('signal/fail','Simulate timeout'))
 }
 return [item.title+' · Illustrative demo',item.subtitle,body+'<hr>'+button('study/'+action,'Read case study')+button('diagram/'+action,'View architecture')]
}
