/* Lab: pick a chip, choose the pins, see whether the LED obeys. */
(function () {
'use strict';
const S = window.L2T3, L = window.Logic, el = S.el;
document.querySelectorAll('[data-sim="chip"]').forEach(b => {
  const o = JSON.parse(b.dataset.o); b.innerHTML = ''; b.append(el('div', 'h', 'Wire it yourself')); b.append(el('p', '', 'Choose a pin for each wire. The LED works only when all of them are right.'));
  const list = String(o.t || '7400,7402,7404,7408,7432,7486').split(','); let t = list[0], v = { A: 1, B: 1 }, w = {}; const C = { V: '#d63a2f', G: '#3a3f45', A: '#2b6cff', B: '#1a9550', L: '#e0a200' };
  const row = el('div', 'row'), bs = list.map(k => { const x = el('button', 'chip sm', k + ' ' + L.IC[k][0]); x.onclick = () => { t = k; w = {}; draw(); }; row.append(x); return x; }); if (list.length > 1) b.append(row); const fig = el('div', 'scroll'), ctl = el('div', 'ctl'), out = el('div', 'out'), sw = el('div', 'row'); fig.style.marginTop = '12px'; b.append(fig, ctl, out, sw);
  const need = () => t === '7404' ? [['V', '+5 V'], ['G', 'GND'], ['A', 'Switch A'], ['L', 'LED']] : [['V', '+5 V'], ['G', 'GND'], ['A', 'Switch A'], ['B', 'Switch B'], ['L', 'LED']];
  function draw() { bs.forEach((x, i) => x.setAttribute('aria-pressed', list[i] === t)); ctl.innerHTML = ''; need().forEach(([k, n]) => { const s = el('select'); s.append(new Option('pin', '')); for (let i = 1; i <= 14; i++) s.append(new Option(i, i, false, +w[k] === i)); s.onchange = () => { w[k] = s.value; paint(); }; const l = el('label', '', `<i style="width:12px;height:12px;border-radius:3px;background:${C[k]}"></i>${n}`); l.append(s); ctl.append(l); }); paint(); }
  function paint() {
    const hl = {}; for (const k in w) if (w[k]) hl[w[k]] = C[k]; fig.innerHTML = L.icSVG(t, hl).svg; const N = need(), miss = N.filter(([k]) => !w[k]); sw.innerHTML = ''; const say = (c, h) => { out.innerHTML = `<p style="margin:0"><span class="${c}">${h}</span></p>`; };
    if (miss.length) { out.innerHTML = `<p class="hint" style="text-align:left;margin:0">Still to connect: ${miss.map(x => x[1]).join(', ')}.</p>`; return; }
    if (new Set(N.map(([k]) => w[k])).size < N.length) return say('no', 'Two wires share one pin.'); if (+w.V !== 14) return say('no', `+5 V goes to pin 14, not pin ${w.V}.`); if (+w.G !== 7) return say('no', `GND goes to pin 7, not pin ${w.G}.`);
    const G = L.icGates(t), p = L.icPins(t); const bad = p[w.L - 1]; if (!/Y$/.test(bad)) return say('no', `Pin ${w.L} is ${bad}, an input. The LED must go to an output (Y) pin.`); const g = G.find(g => g.y === +w.L), want = g.b ? [g.a, g.b] : [g.a], have = g.b ? [+w.A, +w.B] : [+w.A]; if (!want.every(x => have.includes(x))) return say('no', `Output pin ${w.L} belongs to gate ${G.indexOf(g) + 1}. Its input${want.length > 1 ? 's are pins ' + want.join(' and ') : ' is pin ' + want[0]}.`);
    const f = { NAND: (a, b) => a & b ^ 1, NOR: (a, b) => (a | b) ^ 1, NOT: a => a ^ 1, AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b }[L.IC[t][0]], y = L.IC[t][0] === 'NAND' ? (v.A & v.B) ^ 1 : f(v.A, v.B);
    out.innerHTML = `<p style="margin:0"><span class="ok">Correct</span> You are using gate ${G.indexOf(g) + 1} of the ${t}. Flip the switches:</p>`; (g.b ? ['A', 'B'] : ['A']).forEach(k => { const x = el('button', 'bit' + (v[k] ? ' on' : ''), v[k]); x.setAttribute('aria-label', 'Switch ' + k); x.onclick = () => { v[k] ^= 1; paint(); }; sw.append(el('span', '', k), x); }); sw.append(el('span', '', `LED <b style="display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;border:1.5px solid var(--fg);margin-left:6px;background:${y ? 'var(--lamp)' : 'var(--bg)'};color:${y ? '#1a1c1f' : 'var(--fg)'}">${y}</b>`)); sw.style.marginTop = '10px';
  }
  draw();
});
})();
