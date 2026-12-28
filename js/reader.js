/* OffPodium: opens documents (PDF) inside the website, one page under the other. Nothing leaves the site.
   A document has its own link too, like  #read/effective-communication  so it can be shared. */
(() => {
const make = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const nameOf = f => String(f).trim().replace(/\.pdf$/i, ''), hashOf = f => '#read/' + encodeURIComponent(nameOf(f));
const all = () => typeof RESOURCES === 'undefined' ? [] : RESOURCES.flatMap(f => f.files || []).filter(x => /\.pdf$/i.test(x.document || ''));
let box, body, title, save, job = 0, back = null, lib = null, doc = null;

function build() {
  box = make('dialog', 'reader'); box.setAttribute('aria-labelledby', 'reader-title');
  const top = make('div', 'rtop'), shut = make('button', 'rshut', 'Close'); title = make('h2', 'rname'); title.id = 'reader-title'; save = make('a', 'rsave', 'Save'); shut.type = 'button';
  body = make('div', 'rbody'); body.tabIndex = 0; top.append(title, save, shut); box.append(top, body); document.body.append(box);
  shut.addEventListener('click', close); box.addEventListener('cancel', e => { e.preventDefault(); close(); });
}
function close() { job++; if (doc) { doc.destroy(); doc = null; } if (box && box.open) { box.close ? box.close() : box.removeAttribute('open'); } document.documentElement.classList.remove('reading');
  if (/^#read\//.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#resources'); if (back) { back.focus({ preventScroll: true }); back = null; } }

async function open(x) {
  if (!box) build(); const me = ++job, file = 'resources/' + x.document.trim().split('/').map(encodeURIComponent).join('/');
  title.textContent = x.title; save.href = file; save.setAttribute('download', x.document.trim().split('/').pop()); body.replaceChildren(make('p', 'rwait', 'Opening…')); body.scrollTop = 0;
  if (!box.open) { document.documentElement.classList.add('reading'); box.showModal ? box.showModal() : box.setAttribute('open', ''); }
  try {
    if (!lib) { lib = await import(new URL('js/pdf/pdf.min.mjs', document.baseURI)); lib.GlobalWorkerOptions.workerSrc = new URL('js/pdf/pdf.worker.min.mjs', document.baseURI).href; }
    const d = await lib.getDocument({ url: file, isEvalSupported: false }).promise; if (me !== job) return d.destroy(); doc = d;
    const first = (await d.getPage(1)).getViewport({ scale: 1 }), list = [];
    for (let i = 1; i <= d.numPages; i++) { const p = make('div', 'rpage'); p.style.aspectRatio = first.width + '/' + first.height; p.style.setProperty('--r', first.width / first.height); p.dataset.n = i; p.setAttribute('role', 'img'); p.setAttribute('aria-label', 'Page ' + i + ' of ' + d.numPages); list.push(p); }
    if (me !== job) return; body.replaceChildren(...list);
    /* a page is drawn when it comes near the screen, and cleared when it is far away, so small phones cope */
    const see = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? draw(d, e.target, me) : clear(e.target)), { root: body, rootMargin: '120% 0px' }); list.forEach(p => see.observe(p));
  } catch (e) { if (me !== job) return; const p = make('p', 'rwait', 'This document can’t open here. '), a = make('a', '', 'Save it instead'); a.href = file; a.setAttribute('download', ''); p.append(a); body.replaceChildren(p); }
}
function clear(p) { p.dataset.on = ''; p.replaceChildren(); }
async function draw(d, p, me) {
  if (p.dataset.on) return; p.dataset.on = '1'; try {
    const g = await d.getPage(+p.dataset.n), v = g.getViewport({ scale: 1 }); if (me !== job || !p.dataset.on) return; p.style.aspectRatio = v.width + '/' + v.height; p.style.setProperty('--r', v.width / v.height);
    const w = p.clientWidth * Math.min(2, devicePixelRatio || 1), z = g.getViewport({ scale: w / v.width }), c = make('canvas'); c.width = Math.round(z.width); c.height = Math.round(z.height);
    await g.render({ canvasContext: c.getContext('2d'), viewport: z }).promise; if (me !== job || !p.dataset.on) return; p.replaceChildren(c);
    const t = (await g.getTextContent()).items.map(i => i.str).join(' ').replace(/\s+/g, ' ').trim(); if (t) p.setAttribute('aria-label', 'Page ' + p.dataset.n + '. ' + t);
  } catch (e) { p.dataset.on = ''; }
}
function look() { const m = /^#read\/(.+)$/.exec(location.hash); if (!m) { if (box && box.open) close(); return; } let n = ''; try { n = decodeURIComponent(m[1]); } catch (e) {} const x = all().find(y => nameOf(y.document) === n); if (x) open(x); }
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#read/"]'); if (a) back = a; });
addEventListener('hashchange', look);
window.offPodiumRead = { hashOf }; look();
})();
