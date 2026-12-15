// Illustrative inputs are independent of the portfolio results in content.js.
const observations = {
 telescope: {
  name:'Impact Telescope', topic:'Merchant growth', study:'sky',
  slider:'Estimated orders without the initiative', range:[80,140,105],
  compare:n=>[['Observed orders',120],['Estimated orders',n]],
  explain:n=>n===120?'No estimated change.':Math.abs(120-n)+' '+(n<120?'more':'fewer')+' orders than expected. The estimate depends on the baseline.'
 },
 experiment: {
  name:'Experiment Lab', topic:'Advertising experiments', study:'ads',
  slider:'Strategy B conversions per 1,000 visitors', range:[10,90,55],
  compare:n=>[['Strategy A',4,'%'],['Strategy B',n/10,'%']],
  explain:n=>'With 1,000 visitors per strategy, B shows '+((n-40)*2.5).toFixed(1)+'% relative lift. This comparison alone does not establish statistical significance.'
 },
 audit: {
  name:'Performance Desk', topic:'Sales incentives', study:'payouts',
  slider:'Quota attainment (%)', range:[60,140,110],
  compare:n=>[['Recorded payout',1000,'','$'],['Expected payout',n*10,'','$']],
  explain:n=>'For a $1,000 target paid in proportion to attainment, '+(n===100?'the payout matches.':'the recorded payout is $'+Math.abs(n-100)*10+' too '+(n>100?'low.':'high.'))
 }
}

function observatoryPage(key){
 if(key==='sky'){
  const stops=Object.entries(observations).map(([id,o])=>
   '<button data-open="'+id+'"><b>'+o.name+'</b><span>'+o.topic+'</span></button>')
  return ['Analytics & Experimentation','Observatory','<div class="sky-room">'+stops.join('')+'</div>']
 }
 const o=observations[key]
 if(!o)return
 const [title,question,approach,result,skills]=cases[o.study]
 const [min,max,value]=o.range
 return ['Observatory · '+o.name,title,`
  <div class="sky-study">
   <section><h3>Business question</h3><p>${question}</p>
   <h3>My approach</h3><p>${approach}</p>
   <h3>Reported impact</h3><p><b>${result}</b></p><small>${skills}</small></section>
   <section class="sky-sample"><h3>Try it with sample data</h3>
   <label for="sky-input">${o.slider}</label>
   <input type="range" id="sky-input" min="${min}" max="${max}" value="${value}">
   <div id="sky-bars"></div><output for="sky-input" id="sky-reading"></output></section>
  </div>`+button('sky','← All stations')]
}

function connectObservation(key){
 const o=observations[key]
 if(!o)return
 const input=$('sky-input')
 function update(){
  const n=Number(input.value)
  const scale=Math.max(...o.compare(o.range[1]).map(row=>row[1]))
  $('sky-bars').innerHTML=o.compare(n).map(([name,value,end='',start=''])=>
   '<div>'+name+' <b>'+start+value+end+'</b><i style="width:'+100*value/scale+'%"></i></div>').join('')
  $('sky-reading').textContent=o.explain(n)
 }
 input.oninput=update
 update()
}
