/* Line coding: turns bits into signal levels and draws them. Conventions follow the course slides. Node + browser. */
(function (G) {
'use strict';
const f1 = n => (Math.round(n * 10) / 10).toString();
const NAMES = { unipolar: 'Unipolar NRZ', nrzl: 'NRZ-L', nrzi: 'NRZ-I', rz: 'Polar RZ', man: 'Manchester', dman: 'Differential Manchester', ami: 'Bipolar AMI', pseudo: 'Pseudoternary', mlt3: 'MLT-3', q2b1q: '2B1Q', b8zs: 'B8ZS', hdb3: 'HDB3' };
/* returns {seg:[[t0,t1,level]], note:[text per bit], lv:[levels used]} ; init = level before the first bit */
function encode(s, bits, init) {
  const b = [...bits].map(Number), n = b.length, seg = [], note = []; const add = (i, a, z) => { if (z === undefined) seg.push([i, i + 1, a]); else seg.push([i, i + .5, a], [i + .5, i + 1, z]); }; const S = v => v > 0 ? '+V' : v < 0 ? '−V' : '0 V';
  let L, last, lv = [1, -1];
  switch (s) {
    case 'unipolar': lv = [1, 0]; b.forEach((x, i) => { add(i, x); note.push(x ? '1 → positive voltage' : '0 → zero voltage'); }); break;
    case 'nrzl': b.forEach((x, i) => { add(i, x ? -1 : 1); note.push(x ? '1 → −V (level gives the bit)' : '0 → +V (level gives the bit)'); }); break;
    case 'nrzi': L = init === undefined ? 1 : init; b.forEach((x, i) => { if (x) L = -L; add(i, L); note.push(x ? `1 → invert at the start, now ${S(L)}` : `0 → no change, stay at ${S(L)}`); }); break;
    case 'rz': lv = [1, 0, -1]; b.forEach((x, i) => { add(i, x ? 1 : -1, 0); note.push(x ? '1 → +V, then return to 0' : '0 → −V, then return to 0'); }); break;
    case 'man': b.forEach((x, i) => { add(i, x ? -1 : 1, x ? 1 : -1); note.push(x ? '1 → low to high at mid-bit' : '0 → high to low at mid-bit'); }); break;
    case 'dman': L = init === undefined ? 1 : init; b.forEach((x, i) => { if (!x) L = -L; const a = L; L = -L; add(i, a, L); note.push(x ? '1 → no transition at the start, only the mid-bit one' : '0 → transition at the start, then the mid-bit one'); }); break;
    case 'ami': lv = [1, 0, -1]; last = init === undefined ? -1 : init; b.forEach((x, i) => { if (x) { last = -last; add(i, last); note.push(`1 → opposite of the last pulse: ${S(last)}`); } else { add(i, 0); note.push('0 → zero voltage'); } }); break;
    case 'pseudo': lv = [1, 0, -1]; last = init === undefined ? -1 : init; b.forEach((x, i) => { if (!x) { last = -last; add(i, last); note.push(`0 → opposite of the last pulse: ${S(last)}`); } else { add(i, 0); note.push('1 → zero voltage'); } }); break;
    case 'mlt3': lv = [1, 0, -1]; L = 0; last = init === undefined ? -1 : init; b.forEach((x, i) => { if (!x) { add(i, L); note.push(`0 → no transition, stay at ${S(L)}`); } else if (L !== 0) { last = L; L = 0; add(i, 0); note.push('1 and level is non-zero → go to 0 V'); } else { L = -last; add(i, L); note.push(`1 and level is 0 → opposite of the last non-zero level: ${S(L)}`); last = L; } }); break;
    case 'q2b1q': { lv = [3, 1, -1, -3]; let pos = init === undefined ? true : init > 0; const T = { '00': 1, '01': 3, '10': -1, '11': -3 }; for (let i = 0; i + 1 < n; i += 2) { const k = '' + b[i] + b[i + 1]; const v = T[k] * (pos ? 1 : -1); seg.push([i, i + 2, v]); const t = `${k}, previous level ${pos ? 'positive' : 'negative'} → ${v > 0 ? '+' : '−'}${Math.abs(v)}`; note.push(t, t); pos = v > 0; } break; }
    case 'b8zs': case 'hdb3': { lv = [1, 0, -1]; last = init === undefined ? -1 : init; let i = 0, cnt = 0; const mark = []; while (i < n) { const w = s === 'b8zs' ? 8 : 4; if (b.slice(i, i + w).length === w && b.slice(i, i + w).every(x => !x)) { const pat = s === 'b8zs' ? '000VB0VB' : (cnt % 2 ? '000V' : 'B00V'); [...pat].forEach((c, k) => { let v = 0; if (c === 'V') v = last; if (c === 'B') { v = -last; last = v; } add(i + k, v); note.push(c === '0' ? 'part of the substitution: 0' : c === 'V' ? `V (violation) → same polarity as the last pulse: ${S(v)}` : `B (bipolar) → follows AMI: ${S(v)}`); mark[i + k] = c; }); i += w; cnt = 0; } else { if (b[i]) { last = -last; add(i, last); note.push(`1 → ${S(last)}`); cnt++; } else { add(i, 0); note.push('0 → 0 V'); } i++; } } return { seg, note, lv, mark }; }
    default: throw new Error('wave: scheme ' + s);
  }
  return { seg, note, lv };
}
function svg(bits, list, o) {
  o = o || {}; const n = bits.length, bw = o.bw || Math.max(30, Math.min(46, Math.floor(620 / n))), X0 = o.x0 || 128, top = 30, rh = o.rh || 78, amp = 21; let s = '', y = top;
  const W = X0 + n * bw + 14, H = top + list.length * rh + 4;
  [...bits].forEach((b, i) => s += `<rect class="wb" data-b="${i}" x="${X0 + i * bw}" y="4" width="${bw}" height="${H - 8}"/><text class="b bt" x="${X0 + (i + .5) * bw}" y="21">${b}</text>`);
  for (let i = 0; i <= n; i++) s += `<path class="gr" d="M${X0 + i * bw} 28V${H - 4}"/>`;
  list.forEach((k, r) => { const e = encode(k, bits, o.init && o.init[k]); const cy = y + rh / 2 + 2, mx = Math.max(...e.lv.map(Math.abs)), Y = v => cy - v / mx * amp; const uni = k === 'unipolar'; const YY = uni ? v => cy + amp - v * 2 * amp : Y; s += `<path class="ax" d="M${X0} ${f1(uni ? YY(0) : cy)}H${W - 4}"/><text class="b" text-anchor="start" x="2" y="${cy + 5}">${NAMES[k].replace('Differential ', 'Diff. ')}</text>`; e.lv.forEach(v => s += `<text class="lv" text-anchor="end" x="${X0 - 5}" y="${f1(YY(v) + 4)}">${mx === 3 ? (v > 0 ? '+' : '−') + Math.abs(v) : v > 0 ? '+V' : v < 0 ? '−V' : '0'}</text>`); let d = '', p = null; e.seg.forEach(([a, z, v]) => { const x1 = X0 + a * bw, x2 = X0 + z * bw, yy = f1(YY(v)); d += p === null ? `M${f1(x1)} ${yy}` : `V${yy}`; d += `H${f1(x2)}`; p = v; }); s += `<path class="sg" d="${d}"/>`; if (e.mark) e.mark.forEach((c, i) => { if (c && c !== '0') { const g = e.seg.find(q => q[0] === i); s += `<text class="b vb" x="${X0 + (i + .5) * bw}" y="${f1(YY(g[2]) + (g[2] > 0 ? -5 : 14))}">${c}</text>`; } }); y += rh; });
  return { W, H, svg: `<svg text-anchor="middle" class="d wave" viewBox="0 0 ${W} ${H}" style="--w:${W}px" role="img" aria-label="Line coding of ${bits}">${s}</svg>` };
}
/* spectrum / simple plots */
function spectrum(p) {
  const W = p.w || 460, H = p.h || 210, L = 52, R = 20, T = 22, B = p.band ? 62 : 42, x0 = p.x0, x1 = p.x1, X = v => L + (v - x0) / (x1 - x0) * (W - L - R), Y = v => H - B - v / p.ymax * (H - T - B); let s = `<path class="ln" d="M${L} ${T - 12}V${H - B}H${W - 6}"/><path class="ah" d="M${W - 2} ${H - B}l-9 -4v8Z"/><path class="ah" d="M${L} ${T - 18}l-4 9h8Z"/>`;
  s += `<text class="sm" text-anchor="start" x="${L + 8}" y="${T - 8}">${p.yl}</text><text class="sm" text-anchor="end" x="${W - 4}" y="${H - B + 34}">${p.xl}</text>`;
  (p.yt || []).forEach(v => s += `<path class="gr" d="M${L} ${f1(Y(v))}H${p.ytx ? f1(X(p.ytx)) : W - R}"/><text class="sm" text-anchor="end" x="${L - 6}" y="${f1(Y(v) + 4)}">${v}${p.yu || ''}</text>`);
  if (p.area) { const pt = p.area.map(([a, b]) => `${f1(X(a))} ${f1(Y(b))}`); s += `<path class="fl" d="M${f1(X(p.area[0][0]))} ${H - B}L${pt.join('L')}L${f1(X(p.area[p.area.length - 1][0]))} ${H - B}Z"/><path class="sg" fill="none" d="M${f1(X(p.area[0][0]))} ${H - B}L${pt.join('L')}L${f1(X(p.area[p.area.length - 1][0]))} ${H - B}"/>`; }
  (p.spikes || []).forEach(([a, b]) => s += `<path class="sp" d="M${f1(X(a))} ${H - B}V${f1(Y(b))}"/>`);
  (p.xt || []).forEach(t => { const [v, l] = Array.isArray(t) ? t : [t, t]; s += `<text class="sm" x="${f1(X(v))}" y="${H - B + 16}">${l}</text>`; });
  if (p.band) { const [a, b, l] = p.band, y = H - 20; s += `<path class="ax" d="M${f1(X(a))} ${H - B + 22}V${y + 6}M${f1(X(b))} ${H - B + 22}V${y + 6}M${f1(X(a))} ${y}H${f1(X(b))}"/><path class="ah" d="M${f1(X(a))} ${y}l8 -3.5v7Z"/><path class="ah" d="M${f1(X(b))} ${y}l-8 -3.5v7Z"/><text class="sm hb" x="${f1((X(a) + X(b)) / 2)}" y="${y + 4}">${l}</text>`; }
  return { W, H, svg: `<svg text-anchor="middle" class="d plot" viewBox="0 0 ${W} ${H}" style="--w:${W}px" role="img" aria-label="${p.alt || 'Frequency spectrum'}">${s}</svg>` };
}
G.Wave = { encode, svg, NAMES, spectrum };
if (typeof module !== 'undefined') module.exports = G.Wave;
})(typeof window !== 'undefined' ? window : globalThis);
