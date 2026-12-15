// Each instrument renders the same state as its station controls.
function factoryVisual(key){
 const [station,state,step]=key.split('/')
 const blueprint=station==='plans'||station==='diagram'
 if(!blueprint&&!machines.includes(station))return ''
 const project=state||projectIds[0]
 const screen=blueprint?drawPlan(project,Number(step||0)):drawInstrument(station,state)
 return '<div class="instrument view-'+(blueprint?'plans':station)+'">'+screen+'</div>'
}

function drawPlan(project,active){
 const nodes=exhibits[project].flow.map((name,i)=>
  '<button aria-pressed="'+(active===i)+'" data-open="diagram/'+project+'/'+i+'"><em>0'+(i+1)+'</em>'+name+'</button>')
 return '<div class="drawing"><strong>Select a stage</strong><div class="circuit">'+nodes.join('')+'</div></div>'
}

function drawInstrument(station,state){
 const text=(x,y,label)=>'<text x="'+x+'" y="'+y+'">'+label+'</text>'
 const tile=(x,y,w,label,style='')=>'<g class="'+style+'"><rect x="'+(x-w/2)+'" y="'+(y-17)+'" width="'+w+'" height="34" rx="7"/>'+text(x,y+5,label)+'</g>'
 let title,graphic='',status
 if(station==='control'){
  const n=Number(state||0)
  title='Store → Parent account'
  status=['3 incoming records','ABC Co. → ABC Retail','3 active links','3 / 3 matched','New CRM online'][n]
  const targets=n>=2?[96,148,148]:[66,116,116]
  const labels=[n>=2?'ABC Retail':'ABC Co.','Valley Foods']
  ;['ABC Liquor Store','XYZ Market','MN Bakery'].forEach((name,i)=>{
   const y=60+i*48
   graphic+='<path class="wire '+(i===0&&n===1?'warn':'')+'" d="M162 '+y+' C192 '+y+' 198 '+targets[i]+' 228 '+targets[i]+'"/>'+tile(86,y,152,name)
  })
  labels.forEach((name,i)=>graphic+=tile(289,targets[i?2:0],122,name,n===1&&!i?'warn':n>=3?'live':''))
 }else if(station==='sorter'){
  const batch=state==='batch', single=state==='single'
  title='Lead conveyor'
  status=batch?'1 batch · 2 repeats flagged':single?'5 lookups · 5 requests':'5 records waiting'
  graphic='<rect x="19" y="92" width="322" height="32" rx="16"/>'
  for(let x=36;x<340;x+=24)graphic+='<circle cx="'+x+'" cy="108" r="8"/>'
  const ids=['A','B','A','C','B']
  ids.forEach((id,i)=>{
   const repeat=batch&&ids.indexOf(id)!==i
   const delay=single?i*.24:0
   graphic+='<g class="parcel" style="animation-delay:'+delay+'s">'+tile(56+i*62,repeat?153:73,45,id,repeat?'warn':state?'live':'')+'</g>'
  })
 }else{
  const failed=state==='fail', sent=state==='sent'
  title='Event #42'
  status=failed?'Timeout · retry #42':sent?'Delivered · 1 update':'Ready to send'
  graphic='<path d="M52 70 H308 V147 H52"/>'
  exhibits.signal.flow.forEach((label,i)=>{
   graphic+=tile(i===0||i===3?82:278,i<2?70:147,135,label,sent||i===0||failed&&i<3?'live':failed?'warn':'')
  })
  if(sent||failed)graphic+='<circle class="packet" r="7" style="offset-path:path(\'M150 70 H278 V147 H'+(failed?182:150)+'\')"/>'
 }
 return '<svg class="drawing" viewBox="0 0 360 216" role="img" aria-label="'+title+' · '+status+'">'+text(180,25,title)+graphic+text(180,202,status)+'</svg>'
}
