// LexAnvaya · BNS section 308 (extortion) collection.
// Records keep statute wording, editorial notes and case material apart, and each carries a source status.
const BNS_PDF = 'https://indiacode.gov.in/act/4bb3e636-ed67-4731-8fb1-7ebfd83e1584/sections?f.identifier_collection=SECTION,equals&f.act_id=AC_CEN_5_23_00048_2023-45_1719292564123,equals&spc.sf=dc.identifier.order_number&spc.sd=ASC&spc.page=31';
const BNSS_SCHEDULE = 'https://indiacode.gov.in/items/5d35788b-82d9-4928-bf72-96687884e80f';
const DHANANJAY_TEXT = 'https://indiankanoon.org/doc/1955410/';
const BALAJI_PDF = 'https://api.sci.gov.in/supremecourt/2024/57155/57155_2024_3_1502_62154_Judgement_05-Jun-2025.pdf';
const STATUS = {
  official: 'Official text · quoted from the source',
  derived: 'Editorial summary · check the bare text',
  secondary: 'Study-guide summary · verify against the official report',
  review: 'Case link · classification pending legal review'
};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const records = [
  {id:'308-1', name:'308(1) Extortion', title:'Section 308(1) · Definition of extortion', icon:'§', status:'official', ipc:383,
   note:'Extortion needs intentional fear of injury, a dishonest inducement, and delivery of property by the person put in fear.',
   bns:'Whoever intentionally puts any person in fear of any injury to that person, or to any other, and thereby dishonestly induces the person so put in fear to deliver to any person any property, or valuable security or anything signed or sealed which may be converted into a valuable security, commits extortion.',
   illustrations:[
    '(a) A threatens to publish a defamatory libel concerning Z unless Z gives him money. He thus induces Z to give him money. A has committed extortion.',
    '(b) A threatens Z that he will keep Z’s child in wrongful confinement, unless Z will sign and deliver to A a promissory note binding Z to pay certain monies to A. Z signs and delivers the note. A has committed extortion.',
    '(c) A threatens to send club-men to plough up Z’s field unless Z will sign and deliver to B a bond binding Z under a penalty to deliver certain produce to B, and thereby induces Z to sign and deliver the bond. A has committed extortion.',
    '(d) A, by putting Z in fear of grievous hurt, dishonestly induces Z to sign or affix his seal to a blank paper and deliver it to A. Z signs and delivers the paper to A. Here, as the paper so signed may be converted into a valuable security. A has committed extortion.',
    '(e) A threatens Z by sending a message through an electronic device that "Your child is in my possession, and will be put to death unless you send me one lakh rupees." A thus induces Z to give him money. A has committed extortion.'],
   source:BNS_PDF},
  {id:'308-2', name:'308(2)', title:'Section 308(2) · Punishment for extortion', icon:'§', status:'official', ipc:384, stage:'completed', fear:'injury',
   note:'Punishes completed extortion: up to seven years, or fine, or both. IPC 384 allowed up to three years.',
   bns:'(2) Whoever commits extortion shall be punished with imprisonment of either description for a term which may extend to seven years, or with fine, or with both.',
   source:BNS_PDF},
  {id:'308-3', name:'308(3)', title:'Section 308(3) · Fear of injury in order to extort', icon:'§', status:'official', ipc:385, stage:'attempt', fear:'injury',
   note:'Punishes putting, or attempting to put, a person in fear of any injury in order to commit extortion. No delivery is needed.',
   bns:'(3) Whoever, in order to the committing of extortion, puts any person in fear, or attempts to put any person in fear, of any injury, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.',
   source:BNS_PDF},
  {id:'308-4', name:'308(4)', title:'Section 308(4) · Fear of death or grievous hurt in order to extort', icon:'§', status:'official', ipc:387, stage:'attempt', fear:'death',
   note:'Punishes putting, or attempting to put, a person in fear of death or grievous hurt in order to commit extortion. Balaji Traders held that delivery is not an ingredient of the IPC equivalent.',
   bns:'(4) Whoever, in order to the committing of extortion, puts or attempts to put any person in fear of death or of grievous hurt to that person or to any other, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.',
   source:BNS_PDF},
  {id:'308-5', name:'308(5)', title:'Section 308(5) · Extortion by fear of death or grievous hurt', icon:'§', status:'official', ipc:386, stage:'completed', fear:'death',
   note:'Punishes extortion actually committed by putting a person in fear of death or grievous hurt. Delivery is needed.',
   bns:'(5) Whoever commits extortion by putting any person in fear of death or of grievous hurt to that person or to any other, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.',
   source:BNS_PDF},
  {id:'308-6', name:'308(6)', title:'Section 308(6) · Fear of accusation in order to extort', icon:'§', status:'official', ipc:389, stage:'attempt', fear:'accusation',
   note:'Punishes putting, or attempting to put, a person in fear of an accusation of a grave offence in order to commit extortion.',
   bns:'(6) Whoever, in order to the committing of extortion, puts or attempts to put any person in fear of an accusation, against that person or any other, of having committed, or attempted to commit, an offence punishable with death or with imprisonment for life, or with imprisonment for a term which may extend to ten years, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.',
   source:BNS_PDF},
  {id:'308-7', name:'308(7)', title:'Section 308(7) · Extortion by threat of accusation', icon:'§', status:'official', ipc:388, stage:'completed', fear:'accusation',
   note:'Punishes extortion actually committed by putting a person in fear of an accusation of a grave offence. Delivery is needed.',
   bns:'(7) Whoever commits extortion by putting any person in fear of an accusation against that person or any other, of having committed or attempted to commit any offence punishable with death, or with imprisonment for life, or with imprisonment for a term which may extend to ten years, or of having attempted to induce any other person to commit such offence, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.',
   source:BNS_PDF},
  {id:'303', name:'Theft 303', title:'Section 303 · Theft', icon:'↔', status:'secondary',
   note:'In theft the offender takes property without consent. In extortion the victim hands it over because of fear.',
   source:BNS_PDF},
  {id:'351', name:'Intimidation 351', title:'Section 351 · Criminal intimidation', icon:'↔', status:'secondary',
   note:'Both use threats. Intimidation needs no property and no dishonesty; the threat is aimed at alarm or compelling conduct.',
   source:BNS_PDF},
  {id:'3-5', name:'Common intention 3(5)', title:'Section 3(5) · Acts done in furtherance of common intention', icon:'↔', status:'secondary',
   note:'Where several people act in furtherance of a shared plan to extort, each can be liable under 308 read with 3(5). Proof of the shared plan is required.',
   source:BNS_PDF},
  {id:'balaji', name:'Balaji Traders', title:'M/s Balaji Traders v. State of U.P. & Anr.', icon:'⚖', status:'review', kind:'case',
   citation:'Supreme Court of India · 2025 INSC 806 · 5 June 2025 · Opinion by Sanjay Karol J. · decided under IPC 387',
   note:'The Court held that delivery of property is not required for prosecution under IPC 387, and restored a complaint the High Court had quashed.',
   quote:'It is safe to deduce that for prosecution under Section 387 IPC, the delivery of property is not necessary.',
   quote2:'Putting a person in fear would make an accused guilty of an offence under Section 387 IPC; it need not satisfy all the ingredients of extortion provided under Section 383 IPC.',
   limit:'The appeal concerned quashing at the summoning stage. The Court said it was not going into the merits, so it did not decide guilt. The judgment applies IPC 387; its link to BNS 308(4) rests on the section concordance and awaits legal review.',
   source:BALAJI_PDF},
  {id:'nayak', name:'R.S. Nayak', title:'R.S. Nayak v. A.R. Antulay', icon:'⚖', status:'review', kind:'case',
   citation:'Supreme Court of India · (1986) 2 SCC 716 · ¶60 as quoted in Balaji Traders (2025)',
   note:'Lists the ingredients of extortion and explains that a promise of a benefit, without a threat of injury, is not extortion.',
   quote:'If all that a man does is to promise to do a thing which he is not legally bound to do and says that if money is not paid to him he would not do that thing, such act would not amount to an offence of extortion.',
   limit:'This wording is taken from the passage reproduced in Balaji Traders. The original 1986 report has not yet been checked in LexAnvaya.',
   source:BALAJI_PDF},
  {id:'dhananjay', name:'Dhananjay', title:'Dhananjay @ Dhananjay Kumar Singh v. State of Bihar', icon:'⚖', status:'review', kind:'case',
   citation:'Supreme Court of India · (2007) 14 SCC 768 · 2 February 2007 · decided under IPC 384',
   note:'The Court found no extortion where money was taken from the informant’s pocket and nothing was delivered. It contrasted theft, where property is taken without consent.',
   quote:'The First Informant, admittedly, has also not delivered any property or valuable security to the appellant.',
   quote2:'Whereas offence of extortion is carried out by over-powering the will of the owner; in commission of an offence of theft the offender’s intention is always to take without that person’s consent.',
   limit:'The wording is read from Indian Kanoon’s reproduction of the judgment, not yet from a Supreme Court copy. Balaji Traders (2025) distinguished it because it concerned IPC 384, not IPC 387.',
   source:DHANANJAY_TEXT}
];
const idx = id => records.findIndex(r => r.id === id);
const links = [
  ['308-2','308-1','punishes'],['308-3','308-1','attempt stage of'],['308-4','308-1','attempt stage of'],
  ['308-5','308-1','graver form of'],['308-6','308-1','attempt stage of'],['308-7','308-1','graver form of'],
  ['308-1','303','differs by delivery from'],['308-1','351','shares a threat with'],['3-5','308-1','extends liability for'],
  ['balaji','308-4','interprets IPC equivalent of'],['nayak','308-1','states ingredients of'],['dhananjay','308-2','applies delivery test to IPC equivalent of']
].map(([a,b,label]) => [idx(a), idx(b), label]);
const evidenceLinks = new Set([idx('balaji'), idx('nayak'), idx('dhananjay')]);

// Positions for desktop (800 × 460) and phone (360 × 520) layouts.
const desk = {'308-1':[400,230],'308-3':[200,110],'308-4':[150,230],'308-6':[200,350],'308-2':[600,110],'308-5':[650,230],'308-7':[600,350],
  '303':[320,48],'351':[480,48],'3-5':[400,402],'balaji':[290,322],'nayak':[512,322],'dhananjay':[740,160]};
const mobile = {'308-1':[180,250],'308-3':[70,140],'308-4':[70,250],'308-6':[70,360],'308-2':[290,140],'308-5':[290,250],'308-7':[290,360],
  '303':[70,40],'351':[290,40],'3-5':[180,470],'balaji':[180,370],'nayak':[180,140],'dhananjay':[180,40]};
const phone = matchMedia('(max-width: 600px)');

// Path mode: choose what was feared and whether property was delivered.
const ladder = {injury:{yes:'308-2',no:'308-3'}, death:{yes:'308-5',no:'308-4'}, accusation:{yes:'308-7',no:'308-6'}};
let fear = 'death', delivered = 'no';

const words = [
  ['Whoever','Any person. Several people acting on a shared plan are handled through section 3(5).'],
  [' '],['intentionally puts any person in fear','The fear must be created on purpose, and the person must actually be put in fear. A bargain or an offer of a benefit is not enough (R.S. Nayak).'],
  [' of '],['any injury','Any harm illegally caused to a person in body, mind, reputation or property (section 2(14)). A threat to do something lawful, such as file a genuine suit, is ordinarily not a threat of injury.'],
  [' to that person, or to any other, and '],['thereby','The causal link: the fear must be the reason the property is handed over.'],
  [' '],['dishonestly','Intending wrongful gain to one person or wrongful loss to another (section 2(7)).'],
  [' induces the person so put in fear '],['to deliver','The most tested words. The victim must hand the property over. If the offender simply takes it, look at theft, snatching or robbery instead.'],
  [' '],['to any person','The receiver need not be the person who made the threat. Delivery to an associate counts.'],
  [' '],['any property, or valuable security','Unlike theft, the text is not limited to movable property. A valuable security is a document that creates, transfers or releases a legal right.'],
  [' or '],['anything signed or sealed which may be converted into a valuable security','A signed or sealed blank paper qualifies, because it can later be filled in.'],
  [', commits extortion.']
];
let chosenWord = 6;

const practice = [
  {q:'A tells B, “Pay ₹50,000 or I will post your private photos.” B refuses and goes to the police.', a:'Nothing was delivered, so 308(2) is not made out. Consider 308(3), fear of injury to reputation in order to extort, and section 351.', open:'308-3'},
  {q:'A shows a knife on a video call and says, “Send ₹1 lakh or I will kill you next week.” B sends it.', a:'Completed extortion by fear of death: 308(5). It is not robbery, because A is not present and the fear is not of instant death.', open:'308-5'},
  {q:'Armed men stop C and demand ₹5 lakh a month or they will kill him. C refuses and pays nothing.', a:'308(4): fear of death in order to extort. Delivery is not an ingredient (Balaji Traders, decided under IPC 387).', open:'balaji'},
  {q:'A grabs B’s purse after shouting at him.', a:'B did not deliver anything. Consider theft, snatching or robbery, not extortion.', open:'303'},
  {q:'A says, “Pay me or I will report that you committed rape.” B pays.', a:'Completed extortion by fear of accusation of a grave offence: 308(7). Even a true accusation cannot be used to extort.', open:'308-7'},
  {q:'A contractor pays an officer to win a tender. Nobody threatened anyone.', a:'No fear, so no extortion (R.S. Nayak). Look at anti-corruption law instead.', open:'nayak'}
];
const revealed = new Set();

let selected = idx('308-1');
let view = 'map';
// Deep links: #map, #reader, #concordance, #practice, or #reader:308-3 to open a record by id.
function readHash(){const [v,r]=location.hash.slice(1).split(':');if(['map','reader','concordance','practice'].includes(v))view=v;if(r&&idx(r)>=0)selected=idx(r)}
readHash();
let mapMode = 'world';
let known = new Set();
try { known = new Set(JSON.parse(localStorage.getItem('lexanvaya.308.known') || '[]')); } catch {}

function action(label, fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b}
function show(next){view=next;history.replaceState(null,'','#'+next);render()}
function pick(i){selected=i;if(mapMode==='path')mapMode='focus';render()}

function points(){
  const base = records.map(r => { const [x,y]=(phone.matches?mobile:desk)[r.id]; return {x,y}; });
  if(mapMode!=='focus') return base;
  const c = phone.matches ? {x:180,y:250} : {x:400,y:225};
  const near = links.filter(([a,b])=>a===selected||b===selected).map(([a,b])=>a===selected?b:a);
  return base.map((p,i)=>{
    if(i===selected) return c;
    const n = near.indexOf(i); if(n<0) return p;
    const t = Math.PI*2*n/near.length - Math.PI/2;
    return phone.matches ? {x:c.x+112*Math.cos(t), y:c.y+150*Math.sin(t)} : {x:c.x+250*Math.cos(t), y:c.y+150*Math.sin(t)};
  });
}

const mapNodes = records.map(r=>({name:r.name, glyph:r.icon}));
function mapView(){
  if(LexMap.style!=='atlas') return `<div class="panelhead">Section 308 web <span>${records.length} records</span></div><div class="mapModes">${LexMap.bar()}</div><div class="sky alt" id="altMap"></div><div class="legend">${LexMap.hint()}</div>`;
  const p = points(), target = idx(ladder[fear][delivered]);
  const near = new Set([selected]); links.forEach(([a,b])=>{if(a===selected)near.add(b);if(b===selected)near.add(a)});
  const lines = links.map(([a,b])=>{
    if(mapMode==='focus'&&a!==selected&&b!==selected) return '';
    const traced = mapMode==='path' && ((a===target&&b===idx('308-1'))||(b===target&&a===idx('308-1')));
    const [s,e] = traced ? [idx('308-1'),target] : [a,b];
    return `<line class="edge ${traced?'traced':''} ${evidenceLinks.has(a)?'caseLine':''}" x1="${p[s].x}" y1="${p[s].y}" x2="${p[e].x}" y2="${p[e].y}"/>`;
  }).join('');
  const nodes = records.map((r,i)=>{
    if(mapMode==='focus'&&!near.has(i)) return '';
    const dim = mapMode==='path' && i!==target && i!==idx('308-1') ? ' dim' : '';
    const lx = phone.matches ? Math.max(60,Math.min(300,p[i].x))-p[i].x : 0;
    return `<g tabindex="0" role="button" aria-label="${esc(r.name)}" data-node="${i}" class="star ${i===selected?'selected':''} ${r.stage||r.kind||''}${dim} ${known.has(r.id)?'known':''}" transform="translate(${p[i].x} ${p[i].y})"><circle r="26"/><text class="glyph" y="8">${r.icon}</text><text class="nodeLabel" x="${lx}" y="48">${esc(r.name)}</text></g>`;
  }).join('');
  const pill = mapMode==='world' ? (()=>{const a=p[idx('balaji')],b=p[idx('308-4')];const x=b.x+(a.x-b.x)*.6,y=b.y+(a.y-b.y)*.6;return `<g class="evPill" id="balajiEdge" role="button" tabindex="0" aria-label="Inspect Balaji Traders evidence" transform="translate(${x} ${y})"><rect x="-50" y="-14" width="100" height="28" rx="12"/><text y="5" text-anchor="middle">Evidence ↗</text></g>`})() : '';
  const modes = ['world','focus','path'].map(m=>`<button data-mode="${m}" aria-pressed="${m===mapMode}">${m==='path'?'Which sub-section?':m}</button>`).join('');
  const vb = phone.matches ? '0 0 360 520' : '0 0 800 460';
  const choose = (name,value,label,current)=>`<button data-${name}="${value}" aria-pressed="${value===current}">${label}</button>`;
  const legend = mapMode==='path'
    ? `<div class="chooser"><p><strong>1. What was the person put in fear of?</strong></p>${choose('fear','injury','Any injury',fear)}${choose('fear','death','Death or grievous hurt',fear)}${choose('fear','accusation','Accusation of a grave offence',fear)}
       <p><strong>2. Was property handed over because of the fear?</strong></p>${choose('delivered','yes','Yes, delivered',delivered)}${choose('delivered','no','No, nothing delivered',delivered)}
       <p class="verdict" aria-live="polite">→ <strong>${esc(records[target].name)}</strong> · ${esc(records[target].title.split('·')[1].trim())}. <button id="openTarget" type="button">Open record</button></p></div>`
    : mapMode==='focus' ? 'Select a neighbor to center its connections.' : '<span class="key"><i class="k attempt"></i>Attempt stage · no delivery needed</span><span class="key"><i class="k completed"></i>Completed · delivery needed</span><span class="key"><i class="k case"></i>Judgment</span>';
  return `<div class="panelhead">Section 308 web <span>${records.length} records</span></div><div class="mapModes"><div role="group" aria-label="Map layout">${modes}</div>${LexMap.bar()}</div>
    <div class="sky"><svg viewBox="${vb}" aria-label="Map of section 308 and connected records">${lines}${pill}${nodes}</svg></div><div class="legend">${legend}</div>`;
}

function readerView(){
  const r = records[selected];
  const statute = r.id==='308-1'
    ? `<h3>Bare text · BNS 308(1)</h3><p class="wordline">${words.map(([w,n],i)=>n?`<button class="word ${i===chosenWord?'on':''}" data-word="${i}" aria-pressed="${i===chosenWord}">${esc(w)}</button>`:esc(w)).join('')}</p>
       <div class="wordNote" aria-live="polite"><small>WORD BY WORD · EDITORIAL NOTE</small><h3>“${esc(words[chosenWord][0])}”</h3><p>${esc(words[chosenWord][1])}</p></div>
       <details class="illus"><summary>Statutory illustrations (a) to (e)</summary>${r.illustrations.map(x=>`<p>${esc(x)}</p>`).join('')}</details>`
    : r.bns ? `<h3>Bare text</h3><blockquote>${esc(r.bns)}</blockquote>` : '';
  const caseBlock = r.kind==='case' ? `<p>${esc(r.citation)}</p><h3>Passage</h3><blockquote>“${esc(r.quote)}”</blockquote>${r.quote2?`<blockquote>“${esc(r.quote2)}”</blockquote>`:''}<h3>Limits of the passage</h3><p>${esc(r.limit)}</p>` : '';
  const old = r.ipc ? `<p class="concord">Earlier law: <strong>IPC ${r.ipc}</strong>. ${r.ipc===387?'This is the provision Balaji Traders interpreted.':''}</p>` : '';
  return `<div class="paper"><label>Folio &nbsp;<select id="select">${records.map((v,i)=>`<option value="${i}" ${i===selected?'selected':''}>${esc(v.name)}</option>`).join('')}</select></label>
    <span class="badge ${r.status}">${STATUS[r.status]}</span><h2>${esc(r.title)}</h2>${statute}${caseBlock}${old}
    <h3>Editorial note</h3><p>${esc(r.note)}</p><a href="${r.source}" target="_blank" rel="noopener">${r.kind==='case'?(r.source===DHANANJAY_TEXT?'Read the judgment text (Indian Kanoon) ↗':'Open official judgment ↗'):'Open section 308 on India Code ↗'}</a></div>`;
}

// IPC maxima: sections 383–389 as reproduced in Balaji Traders. BNS maxima: India Code text of section 308.
// Classification and trial court: BNSS First Schedule on India Code (schedule PDF page 23), checked 19 December 2026.
const table = [
  ['308(1)',383,'Definition','—','—','—','—','—'],
  ['308(2)',384,'Completed · any injury','3 years, or fine, or both','7 years, or fine, or both','Cognizable','Non-bailable','Magistrate of the first class'],
  ['308(3)',385,'Attempt · any injury','2 years, or fine, or both','2 years, or fine, or both','Cognizable','Bailable','Any Magistrate'],
  ['308(4)',387,'Attempt · death or grievous hurt','7 years and fine','7 years and fine','Cognizable','Non-bailable','Magistrate of the first class'],
  ['308(5)',386,'Completed · death or grievous hurt','10 years and fine','10 years and fine','Cognizable','Non-bailable','Magistrate of the first class'],
  ['308(6)',389,'Attempt · accusation','10 years and fine','10 years and fine','Cognizable','Bailable','Magistrate of the first class'],
  ['308(7)',388,'Completed · accusation','10 years and fine','10 years and fine','Cognizable','Bailable','Magistrate of the first class']
];
let concordQuery = '';
function concordanceView(){
  return `<section class="paper finder"><small>CRIMINAL LAW · CONCORDANCE</small><h2>IPC ↔ BNS · extortion</h2>
    <p>Search an old or new section number. Watch the swap: IPC 386 became 308(5), and IPC 387 became 308(4).</p>
    <label for="concordQuery">Find a provision</label><input type="search" id="concordQuery" placeholder="Try IPC 387, BNS 308(5) or accusation" value="${esc(concordQuery)}">
    <div class="tableWrap"><table><thead><tr><th>BNS</th><th>IPC</th><th>Stage and fear</th><th>IPC maximum</th><th>BNS maximum</th><th>Cognizable</th><th>Bail</th><th>Triable by</th></tr></thead><tbody id="concordRows"></tbody></table></div>
    <p class="fine">IPC maxima: sections 383–389 as reproduced in <a href="${BALAJI_PDF}" target="_blank" rel="noopener">Balaji Traders</a>. BNS maxima: <a href="${BNS_PDF}" target="_blank" rel="noopener">section 308 on India Code</a>. Classification and court: <a href="${BNSS_SCHEDULE}" target="_blank" rel="noopener">BNSS First Schedule</a>, checked 19 December 2026. State notifications can change classification, and the Schedule notes that its entries indicate, not define, the offence.</p></section>`;
}
function drawRows(){
  const tokens = concordQuery.toLowerCase().match(/[a-z]+|\d+/g) || [];
  const rows = table.filter(row => { const hay = ('bns ipc section '+row.join(' ')).toLowerCase().split(/[^a-z0-9]+/); return tokens.every(t=>hay.includes(t)); });
  $('concordRows').innerHTML = rows.length ? rows.map(([b,i,stage,oldMax,newMax,cog,bail,court])=>`<tr><td><button class="rowLink" data-open="308-${b.match(/\((\d)\)/)[1]}">${b}</button></td><td>${i}</td><td>${stage}</td><td>${oldMax}</td><td>${newMax}</td><td>${cog}</td><td>${bail}</td><td>${court}</td></tr>`).join('')
    : '<tr><td colspan="8">No match in this collection. Try 383 to 389, or 308.</td></tr>';
  document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{selected=idx(b.dataset.open);show('reader')});
}

function practiceView(){
  return `<section class="paper"><small>PRACTICE · FROM THE STUDY GUIDE</small><h2>Which offence is it?</h2><p>Decide first, then reveal the model answer and open the supporting record.</p>
    <ol class="drill">${practice.map((p,i)=>`<li><p>${esc(p.q)}</p>${revealed.has(i)?`<div class="answerCard"><p>${esc(p.a)}</p><button data-goto="${p.open}">Open ${esc(records[idx(p.open)].name)} →</button></div>`:`<button data-reveal="${i}">Reveal answer</button>`}</li>`).join('')}</ol></section>`;
}

function evidence(i){
  const r = records[i];
  const card = $('evidence');
  card.querySelector('section').innerHTML = `<small>JUDGMENT · ${esc(records[links.find(([a])=>a===i)[1]].name.toUpperCase())}</small><h2 id="evidenceTitle">${esc(r.title)}</h2><p>${esc(r.citation)}</p><blockquote>“${esc(r.quote)}”</blockquote>${r.quote2?`<blockquote>“${esc(r.quote2)}”</blockquote>`:''}<h3>What the passage supports</h3><p>${esc(r.note)}</p><h3>Limits of the passage</h3><p>${esc(r.limit)}</p><p class="badgeLine"><span class="badge review">${STATUS.review}</span></p><a href="${r.source}" target="_blank" rel="noopener">Open official judgment ↗</a>`;
  $('evidenceFolio').onclick = ()=>{card.close();selected=i;show('reader');$('panel').scrollIntoView({block:'start'})};
  card.showModal();
}

function render(){
  const r = records[selected];
  $('panel').innerHTML = view==='map'?mapView():view==='reader'?readerView():view==='concordance'?concordanceView():practiceView();
  document.body.classList.toggle('comparing', view==='concordance'||view==='practice');
  $('name').textContent = r.name; $('summary').textContent = r.note; $('seal').textContent = r.icon;
  $('status').innerHTML = `<span class="badge ${r.status}">${STATUS[r.status]}</span>`;
  $('known').checked = known.has(r.id);
  $('progress').textContent = `${known.size} of ${records.length} records ticked`;
  document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.onclick=()=>show(b.dataset.view)});
  $('related').replaceChildren(...links.filter(([a,b])=>a===selected||b===selected).map(([a,b,label])=>
    action(`${records[a].name} ${label} ${records[b].name}${evidenceLinks.has(a)?' ↗':''}`, ()=>{ if(evidenceLinks.has(a)) { evidence(a); return; } selected = a===selected?b:a; if(mapMode==='path')mapMode='focus'; show('map'); })));
  document.querySelectorAll('[data-node]').forEach(n=>{const go=()=>pick(Number(n.dataset.node));n.onclick=go;n.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();go();document.querySelector('.star.selected')?.focus()}}});
  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mapMode=b.dataset.mode;if(mapMode==='path')selected=idx(ladder[fear][delivered]);render();document.querySelector('[data-mode][aria-pressed="true"]').focus()});
  document.querySelectorAll('[data-fear]').forEach(b=>b.onclick=()=>{fear=b.dataset.fear;selected=idx(ladder[fear][delivered]);render();document.querySelector(`[data-fear="${fear}"]`).focus()});
  document.querySelectorAll('[data-delivered]').forEach(b=>b.onclick=()=>{delivered=b.dataset.delivered;selected=idx(ladder[fear][delivered]);render();document.querySelector(`[data-delivered="${delivered}"]`).focus()});
  if($('altMap')) LexMap.mount($('altMap'),{nodes:mapNodes,links,selected,onPick:pick});
  LexMap.bind(render);
  if($('openTarget')) $('openTarget').onclick=()=>show('reader');
  if($('balajiEdge')){const ev=()=>evidence(idx('balaji'));$('balajiEdge').onclick=ev;$('balajiEdge').onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();ev()}}}
  if($('select')) $('select').onchange=e=>{selected=Number(e.target.value);render()};
  document.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{chosenWord=Number(b.dataset.word);render();document.querySelector(`[data-word="${chosenWord}"]`).focus()});
  if($('concordQuery')){ $('concordQuery').oninput=e=>{concordQuery=e.target.value;drawRows()}; drawRows(); }
  document.querySelectorAll('[data-reveal]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.reveal);revealed.add(i);render();document.querySelector(`.drill li:nth-child(${i+1}) [data-goto]`)?.focus()});
  document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>{selected=idx(b.dataset.goto);mapMode='focus';show('map')});
}

addEventListener('hashchange',()=>{readHash();render();$('panel').scrollIntoView({block:'nearest'})});
$('read').onclick = ()=>show('reader');
$('known').onchange = e=>{const id=records[selected].id;e.target.checked?known.add(id):known.delete(id);try{localStorage.setItem('lexanvaya.308.known',JSON.stringify([...known]))}catch{};render()};
$('closeEvidence').onclick = ()=>$('evidence').close();
phone.addEventListener('change',()=>{if(view==='map')render()});
render();
