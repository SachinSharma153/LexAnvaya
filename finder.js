// India Code moved to indiacode.gov.in in 2026 and no longer serves the central IPC, so the IPC link uses Indian Kanoon's copy.
const ipcPdf = 'https://indiankanoon.org/doc/626019/';
const bnsPdf = 'https://indiacode.gov.in/act/4bb3e636-ed67-4731-8fb1-7ebfd83e1584/sections?f.identifier_collection=SECTION,equals&f.act_id=AC_CEN_5_23_00048_2023-45_1719292564123,equals&spc.sf=dc.identifier.order_number&spc.sd=ASC&spc.page=11';
const premchand = 'https://api.sci.gov.in/supremecourt/2019/42395/42395_2019_14_1501_42540_Judgement_03-Mar-2023.pdf#page=20';
const exceptions = [
  {title:'Grave and sudden provocation', phrase:'grave and sudden provocation', note:'Both provisions require loss of self-control. Read the provisos about deliberately seeking provocation, lawful official action and lawful private defence.'},
  {title:'Exceeding private defence', phrase:'without premeditation', note:'Both cover a good-faith exercise of private defence of person or property that exceeds its legal limits. Check whose death was caused and whether the defender intended more harm than necessary.'},
  {title:'Public servant exceeding powers', phrase:'without ill-will', note:'Both address a public servant, or someone assisting one, acting for public justice. The actor must believe in good faith that the act is lawful and necessary for the duty.'},
  {title:'Sudden fight', phrase:'heat of passion', note:'Both require a sudden fight following a sudden quarrel, without premeditation. Taking undue advantage or acting cruelly or unusually falls outside this exception.'},
  {title:'Consent to risk of death', phrase:'above the age of eighteen years', note:'Both address a person above eighteen consenting to suffer death or take its risk. Compare the illustrations too: the IPC describes a person under eighteen and the BNS describes a child.'}
];
// Opening cards for the murder exceptions topic, in the format described at the top of intro.js.
const murderIntro = [
  {title:['3 Basics of the','Murder Exceptions'], icon:'door',
   points:[
    ['They lower the offence.','When an exception applies, the killing is culpable homicide not amounting to murder.'],
    ['There are five of them.','Provocation, private defence, public servants, sudden fight and consent.'],
    ['The section number changed.','IPC 300 is now BNS 101. The five exceptions keep the same order.']],
   twist:['Wording twist','Same subject does not mean same text. The illustrations on consent differ: the IPC describes a person under eighteen, the BNS a child.'],
   quote:{kind:'official', label:'BNS 101, Exception 2', text:exceptions[1].phrase, meaning:'A killing planned in advance falls outside this exception.', source:bnsPdf, sourceLabel:'India Code'},
   ask:{text:'Compare old and new wording.', to:'finder:2'}, next:'Card 2: when does self-control matter?'},
  {title:['3 Exceptions About','Going Too Far'], icon:'shield',
   points:[
    ['Grave and sudden provocation.','The person must have lost self-control. Provocation they went looking for does not count.'],
    ['Exceeding private defence.','A real defence, used in good faith, that goes beyond its legal limits without intending more harm than necessary.'],
    ['Public servant exceeding powers.','The official must believe in good faith that the act is lawful and necessary for the duty, and bear no ill-will.']],
   twist:['Proviso twist','A lawful act by a public servant, or lawful private defence, cannot be relied on as the provocation.'],
   quote:{kind:'official', label:'BNS 101, Exception 1', text:exceptions[0].phrase, meaning:'Both words matter: serious enough, and without warning.', source:bnsPdf, sourceLabel:'India Code'},
   ask:{text:'Compare the provocation exception.', to:'finder:1'}, next:'Card 3: when is a fight not murder?'},
  {title:['3 Checks on','Fights and Consent'], icon:'people',
   points:[
    ['Was the fight truly sudden?','It must follow a sudden quarrel, with no premeditation.'],
    ['Did the offender take undue advantage?','Taking undue advantage, or acting in a cruel or unusual way, takes the case outside the sudden fight exception.'],
    ['Was the person who consented over eighteen?','The consent exception covers a person above eighteen who suffers death, or takes the risk of it, by their own consent.']],
   twist:['Old case twist','Premchand (2023) applied Exception 4 under IPC 300. It predates the BNS, so using it for BNS 101 needs separate legal review.'],
   quote:{kind:'official', label:'BNS 101, Exception 4', text:exceptions[3].phrase, meaning:'The exception is for tempers that flare in the moment.', source:bnsPdf, sourceLabel:'India Code'},
   ask:{text:'Compare the sudden fight exception.', to:'finder:4'}, next:'Open the consent exception', to:'finder:5'}
];
let chosenException = 4;
function finderView() {
  return `<div id="topicIntro"></div><section class="paper finder"><small>CRIMINAL LAW</small><h2>IPC–BNS section finder</h2>
    <p>Search the five exceptions to murder and read the old and new wording side by side.</p>
    <label for="sectionQuery">Find a provision</label><input type="search" id="sectionQuery" placeholder="Try IPC 300, BNS 101 or sudden fight">
    <p id="matchCount" role="status"></p><div id="matches"></div><div id="comparison"></div>
    <details><summary>Constitutional comparison · Article 45</summary>${educationComparison()}</details></section>`;
}
function provisionCard(code,section,num,page,url,phrase) {
  return `<section><small>${code==='IPC'?'INDIAN PENAL CODE · 1860':'BHARATIYA NYAYA SANHITA · 2023'}</small>
    <h3>§ ${section} · Exception ${num}</h3><p>“<mark>${phrase}</mark>”</p>
    <a href="${url}" target="_blank" rel="noopener">${code==='IPC'?'Read IPC §300 (Indian Kanoon copy) ↗':'Read BNS §101 on India Code ↗'}</a></section>`;
}
function drawMatches() {
  const tokens=$('sectionQuery').value.toLowerCase().match(/[a-z]+|\d+/g)||[];
  const matches=exceptions.map((item,i)=>({...item,num:i+1})).filter(item=>{
    const words=('ipc 300 bns 101 section exception '+item.num+' homicide murder '+item.title+' '+item.phrase).toLowerCase().split(/\W+/);
    return tokens.every(token=>words.includes(token));
  });
  $('matchCount').textContent=matches.length+' of 5 provision links';
  if(!matches.some(item=>item.num===chosenException))chosenException=matches[0]?.num;
  $('matches').replaceChildren(...matches.map(item=>{
    const button=action('Exception '+item.num+' · '+item.title,()=>{
      chosenException=item.num;drawMatches();
      $('matches').querySelector('[aria-pressed=true]').focus();
    });
    button.setAttribute('aria-pressed',String(item.num===chosenException));
    return button;
  }));
  const item=exceptions[chosenException-1];
  if(!item){$('comparison').textContent='No matching provision in this collection. Try 300, 101 or a topic such as provocation.';return}
  const n=chosenException;
  $('comparison').innerHTML=`<h3>${item.title}</h3><p>Highlighted wording appears in both provisions.</p><div class="pair">
    ${provisionCard('IPC',300,n,n===1?73:74,ipcPdf,item.phrase)}
    ${provisionCard('BNS',101,n,n===1?43:44,bnsPdf,item.phrase)}</div>
    <h4>Reading the two provisions</h4><p>${item.note}</p>
    ${n===4?`<section class="caseNote"><small>RELATED IPC JUDGMENT</small><h3>Premchand v. State of Maharashtra</h3><p>Supreme Court of India · 3 March 2023 · ¶¶24–27</p>
    <p>The Court considered the circumstances of the fight, applied Exception 4 to IPC §300 and substituted a conviction under IPC §304 Part II. The decision predates the BNS. Its application to BNS §101 requires separate legal review.</p>
    <a href="${premchand}" target="_blank" rel="noopener">Read the Court’s reasoning ↗</a></section>`:''}`;
}
function mountFinder(){
  // Card prompts open an exception in the finder below the cards.
  LexIntro.mount($('topicIntro'),{label:'Murder exceptions',slides:murderIntro,onGo:to=>{
    $('sectionQuery').value='';chosenException=Number(to.split(':')[1]);drawMatches();
    $('comparison').scrollIntoView({block:'start'});$('matches').querySelector('[aria-pressed=true]').focus({preventScroll:true});
  }});
  $('sectionQuery').oninput=drawMatches;
  drawMatches();
}
