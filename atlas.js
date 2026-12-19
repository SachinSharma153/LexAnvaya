const base = 'https://www.legislative.gov.in/static/uploads/2025/';
const amendment = base + '07/16970eb1a68d4fe46ac40acd783a6c34.pdf#page=1';
const records = [
  {name:'Article 21A', title:'Right to education', note:'Article 21A requires the State to provide free and compulsory education for children aged six to fourteen.', quote:'free and compulsory education to all children of the age of six to fourteen years', source:base+'08/b9a933fb88c0a5afba254256bc55a3f0.pdf#page=42', x:365,y:200, icon:'§'},
  {name:'86th Amendment',title:'Constitutional amendment',note:'Section 2 inserted Article 21A. Section 3 replaced Article 45 with a provision on early childhood care and education.',quote:'Insertion of new article 21A.',source:amendment,x:190,y:96,icon:'✦'},
  {name:'Article 45',title:'Early childhood care',note:'The revised directive asks the State to endeavour to provide early childhood care and education until children complete six years of age.',quote:'The State shall endeavour to provide early childhood care and education for all children until they complete the age of six years.',source:base+'07/359f70a69695affb9d72f8393102bd2e.pdf#page=103',x:155,y:270,icon:'§'},
  {name:'Article 21',title:'Life and personal liberty',note:'Article 21 protects life and personal liberty. The amendment places Article 21A immediately after it.',quote:'No person shall be deprived of his life or personal liberty except according to procedure established by law.',source:base+'08/c78ce4e13be9942f8011d79b6044b875.pdf#page=69',x:560,y:100,icon:'§'},
  {name:'Education note',title:'Study note',note:'Read the age ranges alongside each other. Article 45 addresses early childhood, while Article 21A addresses children aged six to fourteen.',source:amendment,x:555,y:285,icon:'✎'}
];
const judgment = {
 name:'Instructor Welfare Assn.', title:'U.P. Junior High School Council Instructor Welfare Association v. State of Uttar Pradesh & Ors.',
 citation:'Supreme Court of India · 4 February 2026 · Opinion by Pankaj Mithal J. · ¶3, page 2',
 note:'Paragraph 3 dates the commencement of Article 21A to 1 April 2010 and identifies section 2 of the Eighty-sixth Amendment as the provision that inserted it.',
 quote:'inserted Article 21A in the Constitution of India with effect from 01.04.2010',
 limit:'The paragraph gives constitutional background to a dispute over instructor pay. It supplies no school admission criteria.',
 source:'https://api.sci.gov.in/supremecourt/2023/14111/14111_2023_9_1501_68244_Judgement_04-Feb-2026.pdf#page=2',
 x:365,y:46,icon:'⚖'
};
const caseIndex=records.push(judgment)-1;
const caseQuestion='When did Article 21A take effect according to the judgment?';
const boundaryQuestion='Does paragraph 3 guarantee admission to my chosen school?';
function evidence(){
 const card=$('evidence');
 card.querySelector('section').innerHTML=`<small>JUDGMENT · ARTICLE 21A</small><h2 id="evidenceTitle">Commencement of Article 21A</h2><p>${judgment.title}</p><p>${judgment.citation}</p><blockquote>“${judgment.quote}”</blockquote><h3>What the passage supports</h3><p>${judgment.note}</p><h3>Limits of the passage</h3><p>${judgment.limit}</p><p>Relationship classification awaits legal review.</p><a href="${judgment.source}" target="_blank" rel="noopener">Open official judgment at ¶3 ↗</a>`;
 card.showModal();
}
const links=[[1,0,'inserts'],[1,2,'replaces'],[0,3,'follows in text'],[4,0,'explains'],[4,2,'explains'],[caseIndex,0,'dates commencement of']];
const questions=[
 ['Which ages does Article 21A cover?',0,'This passage establishes the age range. It does not decide an individual admission dispute.'],
 ['What does Article 45 cover?',2,'This directive describes the State’s aim. This passage alone does not establish an individual remedy.'],
 ['What did the 86th Amendment change about Articles 21A and 45?',1,'These two sections identify the textual changes. They do not resolve questions of implementation.']
];
const $=id=>document.getElementById(id);
let selected=0,view='map';
// Deep links: #map, #reader, #compare, or #reader:2 to open a record by position.
function readHash(){const [v,r]=location.hash.slice(1).split(':');if(['map','reader','compare'].includes(v))view=v;const n=Number(r);if(r&&records[n])selected=n}
readHash();
function pick(index){if(mapMode==='path')mapMode='focus';selected=index;render()}
function show(next){view=next;history.replaceState(null,'','#'+next);render()}
function action(label,fn){const button=document.createElement('button');button.textContent=label;button.onclick=fn;return button}
let mapMode='world';
let traceStep=0;
const route=[caseIndex,0,1,2];
const steps=['Start with the judgment.', 'Paragraph 3 dates the commencement of Article 21A.', 'Section 2 of the amendment inserted Article 21A.', 'Section 3 of the same amendment replaced Article 45.'];
const phone = matchMedia('(max-width: 600px)');
const phonePoints = [[180,219],[80,127],[76,318],[282,127],[282,318],[180,43]];
phone.addEventListener('change',()=>{if(view==='map')render()});
function layout(){
 if(phone.matches && mapMode!=='focus')return phonePoints.map(([x,y])=>({x,y}));
 if(mapMode!=='focus')return records;
 const neighbors=links.filter(([a,b])=>a===selected||b===selected).map(([a,b])=>a===selected?b:a);
 return records.map((record,i)=>{
  if(i===selected)return phone.matches?{x:180,y:195}:{x:360,y:185};
  const n=neighbors.indexOf(i);
  if(n<0)return record;
  const angle=Math.PI*2*n/neighbors.length-Math.PI/2;
  if(phone.matches)return {x:180+104*Math.cos(angle),y:195+124*Math.sin(angle)};
  return {x:360+220*Math.cos(angle),y:185+123*Math.sin(angle)};
 });
}
function changeMode(mode){
 mapMode=mode;
 if(mode==='path'){traceStep=0;selected=route[0]}
 render();
}
function moveStep(delta){
 traceStep+=delta;selected=route[traceStep];render();
 const next=document.querySelector(delta>0?'#forward:not(:disabled)':'#back:not(:disabled)');
 (next||$('pathEvidence')).focus();
}
const mapNodes=records.map(r=>({name:r.name,glyph:r.icon}));
function map(){
 if(LexMap.style!=='atlas')return `<div class="panelhead">Education &amp; the Constitution <span>${records.length} records</span></div><div class="mapModes">${LexMap.bar()}</div><div class="sky alt" id="altMap"></div><div class="legend">${LexMap.hint()}</div>`;
 const points=layout();
 const visible=new Set([selected]);
 links.forEach(([a,b])=>{if(a===selected)visible.add(b);if(b===selected)visible.add(a)});
 const lines=links.map(([a,b])=>{
  const active=mapMode==='path'&&route.slice(0,traceStep).some((id,k)=>(a===id&&b===route[k+1])||(b===id&&a===route[k+1]));
  if(active&&route.indexOf(a)>route.indexOf(b))[a,b]=[b,a];
  const hidden=mapMode==='focus'&&a!==selected&&b!==selected;
  return hidden?'':`<line data-line="${a}-${b}" class="edge ${active?'traced':''}" x1="${points[a].x}" y1="${points[a].y}" x2="${points[b].x}" y2="${points[b].y}"/>`;
 }).join('');
 const nodes=records.map((r,i)=>{
  if(mapMode==='focus'&&!visible.has(i))return '';
  return `<g tabindex="0" role="button" aria-label="${r.name}" data-node="${i}" class="star ${i===selected?'selected':''}" transform="translate(${points[i].x} ${points[i].y})"><circle r="29"/><text class="glyph" y="8">${r.icon}</text><text class="nodeLabel" x="${phone.matches?Math.max(100,Math.min(260,points[i].x))-points[i].x:0}" y="53">${r.name}</text></g>`;
 }).join('');
 const modes=['world','focus','path'].map(m=>`<button data-mode="${m}" aria-pressed="${m===mapMode}">${m==='path'?'Path':m}</button>`).join('');
 const edge=mapMode==='world'?'<g id="caseEdge" role="button" tabindex="0" aria-label="Inspect commencement evidence"><rect x="314" y="117" width="102" height="28" rx="12"/><text x="365" y="136" text-anchor="middle">Evidence ↗</text></g>':'';
 return `<div class="panelhead">Education &amp; the Constitution <span>${records.length} records</span></div><div class="mapModes"><div role="group" aria-label="Map layout">${modes}</div>${LexMap.bar()}</div><div class="sky"><svg viewBox="0 0 ${phone.matches?'360 390':'720 380'}" aria-label="Interactive constitutional map"><ellipse class="orbit" cx="${phone.matches?180:360}" cy="190" rx="${phone.matches?141:260}" ry="145"/>${lines}${phone.matches?edge.replace('id="caseEdge"','id="caseEdge" transform="translate(-185 6)"'):edge}${nodes}</svg></div><div class="legend">${mapMode==='path'?`<p aria-live="polite">Step ${traceStep+1} of ${route.length} · ${steps[traceStep]}</p><button id="back" ${traceStep===0?'disabled':''}>Previous</button> <button id="forward" ${traceStep===route.length-1?'disabled':''}>Next</button> <button id="pathEvidence">Judgment evidence ↗</button>`:mapMode==='focus'?'Select a neighbor to center its connections.':'Select a record or switch to Path to follow the education trail.'}</div>`;
}
function animateMap(previous){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const svg=document.querySelector('.sky svg');
 if(!svg)return;
 let moving=false;
 svg.querySelectorAll('[data-node]').forEach(node=>{
  const from=previous.get(node.dataset.node);
  if(from&&from!==node.getAttribute('transform')){
   moving=true;
   const translate=value=>value.replace(/translate\(([-.\d]+) ([-.\d]+)\)/,'translate($1px,$2px)');
   node.animate([{transform:translate(from)},{transform:translate(node.getAttribute('transform'))}],{duration:420,easing:'ease-in-out'});
  }
 });
 if(moving)svg.classList.add('moving');
}
function folio(r){return `<div class="paper"><label>Folio &nbsp;<select id="select">${records.map((v,i)=>`<option value="${i}" ${i===selected?'selected':''}>${v.name}</option>`).join('')}</select></label><h2>${r.title}</h2>${r.citation?`<p>${r.citation}</p>`:''}${r.quote?`<h3>Source excerpt</h3><blockquote>${r.quote}</blockquote>`:''}<h3>Editorial note</h3><p>${r.note}</p><a href="${r.source}" target="_blank" rel="noopener">Read official source ↗</a></div>`}
function educationComparison(){return `<div class="paper"><h2>Article 45 through time</h2><p>Editorial comparison of the directive before and after section 3 of the Eighty-sixth Amendment.</p><div class="pair"><section><h3>Earlier provision</h3><p>The directive called for free and compulsory education up to age fourteen within ten years of the Constitution’s commencement.</p></section><section><h3>Replacement provision</h3><p>The revised directive focuses on early childhood care and education for children below six.</p></section></div><a href="${amendment}" target="_blank" rel="noopener">Read amendment and statement of reasons ↗</a></div>`}
function render(){
 const previous=new Map([...document.querySelectorAll('[data-node]')].map(n=>[n.dataset.node,n.getAttribute('transform')]));
 const r=records[selected];$('panel').innerHTML=view==='map'?map():view==='reader'?folio(r):finderView();
 document.body.classList.toggle("comparing",view==="compare");
 if(view==="compare")mountFinder();
 $('name').textContent=r.name;$('summary').textContent=r.note;
 document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.onclick=()=>show(b.dataset.view)});
 $('related').replaceChildren(...links.filter(([a,b])=>a===selected||b===selected).map(([a,b,label])=>action(records[a].name+' '+label+' '+records[b].name,()=>{if(a===caseIndex){evidence();return}if(mapMode==='path')mapMode='focus';selected=a===selected?b:a;show('map')})));
 document.querySelectorAll('[data-node]').forEach(n=>{const activate=()=>pick(Number(n.dataset.node));n.onclick=activate;n.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();activate();document.querySelector('.star.selected').focus()}}});
 animateMap(previous);
 if($('altMap'))LexMap.mount($('altMap'),{nodes:mapNodes,links,selected,onPick:pick});
 LexMap.bind(render);
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{changeMode(b.dataset.mode);document.querySelector('[data-mode][aria-pressed="true"]').focus()});
 if($('forward')){
  $('forward').onclick=()=>moveStep(1);$('back').onclick=()=>moveStep(-1);$('pathEvidence').onclick=evidence;
 }
 if($('caseEdge')){
  $('caseEdge').onclick=evidence;
  $('caseEdge').onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();evidence()}};
 }
 if($('select'))$('select').onchange=e=>pick(Number(e.target.value));
}
function normalize(s){return s.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim().replace(/\s+/g,' ')}
function answer(q){
 $('question').value=q;const match=questions.find(([prompt])=>normalize(prompt)===normalize(q));const out=$('answer');
 if(normalize(q)===normalize(caseQuestion)){
  out.replaceChildren(document.createTextNode(judgment.note+' '),action('[E1] View paragraph 3',evidence));
  return;
 }
 if(normalize(q)===normalize(boundaryQuestion)){out.textContent='Insufficient support. '+judgment.limit;return}
 if(!match){out.textContent='Insufficient support. This prototype can answer only the indexed source questions.';return}
 const [,index,limit]=match,r=records[index];out.innerHTML=`<h3>Supported answer</h3><p>${r.note} <a href="${r.source}" target="_blank" rel="noopener">[E1]</a></p><h3>Scope of the evidence</h3><p>${limit}</p>`;
}
addEventListener('hashchange',()=>{readHash();render();$('panel').scrollIntoView({block:'nearest'})});
$('read').onclick=()=>show('reader');$('ask').onclick=()=>$('drawer').showModal();
document.querySelector('.close').onclick=()=>$('drawer').close();
document.querySelector('form').onsubmit=e=>{e.preventDefault();answer($('question').value)};
$('prompts').replaceChildren(...questions.map(([q])=>action(q,()=>answer(q))));
render();

$('prompts').prepend(action(caseQuestion,()=>answer(caseQuestion)),action(boundaryQuestion,()=>answer(boundaryQuestion)));
$('closeEvidence').onclick=()=>$('evidence').close();
$('caseFolio').onclick=()=>{
 $('evidence').close();
 if($('drawer').open)$('drawer').close();
 selected=caseIndex;show('reader');$('panel').scrollIntoView({block:'start'});
};
