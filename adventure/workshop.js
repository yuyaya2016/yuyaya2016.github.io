// Fictional records and fixed suggestions. No model calls or uploads.
const sampleLeads = [
 ['Fern Café','Street address','18  pine st','18 Pine St'],
 ['Juniper Kitchen','US ZIP code','981 01','98101'],
 ['Harbor Market','US phone','206.555.0142','(206) 555-0142'],
 ['Cedar Bakery','US phone','206-555-01',null]
]

function leadReview(review){
 const rows=sampleLeads.map(([name,field,raw,suggestion])=>{
  const choice=suggestion
   ? '<select aria-label="Review '+name+'"><option value="">Review…</option><option value="accept">Accept</option><option value="hold">Hold</option></select>'
   : '<b>Held · missing digits</b>'
  return '<tr><th scope="row">'+name+'<span>'+field+'</span></th><td>'+raw+'</td>'+
   (review?'<td>'+(suggestion||'Verify with source')+'</td><td>'+choice+'</td>':'')+'</tr>'
 }).join('')
 return '<div class="lead-list"><table><caption>Fictional leads · Simulated suggestions</caption><thead><tr><th>Lead</th><th>Original</th>'+
  (review?'<th>Suggested</th><th>Decision</th>':'')+'</tr></thead><tbody>'+rows+'</tbody></table></div>'+
  (review?'<p id="counts" role="status"></p><button id="approve" disabled>Approve sample upload</button>'+button('cleaning','Reset demo')
    :button('cleaning/review','Run simulated cleaning'))
}

function connectReview(){
 const choices=Array.from(document.querySelectorAll('.lead-list select'))
 const approve=$('approve')
 function update(){
  const accepted=choices.filter(c=>c.value==='accept').length
  const pending=choices.filter(c=>!c.value).length
  const held=sampleLeads.length-accepted-pending
  $('counts').textContent=accepted+' ready · '+held+' held · '+pending+' awaiting review'
  approve.disabled=pending>0||!accepted
 }
 choices.forEach(c=>c.onchange=update)
 approve.onclick=()=>{
  choices.forEach(c=>c.disabled=true)
  approve.disabled=true
  $('counts').textContent+=' · Sample approved. Nothing was sent to Salesforce.'
 }
 update()
}

function workshopPage(key){
 const [station,phase]=key.split('/')
 const back=button('lab','← All stations')
 if(station==='lab'){
  const stations=[['validation','Validation Bot','Migration checks · Completed'],
   ['cleaning','Data Cleaning Lab','Lead list uploads · Pilot'],
   ['sync','Prototype Bench','Merchant onboarding · Prototype'],
   ['haven','Idea Studio','HavenStudio · Personal project']]
  return ['Applied AI & Prototyping','Innovation Workshop','<div class="sky-room workshop-room">'+
   stations.map(([id,name,topic])=>button(id,'<b>'+name+'</b><span>'+topic+'</span>')).join('')+'</div>']
 }
 if(station==='haven'){
  const h=havenStudio
  return ['Idea Studio · Personal project','HavenStudio',`
   <figure class="haven-photo"><a href="art/haven-studio.jpg" target="_blank" rel="noopener">
   <img src="art/haven-studio.jpg" width="1280" height="720" alt="HavenStudio’s Design studio showing a conversation about a dream home alongside the design brief">
   View full-size screenshot ↗</a></figure>
   <div class="haven-story"><section>
   <div class="haven-example"><small>Example search</small>
   <blockquote>“${h.example}”</blockquote>
   <details><summary>What could the agent look for?</summary>
   <ul>${h.clues.map(clue=>'<li>'+clue+'</li>').join('')}</ul></details></div></section>
   <section><h3>A home search in my own words</h3>
   <p>${h.story}</p><p>${h.approach}</p></section></div>`+back]
 }
 if(station==='cleaning'){
  const [title,problem,approach,,skills]=cases.cleaning
  const demo=phase?leadReview(phase==='review'):
   '<p>'+problem+'</p><p>'+approach+'</p><small>'+skills+'</small><p>'+button('cleaning/load','Load sample lead list')+'</p>'
  return ['Data Cleaning Lab · Pilot',title,demo+'<hr>'+back+button('sorter','Data Factory · '+exhibits.sorter.title+' →')]
 }
 if(station==='validation'){
  const [title,question,approach,result]=cases.lab
  const checked=phase==='checked'
  return ['Validation Bot · Completed',title,'<p>'+question+' '+approach+'</p><b>'+result+'</b>'+
   '<h3>Sample reconciliation</h3><p>Source IDs: A, B, C. Migrated IDs: A, B, B.</p>'+
   (checked?'<p>Both lists contain three rows, but B appears twice and C is missing. Compare IDs before approving the migration.</p>'+button('validation','Reset checks'):button('validation/checked','Check records'))+
   '<hr>'+back+button('control','Migration Control →')]
 }
 if(station==='sync'){
  const stages=['Read a sample onboarding update from a first-party database.','Pass the update through a Go service using gRPC.','Show the new onboarding status in Salesforce.']
  const i=Number(phase||0)
  return ['Prototype Bench · Prototype','Self-service merchant onboarding',
   '<p>I built a Go and gRPC service to sync data between first-party databases and Salesforce.</p><h3>Illustrative workflow</h3>'+
   steps(['Source','Go + gRPC','Salesforce'],i)+'<p>'+stages[i]+'</p>'+
   button('sync/'+((i+1)%stages.length),i===2?'Replay':'Next step →')+'<hr>'+back]
 }
}
