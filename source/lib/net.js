/* Network topologies: one drawing used by the static figures and by the simulation */
(function (G) {
'use strict';
const f1 = v => Math.round(v * 10) / 10;
const dev = (x, y, t, c) => `<g class="dv${c ? ' ' + c : ''}" data-d="${t}" transform="translate(${f1(x)} ${f1(y)})"><rect x="-18" y="-15" width="36" height="25" rx="4"/><path class="ln" d="M-9 14H9M0 10V14"/><text class="b" y="3">${t}</text></g>`;
const link = (id, d, c, arrow) => `<g class="lk${c ? ' ' + c : ''}" data-l="${id}"><path class="hz" d="${d}"/><path class="ln" d="${d}"/>${arrow || ''}</g>`;
const count = (t, n) => ({ mesh: { links: n * (n - 1) / 2, ports: n - 1 }, star: { links: n, ports: 1 }, bus: { links: n, ports: 1 }, ring: { links: n, ports: 2 } }[t]);
/* who is cut off when `cut` (a link id, a device number or 'hub'/'bone') fails */
function effect(t, n, cut) { const all = [...Array(n)].map((_, i) => i + 1); if (!cut) return { off: [], msg: '' }; const isDev = /^\d+$/.test(cut);
  if (t === 'mesh') return isDev ? { off: [+cut], msg: `Only device ${cut} is down. Every other pair still has its own link.` } : { off: [], msg: `Link ${cut.replace('-', ' to ')} failed. Those two can still reach each other through any other device. Nobody is cut off.` };
  if (t === 'star') return cut === 'hub' ? { off: all, msg: 'The hub failed, so the whole network is down.' } : { off: [+cut.replace('h-', '')], msg: `Only device ${cut.replace('h-', '')} is cut off. The rest keep working.` };
  if (t === 'bus') return cut === 'bone' ? { off: all, msg: 'The backbone broke. Signals bounce back from the cut end, so the whole network fails.' } : { off: [+cut.replace('d-', '')], msg: `Only device ${cut.replace('d-', '')} is cut off. The backbone still works.` };
  return { off: all, msg: isDev ? `Device ${cut} shut down. Data must pass through every device, so the whole ring stops.` : 'One link broke. Data moves in one direction around the ring, so the whole ring stops.' }; }
function topo(t, n, cut) {
  const E = effect(t, n, cut), off = E.off, D = k => off.includes(k) ? 'off' : '', L = id => cut === id ? 'cut' : ''; let s = '', W = 250, H = 214; const cx = W / 2, cy = H / 2 - 2, r = 78, P = i => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + r * 1.22 * Math.cos(a), cy + r * Math.sin(a)]; }; const deadL = t === 'ring' && cut ? 'dead' : '';
  if (t === 'bus') { W = Math.max(250, n * 46 + 60); const y = 107, step = (W - 80) / Math.max(1, n - 1); s += link('bone', `M22 ${y}H${W - 22}`, 'bone ' + L('bone') + (cut === 'bone' ? '' : '')) + `<path class="term" d="M22 ${y - 9}v18M${W - 22} ${y - 9}v18"/>`; for (let i = 0; i < n; i++) { const x = 40 + step * i, up = i % 2 === 0, yy = up ? 42 : 174; s += link('d-' + (i + 1), `M${f1(x)} ${up ? yy + 14 : yy - 15}V${y}`, L('d-' + (i + 1))) + `<circle class="tap" cx="${f1(x)}" cy="${y}" r="3.500"/>`; } for (let i = 0; i < n; i++) s += dev(40 + step * i, i % 2 === 0 ? 42 : 174, i + 1, D(i + 1)); }
  else {
    if (t === 'mesh') for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [a, b] = P(i), [c, d] = P(j); s += link(`${i + 1}-${j + 1}`, `M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}`, L(`${i + 1}-${j + 1}`)); }
    if (t === 'star') for (let i = 0; i < n; i++) { const [a, b] = P(i); s += link('h-' + (i + 1), `M${f1(a)} ${f1(b)}L${cx} ${cy}`, L('h-' + (i + 1))); }
    if (t === 'ring') for (let i = 0; i < n; i++) { const [a, b] = P(i), [c, d] = P((i + 1) % n); const mx = (a + c) / 2, my = (b + d) / 2, g = Math.hypot(c - a, d - b), ux = (c - a) / g, uy = (d - b) / g; s += link(`${i + 1}-${(i + 1) % n + 1}`, `M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}`, L(`${i + 1}-${(i + 1) % n + 1}`) + ' ' + deadL, g > 62 ? `<path class="ah" d="M${f1(mx + ux * 6)} ${f1(my + uy * 6)}L${f1(mx - ux * 5 - uy * 5)} ${f1(my - uy * 5 + ux * 5)}L${f1(mx - ux * 5 + uy * 5)} ${f1(my - uy * 5 - ux * 5)}Z"/>` : ''); }
    if (t === 'star') s += `<g class="dv hub${cut === 'hub' ? ' off' : ''}" data-d="hub" transform="translate(${cx} ${cy})"><rect x="-22" y="-13" width="44" height="26" rx="6"/><text class="b" y="5">Hub</text></g>`;
    for (let i = 0; i < n; i++) { const [a, b] = P(i); s += dev(a, b, i + 1, D(i + 1)); }
  }
  return { W, H, svg: `<svg text-anchor="middle" class="d net" viewBox="0 0 ${W} ${H}" style="--w:${W}px" role="img" aria-label="${t} topology with ${n} devices">${s}</svg>`, msg: E.msg, off };
}
G.Net = { topo, count, effect };
if (typeof module !== 'undefined') module.exports = G.Net;
})(typeof window !== 'undefined' ? window : globalThis);
