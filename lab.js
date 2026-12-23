// The lab runs entirely in the browser. All events and evaluation data are fictional.
const labViews={architecture:'Architecture',playground:'Playground',retrieval:'Retrieval',models:'Models',evaluations:'Evals',workflow:'My workflow'}
let runTimer
function stopRun(){clearTimeout(runTimer)}
function renderLab(part,sub){
 const page=Object.hasOwn(labViews,part)?part:'architecture'
 view.innerHTML=`<div class="lab">
  <div class="lab-title"><h2>AI Engineering</h2><span class="lab-dot">${page==='playground'&&sub==='recovery'?'SQLite replay':'Interactive demo'}</span></div>
  <div class="filters" role="group" aria-label="AI Engineering">${Object.entries(labViews).map(([key,label])=>`<a href="#ai/${key}" ${key===page?'class="active" aria-current="page"':''}>${label}</a>`).join('')}</div>
  <div id="lab-body"></div></div>`
 const el=view.querySelector('#lab-body')
 const renderer={architecture:architectureDemo,playground:playground,retrieval,models:modelComparison,evaluations:evaluations,workflow:workflow}
 renderer[page](el,sub)
}
const stages=[
 ['memory','Memory','What do we already know?','The customer has already shared an order number. I keep that reference and the last tool result in the conversation, even when the model changes.','Try a model outage','outage'],
 ['search','Retrieval','How do we find the right rule?','“Can I get my money back?” might match an article called “Returns”. The demo uses a hypothetical answer to find related words. The store policy supplies the facts.','Try retrieval','success'],
 ['loop','Agent loop','What should happen next?','The agent checks the order, looks at the result and decides whether it can act. If the order belongs to someone else, it stops and asks a person for help.','See a handoff','handoff'],
 ['tools','Tools','What if the same call runs twice?','I separate looking up an order from changing it. In this demo the refund has a unique key. A retry with that key returns the existing result and leaves the balance alone.','Replay a refund','duplicate'],
 ['fallback','Fallback','What if a model goes offline?','In this simulation, you can change the retry limit and watch what happens when one of two providers goes offline.','Simulate an outage','outage'],
 ['validation','Validation','Did the action really happen?','The simulator checks the reply against the result. If the draft says “refunded” but the tool only says “pending”, the agent must try again.','Catch a bad reply','validation']
]
function architectureDemo(el,key){
 let selected=Math.max(0,stages.findIndex(s=>s[0]===key))
 el.innerHTML=`<p class="intro">Reliability Lab is my independent simulation. Explore a fictional store’s support agent using the controls below.</p>
 <div class="architecture">
  <div class="circuit" role="group" aria-label="Agent components">
  <svg viewBox="0 0 320 320" aria-hidden="true" class="wires">
  <circle cx="160" cy="160" r="101" stroke-dasharray="2 6"/>
  ${stages.map((_,i)=>`<path d="M160 115V38" transform="rotate(${i*60} 160 160)"/>`).join('')}</svg>
  <div class="core">${loopArt()}</div>
  ${stages.map(([id,name],i)=>`<button data-node="${i}" style="--x:${50+35*Math.sin(i*Math.PI/3)}%;--y:${50-38*Math.cos(i*Math.PI/3)}%">${name}</button>`).join('')}
  </div>
  <div class="explain" aria-live="polite"></div>
 </div><a class="more lab-foot" href="#works/ai-agent">Read the production case study →</a>`
 const buttons=[...el.querySelectorAll('[data-node]')]
 function choose(i){
  buttons.forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i))
  el.querySelectorAll('.wires path').forEach((p,n)=>p.classList.toggle('hot',i===n))
  const [,title,question,answer,label,target]=stages[i]
  el.querySelector('.explain').innerHTML=`<small>0${i+1} / ${title}</small><h3>${question}</h3><p>${answer}</p><a class="more" href="${i===1?'#ai/retrieval':'#ai/playground/'+target}">${label} →</a>`
 }
 buttons.forEach((btn,n)=>btn.onclick=()=>choose(n))
 choose(selected)
}
const scenarios={
 success:'Successful refund',validation:'Failed validation',outage:'Provider outage',
 handoff:'Human escalation',duplicate:'Duplicate request',intermittent:'Intermittent faults'
}
// A walkthrough of the two fictional orders from refund-demo.js.
// The Node workers and SQLite files run locally in the source repository.
function refundReplay(el){
 const runs=[
  {order:483,label:'Worker crash',steps:[
    ['The payment went through','The provider recorded a $39 refund. The worker stopped before it could save the receipt in the app.','Pending','Receipt #2',1,'Restart worker'],
    ['A new worker picks it up','The app only knows the request is pending. The new worker sends the same order key and amount to the provider.','Retrying','Receipt #2',1,'Check receipt'],
    ['One payment, one receipt','The provider returns receipt #2. The app saves it and can answer the next request without calling the provider.','Receipt #2','Receipt #2',1,'Replay crash']
  ]},
  {order:482,label:'Two workers',steps:[
    ['Two workers see the same order','Both processes read the pending request before either can issue the $39 refund. I let them continue at the same time.','Pending','No receipt',0,'Release both'],
    ['One write wins','The provider records the first refund. A unique key in SQLite stops the second worker from inserting another one.','Processing','Receipt #1',1,'Check receipts'],
    ['Both get the same receipt','Each worker gets receipt #1. It doesn’t matter which process won the race. The order has one refund.','Receipt #1','Receipt #1',1,'Replay race']
  ]}
 ]
 el.innerHTML=`<div class="lab-legend"><span>Agent Reliability Lab</span><a href="https://github.com/leonsh10/agent-reliability-lab#run-it-locally" target="_blank" rel="noopener">Run locally ↗</a></div>
 <div class="refund-replay">
   <div class="choice" role="group" aria-label="SQLite scenario">${runs.map(r=>'<button>'+r.label+'</button>').join('')}</div>
   <div class="refund-screen" aria-live="polite" aria-atomic="true"></div>
   <div class="runline"><button class="secondary" data-previous>← Back</button><button class="cta" data-advance></button></div>
 </div>
 <p class="bench-note">A walkthrough of my local Node.js and SQLite experiment with fictional orders. <a href="#works/agent-reliability-lab">Read the case study →</a></p>
 <div class="path-links"><a href="#ai/playground/duplicate">Try the refund simulator →</a><a href="#ai/playground/outage">Simulate an outage →</a></div>`
 const buttons=[...el.querySelectorAll('.choice button')]
 const previous=el.querySelector('[data-previous]'),next=el.querySelector('[data-advance]')
 let active=0,position=0
 function paint(){
   const {order,steps}=runs[active]
   const [title,why,app,provider,count,action]=steps[position]
   buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',active===i))
   previous.disabled=position===0
   next.textContent=action+(position===steps.length-1?' ↻':' →')
   el.querySelector('.refund-screen').innerHTML=`<div class="refund-progress" aria-hidden="true">${steps.map((_,i)=>'<i class="'+(i<=position?'lit':'')+'"></i>').join('')}</div>
   <small>Order #${order} · Step ${position+1} of ${steps.length}</small><h3>${title}</h3><p>${why}</p>
   <dl><div><dt>App</dt><dd>${app}</dd></div><div><dt>Provider</dt><dd>${provider}</dd></div><div><dt>Refunds</dt><dd>${count}</dd></div></dl>`
 }
 buttons.forEach((btn,i)=>btn.onclick=()=>{active=i;position=0;paint()})
 previous.onclick=()=>{position=Math.max(0,position-1);paint()}
 next.onclick=()=>{position=(position+1)%runs[active].steps.length;paint()}
 paint()
}
function playground(el,sub){
 if(sub==='recovery')return refundReplay(el)
 const key=Object.hasOwn(scenarios,sub)?sub:'outage'
 const engine=ReliabilityLab
 const range=(title,name,min,max,step=1,unit='')=>`<label class="slider"><span>${title} <output data-for="${name}"></output></span><input type="range" aria-label="${title}" name="${name}" min="${min}" max="${max}" step="${step}" data-unit="${unit}"></label>`
 el.innerHTML=`<div class="lab-legend"><span>Reliability lab</span><a href="https://github.com/leonsh10/agent-reliability-lab" target="_blank" rel="noopener">Source & tests ↗</a></div>
 <p class="intro">Simulate a $39 refund or <a class="recovery-link" href="#ai/playground/recovery">replay a worker crash →</a></p>
 <div class="lab-desk">
 <div class="controls">
 <label>Scenario<select id="scenario">${Object.entries(scenarios).map(([k,name])=>`<option value="${k}" ${k===key?'selected':''}>${name}</option>`).join('')}</select></label>
 <div class="pair-label">Provider availability</div><div class="toggles">${['A','B'].map(id=>`<button data-provider="${id}"></button>`).join('')}</div>
 ${range('Retries per provider','retries',0,3)}
 ${range('Failure probability','failure',0,100,5,'%')}
 <details class="advanced"><summary>More controls</summary>
 <label>Provider order<select name="primary"><option value="A">A → B</option><option value="B">B → A</option></select></label>
 ${range('A latency','latencyA',50,2500,50,' ms')}
 ${range('B latency','latencyB',50,2500,50,' ms')}
 ${range('Invalid drafts','rejectedDrafts',0,2)}
 ${range('Refund attempts','copies',1,5)}
 <label class="permission"><input type="checkbox" name="authorized"> Order owner verified</label>
 </details>
 <div class="runline"><button class="cta" id="start">Run scenario</button><button class="reset" aria-label="Reset scenario" title="Reset scenario">↺</button></div>
 </div>
 <div class="monitor">
 <div class="trace-head"><small>Execution trace</small><span id="count"></span></div>
 <div class="counters"></div>
 <div id="outcome" role="status"></div><ol id="steps"></ol>
 </div></div>
 <details class="benchmark"><summary>Compare 100 trials <span>vs. zero retries</span></summary>
 <p>Each policy gets the same simulated requests and provider faults. The only difference is how often it retries. Times include handoffs up to the point of transfer.</p>
 <div class="totals"></div><div class="lab-legend"><span>Seeds 42–141</span><button class="save-data">Download JSON ↓</button></div></details>
 <p class="model-note">Local simulation with a virtual clock. No real orders, model calls or production measurements. <a href="#blog/retry-budget">How I’d choose a retry limit →</a></p>`
 const one=q=>el.querySelector(q)
 const scenario=one('#scenario'),start=one('#start'),steps=one('#steps'),result=one('#outcome'),count=one('#count')
 let settings, running=false, report
 function paintSummary(ms=0,attempts=0,refunds=0){
   one('.counters').innerHTML=[['Elapsed',(ms/1000).toFixed(2)+'s'],['Routing calls',attempts],['Refunds',refunds]]
     .map(([title,value])=>`<span>${title}<b>${value}</b></span>`).join('')
 }
 function compare(){
   const base=engine.batch({...settings,retries:0}), trial=engine.batch(settings)
   report={scenario:scenario.value,simulation:true,settings,base,trial,example:engine.simulate(settings)}
   const source=Experiments.retrieve(0).source
   if(settings.authorized)report.example.events.splice(1,0,{at:60,cost:0,stage:'Policy retrieved',detail:source.title+' · '+source.text,tone:'done'})
   const rows=[['Resolved','resolved'],['Handoffs','handoffs'],['Routing calls','attempts'],['P95 time','p95'],['Duplicates blocked','duplicates']]
   one('.totals').innerHTML=`<table><thead><tr><th>Metric</th><th>No retries</th><th>Current</th></tr></thead>
     <tbody>${rows.map(([label,k])=>`<tr><th>${label}</th><td>${base[k]}${k==='p95'?' ms':''}</td><td>${trial[k]}${k==='p95'?' ms':''}</td></tr>`).join('')}</tbody></table>`
 }
 function reset(){
   stopRun()
   running=false
   el.querySelectorAll('[data-provider]').forEach(btn=>{
     const id=btn.dataset.provider, online=settings['available'+id]
     btn.setAttribute('aria-pressed',online)
     btn.textContent=id+(online?' online':' offline')
   })
   el.querySelectorAll('input,select[name]').forEach(input=>{
     const value=settings[input.name]
     if(input.type==='checkbox')input.checked=value
     else input.value=value
     if(input.type==='range'){
      const label=value+input.dataset.unit
      one('[data-for="'+input.name+'"]').textContent=label
      input.setAttribute('aria-valuetext',label)
     }
   })
   count.textContent='Ready'
   start.textContent=settings.availableA&&settings.availableB?'Run scenario':'Simulate outage'
   paintSummary()
   steps.innerHTML=''
   result.textContent=''
   const p=settings.primary,q=p==='A'?'B':'A'
   const hint=!settings.authorized?'The order belongs to another account. Can a refund go through?':
     settings.copies>1?'Several requests share one refund key. Watch the refund count.':
     settings.rejectedDrafts?'Can we correct a bad reply without repeating the payment?':
     settings.failure?'Each call can time out. Compare 100 trials below.':
     'Which provider will handle the request?'
   one('.monitor .route-box')?.remove()
   steps.insertAdjacentHTML('beforebegin',`<div class="route-box"><div><i class="${settings['available'+p]?'':'down'}">${p}</i> → <i class="${settings['available'+q]?'':'down'}">${q}</i></div><p>${hint}</p></div>`)
   compare()
 }
 function preset(){
   settings=engine.options(engine.presets[scenario.value])
   reset()
 }
 scenario.onchange=()=>{
   history.replaceState(null,'','#ai/playground/'+scenario.value)
   lastRoute=location.hash
   preset()
 }
 el.querySelectorAll('[data-provider]').forEach(btn=>btn.onclick=()=>{
   const k='available'+btn.dataset.provider
   settings[k]=!settings[k]
   reset()
 })
 el.querySelectorAll('input,select[name]').forEach(field=>field.oninput=()=>{
   settings[field.name]=field.type==='checkbox'?field.checked:field.type==='range'?Number(field.value):field.value
   reset()
 })
 one('.reset').onclick=preset
 one('.save-data').onclick=()=>{
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
   link.download='simulated-results.json'
   link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),1000)
 }
 start.onclick=()=>{
   const immediate=running||paused||reduce.matches
   reset()
   const run=report.example
   const trace=run.events
   running=true
   one('.route-box').remove()
   start.textContent='Show result'
   let i=0,calls=0,refunds=0
   function advance(){
     const event=trace[i++]
     if(event.stage.startsWith('Provider '))calls++
     if(event.stage==='Refund issued')refunds++
     paintSummary(event.at,calls,refunds)
     steps.insertAdjacentHTML('beforeend',`<li class="${event.tone}"><b>${event.stage}</b><time>+${event.cost} ms</time><span>${event.detail}</span></li>`)
     count.textContent=i+' / '+trace.length
     if(i===trace.length){
       running=false
       count.textContent='Complete'
       start.textContent='Replay'
       paintSummary(run.metrics.ms,run.metrics.attempts,run.metrics.refunds)
       result.innerHTML='<b>'+(run.status==='resolved'?'Reply':'Handoff')+'</b> '+run.message
     }else if(immediate||paused||reduce.matches)advance()
     else runTimer=setTimeout(advance,300)
   }
   advance()
   if (one('.monitor').getBoundingClientRect().top>innerHeight*.65) one('.monitor').scrollIntoView({block:'start',behavior:reduce.matches||paused?'instant':'smooth'})
 }
 preset()
}
const configs=[
 ['Baseline',.012,1.9,84,90],['Version 2',.018,2.3,95,98],['Lightweight',.006,1.2,87,93]
]
function evaluations(el){
 el.innerHTML=`<p class="intro">Fictional results for the same 100 support conversations. Choose two runs to see the trade-offs.</p>
 <div class="bench">
 <div class="compare">${['Reference','Compare with'].map((name,i)=>`<label>${name}<select>${configs.map(([label],j)=>`<option value="${j}" ${i===j?'selected':''}>${label}</option>`).join('')}</select></label>`).join('')}</div>
 <div class="graphs"></div><p class="takeaway" aria-live="polite"></p></div>
 <p class="bench-note">These results are fictional. In my own evaluations, I repeat test cases to see whether an agent makes consistent choices. <a href="#blog/agent-evaluations">Which conversations would I read first? →</a></p>
 <p class="bench-note">What if the tool gets it right and the reply says something else? <a href="https://leonsh10.github.io/tracebench/?run=consistency" target="_blank" rel="noopener">Compare replies and calls ↗</a> · <a href="#works/tracebench">Read about Tracebench →</a></p>`
 const pair=[...el.querySelectorAll('select')]
 function display(){
  const [a,b]=pair.map(s=>configs[+s.value])
  const metrics=[['Cost per run',.02,v=>'$'+v.toFixed(3)],['Mean latency',3,v=>v.toFixed(1)+' s'],['Reply quality',100,v=>v+'/100'],['Correct tool calls',100,v=>v+'%']]
  el.querySelector('.graphs').innerHTML=metrics.map(([label,max,format],n)=>`<div><b>${label}</b>${[a,b].map(row=>`<div class="meter"><span aria-hidden="true"><i style="width:${row[n+1]*100/max}%"></i></span><strong aria-label="${row[0]} ${format(row[n+1])}">${format(row[n+1])}</strong></div>`).join('')}</div>`).join('')
  const price=(b[1]-a[1])*1000
  el.querySelector('.takeaway').textContent=b[0]+' costs $'+Math.abs(price).toFixed(2)+(price>0?' more':' less')+' per 1,000 runs. It picks the right tool in '+Math.abs(b[4]-a[4])+(b[4]>a[4]?' more':' fewer')+' of the 100 conversations.'
 }
 pair.forEach((sel,i)=>sel.onchange=()=>{
  const other=pair[1-i]
  if(sel.value===other.value)other.value=sel.dataset.prev
  pair.forEach(x=>x.dataset.prev=x.value)
  display()
 })
 pair.forEach(x=>x.dataset.prev=x.value)
 display()
 pairedReview(el)
}
const workflowSteps=[
 ['Specify','What should stay true?','I start with a failure case. A customer clicks twice after a timeout. The second request must return the first result. I put that constraint and the project conventions into the agent’s instructions.','Specification · AGENTS.md'],
 ['Split','Which tasks can run together?','Once we agree on the API contract, one agent can work on the handler while another builds the UI states. I keep their changes separate until the contract tests pass.','Parallel coding agents'],
 ['Connect','What context does each agent need?','I use MCP to connect tools and a custom harness to control the work. For this example, the agent needs the order schema and a test fixture. It can work without access to live orders.','MCP · Custom harnesses'],
 ['Review','What could still go wrong?','I ask a second agent to look for a counterexample. Then I read the diff myself. Would two simultaneous requests both pass the check before either writes to the database?','Code review · Concurrency'],
 ['Verify','Can I prove the fix works?','I want a test that fails on the old code and checks the final balance after a retry. I decide whether the change is ready and follow what happens in production.','Tests · Release · Monitoring']
]
function workflow(el){
 el.innerHTML=`<p class="intro">How I work with coding agents, using a checkout retry as an example.</p>
 <div class="workflow"><div class="lanes" role="group" aria-label="Workflow steps">${workflowSteps.map(([name],i)=>`<button><span>0${i+1}</span>${name}</button>`).join('')}</div><div class="step-info" aria-live="polite"></div></div>
 <a href="#blog/left-tomorrow" class="more lab-foot">Read “What if I left tomorrow?” →</a>`
 const nodes=[...el.querySelectorAll('button')]
 function choose(i){
  const [,question,answer,tech]=workflowSteps[i]
  nodes.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
  el.querySelector('.step-info').innerHTML=`<small>${tech}</small><h3>${question}</h3><p>${answer}</p><button class="more">${i===4?'Start again ↺':'Next · '+workflowSteps[i+1][0]+' →'}</button>`
  el.querySelector('.step-info button').onclick=()=>{choose((i+1)%5);el.querySelector('.step-info button').focus({preventScroll:true})}
 }
 nodes.forEach((btn,i)=>btn.onclick=()=>choose(i))
 choose(0)
}
function retrieval(el) {
 const api=Experiments
 el.innerHTML=`<div class="lab-legend"><span>Retrieval lab</span><a href="https://github.com/leonsh10/agent-reliability-lab/blob/main/experiments.js">Source ↗</a></div>
 <p class="intro">What if the customer and the policy use different words?</p>
 <div class="bench search-demo">
 <label>Customer question<select>${api.questions.map(([q],i)=>'<option value="'+i+'">'+q+'</option>').join('')}</select></label>
 <div class="switch-row"><label><input type="checkbox" checked> Expand with HyDE</label><label><input type="checkbox"> Hide the relevant policy</label></div>
 <div class="answer" aria-live="polite"></div></div>
 <p class="bench-note">This small demo uses word overlap and a written example for HyDE. In a real retrieval pipeline, a model generates a hypothetical document and we search with its embedding. I use the retrieved source to check the answer.</p>`
 const select=el.querySelector('select'),[expand,missing]=el.querySelectorAll('input')
 function showMatches(){
  const {hypothesis,ranked,source}=api.retrieve(+select.value,expand.checked,missing.checked)
  el.querySelector('.answer').innerHTML=`
   <div class="signal"><small>${expand.checked?'Hypothetical answer · used for search only':'Direct search'}</small>
    <p>${expand.checked?hypothesis:'Search using just the customer’s words.'}</p></div>
   <div class="rank"><small>Cosine similarity · minimum 0.35</small>${ranked.map(d=>`<div><b>${d.title}</b><span><i style="width:${100*d.score}%"></i></span><strong>${d.score.toFixed(2)}</strong></div>`).join('')}</div>
   <div class="signal"><small>${source?'Source · '+source.title:'Ask a person'}</small>
    <p>${source?source.text:'No policy clears the threshold. I’d stop here before making a promise to the customer.'}</p>
    ${source?'<span>Shared words · '+source.shared.join(', ')+'</span>':''}</div>`
 }
 el.onchange=showMatches
 showMatches()
}
function modelComparison(el){
 const api=Experiments
 el.innerHTML=`<p class="intro">Which model would you use for 100 requests? These fictional profiles have different prices, response times and timeout rates.</p>
 <div class="bench models"><div class="switch-row"><label>Retries per provider <select><option>0</option><option selected>1</option><option>2</option><option>3</option></select></label><label><input type="checkbox"> Primary offline</label></div>
 <div class="model-results" aria-live="polite"></div></div>
 <p class="bench-note">Each profile sees the same 100 seeds. Price covers routing attempts, including timeouts. P95 is the time by which 95 of the 100 runs finished or went to a person. <a href="#ai/playground/intermittent">Inspect a single trace →</a></p>`
 const limit=el.querySelector('select'),offline=el.querySelector('input')
 function render(){
  const rows=api.profiles.map((item,i)=>api.compare(i,+limit.value,offline.checked))
  const best=Math.max(...rows.map(r=>r.resolved)), candidates=rows.filter(r=>r.resolved===best).sort((a,b)=>a.dollars-b.dollars)
  const pick=candidates[0]
  el.querySelector('.model-results').innerHTML=`
   <div class="model-grid">${rows.map((r,i)=>`<div class="${pick===r?'winner':''}"><h3>${r.name}</h3>
   <p>$${(api.profiles[i].price/1000).toFixed(3)} per call · ${api.profiles[i].failure}% timeouts</p>
   <strong>${r.resolved}<small>/100</small></strong> resolved
   <dl>${[['P95',r.p95+' ms'],['Attempts',r.attempts],['Total cost','$'+r.dollars.toFixed(3)]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')}</dl></div>`).join('')}</div>
   <p class="takeaway">${candidates.length===1?pick.name+' resolved the most requests.':pick.name+' was the cheapest of the profiles tied for most resolutions.'} ${pick.handoffs===0?'It needed no handoffs.':pick.handoffs+' of its requests went to a person.'}</p>`
 }
 el.onchange=render
 render()
}
function pairedReview(el){
 const data=Experiments.evaluate()
 const keys=['lost','gained','kept','failed'], labels=['Regressions','New passes','Still passing','Still failing']
 el.insertAdjacentHTML('beforeend',`<div class="bench cases"><h3>What changed behind the score?</h3>
 <p>In this separate example the pass rate went from 84% to 88%. Pick a group to inspect the same 100 cases before and after.</p>
 <div class="choice">${keys.map((k,i)=>'<button>'+labels[i]+' · '+data[k].length+'</button>').join('')}</div>
 <div class="case-map"><div class="pixels" aria-hidden="true"></div><div class="case-summary" aria-live="polite"></div></div></div>`)
 const buttons=[...el.querySelectorAll('.choice button')]
 function inspect(i){
  const list=data[keys[i]], ids=new Set(list.map(r=>r.id))
  buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
  el.querySelector('.pixels').innerHTML=Array.from({length:100},(_,j)=>'<i class="'+(ids.has(j+1)?'lit':'')+'"></i>').join('')
  el.querySelector('.case-summary').innerHTML='<small>'+labels[i]+'</small><h3>'+list.length+' cases</h3><p>'+['Passed before, failed after. These are the ones I’d open first.','Failed before, passed after. Check that the fix holds on repeat runs.','Passed both times. Spot-check a few to see what your grader missed.','Failed both times. I’d check whether the agent had the right tools.'][i]+'</p><span>'+[...new Set(list.map(r=>r.label))].map(k=>k+' · '+list.filter(r=>r.label===k).length).join(' &nbsp; ')+'</span>'
 }
 buttons.forEach((b,i)=>b.onclick=()=>inspect(i))
 inspect(0)
}
