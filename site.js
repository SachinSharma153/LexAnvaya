// LexAnvaya · shared site shell: the search palette (Ctrl K, / or the header button).
// The index is small and built in the browser from the collection data files, so search needs no server.
(() => {
  // Links resolve from this script's folder, so search also works on the 404 page at any depth.
  const ROOT = (document.currentScript?.src || location.href).replace(/[^/]*$/, '');
  const C = ROOT+'constitution.html';
  // Statute collections: search entries come from each data file, loaded the first time search opens.
  const COLLECTIONS = ['bns-308'];
  // [glyph, title, where, href, extra search words]
  // Hand-written entries for pages that have no collection data file yet.
  const INDEX = [
    ['§','Article 21A · Right to education','Constitution',C+'#reader:0','21a education six fourteen children free compulsory'],
    ['✦','86th Amendment, 2002','Constitution',C+'#reader:1','eighty sixth amendment inserted 21a replaced 45'],
    ['§','Article 45 · Early childhood care','Constitution',C+'#reader:2','45 directive early childhood six years'],
    ['§','Article 21 · Life and personal liberty','Constitution',C+'#reader:3','21 life liberty procedure established by law'],
    ['⚖','Instructor Welfare Assn. v. State of U.P. (2026)','Constitution · judgment',C+'#reader:5','case supreme court commencement 2010'],
    ['↔','Murder exceptions · IPC 300 ↔ BNS 101','IPC ↔ BNS finder',C+'#compare','ipc 300 bns 101 murder culpable homicide exceptions provocation sudden fight private defence consent premchand'],
  ];
  const norm = s => s.toLowerCase().replace(/[§().,·↔]/g,' ').replace(/\s+/g,' ').trim();
  let hay = INDEX.map(e => norm(e[1]+' '+e[2]+' '+e[4]));
  function addCollection(c){
    const page = ROOT+c.page;
    for (const r of c.records) {
      const where = r.where || (r.kind==='case' ? c.short+' · case' : c.short+(r.ipc ? ' · IPC '+r.ipc : ''));
      INDEX.push([r.icon, r.title, where, page+'#reader:'+r.id, [r.id.replace(/-/g,' '), r.ipc?'ipc '+r.ipc:'', r.keywords||''].join(' ')]);
    }
    if (c.concordance?.search) { const [g,t,w] = c.concordance.search; INDEX.push([g,t,c.short+' · tool',page+'#concordance',w]); }
    if (c.practice?.search) { const [g,t,w] = c.practice.search; INDEX.push([g,t,c.short+' · tool',page+'#practice',w]); }
  }
  let loading;
  function loadCollections(){
    return loading ||= Promise.all(COLLECTIONS.map(id => window.LexCollections?.[id] ? null : new Promise(ok => {
      const s = document.createElement('script'); s.src = ROOT+'collections/'+id+'.js'; s.onload = s.onerror = ok; document.head.append(s);
    }))).then(() => {
      COLLECTIONS.forEach(id => window.LexCollections?.[id] && addCollection(window.LexCollections[id]));
      hay = INDEX.map(e => norm(e[1]+' '+e[2]+' '+e[4]));
      if (input) search(input.value);
    });
  }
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
    input.value = q; search(q); loadCollections();
    if (!dlg.open) dlg.showModal();
    input.focus();
  }
  window.lexSearch = open;
  document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if ((e.key==='k' && (e.ctrlKey||e.metaKey)) || (e.key==='/' && !typing && !document.querySelector('dialog[open]'))) { e.preventDefault(); open(); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    const head = document.querySelector('header.site');
    if (head) { const mark = () => head.classList.toggle('scrolled', scrollY > 4); addEventListener('scroll', mark, {passive:true}); mark(); }
    document.querySelectorAll('[data-search]').forEach(b => b.addEventListener('click', () => open(b.dataset.search || '')));
    const mac = /Mac|iPhone|iPad/.test(navigator.platform);
    // Home cards show how many records the reader has ticked in each collection.
    document.querySelectorAll('[data-progress]').forEach(el => { try { const n = JSON.parse(localStorage.getItem('lexanvaya.known.'+el.dataset.progress) || (el.dataset.progress==='bns-308' && localStorage.getItem('lexanvaya.308.known')) || '[]').length; if (n) { el.textContent = n+' ticked'; el.hidden = false; } } catch {} });
    document.querySelectorAll('.searchBtn kbd').forEach(k => k.textContent = mac ? '⌘ K' : 'Ctrl K');
  });
})();
