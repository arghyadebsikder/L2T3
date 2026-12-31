/* Timing diagrams for latches, flip-flops, counters and shift registers. Outputs are computed, never typed. Node (build) + browser (step through). */
(function (G) {
'use strict';
const Logic = G.Logic || (typeof require !== 'undefined' ? require('./logic.js') : null); const f1 = n => (Math.round(n * 10) / 10).toString(), esc = Logic.esc, nice = s => /'$/.test(s) ? Logic.nice(s.slice(0, -1)) + '′' : Logic.nice(s);
/* a signal is { v0, ch: [[time, value]] } */
const at = (s, t) => { let v = s.v0; for (const [x, y] of s.ch) { if (x <= t + 1e-9) v = y; else break; } return v; };
const before = (s, t) => at(s, t - 1e-6);
const tidy = s => { const o = []; let v = s.v0; for (const [t, x] of s.ch) if (x !== v) { o.push([t, x]); v = x; } return { v0: s.v0, ch: o }; };
const WHY = { JK: ['no change', 'reset', 'set', 'toggle'], SR: ['no change', 'reset', 'set', 'not allowed'], D: ['Q follows D', 'Q follows D'], T: ['no change', 'toggle'] };
function build(body, a = {}) {
  const S = {}, rows = [], ffs = [], exp = []; let end = 0, cap = '', read = null, marks = null, alt = '', dec = false, blank = false; const hidden = [];
  const need = n => { if (!S[n]) throw new Error('clock: unknown signal ' + n); return S[n]; };
  for (let l of body.split('\n')) { l = l.trim(); if (!l || l.startsWith('//')) continue; let k;
    if ((k = l.match(/^cap\s+(.+)$/))) cap = k[1]; else if ((k = l.match(/^alt\s+(.+)$/))) alt = k[1]; else if (l === 'dec') dec = true; else if (l === 'blank') blank = true; else if ((k = l.match(/^hide\s+(.+)$/))) hidden.push(...k[1].split(/\s+/));
    else if ((k = l.match(/^end\s+([\d.]+)$/))) end = +k[1];
    else if ((k = l.match(/^read\s+(.+)$/))) read = k[1].split(/\s+/);
    else if ((k = l.match(/^marks\s+(.+)$/))) marks = k[1].split(/\s+/);
    else if ((k = l.match(/^expect\s+(\S+)\s+([01x ]+)$/))) exp.push([k[1], k[2].replace(/ /g, '')]);
    else if ((k = l.match(/^(\S+)\s+clock\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+(\d+)$/))) { const [t0, p, w, n] = k.slice(2).map(Number); const ch = []; for (let i = 0; i < n; i++) ch.push([t0 + i * p, 1], [t0 + i * p + w, 0]); S[k[1]] = { v0: 0, ch }; rows.push({ n: k[1], in: 1 }); end = Math.max(end, t0 + n * p); }
    else if ((k = l.match(/^(\S+)\s*=\s*(JK|SR|D|T)([+-]?)\s+(.+?)(?:\s*:\s*([01]))?$/))) { const [, nm, ty, e, ar, q0] = k; const A = ar.trim().split(/\s+/), dn = ty === 'D' || ty === 'T' ? 1 : 2; const f = { n: nm, ty, e, d: A.slice(0, dn), ck: A[dn] || null, q: +(q0 || 0) }; ffs.push(f); run(f); rows.push({ n: nm }); }
    else if ((k = l.match(/^seq\s+(.+?)\s+([+-])\s*(\S+)\s*:\s*([01 ]+)$/))) { const N = k[1].split(/\s+/), st = k[4].trim().split(/\s+/), T = need(k[3]).ch.filter(c => c[1] === (k[2] === '+' ? 1 : 0)).map(c => c[0]); N.forEach((n, i) => { S[n] = tidy({ v0: +st[0][i], ch: T.map((t, j) => [t, +st[(j + 1) % st.length][i]]) }); }); [...N].reverse().forEach(n => rows.push({ n })); ffs.push({ n: N[N.length - 1], ty: 'T', e: k[2], d: [], ck: k[3], ev: T.map(t => ({ t, d: [], p: 0, q: 0 })) }); if (!read) read = N; }
    else if ((k = l.match(/^(\S+)\s*=\s*not\s+(\S+)$/))) { const s = need(k[2]); S[k[1]] = { v0: s.v0 ^ 1, ch: s.ch.map(([t, v]) => [t, v ^ 1]) }; rows.push({ n: k[1] }); }
    else if ((k = l.match(/^(\S+)\s*:=\s*(.+)$/))) { const N = Object.keys(S).filter(n => /^[A-Za-z]\w*$/.test(n)), x = Logic.parse(k[2], N), ts = [...new Set(N.flatMap(n => S[n].ch.map(c => c[0])))].sort((p, q) => p - q); const val = t => Logic.ev(x, Object.fromEntries(N.map(n => [n, at(S[n], t)]))); S[k[1]] = tidy({ v0: val(-1), ch: ts.map(t => [t, val(t)]) }); rows.push({ n: k[1] }); }
    else if ((k = l.match(/^(\S+)\s+((?:[01]\s*)?(?:[\^v][\d.]+\s*)*)$/)) && k[2].trim()) { const w = k[2].trim().split(/\s+/); let v0 = null; if (/^[01]$/.test(w[0])) v0 = +w.shift(); const ch = w.map(x => [+x.slice(1), x[0] === '^' ? 1 : 0]); if (v0 === null) v0 = ch[0][1] ^ 1; let p = v0; ch.forEach(([t, v], i) => { if (v === p || (i && t <= ch[i - 1][0])) throw new Error('clock: bad change in ' + k[1] + ' at ' + t); p = v; }); S[k[1]] = { v0, ch }; rows.push({ n: k[1], in: 1 }); ch.forEach(c => end = Math.max(end, c[0] + .6)); }
    else throw new Error('clock: cannot read "' + l + '"'); }
  function val(n) { return n === '0' || n === '1' ? { v0: +n, ch: [] } : need(n); }
  function run(f) { const D = f.d.map(val), ck = f.ck && val(f.ck); let q = f.q; const ch = []; f.ev = []; if (f.e) { const T = ck.ch.filter(c => c[1] === (f.e === '+' ? 1 : 0)).map(c => c[0]); for (const t of T) { const d = D.map(s => before(s, t)); if (f.ty === 'SR' && d[0] && d[1]) throw new Error('clock: S = R = 1 at ' + t); const p = q; q = Logic.ffNext(f.ty, d[0], d[1], q); ch.push([t, q]); f.ev.push({ t, d, p, q }); } }
    else { const T = [...new Set([-1, ...D.flatMap(s => s.ch.map(c => c[0])), ...(ck ? ck.ch.map(c => c[0]) : [])])].sort((x, y) => x - y); for (const t of T) { const d = D.map(s => at(s, t)), en = ck ? at(ck, t) : 1; const p = q; if (en) { if (f.ty === 'SR' && d[0] && d[1]) throw new Error('clock: S = R = 1 at ' + t); q = Logic.ffNext(f.ty, d[0], d[1], q); } if (t >= 0) { ch.push([t, q]); if (en || (ck && before(ck, t))) f.ev.push({ t, d, p, q, en }); } else if (q !== f.q) throw new Error('clock: start value of ' + f.n + ' does not fit its inputs'); } }
    S[f.n] = tidy({ v0: f.q, ch }); }
  hidden.forEach(h => rows.splice(rows.findIndex(r => r.n === h), 1));
  /* active moments: the edges (or, for a latch, the input changes) of the first flip-flop */
  const E = ffs.length ? ffs[0].ev : []; exp.forEach(([n, b]) => { const got = E.map((e, i) => at(need(n), (E[i + 1] ? E[i + 1].t : end) - 1e-4)).join(''); if ([...b].some((c, i) => c !== 'x' && c !== got[i]) || b.length !== got.length) throw new Error(`clock: ${n} is ${got}, expected ${b}`); });
  const u = +(a.u || 46), X = 18 + Math.max(...rows.map(r => nice(r.n).length)) * 9.5 + 14, rh = +(a.rh || 44), top = E.length ? 30 : 10, xx = t => X + t * u, W = xx(end) + 10, H = top + rows.length * rh + 6; const id = 'sq' + (++G._sq || (G._sq = 1)); let g1 = '', g2 = '', gr = '';
  const lab = i => marks ? marks[i] || '' : String(i + 1); E.forEach((e, i) => { gr += `<path class="gr" d="M${f1(xx(e.t))} ${top - 10}V${H - 6}"/><text class="sm" x="${f1(xx(e.t))}" y="${top - 15}">${esc(lab(i))}</text>`; });
  const ckN = ffs[0] && ffs[0].e ? ffs[0].ck : null;
  rows.forEach((r, i) => { const s = S[r.n], y = top + i * rh + 8, hi = y, lo = y + 24, Y = v => v ? hi : lo; let d = `M${f1(X)} ${Y(s.v0)}`; s.ch.forEach(([t, v]) => { if (t < end) d += `H${f1(xx(t))}V${Y(v)}`; }); d += `H${f1(xx(end))}`; const o = `<path class="${r.in ? 'si' : 'sg'}" d="${d}"/>`; let ar = ''; if (r.n === ckN) E.forEach(e => { const x = xx(e.t), m = (hi + lo) / 2, q = ffs[0].e === '+' ? -1 : 1; ar += `<path class="ah" d="M${f1(x)} ${m + 5 * q}l-4.5 ${-9 * q}h9z"/>`; }); gr += `<text class="b" text-anchor="end" x="${f1(X - 12)}" y="${y + 17}">${esc(nice(r.n))}</text>`; if (r.in) g1 += o + ar; else g2 += o; });
  const notes = E.map((e, i) => { const f = ffs[0], b = read ? read.map(n => at(need(n), (E[i + 1] ? E[i + 1].t : end) - 1e-4)).join('') : ''; if (read) return `${lab(i)}: ${read.map(nice).join('')} = <b>${b}</b>${dec ? ' = ' + parseInt(b, 2) : ''}`; if (f.e === '' && f.ck && !e.en) return `${lab(i)}: ${nice(f.ck)} falls to 0. The latch closes and keeps ${nice(f.n)} = <b>${e.q}</b>`; const w = f.ty === 'D' ? 'Q copies D' : WHY[f.ty][f.d.length === 2 ? e.d[0] * 2 + e.d[1] : e.d[0]]; return `${lab(i)}: ${f.d.map((n, j) => `${nice(n)} = ${e.d[j]}`).join(', ')} → ${w} → ${nice(f.n)} = <b>${e.q}</b>`; });
  const svg = `<svg text-anchor="middle" class="d clk" viewBox="0 0 ${f1(W)} ${f1(H)}" style="--w:${Math.round(W)}px" role="img" aria-label="${esc(alt || 'Timing diagram of ' + rows.map(r => r.n).join(', ') + '. ' + notes.join('. ').replace(/<[^>]+>/g, ''))}"><defs><clipPath id="${id}"><rect x="0" y="0" width="${f1(W)}" height="${f1(H)}"/></clipPath></defs><rect class="cb" x="0" y="${top - 10}" width="0" height="${H - top + 4}"/>${gr}<g>${g1}</g><g class="ans" clip-path="url(#${id})">${blank ? '' : g2}</g></svg>`;
  return { W, H, svg, cap, steps: E.length && !blank ? { x: E.map(e => +f1(xx(e.t))), W: +f1(W), n: notes } : null, S, E };
}
G.Seq = { build, at }; if (typeof module !== 'undefined') module.exports = G.Seq;
if (typeof document === 'undefined') return;
function attach(fig) {
  if (fig._sq) return; fig._sq = 1; const D = JSON.parse(fig.dataset.clk), svg = fig.querySelector('svg'), clip = svg.querySelector('clipPath rect'), cb = svg.querySelector('.cb'), sc = fig.querySelector('.scroll'); let k = -1;
  const bar = document.createElement('div'); bar.className = 'step-bar'; const B = (t, f) => { const x = document.createElement('button'); x.className = 'chip sm'; x.textContent = t; x.onclick = f; bar.append(x); return x; }; const now = document.createElement('span'); now.className = 'now'; now.setAttribute('aria-live', 'polite');
  const go = B('Step through', () => { k = 0; draw(); }), bk = B('Back', () => { k--; draw(); }), nx = B('Next', () => { k++; draw(); }), all = B('Show all', () => { k = -1; draw(); }); bar.append(now); sc.after(bar);
  const draw = () => { const on = k >= 0; if (k >= D.x.length) { k = -1; return draw(); } go.hidden = on; bk.hidden = nx.hidden = all.hidden = now.hidden = !on; bk.disabled = k === 0; nx.textContent = k === D.x.length - 1 ? 'Finish' : 'Next'; const x1 = on ? (D.x[k + 1] || D.W) : D.W; clip.setAttribute('width', x1); cb.setAttribute('x', on ? D.x[k] : 0); cb.setAttribute('width', on ? x1 - D.x[k] : 0); now.innerHTML = on ? D.n[k] : ''; if (on && sc.scrollWidth > sc.clientWidth) { const r = svg.getBoundingClientRect().width / D.W; sc.scrollTo({ left: D.x[k] * r - sc.clientWidth * .55, behavior: 'smooth' }); } }; draw();
}
G.Seq.attach = attach; const init = r => r.querySelectorAll('[data-clk]').forEach(attach); G.Seq.init = init;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(document)); else init(document);
})(typeof window !== 'undefined' ? window : globalThis);
