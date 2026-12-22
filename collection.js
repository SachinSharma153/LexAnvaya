// LexAnvaya · shared collection page. Draws Map, Reader, IPC ↔ BNS and Practice from one data file.
// A page sets <body data-collection="bns-308"> and loads collections/<id>.js before this script.
// Records keep statute wording, editorial notes and case material apart, and each carries a source status.
(() => {
const C = window.LexCollections?.[document.body.dataset.collection];
if (!C) return;
const REPO = 'https://github.com/SachinSharma153/LexAnvaya';
const STATUS = Object.assign({
  official: 'Official text · quoted from the source',
  derived: 'Editorial summary · check the bare text',
  secondary: 'Study-guide summary · verify against the official report',
  review: 'Case link · classification pending legal review'
}, C.status);
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day = d => new Date(d+'T00:00:00').toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'});

const records = C.records;
const idx = id => records.findIndex(r => r.id === id);
const links = C.links.map(([a,b,label]) => [idx(a), idx(b), label]);
const isCase = i => records[i].kind === 'case';
const P = C.path;
const answers = P ? Object.fromEntries(P.questions.map(q => [q.key, q.start || q.options[0][0]])) : {};
const pathTarget = () => idx(P.answer[P.questions.map(q => answers[q.key]).join('|')]);
const W = C.words;
let chosenWord = W ? W.start : 0;
const revealed = new Set();

const VIEWS = [...(C.intro?['intro']:[]), 'map','reader', ...(C.concordance?['concordance']:[]), ...(C.practice?['practice']:[])];
let selected = Math.max(0, idx(C.start));
let view = VIEWS[0];
// Deep links: #intro, #map, #reader, #concordance, #practice, or #reader:<record id> to open a record.
function readHash(){const [v,r]=location.hash.slice(1).split(':');if(VIEWS.includes(v))view=v;if(r&&idx(r)>=0)selected=idx(r)}
readHash();
let mapMode = 'world';

// "I can explain this" ticks, kept per collection. Older builds stored 308 ticks under lexanvaya.308.known.
const KEY = 'lexanvaya.known.'+C.id;
let known = new Set();
try {
  const old = C.id==='bns-308' && localStorage.getItem(KEY)===null ? localStorage.getItem('lexanvaya.308.known') : null;
  known = new Set(JSON.parse(old || localStorage.getItem(KEY) || '[]'));
} catch {}
function saveKnown(){try{localStorage.setItem(KEY,JSON.stringify([...known]))}catch{}}

function action(label, fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b}
function show(next){view=next;history.replaceState(null,'','#'+next);render()}
// Prompts on the introduction cards: a view, 'reader:<record id>' or 'map:path' for the chooser.
function go(to){const [v,r]=to.split(':');if(v==='map'&&r==='path'&&P){mapMode='path';selected=pathTarget()}else if(r&&idx(r)>=0)selected=idx(r);show(v);$('panel').scrollIntoView({block:'start'})}
function pick(i){selected=i;if(mapMode==='path')mapMode='focus';render()}

// Legal-review line: who checked a record against its source, and when.
function reviewLine(r){
  if (r.kind==='case') return r.review?.by ? `Legal review: checked by ${esc(r.review.by)} on ${day(r.review.date)}.` : 'Legal review: awaiting review. Treat the classification as provisional.';
  if (r.status==='official' && r.checked) return `Wording checked against the official text on ${day(r.checked)}.`;
  return '';
}
function badge(r){
  const text = r.kind==='case' && r.review?.by ? `Case link · reviewed by ${r.review.by}` : STATUS[r.status];
  return `<span class="badge ${r.status}">${esc(text)}</span>`;
}
// A prefilled GitHub issue, so a reader can flag a wrong quote or link in one step.
function reportHref(r){
  const url = location.origin+location.pathname+'#reader:'+r.id;
  const body = `Record: ${r.title}\nPage: ${url}\n\nWhat is wrong:\n\nWhere the correct text is (link to India Code, the Gazette or the judgment):\n`;
  return `${REPO}/issues/new?labels=content-error&title=${encodeURIComponent('Error in '+r.title)}&body=${encodeURIComponent(body)}`;
}

const mapNodes = records.map(r=>({name:r.name, glyph:r.icon}));
const nodeClass = i => `${records[i].stage||records[i].kind||''} ${known.has(records[i].id)?'known':''}`;
function mapView(){
  const modes = ['world','focus',...(P?['path']:[])].map(m=>`<button data-mode="${m}" aria-pressed="${m===mapMode}">${m==='path'?esc(P.label):m}</button>`).join('');
  let legend;
  if (mapMode==='path') {
    const t = records[pathTarget()];
    legend = `<div class="chooser">${P.questions.map(q=>`<p><strong>${esc(q.ask)}</strong></p>${q.options.map(([v,l])=>`<button data-q="${q.key}" data-v="${v}" aria-pressed="${answers[q.key]===v}">${esc(l)}</button>`).join('')}`).join('')}
       <p class="verdict" aria-live="polite">→ <strong>${esc(t.name)}</strong> · ${esc((t.title.split('·')[1]||t.title).trim())}. <button id="openTarget" type="button">Open record</button></p></div>`;
  } else if (mapMode==='focus') legend = 'Select a neighbour to centre its connections.';
  else legend = (C.legend||[]).map(([k,l])=>`<span class="key"><i class="k ${k}"></i>${esc(l)}</span>`).join('')+(C.legendEvidence?` <button id="legendEvidence" type="button">${esc(C.legendEvidence[1])}</button>`:'');
  return `<div class="panelhead">${esc(C.mapTitle)} <span>${records.length} records</span></div><div class="mapModes"><div role="group" aria-label="Map layout">${modes}</div></div>
    <div class="sky m3dSlot" id="map3d"></div><div class="legend">${legend}</div>`;
}

function readerView(){
  const r = records[selected];
  const statute = W && r.id===W.record
    ? `<h3>Bare text · ${esc(r.name.split(' ')[0])}</h3><p class="wordline">${W.list.map(([w,n],i)=>n?`<button class="word ${i===chosenWord?'on':''}" data-word="${i}" aria-pressed="${i===chosenWord}">${esc(w)}</button>`:esc(w)).join('')}</p>
       <div class="wordNote" aria-live="polite"><small>WORD BY WORD · EDITORIAL NOTE</small><h3>“${esc(W.list[chosenWord][0])}”</h3><p>${esc(W.list[chosenWord][1])}</p></div>`
    : r.bns ? `<h3>Bare text</h3><blockquote>${esc(r.bns)}</blockquote>` : '';
  const illus = r.illustrations ? `<details class="illus"><summary>Statutory illustrations</summary>${r.illustrations.map(x=>`<p>${esc(x)}</p>`).join('')}</details>` : '';
  const caseBlock = r.kind==='case' ? `<p>${esc(r.citation)}</p><h3>Passage</h3><blockquote>“${esc(r.quote)}”</blockquote>${r.quote2?`<blockquote>“${esc(r.quote2)}”</blockquote>`:''}<h3>Limits of the passage</h3><p>${esc(r.limit)}</p>` : '';
  const old = r.ipc ? `<p class="concord">Earlier law: <strong>IPC ${r.ipc}</strong>. ${esc(r.ipcNote||'')}</p>` : '';
  const label = r.sourceLabel || (r.kind==='case' ? 'Open official judgment ↗' : C.sourceLabel || 'Open the official text ↗');
  const review = reviewLine(r);
  return `<div class="paper"><label>Folio &nbsp;<select id="select">${records.map((v,i)=>`<option value="${i}" ${i===selected?'selected':''}>${esc(v.name)}</option>`).join('')}</select></label>
    ${badge(r)}<h2>${esc(r.title)}</h2>${statute}${illus}${caseBlock}${old}
    <h3>Editorial note</h3><p>${esc(r.note)}</p><a href="${r.source}" target="_blank" rel="noopener">${esc(label)}</a>
    <p class="recordFoot">${review?`<span>${review}</span>`:''}<a href="${reportHref(r)}" target="_blank" rel="noopener">Report an error in this record ↗</a></p></div>`;
}

let concordQuery = '';
function concordanceView(){
  const T = C.concordance;
  return `<section class="paper finder"><small>CRIMINAL LAW · CONCORDANCE</small><h2>${esc(T.title)}</h2>
    <p>${esc(T.intro)}</p>
    <label for="concordQuery">Find a provision</label><input type="search" id="concordQuery" placeholder="${esc(T.placeholder)}" value="${esc(concordQuery)}">
    <div class="tableWrap"><table><thead><tr>${T.columns.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody id="concordRows"></tbody></table></div>
    <p class="fine">${T.sources}</p></section>`;
}
function drawRows(){
  const T = C.concordance;
  const tokens = concordQuery.toLowerCase().match(/[a-z]+|\d+/g) || [];
  const rows = T.rows.filter(([,...cells]) => { const hay = ('bns ipc section '+cells.join(' ')).toLowerCase().split(/[^a-z0-9]+/); return tokens.every(t=>hay.includes(t)); });
  $('concordRows').innerHTML = rows.length ? rows.map(([open,first,...rest])=>`<tr><td>${open?`<button class="rowLink" data-open="${open}">${esc(first)}</button>`:esc(first)}</td>${rest.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')
    : `<tr><td colspan="${T.columns.length}">${esc(T.empty)}</td></tr>`;
  document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{selected=idx(b.dataset.open);show('reader')});
}

function practiceView(){
  const items = C.practice.items;
  return `<section class="paper"><small>PRACTICE · FROM THE STUDY GUIDE</small><h2>${esc(C.practice.title)}</h2><p>Decide first, then reveal the model answer and open the supporting record.</p>
    <ol class="drill">${items.map((p,i)=>`<li><p>${esc(p.q)}</p>${revealed.has(i)?`<div class="answerCard"><p>${esc(p.a)}</p><button data-goto="${p.open}">Open ${esc(records[idx(p.open)].name)} →</button></div>`:`<button data-reveal="${i}">Reveal answer</button>`}</li>`).join('')}</ol></section>`;
}

function evidence(i){
  const r = records[i];
  const card = $('evidence');
  const target = links.find(([a])=>a===i);
  card.querySelector('section').innerHTML = `<small>JUDGMENT${target?' · '+esc(records[target[1]].name.toUpperCase()):''}</small><h2 id="evidenceTitle">${esc(r.title)}</h2><p>${esc(r.citation)}</p><blockquote>“${esc(r.quote)}”</blockquote>${r.quote2?`<blockquote>“${esc(r.quote2)}”</blockquote>`:''}<h3>What the passage supports</h3><p>${esc(r.note)}</p><h3>Limits of the passage</h3><p>${esc(r.limit)}</p><p class="badgeLine">${badge(r)}</p><p class="fine">${reviewLine(r)}</p><a href="${r.source}" target="_blank" rel="noopener">${esc(r.sourceLabel||'Open official judgment ↗')}</a>`;
  $('evidenceFolio').onclick = ()=>{card.close();selected=i;show('reader');$('panel').scrollIntoView({block:'start'})};
  card.showModal();
}

function render(){
  const r = records[selected];
  if (view==='reader') history.replaceState(null,'','#reader:'+r.id);
  if (view==='intro') LexIntro.mount($('panel'), {label:C.short, slides:C.intro, onGo:go});
  else $('panel').innerHTML = view==='map'?mapView():view==='reader'?readerView():view==='concordance'?concordanceView():practiceView();
  document.body.classList.toggle('comparing', view==='intro'||view==='concordance'||view==='practice');
  $('name').textContent = r.name; $('summary').textContent = r.note; $('seal').textContent = r.icon;
  $('status').innerHTML = badge(r);
  $('known').checked = known.has(r.id);
  $('progress').textContent = `${known.size} of ${records.length} records ticked`;
  if ($('report')) $('report').href = reportHref(r);
  document.querySelectorAll('[data-view]').forEach(b=>{b.hidden=!VIEWS.includes(b.dataset.view);b.classList.toggle('active',b.dataset.view===view);b.onclick=()=>show(b.dataset.view)});
  $('related').replaceChildren(...links.filter(([a,b])=>a===selected||b===selected).map(([a,b,label])=>
    action(`${records[a].name} ${label} ${records[b].name}${isCase(a)?' ↗':''}`, ()=>{ if(isCase(a)) { evidence(a); return; } selected = a===selected?b:a; if(mapMode==='path')mapMode='focus'; show('map'); })));
  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mapMode=b.dataset.mode;if(mapMode==='path')selected=pathTarget();render();document.querySelector('[data-mode][aria-pressed="true"]').focus()});
  document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const {q,v}=b.dataset;answers[q]=v;selected=pathTarget();render();document.querySelector(`[data-q="${q}"][data-v="${v}"]`).focus()});
  if($('map3d')) LexMap3D.mount($('map3d'),{nodes:mapNodes,links,selected,mode:mapMode,traced:mapMode==='path'?[[idx(P.from),pathTarget()]]:[],cls:nodeClass,onPick:pick});
  if($('openTarget')) $('openTarget').onclick=()=>show('reader');
  if($('legendEvidence')) $('legendEvidence').onclick=()=>evidence(idx(C.legendEvidence[0]));
  if($('select')) $('select').onchange=e=>{selected=Number(e.target.value);render()};
  document.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{chosenWord=Number(b.dataset.word);render();document.querySelector(`[data-word="${chosenWord}"]`).focus()});
  if($('concordQuery')){ $('concordQuery').oninput=e=>{concordQuery=e.target.value;drawRows()}; drawRows(); }
  document.querySelectorAll('[data-reveal]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.reveal);revealed.add(i);render();document.querySelector(`.drill li:nth-child(${i+1}) [data-goto]`)?.focus()});
  document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>{selected=idx(b.dataset.goto);mapMode='focus';show('map')});
}

addEventListener('hashchange',()=>{readHash();render();$('panel').scrollIntoView({block:'nearest'})});
$('read').onclick = ()=>show('reader');
$('known').onchange = e=>{const id=records[selected].id;e.target.checked?known.add(id):known.delete(id);saveKnown();render()};
$('closeEvidence').onclick = ()=>$('evidence').close();
render();
})();
