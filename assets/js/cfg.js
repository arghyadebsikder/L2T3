/* Context-free grammars: reading, parse trees, derivations, simplification, Chomsky normal form, CYK. Node (build) + browser (simulations). */
(function (G) {
'use strict';
const f1 = n => (Math.round(n * 10) / 10).toString(), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const E = 'ε', C = {}; C.EPS = E;
const SUB = s => s.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]); C.nice = (s, V) => /^[A-Z][A-Za-z]*\d+$/.test(s) && (!V || V.includes(s)) ? s.replace(/\d+$/, SUB) : s;

/* "S -> aSb | ε". One letter = one symbol. Names of variables may be longer (X1, ID). With words = true the right side is split at spaces. A leading + marks a new alternative, a leading - a removed one. */
C.parse = (txt, o = {}) => {
  const L = txt.split('\n').map(l => l.trim()).filter(Boolean).map(l => { const k = l.match(/^(\S+)\s*(?:->|→|=>)\s*(.*)$/); if (!k) throw new Error('write rules like S -> aSb | ε (problem: "' + l + '")'); return [k[1], k[2]]; }); if (!L.length) throw new Error('no rules'); const V = [], P = {}, marks = {}; L.forEach(([a]) => { if (!V.includes(a)) { V.push(a); P[a] = []; marks[a] = []; } }); const long = V.filter(v => v.length > 1).sort((a, b) => b.length - a.length);
  const tok = s => { s = s.trim(); if (s === '' || s === E || s === 'λ' || s === 'eps') return []; if (o.words) return s.split(/\s+/); s = s.replace(/\s+/g, ''); const R = []; let i = 0; while (i < s.length) { const m = long.find(v => s.startsWith(v, i)); if (m) { R.push(m); i += m.length; } else { const c = String.fromCodePoint(s.codePointAt(i)); if (c === E) { i++; continue; } R.push(c); i += c.length; } } return R; };
  L.forEach(([a, r]) => r.split('|').forEach(x => { x = x.trim(); let m = ''; if (/^[+][^+]/.test(x) && o.marks) { m = '+'; x = x.slice(1); } else if (/^[-][^-]/.test(x) && o.marks) { m = '-'; x = x.slice(1); } const t = tok(x), k = t.join(' '); if (m !== '-' && P[a].some(q => q.join(' ') === k)) return; if (m !== '-') P[a].push(t); marks[a].push([m, t]); }));
  return { V, S: V[0], P, words: !!o.words, marks };
};
C.isV = (g, s) => g.V.includes(s);
C.terms = g => { const T = []; g.V.forEach(v => g.P[v].forEach(r => r.forEach(s => { if (!g.V.includes(s) && !T.includes(s)) T.push(s); }))); return T.sort(); };
C.show = (g, r) => r.length ? r.map(s => C.nice(s, g.V)).join(g.words ? ' ' : '') : E;
C.split = (g, w) => { if (Array.isArray(w)) return w; w = w.trim(); if (w === '' || w === E) return []; return g.words ? w.split(/\s+/) : [...w.replace(/\s+/g, '')]; };
C.text = g => g.V.map(v => `${C.nice(v, g.V)} → ${g.P[v].map(r => C.show(g, r)).join(' | ')}`).join('\n');

/* ---- which variable can make which part of w ---- */
function table(g, w) {
  const n = w.length, D = {}; g.V.forEach(v => { D[v] = new Uint8Array((n + 1) * (n + 1)); }); const at = (i, j) => i * (n + 1) + j; const seq = (r, k, i, j) => { if (k === r.length) return i === j; const s = r[k]; if (!D[s]) return i < j && w[i] === s && seq(r, k + 1, i + 1, j); for (let m = i; m <= j; m++) if (D[s][at(i, m)] && seq(r, k + 1, m, j)) return true; return false; };
  let ch = true; while (ch) { ch = false; for (let len = 0; len <= n; len++) for (let i = 0; i + len <= n; i++) for (const v of g.V) if (!D[v][at(i, i + len)] && g.P[v].some(r => seq(r, 0, i, i + len))) { D[v][at(i, i + len)] = 1; ch = true; } } return { has: (v, i, j) => !!D[v][at(i, j)], seq };
}
C.accepts = (g, w) => { w = C.split(g, w); return table(g, w).has(g.S, 0, w.length); };
/* parse trees of w, at most lim. Endless loops like S ⇒ S are left out. */
C.trees = (g, w, lim = 2) => {
  w = C.split(g, w); const D = table(g, w), n = w.length, busy = new Set(), memo = {}; let cut = 0; const T = (v, i, j) => { if (!D.has(v, i, j)) return []; const k = v + ' ' + i + ' ' + j; if (memo[k]) return memo[k]; if (busy.has(k)) { cut++; return []; } busy.add(k); const c0 = cut, out = []; for (const r of g.P[v]) { for (const c of Q(r, 0, i, j)) { out.push({ s: v, c: c.length ? c : [{ t: E }], r }); if (out.length >= lim) break; } if (out.length >= lim) break; } busy.delete(k); if (cut === c0) memo[k] = out; return out; };
  const Q = (r, k, i, j) => { if (k === r.length) return i === j ? [[]] : []; const s = r[k]; if (!g.V.includes(s)) return i < j && w[i] === s ? Q(r, k + 1, i + 1, j).map(x => [{ t: s }, ...x]) : []; const out = []; const last = k === r.length - 1; for (let m = last ? j : i; m <= j; m++) { if (!D.has(s, i, m)) continue; const rest = Q(r, k + 1, m, j); if (!rest.length) continue; for (const a of T(s, i, m)) for (const b of rest) { out.push([a, ...b]); if (out.length >= lim) return out; } } return out; };
  return T(g.S, 0, n);
};
/* number of parse trees; Infinity when a loop like S ⇒ S is possible */
C.count = (g, w) => { w = C.split(g, w); const D = table(g, w), memo = {}, busy = new Set(); const T = (v, i, j) => { if (!D.has(v, i, j)) return 0; const k = v + ' ' + i + ' ' + j; if (memo[k] !== undefined) return memo[k]; if (busy.has(k)) return Infinity; busy.add(k); let s = 0; for (const r of g.P[v]) if (D.seq(r, 0, i, j)) s += Q(r, 0, i, j); busy.delete(k); return memo[k] = s; }; const Q = (r, k, i, j) => { if (k === r.length) return i === j ? 1 : 0; const x = r[k]; if (!g.V.includes(x)) return i < j && w[i] === x ? Q(r, k + 1, i + 1, j) : 0; let s = 0; for (let m = i; m <= j; m++) if (D.has(x, i, m) && D.seq(r, k + 1, m, j)) s += T(x, i, m) * Q(r, k + 1, m, j); return s; }; return T(g.S, 0, w.length); };

/* ---- trees written as [S [A a] [B b]] ---- */
C.readTree = (g, s) => { const T = s.match(/\[|\]|[^\s\[\]]+/g) || []; let i = 0; const node = () => { if (T[i] !== '[') { const x = T[i++]; if (g.V.includes(x)) throw new Error(`tree: ${x} is a variable and needs its own [ ]`); return { t: x }; } i++; const v = T[i++]; if (!g.V.includes(v)) throw new Error('tree: unknown variable ' + v); const c = []; while (T[i] !== ']') { if (i >= T.length) throw new Error('tree: a ] is missing'); c.push(node()); } i++; const r = c.filter(x => x.t !== E).map(x => x.s || x.t); if (!g.P[v].some(p => p.join(' ') === r.join(' '))) throw new Error(`tree: there is no rule ${v} -> ${r.join(' ') || E}`); return { s: v, c: c.length ? c : [{ t: E }], r }; }; const t = node(); if (i < T.length) throw new Error('tree: text after the end: ' + T.slice(i).join(' ')); return t; };
C.yield = t => t.t !== undefined ? (t.t === E ? [] : [t.t]) : t.c.flatMap(C.yield);
C.key = t => t.t !== undefined ? t.t : `[${t.s} ${t.c.map(C.key).join(' ')}]`;
/* derivation steps from a tree: each step is the sentential form and the place of the variable that is replaced next */
C.derive = (t, right) => { let F = [t]; const out = []; while (true) { const ix = F.map((x, i) => x.s ? i : -1).filter(i => i >= 0), k = ix.length ? (right ? ix[ix.length - 1] : ix[0]) : -1; out.push({ form: F.map(x => x.s || x.t), at: k, node: k >= 0 ? F[k] : null }); if (k < 0) break; const c = F[k].c.filter(x => x.t !== E); F = [...F.slice(0, k), ...c, ...F.slice(k + 1)]; } return out; };

/* ---- drawing a tree ---- */
const tw = (s, p) => { let w = 0; for (const c of s) w += /[il.,:;'|()\[\]{} ]/.test(c) ? .34 : /[A-ZΣMW]/.test(c) ? .7 : /[₀-₉]/.test(c) ? .42 : .58; return w * p; };
C.treeSVG = (g, t, o = {}) => {
  const gap = o.gap || 12, vh = o.vh || 46, P = []; const size = n => { const l = n.t !== undefined ? n.t : C.nice(n.s, g.V); n.lw = Math.max(16, tw(l, 16) + 8); if (n.t !== undefined) { n.w = n.lw; return; } n.c.forEach(size); n.w = Math.max(n.lw, n.c.reduce((a, c) => a + c.w, 0) + gap * (n.c.length - 1)); }; size(t);
  const put = (n, x, d) => { n.d = d; if (n.t !== undefined) { n.x = x + n.w / 2; P.push(n); return; } const W = n.c.reduce((a, c) => a + c.w, 0) + gap * (n.c.length - 1); let q = x + (n.w - W) / 2; n.c.forEach(c => { put(c, q, d + 1); q += c.w + gap; }); n.x = (n.c[0].x + n.c[n.c.length - 1].x) / 2; P.push(n); }; put(t, 6, 0); const vis = o.vis || (() => true), D = Math.max(...P.filter(n => !o.crop || vis(n)).map(n => n.d)), Y = d => 16 + d * vh; let s = '', tx = '';
  P.forEach(n => { if (n.s && vis(n) && (!o.open || o.open(n))) n.c.forEach(c => { s += `<path class="ln" d="M${f1(n.x)} ${f1(Y(n.d) + 9)}L${f1(c.x)} ${f1(Y(c.d) - 11)}" style="stroke-width:1.3"/>`; }); }); P.forEach(n => { if (!vis(n)) return; const v = n.s !== undefined, cur = o.cur === n; if (cur) s += `<circle cx="${f1(n.x)}" cy="${f1(Y(n.d))}" r="14" style="fill:var(--acc-s);stroke:var(--acc);stroke-width:1.5"/>`; tx += `<text x="${f1(n.x)}" y="${f1(Y(n.d) + 5.500)}" style="font-size:16px;${v ? 'font-weight:600' : `fill:var(${n.t === E ? '--mute' : '--acc'});font-weight:600`}">${esc(v ? C.nice(n.s, g.V) : n.t)}</text>`; });
  const W = t.w + 12, H = Y(D) + 14 + (o.title ? 20 : 0); return { W, H, svg: `<svg text-anchor="middle" class="d" viewBox="0 ${o.title ? -20 : 0} ${f1(W)} ${f1(H)}" style="--w:${Math.round(W)}px" role="img" aria-label="${esc((o.title ? o.title + ': ' : '') + 'parse tree with the leaves ' + C.yield(t).join(' '))}">${o.title ? `<text class="b" x="${f1(W / 2)}" y="-6">${esc(o.title)}</text>` : ''}${s}${tx}</svg>` };
};

/* ---- simplification ---- */
const uniq = L => { const S = new Set(); return L.filter(r => { const k = r.join(' '); if (S.has(k)) return false; S.add(k); return true; }); };
const make = (g, V, P) => ({ V, S: g.S, P, words: g.words });
C.nullable = g => { const N = [], rounds = []; while (true) { const r = g.V.filter(v => !N.includes(v) && g.P[v].some(p => p.every(s => N.includes(s)))); if (!r.length) break; N.push(...r); rounds.push(r); } return { N, rounds }; };
C.noEps = (g, keep = true) => { const { N } = C.nullable(g), P = {}; g.V.forEach(v => { let L = []; g.P[v].forEach(r => { let q = [[]]; r.forEach(s => { const a = q.map(x => [...x, s]); q = N.includes(s) ? [...a, ...q] : a; }); L.push(...q); }); L = uniq(L).filter(r => r.length && !(r.length === 1 && r[0] === v)); P[v] = L; }); if (keep && N.includes(g.S)) P[g.S].push([]); return make(g, g.V.slice(), P); };
C.unitPairs = g => { const R = {}; g.V.forEach(v => { const L = [v]; for (let i = 0; i < L.length; i++) g.P[L[i]].forEach(r => { if (r.length === 1 && g.V.includes(r[0]) && !L.includes(r[0])) L.push(r[0]); }); R[v] = L.slice(1); }); return R; };
C.noUnit = g => { const U = C.unitPairs(g), P = {}; g.V.forEach(v => { const own = g.P[v].filter(r => !(r.length === 1 && g.V.includes(r[0]))); P[v] = uniq([...own, ...U[v].flatMap(u => g.P[u].filter(r => r.length && !(r.length === 1 && g.V.includes(r[0]))))]); }); return make(g, g.V.slice(), P); };
C.generating = g => { const N = []; while (true) { const r = g.V.filter(v => !N.includes(v) && g.P[v].some(p => p.every(s => !g.V.includes(s) || N.includes(s)))); if (!r.length) return N; N.push(...r); } };
C.reachable = g => { const L = [g.S]; for (let i = 0; i < L.length; i++) (g.P[L[i]] || []).forEach(r => r.forEach(s => { if (g.V.includes(s) && !L.includes(s)) L.push(s); })); return L; };
C.only = (g, K) => { const V = g.V.filter(v => K.includes(v)), P = {}; V.forEach(v => { P[v] = g.P[v].filter(r => r.every(s => !g.V.includes(s) || K.includes(s))); }); return make(g, V, P); };
C.useful = g => { const A = C.generating(g), h = C.only(g, A), B = C.reachable(h); return { gen: A, reach: B, mid: h, g: C.only(h, B) }; };
C.cnf = g => {
  const V = g.V.slice(), P = {}, free = [...'XYZWUTQRKLMNHJGOEFDCBA'].filter(c => !V.includes(c)), tv = {}, pv = {}, extra = []; const T = C.terms(g); V.forEach(v => { P[v] = g.P[v].map(r => r.slice()); }); const nw = (p) => { let n = 1; while (V.includes(p + n)) n++; return p + n; }; const add = (n, r) => { V.push(n); P[n] = [r]; extra.push(n); return n; };
  const lim = V.slice(); lim.forEach(v => { P[v] = P[v].map(r => r.length < 2 ? r : r.map(s => g.V.includes(s) ? s : tv[s] || (tv[s] = add(T.length <= 3 && free.length ? free.shift() : nw('T'), [s])))); }); lim.forEach(v => { P[v] = P[v].map(r => { while (r.length > 2) { const a = r.slice(-2), k = a.join(' '); const n = pv[k] || (pv[k] = add(nw('V'), a)); r = [...r.slice(0, -2), n]; } return r; }); }); return { ...make(g, V, P), tv, pv };
};
C.isCNF = g => g.V.every(v => g.P[v].every(r => (r.length === 0 && v === g.S) || (r.length === 1 && !g.V.includes(r[0])) || (r.length === 2 && r.every(s => g.V.includes(s))))) ;
C.isGNF = g => g.V.every(v => g.P[v].every(r => (r.length === 0 && v === g.S) || (r.length && !g.V.includes(r[0]) && r.slice(1).every(s => g.V.includes(s)))));

/* every string of at most n symbols */
C.lang = (g, n) => { const L = {}; g.V.forEach(v => { L[v] = new Map(); }); let ch = true; while (ch) { ch = false; for (const v of g.V) for (const r of g.P[v]) { let q = new Map([['', 0]]); for (const s of r) { const nx = new Map(); const S = g.V.includes(s) ? L[s] : new Map([[s, 1]]); for (const [a, x] of q) for (const [b, y] of S) if (x + y <= n) nx.set(a && b ? a + ' ' + b : a + b, x + y); q = nx; if (!q.size) break; } for (const [a, x] of q) if (!L[v].has(a)) { L[v].set(a, x); ch = true; } } } return new Set(L[g.S].keys()); };
C.same = (g, h, n, o = {}) => { const A = C.lang(g, n), B = C.lang(h, n); if (o.noeps) { A.delete(''); B.delete(''); } for (const x of A) if (!B.has(x)) return `"${x || E}" is made by the first grammar only`; for (const x of B) if (!A.has(x)) return `"${x || E}" is made by the second grammar only`; return true; };
C.words = function* (abc, len) { let q = ['']; yield ''; for (let i = 0; i < len; i++) { const n = []; for (const w of q) for (const c of abc) { n.push(w + c); yield w + c; } q = n; } };

/* ---- CYK ---- */
C.cyk = (g, w) => { w = C.split(g, w); const n = w.length, X = [...Array(n)].map(() => Array(n).fill(null)); for (let i = 0; i < n; i++) X[i][i] = g.V.filter(v => g.P[v].some(r => r.length === 1 && r[0] === w[i])); for (let l = 2; l <= n; l++) for (let i = 0; i + l <= n; i++) { const j = i + l - 1; X[i][j] = g.V.filter(v => g.P[v].some(r => { if (r.length !== 2) return false; for (let k = i; k < j; k++) if (X[i][k].includes(r[0]) && X[k + 1][j].includes(r[1])) return true; return false; })); } return { w, X, ok: n ? X[0][n - 1].includes(g.S) : g.P[g.S].some(r => !r.length) }; };
C.cykHTML = (g, r, up = 99) => { const n = r.w.length; let h = ''; for (let l = n; l >= 1; l--) { h += '<tr>'; for (let i = 0; i + l <= n; i++) { const s = r.X[i][i + l - 1], on = l <= up; h += `<td class="${l === n && on && r.ok ? 'top' : ''}" title="${esc(r.w.slice(i, i + l).join(''))}"><small>${esc(r.w.slice(i, i + l).join(''))}</small>${on ? (s.length ? s.map(v => C.nice(v, g.V)).join(', ') : '∅') : '&nbsp;'}</td>`; } h += '</tr>'; } return `<div class="tw"><table class="cyk"><tbody>${h}<tr>${r.w.map(c => `<th>${esc(c)}</th>`).join('')}</tr></tbody></table></div>`; };
if (typeof module !== 'undefined' && module.exports) module.exports = C; else G.CFG = C;
})(typeof window !== 'undefined' ? window : globalThis);
