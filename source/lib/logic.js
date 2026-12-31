/* Boolean logic: expressions, minimisation, K-maps, circuit drawing and live simulation. Node (build) + browser. */
(function (G) {
'use strict';
const f1 = n => (Math.round(n * 10) / 10).toString();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SUBD = '₀₁₂₃₄₅₆₇₈₉';
const nice = s => s === 'Cin' ? 'Cᵢₙ' : s === 'Cout' ? 'Cₒᵤₜ' : s === 'Bin' ? 'Bᵢₙ' : s === 'Bout' ? 'Bₒᵤₜ' : /^Q\d*n$/.test(s) ? nice(s.slice(0, -1)) + '′' : s.replace(/^([A-Za-z])(\d+)$/, (m, a, b) => a + [...b].map(d => SUBD[+d]).join(''));

/* ---- expressions: A'B + C(A+B)'  ^ or ⊕ = XOR ---- */
function parse(src, vars) {
  const names = vars ? [...vars].sort((a, b) => b.length - a.length) : null; const s = src.replace(/[’′]/g, "'").replace(/[·.•*]/g, '&').replace(/⊕/g, '^').replace(/\s+/g, ' '); let i = 0;
  const ws = () => { while (s[i] === ' ') i++; };
  const O = () => { let a = X(); ws(); while (s[i] === '+') { i++; a = { t: 'or', a, b: X() }; ws(); } return a; };
  const X = () => { let a = N(); ws(); while (s[i] === '^') { i++; a = { t: 'xor', a, b: N() }; ws(); } return a; };
  const N = () => { let a = P(); for (;;) { ws(); if (s[i] === '&') { i++; a = { t: 'and', a, b: P() }; } else if (i < s.length && !'+^)'.includes(s[i])) a = { t: 'and', a, b: P() }; else return a; } };
  const P = () => { ws(); let a; if (s[i] === '(') { i++; a = O(); ws(); if (s[i] !== ')') throw new Error('missing )'); i++; } else if (s[i] === '~' || s[i] === '!') { i++; return { t: 'not', a: P() }; } else if (s[i] === '0' || s[i] === '1') a = { t: 'k', v: +s[i++] }; else { let n = names && names.find(v => s.startsWith(v, i)); if (!n) { const m = s.slice(i).match(/^[A-Za-z]\d*/); if (!m || names) throw new Error('unexpected “' + (s[i] || 'end') + '”'); n = m[0]; } i += n.length; a = { t: 'v', n }; } ws(); while (s[i] === "'") { i++; a = { t: 'not', a }; ws(); } return a; };
  const r = O(); ws(); if (i < s.length) throw new Error('unexpected “' + s[i] + '”'); return r;
}
function ev(e, v) { switch (e.t) { case 'k': return e.v; case 'v': return v[e.n] & 1; case 'not': return ev(e.a, v) ^ 1; case 'and': return ev(e.a, v) & ev(e.b, v); case 'or': return ev(e.a, v) | ev(e.b, v); default: return ev(e.a, v) ^ ev(e.b, v); } }
function varsOf(e, o) { o = o || new Set(); if (e.t === 'v') o.add(e.n); if (e.a) varsOf(e.a, o); if (e.b) varsOf(e.b, o); return o; }
const asg = (vars, i) => { const v = {}; vars.forEach((n, k) => v[n] = (i >> (vars.length - 1 - k)) & 1); return v; };
function minterms(src, vars) { const e = typeof src === 'string' ? parse(src, vars) : src, o = []; for (let i = 0; i < 1 << vars.length; i++) if (ev(e, asg(vars, i))) o.push(i); return o; }

/* ---- exact two-level minimisation (Quine–McCluskey + exhaustive cover) ---- */
const lits = (p, n) => n - [...Array(n)].filter((_, i) => p.m >> i & 1).length;
function cells(p, n) { const o = []; for (let i = 0; i < 1 << n; i++) if ((i & ~p.m) === p.v) o.push(i); return o; }
function primes(on, dc, n) { let cur = new Map([...on, ...dc].map(m => ['' + m + '/0', { v: m, m: 0 }])), out = []; while (cur.size) { const nx = new Map(), used = new Set(), A = [...cur.values()]; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) if (A[i].m === A[j].m) { const d = A[i].v ^ A[j].v; if (d && !(d & (d - 1))) { const p = { v: A[i].v & ~d, m: A[i].m | d }; nx.set(p.v + '/' + p.m, p); used.add(A[i]); used.add(A[j]); } } A.forEach(p => { if (!used.has(p)) out.push(p); }); cur = nx; } return out; }
function minimize(on, dc, n) {
  if (!on.length) return { best: [], all: [[]], primes: [] }; const P = primes(on, dc, n).map(p => Object.assign(p, { c: cells(p, n) })).filter(p => p.c.some(c => on.includes(c)));
  let best = null, all = []; const cost = s => s.length * 100 + s.reduce((a, p) => a + lits(p, n), 0);
  const rec = (left, pick) => { if (best !== null && pick.length * 100 > best) return; if (!left.length) { const c = cost(pick); if (best === null || c < best) { best = c; all = []; } if (c === best) { const k = pick.map(p => P.indexOf(p)).sort((a, b) => a - b).join(); if (!all.some(a => a.k === k)) all.push({ k, s: [...pick] }); } return; } let m = left[0], w = 99; for (const x of left) { const c = P.filter(p => p.c.includes(x)).length; if (c < w) { w = c; m = x; } } for (const p of P.filter(p => p.c.includes(m)).sort((a, b) => b.c.length - a.c.length)) rec(left.filter(x => !p.c.includes(x)), [...pick, p]); };
  rec([...on], []); const sorted = all.map(a => a.s.sort((x, y) => y.c.length - x.c.length || Math.min(...x.c) - Math.min(...y.c))); return { best: sorted[0], all: sorted, primes: P };
}
const term = (p, vars) => { let s = ''; const n = vars.length; vars.forEach((v, k) => { const b = n - 1 - k; if (!(p.m >> b & 1)) s += v + (p.v >> b & 1 ? '' : "'"); }); return s || '1'; };
const sterm = (p, vars) => { const o = [], n = vars.length; vars.forEach((v, k) => { const b = n - 1 - k; if (!(p.m >> b & 1)) o.push(v + (p.v >> b & 1 ? "'" : '')); }); return o.length ? (o.length > 1 ? '(' + o.join(' + ') + ')' : o[0]) : '0'; };
const sop = (ps, vars) => ps.length ? ps.map(p => term(p, vars)).join(' + ') : '0';
const pos = (ps, vars) => ps.length ? ps.map(p => sterm(p, vars)).join('') : '1';

/* ---- K-map drawing ---- */
const GRAY = { 1: [0, 1], 2: [0, 1, 3, 2] };
function kmapSVG(k) {
  const n = k.vars.length, rb = n === 4 ? 2 : 1, cb = n - rb, R = GRAY[rb], C = GRAY[cb], cw = k.cw || 50, ch = k.ch || 44, wide = k.vars.some(v => nice(v).length > 1), X0 = wide ? 76 : 62, Y0 = wide ? 56 : 48; const bin = (v, b) => v.toString(2).padStart(b, '0');
  const rv = k.vars.slice(0, rb).map(nice).join(''), cv = k.vars.slice(rb).map(nice).join(''); const W = X0 + C.length * cw + 14, H = Y0 + R.length * ch + 14; let s = '';
  const at = (r, c) => R[r] << cb | C[c];
  s += wide ? `<path class="ln" d="M${X0 - 36} ${Y0 - 40}L${X0} ${Y0}"/><text x="${X0 - 26}" y="${Y0 - 4}" class="b sm" text-anchor="end">${rv}</text><text x="${X0 - 18}" y="${Y0 - 29}" class="b sm" text-anchor="start">${cv}</text>` : `<path class="ln" d="M${X0 - 36} ${Y0 - 32}L${X0} ${Y0}"/><text x="${X0 - 34}" y="${Y0 - 5}" class="b sm">${rv}</text><text x="${X0 - 12}" y="${Y0 - 20}" class="b sm" text-anchor="start">${cv}</text>`;
  C.forEach((v, c) => s += `<text x="${X0 + c * cw + cw / 2}" y="${Y0 - 9}" class="sm">${bin(v, cb)}</text>`); R.forEach((v, r) => s += `<text x="${X0 - 9}" y="${Y0 + r * ch + ch / 2 + 5}" class="sm" text-anchor="end">${bin(v, rb)}</text>`);
  R.forEach((_, r) => C.forEach((_, c) => { const m = at(r, c), v = k.on.includes(m) ? '1' : k.dc.includes(m) ? 'X' : k.zeros === false ? '' : '0'; s += `<g class="kc k${v}" data-m="${m}"><rect x="${X0 + c * cw}" y="${Y0 + r * ch}" width="${cw}" height="${ch}"/><text x="${X0 + c * cw + cw / 2}" y="${Y0 + r * ch + ch / 2 + 6}">${v}</text><text class="mi" x="${X0 + c * cw + cw - 4}" y="${Y0 + r * ch + ch - 4}">${m}</text></g>`; }));
  const seg = (idx, len) => { const S = new Set(idx); if (S.size === len) return [[0, len - 1, 0, 0]]; const o = []; let i = 0; while (i < len) { if (S.has(i)) { let j = i; while (j + 1 < len && S.has(j + 1)) j++; o.push([i, j, 0, 0]); i = j + 1; } else i++; } if (o.length === 2 && o[0][0] === 0 && o[1][1] === len - 1) { o[0][2] = 1; o[1][3] = 1; } return o; };
  (k.groups || []).forEach((g, gi) => { const rs = [], cs = []; R.forEach((_, r) => { if (C.some((_, c) => g.includes(at(r, c)))) rs.push(r); }); C.forEach((_, c) => { if (R.some((_, r) => g.includes(at(r, c)))) cs.push(c); }); const ins = 4 + (gi % 4) * 2.6; for (const a of seg(rs, R.length)) for (const b of seg(cs, C.length)) { const x1 = X0 + b[0] * cw + (b[2] ? -7 : ins), x2 = X0 + (b[1] + 1) * cw - (b[3] ? -7 : ins), y1 = Y0 + a[0] * ch + (a[2] ? -7 : ins), y2 = Y0 + (a[1] + 1) * ch - (a[3] ? -7 : ins), r = 11; const T = !a[2], B = !a[3], L = !b[2], Q = !b[3]; let d = ''; const c = (p) => p.map(f1).join(' ');
        /* walk clockwise and lift the pen on open sides */
        const pts = []; pts.push(T ? `M${c([x1 + (L ? r : 0), y1])}L${c([x2 - (Q ? r : 0), y1])}` : `M${c([x2, y1])}`); if (Q) pts.push((T ? `Q${c([x2, y1])} ${c([x2, y1 + r])}` : '') + `L${c([x2, y2 - (B ? r : 0)])}`); else pts.push(`M${c([x2, y2])}`); if (B) pts.push((Q ? `Q${c([x2, y2])} ${c([x2 - r, y2])}` : '') + `L${c([x1 + (L ? r : 0), y2])}`); else pts.push(`M${c([x1, y2])}`); if (L) pts.push((B ? `Q${c([x1, y2])} ${c([x1, y2 - r])}` : '') + `L${c([x1, y1 + (T ? r : 0)])}` + (T ? `Q${c([x1, y1])} ${c([x1 + r, y1])}` : '')); d = pts.join('');
        s += `<rect class="kf g${gi % 6 + 1}" x="${f1(x1)}" y="${f1(y1)}" width="${f1(x2 - x1)}" height="${f1(y2 - y1)}" rx="${L && Q && T && B ? r : 3}"/><path class="kg g${gi % 6 + 1}" d="${d}"/>`; } });
  return { W, H, svg: `<svg text-anchor="middle" class="d kmap" viewBox="0 0 ${W} ${H}" style="--w:${W}px" role="img" aria-label="Karnaugh map">${s}</svg>` };
}

/* ---- circuits: gates, blocks and flip-flops ---- */
const TYPES = { NOT: 1, BUF: 1, AND: 2, OR: 2, NAND: 2, NOR: 2, XOR: 2, XNOR: 2 };
const gate = (t, v) => { const a = v.reduce((x, y) => x & y, 1), o = v.reduce((x, y) => x | y, 0), x = v.reduce((p, q) => p ^ q, 0); return { NOT: v[0] ^ 1, BUF: v[0], AND: a, OR: o, NAND: a ^ 1, NOR: o ^ 1, XOR: x, XNOR: x ^ 1 }[t]; };
const rng = (n, f) => [...Array(n)].map((_, i) => f(i));
const BLOCK = {
  HA: v => [v[0] ^ v[1], v[0] & v[1]], FA: v => [v[0] ^ v[1] ^ v[2], +(v[0] + v[1] + v[2] > 1)], HS: v => [v[0] ^ v[1], (v[0] ^ 1) & v[1]], FS: v => [v[0] ^ v[1] ^ v[2], +(v[0] - v[1] - v[2] < 0)],
  DEC2: v => rng(4, i => +(v[2] === undefined || v[2]) && +((v[0] << 1 | v[1]) === i)), DEC3: v => rng(8, i => +(v[3] === undefined || v[3]) && +((v[0] << 2 | v[1] << 1 | v[2]) === i)),
  MUX1: v => [v[v[2]]], MUX2: v => [v[v[4] << 1 | v[5]]], MUX3: v => [v[v[8] << 2 | v[9] << 1 | v[10]]],
  DMX1: v => rng(2, i => v[0] & +(v[1] === i)), DMX2: v => rng(4, i => v[0] & +((v[1] << 1 | v[2]) === i)), DMX3: v => rng(8, i => v[0] & +((v[1] << 2 | v[2] << 1 | v[3]) === i)),
  ENC2: v => [v[0] | v[1], v[0] | v[2]], ENC3: v => [v[0] | v[1] | v[2] | v[3], v[0] | v[1] | v[4] | v[5], v[0] | v[2] | v[4] | v[6]], PRI2: v => [v[0] | v[1], v[0] | (v[1] ^ 1) & v[2], v[0] | v[1] | v[2] | v[3]]
};
/* pins: left | right | bottom */
const Y = n => rng(n, i => 'Y' + i).join(' '), I = n => rng(n, i => 'I' + i).join(' ');
const PINS = { HA: 'A B|S C', FA: 'A B Cin|S Cout', HS: 'A B|D B', FS: 'A B Bin|D Bout', DEC2: 'A1 A0 E|' + Y(4), DEC3: 'A2 A1 A0 E|' + Y(8), MUX1: I(2) + '|Y|S', MUX2: I(4) + '|Y|S1 S0', MUX3: I(8) + '|Y|S2 S1 S0', DMX1: 'D|' + Y(2) + '|S', DMX2: 'D|' + Y(4) + '|S1 S0', DMX3: 'D|' + Y(8) + '|S2 S1 S0', ENC2: 'Y3 Y2 Y1 Y0|A1 A0', ENC3: 'Y7 Y6 Y5 Y4 Y3 Y2 Y1 Y0|A2 A1 A0', PRI2: 'Y3 Y2 Y1 Y0|A1 A0 V' };
const ffT = t => { const m = /^(JK|SR|D|T)([PNL])(C?)$/.exec(t); return m && { k: m[1], e: m[2], c: !!m[3] }; };
const pins = t => { const f = ffT(t); if (f) return { l: { JK: ['J', '>', 'K'], SR: ['S', '>', 'R'], D: ['D', '>'], T: ['T', '>'] }[f.k], r: ['Q', 'Qn'], b: f.c ? ['CLR'] : [] }; const p = PINS[t]; if (!p) return null; const [l, r, b] = p.split('|').map(x => x.split(' ')); return { l, r, b: b || [] }; };
/* next state of one flip-flop */
const ffNext = (k, a, b, q) => k === 'D' ? a : k === 'T' ? q ^ a : k === 'JK' ? (a && b ? q ^ 1 : a ? 1 : b ? 0 : q) : (a && b ? q : a ? 1 : b ? 0 : q);
const isK = t => t === '0' || t === '1', stub = t => t[0] === '#', net = t => stub(t) ? t.slice(1) : t;

function parseCircuit(src) {
  const c = { in: [], out: [], g: [], labels: {}, checks: [], cap: '', pins: {}, init: {}, show: false, gx: 0, gy: 0, comp: {}, row: {}, up: {}, names: {}, start: {}, say: [], read: null, clk: null, trace: [], first: [] };
  for (let l of src.split('\n')) { l = l.trim(); if (!l || l.startsWith('//')) continue; let k;
    if ((k = l.match(/^in\s+(.+)$/))) k[1].trim().split(/\s+/).forEach(t => { const m = t.match(/^([A-Za-z]\w*)(?:~(\w+))?(?:@(-?[\d.]+))?(?:=([01]))?$/); if (!m) throw new Error('circuit: input ' + t); c.in.push(m[1]); if (m[2]) c.comp[m[1]] = m[2]; if (m[3] !== undefined) c.row[m[1]] = +m[3]; c.init[m[1]] = +(m[4] || 0); });
    else if ((k = l.match(/^out\s+(.+)$/))) c.out = k[1].trim().split(/\s+/).map(t => { if (/\^$/.test(t)) { t = t.slice(0, -1); c.up[t] = 1; } return t; });
    else if ((k = l.match(/^cap\s+(.+)$/))) c.cap = k[1];
    else if (l === 'nums') c.nums = true; else if (l === 'dec') c.dec = true; else if (l === 'static') c.static = true; else if (l === 'record') c.record = true;
    else if ((k = l.match(/^gap\s+(-?\d+)\s+(\d+)$/))) { c.gx = +k[1]; c.gy = +k[2]; }
    else if ((k = l.match(/^label\s+(\S+)\s+"([^"]+)"$/))) c.labels[k[1]] = k[2];
    else if ((k = l.match(/^name\s+(\S+)\s+"([^"]+)"$/))) c.names[k[1]] = k[2];
    else if ((k = l.match(/^check\s+(\S+)\s*:\s*(.+)$/))) c.checks.push([k[1], k[2]]);
    else if ((k = l.match(/^clk\s+(\w+)$/))) c.clk = k[1];
    else if ((k = l.match(/^tag\s+(.+)$/))) c.tag = k[1].trim().split(/\s+/);
    else if ((k = l.match(/^first\s+(.+)$/))) c.first = k[1].trim().split(/\s+/);
    else if ((k = l.match(/^start\s+(.+)$/))) k[1].trim().split(/\s+/).forEach(t => { const [n, v] = t.split('='); c.start[n] = +v; });
    else if ((k = l.match(/^read\s+(.+)$/))) c.read = k[1].trim().split(/\s+/);
    else if ((k = l.match(/^say\s+(.+?)\s*:\s*(.+)$/))) c.say.push([k[1], k[2]]);
    else if ((k = l.match(/^trace\s+(.+?)\s*:\s*(.+)$/))) c.trace.push([k[1].split(/\s+/), k[2].split('|').map(s => s.trim())]);
    else if ((k = l.match(/^([\w ]+?)\s*=\s*([A-Z]+\d?)\s+([\w# ]+?)(?:\s+"([^"]*)")?(?:\s+@\s*(\d+)\s+(-?[\d.]+))?$/))) { const o = k[1].trim().split(/\s+/); c.g.push({ id: o[0], outs: o, type: k[2], ins: k[3].trim().split(/\s+/), title: k[4], col: k[5] === undefined ? null : +k[5], row: k[6] === undefined ? null : +k[6] }); }
    else throw new Error('circuit: cannot read "' + l + '"'); }
  const all = new Set(c.in); c.g.forEach(g => g.outs.forEach(o => { if (all.has(o)) throw new Error('circuit: net made twice ' + o); all.add(o); }));
  const seen = new Set(c.in); let loop = false; for (const g of c.g) { if (!TYPES[g.type] && !BLOCK[g.type] && !ffT(g.type)) throw new Error('circuit: type ' + g.type); const p = pins(g.type); if (p && (g.ins.length > p.l.length + p.b.length || g.outs.length > p.r.length)) throw new Error('circuit: too many pins on ' + g.id); g.ins.forEach(i => { if (isK(i)) return; const n = net(i); if (!all.has(n)) throw new Error('circuit: unknown net ' + n); if (!seen.has(n)) loop = true; }); g.outs.forEach(o => seen.add(o)); }
  c.seq = loop || c.g.some(g => ffT(g.type)); if (c.clk && !c.in.includes(c.clk)) throw new Error('circuit: clk ' + c.clk);
  [...c.out, ...(c.read || [])].forEach(o => { if (!all.has(o)) throw new Error('circuit: unknown out ' + o); }); return c;
}
const base = c => [...new Set(c.in.map(n => (c.comp && c.comp[n]) || n))];
const evalG = (g, a) => BLOCK[g.type] ? BLOCK[g.type](a) : [gate(g.type, a)];
const pin = (n, t) => isK(t) ? +t : n[net(t)] | 0;
function simulate(c, v) { const n = Object.assign({}, v); for (const k in c.comp || {}) n[k] = v[c.comp[k]] ^ 1; for (const g of c.g) evalG(g, g.ins.map(i => pin(n, i))).forEach((x, i) => { if (g.outs[i]) n[g.outs[i]] = x; }); return n; }
/* a circuit with memory: settles after every input change, edges sample the values from just before the edge */
function machine(c) {
  let st, n; const F = c.g.filter(g => ffT(g.type)), C = c.g.filter(g => !ffT(g.type)), qid = g => g.outs[0];
  const settle = () => { for (let r = 0; r < 80; r++) { let ch = 0; const put = (k, v) => { if (k && n[k] !== v) { n[k] = v; ch = 1; } }; F.forEach(g => { put(g.outs[0], st[qid(g)]); put(g.outs[1], st[qid(g)] ^ 1); }); C.forEach(g => evalG(g, g.ins.map(i => pin(n, i))).forEach((x, i) => put(g.outs[i], x))); if (!ch) return true; } return false; };
  const inp = v => { Object.assign(n, v); for (const k in c.comp || {}) n[k] = n[c.comp[k]] ^ 1; };
  const M = { reset(v) { st = {}; n = {}; F.forEach(g => st[qid(g)] = (c.start || {})[qid(g)] | 0); Object.assign(n, c.start || {}); inp(v); settle(); return n; },
    set(v) { let was = Object.assign({}, n); inp(v); M.stable = settle(); for (let r = 0; r < 60; r++) { const up = []; F.forEach(g => { const f = ffT(g.type), q = st[qid(g)], two = f.k === 'JK' || f.k === 'SR', ci = 1; const cl = g.ins[g.ins.length - 1]; if (f.c && !(pin(n, cl) && pin(was, cl))) { if (q && !pin(n, cl)) up.push([g, 0]); return; } const a = pin(was, g.ins[ci]), b = pin(n, g.ins[ci]); const go = f.e === 'P' ? !a && b : f.e === 'N' ? a && !b : b; if (!go) return; const w = f.e === 'L' ? n : was; const x = ffNext(f.k, pin(w, g.ins[0]), two ? pin(w, g.ins[2]) : 0, q); if (x !== q) up.push([g, x]); }); if (!up.length) return n; was = Object.assign({}, n); up.forEach(([g, x]) => st[qid(g)] = x); M.stable = settle(); } M.stable = false; return n; },
    get n() { return n; }, stable: true };
  return M;
}
function verifyCircuit(c) {
  for (const [o, e] of c.checks) { const num = /^[\d,\s]+$/.test(e), V = num ? base(c).sort() : base(c), x = num ? new Set(e.split(/[,\s]+/).map(Number)) : parse(e, V); for (let i = 0; i < 1 << V.length; i++) { const v = asg(V, i); const want = x instanceof Set ? +x.has(i) : ev(x, v); if (simulate(c, v)[o] !== want) throw new Error(`circuit check failed: ${o} ≠ ${e} at ${JSON.stringify(v)}`); } }
  for (const [N, steps] of c.trace) { const M = machine(c), v = {}; base(c).forEach(k => v[k] = c.init[k] || 0); M.reset(v); steps.forEach((s, i) => { const w = s.split(/\s+/); let raw = false; const want = w.filter(t => { if (t === 'init') { raw = true; return false; } const k = t.match(/^(\w+)=([01])$/); if (k) { v[k[1]] = +k[2]; M.set({ [k[1]]: +k[2] }); return false; } return true; }).join(''); if (c.clk && !raw) { M.set({ [c.clk]: 1 }); M.set({ [c.clk]: 0 }); } const got = N.map(k => M.n[k]).join(''); if ([...want].some((ch, j) => ch !== '*' && ch !== got[j]) || want.length !== got.length) throw new Error(`circuit trace failed at step ${i + 1} (${s}): ${N.join('')} is ${got}`); }); }
}

/* geometry in grid units (u px each); gates placed by depth, wires found with A* */
function layout(c) {
  const U = 8; const depth = {}; c.in.forEach(i => depth[i] = 0); const real = t => !isK(t) && !stub(t);
  c.g.forEach(g => { g.d = g.col !== null ? g.col : 1 + Math.max(0, ...g.ins.filter(t => !isK(t)).map(i => depth[net(i)] || 0)); g.outs.forEach(o => depth[o] = g.d); });
  const dim = g => { const p = pins(g.type), n = g.ins.length; if (p) { const f = ffT(g.type), nb = p.b.length, nl = n - nb, no = g.outs.length; if (f) { g.w = 10; g.h = nl === 3 ? 12 : 10; g.pi = nl === 3 ? [2, 6, 10] : [2, 8]; g.po = [2, g.h - 2]; } else { const m = Math.max(nl, no, 2), st = m > 5 ? 3 : 4; g.w = Math.max(/^(DEC|DMX|PRI|ENC)/.test(g.type) ? 13 : 11, nb * 4 + (g.type === 'DMX3' ? 6 : 3)); g.h = m * st; const off = (k, i) => Math.round((g.h - (k - 1) * st) / 2) + i * st; g.pi = rng(nl, i => off(nl, i)); g.po = g.outs.map((_, i) => off(no, i)); if (nb && no === 1 && m === 2) g.po = [4]; } g.pb = p.b.map((_, i) => Math.round((g.w - (nb - 1) * 4) / 2) - (/^DMX[23]/.test(g.type) ? 1 : 0) + i * 4); } else { g.w = g.type === 'NOT' || g.type === 'BUF' ? 5 : 6; g.h = n <= 2 ? 4 : n * 2; g.pi = n === 1 ? [2] : n === 2 ? [1, 3] : g.ins.map((_, i) => 1 + 2 * i); g.po = [g.h / 2]; g.pb = []; } };
  const LW = Object.values(c.labels).reduce((m, l) => Math.max(m, l.length), 0); if (LW) c.gx = Math.max(c.gx, Math.ceil((LW * 7.4 + 14) / U) - 5);
  c.g.forEach(dim); const cols = Math.max(...c.g.map(g => g.d)); const upN = c.out.filter(o => c.up[o]), sideN = c.out.filter(o => !c.up[o]);
  for (let t = 0; t < 14; t++) { const r = attempt(7 + c.gx + (t >> 1) * 2, 2 + c.gy + (t & 1) + (t >> 2)); if (r) return r; }
  throw new Error('circuit: could not route');
  function attempt(ch, gap) {
    const pos = {}; const step = Math.max(4, gap + 2), inX = 4; c.in.forEach((n, i) => pos[n] = { x: inX, y: c.row[n] !== undefined ? 1 + c.row[n] : 3 + i * step });
    let x = inX + ch;
    for (let d = 1; d <= cols; d++) { const G = c.g.filter(g => g.d === d); if (!G.length) continue; const wmax = Math.max(...G.map(g => g.w));
      G.forEach(g => { const c0 = g.ins.slice(0, g.pi.length).map((n, i) => real(n) && pos[n] ? pos[n].y - g.pi[i] : null).filter(v => v !== null); if (!c0.length) c0.push(3); const mean = c0.reduce((a, b) => a + b, 0) / c0.length; g.want = g.row !== null ? 1 + g.row : c0.reduce((b, v) => Math.abs(v - mean) < Math.abs(b - mean) ? v : b, c0[0]); });
      const S = [...G].sort((a, b) => a.want - b.want || c.g.indexOf(a) - c.g.indexOf(b)); let y = -1e9; S.forEach(g => { g.y = Math.max(Math.round(g.want), y); y = g.y + g.h + gap; });
      /* pull the column back up so it is centred on what it wanted */
      const drift = S.reduce((a, g) => a + (g.y - g.want), 0) / S.length; const sh = Math.min(Math.round(drift), S[0].y - 1); if (sh > 0) S.forEach(g => { if (g.row === null) g.y -= sh; });
      G.forEach(g => { g.x = x; g.outs.forEach((o, i) => pos[o] = { x: g.x + g.w, y: g.y + g.po[i] }); }); x += wmax + ch; }
    const top = (upN.length ? 5 : 0) + (c.seq ? 2 : 0); const minY = Math.min(1, ...c.g.map(g => g.y)) - 1 - top; if (minY < 0) { c.g.forEach(g => g.y -= minY); Object.values(pos).forEach(p => p.y -= minY); }
    const outX = x - ch + Math.max(5, ch - 2); const maxY = Math.max(...c.g.map(g => g.y + g.h + (g.pb.length ? 4 : 0)), ...c.in.map(n => pos[n].y)) + (c.seq ? 6 : 4), W = outX + 1, H = maxY + 1;
    const N = W * H, id = (x, y) => y * W + x; const wall = new Int8Array(N), own = new Array(N).fill(null), use = new Array(N).fill(null); const set = (x, y, n, soft) => { if (x >= 0 && y >= 0 && x < W && y < H && !(soft && own[id(x, y)])) own[id(x, y)] = n; };
    c.g.forEach(g => { for (let X = g.x; X <= g.x + g.w; X++) for (let Y = g.y; Y <= g.y + g.h; Y++) if (X >= 0 && Y >= 0 && X < W && Y < H) wall[id(X, Y)] = 1; });
    for (let X = 0; X <= inX; X++) for (let Y = 0; Y < H; Y++) wall[id(X, Y)] = 1; if (upN.length) for (let X = 0; X < W; X++) for (let Y = 0; Y < 5; Y++) own[id(X, Y)] = '§';
    const nets = {}; [...c.in, ...c.g.flatMap(g => g.outs)].forEach(n => nets[n] = { n, src: pos[n], to: [] });
    c.g.forEach(g => g.ins.forEach((n, i) => { const b = i - g.pi.length; const p = b < 0 ? { x: g.x, y: g.y + g.pi[i], d: 0 } : { x: g.x + g.pb[b], y: g.y + g.h, d: 3 }; const dx = b < 0 ? -1 : 0, dy = b < 0 ? 0 : 1; if (!real(n)) { const L = b < 0 ? (isK(n) ? 4 : 2 + Math.ceil(nm(c, net(n)).length * 8.5 / U)) : 3; for (let q = 1; q <= L; q++) { set(p.x + dx * q, p.y + dy * q, '§'); if (b >= 0) { set(p.x - 1, p.y + q, '§', 1); set(p.x + 1, p.y + q, '§', 1); } } return; } nets[n].to.push(p); set(p.x + dx, p.y + dy, n); set(p.x + 2 * dx, p.y + 2 * dy, n, 1); }));
    const oy = {}, ux = {}; sideN.forEach(n => { let Y = pos[n].y; while (Object.values(oy).some(v => Math.abs(v - Y) < 3)) Y += 3; oy[n] = Y; nets[n].to.push({ x: outX, y: Y, d: 0, o: 1 }); });
    upN.forEach(n => nets[n].to.push({ x: pos[n].x + 3, y: 4, d: 3, o: 1, alt: [3, 2, 4, 1].map(k => pos[n].x + k) }));
    Object.values(nets).forEach(n => { if (n.to.length) own[id(n.src.x + 1, n.src.y)] = n.n; });
    const tagged = new Set(c.g.flatMap(g => g.ins.filter(stub).map(net)).concat(c.tag || [])); c.g.forEach(g => g.outs.forEach(o => { if (tagged.has(o) && !nets[o].to.length) for (let q = 1; q <= 3 + Math.ceil(nm(c, o).length * 8.5 / U); q++) set(pos[o].x + q, pos[o].y, '§'); }));
    const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];
    const list = Object.values(nets).filter(n => n.to.length); const far = (t, n) => Math.abs(t.x - n.src.x) + Math.abs(t.y - n.src.y); list.forEach(n => n.to.sort((a, b) => far(a, n) - far(b, n))); const dist = n => { const k = c.first.indexOf(n.n); return k >= 0 ? k - 1e6 : Math.max(...n.to.map(t => Math.abs(t.x - n.src.x) + 3 * Math.abs(t.y - n.src.y))); }; list.sort((a, b) => dist(a) - dist(b));
    for (const net of list) { net.e = new Set(); const tree = new Set([id(net.src.x, net.src.y)]); for (const t of net.to) { let p = null; if (t.alt) { let b = 1e9; for (const X of t.alt) { const r = route(net, tree, Object.assign({}, t, { x: X })); if (!r) continue; let k = r.length; for (let i = 2; i < r.length; i++) if (r[i] - r[i - 1] !== r[i - 1] - r[i - 2]) k += 6; if (k < b) { b = k; p = r; ux[net.n] = X; } } } else p = route(net, tree, t); if (!p) return null; for (let i = 0; i < p.length; i++) { tree.add(p[i]); if (i) { const a = Math.min(p[i - 1], p[i]), b = Math.max(p[i - 1], p[i]); net.e.add(a + ',' + b); } } mark(net); } }
    return { U, W, H, pos, oy, ux, outX, nets: list, use };
    function mark(net) { const inc = {}; net.e.forEach(k => { const [a, b] = k.split(',').map(Number); const h = b - a === 1; for (const q of [a, b]) { inc[q] = inc[q] || { h: 0, v: 0 }; h ? inc[q].h++ : inc[q].v++; } }); for (const q in inc) { const s = inc[q]; use[q] = Object.assign({}, use[q] || {}); use[q][net.n] = s.h === 2 && !s.v ? 'h' : s.v === 2 && !s.h ? 'v' : 'x'; } net.inc = inc; }
    function route(net, tree, t) {
      const T = id(t.x, t.y), best = new Map(), Q = []; const push = o => { let i = Q.length; Q.push(o); while (i) { const p = (i - 1) >> 1; if (Q[p].f <= Q[i].f) break; [Q[p], Q[i]] = [Q[i], Q[p]]; i = p; } }; const pop = () => { const r = Q[0], l = Q.pop(); if (Q.length) { Q[0] = l; let i = 0; for (;;) { let a = 2 * i + 1; if (a >= Q.length) break; if (a + 1 < Q.length && Q[a + 1].f < Q[a].f) a++; if (Q[i].f <= Q[a].f) break; [Q[a], Q[i]] = [Q[i], Q[a]]; i = a; } } return r; };
      const hz = (x, y) => Math.abs(x - t.x) + Math.abs(y - t.y); const single = tree.size === 1;
      tree.forEach(q => { const u = use[q]; if (u && Object.keys(u).some(k => k !== net.n)) return; const x = q % W, y = (q / W) | 0; push({ q, x, y, d: single ? 0 : -1, g: 0, f: hz(x, y), p: null }); });
      while (Q.length) { const c0 = pop(), key = c0.q * 5 + c0.d + 1; if (best.has(key)) continue; best.set(key, 1); if (c0.q === T) { const o = []; let n = c0; while (n) { o.push(n.q); n = n.p; } return o.reverse(); }
        const uo = use[c0.q] && Object.entries(use[c0.q]).find(([k]) => k !== net.n);
        for (let d = 0; d < 4; d++) { if (c0.d >= 0 && (d + 2) % 4 === c0.d) continue; if (uo && d !== c0.d) continue; const x = c0.x + DX[d], y = c0.y + DY[d]; if (x < 1 || y < 0 || x >= W || y >= H) continue; const q = id(x, y); if (q === T) { if (d !== t.d) continue; } else { if (wall[q]) continue; if (own[q] && own[q] !== net.n) continue; if (tree.has(q) && c0.p) continue; }
          let g = c0.g + (d === 2 ? (c.seq ? 1.6 : 4) : 1); if (c0.d >= 0 && d !== c0.d) g += 5; if (c0.d < 0) g += 1.5; const u = use[q]; if (u) { let bad = false; for (const k in u) if (k !== net.n) { const need = d % 2 ? 'h' : 'v'; if (u[k] !== need || q === T) bad = true; else g += 5; } if (bad) continue; }
          for (const s of [-1, 1]) { const nx = x + (d % 2 ? s : 0), ny = y + (d % 2 ? 0 : s); if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const v = use[id(nx, ny)]; if (v && Object.keys(v).some(k => k !== net.n)) g += .9; if (wall[id(nx, ny)]) g += 1.2; }
          push({ q, x, y, d, g, f: g + hz(x, y), p: c0 }); } }
      return null; }
  }
}
const nm = (c, n) => (c.names && c.names[n]) || nice(n);
function shape(g, U) {
  const x = g.x * U, y = g.y * U, w = g.w * U, h = g.h * U, m = y + h / 2; const inv = ['NAND', 'NOR', 'XNOR', 'NOT'].includes(g.type), bw = w - (inv ? 8 : 0); let p = '';
  if (g.type === 'NOT' || g.type === 'BUF') p = `<path class="gb" d="M${x + 4} ${m - 13}L${x + bw} ${m}L${x + 4} ${m + 13}Z"/><path class="ln" d="M${x} ${m}H${x + 4}"/>`;
  else if (g.type === 'AND' || g.type === 'NAND') { const r = Math.min(h / 2, bw * .62); p = `<path class="gb" d="M${x} ${y}H${x + bw - r}A${r} ${h / 2} 0 0 1 ${x + bw - r} ${y + h}H${x}Z"/>`; }
  else { const bk = 9; p = `<path class="gb" d="M${x - 2} ${y}H${x + bw * .38}Q${x + bw * .8} ${y} ${x + bw} ${m}Q${x + bw * .8} ${y + h} ${x + bw * .38} ${y + h}H${x - 2}Q${x + bk * 1.5 - 2} ${m} ${x - 2} ${y}Z"/>`; if (g.type === 'XOR' || g.type === 'XNOR') p += `<path class="ln" fill="none" d="M${x - 7} ${y}Q${x + bk * 1.5 - 7} ${m} ${x - 7} ${y + h}"/>`; p += g.pi.map(k => { const Y = y + k * U, t = (Y - y) / h, X = x - 2 + 2 * t * (1 - t) * bk * 1.5; return `<path class="ln" d="M${x} ${Y}H${f1(Math.max(x, X))}"/>`; }).join(''); }
  if (inv) p += `<circle class="gb" cx="${x + bw + 4}" cy="${m}" r="4"/>`; return p;
}
/* boxes: adders, decoders, multiplexers, flip-flops */
function boxShape(g, U) {
  const x = g.x * U, y = g.y * U, w = g.w * U, h = g.h * U, P = pins(g.type), f = ffT(g.type), t = g.title === undefined ? (f ? '' : g.type) : g.title, T = t ? t.split('|') : [];
  let s = `<g class="blk" data-g="${g.id}"><rect class="gb" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`; const cy = f && f.e === 'L' ? y + 4 * U + 3 : y + h / 2 + 5 - (g.pb.length && g.h < 14 && !f ? 5 : 0);
  s += T.map((q, j) => `<text class="b" x="${x + w / 2}" y="${cy + (j - (T.length - 1) / 2) * 16}">${esc(q)}</text>`).join('');
  g.pi.forEach((k, j) => { const Y = y + k * U; if (P.l[j] === '>') { if (f.e === 'L') s += `<text class="pn" text-anchor="start" x="${x + 5}" y="${Y + 4}">EN</text>`; else s += `<path class="ln" d="M${x} ${Y - 6}L${x + 10} ${Y}L${x} ${Y + 6}"/>${f.e === 'N' ? `<circle class="gb" cx="${x - 4}" cy="${Y}" r="4"/>` : ''}`; } else s += `<text class="pn" text-anchor="start" x="${x + 5}" y="${Y + 4}">${nice(P.l[j])}</text>`; });
  g.po.forEach((k, j) => s += `<text class="pn" text-anchor="end" x="${x + w - 5}" y="${y + k * U + 4}">${nice(P.r[j])}</text>`);
  g.pb.forEach((k, j) => { const X = x + k * U; s += `<text class="pn" x="${X}" y="${y + h - 5}">${nice(P.b[j])}</text>${f ? `<circle class="gb" cx="${X}" cy="${y + h + 4}" r="4"/>` : ''}`; }); return s + '</g>';
}
function circuitSVG(c) {
  const L = layout(c), U = L.U; let s = ''; const xs = [];
  const seg = net => { const pt = q => [q % L.W, (q / L.W) | 0]; const H = {}, V = {}; net.e.forEach(k => { const [a, b] = k.split(',').map(Number), [x, y] = pt(a); if (b - a === 1) (H[y] = H[y] || []).push(x); else (V[x] = V[x] || []).push(y); }); let d = ''; const run = (A, f) => { A.sort((a, b) => a - b); let i = 0; while (i < A.length) { let j = i; while (j + 1 < A.length && A[j + 1] === A[j] + 1) j++; f(A[i], A[j] + 1); i = j + 1; } }; for (const y in H) run(H[y], (a, b) => d += `M${a * U} ${y * U}H${b * U}`); for (const x in V) run(V[x], (a, b) => d += `M${x * U} ${a * U}V${b * U}`); let dots = ''; for (const q in net.inc) { const i = net.inc[q]; if (i.h + i.v >= 3) { const [x, y] = pt(+q); dots += `<circle class="jt" cx="${x * U}" cy="${y * U}" r="3"/>`; } } return `<g class="w" data-n="${net.n}"><path d="${d}"/>${dots}</g>`; };
  s += L.nets.map(seg).join('');
  /* constants and named stubs */
  c.g.forEach(g => g.ins.forEach((n, i) => { if (!isK(n) && !stub(n)) return; const b = i - g.pi.length, x = (b < 0 ? g.x : g.x + g.pb[b]) * U, y = (b < 0 ? g.y + g.pi[i] : g.y + g.h) * U, t = isK(n) ? n : nm(c, net(n)); s += `<g class="w st${n === '1' ? ' on' : ''}"${isK(n) ? '' : ` data-n="${net(n)}"`}><path d="${b < 0 ? `M${x - 12} ${y}H${x}` : `M${x} ${y}V${y + 12}`}"/><text class="${isK(n) ? 'b' : 'nlb'}" text-anchor="${b < 0 ? 'end' : 'middle'}" x="${b < 0 ? x - 16 : x}" y="${b < 0 ? y + 5 : y + 26}">${t}</text></g>`; }));
  const used = new Set(c.g.flatMap(g => g.ins.filter(stub).map(net)).concat(c.tag || [])), wired = new Set(L.nets.map(n => n.n)); c.g.forEach(g => g.outs.forEach(o => { if (used.has(o) && !wired.has(o)) { const p = L.pos[o]; s += `<g class="w st" data-n="${o}"><path d="M${p.x * U} ${p.y * U}H${p.x * U + 14}"/><text class="nlb" text-anchor="start" x="${p.x * U + 18}" y="${p.y * U + 5}">${nm(c, o)}</text></g>`; xs.push(p.x * U + 22 + nm(c, o).length * 8.5); } }));
  c.g.forEach((g, i) => { if (pins(g.type)) s += boxShape(g, U); else s += `<g class="gt" data-g="${g.id}">${shape(g, U)}${c.nums ? `<text class="gn" x="${(g.x + g.w / 2) * U - (g.type === 'NOT' ? 7 : ['OR', 'XOR'].includes(g.type) ? -1 : 3)}" y="${(g.y + g.h / 2) * U + 4}">${i + 1}</text>` : ''}</g>`; });
  c.in.forEach(n => { const p = L.pos[n], x = p.x * U, y = p.y * U; s += `<g class="sw" data-in="${n}" data-base="${c.comp[n] || n}"${c.static ? '' : ` tabindex="0" role="switch" aria-checked="false" aria-label="Input ${n}"`}><rect class="hit" x="${x - 50}" y="${y - 15}" width="56" height="30"/><text x="${x - 25}" y="${y + 5}" class="b" text-anchor="end">${c.comp[n] ? nm(c, c.comp[n]) + '′' : nm(c, n)}</text><circle cx="${x - 8}" cy="${y}" r="8"/><text class="v" x="${x - 8}" y="${y + 4}">0</text></g>`; });
  const lamp = (n, x, y, up) => `<g class="lamp" data-out="${n}"><circle cx="${x}" cy="${y}" r="8"/><text class="v" x="${x}" y="${y + 4}">0</text><text x="${up ? x : x + 14}" y="${up ? y - 13 : y + 5}" class="b" text-anchor="${up ? 'middle' : 'start'}">${nm(c, n)}</text></g>`;
  c.out.forEach(n => s += c.up[n] ? lamp(n, L.ux[n] * U, 4 * U - 8, 1) : lamp(n, L.outX * U + 8, L.oy[n] * U));
  for (const n in c.labels) { const nt = L.nets.find(k => k.n === n); if (!nt) throw new Error('circuit: label for unknown net ' + n); const p = L.pos[n]; s += `<text class="nl" text-anchor="start" x="${p.x * U + 11}" y="${p.y * U - 6}">${esc(c.labels[n])}</text>`; }
  const side = c.out.filter(n => !c.up[n]), ups = c.out.length > side.length; const ys = [...c.g.map(g => g.y * U), ...c.in.map(n => L.pos[n].y * U - 12), ...(ups ? [2] : [])], ye = [...c.g.map(g => (g.y + g.h) * U + (g.pb.length && g.ins.slice(g.pi.length).some(t => isK(t) || stub(t)) ? 28 : 0)), ...c.in.map(n => L.pos[n].y * U + 12), ...side.map(n => L.oy[n] * U + 10)]; let y0 = Math.min(...ys), y1 = Math.max(...ye), xr = Math.max(...c.g.map(g => (g.x + g.w) * U), ...xs); L.nets.forEach(n => { for (const q in n.inc) { const y = ((+q / L.W) | 0) * U; y0 = Math.min(y0, y); y1 = Math.max(y1, y); xr = Math.max(xr, (+q % L.W) * U); } }); y0 -= 14; y1 += 12;
  const long = (a, m) => Math.max(m, ...a.map(n => nm(c, n).length * 9)); const vx = (c.in.length ? L.pos[c.in[0]].x * U - 29 - long(c.in, 27) : 0); const VW = Math.ceil(Math.max(side.length ? L.outX * U + 26 + long(side, 48) : 0, xr + 14) - vx), VH = Math.ceil(y1 - y0);
  return { W: VW, H: VH, svg: `<svg text-anchor="middle" class="d ckt" viewBox="${vx} ${f1(y0)} ${VW} ${VH}" style="--w:${VW}px" role="${c.static ? 'img' : 'group'}" aria-label="${c.seq ? 'Sequential' : 'Logic'} circuit">${s}</svg>` };
}

/* DIP-14 pin-out with the gates drawn inside. hl: {pin: cssColour} */
const IC = { 7400: ['NAND', 'Quad 2-input NAND'], 7402: ['NOR', 'Quad 2-input NOR'], 7404: ['NOT', 'Hex inverter (NOT)'], 7408: ['AND', 'Quad 2-input AND'], 7432: ['OR', 'Quad 2-input OR'], 7486: ['XOR', 'Quad 2-input XOR'] };
const icPins = t => { t = +t; if (t === 7404) return ['1A', '1Y', '2A', '2Y', '3A', '3Y', 'GND', '4Y', '4A', '5Y', '5A', '6Y', '6A', '+5V']; if (t === 7402) return ['1Y', '1A', '1B', '2Y', '2A', '2B', 'GND', '3A', '3B', '3Y', '4A', '4B', '4Y', '+5V']; return ['1A', '1B', '1Y', '2A', '2B', '2Y', 'GND', '3Y', '3A', '3B', '4Y', '4A', '4B', '+5V']; };
const icGates = t => { t = +t; const n = icPins(t), at = s => n.indexOf(s) + 1; const o = []; for (let i = 1; i <= (t === 7404 ? 6 : 4); i++) o.push(t === 7404 ? { a: at(i + 'A'), y: at(i + 'Y') } : { a: at(i + 'A'), b: at(i + 'B'), y: at(i + 'Y') }); return o; };
function icSVG(t, hl = {}) {
  const P = 46, X = 40, T = 46, H = 128, W = X * 2 + 6 * P + 4, B = T + H, ty = IC[t][0], N = icPins(t); const px = k => X + 2 + (k <= 7 ? k - 1 : 14 - k) * P, top = k => k > 7; let s = `<rect x="${X - 22}" y="${T}" width="${6 * P + 48}" height="${H}" rx="6" style="fill:var(--soft);stroke:var(--fg);stroke-width:1.6"/><path d="M${X - 22} ${T + H / 2 - 11}a11 11 0 0 1 0 22" style="fill:var(--bg);stroke:var(--fg);stroke-width:1.6"/>`;
  N.forEach((n, i) => { const k = i + 1, x = px(k), u = top(k), c = hl[k]; s += `<g data-pin-no="${k}"><rect x="${x - 7}" y="${u ? T - 13 : B}" width="14" height="13" style="fill:${c || 'var(--bg)'};stroke:var(--fg);stroke-width:1.4"/><text class="pn" x="${x}" y="${u ? T + 14 : B - 6}">${k}</text><text class="${k === 7 || k === 14 ? 'b' : ''}" style="font-size:13px" x="${x}" y="${u ? T - 20 : B + 29}">${n}</text></g>`; });
  const shp = (x, y, d) => { const h = 11, w = ty === 'NOT' ? 18 : 24, inv = /^N|XN/.test(ty); let p = ty === 'NOT' ? `M0 ${-h + 1}L${w} 0L0 ${h - 1}Z` : /AND/.test(ty) ? `M0 ${-h}H${w - h}A${h} ${h} 0 0 1 ${w - h} ${h}H0Z` : `M-1 ${-h}H7Q${w - 6} ${-h} ${w} 0Q${w - 6} ${h} 7 ${h}H-1Q6 0 -1 ${-h}Z`; return `<g transform="translate(${x} ${y}) scale(${d} 1)"><path class="gb" d="${p}"/>${ty === 'XOR' ? `<path class="ln" d="M-5.500 ${-h}Q1.500 0 -5.500 ${h}"/>` : ''}${inv ? `<circle class="gb" cx="${w + 3}" cy="0" r="3"/>` : ''}</g>`; };
  icGates(t).forEach(g => { const u = top(g.y), sg = u ? 1 : -1, e = u ? T + 20 : B - 20, cy = u ? T + 38 : B - 38; if (!g.b) { const a = px(g.a), y = px(g.y), d = y > a ? 1 : -1, gx = (a + y) / 2 - 11 * d; s += `<path class="ln" d="M${a} ${e}V${cy}H${gx}M${gx + 24 * d} ${cy}H${y}V${e}"/>` + shp(gx, cy, d); return; }
    const y = px(g.y), far = Math.abs(px(g.a) - y) > Math.abs(px(g.b) - y) ? g.a : g.b, near = far === g.a ? g.b : g.a, d = y > px(near) ? 1 : -1; const gx = px(near) + 9 * d; const inn = cy + sg * -5, out = cy + sg * 5; const w = /^N/.test(ty) ? 30 : 24; s += `<path class="ln" d="M${px(near)} ${e}V${inn}H${gx + 3 * d}M${px(far)} ${e}V${out}H${gx + 3 * d}M${gx + w * d} ${cy}H${y}V${e}"/>` + shp(gx, cy, d); });
  s += `<text class="b" x="${X + 3 * P + 2}" y="${T + H / 2 + 5}">${t}</text>`; return { W, H: B + 38, svg: `<svg text-anchor="middle" class="d ckt ic" viewBox="0 0 ${W} ${B + 38}" style="--w:${W}px" role="img" aria-label="${t} ${IC[t][1]} pin-out: ${N.map((n, i) => (i + 1) + ' ' + n).join(', ')}">${s}</svg>` };
}

G.Logic = { IC, icPins, icGates, icSVG, parse, ev, varsOf, asg, minterms, minimize, term, sterm, sop, pos, kmapSVG, parseCircuit, simulate, machine, verifyCircuit, circuitSVG, ffNext, nice, esc, cells, base };
if (typeof module !== 'undefined') module.exports = G.Logic;
if (typeof document === 'undefined') return;

/* ---- browser: live circuits ---- */
function attach(fig) {
  if (fig._ck) return; fig._ck = 1; const c = JSON.parse(fig.dataset.ckt); const v = {}, V = base(c); V.forEach(n => v[n] = (c.init && c.init[c.in.indexOf(n)]) || 0); const seen = {}; const M = c.seq ? machine(c) : null; let count = 0, timer = 0, now, play, prevK = 0; if (M) M.reset(v);
  const paint = () => { const n = M ? M.n : simulate(c, v); fig.querySelectorAll('.w[data-n]').forEach(w => w.classList.toggle('on', !!n[w.dataset.n])); fig.querySelectorAll('.sw').forEach(w => { const b = n[w.dataset.in]; w.classList.toggle('on', !!b); w.setAttribute('aria-checked', !!b); w.querySelector('.v').textContent = b; }); fig.querySelectorAll('.lamp').forEach(w => { const b = n[w.dataset.out]; w.classList.toggle('on', !!b); w.querySelector('.v').textContent = b; });
    const idx = V.reduce((a, k) => a * 2 + v[k], 0); fig.querySelectorAll('.rec tbody tr').forEach((r, i) => { r.classList.toggle('cur', i === idx); if (i === idx && !seen[i]) { seen[i] = 1; r.querySelectorAll('[data-o]').forEach(td => td.textContent = n[td.dataset.o]); } }); const d = fig.querySelector('.rec-n'); if (d) d.textContent = Object.keys(seen).length + ' of ' + (1 << V.length) + ' rows recorded';
    if (now) { const say = (c.say || []).find(([e]) => e === '!' ? M && !M.stable : ev(parse(e, Object.keys(n)), n)); let h = ''; if (c.clk) h += `Pulse ${count}`; if (c.read) { const b = c.read.map(k => n[k]).join(''); h += `${h ? ' · ' : ''}${c.read.map(k => nm(c, k)).join('')} = <b>${b}</b>${c.dec ? ' = ' + parseInt(b, 2) : ''}`; } if (say) h += `${h ? ' · ' : ''}${esc(say[1])}`; now.innerHTML = h; } };
  const put = (k, x) => { v[k] = x; if (M) M.set({ [k]: x }); if (k === c.clk) { if (x && !prevK) count++; prevK = x; } paint(); };
  const tog = g => put(g.dataset.base, v[g.dataset.base] ^ 1); fig.querySelectorAll('.sw').forEach(g => { g.addEventListener('click', () => { if (g.dataset.in === c.clk) stop(); tog(g); }); g.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tog(g); } }); });
  const stop = () => { clearInterval(timer); timer = 0; if (play) { play.textContent = 'Play'; play.setAttribute('aria-pressed', false); } };
  if (M || (c.say || []).length || c.read) { const bar = document.createElement('div'); bar.className = 'step-bar'; const B = (t, f, k) => { const x = document.createElement('button'); x.className = 'chip sm' + (k || ''); x.textContent = t; x.onclick = f; bar.append(x); return x; }; let busy = 0; const pulse = () => { if (busy) return; busy = 1; if (v[c.clk]) put(c.clk, 0); put(c.clk, 1); setTimeout(() => { put(c.clk, 0); busy = 0; }, 260); };
    if (c.clk) { B('Clock pulse', () => { stop(); pulse(); }, ' on'); play = B('Play', () => { if (timer) return stop(); play.textContent = 'Pause'; play.setAttribute('aria-pressed', true); pulse(); timer = setInterval(() => { if (!document.contains(fig)) return stop(); pulse(); }, 1000); }); B('Reset', () => { stop(); setTimeout(() => { V.forEach(n => v[n] = (c.init && c.init[c.in.indexOf(n)]) || 0); count = 0; prevK = 0; M.reset(v); paint(); }, busy ? 300 : 0); }); }
    now = document.createElement('span'); now.className = 'now'; now.setAttribute('aria-live', 'polite'); bar.append(now); const sc = fig.querySelector('.scroll'); sc ? sc.after(bar) : fig.append(bar); }
  fig._set = o => { Object.assign(v, o); if (M) M.set(o); paint(); }; paint();
}
G.Logic.attach = attach; const init = r => r.querySelectorAll('[data-ckt]').forEach(attach); G.Logic.init = init;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(document)); else init(document);
})(typeof window !== 'undefined' ? window : globalThis);
