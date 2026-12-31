/* Finite automata: parse a small text format, draw it as SVG, run strings on it. Works in Node (build) and the browser. */
(function (G) {
'use strict';
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const nice = s => s.replace(/^([a-zA-Z])(\d+)$/, (m, a, b) => a + [...b].map(d => SUB[+d]).join(''));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f1 = n => (Math.round(n * 10) / 10).toString();

function opts(t) { const o = {}; (t || '').trim().split(/\s+/).filter(Boolean).forEach(k => { const [a, b] = k.split('='); o[a] = b === undefined ? true : (isNaN(+b) ? b : +b); }); return o; }

function parse(src) {
  const m = { states: {}, order: [], edges: [], accept: [], start: null, ux: 104, uy: 92, run: [], checks: [], trap: [], cap: '', norun: false };
  for (let line of src.split('\n')) {
    line = line.trim(); if (!line || line.startsWith('//')) continue; let k;
    if ((k = line.match(/^start\s+(\S+)(?:\s+(left|up|down|right))?$/))) { m.start = k[1]; m.sdir = k[2] || 'left'; }
    else if ((k = line.match(/^accept\s+(.+)$/))) m.accept = k[1].trim().split(/\s+/);
    else if ((k = line.match(/^trap\s+(.+)$/))) m.trap = k[1].trim().split(/\s+/);
    else if ((k = line.match(/^grid\s+(\d+)\s+(\d+)$/))) { m.ux = +k[1]; m.uy = +k[2]; }
    else if ((k = line.match(/^cap\s+(.+)$/))) m.cap = k[1];
    else if ((k = line.match(/^run\s+(.+)$/))) m.run = k[1].trim().split(/\s+/).map(s => s === 'ε' ? '' : s);
    else if (line === 'norun') m.norun = true;
    else if ((k = line.match(/^tokens\s+(.+)$/))) m.tok = k[1].trim().split(/\s+/);
    else if ((k = line.match(/^(yes|no)\s+(.+)$/))) (m.tests = m.tests || []).push([k[1] === 'yes', k[2].trim().split(/\s+/)]);
    else if ((k = line.match(/^check\s+(\S+)\s+(\d+)\s*:\s*(.+)$/))) m.checks.push({ abc: [...k[1]], len: +k[2], fn: k[3] });
    else if ((k = line.match(/^same\s+(\S+)\s+(\d+)\s*:\s*(.+)$/))) m.checks.push({ abc: [...k[1]], len: +k[2], re: k[3].trim() });
    else if ((k = line.match(/^(\S+)\s*@\s*(-?[\d.]+)[ ,]+(-?[\d.]+)(?:\s+"([^"]*)")?$/))) { m.states[k[1]] = { n: k[1], x: +k[2], y: +k[3], label: k[4] }; m.order.push(k[1]); }
    else if ((k = line.match(/^(\S+)\s*->\s*(\S+)\s*:\s*([^|]+?)\s*(?:\|(.*))?$/))) m.edges.push(Object.assign({ from: k[1], to: k[2], label: k[3].trim() }, opts(k[4])));
    else throw new Error('fa: cannot read line "' + line + '"');
  }
  for (const e of m.edges) for (const s of [e.from, e.to]) if (!m.states[s]) throw new Error('fa: unknown state ' + s);
  if (m.start && !m.states[m.start]) throw new Error('fa: unknown start ' + m.start);
  for (const a of m.accept.concat(m.trap)) if (!m.states[a]) throw new Error('fa: unknown accept/trap ' + a);
  return m;
}

/* ---- symbols ---- */
function symset(label) {
  const out = []; let other = false, eps = false;
  for (let t of label.split(',')) {
    t = t.trim(); let k;
    if (t === 'ε') eps = true; else if (t === 'other') other = true;
    else if ((k = t.match(/^(.)[-–](.)$/))) { for (let c = k[1].charCodeAt(0); c <= k[2].charCodeAt(0); c++) out.push(String.fromCharCode(c)); }
    else out.push(t);
  }
  return { set: new Set(out), other, eps };
}
function compile(e) { return e.map(([a, l, b]) => ({ a, b, l, ...symset(l) })); }
function closure(M, S) { const out = new Set(S), q = [...S]; while (q.length) { const s = q.pop(); for (const t of M) if (t.eps && t.a === s && !out.has(t.b)) { out.add(t.b); q.push(t.b); } } return out; }
function move(M, S, c) {
  const to = new Set(), used = [];
  for (const s of S) { let hit = false; for (const t of M) if (t.a === s && t.set.has(c)) { to.add(t.b); used.push(t); hit = true; } if (!hit) for (const t of M) if (t.a === s && t.other) { to.add(t.b); used.push(t); } }
  return { to: closure(M, to), used };
}
function accepts(M, start, acc, w) { let S = closure(M, [start]); for (const c of w) S = move(M, S, c).to; return [...S].some(s => acc.includes(s)); }
function* words(abc, len) { let q = ['']; yield ''; for (let i = 0; i < len; i++) { const n = []; for (const w of q) for (const c of abc) { n.push(w + c); yield w + c; } q = n; } }
const cut = (w, tok) => tok ? w.split(/[^\w]+/).filter(Boolean) : w;
function* tokWords(tok, len) { let q = [[]]; yield []; for (let i = 0; i < len; i++) { const n = []; for (const w of q) for (const c of tok) { n.push([...w, c]); yield [...w, c]; } q = n; } }
function verify(m) {
  const M = compile(m.edges.map(e => [e.from, e.label, e.to]));
  for (const [want, L] of m.tests || []) for (const w of L) if (accepts(M, m.start, m.accept, cut(w === 'ε' ? '' : w, m.tok)) !== want) throw new Error(`fa test: "${w}" should be ${want ? 'accepted' : 'rejected'}`);
  for (const ck of m.checks) { const fn = ck.re ? reAccepts(ck.re) : (0, eval)('(' + (ck.fn.includes('=>') ? ck.fn : 'w=>(' + ck.fn + ')') + ')'); for (const w of m.tok ? tokWords(m.tok, ck.len) : words(ck.abc, ck.len)) { const got = accepts(M, m.start, m.accept, w), want = !!fn(w); if (got !== want) throw new Error(`fa check failed on "${w}": machine ${got}, rule ${want}  [${ck.fn || ck.re}]`); } }
}
/* every state must have exactly one move per symbol */
function isDFA(m, abc) { const M = compile(m.edges.map(e => [e.from, e.label, e.to])); for (const s of m.order) for (const c of abc) { const r = move(M, [s], c); if (r.to.size !== 1 || M.some(t => t.eps)) return `${s} on ${c}: ${r.to.size} moves`; } return true; }

/* ---- drawing ---- */
function head(x, y, dx, dy) { const L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, a = 9, b = 4; const bx = x - ux * a, by = y - uy * a; return `<path class="ah" d="M${f1(x)} ${f1(y)}L${f1(bx - uy * b)} ${f1(by + ux * b)}L${f1(bx + uy * b)} ${f1(by - ux * b)}Z"/>`; }
function tw(s, px) { let w = 0; for (const c of s) w += /[il.,:;'|()\[\]{} ]/.test(c) ? .32 : /[A-ZΣMW]/.test(c) ? .68 : /[₀-₉]/.test(c) ? .42 : .57; return w * px; }

function svg(m, o) {
  o = o || {}; const S = {}; let bx = [1e9, 1e9, -1e9, -1e9];
  const grow = (x, y) => { bx[0] = Math.min(bx[0], x); bx[1] = Math.min(bx[1], y); bx[2] = Math.max(bx[2], x); bx[3] = Math.max(bx[3], y); };
  for (const n of m.order) { const s = m.states[n], lab = s.label !== undefined ? s.label : nice(n); const w = tw(lab, 14); const rx = Math.max(21, w / 2 + 11), ry = rx > 30 ? 19 : rx; S[n] = { n, lab, X: s.x * m.ux, Y: s.y * m.uy, rx, ry: Math.min(ry, 24) }; grow(S[n].X - rx, S[n].Y - S[n].ry); grow(S[n].X + rx, S[n].Y + S[n].ry); }
  const at = (s, dx, dy, pad) => { const L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, t = 1 / Math.sqrt((ux / s.rx) ** 2 + (uy / s.ry) ** 2); return [s.X + ux * (t + pad), s.Y + uy * (t + pad)]; };
  let E = '';
  m.edges.forEach((e, i) => {
    const a = S[e.from], b = S[e.to]; let d, hd, lx, ly, anc = 'middle';
    const lab = e.hide ? '' : e.show || e.label, LL = m.multi ? lab.split(/\s*;\s*/) : [lab], up = (LL.length - 1) * 8.5, lw = Math.max(...LL.map(s => tw(s, 13)));
    if (e.from === e.to) {
      const dir = e.loop || 'up', V = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir], sp = .55, h = 34;
      const ang = Math.atan2(V[1], V[0]); const p = at(a, Math.cos(ang - sp), Math.sin(ang - sp), 0), q = at(a, Math.cos(ang + sp), Math.sin(ang + sp), 1.5);
      const wide = 9, nx = -V[1], ny = V[0];
      const c1 = [p[0] + V[0] * h - nx * wide, p[1] + V[1] * h - ny * wide], c2 = [q[0] + V[0] * h + nx * wide, q[1] + V[1] * h + ny * wide];
      d = `M${f1(p[0])} ${f1(p[1])}C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(q[0])} ${f1(q[1])}`; hd = head(q[0], q[1], q[0] - c2[0], q[1] - c2[1]);
      const R = V[0] ? a.rx : a.ry; lx = a.X + V[0] * (R + h * .78 + 7 + (V[0] ? lw / 2 - 2 : 0)); ly = a.Y + V[1] * (R + h * .78 + 8 + up);
    } else {
      const dx = b.X - a.X, dy = b.Y - a.Y, L = Math.hypot(dx, dy); const rev = m.edges.some(r => r.from === e.to && r.to === e.from);
      const c = e.c !== undefined ? e.c : (rev ? .15 : 0), nx = dy / L, ny = -dx / L; const side = e.side || (c < 0 ? -1 : 1);
      const mx = (a.X + b.X) / 2 + nx * c * L * 2, my = (a.Y + b.Y) / 2 + ny * c * L * 2;
      const p = at(a, mx - a.X, my - a.Y, 0), q = at(b, mx - b.X, my - b.Y, 1.5); const t = e.t === undefined ? .5 : e.t;
      d = c ? `M${f1(p[0])} ${f1(p[1])}Q${f1(mx)} ${f1(my)} ${f1(q[0])} ${f1(q[1])}` : `M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}`;
      hd = head(q[0], q[1], q[0] - mx + (c ? 0 : dx), q[1] - my + (c ? 0 : dy)); if (!c) hd = head(q[0], q[1], dx, dy);
      const X = (1 - t) ** 2 * p[0] + 2 * t * (1 - t) * mx + t * t * q[0], Y = (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * my + t * t * q[1];
      const half = Math.abs(nx) * (lw / 2 + 2), far = Math.abs(nx) * lw / 2 + Math.abs(ny) * (7.5 + up) + (e.c ? 8 : 4.5); lx = X + nx * side * (m.multi ? far : 10 + half); ly = Y + ny * side * (m.multi ? far : 11);
    }
    lx += e.lx || 0; ly += e.ly || 0; grow(lx - lw / 2 - 3, ly - 9 - up); grow(lx + lw / 2 + 3, ly + 8 + up);
    const nums = d.match(/-?[\d.]+/g).map(Number); for (let j = 0; j < nums.length; j += 2) if (e.from !== e.to) { /* control points overshoot; half of it is the real extent */ if (nums.length === 6 && j === 2) grow((nums[0] + 2 * nums[2] + nums[4]) / 4, (nums[1] + 2 * nums[3] + nums[5]) / 4); else grow(nums[j], nums[j + 1]); }
    E += `<g class="e${e.hl ? ' hl' : ''}${e.dim ? ' dim' : ''}" data-i="${i}"><path class="ln" d="${d}"/>${hd}${LL.map((t, j) => `<text x="${f1(lx)}" y="${f1(ly + 4.5 - up + j * 17)}" class="el"${m.multi ? ` data-l="${j}"` : ''}>${esc(t)}</text>`).join('')}</g>`;
  });
  let st = '';
  if (m.start) { const s = S[m.start], v = { left: [-1, 0], up: [0, -1], down: [0, 1], right: [1, 0] }[m.sdir]; const R = v[0] ? s.rx : s.ry, x1 = s.X + v[0] * (R + 30), y1 = s.Y + v[1] * (R + 30), x2 = s.X + v[0] * (R + 2), y2 = s.Y + v[1] * (R + 2); st = `<g class="e st"><path class="ln" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>${head(x2, y2, -v[0], -v[1])}</g>`; grow(x1, y1); }
  let N = '';
  for (const n of m.order) { const s = S[n], ac = m.accept.includes(n); N += `<g class="s${ac ? ' ac' : ''}${m.trap.includes(n) ? ' tr' : ''}" data-s="${esc(n)}"><ellipse cx="${f1(s.X)}" cy="${f1(s.Y)}" rx="${f1(s.rx)}" ry="${f1(s.ry)}"/>${ac ? `<ellipse class="in" cx="${f1(s.X)}" cy="${f1(s.Y)}" rx="${f1(s.rx - 4)}" ry="${f1(s.ry - 4)}"/>` : ''}<text x="${f1(s.X)}" y="${f1(s.Y + 5)}">${esc(s.lab)}</text></g>`; }
  const p = 8, W = Math.ceil(bx[2] - bx[0] + 2 * p), H = Math.ceil(bx[3] - bx[1] + 2 * p);
  return { W, H, svg: `<svg text-anchor="middle" class="d fa-svg" viewBox="${f1(bx[0] - p)} ${f1(bx[1] - p)} ${W} ${H}" style="--w:${W}px" role="img" aria-label="${esc(o.alt || 'State diagram')}">${st}${E}${N}</svg>` };
}

/* ---- regular expressions: Thompson construction with automatic layout ---- */
function parseRE(src) {
  const s = src.replace(/\s+/g, ''); let i = 0;
  const U = () => { let a = C(); while (s[i] === '+' || s[i] === '|') { i++; a = { t: 'u', a, b: C() }; } return a; };
  const C = () => { let a = K(); while (i < s.length && !'+|)'.includes(s[i])) a = { t: 'c', a, b: K() }; return a; };
  const K = () => { let a = A(); while (s[i] === '*') { i++; a = { t: 's', a }; } return a; };
  const A = () => { if (s[i] === '(') { i++; const a = U(); if (s[i] !== ')') throw new Error('re: missing )'); i++; return a; } const c = s[i++]; if (!c || ')*+|'.includes(c)) throw new Error('re: unexpected "' + c + '"'); return { t: 'l', c }; };
  const r = U(); if (i < s.length) throw new Error('re: unexpected "' + s[i] + '"'); return r;
}
function thompson(src) {
  let id = 0; const st = [], ed = []; const N = (x, y) => { const s = { id: id++, x, y }; st.push(s); return s; };
  const size = n => { if (n.w) return n; if (n.t === 'l') { n.w = 1; n.u = .45; n.d = .45; } else if (n.t === 'c') { size(n.a); size(n.b); n.w = n.a.w + n.b.w; n.u = Math.max(n.a.u, n.b.u); n.d = Math.max(n.a.d, n.b.d); } else if (n.t === 'u') { size(n.a); size(n.b); n.w = Math.max(n.a.w, n.b.w) + 2; const h = n.a.u + n.a.d + n.b.u + n.b.d; n.u = h / 2; n.d = h / 2; } else { size(n.a); n.w = n.a.w + 2; n.hu = n.a.u + .12; n.hd = n.a.d + .12; /* the two arcs must clear every inner state */ for (const [x, y] of rel(n.a)) { const t = x / n.a.w, v = (x + 1) / n.w; if (y < -.2 && t > 0 && t < 1) n.hu = Math.max(n.hu, (.46 - y) / (4 * t * (1 - t))); if (y > .2) n.hd = Math.max(n.hd, (.46 + y) / (4 * v * (1 - v))); } n.u = n.hu + .38; n.d = n.hd + .38; } return n; };
  const sh = (L, dx, dy) => L.map(([x, y]) => [x + dx, y + dy]);
  const rel = n => { size(n); if (n.t === 'l') return [[0, 0], [1, 0]]; if (n.t === 'c') return [...rel(n.a), ...sh(rel(n.b), n.a.w, 0)]; if (n.t === 'u') { const W = n.w - 2; return [[0, 0], [n.w, 0], ...sh(rel(n.a), 1 + (W - n.a.w) / 2, n.a.u - n.u), ...sh(rel(n.b), 1 + (W - n.b.w) / 2, n.d - n.b.d)]; } return [[0, 0], [n.w, 0], ...sh(rel(n.a), 1, 0)]; };
  const E = (a, b, l, o) => ed.push(Object.assign({ from: a, to: b, label: l }, o));
  const put = (n, x, y, s, e) => { /* s,e = existing start/end nodes or null */
    if (n.t === 'l') { s = s || N(x, y); e = e || N(x + 1, y); E(s, e, n.c); return [s, e]; }
    if (n.t === 'c') { const [s1, m] = put(n.a, x, y, s, null); const [, e1] = put(n.b, x + n.a.w, y, m, e); return [s1, e1]; }
    if (n.t === 'u') { s = s || N(x, y); const ya = y - n.u + n.a.u, yb = y + n.d - n.b.d, W = n.w - 2; const [a1, a2] = put(n.a, x + 1 + (W - n.a.w) / 2, ya, null, null); const [b1, b2] = put(n.b, x + 1 + (W - n.b.w) / 2, yb, null, null); e = e || N(x + n.w, y); const up = y - ya > .8 ? -1 : 1; E(s, a1, 'ε', { side: up, t: up > 0 ? .58 : .5 }); E(s, b1, 'ε', { side: -1 }); E(a2, e, 'ε', { side: up, t: up > 0 ? .42 : .5 }); E(b2, e, 'ε', { side: -1 }); return [s, e]; }
    s = s || N(x, y); const [a1, a2] = put(n.a, x + 1, y, null, null); e = e || N(x + n.w, y); E(s, a1, 'ε'); E(a2, e, 'ε'); E(a2, a1, 'ε', { arc: -n.hu }); E(s, e, 'ε', { arc: n.hd }); return [s, e];
  };
  const t = size(parseRE(src)); const [s, e] = put(t, 0, 0, null, null);
  return { st, ed, s, e };
}
function reModel(src, prefix) {
  const T = thompson(src); const ord = [...T.st].sort((a, b) => a.x - b.x || a.y - b.y); const nm = new Map(); ord.forEach((s, i) => nm.set(s, (prefix || 'q') + i));
  const m = { states: {}, order: [], edges: [], accept: [nm.get(T.e)], start: nm.get(T.s), sdir: 'left', ux: 74, uy: 74, run: [], checks: [], trap: [], cap: '' };
  for (const s of ord) { const n = nm.get(s); m.states[n] = { n, x: s.x, y: s.y }; m.order.push(n); }
  for (const e of T.ed) { const o = { from: nm.get(e.from), to: nm.get(e.to), label: e.label }; if (e.side) o.side = e.side; if (e.t) o.t = e.t; if (e.arc) { const L = Math.abs(e.to.x - e.from.x) * m.ux || 1; const h = e.arc * m.uy; /* arc<0 above */ const dir = e.to.x > e.from.x ? 1 : -1; o.c = -h * dir / L; o.side = o.c < 0 ? -1 : 1; } else if (o.c === undefined) o.c = 0; m.edges.push(o); }
  return m;
}
function reAccepts(src) { const m = reModel(src); const M = compile(m.edges.map(e => [e.from, e.label, e.to])); return w => accepts(M, m.start, m.accept, w); }

/* ---- subset construction ---- */
function subset(nfa, start, acc, abc) {
  const key = S => [...S].sort().join(','); const s0 = [start]; const seen = new Map([[key(s0), s0]]), q = [s0], rows = [];
  while (q.length) { const S = q.shift(), row = { S, to: {} }; for (const c of abc) { const T = new Set(); for (const s of S) (nfa[s][c] || []).forEach(x => T.add(x)); const A = [...T].sort(); row.to[c] = A; if (!seen.has(key(A))) { seen.set(key(A), A); q.push(A); } } row.ac = S.some(s => acc.includes(s)); rows.push(row); }
  return rows;
}

/* ---- state elimination: arrows carry regular expressions ---- */
const topU = r => { let d = 0; for (const c of r) { if (c === '(') d++; else if (c === ')') d--; else if (c === '+' && !d) return true; } return false; };
const R = {
  P: r => topU(r) ? `(${r})` : r,
  U: (a, b) => a === '∅' ? b : b === '∅' || a === b ? a : a + '+' + b,
  C: (a, b) => a === '∅' || b === '∅' ? '∅' : a === 'ε' ? b : b === 'ε' ? a : R.P(a) + R.P(b),
  K: r => r === '∅' || r === 'ε' ? 'ε' : r.length === 1 ? r + '*' : `(${r})*`
};
/* o = { start, accept:[], order:[], edges:[[from,label,to]] } -> GNFA with new states s and f */
function gnfa(o) { const g = { order: ['s', ...o.order, 'f'], e: {} }; const add = (a, b, r) => { const k = a + '>' + b; g.e[k] = R.U(g.e[k] || '∅', r); }; add('s', o.start, 'ε'); o.edges.forEach(([a, l, b]) => add(a, b, l.split(',').join('+'))); o.accept.forEach(a => add(a, 'f', 'ε')); return g; }
function rip(g, x) {
  const at = (a, b) => g.e[a + '>' + b] || '∅'; const n = { order: g.order.filter(v => v !== x), e: {} }, log = []; const loop = at(x, x);
  for (const i of n.order) for (const j of n.order) { if (i === 'f' || j === 's') continue; const r1 = at(i, x), r3 = at(x, j), r4 = at(i, j); let v = r4; if (r1 !== '∅' && r3 !== '∅') { v = R.U(R.C(R.C(r1, R.K(loop)), r3), r4); log.push({ i, j, r1, r2: loop, r3, r4, v }); } if (v !== '∅') n.e[i + '>' + j] = v; }
  n.log = log; return n;
}
function gnfaModel(g, names) {
  const L = g.order, X = {}; let x = 0; const at = (a, b) => g.e[a + '>' + b]; const E = [];
  L.forEach((n, i) => { if (i) { const w = Math.max(tw(at(L[i - 1], n) || '', 13), tw(at(n, L[i - 1]) || '', 13)); x += Math.max(98, w + 62); } X[n] = x; });
  for (const k in g.e) { const [a, b] = k.split('>'); const o = { from: a, to: b, label: g.e[k] }; if (a !== b) { const d = L.indexOf(b) - L.indexOf(a), W = Math.abs(X[b] - X[a]); const both = !!at(b, a); const over = d > 0 ? L.slice(L.indexOf(a) + 1, L.indexOf(b)).some(n => at(n, n)) : false; const h = Math.abs(d) === 1 ? (both ? 22 : 0) : d > 0 ? (over ? 92 : 52) + 26 * (d - 2) : 52 + 26 * (-d - 2); o.c = h / W; } else o.loop = 'up'; E.push(o); }
  const m = { states: {}, order: L.slice(), edges: E, accept: ['f'], start: 's', sdir: 'left', ux: 1, uy: 1, run: [], checks: [], trap: [], cap: '' }; L.forEach(n => { m.states[n] = { n, x: X[n], y: 0, label: names && names[n] }; }); return m;
}

G.FA = { gnfa, rip, gnfaModel, star: R.K, parse, svg, verify, isDFA, compile, closure, move, accepts, words, reModel, reAccepts, parseRE, subset, nice, esc, tw };
if (typeof module !== 'undefined') module.exports = G.FA;

/* ---- browser: run strings on any figure ---- */
if (typeof document === 'undefined') return;
const $ = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
function attach(fig) {
  if (fig._fa) return; fig._fa = 1; const D = JSON.parse(fig.dataset.fa); const M = compile(D.e); const box = $('div', 'fa-run');
  const inp = $('input'); inp.type = 'text'; inp.value = D.r[0] || ''; inp.autocapitalize = 'off'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', 'Input string'); inp.placeholder = 'ε';
  const go = $('button', 'chip on', 'Run'), step = $('button', 'chip', 'Step'); const chips = $('span', 'fa-ex'); D.r.forEach(w => { const b = $('button', 'chip sm', w === '' ? 'ε' : esc(w)); b.onclick = () => { inp.value = w; start(true); }; chips.append(b); });
  const tape = $('div', 'fa-tape'); tape.setAttribute('aria-live', 'polite'); const row = $('div', 'row'); row.append(inp, go, step); if (D.r.length) row.append(chips); box.append(row, tape); fig.querySelector('.scroll').after(box);
  const svgE = fig.querySelector('svg'); let S, i, w, tm, hist;
  const paint = (used) => { svgE.querySelectorAll('.s').forEach(g => g.classList.toggle('cur', S.has(g.dataset.s))); svgE.querySelectorAll('.e[data-i]').forEach(g => g.classList.toggle('cur', !!(used && used.some(u => M.indexOf(u) === +g.dataset.i)))); };
  const show = (S) => S.size === 0 ? '∅' : S.size === 1 && !D.n ? nice([...S][0]) : '{' + [...S].map(nice).join(', ') + '}';
  const lab = n => { const g = [...svgE.querySelectorAll('.s')].find(g => g.dataset.s === n); return g ? g.querySelector('text').textContent : n; };
  const showL = S => S.size === 0 ? '∅' : S.size === 1 && !D.n ? lab([...S][0]) : '{' + [...S].map(lab).join(', ') + '}';
  const tapeHTML = () => { let h = '<span class="t">' + [...w].map((c, j) => `<b class="${j < i ? 'd' : j === i ? 'c' : ''}">${esc(c)}</b>`).join('') + (w.length ? '' : '<b>ε</b>') + '</span>'; h += `<span class="p">${hist.map(esc).join(' <i>→</i> ')}</span>`; if (i >= w.length) { const hit = [...S].filter(s => D.a.includes(s)); h += hit.length ? `<span class="ok">Accepted</span>` : `<span class="no">Rejected</span>`; } tape.innerHTML = h; };
  const start = auto => { clearTimeout(tm); w = inp.value.trim(); if (w === 'ε') w = ''; if (D.k) w = cut(w, D.k); i = 0; S = closure(M, [D.s]); hist = [showL(S)]; paint(); tapeHTML(); if (auto) tm = setTimeout(tick, 450); };
  const tick = () => { if (i >= w.length) return; const r = move(M, S, w[i]); S = r.to; i++; hist.push(showL(S)); paint(r.used); tapeHTML(); if (i < w.length) tm = setTimeout(tick, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 620); };
  go.onclick = () => start(true); inp.onkeydown = e => { if (e.key === 'Enter') start(true); };
  step.onclick = () => { clearTimeout(tm); if (w === undefined || i >= w.length || (D.k ? cut(inp.value, D.k).join() !== w.join() : inp.value.trim().replace('ε', '') !== w)) start(false); else { const r = move(M, S, w[i]); S = r.to; i++; hist.push(showL(S)); paint(r.used); tapeHTML(); } };
}
G.FA.attach = attach;
const init = r => r.querySelectorAll('[data-fa]').forEach(attach);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(document)); else init(document);
G.FA.init = init;
})(typeof window !== 'undefined' ? window : globalThis);
