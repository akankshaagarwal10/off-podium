(async () => {
  const $ = i => document.getElementById(i), base = (window.OFFPODIUM_COUNTER || '').replace(/\/+$/, ''), url = base + '/api/count';
  const add = (p, t, x, c) => { const e = document.createElement(t); if (x !== undefined) e.textContent = x; if (c) e.className = c; p.append(e); return e; };
  const sec = s => s >= 60 ? Math.round(s / 6) / 10 + ' min' : Math.round(s) + ' sec', people = n => n + (n === 1 ? ' child' : ' children');
  const pair = (box, name, a, b, f, max) => { const r = add(box, 'div', undefined, 'row'); add(r, 'b', name); [['First day', a], ['Now', b]].forEach(([l, v], i) => { const d = add(r, 'div', undefined, 'bar' + (i ? ' now' : '')); add(d, 'span', l); const w = add(d, 'span'); add(w, 'i').style.width = Math.min(100, v / max * 100) + '%'; add(d, 'span', f(v)); }); };
  let D; try { const r = await fetch(url); if (!r.ok) throw 0; D = await r.json(); } catch (e) { $('n').textContent = '–'; $('nl').textContent = 'The counter can’t be reached right now. Please try again later.'; return; }
  $('n').textContent = D.players.toLocaleString('en-IN'); $('nl').textContent = (D.players === 1 ? 'child has' : 'children have') + ' played OffPodium'; $('w').textContent = people(D.week) + ' played this week';
  let any = false;
  for (const m of [90, 30, 7]) { const x = D.before[m]; if (!x.talk) continue; any = true; const b = $('ba'); add(b, 'h3', `After ${m} days, ${people(x.n)}`);
    pair(b, 'How long a child talks, on average', x.talk[0], x.talk[1], sec, Math.max(...x.talk)); pair(b, 'Longest go without stopping, on average', x.run[0], x.run[1], sec, Math.max(...x.run, 1));
    add(b, 'p', `${x.longer} of ${x.n} talked for longer than on the first day.`);
    if (x.feel) pair(b, `Feel happy when they speak English, out of ${x.feel.n}`, x.feel.happy[0], x.feel.happy[1], v => String(v), x.feel.n); }
  if (!any) add($('ba'), 'p', `This appears when ${D.few} children have reached their first 7 days. So far: ${D.before[7].n}.`, 'wait');
  const F = Object.entries(D.files).sort((a, b) => b[1] - a[1]); if (F.length) { $('fs').hidden = false; F.forEach(([f, n]) => add($('files'), 'li', `${f}: ${n}`)); }
  $('up').textContent = 'Last counted: ' + new Date(D.updated).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + '.';
  $('f').addEventListener('submit', async e => { e.preventDefault(); const r = await fetch(url + '?study=1', { cache: 'no-store', headers: { 'x-key': $('k').value } }).catch(() => null), j = r && await r.json().catch(() => null);
    if (!r || !r.ok) { $('m').textContent = j && j.why === 'nokey' ? 'No key has been set in Netlify yet.' : 'That key is not right.'; return; }
    if (!j.rows.length) { $('m').textContent = 'There are no rows yet.'; return; }
    const head = ['month', 'after_days', 'age_group', 'talk_first_sec', 'talk_now_sec', 'longest_first_sec', 'longest_now_sec', 'feel_first', 'feel_now', 'minutes', 'days_played', 'words', 'books'];
    const csv = [head, ...j.rows.map(r => [r.month, r.m, r.age, ...r.talk, ...r.run, ...(r.feel || ['', '']), r.mins, r.days, r.words, r.books])].map(l => l.join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'offpodium-before-and-now.csv'; a.click(); $('m').textContent = `${j.rows.length} rows downloaded.`; });
})();
