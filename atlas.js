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
// Opening cards for the education topic, in the format described at the top of intro.js.
const educationIntro=[
 {title:['3 Promises of','Article 21A'],icon:'book',
  points:[
   ['Education is free and compulsory.','The text uses both words together, and requires the State to provide it.'],
   ['It covers ages six to fourteen.','Younger children come under Article 45, the directive on early childhood care.'],
   ['The duty is on the State.','The Article speaks to the State, which decides the manner by law. The text alone does not settle an individual admission dispute.']],
  twist:['Date twist','The amendment dates from 2002, but Article 21A took effect only on 1 April 2010.'],
  quote:{kind:'official',label:'Article 21A',text:records[0].quote,meaning:'One sentence carries the promise, the children it covers and their ages.',source:records[0].source,sourceLabel:'Official Constitution text'},
  ask:{text:'Read the Article 21A folio.',to:'reader:0'},next:'Card 2: what did 2002 change?'},
 {title:['3 Changes Made by the','86th Amendment'],icon:'pen',
  points:[
   ['Article 21A was added.','Section 2 placed the right to education immediately after Article 21, on life and personal liberty.'],
   ['Article 45 was replaced.','Section 3 swapped the old directive on schooling up to fourteen for one on early childhood care up to six.'],
   ['Parents gained a duty.','Section 4 added Article 51A(k): a parent or guardian is to provide opportunities for education between six and fourteen.']],
  twist:['Age twist','Article 45 now ends at six, which is where Article 21A begins.'],
  quote:{kind:'official',label:'Article 45',text:records[2].quote,meaning:'“Shall endeavour” states an aim. This passage alone does not establish an individual remedy.',source:records[2].source,sourceLabel:'Official Constitution text'},
  ask:{text:'Read the Article 45 folio.',to:'reader:2'},next:'Card 3: what did the Court say in 2026?'},
 {title:['3 Facts from the','2026 Judgment'],icon:'pillars',
  points:[
   ['It dates the right.','Paragraph 3 says Article 21A was inserted with effect from 1 April 2010.'],
   ['It names the source.','The same paragraph identifies section 2 of the Eighty-sixth Amendment as the provision that inserted it.'],
   ['The dispute was about pay.','The case concerned instructors’ pay. The paragraph is constitutional background to that dispute.']],
  twist:['Limits twist','Paragraph 3 supplies no school admission criteria, so do not cite it for a child’s place in a chosen school.'],
  quote:{kind:'case',label:'Instructor Welfare Assn. (2026), ¶3 · awaiting review',text:judgment.quote,meaning:'Use this passage for the commencement date.',source:judgment.source,sourceLabel:'Official judgment'},
  ask:{text:'Read the case folio.',to:'reader:'+caseIndex},next:'Open the education map',to:'map'}
];
const $=id=>document.getElementById(id);
let selected=0,view='intro';
// Deep links: #intro, #map, #reader, #compare, or #reader:2 to open a record by position.
function readHash(){const [v,r]=location.hash.slice(1).split(':');if(['intro','map','reader','compare'].includes(v))view=v;const n=Number(r);if(r&&records[n])selected=n}
readHash();
function pick(index){if(mapMode==='path')mapMode='focus';selected=index;render()}
function show(next){view=next;history.replaceState(null,'','#'+next);render()}
// Prompts on the introduction cards: a view, or 'reader:<position>' for a record.
function go(to){const [v,r]=to.split(':');if(r)selected=Number(r);show(v);$('panel').scrollIntoView({block:'start'})}
function action(label,fn){const button=document.createElement('button');button.textContent=label;button.onclick=fn;return button}
let mapMode='world';
let traceStep=0;
const route=[caseIndex,0,1,2];
const steps=['Start with the judgment.', 'Paragraph 3 dates the commencement of Article 21A.', 'Section 2 of the amendment inserted Article 21A.', 'Section 3 of the same amendment replaced Article 45.'];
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
// Path mode traces judgment → Article 21A → 86th Amendment → Article 45, one step at a time.
function tracedPairs(){return mapMode==='path'?route.slice(0,traceStep).map((id,k)=>[id,route[k+1]]):[]}
function map(){
 const modes=['world','focus','path'].map(m=>`<button data-mode="${m}" aria-pressed="${m===mapMode}">${m==='path'?'Path':m}</button>`).join('');
 const legend=mapMode==='path'?`<p aria-live="polite">Step ${traceStep+1} of ${route.length} · ${steps[traceStep]}</p><button id="back" ${traceStep===0?'disabled':''}>Previous</button> <button id="forward" ${traceStep===route.length-1?'disabled':''}>Next</button> <button id="pathEvidence">Judgment evidence ↗</button>`
  :mapMode==='focus'?'Select a neighbour to centre its connections.'
  :'Select a record, or switch to Path to follow the education trail. <button id="caseEdge" type="button">Judgment evidence ↗</button>';
 return `<div class="panelhead">Education &amp; the Constitution <span>${records.length} records</span></div><div class="mapModes"><div role="group" aria-label="Map layout">${modes}</div></div><div class="sky m3dSlot" id="map3d"></div><div class="legend">${legend}</div>`;
}
function folio(r){return `<div class="paper"><label>Folio &nbsp;<select id="select">${records.map((v,i)=>`<option value="${i}" ${i===selected?'selected':''}>${v.name}</option>`).join('')}</select></label><h2>${r.title}</h2>${r.citation?`<p>${r.citation}</p>`:''}${r.quote?`<h3>Source excerpt</h3><blockquote>${r.quote}</blockquote>`:''}<h3>Editorial note</h3><p>${r.note}</p><a href="${r.source}" target="_blank" rel="noopener">Read official source ↗</a></div>`}
function educationComparison(){return `<div class="paper"><h2>Article 45 through time</h2><p>Editorial comparison of the directive before and after section 3 of the Eighty-sixth Amendment.</p><div class="pair"><section><h3>Earlier provision</h3><p>The directive called for free and compulsory education up to age fourteen within ten years of the Constitution’s commencement.</p></section><section><h3>Replacement provision</h3><p>The revised directive focuses on early childhood care and education for children below six.</p></section></div><a href="${amendment}" target="_blank" rel="noopener">Read amendment and statement of reasons ↗</a></div>`}
function render(){
 const r=records[selected];
 if(view==='intro')LexIntro.mount($('panel'),{label:'Right to education',slides:educationIntro,onGo:go});
 else $('panel').innerHTML=view==='map'?map():view==='reader'?folio(r):finderView();
 document.body.classList.toggle("comparing",view==="compare"||view==="intro");
 if(view==="compare")mountFinder();
 $('name').textContent=r.name;$('summary').textContent=r.note;
 document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.onclick=()=>show(b.dataset.view)});
 $('related').replaceChildren(...links.filter(([a,b])=>a===selected||b===selected).map(([a,b,label])=>action(records[a].name+' '+label+' '+records[b].name,()=>{if(a===caseIndex){evidence();return}if(mapMode==='path')mapMode='focus';selected=a===selected?b:a;show('map')})));
 if($('map3d'))LexMap3D.mount($('map3d'),{nodes:mapNodes,links,selected,mode:mapMode,traced:tracedPairs(),onPick:pick});
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{changeMode(b.dataset.mode);document.querySelector('[data-mode][aria-pressed="true"]').focus()});
 if($('forward')){
  $('forward').onclick=()=>moveStep(1);$('back').onclick=()=>moveStep(-1);$('pathEvidence').onclick=evidence;
 }
 if($('caseEdge')){
  $('caseEdge').onclick=evidence;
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
