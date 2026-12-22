// LexAnvaya · topic introductions. Every topic opens with the same swipeable set of cards:
// title with one accent phrase, line icon, three flagged points, a twist, a quote with its meaning, and a teaser for the next card.
// Each card: {title:[plain, accent], icon, points:[[heading, explanation] ×3], twist:[lead-in, text],
//   quote:{kind:'official'|'case', label, text, meaning, source, sourceLabel}, ask:{text, to}, next, to}
// `next` is the teaser at the bottom right. It opens the following card, or `to` on the last card.
(() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICONS = {
  handover: '<path d="M6 32h9l7 5h12c3 0 3-4 0-4h-8"/><path d="m34 33 8-5c3-1 4 2 2 4l-10 9H18l-4-3H6"/><circle cx="27" cy="14" r="8"/><path d="M27 10v8M24 14h6"/>',
  scales: '<path d="M24 6v36M15 42h18M8 13h32"/><path d="m11 13-6 15h12zM37 13l-6 15h12z"/><path d="M5 28a6 5 0 0 0 12 0M31 28a6 5 0 0 0 12 0"/>',
  signpost: '<path d="M24 5v38M17 43h14"/><path d="M24 9h14l5 5-5 5H24zM24 22H10l-5 5 5 5h14z"/>',
  book: '<path d="M24 13c-5-4-11-5-18-5v29c7 0 13 1 18 5 5-4 11-5 18-5V8c-7 0-13 1-18 5zM24 13v29"/><path d="M12 16l6 2M12 23l6 2M36 16l-6 2M36 23l-6 2"/>',
  pen: '<path d="M10 5h20l8 8v30H10z"/><path d="M30 5v8h8M16 20h16M16 27h9"/><path d="m24 37 2-6 13-13 4 4-13 13z"/>',
  pillars: '<path d="M5 18 24 6l19 12zM8 42h32M5 46h38"/><path d="M12 22v16M20 22v16M28 22v16M36 22v16"/>',
  door: '<path d="M10 43V6h22v37M5 43h38"/><path d="M32 11h7v32"/><circle cx="26" cy="25" r="1.6"/>',
  shield: '<path d="M24 5 9 11v12c0 10 6 16 15 20 9-4 15-10 15-20V11z"/><path d="M24 14v12M24 32v1"/>',
  people: '<circle cx="15" cy="14" r="6"/><circle cx="33" cy="14" r="6"/><path d="M5 40c0-10 4-15 10-15s10 5 10 15M23 40c0-10 4-15 10-15s10 5 10 15"/>'
};
const FLAG = '<svg class="flag" viewBox="0 0 24 28" aria-hidden="true"><path d="M3 2v25" fill="none" stroke="currentColor" stroke-width="2"/><path class="cloth" d="M4 3h18l-5 6 5 6H4z"/></svg>';

function card(s, i, n, label){
  const q = s.quote, quoted = q.kind==='case' ? 'Case law' : 'Official text';
  return `<section class="introCard" aria-label="${esc(label)}, card ${i+1} of ${n}">
    <p class="introTop"><span class="introBrand"><b aria-hidden="true">§</b>LexAnvaya</span><span class="introCount">${esc(label)} ·&nbsp;${i+1}/${n}</span></p>
    <h2>${esc(s.title[0])} <em>${esc(s.title[1])}</em></h2>
    <svg class="introIcon" viewBox="0 0 48 48" aria-hidden="true">${ICONS[s.icon]||ICONS.book}</svg>
    <ol>${s.points.map(([h,p],k)=>`<li>${FLAG}<div><h3>${k+1}. ${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
    <p class="introTwist"><strong>${esc(s.twist[0])}:</strong> ${esc(s.twist[1])}</p>
    <div class="introQuote ${q.kind}"><small>${quoted} · ${esc(q.label)}</small><blockquote>“${esc(q.text)}”</blockquote>
      <p>${esc(q.meaning)} <a href="${esc(q.source)}" target="_blank" rel="noopener">${esc(q.sourceLabel||'Read the source')} ↗</a></p></div>
    <p class="introFoot"><button type="button" class="introAsk" data-go="${esc(s.ask.to)}">${esc(s.ask.text)}</button>
      <button type="button" class="introNext" ${i<n-1?`data-card="${i+1}"`:`data-go="${esc(s.to)}"`}>${esc(s.next)}&nbsp;→</button></p>
  </section>`;
}

// onGo receives the `to` value of a pressed prompt, for example 'practice' or 'reader:308-1'.
function mount(el, {label, slides, onGo}){
  const n = slides.length;
  el.innerHTML = `<div class="intro3"><div class="introTrack" tabindex="0" role="group" aria-label="Introduction to ${esc(label)}">${slides.map((s,i)=>card(s,i,n,label)).join('')}</div>
    <div class="introDots">${slides.map((s,i)=>`<button type="button" data-card="${i}" aria-label="Card ${i+1}: ${esc(s.title.join(' '))}"></button>`).join('')}</div>
    <p class="introNote">Numbered points are an editorial summary. Only the quote is source text.</p></div>`;
  const track = el.querySelector('.introTrack'), dots = [...el.querySelectorAll('.introDots button')];
  const mark = () => { const at = Math.round(track.scrollLeft/(track.clientWidth||1)); dots.forEach((d,i)=>d.setAttribute('aria-current', String(i===at))); };
  track.addEventListener('scroll', mark, {passive:true});
  el.querySelectorAll('[data-card]').forEach(b => b.onclick = () => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({left: Number(b.dataset.card)*track.clientWidth, behavior: smooth?'smooth':'auto'});
    if (el.getBoundingClientRect().top < document.querySelector('header.site').offsetHeight) el.scrollIntoView({block:'start', behavior: smooth?'smooth':'auto'});
  });
  el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => onGo(b.dataset.go));
  mark();
}
window.LexIntro = {mount};
})();
