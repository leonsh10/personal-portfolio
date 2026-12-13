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
const lookup=['Order lookup','Order #482 · $39 · returned to store']
const policy=['Retrieve policy','The return is eligible for a refund.']
const refund=['Issue refund','Refund R-82 recorded once for $39.']
const checked=['Validate reply','The reply matches the recorded result.']
const scenarios={
 success:['Successful refund','Can you refund my returned order #482?',[lookup,policy,refund,checked],'Your $39 refund was issued. Your reference is R-82.'],
 validation:['Failed validation','Has my refund gone through?',[lookup,['Check refund','Refund status is pending.'],['Reject draft','“Your refund is complete” contradicts the tool result.','warn'],['Regenerate','Use the current status and remove the completion claim.'],checked],'Your refund is still pending. I can’t confirm completion yet.'],
 outage:['Provider outage','Can you check the refund for order #482?',[lookup,['Primary model offline','Provider A timed out. Retry after a delay.','warn'],['Retry failed','Save conversation and tool history.','warn'],['Switch to provider B','Restore the order reference and continue.'],['Check refund','R-82 · $39 · issued'],checked],'I checked order #482. We’ve issued a $39 refund.'],
 handoff:['Human escalation','Can you refund my partner’s order?',[['Check ownership','The order belongs to a different account.','warn'],['Stop automated actions','No order details shared. No payment changes.'],['Transfer to support','A person needs to verify permission.']],'I’ll connect you with a teammate who can help verify the account.'],
 duplicate:['Duplicate request','It timed out. Can you try the refund again?',[lookup,['Repeat request','The client reused the original request key.'],['Find existing result','R-82 already exists. Skip the second refund.','warn'],['Check total','Two attempts · one refund · $39 total'],checked],'The first attempt worked. I found your $39 refund and didn’t send another.']
}
function playground(el,sub){
 const key=Object.hasOwn(scenarios,sub)?sub:'success'
 el.innerHTML=`<p class="intro">A fictional store, simulated tools and no real transactions.</p>
 <div class="runner">
 <div class="run-controls"><label>Scenario<select id="scenario">${Object.entries(scenarios).map(([k,[name]])=>`<option value="${k}" ${k===key?'selected':''}>${name}</option>`).join('')}</select></label>
 <button class="cta" id="start"></button></div><div class="prompt"></div>
 <div class="trace-head"><small>Execution trace</small><span id="count"></span></div>
 <ol id="steps"></ol><div id="outcome" role="status"></div></div>`
 const select=el.querySelector('select'), start=el.querySelector('#start'),list=el.querySelector('ol'), result=el.querySelector('#outcome'), count=el.querySelector('#count')
 let running=false
 function reset(){
  stopRun()
  running=false
  const [name,prompt,steps]=scenarios[select.value]
  el.querySelector('.prompt').textContent='“'+prompt+'”'
  list.innerHTML=steps.map(([t])=>`<li><b>${t}</b><span></span></li>`).join('')
  result.textContent=''
  count.textContent='Ready'
  start.textContent=select.value==='outage'?'Simulate outage':'Run scenario'
 }
 select.onchange=()=>{
  history.replaceState(null,'','#ai/playground/'+select.value)
  reset()
 }
 start.onclick=()=>{
  const finishNow=running||paused||reduce.matches
  reset()
  const [,prompt,steps,reply]=scenarios[select.value]
  running=true
  start.textContent='Show result'
  let i=0
  function advance(){
   const [,description,tone]=steps[i]
   const row=list.children[i++]
   row.className=tone||'done'
   row.lastChild.textContent=description
   count.textContent=i+' / '+steps.length
   if(i===steps.length){
    running=false
    count.textContent='Complete'
    result.innerHTML='<b>Agent</b> '+reply
    start.textContent='Replay'
   }else if(finishNow||paused||reduce.matches)advance()
   else runTimer=setTimeout(advance,700)
  }
  advance()
 }
 reset()
}
const configs=[
 ['Baseline',.012,1.9,84,90],['Version 2',.018,2.3,95,98],['Lightweight',.006,1.2,87,93]
]
function evaluations(el){
 el.innerHTML=`<p class="intro">Fictional results for the same 100 support conversations. Choose two runs to see the trade-offs.</p>
 <div class="bench">
 <div class="compare">${['Reference','Compare with'].map((name,i)=>`<label>${name}<select>${configs.map(([label],j)=>`<option value="${j}" ${i===j?'selected':''}>${label}</option>`).join('')}</select></label>`).join('')}</div>
 <div class="graphs"></div><p class="takeaway" aria-live="polite"></p></div>
 <p class="bench-note">At work I replay de-identified conversations locally several times and check the replies and tool calls. A separate model validates replies in production.</p>`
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
