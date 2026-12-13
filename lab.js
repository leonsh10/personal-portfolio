// The lab runs entirely in the browser. All events and evaluation data are fictional.
const labViews={architecture:'Architecture',playground:'Playground',evaluations:'Evals',workflow:'My workflow'}
let runTimer
function stopRun(){clearTimeout(runTimer)}
function renderLab(part,sub){
 const page=Object.hasOwn(labViews,part)?part:'architecture'
 view.innerHTML=`<div class="lab">
  <div class="lab-title"><h2>AI Engineering</h2><span class="lab-dot">Interactive demo</span></div>
  <div class="filters" role="group" aria-label="AI Engineering">${Object.entries(labViews).map(([key,label])=>`<a href="#ai/${key}" ${key===page?'class="active" aria-current="page"':''}>${label}</a>`).join('')}</div>
  <div id="lab-body"></div></div>`
 const el=view.querySelector('#lab-body')
 const renderer={architecture:architectureDemo,playground:playground,evaluations:evaluations,workflow:workflow}
 renderer[page](el,sub)
}
const stages=[
 ['memory','Memory','What do we already know?','The customer has already shared an order number. I keep that reference and the last tool result in the conversation, even when the model changes.','Try a model outage','outage'],
 ['search','Retrieval','How do we find the right rule?','“Can I get my money back?” might match an article called “Returns”. With HyDE I use a hypothetical answer to search Pinecone. The retrieved policy is what grounds the reply.','Follow a request','success'],
 ['loop','Agent loop','What should happen next?','The agent checks the order, looks at the result and decides whether it can act. If the order belongs to someone else, it stops and asks a person for help.','See a handoff','handoff'],
 ['tools','Tools','What if the same call runs twice?','I separate looking up an order from changing it. In this demo the refund has a unique key. A retry with that key returns the existing result and leaves the balance alone.','Replay a refund','duplicate'],
 ['fallback','Fallback','What if a model goes offline?','I retry temporary errors with a delay. If the first provider stays unavailable, the next model gets the context and tool results in its own format.','Simulate an outage','outage'],
 ['validation','Validation','Did the action really happen?','Before the customer sees a response, another model checks it. If the draft says “refunded” but the tool only says “pending”, the agent must try again.','Catch a bad reply','validation']
]
function architectureDemo(el,key){
 let selected=Math.max(0,stages.findIndex(s=>s[0]===key))
 el.innerHTML=`<p class="intro">Select a component to see how I build a support agent.</p>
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
  el.querySelector('.explain').innerHTML=`<small>0${i+1} / ${title}</small><h3>${question}</h3><p>${answer}</p><a class="more" href="#ai/playground/${target}">${label} →</a>`
 }
 buttons.forEach((btn,n)=>btn.onclick=()=>choose(n))
 choose(selected)
}
const scenarios={
 success:'Successful refund',validation:'Failed validation',outage:'Provider outage',
 handoff:'Human escalation',duplicate:'Duplicate request',intermittent:'Intermittent faults'
}
function playground(el,sub){
 const key=Object.hasOwn(scenarios,sub)?sub:'outage'
 const engine=ReliabilityLab
 const range=(title,name,min,max,step=1,unit='')=>`<label class="slider"><span>${title} <output data-for="${name}"></output></span><input type="range" name="${name}" min="${min}" max="${max}" step="${step}" data-unit="${unit}"></label>`
 el.innerHTML=`<div class="lab-legend"><span>Reliability lab</span><a href="https://github.com/leonsh10/personal-portfolio/tree/main/reliability-lab" target="_blank" rel="noopener">Source & tests ↗</a></div>
 <p class="intro">A simulated $39 refund. Change the rules and follow one request or compare 100 trials.</p>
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
   one('.counters').innerHTML=[['Elapsed',(ms/1000).toFixed(2)+'s'],['Model calls',attempts],['Refunds',refunds]]
     .map(([title,value])=>`<span>${title}<b>${value}</b></span>`).join('')
 }
 function compare(){
   const base=engine.batch({...settings,retries:0}), trial=engine.batch(settings)
   report={scenario:scenario.value,simulation:true,settings,base,trial,example:engine.simulate(settings)}
   const rows=[['Resolved','resolved'],['Handoffs','handoffs'],['Model calls','attempts'],['P95 time','p95'],['Duplicates blocked','duplicates']]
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
   running=true
   one('.route-box').remove()
   start.textContent='Show result'
   let i=0,calls=0,refunds=0
   function advance(){
     const event=run.events[i++]
     if(event.stage.startsWith('Provider '))calls++
     if(event.stage==='Refund issued')refunds++
     paintSummary(event.at,calls,refunds)
     steps.insertAdjacentHTML('beforeend',`<li class="${event.tone}"><b>${event.stage}</b><time>+${event.cost} ms</time><span>${event.detail}</span></li>`)
     count.textContent=i+' / '+run.events.length
     if(i===run.events.length){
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
 <p class="bench-note">At work I replay de-identified conversations locally several times and check the replies and tool calls. A separate model validates replies in production. <a href="#blog/agent-evaluations">Which conversations would I read first? →</a></p>`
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
