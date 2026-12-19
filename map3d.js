// LexAnvaya · the 3D map. One renderer for every collection:
//  - a real 3D layout (a small force simulation in three dimensions), drawn with perspective and depth shading
//  - drag to turn, scroll or pinch to zoom, double-click to reset; arrow keys and +/- do the same from the keyboard
//  - "data flow": particles travel along the links of the selected record, and along the traced route in Path mode
//  - World, Focus and Path modes, driven by each collection's own script
// Plain SVG and no library, so it adds about 6 KB and keeps text crisp and every record focusable.
// Usage: LexMap3D.mount(slot, {nodes:[{name,glyph}], links:[[a,b,label]], selected, mode, traced:[[from,to]], cls:i=>'', onPick:i=>{}})
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const store = new WeakMap();   // one engine per node list, kept between renders

  // A seeded 3D force layout: links pull, every pair pushes apart, everything drifts to the centre.
  function forceLayout(n, links){
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - .5;
    const p = Array.from({length:n}, () => ({x:rnd()*100, y:rnd()*100, z:rnd()*100}));
    for (let it = 0; it < 320; it++) {
      const f = p.map(() => ({x:0, y:0, z:0})), cool = 1 - it/340;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const dx = p[i].x - p[j].x, dy = p[i].y - p[j].y, dz = p[i].z - p[j].z, d2 = dx*dx + dy*dy + dz*dz + .01, k = 2600/d2;
        f[i].x += dx*k; f[i].y += dy*k; f[i].z += dz*k; f[j].x -= dx*k; f[j].y -= dy*k; f[j].z -= dz*k;
      }
      links.forEach(([a,b]) => {
        const dx = p[b].x - p[a].x, dy = p[b].y - p[a].y, dz = p[b].z - p[a].z, d = Math.hypot(dx, dy, dz) || 1, k = (d - 60)*.06/d;
        f[a].x += dx*k; f[a].y += dy*k; f[a].z += dz*k; f[b].x -= dx*k; f[b].y -= dy*k; f[b].z -= dz*k;
      });
      p.forEach((q,i) => { q.x += (f[i].x - q.x*.02)*cool; q.y += (f[i].y - q.y*.02)*cool; q.z += (f[i].z - q.z*.02)*cool; });
    }
    const cx = p.reduce((s,q) => s + q.x, 0)/n, cy = p.reduce((s,q) => s + q.y, 0)/n, cz = p.reduce((s,q) => s + q.z, 0)/n;
    // Scale by the typical distance, not the farthest record, so one outlier can't squeeze the rest together.
    const r = Math.sqrt(p.reduce((s,q) => s + (q.x - cx)**2 + (q.y - cy)**2 + (q.z - cz)**2, 0)/n)*1.35 || 1;
    return p.map(q => ({x:(q.x - cx)/r, y:(q.y - cy)/r*.75, z:(q.z - cz)/r}));   // unit sphere, a little flattened
  }

  function Engine(data){
    const host = document.createElement('div'); host.className = 'm3d';
    const svg = el('svg', {role:'group'}); svg.classList.add('m3dSvg');
    const defs = el('defs');
    defs.innerHTML = `<radialGradient id="m3dBall" cx="35%" cy="30%" r="75%"><stop offset="0" style="stop-color:var(--surface)"/><stop offset=".55" style="stop-color:var(--node)"/><stop offset="1" style="stop-color:var(--rim);stop-opacity:.55"/></radialGradient>
      <radialGradient id="m3dBallSel" cx="35%" cy="30%" r="75%"><stop offset="0" style="stop-color:var(--surface)"/><stop offset=".5" style="stop-color:var(--active)"/><stop offset="1" style="stop-color:var(--gold);stop-opacity:.7"/></radialGradient>`;
    const gGround = el('g'), gLinks = el('g'), gFlow = el('g'), gLabels = el('g'), gNodes = el('g');
    svg.append(defs, gGround, gLinks, gFlow, gNodes, gLabels);   // labels on top so names stay readable
    const ground = el('ellipse', {class:'m3dGround'}); gGround.append(ground);
    const tools = document.createElement('div'); tools.className = 'm3dTools';
    tools.innerHTML = '<button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="reset" aria-label="Reset view">⟲</button>';
    const hint = document.createElement('div'); hint.className = 'mapHint';
    hint.textContent = 'Drag to turn · scroll or pinch to zoom · double-click to reset';
    host.append(svg, tools, hint);

    let d = data, world = forceLayout(d.nodes.length, d.links);
    const n = d.nodes.length;
    const pos = world.map(p => ({...p, o:1})), goal = world.map(p => ({...p, o:1}));
    let yaw = .6, pitch = -.42, zoom = 1, spin = reduce ? 0 : .0016, idle = true, raf = 0, t0 = performance.now();
    const ptrs = new Map(); let drag = null, moved = false, pinch = 0, lastOrder = '', refocus = false;

    const nodeEls = d.nodes.map((nd, i) => {
      const g = el('g', {class:'n3', tabindex:'0', role:'button', 'data-i':i, 'aria-label':nd.name});
      g.innerHTML = `<circle class="shadow" r="27" cy="4"/><circle class="ball" r="26"/><text class="g" y="8">${nd.glyph}</text>`;
      gNodes.append(g); return g;
    });
    const labelEls = d.nodes.map(nd => { const t = el('text', {class:'l3'}); t.textContent = nd.name; gLabels.append(t); return t; });
    const linkEls = d.links.map(() => { const l = el('line', {class:'e3'}); gLinks.append(l); return l; });
    const tagEls = d.links.map(([,,label]) => { const t = el('text', {class:'t3'}); t.textContent = label || ''; gLinks.append(t); return t; });
    const flows = [];   // [{link, dir, el, phase}]

    function layout(){
      const s = d.selected, nb = new Set([s]);
      d.links.forEach(([a,b]) => { if (a === s) nb.add(b); if (b === s) nb.add(a); });
      if (d.mode === 'focus') {
        const ring = [...nb].filter(i => i !== s);
        return d.nodes.map((_,i) => {
          if (i === s) return {x:0, y:0, z:0, o:1};
          const k = ring.indexOf(i);
          if (k < 0) return {...world[i], x:world[i].x*1.6, y:world[i].y*1.6, z:world[i].z*1.6, o:0};
          const a = 2*Math.PI*k/ring.length;
          return {x:.85*Math.cos(a), y:.38*Math.sin(a), z:.85*Math.sin(a), o:1};
        });
      }
      // World and Path keep the force layout, centred on the selected record so it sits in the middle.
      const c = world[s] || {x:0, y:0, z:0};
      const onRoute = new Set(d.traced.flat());
      return world.map((p,i) => ({x:p.x - c.x*.6, y:p.y - c.y*.6, z:p.z - c.z*.6,
        o: d.mode === 'path' && onRoute.size && !onRoute.has(i) ? .28 : 1}));
    }
    function setFlows(){
      gFlow.replaceChildren(); flows.length = 0;
      const pairs = d.mode === 'path' && d.traced.length ? d.traced.map(([a,b]) => ({a, b}))
        : d.links.filter(([a,b]) => a === d.selected || b === d.selected).map(([a,b]) => ({a, b}));
      pairs.forEach(({a,b}) => { for (let k = 0; k < 3; k++) { const c = el('circle', {class:'f3', r:'3'}); gFlow.append(c); flows.push({a, b, el:c, phase:k/3}); } });
    }
    function update(next){
      d = next;
      layout().forEach((p,i) => Object.assign(goal[i], p));
      if (reduce) pos.forEach((p,i) => Object.assign(p, goal[i]));
      const hot = new Set();
      d.links.forEach(([a,b],k) => { if (a === d.selected || b === d.selected) hot.add(k); });
      const traced = new Set(d.traced.map(([a,b]) => a + '-' + b).concat(d.traced.map(([a,b]) => b + '-' + a)));
      d.links.forEach(([a,b],k) => {
        linkEls[k].setAttribute('class', 'e3' + (traced.has(a + '-' + b) ? ' traced' : hot.has(k) ? ' hot' : '') + (d.cls?.(a).includes('case') || d.cls?.(b).includes('case') ? ' caseLine' : ''));
        tagEls[k].dataset.show = hot.has(k) && hot.size <= 6 && d.mode !== 'path' ? '1' : '';
      });
      nodeEls.forEach((g,i) => g.setAttribute('class', 'n3 ' + (i === d.selected ? 'sel ' : '') + (d.cls ? d.cls(i) : '')));
      nodeEls.forEach((g,i) => g.querySelector('.ball').setAttribute('fill', i === d.selected ? 'url(#m3dBallSel)' : 'url(#m3dBall)'));
      svg.setAttribute('aria-label', `3D map of ${n} records. ${d.nodes[d.selected].name} is selected.`);
      setFlows(); wake();
    }
    function rot(p){
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x = p.x*cy - p.z*sy, z1 = p.x*sy + p.z*cy;
      return {x, y:p.y*cp - z1*sp, z:p.y*sp + z1*cp};
    }
    function draw(now){
      const W = host.clientWidth || 640, H = host.clientHeight || 440;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const R = Math.min(W*.44, H*.5)*zoom, f = 3.4, phone = W < 480, crowd = n > 8 ? .82 : 1;
      const P = pos.map(p => { const r = rot(p), s = f/(f + r.z); return {x:W/2 + r.x*R*s, y:H/2 + r.y*R*s, s, z:r.z, o:p.o}; });
      ground.setAttribute('cx', W/2); ground.setAttribute('cy', H/2 + R*.78);
      ground.setAttribute('rx', R*1.1); ground.setAttribute('ry', R*.12 + R*.14*Math.abs(Math.sin(pitch)));
      d.links.forEach(([a,b],k) => {
        const A = P[a], B = P[b], o = Math.min(A.o, B.o);
        const l = linkEls[k]; l.setAttribute('x1', A.x); l.setAttribute('y1', A.y); l.setAttribute('x2', B.x); l.setAttribute('y2', B.y);
        l.style.opacity = o * Math.max(.25, Math.min(1, (A.s + B.s)/2 - .35));
        const t = tagEls[k]; t.setAttribute('x', (A.x + B.x)/2); t.setAttribute('y', (A.y + B.y)/2 - 5); t.style.opacity = t.dataset.show ? o : 0;
      });
      const order = P.map((p,i) => i).sort((i,j) => P[j].z - P[i].z), key = order.join();
      if (key !== lastOrder) {   // re-stack for depth only when it changes, and keep keyboard focus
        lastOrder = key; const act = document.activeElement;
        order.forEach(i => gNodes.append(nodeEls[i]));
        if (act && gNodes.contains(act)) act.focus({preventScroll:true});
      }
      order.forEach(i => {
        const p = P[i], g = nodeEls[i], sc = Math.max(.55, Math.min(1.5, p.s))*(phone ? .7 : 1)*crowd*Math.min(1.25, Math.max(.7, zoom));
        g.setAttribute('transform', `translate(${p.x} ${p.y}) scale(${sc})`);
        g.style.opacity = p.o * Math.min(1, .35 + p.s*.65);
        g.style.pointerEvents = p.o < .1 ? 'none' : ''; g.setAttribute('tabindex', p.o < .1 ? '-1' : '0');
        const lab = labelEls[i]; lab.setAttribute('x', p.x); lab.setAttribute('y', p.y + 44*sc);
        lab.style.fontSize = (phone ? 12.5 : 15)*Math.max(.8, Math.min(1.2, p.s)) + 'px';
        lab.style.opacity = g.style.opacity; lab.classList.toggle('sel', i === d.selected);
      });
      const tt = (now - t0)/1000;
      flows.forEach(fl => {
        const A = P[fl.a], B = P[fl.b], u = reduce ? fl.phase + .17 : (tt*.45 + fl.phase) % 1;
        fl.el.setAttribute('cx', A.x + (B.x - A.x)*u); fl.el.setAttribute('cy', A.y + (B.y - A.y)*u);
        fl.el.style.opacity = Math.min(A.o, B.o) * Math.sin(Math.PI*u);
      });
    }
    function frame(now){
      if (!host.isConnected) { raf = 0; return; }
      let moving = 0;
      pos.forEach((p,i) => { for (const a of ['x','y','z','o']) { const v = (goal[i][a] - p[a])*.12; p[a] += v; moving += Math.abs(v); } });
      if (idle && !drag && spin) yaw += spin;
      draw(now);
      raf = (moving > .001 || (idle && spin) || drag || (flows.length && !reduce)) ? requestAnimationFrame(frame) : 0;
    }
    function wake(){ if (!raf && host.isConnected) raf = requestAnimationFrame(frame); }
    function setZoom(z){ zoom = Math.max(.55, Math.min(2.6, z)); wake(); }
    function reset(){ yaw = .6; pitch = -.42; zoom = 1; wake(); }

    svg.addEventListener('pointerdown', e => {
      ptrs.set(e.pointerId, {x:e.clientX, y:e.clientY});
      if (ptrs.size === 2) { const [p1,p2] = [...ptrs.values()]; pinch = Math.hypot(p1.x - p2.x, p1.y - p2.y); moved = true; return; }
      drag = {x:e.clientX, y:e.clientY, id:e.pointerId, t:e.target}; moved = false; idle = false;
    });
    svg.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, {x:e.clientX, y:e.clientY});
      if (ptrs.size === 2) { const [p1,p2] = [...ptrs.values()], dd = Math.hypot(p1.x - p2.x, p1.y - p2.y); if (pinch) setZoom(zoom*dd/pinch); pinch = dd; return; }
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved && Math.abs(dx) + Math.abs(dy) > 4) { moved = true; svg.setPointerCapture(drag.id); }
      if (!moved) return;
      yaw += dx*.008; pitch = Math.max(-1.35, Math.min(1.35, pitch + dy*.006)); drag.x = e.clientX; drag.y = e.clientY; wake();
    });
    const end = e => {
      ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = 0;
      const g = drag && !moved && drag.t?.closest?.('.n3'); drag = null;
      if (g) d.onPick(+g.dataset.i);
    };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', e => { ptrs.delete(e.pointerId); drag = null; });
    svg.addEventListener('wheel', e => { e.preventDefault(); idle = false; setZoom(zoom*Math.exp(-e.deltaY*.0015)); }, {passive:false});
    svg.addEventListener('dblclick', e => { if (!e.target.closest('.n3')) reset(); });
    svg.addEventListener('keydown', e => {
      const g = e.target.closest('.n3');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); refocus = true; d.onPick(+g.dataset.i); return; }
      const turn = {ArrowLeft:[-.2,0], ArrowRight:[.2,0], ArrowUp:[0,-.15], ArrowDown:[0,.15]}[e.key];
      if (turn) { e.preventDefault(); idle = false; yaw += turn[0]; pitch = Math.max(-1.35, Math.min(1.35, pitch + turn[1])); wake(); }
      if (e.key === '+' || e.key === '=') setZoom(zoom*1.2);
      if (e.key === '-') setZoom(zoom/1.2);
    });
    tools.addEventListener('click', e => { const z = e.target.closest('[data-z]')?.dataset.z; if (!z) return; idle = false;
      if (z === 'in') setZoom(zoom*1.25); else if (z === 'out') setZoom(zoom/1.25); else reset(); });
    host.addEventListener('pointerenter', () => idle = false);
    host.addEventListener('pointerleave', () => { if (!drag) { idle = true; wake(); } });
    host.addEventListener('focusin', () => idle = false);
    if ('ResizeObserver' in window) new ResizeObserver(wake).observe(host);

    update(data);
    // The collection re-renders its panel on every pick; put keyboard focus back on the chosen record.
    const restoreFocus = () => { if (!refocus) return; refocus = false; nodeEls[d.selected]?.focus({preventScroll:true}); };
    return {host, update, wake, restoreFocus};
  }

  window.LexMap3D = {
    mount(slot, data){
      let eng = store.get(data.nodes);
      if (!eng) { eng = Engine(data); store.set(data.nodes, eng); }
      slot.replaceChildren(eng.host);
      if (eng.host.dataset.mounted) eng.update(data); else eng.host.dataset.mounted = '1';
      eng.wake(); eng.restoreFocus();
    }
  };
})();
