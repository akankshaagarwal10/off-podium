/* Puts what is in my-content.js onto the page. You don't need to edit this file. */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

/* ---------- my story: the line fills with coral as you read ---------- */
const lists = document.querySelectorAll('.story ol');
let waiting = false;
function fill() {
  waiting = false;
  lists.forEach(l => { const r = l.getBoundingClientRect(); l.style.setProperty('--read', Math.min(1, Math.max(0, (innerHeight * .62 - r.top) / r.height)).toFixed(3)); });
}
const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(fill); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); fill();

/* ---------- stars beside the headings, and a character you can tap ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const STAR = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l4.900 10.300 11.100 1.500-8.100 7.900 2 11.200L20 29.500 10.100 34.900l2-11.200L4 15.800l11.100-1.500z"/></svg>';
const COLOURS = { story: ['#ffc93c', '#ff6b5b', '#38b6ee'], resources: ['#ffc93c', '#ff6b5b', '#38b6ee'], experiences: ['#ffffff', '#ff6b5b', '#38b6ee'], contact: ['#ffc93c', '#ffffff', '#ff6b5b'] };
function burst(x, y, colours, n) {           // little stars flying out from a point on the page
  if (calm.matches) return;
  for (let i = 0; i < n; i++) {
    const b = make('span', 'bit'), a = (i + Math.random() * .6) / n * 6.283, r = 55 + Math.random() * 60, size = 12 + Math.random() * 14;
    b.innerHTML = STAR; b.style.cssText = 'left:' + (x - size / 2) + 'px;top:' + (y - size / 2) + 'px;--s:' + size + 'px;--c:' + colours[i % colours.length]; document.body.append(b);
    b.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * r + 'px,' + (Math.sin(a) * r - 12) + 'px) rotate(200deg)', opacity: 1, offset: .6 }, { transform: 'translate(' + Math.cos(a) * r * 1.15 + 'px,' + (Math.sin(a) * r + 26) + 'px) rotate(300deg) scale(.3)', opacity: 0 }], { duration: 850, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = () => b.remove();
  }
}
const middle = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2 + scrollX, r.top + r.height / 2 + scrollY]; };
/* side, how far from the word, up or down, size */
const PLACES = [['left', -28, -14, 30], ['left', -58, 14, 19], ['right', -28, 10, 26], ['right', -60, -14, 21]];
document.querySelectorAll('main h2').forEach(h => {
  const colours = COLOURS[h.closest('section').id];
  const stars = PLACES.map(([side, off, y, size], i) => { const s = make('span', 'star'); s.innerHTML = STAR; s.style.cssText = side + ':' + off + 'px;--x:0px;--y:' + y + 'px;--s:' + size + 'px;--c:' + colours[i % 3] + ';--d:-' + i * .9 + 's'; h.append(s); return { s, y }; });
  h.addEventListener('click', e => { const t = e.target.closest('.star'); (t ? [t] : stars.map(o => o.s)).forEach(s => { burst(...middle(s), colours, t ? 9 : 5); if (!calm.matches) s.animate([{ transform: 'none' }, { transform: 'scale(1.7) rotate(180deg)' }, { transform: 'rotate(360deg)' }], { duration: 650, easing: 'ease-out' }); }); });
  /* with a mouse, the stars lean towards the pointer */
  h.closest('section').addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || calm.matches) return; stars.forEach(({ s, y }) => { const [cx, cy] = middle(s), dx = e.pageX - cx, dy = e.pageY - cy, d = Math.hypot(dx, dy) || 1, k = d < 260 ? 12 * (1 - d / 260) : 0; s.style.setProperty('--x', (dx / d * k).toFixed(1) + 'px'); s.style.setProperty('--y', (y + dy / d * k).toFixed(1) + 'px'); }); });
});
document.querySelectorAll('.story .pic img').forEach(m => { m.dataset.hop = ''; });
document.querySelector('main').addEventListener('click', e => { const m = e.target.closest('[data-hop]'); if (!m) return; const r = m.getBoundingClientRect(); burst(r.left + r.width / 2 + scrollX, r.top + r.height * .35 + scrollY, ['#ffc93c', '#ff6b5b', '#ffffff', '#38b6ee'], 10);
  if (!calm.matches) { const base = getComputedStyle(m).transform, b = base === 'none' ? '' : base; m.animate([{ transform: b + ' scale(1.06,.92)' }, { transform: b + ' translateY(-9%) scale(.96,1.05)', offset: .4 }, { transform: b + ' scale(1.04,.95)', offset: .75 }, { transform: b || 'none' }], { duration: 520, easing: 'ease-out' }); } });

if (typeof STORY_PICTURES === 'undefined') return;     // a typing slip in my-content.js: the page still shows "Coming soon"

/* ---------- links ---------- */
const web = u => { u = String(u || '').trim(); return !u ? '' : /^https?:\/\//i.test(u) ? u : 'https://' + u.replace(/^[a-z]+:\/*/i, ''); };
const local = (dir, f) => dir + '/' + String(f).trim().split('/').map(encodeURIComponent).join('/');
const newTab = a => { a.target = '_blank'; a.rel = 'noopener'; return a; };

/* OffPodium: "Coming soon" until the real link is in */
if (GAME_LINK.trim() && GAME_LINK.trim() !== 'GAME_LINK') document.querySelectorAll('[data-play]').forEach(s => { const a = newTab(make('a', 'get', 'Play OffPodium')); a.href = /^[\w-]+\/$/.test(GAME_LINK) ? GAME_LINK : web(GAME_LINK); s.replaceWith(a); });

/* story pictures */
document.querySelectorAll('.story .pic').forEach((box, i) => { const p = STORY_PICTURES[i]; if (!p || !p.picture) return; const m = make('img'); m.loading = 'lazy'; m.alt = p.about || ''; m.src = local('pictures', p.picture); box.replaceChildren(m); box.parentNode.classList.add('photo'); });

/* a list of documents and videos */
function links(items) {
  const ul = make('ul', 'links');
  items.forEach(x => { const pdf = !x.video && /\.pdf$/i.test(x.document || '') && window.offPodiumRead, a = pdf ? make('a') : newTab(make('a')), li = make('li'); a.href = x.video ? web(x.video) : pdf ? offPodiumRead.hashOf(x.document) : local('resources', x.document);   /* a PDF opens inside this website (reader.js) */
     a.append(make('span', '', x.title), make('small', '', x.video ? 'Video' : 'Document')); li.append(a); ul.append(li); });
  return ul;
}
if (RESOURCES.length) $('folders').replaceChildren(...RESOURCES.map(f => {
  const d = make('details', 'folder'), s = make('summary'); d.open = RESOURCES.length === 1;
  s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18.500v-12A1.500 1.500 0 0 1 4.500 5h5l2 2.500h8A1.500 1.500 0 0 1 21 9v9.500a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18.500z"/></svg>';
  s.append(make('span', '', f.folder)); d.append(s, f.files && f.files.length ? links(f.files) : make('p', 'soon', 'Coming soon')); return d;
}));
if (EXPERIENCES.length) $('videos').replaceChildren(links(EXPERIENCES));

/* counts which free resources are opened. It sends the title only, nothing about the person */
const counter = window.OFFPODIUM_COUNTER || (/\.netlify\.app$/.test(location.hostname) ? location.origin : '');
/* the live numbers in Experiences, the same ones as on the impact page */
if (counter) fetch(counter.replace(/\/+$/, '') + '/api/count', { credentials: 'omit' }).then(r => r.ok ? r.json() : null).then(d => {
  if (!d || !(d.players > 0)) return; const n = $('impact-n'); n.textContent = d.players.toLocaleString('en-IN'); n.hidden = false;
  $('impact-t').textContent = (d.players === 1 ? 'child has' : 'children have') + ' played OffPodium'; $('impact-w').textContent = d.week > 0 ? d.week.toLocaleString('en-IN') + ' played this week' : 'How many kids play, and what changes for them';
}).catch(() => {});
if (counter) $('folders').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; const f = a.querySelector('span').textContent.replace(/[^\w .()&,'’-]/g, ' ').slice(0, 80).trim(); if (f) fetch(counter.replace(/\/+$/, '') + '/api/count', { method: 'POST', body: JSON.stringify({ e: 'file', f }), headers: { 'Content-Type': 'text/plain' }, credentials: 'omit', keepalive: true }).catch(() => {}); });
})();
