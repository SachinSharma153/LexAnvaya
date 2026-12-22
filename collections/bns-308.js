// LexAnvaya · collection data: BNS section 308 (extortion).
// Data only. collection.js draws the page, site.js builds search from it.
// Record fields: id, name, title, icon, status (official | derived | secondary | review), note, source.
//   Statute: bns (bare text), ipc (old section), stage, illustrations, checked (date checked against the official text).
//   Case: kind:'case', citation, quote, quote2, limit, review:{by, date} once a lawyer has checked it.
//   intro: the opening cards, in the format described at the top of intro.js.
//   Search: keywords (extra words), where (label in search results).
(() => {
const BNS_PDF = 'https://indiacode.gov.in/act/4bb3e636-ed67-4731-8fb1-7ebfd83e1584/sections?f.identifier_collection=SECTION,equals&f.act_id=AC_CEN_5_23_00048_2023-45_1719292564123,equals&spc.sf=dc.identifier.order_number&spc.sd=ASC&spc.page=31';
const BNSS_SCHEDULE = 'https://indiacode.gov.in/items/5d35788b-82d9-4928-bf72-96687884e80f';
const DHANANJAY_TEXT = 'https://indiankanoon.org/doc/1955410/';
const BALAJI_PDF = 'https://api.sci.gov.in/supremecourt/2024/57155/57155_2024_3_1502_62154_Judgement_05-Jun-2025.pdf';

(window.LexCollections ||= {})['bns-308'] = {
  id: 'bns-308',
  page: 'extortion.html',
  short: 'BNS 308',
  mapTitle: 'Section 308 web',
  start: '308-1',
  sourceLabel: 'Open section 308 on India Code ↗',
  records: [
  {id:'308-1', keywords:'definition fear injury dishonestly induces', checked:'2026-12-19', name:'308(1) Extortion', title:'Section 308(1) · Definition of extortion', icon:'§', status:'official', ipc:383,
   note:'Extortion needs intentional fear of injury, a dishonest inducement, and delivery of property by the person put in fear.',
   bns:'Whoever intentionally puts any person in fear of any injury to that person, or to any other, and thereby dishonestly induces the person so put in fear to deliver to any person any property, or valuable security or anything signed or sealed which may be converted into a valuable security, commits extortion.',
   illustrations:[
    '(a) A threatens to publish a defamatory libel concerning Z unless Z gives him money. He thus induces Z to give him money. A has committed extortion.',
    '(b) A threatens Z that he will keep Z’s child in wrongful confinement, unless Z will sign and deliver to A a promissory note binding Z to pay certain monies to A. Z signs and delivers the note. A has committed extortion.',
    '(c) A threatens to send club-men to plough up Z’s field unless Z will sign and deliver to B a bond binding Z under a penalty to deliver certain produce to B, and thereby induces Z to sign and deliver the bond. A has committed extortion.',
    '(d) A, by putting Z in fear of grievous hurt, dishonestly induces Z to sign or affix his seal to a blank paper and deliver it to A. Z signs and delivers the paper to A. Here, as the paper so signed may be converted into a valuable security. A has committed extortion.',
    '(e) A threatens Z by sending a message through an electronic device that "Your child is in my possession, and will be put to death unless you send me one lakh rupees." A thus induces Z to give him money. A has committed extortion.'],
   source:BNS_PDF},
  {id:'308-2', keywords:'punishment seven years', checked:'2026-12-19', name:'308(2)', title:'Section 308(2) · Punishment for extortion', icon:'§', status:'official', ipc:384, stage:'completed', fear:'injury',
   note:'Punishes completed extortion: up to seven years, or fine, or both. IPC 384 allowed up to three years.',
   bns:'(2) Whoever commits extortion shall be punished with imprisonment of either description for a term which may extend to seven years, or with fine, or with both.',
   source:BNS_PDF},
  {id:'308-3', keywords:'attempt putting fear', checked:'2026-12-19', name:'308(3)', title:'Section 308(3) · Fear of injury in order to extort', icon:'§', status:'official', ipc:385, stage:'attempt', fear:'injury',
   note:'Punishes putting, or attempting to put, a person in fear of any injury in order to commit extortion. No delivery is needed.',
   bns:'(3) Whoever, in order to the committing of extortion, puts any person in fear, or attempts to put any person in fear, of any injury, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.',
   source:BNS_PDF},
  {id:'308-4', keywords:'attempt death grievous hurt', checked:'2026-12-19', ipcNote:'This is the provision Balaji Traders interpreted.', name:'308(4)', title:'Section 308(4) · Fear of death or grievous hurt in order to extort', icon:'§', status:'official', ipc:387, stage:'attempt', fear:'death',
   note:'Punishes putting, or attempting to put, a person in fear of death or grievous hurt in order to commit extortion. Balaji Traders held that delivery is not an ingredient of the IPC equivalent.',
   bns:'(4) Whoever, in order to the committing of extortion, puts or attempts to put any person in fear of death or of grievous hurt to that person or to any other, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.',
   source:BNS_PDF},
  {id:'308-5', keywords:'death grievous hurt', checked:'2026-12-19', name:'308(5)', title:'Section 308(5) · Extortion by fear of death or grievous hurt', icon:'§', status:'official', ipc:386, stage:'completed', fear:'death',
   note:'Punishes extortion actually committed by putting a person in fear of death or grievous hurt. Delivery is needed.',
   bns:'(5) Whoever commits extortion by putting any person in fear of death or of grievous hurt to that person or to any other, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.',
   source:BNS_PDF},
  {id:'308-6', keywords:'attempt accusation offence', checked:'2026-12-19', name:'308(6)', title:'Section 308(6) · Fear of accusation in order to extort', icon:'§', status:'official', ipc:389, stage:'attempt', fear:'accusation',
   note:'Punishes putting, or attempting to put, a person in fear of an accusation of a grave offence in order to commit extortion.',
   bns:'(6) Whoever, in order to the committing of extortion, puts or attempts to put any person in fear of an accusation, against that person or any other, of having committed, or attempted to commit, an offence punishable with death or with imprisonment for life, or with imprisonment for a term which may extend to ten years, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.',
   source:BNS_PDF},
  {id:'308-7', keywords:'accusation', checked:'2026-12-19', name:'308(7)', title:'Section 308(7) · Extortion by threat of accusation', icon:'§', status:'official', ipc:388, stage:'completed', fear:'accusation',
   note:'Punishes extortion actually committed by putting a person in fear of an accusation of a grave offence. Delivery is needed.',
   bns:'(7) Whoever commits extortion by putting any person in fear of an accusation against that person or any other, of having committed or attempted to commit any offence punishable with death, or with imprisonment for life, or with imprisonment for a term which may extend to ten years, or of having attempted to induce any other person to commit such offence, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.',
   source:BNS_PDF},
  {id:'303', keywords:'ipc 378 379 theft', where:'BNS 308 · linked record', name:'Theft 303', title:'Section 303 · Theft', icon:'↔', status:'secondary',
   note:'In theft the offender takes property without consent. In extortion the victim hands it over because of fear.',
   source:BNS_PDF},
  {id:'351', keywords:'ipc 503 506 intimidation threat', where:'BNS 308 · linked record', name:'Intimidation 351', title:'Section 351 · Criminal intimidation', icon:'↔', status:'secondary',
   note:'Both use threats. Intimidation needs no property and no dishonesty; the threat is aimed at alarm or compelling conduct.',
   source:BNS_PDF},
  {id:'3-5', keywords:'ipc 34 common intention', where:'BNS 308 · linked record', name:'Common intention 3(5)', title:'Section 3(5) · Acts done in furtherance of common intention', icon:'↔', status:'secondary',
   note:'Where several people act in furtherance of a shared plan to extort, each can be liable under 308 read with 3(5). Proof of the shared plan is required.',
   source:BNS_PDF},
  {id:'balaji', keywords:'case 2025 delivery property', name:'Balaji Traders', title:'M/s Balaji Traders v. State of U.P. & Anr.', icon:'⚖', status:'review', kind:'case',
   citation:'Supreme Court of India · 2025 INSC 806 · 5 June 2025 · Opinion by Sanjay Karol J. · decided under IPC 387',
   note:'The Court held that delivery of property is not required for prosecution under IPC 387, and restored a complaint the High Court had quashed.',
   quote:'It is safe to deduce that for prosecution under Section 387 IPC, the delivery of property is not necessary.',
   quote2:'Putting a person in fear would make an accused guilty of an offence under Section 387 IPC; it need not satisfy all the ingredients of extortion provided under Section 383 IPC.',
   limit:'The appeal concerned quashing at the summoning stage. The Court said it was not going into the merits, so it did not decide guilt. The judgment applies IPC 387; its link to BNS 308(4) rests on the section concordance and awaits legal review.',
   source:BALAJI_PDF},
  {id:'nayak', keywords:'case bribery fear', name:'R.S. Nayak', title:'R.S. Nayak v. A.R. Antulay', icon:'⚖', status:'review', kind:'case',
   citation:'Supreme Court of India · (1986) 2 SCC 716 · ¶60 as quoted in Balaji Traders (2025)',
   note:'Lists the ingredients of extortion and explains that a promise of a benefit, without a threat of injury, is not extortion.',
   quote:'If all that a man does is to promise to do a thing which he is not legally bound to do and says that if money is not paid to him he would not do that thing, such act would not amount to an offence of extortion.',
   limit:'This wording is taken from the passage reproduced in Balaji Traders. The original 1986 report has not yet been checked in LexAnvaya.',
   source:BALAJI_PDF},
  {id:'dhananjay', keywords:'case', sourceLabel:'Read the judgment text (Indian Kanoon) ↗', name:'Dhananjay', title:'Dhananjay @ Dhananjay Kumar Singh v. State of Bihar', icon:'⚖', status:'review', kind:'case',
   citation:'Supreme Court of India · (2007) 14 SCC 768 · 2 February 2007 · decided under IPC 384',
   note:'The Court found no extortion where money was taken from the informant’s pocket and nothing was delivered. It contrasted theft, where property is taken without consent.',
   quote:'The First Informant, admittedly, has also not delivered any property or valuable security to the appellant.',
   quote2:'Whereas offence of extortion is carried out by over-powering the will of the owner; in commission of an offence of theft the offender’s intention is always to take without that person’s consent.',
   limit:'The wording is read from Indian Kanoon’s reproduction of the judgment, not yet from a Supreme Court copy. Balaji Traders (2025) distinguished it because it concerned IPC 384, not IPC 387.',
   source:DHANANJAY_TEXT}
  ],
  intro: [
    {title:['3 Tests of','Extortion'], icon:'handover',
     points:[
      ['Fear is created on purpose.','The person must actually be put in fear of injury, to themselves or to someone else. Offering a benefit is not enough.'],
      ['The inducement is dishonest.','The fear must be the reason the person gives in, and the aim must be wrongful gain or wrongful loss.'],
      ['The victim hands something over.','Property, a valuable security, or a signed or sealed paper that can become one. If the offender simply takes it, think of theft instead.']],
     twist:['Attempt twist','Nothing handed over? Putting someone in fear in order to extort is still punished, under 308(3), 308(4) or 308(6).'],
     quote:{kind:'official', label:'BNS 308(1)', text:'thereby dishonestly induces the person so put in fear to deliver to any person any property', meaning:'Fear comes first, and delivery happens because of it.', source:BNS_PDF, sourceLabel:'India Code'},
     ask:{text:'Read 308(1) word by word.', to:'reader:308-1'}, next:'Card 2: which fear costs 10 years?'},
    {title:['3 Fears That Set','the Sentence'], icon:'scales',
     points:[
      ['Any injury.','Property delivered: 308(2), up to 7 years, or fine, or both. Not delivered: 308(3), up to 2 years, or fine, or both.'],
      ['Death or grievous hurt.','Property delivered: 308(5), up to 10 years and fine. Not delivered: 308(4), up to 7 years and fine.'],
      ['Accusation of a grave offence.','Property delivered: 308(7). Not delivered: 308(6). Both carry up to 10 years and fine.']],
     twist:['Case twist','In Balaji Traders (2025) the Supreme Court held that IPC 387 needs no delivery of property. Its link to 308(4), the matching BNS provision, awaits legal review.'],
     quote:{kind:'official', label:'BNS 308(4)', text:'puts or attempts to put any person in fear of death or of grievous hurt', meaning:'Even an attempt to create this fear is covered, if it is done in order to extort.', source:BNS_PDF, sourceLabel:'India Code'},
     ask:{text:'Which sub-section fits your facts?', to:'map:path'}, next:'Card 3: is it theft or extortion?'},
    {title:['3 Neighbours of','Extortion'], icon:'signpost',
     points:[
      ['Theft, section 303.','The offender takes property without consent. In extortion the victim hands it over because of fear.'],
      ['Criminal intimidation, section 351.','Both use threats, but intimidation needs no property and no dishonesty.'],
      ['Common intention, section 3(5).','Not a rival offence. It can make each person in a shared plan to extort liable, once the shared plan is proved.']],
     twist:['Old number twist','The order swapped. IPC 386 is now 308(5), and IPC 387 is now 308(4).'],
     quote:{kind:'case', label:'Dhananjay v. State of Bihar (2007) · awaiting review', text:'in commission of an offence of theft the offender’s intention is always to take without that person’s consent', meaning:'Decided under IPC 384. Ask who moved the property: the offender or the victim?', source:DHANANJAY_TEXT, sourceLabel:'Indian Kanoon'},
     ask:{text:'Try the six practice problems.', to:'practice'}, next:'Open the section 308 map', to:'map'}
  ],
  links: [
  ['308-2','308-1','punishes'],['308-3','308-1','attempt stage of'],['308-4','308-1','attempt stage of'],
  ['308-5','308-1','graver form of'],['308-6','308-1','attempt stage of'],['308-7','308-1','graver form of'],
  ['308-1','303','differs by delivery from'],['308-1','351','shares a threat with'],['3-5','308-1','extends liability for'],
  ['balaji','308-4','interprets IPC equivalent of'],['nayak','308-1','states ingredients of'],['dhananjay','308-2','applies delivery test to IPC equivalent of']
  ],
  legend: [['attempt','Attempt stage · no delivery needed'],['completed','Completed · delivery needed'],['case','Judgment']],
  legendEvidence: ['balaji', 'Balaji Traders evidence ↗'],
  path: {
    label: 'Which sub-section?',
    from: '308-1',
    questions: [
      {key:'fear', ask:'1. What was the person put in fear of?', options:[['injury','Any injury'],['death','Death or grievous hurt'],['accusation','Accusation of a grave offence']], start:'death'},
      {key:'delivered', ask:'2. Was property handed over because of the fear?', options:[['yes','Yes, delivered'],['no','No, nothing delivered']], start:'no'}
    ],
    answer: {'injury|yes':'308-2','injury|no':'308-3','death|yes':'308-5','death|no':'308-4','accusation|yes':'308-7','accusation|no':'308-6'}
  },
  words: {
    record: '308-1', start: 6,
    list: [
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
    ]
  },
  concordance: {
    title: 'IPC ↔ BNS · extortion',
    intro: 'Search an old or new section number. Watch the swap: IPC 386 became 308(5), and IPC 387 became 308(4).',
    placeholder: 'Try IPC 387, BNS 308(5) or accusation',
    empty: 'No match in this collection. Try 383 to 389, or 308.',
    columns: ['BNS','IPC','Stage and fear','IPC maximum','BNS maximum','Cognizable','Bail','Triable by'],
    // IPC maxima: sections 383–389 as reproduced in Balaji Traders. BNS maxima: India Code text of section 308.
    // Classification and trial court: BNSS First Schedule on India Code (schedule PDF page 23), checked 19 December 2026.
    rows: [
      [null,'308(1)',383,'Definition','—','—','—','—','—'],
      ['308-2','308(2)',384,'Completed · any injury','3 years, or fine, or both','7 years, or fine, or both','Cognizable','Non-bailable','Magistrate of the first class'],
      ['308-3','308(3)',385,'Attempt · any injury','2 years, or fine, or both','2 years, or fine, or both','Cognizable','Bailable','Any Magistrate'],
      ['308-4','308(4)',387,'Attempt · death or grievous hurt','7 years and fine','7 years and fine','Cognizable','Non-bailable','Magistrate of the first class'],
      ['308-5','308(5)',386,'Completed · death or grievous hurt','10 years and fine','10 years and fine','Cognizable','Non-bailable','Magistrate of the first class'],
      ['308-6','308(6)',389,'Attempt · accusation','10 years and fine','10 years and fine','Cognizable','Bailable','Magistrate of the first class'],
      ['308-7','308(7)',388,'Completed · accusation','10 years and fine','10 years and fine','Cognizable','Bailable','Magistrate of the first class']
    ],
    sources: `IPC maxima: sections 383–389 as reproduced in <a href="${BALAJI_PDF}" target="_blank" rel="noopener">Balaji Traders</a>. BNS maxima: <a href="${BNS_PDF}" target="_blank" rel="noopener">section 308 on India Code</a>. Classification and court: <a href="${BNSS_SCHEDULE}" target="_blank" rel="noopener">BNSS First Schedule</a>, checked 19 December 2026. State notifications can change classification, and the Schedule notes that its entries indicate, not define, the offence.`,
    search: ['≡','IPC ↔ BNS table for extortion','concordance table ipc bns punishment cognizable bailable']
  },
  practice: {
    title: 'Which offence is it?',
    search: ['?','Practice problems on extortion','practice quiz problems drill'],
    items: [
  {q:'A tells B, “Pay ₹50,000 or I will post your private photos.” B refuses and goes to the police.', a:'Nothing was delivered, so 308(2) is not made out. Consider 308(3), fear of injury to reputation in order to extort, and section 351.', open:'308-3'},
  {q:'A shows a knife on a video call and says, “Send ₹1 lakh or I will kill you next week.” B sends it.', a:'Completed extortion by fear of death: 308(5). It is not robbery, because A is not present and the fear is not of instant death.', open:'308-5'},
  {q:'Armed men stop C and demand ₹5 lakh a month or they will kill him. C refuses and pays nothing.', a:'308(4): fear of death in order to extort. Delivery is not an ingredient (Balaji Traders, decided under IPC 387).', open:'balaji'},
  {q:'A grabs B’s purse after shouting at him.', a:'B did not deliver anything. Consider theft, snatching or robbery, not extortion.', open:'303'},
  {q:'A says, “Pay me or I will report that you committed rape.” B pays.', a:'Completed extortion by fear of accusation of a grave offence: 308(7). Even a true accusation cannot be used to extort.', open:'308-7'},
  {q:'A contractor pays an officer to win a tender. Nobody threatened anyone.', a:'No fear, so no extortion (R.S. Nayak). Look at anti-corruption law instead.', open:'nayak'}
    ]
  }
};
})();
