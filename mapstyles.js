// LexAnvaya · map styles. One map, four ways to draw it:
//   atlas  the hand-placed SVG map (default, drawn by each collection's own script)
//   orbit  a 3D orbit in SVG, no library (~3 KB)
//   globe  a WebGL 3D world (3d-force-graph, ~400 KB gzipped, loaded on first use)
//   force  a 2D physics graph on canvas (force-graph, ~75 KB gzipped, loaded on first use)
// Each collection calls LexMap.mount(el, {nodes, links, selected, onPick}) when a non-atlas style is active.
// The chosen style is remembered. Library styles keep one instance alive between renders.
(() => {
  const STYLES = [['atlas','Atlas'],['orbit','Orbit 3D'],['globe','3D world'],['force','Force']];
  const LIBS = {globe:'vendor/3d-force-graph.min.js?v=1.81.0', force:'vendor/force-graph.min.js?v=1.52.1'};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let style = 'atlas';
  try { const s = localStorage.getItem('lexanvaya.mapStyle'); if (STYLES.some(([k]) => k === s)) style = s; } catch {}
  const hosts = {}, engines = {}, loading = {};

  function load(src){
    return loading[src] ||= new Promise((ok, fail) => {
      const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.append(s);
    });
  }
  function hasWebGL(){ try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }

  /* ---------- Orbit: a tiny perspective projection drawn in SVG ---------- */
  function Orbit(host){
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg'); svg.classList.add('orb'); svg.setAttribute('role', 'group');
    const hint = document.createElement('div'); hint.className = 'mapHint'; hint.textContent = 'Drag or use ← → to turn · Enter selects';
    host.append(svg, hint);
    let d = null, R = 150, yaw = .55, pitch = -.38, spin = reduce ? 0 : .0022, drag = null, moved = false, paused = false, goal = [], pts = [], raf = 0;
    function layout(){
      const c = d.selected, nb = new Set();
      d.links.forEach(([a,b]) => { if (a === c) nb.add(b); if (b === c) nb.add(a); });
      const inner = [...nb], outer = d.nodes.map((n,i) => i).filter(i => i !== c && !nb.has(i));
      return d.nodes.map((n,i) => {
        if (i === c) return {x:0, y:0, z:0};
        const inn = nb.has(i), ring = inn ? inner : outer, k = ring.indexOf(i);
        // Two tilted rings, leaning opposite ways, so records spread up and down as well as around.
        const a = 2*Math.PI*k/ring.length + (inn ? 0 : Math.PI/ring.length), r = inn ? R*(ring.length > 6 ? 1 : .8) : R*1.18;
        const tilt = (inn ? .42 : -.5) * (ring.length > 6 ? 1.25 : 1);
        return {x:r*Math.cos(a), y:tilt*r*Math.sin(a), z:r*Math.sin(a)};
      });
    }
    function rot(p){
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x = p.x*cy - p.z*sy, z1 = p.x*sy + p.z*cy;
      return {x, y:p.y*cp - z1*sp, z:p.y*sp + z1*cp};
    }
    function draw(){
      const W = host.clientWidth || 600, H = host.clientHeight || 420;
      const nR = Math.min(W*.36, H*.36); if (Math.abs(nR - R) > 1) { R = nR; goal = layout(); }
      const f = R*6; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const P = pts.map(p => { const r = rot(p), s = f/(f + r.z); return {x:W/2 + r.x*s, y:H/2 + r.y*s, s, z:r.z}; });
      const ring = `<ellipse class="ring" cx="${W/2}" cy="${H/2}" rx="${R}" ry="${R*Math.abs(Math.sin(pitch)) + R*.06}"/>`;
      const hotCount = d.links.filter(([a,b]) => a === d.selected || b === d.selected).length;
      const L = d.links.map(([a,b,t]) => {
        const hot = a === d.selected || b === d.selected, o = Math.max(.18, Math.min(1, (P[a].s + P[b].s)/2 - .4));
        return `<line x1="${P[a].x}" y1="${P[a].y}" x2="${P[b].x}" y2="${P[b].y}" class="${hot ? 'hot' : ''}" opacity="${o}"/>`
          + (hot && hotCount <= 5 ? `<text class="elab" x="${(P[a].x + P[b].x)/2}" y="${(P[a].y + P[b].y)/2 - 5}">${esc(t)}</text>` : '');
      }).join('');
      const order = P.map((p,i) => i).sort((i,j) => P[j].z - P[i].z);
      const N = order.map(i => { const p = P[i], n = d.nodes[i];
        return `<g class="n ${i === d.selected ? 'sel' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(n.name)}" transform="translate(${p.x} ${p.y}) scale(${p.s})" opacity="${Math.min(1, .3 + p.s*.7)}"><circle r="26"/><text class="g" y="8">${n.glyph}</text><text class="l" y="47">${esc(n.name)}</text></g>`;
      }).join('');
      const focused = document.activeElement?.closest?.('.orb .n')?.dataset.i;
      svg.innerHTML = ring + L + N;
      if (focused != null) svg.querySelector(`[data-i="${focused}"]`)?.focus({preventScroll:true});
    }
    function tick(){
      if (!host.isConnected) { raf = 0; return; }
      let moving = 0;
      pts.forEach((p,k) => { for (const a of 'xyz') { const v = (goal[k][a] - p[a]) * (reduce ? 1 : .14); p[a] += v; moving += Math.abs(v); } });
      const turn = !paused && !drag && spin;
      if (turn) yaw += spin;
      if (moving > .05 || turn) draw();
      raf = requestAnimationFrame(tick);
    }
    svg.addEventListener('pointerdown', e => { drag = {x:e.clientX, y:e.clientY, id:e.pointerId, t:e.target}; moved = false; });
    svg.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved && Math.abs(dx) + Math.abs(dy) > 4) { moved = true; svg.setPointerCapture(drag.id); }
      if (!moved) return;
      yaw += dx*.008; pitch = Math.max(-1.2, Math.min(1.2, pitch + dy*.006)); drag.x = e.clientX; drag.y = e.clientY; draw();
    });
    svg.addEventListener('pointerup', () => { const g = !moved && drag?.t?.closest?.('.n'); drag = null; if (g) d.onPick(+g.dataset.i); });
    svg.addEventListener('pointercancel', () => drag = null);
    svg.addEventListener('keydown', e => {
      const g = e.target.closest('.n');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); d.onPick(+g.dataset.i); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); yaw += e.key === 'ArrowLeft' ? -.25 : .25; draw(); }
    });
    host.addEventListener('pointerenter', () => paused = true); host.addEventListener('pointerleave', () => paused = false);
    host.addEventListener('focusin', () => paused = true); host.addEventListener('focusout', () => paused = false);
    return {
      update(data){
        const fresh = !d || d.nodes !== data.nodes; d = data;
        svg.setAttribute('aria-label', `3D orbit map of ${d.nodes.length} records`);
        goal = layout();
        if (fresh || pts.length !== goal.length) pts = goal.map(p => ({...p}));
        draw(); if (!raf) raf = requestAnimationFrame(tick);
      },
      resize(){ draw(); }
    };
  }

  /* ---------- 3D world: 3d-force-graph with HTML labels laid over the canvas ---------- */
  function Globe(host){
    const stage = document.createElement('div'); stage.className = 'glStage';
    const labels = document.createElement('div'); labels.className = 'glLabels'; labels.setAttribute('aria-hidden', 'true');
    const hint = document.createElement('div'); hint.className = 'mapHint'; hint.textContent = 'Drag to turn · scroll to zoom · click a record to fly to it';
    host.append(stage, labels, hint);
    let d, g, tags = [], raf = 0;
    function colors(){
      g.nodeColor(n => n.i === d.selected ? css('--gold') : css('--rim'))
       .linkColor(l => (l.source.i ?? l.source) === d.selected || (l.target.i ?? l.target) === d.selected ? css('--gold') : css('--rim'));
    }
    function place(){
      if (!host.isConnected) { raf = 0; return; }
      const data = g.graphData();
      data.nodes.forEach((n,k) => {
        const p = g.graph2ScreenCoords(n.x || 0, n.y || 0, n.z || 0), t = tags[k];
        if (t) { t.style.transform = `translate(${p.x}px,${p.y + 12}px) translate(-50%,0)`; t.classList.toggle('sel', n.i === d.selected); }
      });
      raf = requestAnimationFrame(place);
    }
    return {
      update(data){
        const fresh = !d || d.nodes !== data.nodes; d = data;
        if (!g) {
          g = new ForceGraph3D(stage, {controlType:'orbit'}).nodeId('i').backgroundColor('rgba(0,0,0,0)').showNavInfo(false)
            .nodeLabel(() => '').nodeVal(n => n.i === d.selected ? 10 : 5).nodeOpacity(.95).nodeResolution(16)
            .linkOpacity(.55).linkWidth(l => (l.source.i ?? l.source) === d.selected || (l.target.i ?? l.target) === d.selected ? 1.4 : .5)
            .linkDirectionalParticles(l => (l.source.i ?? l.source) === d.selected || (l.target.i ?? l.target) === d.selected ? 2 : 0)
            .linkDirectionalParticleWidth(1.8).linkDirectionalParticleColor(() => css('--gold'))
            .onNodeClick(n => d.onPick(n.i));
          g.d3Force('link').distance(55); g.d3Force('charge').strength(-140);
          g.controls().autoRotate = !reduce; g.controls().autoRotateSpeed = .6;
          stage.addEventListener('pointerdown', () => g.controls().autoRotate = false, {once:true});
        }
        if (fresh) {
          g.graphData({nodes:d.nodes.map((n,i) => ({i, name:n.name})), links:d.links.map(([s,t]) => ({source:s, target:t}))});
          labels.innerHTML = d.nodes.map(n => `<span>${esc(n.name)}</span>`).join('');
          tags = [...labels.children];
          g.cameraPosition({z:Math.max(160, d.nodes.length*16)});
        }
        colors(); g.nodeVal(g.nodeVal()); g.linkWidth(g.linkWidth()); g.linkDirectionalParticles(g.linkDirectionalParticles());
        const n = g.graphData().nodes[d.selected];
        if (!fresh && n && n.x != null) { const k = 1 + 230/Math.hypot(n.x, n.y, n.z || 1); g.cameraPosition({x:n.x*k, y:n.y*k, z:n.z*k}, n, reduce ? 0 : 900); }
        this.resize(); if (!raf) raf = requestAnimationFrame(place);
      },
      resize(){ if (g) g.width(host.clientWidth).height(host.clientHeight); },
      theme(){ if (g) colors(); }
    };
  }

  /* ---------- Force: 2D canvas physics ---------- */
  function Force(host){
    const stage = document.createElement('div'); stage.className = 'glStage';
    const hint = document.createElement('div'); hint.className = 'mapHint'; hint.textContent = 'Drag records · scroll to zoom · click to select';
    host.append(stage, hint);
    let d, g;
    const hot = l => (l.source.i ?? l.source) === d.selected || (l.target.i ?? l.target) === d.selected;
    return {
      update(data){
        const fresh = !d || d.nodes !== data.nodes; d = data;
        if (!g) {
          g = new ForceGraph(stage).nodeId('i').backgroundColor('rgba(0,0,0,0)').nodeRelSize(9)
            .linkColor(l => hot(l) ? css('--gold') : css('--rim')).linkWidth(l => hot(l) ? 2 : 1)
            .linkDirectionalParticles(l => hot(l) && !reduce ? 2 : 0).linkDirectionalParticleSpeed(.006).linkDirectionalParticleColor(() => css('--gold'))
            .nodeLabel(() => '').onNodeClick(n => d.onPick(n.i))
            .nodeCanvasObject((n, ctx, k) => {
              const sel = n.i === d.selected, r = sel ? 11 : 9;
              ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 2*Math.PI); ctx.fillStyle = sel ? css('--active') : css('--node'); ctx.fill();
              ctx.lineWidth = (sel ? 2.5 : 1.2)/Math.min(k, 2); ctx.strokeStyle = sel ? css('--gold') : css('--rim'); ctx.stroke();
              ctx.textAlign = 'center'; ctx.fillStyle = css('--gold'); ctx.font = `${r}px Georgia,serif`; ctx.fillText(n.glyph, n.x, n.y + r*.35);
              const fs = Math.max(11/k, 4); ctx.font = `${fs}px Georgia,serif`; ctx.lineWidth = 3/k; ctx.strokeStyle = css('--surface');
              ctx.strokeText(n.name, n.x, n.y + r + fs + 1); ctx.fillStyle = css('--ink'); ctx.fillText(n.name, n.x, n.y + r + fs + 1);
            })
            .nodePointerAreaPaint((n, color, ctx) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(n.x, n.y, 12, 0, 2*Math.PI); ctx.fill(); })
            .cooldownTicks(150).onEngineStop(() => { if (!g._fit) { g._fit = 1; g.zoomToFit(400, 50); } });
        }
        if (fresh) { g._fit = 0; g.graphData({nodes:d.nodes.map((n,i) => ({i, name:n.name, glyph:n.glyph})), links:d.links.map(([s,t]) => ({source:s, target:t}))}); }
        g.linkColor(g.linkColor()); g.linkDirectionalParticles(g.linkDirectionalParticles());
        this.resize();
      },
      resize(){ if (g) g.width(host.clientWidth).height(host.clientHeight); }
    };
  }

  const MAKERS = {orbit:Orbit, globe:Globe, force:Force};
  const ro = 'ResizeObserver' in window ? new ResizeObserver(es => es.forEach(e => engines[e.target.dataset.style]?.resize())) : null;

  function mount(slot, data){
    const s = style;
    if (!hosts[s]) { hosts[s] = document.createElement('div'); hosts[s].className = 'mapHost'; hosts[s].dataset.style = s; ro?.observe(hosts[s]); }
    slot.replaceChildren(hosts[s]);
    if (engines[s]) { engines[s].update(data); return; }
    if (s === 'globe' && !hasWebGL()) { hosts[s].innerHTML = '<p class="mapNote">This browser has WebGL turned off, so the 3D world can\'t be drawn. Try Orbit 3D instead.</p>'; return; }
    if (LIBS[s]) {
      hosts[s].innerHTML = '<p class="mapNote">Loading the 3D map…</p>';
      load(LIBS[s]).then(() => { if (style !== s) return; hosts[s].innerHTML = ''; engines[s] = MAKERS[s](hosts[s]); engines[s].update(data); })
        .catch(() => { hosts[s].innerHTML = '<p class="mapNote">The map library didn\'t load. Check your connection or choose Atlas.</p>'; delete loading[LIBS[s]]; });
      return;
    }
    engines[s] = MAKERS[s](hosts[s]); engines[s].update(data);
  }
  function bar(){
    return `<div class="styleSwitch" role="group" aria-label="Map style">${STYLES.map(([k,l]) => `<button type="button" data-style="${k}" aria-pressed="${k === style}">${l}</button>`).join('')}</div>`;
  }
  function bind(onChange){
    document.querySelectorAll('[data-style]').forEach(b => b.onclick = () => {
      style = b.dataset.style; try { localStorage.setItem('lexanvaya.mapStyle', style); } catch {}
      onChange(); document.querySelector(`[data-style="${style}"]`)?.focus();
    });
  }
  new MutationObserver(() => Object.values(engines).forEach(e => e.theme?.())).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
  window.LexMap = { get style(){ return style; }, mount, bar, bind,
    hint: () => style === 'atlas' ? '' : 'Select a record to see its links. Switch to Atlas for the guided modes.' };
})();
