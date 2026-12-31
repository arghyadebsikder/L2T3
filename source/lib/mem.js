/* SRAM cell and ROM array drawings. Node (build) + browser (live). */
(function (G) {
'use strict';
const T = (x, y, t, c = '', a = '') => `<text x="${x}" y="${y}"${c ? ` class="${c}"` : ''}${a ? ` text-anchor="${a}"` : ''}>${t}</text>`;
const W = (d, on) => `<g class="w${on ? ' on' : ''}"><path d="${d}"/></g>`;
/* s: { q, wl, bl, blb, a, b, sense } ; a, b are the voltage labels of the bit lines */
function cell(s) {
  const q = s.q, n = q ^ 1; let o = ''; const hi = v => v === 1; o += W('M42 34H438', s.wl) + W('M118 34V116', s.wl) + W('M362 34V116', s.wl) + T(34, 39, 'WL', 'b', 'end');
  o += W('M60 58V252M60 132H104V124', hi(s.bl)) + W('M420 58V252M420 132H376V124', hi(s.blb)) + T(60, 50, 'BL', 'b') + T(420, 50, 'BL′', 'b');
  [118, 362].forEach(x => o += `<path class="ln" style="stroke-width:2.2" d="M${x - 15} 117H${x + 15}"/><path class="ln" style="stroke-width:2.2" d="M${x - 15} 124H${x + 15}"/>`); o += T(118, 152, 'M5', 'sm') + T(362, 152, 'M6', 'sm');
  o += W('M132 124V132H178M178 92V172M178 92H214M264 172H178', q) + W('M348 124V132H302M302 92V172M302 172H266M252 92H302', n);
  o += '<path class="gb" d="M214 76V108L242 92Z"/><circle class="gb" cx="247" cy="92" r="5"/><path class="gb" d="M266 156V188L238 172Z"/><circle class="gb" cx="233" cy="172" r="5"/>' + T(240, 66, 'inverter (M1, M2)', 'sm') + T(240, 208, 'inverter (M3, M4)', 'sm');
  o += `<circle class="jt" cx="178" cy="132" r="3.5"/><circle class="jt" cx="302" cy="132" r="3.5"/>` + T(190, 137, 'Q = ' + q, 'b', 'start') + T(290, 137, 'Q′ = ' + n, 'b', 'end');
  if (s.a) o += T(54, 232, s.a, 'b', 'end').replace('54', '50') + T(430, 232, s.b, 'b', 'start');
  o += `<g${s.sense ? '' : ' style="opacity:.35"'}>${W('M60 252H226V262', s.sense && hi(s.bl))}${W('M420 252H254V262', s.sense && hi(s.blb))}<path class="gb" d="M216 262H264L240 290Z"/>${T(272, 282, 'sense amplifier' + (s.sense ? ': reads ' + q : ''), s.sense ? 'b' : 'sm', 'start')}</g>`;
  return { W: 480, H: 298, svg: `<svg text-anchor="middle" class="d ckt sram" viewBox="0 0 480 298" style="--w:480px" role="img" aria-label="Six transistor SRAM cell: two inverters in a loop and two pass transistors M5 and M6 controlled by the word line">${o}</svg>` };
}
const ROM = { 0: '10110010', 1: '01000100', 2: '01001001', 3: '10000100', 4: '00100011', 28: '01000100', 29: '10100001', 30: '01001000', 31: '00010011' }, ROWS = [0, 1, 2, 3, 4, 28, 29, 30, 31];
function rom(sel = 4) {
  const X = i => 252 + i * 36, Y = i => 34 + i * 26 + (i > 4 ? 26 : 0); let o = '', w = ROM[sel]; const yb = Y(8) + 22, dec = '<rect class="gb" x="96" y="14" width="106" height="' + (Y(8) + 4) + '" rx="4" style="fill:var(--soft)"/>'; o += dec + T(149, 142, '5 to 32', 'b') + T(149, 158, 'decoder', 'b'); [4, 3, 2, 1, 0].forEach((k, i) => { const y = 58 + i * 26, b = sel >> k & 1; o += W(`M58 ${y}H96`, b) + T(50, y + 5, 'A' + '₀₁₂₃₄'[k] + ' = ' + b, 'sm', 'end'); });
  ROWS.forEach((r, i) => { o += `<g data-row="${r}" style="cursor:pointer">${W(`M202 ${Y(i)}H526`, r === sel)}<rect x="202" y="${Y(i) - 13}" width="324" height="26" style="fill:transparent"/>${T(196, Y(i) + 5, r, r === sel ? 'b' : 'sm', 'end')}</g>`; }); o += T(212, Y(4) + 30, '⋮', 'b');
  for (let i = 0; i < 8; i++) { const on = w[i] === '1', x = X(i); o += W(`M${x} 18V${yb}M${x} ${yb + 28}V${yb + 36}`, on); ROWS.forEach((r, j) => { if (ROM[r][i] === '1') o += `<path class="px" style="stroke:var(--fg);stroke-width:2.2" d="M${x - 5} ${Y(j) - 5}l10 10m0 -10l-10 10"/>`; }); o += `<path class="gb" d="M${x - 12} ${yb}Q${x} ${yb + 7} ${x + 12} ${yb}V${yb + 9}Q${x + 11} ${yb + 21} ${x} ${yb + 30}Q${x - 11} ${yb + 21} ${x - 12} ${yb + 9}Z"/><g class="lamp${on ? ' on' : ''}"><circle cx="${x}" cy="${yb + 45}" r="9"/><text class="v" x="${x}" y="${yb + 49}">${w[i]}</text></g>` + T(x, yb + 72, 'D' + '₀₁₂₃₄₅₆₇'[7 - i], 'b'); }
  return { W: 540, H: yb + 80, svg: `<svg text-anchor="middle" class="d ckt rom" viewBox="0 0 540 ${yb + 80}" style="--w:540px" role="img" aria-label="32 by 8 ROM. Address ${sel} is selected and the outputs read ${w}">${o}</svg>` };
}
G.Mem = { cell, rom }; if (typeof module !== 'undefined') module.exports = G.Mem;
if (typeof document === 'undefined') return;
function sram(f) {
  if (f._m) return; f._m = 1; let q = 1, op = 'Hold', k = 0; const sc = f.querySelector('.scroll'), bar = document.createElement('div'); bar.className = 'step-bar'; const mk = (t, fn) => { const x = document.createElement('button'); x.className = 'chip sm'; x.textContent = t; x.onclick = fn; bar.append(x); return x; };
  const steps = () => ({ Hold: [{ wl: 0, t: 'WL = 0. Both pass transistors are off. The two inverters keep feeding each other, so the bit stays for as long as there is power.' }],
    Read: [{ wl: 0, bl: 1, blb: 1, a: '1 V', b: '1 V', t: 'Step 1 of 3. Precharge both bit lines to 1 V.' }, { wl: 1, bl: q, blb: q ^ 1, a: q ? '1.1 V' : '0.9 V', b: q ? '0.9 V' : '1.1 V', t: `Step 2 of 3. WL = 1 opens the pass transistors. The side that holds 1 pulls its line up a little, the other side pulls its line down.` }, { wl: 1, bl: q, blb: q ^ 1, a: q ? '1.1 V' : '0.9 V', b: q ? '0.9 V' : '1.1 V', sense: 1, t: `Step 3 of 3. The sense amplifier compares the two lines and answers ${q} at once. The stored bit has not changed.` }],
    'Write 1': [{ wl: 0, bl: 1, blb: 0, a: '1', b: '0', t: 'Step 1 of 3. Put the new bit on BL and its opposite on BL′.' }, { wl: 1, q: 1, bl: 1, blb: 0, a: '1', b: '0', t: 'Step 2 of 3. WL = 1. The strong bit lines force Q to 1 and Q′ to 0.' }, { wl: 0, t: 'Step 3 of 3. WL = 0. The loop now holds the new bit, 1.' }],
    'Write 0': [{ wl: 0, bl: 0, blb: 1, a: '0', b: '1', t: 'Step 1 of 3. Put the new bit on BL and its opposite on BL′.' }, { wl: 1, q: 0, bl: 0, blb: 1, a: '0', b: '1', t: 'Step 2 of 3. WL = 1. The strong bit lines force Q to 0 and Q′ to 1.' }, { wl: 0, t: 'Step 3 of 3. WL = 0. The loop now holds the new bit, 0.' }] })[op];
  const B = ['Hold', 'Read', 'Write 1', 'Write 0'].map(t => mk(t, () => { op = t; k = 0; draw(); })), nx = mk('Next step', () => { k++; draw(); }); const now = document.createElement('span'); now.className = 'now'; now.setAttribute('aria-live', 'polite'); bar.append(now); sc.after(bar);
  const draw = () => { const S = steps(), s = S[k]; if (s.q !== undefined) q = s.q; B.forEach(x => x.setAttribute('aria-pressed', x.textContent === op)); nx.disabled = k >= S.length - 1; nx.style.visibility = S.length > 1 ? '' : 'hidden'; now.textContent = s.t; sc.innerHTML = cell(Object.assign({ q }, s, { q })).svg; }; draw();
}
function romA(f) { if (f._m) return; f._m = 1; const sc = f.querySelector('.scroll'); const draw = s => { sc.innerHTML = rom(s).svg; sc.querySelectorAll('[data-row]').forEach(g => g.onclick = () => { const x = sc.scrollLeft; draw(+g.dataset.row); sc.scrollLeft = x; }); }; draw(4); }
const init = r => { r.querySelectorAll('[data-sram]').forEach(sram); r.querySelectorAll('[data-rom]').forEach(romA); }; G.Mem.init = init;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(document)); else init(document);
})(typeof window !== 'undefined' ? window : globalThis);
