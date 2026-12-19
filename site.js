// LexAnvaya · shared site shell: the search palette (Ctrl K, / or the header button).
// The index is static and tiny, so search needs no server and no download.
(() => {
  // Links resolve from this script's folder, so search also works on the 404 page at any depth.
  const ROOT = (document.currentScript?.src || location.href).replace(/[^/]*$/, '');
  const C = ROOT+'constitution.html', X = ROOT+'extortion.html';
  // [glyph, title, where, href, extra search words]
  const INDEX = [
    ['§','Article 21A · Right to education','Constitution',C+'#reader:0','21a education six fourteen children free compulsory'],
    ['✦','86th Amendment, 2002','Constitution',C+'#reader:1','eighty sixth amendment inserted 21a replaced 45'],
    ['§','Article 45 · Early childhood care','Constitution',C+'#reader:2','45 directive early childhood six years'],
    ['§','Article 21 · Life and personal liberty','Constitution',C+'#reader:3','21 life liberty procedure established by law'],
    ['⚖','Instructor Welfare Assn. v. State of U.P. (2026)','Constitution · judgment',C+'#reader:5','case supreme court commencement 2010'],
    ['↔','Murder exceptions · IPC 300 ↔ BNS 101','IPC ↔ BNS finder',C+'#compare','ipc 300 bns 101 murder culpable homicide exceptions provocation sudden fight private defence consent premchand'],
    ['§','BNS 308(1) · Definition of extortion','BNS 308 · IPC 383',X+'#reader:308-1','308 1 ipc 383 extortion definition fear injury dishonestly induces'],
    ['§','BNS 308(2) · Punishment for extortion','BNS 308 · IPC 384',X+'#reader:308-2','308 2 ipc 384 punishment seven years'],
    ['§','BNS 308(3) · Fear of injury in order to extort','BNS 308 · IPC 385',X+'#reader:308-3','308 3 ipc 385 attempt putting fear'],
    ['§','BNS 308(4) · Fear of death or grievous hurt to extort','BNS 308 · IPC 387',X+'#reader:308-4','308 4 ipc 387 attempt death grievous hurt'],
    ['§','BNS 308(5) · Extortion by fear of death or grievous hurt','BNS 308 · IPC 386',X+'#reader:308-5','308 5 ipc 386 death grievous hurt'],
    ['§','BNS 308(6) · Fear of accusation to extort','BNS 308 · IPC 389',X+'#reader:308-6','308 6 ipc 389 attempt accusation offence'],
    ['§','BNS 308(7) · Extortion by threat of accusation','BNS 308 · IPC 388',X+'#reader:308-7','308 7 ipc 388 accusation'],
    ['↔','BNS 303 · Theft','BNS 308 · linked record',X+'#reader:303','303 ipc 378 379 theft'],
    ['↔','BNS 351 · Criminal intimidation','BNS 308 · linked record',X+'#reader:351','351 ipc 503 506 intimidation threat'],
    ['↔','BNS 3(5) · Common intention','BNS 308 · linked record',X+'#reader:3-5','3 5 ipc 34 common intention'],
    ['⚖','M/s Balaji Traders v. State of U.P.','BNS 308 · case',X+'#reader:balaji','balaji traders case 2025 delivery property'],
    ['⚖','R.S. Nayak v. A.R. Antulay','BNS 308 · case',X+'#reader:nayak','nayak antulay case bribery fear'],
    ['⚖','Dhananjay v. State of Bihar','BNS 308 · case',X+'#reader:dhananjay','dhananjay bihar case'],
    ['≡','IPC ↔ BNS table for extortion','BNS 308 · tool',X+'#concordance','concordance table ipc bns punishment cognizable bailable'],
    ['?','Practice problems on extortion','BNS 308 · tool',X+'#practice','practice quiz problems drill']
  ];
  const norm = s => s.toLowerCase().replace(/[§().,·↔]/g,' ').replace(/\s+/g,' ').trim();
  const hay = INDEX.map(e => norm(e[1]+' '+e[2]+' '+e[4]));
  const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

  let dlg, input, list, hits = [], active = 0;
  function search(q){
    const t = norm(q).split(' ').filter(Boolean);
    hits = INDEX.map((e,i)=>i).filter(i => t.every(w => hay[i].split(' ').some(h => h.startsWith(w))));
    active = 0; draw();
  }
  function draw(){
    list.innerHTML = hits.length ? hits.map((i,k)=>{const [g,t,w,h]=INDEX[i];
      return `<li role="option" id="opt${k}" aria-selected="${k===active}"><a href="${h}"><b>${g}</b><span>${esc(t)}</span><em>${esc(w)}</em></a></li>`}).join('')
      : '<li class="empty">No record matches. Try a section number such as IPC 384, BNS 101 or 21A.</li>';
    input.setAttribute('aria-activedescendant', hits.length ? 'opt'+active : '');
    list.querySelector('[aria-selected=true]')?.scrollIntoView({block:'nearest'});
  }
  function go(href){
    dlg.close();
    const url = new URL(href, location.href), hash = url.hash.slice(1);
    if (url.pathname === location.pathname) {
      location.hash = hash; dispatchEvent(new HashChangeEvent('hashchange'));
    } else location.href = href;
  }
  function build(){
    dlg = document.createElement('dialog');
    dlg.id = 'palette'; dlg.setAttribute('aria-label','Search LexAnvaya');
    dlg.innerHTML = `<div class="pbar">${icon}<input id="paletteInput" type="text" role="combobox" aria-expanded="true" aria-controls="paletteList" autocomplete="off" spellcheck="false" placeholder="Search sections, articles and cases"><kbd>Esc</kbd></div><ul id="paletteList" role="listbox"></ul><div class="pfoot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span>Old IPC numbers work too</span></div>`;
    document.body.append(dlg);
    input = dlg.querySelector('input'); list = dlg.querySelector('ul');
    input.oninput = () => search(input.value);
    input.onkeydown = e => {
      if (e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); if(hits.length){active=(active+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length;draw()} }
      if (e.key==='Enter' && hits.length){ e.preventDefault(); go(INDEX[hits[active]][3]); }
    };
    list.onclick = e => { const a = e.target.closest('a'); if(a){ e.preventDefault(); go(a.getAttribute('href')); } };
    dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  }
  function open(q=''){
    if (!dlg) build();
    input.value = q; search(q);
    if (!dlg.open) dlg.showModal();
    input.focus();
  }
  window.lexSearch = open;
  document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if ((e.key==='k' && (e.ctrlKey||e.metaKey)) || (e.key==='/' && !typing && !document.querySelector('dialog[open]'))) { e.preventDefault(); open(); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-search]').forEach(b => b.addEventListener('click', () => open(b.dataset.search || '')));
    const mac = /Mac|iPhone|iPad/.test(navigator.platform);
    document.querySelectorAll('.searchBtn kbd').forEach(k => k.textContent = mac ? '⌘ K' : 'Ctrl K');
  });
})();
