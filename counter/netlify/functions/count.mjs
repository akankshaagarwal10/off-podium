/* Counts OffPodium players. It keeps no names, no addresses and no code for a child.
   POST  one small message from the game or the site
   GET   the totals for the impact page. With ?study and the right x-key it also gives every before-and-after row.

   Each message is saved as its own file, never added to a shared number, so two phones at the same moment can't lose a count.
   The phone gives each MESSAGE a random id (not the child). If the internet drops and the phone sends it again, it lands on
   the same file, so it is still counted once. */
import { getStore } from '@netlify/blobs';
import { createHash, timingSafeEqual } from 'node:crypto';

const SITES = ['https://akankshaagarwal10.github.io', 'https://appassets.androidplatform.net'];
const AGES = ['', '4 to 6', '7 to 9', '10 to 12'];
const FEW = 5;                                   // an average is shown only when at least this many children are in it
const num = (v, max) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= max ? Math.round(v * 10) / 10 : null;
const two = (v, max) => Array.isArray(v) && v.length === 2 && v.every(x => num(x, max) !== null) ? v.map(x => num(x, max)) : null;

/* only messages of exactly the right shape are kept, and only these fields */
export function tidy(m) {
  if (!m || typeof m !== 'object') return null;
  if (m.e === 'new' || m.e === 'week') return { e: m.e };
  if (m.e === 'file' && typeof m.f === 'string' && /^[\w .()&,'’-]{1,80}$/.test(m.f)) return { e: 'file', f: m.f };
  if (m.e === 'ba') {
    const o = { e: 'ba', m: m.m, age: m.age, talk: two(m.talk, 600), run: two(m.run, 600), feel: two(m.feel, 2), mins: num(m.mins, 6000), days: num(m.days, 400), words: num(m.words, 5000), books: num(m.books, 200) };
    if (![7, 30, 90].includes(o.m) || !AGES.includes(o.age) || !o.talk || !o.run || o.mins === null || o.days === null || o.words === null || o.books === null) return null;
    return o;
  }
  return null;
}
const day = () => new Date().toISOString().slice(0, 10);
/* the day it happened on the phone, if that is believable: up to half a year ago, because some phones are rarely online */
export const dayOf = d => { if (typeof d !== 'string' || !/^20\d\d-\d\d-\d\d$/.test(d)) return day(); const t = Date.parse(d), now = Date.now(); return t === t && t <= now + 864e5 && t > now - 184 * 864e5 ? new Date(t).toISOString().slice(0, 10) : day(); };
const idOf = i => typeof i === 'string' && /^[a-z0-9-]{16,40}$/.test(i) ? i : crypto.randomUUID();
const same = (a, b) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
const weekOf = d => Math.floor((Date.parse(d) / 864e5 + 3) / 7);
const mean = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10;

export function totals(keys, rows) {
  const at = p => keys.filter(k => k.startsWith(p)), now = weekOf(day()), wk = {}, mo = {}, files = {};
  at('week/').forEach(k => { const w = weekOf(k.split('/')[1]); wk[w] = (wk[w] || 0) + 1; });
  at('new/').forEach(k => { const m = k.split('/')[1].slice(0, 7); mo[m] = (mo[m] || 0) + 1; });
  at('file/').forEach(k => { const f = decodeURIComponent(k.split('/')[2]); files[f] = (files[f] || 0) + 1; });
  const ba = {};
  for (const m of [7, 30, 90]) {
    const R = rows.filter(r => r.m === m), F = R.filter(r => r.feel);
    ba[m] = R.length < FEW ? { n: R.length } : {
      n: R.length, talk: [mean(R.map(r => r.talk[0])), mean(R.map(r => r.talk[1]))], longer: R.filter(r => r.talk[1] > r.talk[0]).length,
      run: [mean(R.map(r => r.run[0])), mean(R.map(r => r.run[1]))], mins: mean(R.map(r => r.mins)), words: mean(R.map(r => r.words)),
      feel: F.length < FEW ? null : { n: F.length, happy: [F.filter(r => r.feel[0] === 2).length, F.filter(r => r.feel[1] === 2).length], shy: [F.filter(r => r.feel[0] === 0).length, F.filter(r => r.feel[1] === 0).length] }
    };
  }
  return { players: at('new/').length, week: wk[now] || 0, lastWeek: wk[now - 1] || 0, months: mo, files, before: ba, few: FEW, updated: new Date().toISOString() };
}
async function all(store) { const o = []; for await (const p of store.list({ paginate: true })) p.blobs.forEach(b => o.push(b.key)); return o; }

const LIMIT = 600;                               // the longest message, in letters
export default async req => {
  const url = new URL(req.url), from = req.headers.get('origin') || '', ok = from === url.origin || SITES.includes(from), study = url.searchParams.has('study');
  /* the totals are public, so any page may read them. Sending and the study rows are only for our own pages */
  const allow = req.method === 'GET' && !study ? { 'Access-Control-Allow-Origin': '*' } : ok && from ? { 'Access-Control-Allow-Origin': from, 'Access-Control-Allow-Headers': 'content-type, x-key' } : {};
  const send = (o, s = 200, x = {}) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Netlify-Vary': 'query=study', ...allow, ...x } });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: allow });
  try {
    const store = getStore({ name: 'offpodium', consistency: 'strong' });
    if (req.method === 'POST') {
      if (!ok) return send({ ok: 0 }, 403);
      if (Number(req.headers.get('content-length') || 0) > LIMIT) return send({ ok: 0 }, 400);
      const t = await req.text(); let raw = null; if (t.length <= LIMIT) try { raw = JSON.parse(t); } catch (e) {}
      const m = tidy(raw); if (!m) return send({ ok: 0 }, 400);
      const end = `${dayOf(raw.d)}/${idOf(raw.i)}`;
      if (m.e === 'ba') await store.setJSON(`ba/${m.m}/${end}`, m);
      else if (m.e === 'file') { const [d, i] = end.split('/'); await store.set(`file/${d}/${encodeURIComponent(m.f)}/${i}`, '1'); }
      else await store.set(`${m.e}/${end}`, '1');
      return send({ ok: 1 });
    }
    if (req.method !== 'GET') return send({ ok: 0 }, 405);
    if (study) { const real = Netlify.env.get('IMPACT_KEY') || '', key = req.headers.get('x-key') || ''; if (real.length < 16 || !same(key, real)) return send({ ok: 0, why: real.length < 16 ? 'nokey' : 'wrong' }, 401); }
    const keys = await all(store), bk = keys.filter(k => k.startsWith('ba/')), rows = [];
    for (let i = 0; i < bk.length; i += 40) rows.push(...(await Promise.all(bk.slice(i, i + 40).map(async k => { const r = await store.get(k, { type: 'json' }); return r && { ...r, month: k.split('/')[2].slice(0, 7) }; }))).filter(Boolean));
    const T = totals(keys, rows);
    /* new players day by day: a sudden, strange jump means that somebody is playing tricks with the counter */
    if (study) { const daily = {}; keys.filter(k => k.startsWith('new/')).forEach(k => { const d = k.split('/')[1]; daily[d] = (daily[d] || 0) + 1; }); return send({ ...T, rows, daily }); }
    return send(T, 200, { 'Cache-Control': 'public, max-age=120', 'Netlify-CDN-Cache-Control': 'public, durable, max-age=600, stale-while-revalidate=3600' });
  } catch (e) { console.error('counter failed', e); return send({ ok: 0 }, 500); }        // the phone keeps the message and tries again
};
export const config = { path: '/api/count', rateLimit: { action: 'rate_limit', windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
