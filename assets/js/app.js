/* a formula as readable text: search index (build) and copying (browser). texText(tex, true) keeps a "_" before a subscript that has no small letter. */
(function (G) {
'use strict';
const SYM = { alpha: 'α', blacksquare: '■', tan: 'tan', lfloor: '⌊', rfloor: '⌋', langle: '⟨', rangle: '⟩', Longleftrightarrow: '⟺', bmod: ' mod ', bigcup: '⋃', times: '×', cdot: '·', div: '÷', log: 'log', ln: 'ln', cos: 'cos', sin: 'sin', max: 'max', min: 'min', sum: '∑', prod: 'Π', Sigma: 'Σ', oplus: '⊕', odot: '⊙', varepsilon: 'ε', epsilon: 'ε', delta: 'δ', Delta: 'Δ', lambda: 'λ', beta: 'β', mu: 'μ', phi: 'φ', pi: 'π', Gamma: 'Γ', to: '→', rightarrow: '→', Rightarrow: '⇒', Leftrightarrow: '⇔', mid: '|', in: '∈', notin: '∉', ge: '≥', geq: '≥', le: '≤', leq: '≤', ne: '≠', neq: '≠', lt: '<', gt: '>', approx: '≈', infty: '∞', emptyset: '∅', cup: '∪', cap: '∩', dots: '…', ldots: '…', cdots: '…', pm: '±', circ: '°', lvert: '|', rvert: '|', vdash: '⊢', subseteq: '⊆', quad: ' ', qquad: ' ', checkmark: '✓' , gamma: 'γ', theta: 'θ', omega: 'ω', Omega: 'Ω', sigma: 'σ', leftarrow: '←', perp: '⊥', cdotp: '·', bullet: '•', triangleright: '▷', blank: '⊔', sqcup: '⊔', neg: '¬', land: '∧', lor: '∨', lceil: '⌈', rceil: '⌉', star: '⋆', ast: '*', colon: ':', vdots: '⋮', square: '□', Box: '□', wedge: '∧', vee: '∨', exp: 'exp', cot: 'cot', forall: '∀', exists: '∃', setminus: '∖', prime: '′', mapsto: '↦', gg: '≫', ll: '≪', sim: '~', equiv: '≡', propto: '∝', nsubseteq: '⊈', subset: '⊂', supseteq: '⊇', supset: '⊃', triangle: '△', lbrace: '{', rbrace: '}', lbrack: '[', rbrack: ']', vert: '|', Vert: '‖', backslash: '\\', hbar: 'ħ', rho: 'ρ', tau: 'τ', eta: 'η', psi: 'ψ', Phi: 'Φ', Pi: 'Π', Lambda: 'Λ', downarrow: '↓', uparrow: '↑', longrightarrow: '→', implies: '⇒', iff: '⇔', dotsc: '…', dotsb: '…', dagger: '†'};
const UP = Object.fromEntries([...'0123456789+\u0004=()nmijkpratxybcd'].map((c, i) => [c, [...'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿᵐⁱʲᵏᵖʳᵃᵗˣʸᵇᶜᵈ'][i]]));
const DN = Object.fromEntries([...'0123456789+\u0004=()ijknmprtx'].map((c, i) => [c, [...'₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ᵢⱼₖₙₘₚᵣₜₓ'][i]]));
const TEXT = /^(text|mathrm|textbf|mathbf|textit|mathit|boldsymbol|operatorname|mathtt|texttt|mathsf|textrm|mathcal|boxed|underline|mbox)$/, SKIP = /^(left|right|big|Big|bigl|bigr|Bigl|Bigr|allowbreak|displaystyle|textstyle|limits|nolimits|hline|nonumber|bf|rm|it|hspace|vspace|color)$/;
const small = (x, map) => x.length && [...x].every(c => map[c]) ? [...x].map(c => map[c]).join('') : null;
/* one thing that needs no brackets: a number, a word, a letter with its index, or something already in brackets */
const one = x => /^[\d ,.]+$/.test(x) || /^\([^()]*\)[⁰-ⁿ¹²³ᵗ]+$/.test(x) || /^[^\s+\u0004=×·÷\/∪∩,]+$/.test(x) && !/[)\]].*[(\[]|^[^([]+[(\[]/.test(x) || /^\([^()]*\)$/.test(x), sums = x => /[+\u0004∪∩=\/]/.test(x.replace(/\([^()]*\)/g, '').replace(/^\u0004/, ''));
function texText(src, copy) {
  const t = src.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); let i = 0;
  const ws = () => { while (i < t.length && /\s/.test(t[i])) i++; };
  /* the raw source of the next argument, for text */
  const raw = () => { ws(); if (t[i] !== '{') return t[i++] || ''; let d = 0; const a = ++i; for (d = 1; i < t.length && d; i++) { if (t[i] === '\\') i++; else if (t[i] === '{') d++; else if (t[i] === '}') d--; } return t.slice(a, i - 1); };
  const words = r => r.replace(/\\text\w*\{([^{}]*)\}/g, '$1').replace(/\$([^$]*)\$/g, (_, m) => texText(m, copy)).replace(/\\([%$#&_{}])/g, '$1').replace(/\\[,;:! ]/g, ' ').replace(/\\mu\b/g, 'μ').replace(/\{,\}/g, ',');
  const arg = () => { ws(); if (t[i] === '{') { i++; const r = seq('}'); return r.trim(); } return atom().trim(); };
  const opt = () => { ws(); if (t[i] !== '[') return ''; const a = i + 1; i = t.indexOf(']', i) + 1; return t.slice(a, i - 1); };
  let math = 0;
  function atom() {
    const c = t[i]; if (c === undefined) return ''; if (c === '{') { i++; return seq('}'); } if (c !== '\\') { i++; return c === '-' ? '\u0004' : c === '~' ? ' ' : c === '&' ? (math ? ', ' : ' ') : c; }
    const m = t.slice(i + 1).match(/^[A-Za-z]+/); if (!m) { const k = t[i + 1] || ''; i += 2; return k === '\\' ? (math ? '; ' : '\n') : /[,;:> ]/.test(k) ? ' ' : k === '!' ? '' : k; }
    const k = m[0]; i += k.length + 1; if (/\s/.test(t[i] || '')) i++;
    if (TEXT.test(k)) { if (/math|bold|boxed|underline|operator/.test(k)) return arg(); return words(raw()); }
    if (/^[dt]?frac$/.test(k)) { const a = arg(), b = arg(); return '\u0001' + (sums(a) ? '(' + a + ')' : a) + '/' + (one(b) ? b : '(' + b + ')') + '\u0002'; }
    if (k === 'sqrt') { const r = opt(), a = arg(); return (r === '3' ? '∛' : '√') + (/^[\w.]$/.test(a) || /^\d+$/.test(a) ? a : '(' + a + ')'); }
    if (/^(overline|bar)$/.test(k)) { const a = arg(); return (/^\w(_?[\w₀-₉ᵢⱼₖₙ]+)?$/.test(a) && !/^[A-Z]{2}/.test(a) || /^[A-Z][a-z]+$/.test(a) ? a : '(' + a + ')') + '′'; }
    if (/^(hat|widehat)$/.test(k)) return arg() + '\u0302'; if (/^(tilde|vec|dot)$/.test(k)) return arg();
    if (k === 'binom') { const a = arg(), b = arg(); return `C(${a}, ${b})`; }
    if (/^x(right|left)arrow$/.test(k)) { opt(); const a = arg(); return k === 'xrightarrow' ? ` —${a}→ ` : ` ←${a}— `; }
    if (/^(overset|stackrel|underset)$/.test(k)) { const a = arg(), b = arg(); return `${b}(${a})`; } if (/^(underbrace|overbrace)$/.test(k)) return arg(); if (k === 'phantom') { arg(); return ''; }
    if (k === 'begin') { const e = raw(), mx = /matrix|array/.test(e); if (e === 'array') raw(); const w = math; math = mx ? 1 : 0; const r = seq(null).trim(); math = w; return mx ? '[' + r.replace(/\s*,\s*/g, ', ').replace(/\s*;\s*/g, '; ').replace(/; $/, '') + ']' : r; }
    if (k === 'end') { raw(); return '\u0003'; }
    if (SKIP.test(k)) { if (/left|right|[bB]ig/.test(k) && t[i] === '.') i++; return ''; }
    if (SYM[k] === undefined) { if (texText.miss) texText.miss.add(k); return k; }
    return SYM[k];
  }
  function seq(end) {
    let o = ''; for (;;) {
      if (i >= t.length) return o; const c = t[i];
      if (c === end) { i++; return o; }
      if (c === '^' || c === '_') { i++; let x = arg(); o = o.replace(/\s+$/, ''); if (c === '^' && /[∑⋃Π]\[[^\]]*\]$/.test(o)) { o = o.slice(0, -1) + ' to ' + x + '] '; continue; } if (c === '^') { x = x.replace(/\s+/g, ''); if (/^(\*|°|′+|\+)$/.test(x)) o += x === '+' ? '⁺' : x; else { const s = x.length < 7 && !/^[a-z]{2,}$/.test(x) || /^[a-z]{2}$/.test(x) ? small(x, UP) : null; o += s || '^' + (/^(\u0004?[\d.]+|[a-z]+|.)$/.test(x) ? x : '(' + x + ')'); } } else { const lim = /[∑⋃Π]$/.test(o); const s = lim || /[A-Za-z]{2}/.test(x) ? null : small(x.replace(/\s+/g, ''), DN); o += s || (lim ? '[' + x + ']' : (copy ? '_' : '') + x); } continue; }
      const a = atom(); if (a === '\u0003') return o;
      /* a fraction next to other factors keeps its place clear with brackets */
      if (a[0] === '\u0001') { const f = a.slice(1, -1), n = t.slice(i).replace(/^(?:\\[,;:! ]|\\allowbreak|\\right|\\text\{\s+|\s)+/, ''), tight = /[\w)₀-₉⁰-⁹¹²³]$/.test(o) || /^(?:[\w(^]|\\(?:sqrt|text|pi|times|cdot|[dt]?frac|left))/.test(n) && !/^\\text\{?\s/.test(t.slice(i)) && !/^(?:[a-zA-Z]+\s*\})/.test(n); o += /^[\d.,]+\/[\d.,]+$/.test(f) && !tight ? f : tight ? '(' + f + ')' : f; continue; }
      if (/^[\w(]/.test(a) && /[a-z]{2}$/.test(o) && c === '\\' && /^(log|ln|sin|cos|tan|max|min)$/.test(a)) o += ' ';
      o += a;
    }
  }
  return seq(null).replace(/[\u0001-\u0003]/g, '').replace(/\u0004/g, '-').replace(/ *\n */g, copy ? '\n' : ' ').replace(/[^\S\n]+/g, ' ').normalize('NFC').trim();
}
if (typeof module !== 'undefined' && module.exports) module.exports = texText; else G.L2T3TEXT = t => texText(t, true);
})(typeof window !== 'undefined' ? window : globalThis);
/* Pins, marker, bookmarks, search, reading position. Everything is kept in this browser (localStorage). */
(function () {
'use strict';
const S = window.L2T3, d = document, b = d.body, $ = (s, r) => (r || d).querySelector(s), $$ = (s, r) => [...(r || d).querySelectorAll(s)];
const el = (t, c, h) => { const e = d.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const me = S.me, pid = me && me.id, touch = matchMedia('(pointer:coarse)');
if (location.protocol === 'file:') d.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a) return; const u = new URL(a.href); if (u.protocol === 'file:' && u.pathname.endsWith('/')) { e.preventDefault(); u.pathname += 'index.html'; location.href = u.href; } }, true);

/* theme */
const theme = () => { const r = d.documentElement, dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; r.dataset.theme = dark ? 'light' : 'dark'; S.set('theme', r.dataset.theme); };

/* pins */
const pins = () => S.get('pins', []).filter(i => S.byId[i]);
const isPin = i => pins().includes(i);
const togglePin = i => { const p = pins(); S.set('pins', p.includes(i) ? p.filter(x => x !== i) : [i, ...p]); paintPins(); };
function paintPins() {
  $$('[data-pin]').forEach(x => { const on = isPin(x.dataset.pin); x.setAttribute('aria-pressed', on); const l = x.querySelector('.l'); if (l) l.textContent = on ? 'Pinned to home' : 'Pin to home'; x.title = on ? 'Remove from home' : 'Pin to home'; if (!l) x.setAttribute('aria-label', x.title); });
  const box = $('#home-pins'); if (!box) return; const p = pins(), last = S.get('last', null), L = last && S.byId[last.id]; let h = '';
  if (L) h += `<div class="sec-t">Continue reading</div><div class="cards"><a class="card" href="${S.url(L.path)}"><small>${L.c.code} ${L.solved ? 'solved paper' : 'lesson ' + L.x.n}</small><b>${L.x.t}</b>${last.h ? `<small>${esc(last.h)}</small>` : ''}</a></div>`;
  h += `<div class="sec-t">Pinned</div>` + (p.length ? '<div class="cards">' + p.map(i => { const x = S.byId[i]; return `<div style="position:relative"><a class="card" href="${S.url(x.path)}"><small>${x.c.code} ${x.solved ? 'solved paper' : 'lesson ' + x.x.n}</small><b>${x.x.t}</b></a><button class="bm" style="position:absolute;right:4px;top:4px;margin:0" data-unpin="${i}" aria-label="Unpin ${x.x.t}" title="Unpin">${S.i('x')}</button></div>`; }).join('') + '</div>' : '<p class="soon" style="margin:0">Open any lesson and tap “Pin to home”. It will wait for you here.</p>');
  box.innerHTML = h;
}

/* Mid or Final on the home page */
if ($('[data-list]')) { const show = p => { $$('[data-list]').forEach(x => { x.hidden = x.dataset.list !== p; }); $$('[data-part]').forEach(x => x.setAttribute('aria-pressed', x.dataset.part === p)); }; $$('[data-part]').forEach(x => { x.onclick = () => { show(x.dataset.part); S.set('part', x.dataset.part); }; }); if (S.get('part', 'mid') === 'final') show('final'); }

/* ---------- marker ---------- */
const root = $('main'), all = () => S.get('marks', {}), save = m => S.set('marks', m);
const SKIP = '.tl,button,input,select,textarea,svg,.sim,.fa-run,.step-bar,.katex-mathml,.no-mark,.hint,.rec,script,style';
/* "loose" reads also diagrams, simulations, titles and lists: that text can be copied, but it has no marks */
const LOOSE = 'button,input,select,textarea,.katex-mathml,script,style,noscript,title,defs';
const LAYOUT = /^(TABLE|TBODY|THEAD|TR|UL|OL|DL|SECTION|MAIN|DIV|FIGURE|NAV|SVG|G)$/i;
function units(sec, loose) { const o = [], skip = loose ? LOOSE : SKIP; let p = 0; (function walk(n) { if (n.nodeType === 3) { if (!n.data || (LAYOUT.test(n.parentNode.nodeName) && !n.data.trim())) return; o.push({ n, p, l: n.data.length, t: n.data }); p += n.data.length; } else if (n.nodeType === 1) { if (n.classList.contains('katex')) { const a = n.querySelector('annotation'); o.push({ a: n, p, l: 1, t: '\uFFFC', tex: a ? a.textContent : '' }); p++; return; } if (n.matches(skip)) return; n.childNodes.forEach(walk); } })(sec); return o; }
const text = u => u.map(x => x.t).join('');
const pretty = (u, s, e) => { let r = ''; for (const x of u) { const a = Math.max(s, x.p), z = Math.min(e, x.p + x.l); if (a < z) r += x.a ? ' ' + tex(x.tex) + ' ' : x.t.slice(a - x.p, z - x.p); } return r.replace(/\u2060/g, '').replace(/\s+/g, ' ').trim(); };
const tex = window.L2T3TEXT;
/* where a saved mark is now, also when the lesson text has changed a little */
function where(m) { const sec = d.getElementById(m.sec); if (!sec) return null; const u = units(sec), T = text(u); let { s, e } = m; if (T.slice(s, e) !== m.q) { let i = m.b ? T.indexOf(m.b + m.q) : -1; if (i >= 0) i += m.b.length; else i = T.indexOf(m.q); if (i < 0) return null; s = i; e = i + m.q.length; } return { u, s, e }; }
function apply(m) {
  const w = where(m); if (!w) return false; const { u, s, e } = w;
  for (const x of u) { const a = Math.max(s, x.p), z = Math.min(e, x.p + x.l); if (a >= z) continue; if (x.a) { x.a.classList.add('hl', 'hl-' + m.c); x.a.dataset.h = m.i; continue; } let n = x.n; if (z - x.p < n.data.length) n.splitText(z - x.p); if (a > x.p) n = n.splitText(a - x.p); const k = el('mark', 'hl hl-' + m.c); k.dataset.h = m.i; n.parentNode.insertBefore(k, n); k.append(n); }
  return true;
}
const unapply = i => $$(`[data-h="${i}"]`).forEach(k => { if (k.nodeName === 'MARK') { const p = k.parentNode; while (k.firstChild) p.insertBefore(k.firstChild, k); k.remove(); p.normalize(); } else { k.classList.remove('hl', 'hl-y', 'hl-g', 'hl-b', 'hl-p'); delete k.dataset.h; } });
/* a browser selection as [section, start, end] */
function spans(range) { const o = []; for (const sec of $$('[data-sec]', root)) { if (!range.intersectsNode(sec)) continue; let s = -1, e = -1; for (const x of units(sec)) { const n = x.a || x.n; if (!range.intersectsNode(n)) continue; let a = 0, z = x.l; if (x.n) { if (n === range.startContainer) a = range.startOffset; if (n === range.endContainer) z = range.endOffset; } if (a >= z) continue; if (s < 0) s = x.p + a; e = x.p + z; } if (s >= 0) o.push([sec, s, e]); } return o; }
function add(list, c) {
  const M = all(), L = M[pid] = M[pid] || []; let made = 0;
  for (let [sec, s, e] of list) { const u = units(sec), T = text(u); while (s < e && /\s/.test(T[s])) s++; while (e > s && /\s/.test(T[e - 1])) e--; if (s >= e) continue;
    L.filter(o => o.k !== 'b' && o.sec === sec.id && o.s >= s && o.e <= e).forEach(o => { unapply(o.i); L.splice(L.indexOf(o), 1); });
    const m = { i: Date.now().toString(36) + (made++), sec: sec.id, s, e, q: T.slice(s, e), b: T.slice(Math.max(0, s - 24), s), c, x: (plain([[sec, s, e]]) || pretty(u, s, e)).replace(/\t/g, ' | ').replace(/\n/g, ' · ').slice(0, 1500), h: sec.dataset.sec }; L.push(m); apply(m); }
  if (made) { save(M); S.set('pen', c); } return made;
}
/* clean text for copying: one line per paragraph, a tab between table cells, formulas readable, folded boxes left out */
const BLK = 'p,li,td,th,h1,h2,h3,h4,dt,dd,summary,figcaption,pre,div,section,text,.card>*,.next small,.next b,.lst b,.lst small,option', blk = x => (x.a || x.n).parentElement.closest(BLK);
function plain(list) { return list.map(([sec, s, e, loose]) => { let r = '', B = null; for (const x of units(sec, loose)) { const a = Math.max(s, x.p), z = Math.min(e, x.p + x.l); if (a >= z || !(x.a || x.n.parentElement).getClientRects().length) continue; const k = blk(x); if (B && k !== B) { const t = k.closest('tr'), g = k.closest('.algn>div'); r += t && t === B.closest('tr') ? '\t' : g && g === B.closest('.algn>div') ? ' ' : '\n'; } B = k; r += x.a ? tex(x.tex) : x.t.slice(a - x.p, z - x.p).replace(/\s+/g, ' '); } return r; }).join('\n').replace(/[\u2060\u200b]/g, '').replace(/ {2,}/g, ' ').replace(/ ?([\n\t]) ?/g, '$1').trim(); }
/* what can be done with a piece of text; get() gives its spans */
const deeds = get => { const o = [['copy', 'Copy', () => { const l = get(); if (l.length) copy(plain(l)); }], ['find', 'Search', () => { const t = plain(get()).replace(/\s+/g, ' ').slice(0, 60); findPanel(t); }]]; if (navigator.share && own()) o.push(['share', 'Share', () => { const l = get(); if (l.length) navigator.share({ text: plain(l), url: location.href.split('#')[0] + (l[0][0].id ? '#' + l[0][0].id : '') }).catch(() => {}); }]); return o; };
let ts; const toast = t => { if (ts) ts.remove(); const x = ts = el('div', 'toast', esc(t)); x.setAttribute('role', 'status'); b.append(x); setTimeout(() => x.remove(), 1600); };
async function copy(t) { try { await navigator.clipboard.writeText(t); } catch (e) { const a = el('textarea'); a.value = t; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; b.append(a); a.select(); a.setSelectionRange(0, t.length); let ok = false; try { ok = d.execCommand('copy'); } catch (z) { /* not allowed */ } a.remove(); if (!ok) return toast('Copying is blocked in this browser'); } toast('Copied'); }
const drop = i => { unapply(i); const M = all(); for (const p in M) { M[p] = M[p].filter(m => m.i !== i); if (!M[p].length) delete M[p]; } save(M); paintBM(); };
const recolour = (i, c) => { const M = all(); (M[pid] || []).forEach(m => { if (m.i === i) { m.c = c; unapply(i); apply(m); } }); save(M); S.set('pen', c); };

/* section bookmarks */
const paintBM = () => { const L = all()[pid] || []; $$('[data-bm]').forEach(x => { const on = L.some(m => m.k === 'b' && m.sec === x.dataset.bm); x.setAttribute('aria-pressed', on); x.title = on ? 'Bookmarked' : 'Bookmark this section'; }); };
const toggleBM = sec => { const M = all(), L = M[pid] = M[pid] || [], i = L.findIndex(m => m.k === 'b' && m.sec === sec); if (i >= 0) L.splice(i, 1); else L.push({ i: Date.now().toString(36) + 'b', k: 'b', sec, h: d.getElementById(sec).dataset.sec }); if (!L.length) delete M[pid]; save(M); paintBM(); };

/* pen toolbar */
/* own(): the finger is used now, so the site's own selection is on. A mouse keeps the normal one. */
const own = () => b.classList.contains('own'); if (touch.matches) b.classList.add('own');
const mouse = matchMedia('(any-pointer:fine)'); d.addEventListener('pointerdown', e => { const t = !(e.pointerType === 'mouse' && mouse.matches); if (t !== own() && !(e.target.closest && e.target.closest('#pen'))) { if (!t) clearSel(); b.classList.toggle('own', t); } }, true);
let sel = null, clearSel = () => {};
let pen; const hidePen = () => { if (pen) { pen.remove(); pen = null; b.classList.remove('penning'); } };
const COL = { y: 'Yellow', g: 'Green', b: 'Blue', p: 'Pink' };
function showPen(rect, pick, del, act) {
  hidePen(); pen = el('div'); pen.id = 'pen'; pen.y0 = scrollY; pen.setAttribute('role', 'toolbar'); pen.setAttribute('aria-label', 'Marker');
  if (!pick) pen.classList.add('plain'); else for (const c in COL) { const x = el('button', '', `<i class="hl-${c}"></i>`); x.setAttribute('aria-label', COL[c] + ' marker'); x.title = COL[c]; x.onpointerdown = e => e.preventDefault(); x.onclick = () => { pick(c); hidePen(); }; pen.append(x); }
  if (del) { const x = el('button', '', S.i('bin')); x.setAttribute('aria-label', 'Remove mark'); x.title = 'Remove'; x.onpointerdown = e => e.preventDefault(); x.onclick = () => { del(); hidePen(); }; pen.append(x); }
  if (act) { const g = own() ? el('div', 'more') : pen; act.forEach(([ic, lab, fn, stay]) => { const x = el('button', 'ac', S.i(ic) + (own() ? `<span>${lab}</span>` : '')); x.setAttribute('aria-label', lab); x.title = lab; x.onpointerdown = e => e.preventDefault(); x.onclick = () => { fn(); if (!stay) hidePen(); }; g.append(x); }); if (g !== pen) pen.append(g); }
  b.append(pen); if (own()) { pen.classList.add('dockd'); b.classList.add('penning'); return; }
  const w = pen.offsetWidth, h = pen.offsetHeight; let x = rect.left + rect.width / 2 - w / 2, y = rect.top - h - 8; if (y < $('#top').getBoundingClientRect().bottom + 4) y = rect.bottom + 8; pen.style.left = Math.max(8, Math.min(innerWidth - w - 8, x)) + 'px'; pen.style.top = Math.min(innerHeight - h - 8, y) + 'px';
}
if (pid && root) {
  let t; const check = () => { if (own()) return; const s = getSelection(); if (!s.rangeCount || s.isCollapsed) { if (pen && !pen.dataset.k) hidePen(); return; } const r = s.getRangeAt(0); const A = r.commonAncestorContainer, n = A.nodeType === 1 ? A : A.parentNode; if (!root.contains(n) || !s.toString().trim() || n.closest('.sim,.fa-run,input,textarea')) return; const rg = r.cloneRange(); showPen(r.getBoundingClientRect(), c => { add(spans(rg), c); getSelection().removeAllRanges(); }, null, deeds(() => { const l = spans(rg); getSelection().removeAllRanges(); return l; })); };
  d.addEventListener('selectionchange', () => { clearTimeout(t); t = setTimeout(check, 220); });
  root.addEventListener('click', e => { const k = e.target.closest('[data-h]'); if (!k || !getSelection().isCollapsed || e.target.closest('a')) return; e.stopPropagation(); const i = k.dataset.h; showPen(k.getBoundingClientRect(), c => recolour(i, c), () => drop(i), deeds(() => { const m = (all()[pid] || []).find(m => m.i === i), w = m && where(m); return w ? [[d.getElementById(m.sec), w.s, w.e]] : []; })); pen.dataset.k = 1; });
  /* copying formulas with the keyboard gives readable text too */
  d.addEventListener('copy', e => { const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return; const r = s.getRangeAt(0), A = r.commonAncestorContainer, n = A.nodeType === 1 ? A : A.parentNode; if (!root.contains(n) || n.closest('.sim,input,textarea') || !r.cloneContents().querySelector('.katex')) return; const t = plain(spans(r)); if (t) { e.clipboardData.setData('text/plain', t); e.preventDefault(); } });
  d.addEventListener('pointerdown', e => { if (pen && !sel && !pen.contains(e.target) && !(e.target.closest && e.target.closest('[data-h]'))) hidePen(); });
  addEventListener('scroll', () => { if (pen && !pen.classList.contains('dockd') && Math.abs(scrollY - pen.y0) > 60) hidePen(); }, { passive: true });
  (all()[pid] || []).filter(m => m.k !== 'b').forEach(apply);
}

/* ---------- selecting with a finger ----------
   Hold a word, drag to take more, move the two handles to correct it. The phone's own selection is switched off (body.own in the CSS), because it jumps between tables and formulas and covers the marker.
   Positions are [section number, character], the same numbers the marks use. */
if (root) {
  /* reg: the places text is read from. First the lesson sections, which can be marked. Others (l) are added when a diagram, a simulation or a title is held: copy only. */
  const reg = (pid ? $$('[data-sec]', root) : []).map(e => ({ e })), NO = 'button,input,select,textarea,summary,option', WORD = /[\p{L}\p{M}\p{N}_'’′]+|[^\s\u2060\u200b]/gu, seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  const rg = d.createRange(); let lay, H, geo = new Map(), drag = null, tm = 0, st = null, raf = 0;
  const cmp = (p, q) => p[0] - q[0] || p[1] - q[1], lo = (p, q) => cmp(p, q) <= 0 ? p : q, hi = (p, q) => cmp(p, q) <= 0 ? q : p;
  /* boxes of a piece of text on the screen; parts scrolled out of a wide table are cut off */
  const boxes = (u, s, e) => { const o = []; for (const x of u) { const a = Math.max(s, x.p), z = Math.min(e, x.p + x.l); if (a >= z) continue; let L; if (x.a) L = x.a.getClientRects(); else { rg.setStart(x.n, a - x.p); rg.setEnd(x.n, z - x.p); L = rg.getClientRects(); } if (!L.length) continue; const w = (x.a || x.n).parentElement.closest('.tw,.scroll,.katex-display'), W = w && w.getBoundingClientRect(); for (const q of L) { const l = W ? Math.max(q.left, W.left) : q.left, r = W ? Math.min(q.right, W.right) : q.right; if (r - l > .5 && q.height > 1) o.push({ l, r, t: q.top, b: q.bottom }); } } return o; };
  const info = i => { let g = geo.get(i); if (g) return g; const u = units(reg[i].e, reg[i].l), T = text(u), W = []; for (let k = 0; k < u.length;) { const B = blk(u[k]); let j = k; while (j < u.length && blk(u[j]) === B) j++; const p = u[k].p, z = u[j - 1].p + u[j - 1].l; for (const m of T.slice(p, z).matchAll(WORD)) W.push({ s: p + m.index, e: p + m.index + m[0].length, p, z }); k = j; } for (const w of W) w.r = boxes(u, w.s, w.e).map(q => ({ l: q.l, r: q.r, t: q.t + scrollY, b: q.b + scrollY })); g = { u, T, W }; geo.set(i, g); return g; };
  const fresh = () => { geo.clear(); };
  /* the word nearest to a point */
  const word = (x, y, only) => { let best = null, bs = 1e9; const near = reg.map((g, i) => { if (only === undefined ? g.l : i !== only) return [1e9, i]; const q = g.e.getBoundingClientRect(); return [q.height ? Math.max(q.top - y, y - q.bottom, 0) : 1e9, i]; }).sort((p, q) => p[0] - q[0])[0]; if (!near || near[0] === 1e9) return null; const Y = y + scrollY; for (const w of info(near[1]).W) for (const q of w.r) { const dx = Math.max(q.l - x, x - q.r, 0), dy = Math.max(q.t - Y, Y - q.b, 0), k = dx + dy * 4; if (k < bs) { bs = k; best = { i: near[1], w, q, dx, dy }; } } return best; };
  /* the letter border nearest to a point, for the handles */
  const letter = (x, y) => { const h = word(x, y, zone()); if (!h) return null; const { w, i } = h, g = info(i), t = g.T.slice(w.s, w.e); let P = [w.s, w.e]; if (seg && t.length > 1) P = [...seg.segment(t)].map(c => w.s + c.index).concat(w.e); let best = P[0], bs = 1e9; for (let k = 0; k + 1 < P.length; k++) for (const q of boxes(g.u, P[k], P[k + 1])) { const dy = Math.max(q.t - y, y - q.b, 0) * 4; for (const [p, X] of [[P[k], q.l], [P[k + 1], q.r]]) { const c = Math.abs(X - x) + dy; if (c < bs) { bs = c; best = p; } } } return [i, best]; };
  const parts = () => { const o = []; for (let i = sel.a[0]; i <= sel.z[0]; i++) { const g = info(i), s = i === sel.a[0] ? sel.a[1] : 0, e = i === sel.z[0] ? sel.z[1] : g.T.length; if (s < e) o.push([reg[i].e, s, e, reg[i].l, g.u]); } return o; }, zone = () => sel && reg[sel.a[0]].l ? sel.a[0] : undefined;
  function paint() {
    if (!sel) return; if (!lay) { lay = el('div'); lay.id = 'sel'; lay.setAttribute('aria-hidden', 'true'); H = [el('i', 'hd'), el('i', 'hd')]; H.forEach((h, k) => { h.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); const t = e.changedTouches[0], me = k ? sel.z : sel.a, q = k ? lay.last : lay.first; drag = { h: k, fix: k ? sel.a : sel.z, x: t.clientX, y: t.clientY, dx: (k ? q.r : q.l) - t.clientX, dy: (q.t + q.b) / 2 - t.clientY, me }; hidePen(); loop(); }, { passive: false }); h.addEventListener('touchmove', move, { passive: false }); h.addEventListener('touchend', done); h.addEventListener('touchcancel', done); }); b.append(lay); }
    const L = []; for (const [, s, e, , u] of parts()) for (const q of boxes(u, s, e)) { const p = L[L.length - 1]; if (p && Math.min(p.b, q.b) - Math.max(p.t, q.t) > Math.min(p.b - p.t, q.b - q.t) * .6 && q.l - p.r < 12 && q.l >= p.l - 1) { p.r = Math.max(p.r, q.r); p.t = Math.min(p.t, q.t); p.b = Math.max(p.b, q.b); } else L.push({ ...q }); }
    lay.querySelectorAll('b').forEach(x => x.remove()); if (!L.length) { if (!drag) clearSel(); return; } for (const q of L) { const x = el('b'); x.style.cssText = `left:${q.l + scrollX}px;top:${q.t + scrollY}px;width:${q.r - q.l}px;height:${q.b - q.t}px`; lay.prepend(x); } lay.first = L[0]; lay.last = L[L.length - 1];
    /* the handle under the finger follows the moving end, also when it passes the other one */
    const turn = drag && drag.h !== undefined && (drag.h === 1) !== (cmp(drag.now || drag.me, drag.fix) >= 0); [[lay.first.l, lay.first.b, 'l'], [lay.last.r, lay.last.b, 'r']].forEach(([x, y, c], k) => { const h = H[turn ? 1 - k : k]; h.className = 'hd ' + c; h.style.left = x + scrollX + 'px'; h.style.top = y + scrollY + 'px'; if (!h.isConnected) lay.append(h); });
  }
  const upd = () => { const x = drag.x + (drag.dx || 0), y = drag.y + (drag.dy || 0); if (drag.w) { const h = word(x, y, zone()); if (!h) return; const p = [h.i, h.w.s], q = [h.i, h.w.e]; sel = { a: lo(drag.w[0], p), z: hi(drag.w[1], q) }; } else { const p = letter(x, y); if (!p || !cmp(p, drag.fix)) return; drag.now = p; sel = { a: lo(p, drag.fix), z: hi(p, drag.fix) }; } paint(); };
  /* near the top or bottom edge the page moves along */
  function loop() { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (!drag) return; const T = b.classList.contains('hide') ? 0 : $('#top').offsetHeight, a = drag.y - T - 44, z = drag.y - (innerHeight - 70); let v = 0; if (drag.moved) v = a < 0 ? Math.max(a / 4, -13) : z > 0 ? Math.min(z / 4, 13) : 0; if (v) { scrollBy(0, v); drag.dirty = true; } if (drag.dirty) { drag.dirty = false; upd(); } loop(); }); }
  function move(e) { if (!drag) return; if (e.cancelable) e.preventDefault(); const t = e.touches[0]; if (!t) return; if (Math.hypot(t.clientX - drag.x, t.clientY - drag.y) > 1) { drag.x = t.clientX; drag.y = t.clientY; drag.moved = drag.dirty = true; } }
  function done(e) { if (!drag) return; if (e && e.cancelable) e.preventDefault(); if (drag.dirty) upd(); if (drag.link && sel && !drag.moved) sel.link = drag.link; drag = null; cancelAnimationFrame(raf); paint(); if (sel) tools(); }
  clearSel = () => { clearTimeout(tm); if (!sel) return; sel = null; drag = null; cancelAnimationFrame(raf); if (lay) { lay.remove(); lay = null; } hidePen(); };
  /* first the paragraph or table cell, then the whole section */
  const grow = () => { const A = info(sel.a[0]), Z = info(sel.z[0]), f = A.W.find(w => sel.a[1] < w.e) || A.W[0], l = [...Z.W].reverse().find(w => w.s < sel.z[1]) || Z.W[0], a = [sel.a[0], f.p], z = [sel.z[0], l.z]; const big = cmp(a, sel.a) || cmp(z, sel.z); sel = big ? { a, z } : { a: [sel.a[0], 0], z: [sel.z[0], Z.T.length] }; paint(); };
  function tools() {
    if (!sel) return; const list = () => parts().map(p => p.slice(0, 4)), act = deeds(() => { const l = list(); clearSel(); return l; }); act.splice(1, 0, ['grow', 'Expand', grow, 1]); const a = sel.link; if (a) act.push(['out', 'Open', () => { clearSel(); window.open(a, '_blank', 'noopener'); }]);
    const copyOnly = zone() !== undefined, has = copyOnly ? [] : [...new Set($$('[data-h]', root).filter(k => k.getClientRects().length && parts().some(([sec, s, e, , u]) => sec.contains(k) && u.some(x => x.p < e && x.p + x.l > s && (x.a === k || (x.n && k.contains(x.n)))))).map(k => k.dataset.h))];
    showPen(null, copyOnly ? null : c => { const l = list(); clearSel(); add(l, c); fresh(); }, has.length ? () => { clearSel(); has.forEach(drop); fresh(); } : null, act);
    /* keep the end of the selection above the toolbar */
    const y = lay.last.b + 34 - pen.getBoundingClientRect().top, room = lay.first.t - $('#top').offsetHeight - 12; if (y > 0 && room > 0) scrollBy({ top: Math.min(y, room), behavior: 'smooth' });
  }
  const ok = h => h && h.dy <= 20 && h.dx <= 170;
  const begin = () => {
    const { x, y, on } = st; fresh(); const sec = on.closest('[data-sec]'); let h = pid && sec && !on.closest('.sim,svg') ? word(x, y) : null;
    /* not lesson text: read the diagram, the simulation, the section or the page itself */
    if (!ok(h) || h.dy > 6 && on.closest('.fig')) for (const e of [on.closest('svg.d'), on.closest('.sim'), on.closest('.fig'), sec, sec ? null : root]) { if (!e) continue; let k = reg.findIndex(g => g.l && g.e === e); if (k < 0) k = reg.push({ e, l: true }) - 1; const z = word(x, y, k); if (ok(z) && (!ok(h) || z.dx + z.dy * 4 < h.dx + h.dy * 4)) { h = z; break; } }
    if (!ok(h)) return; if (pen) hidePen(); const a = on.closest('a[href]'); sel = { a: [h.i, h.w.s], z: [h.i, h.w.e] }; drag = { w: [sel.a, sel.z], x, y, link: a && a.href }; if (navigator.vibrate) try { navigator.vibrate(10); } catch (e) { /* not allowed */ } getSelection().removeAllRanges(); paint(); loop();
  };
  /* forget a touch that never ended, for example when the phone went to another app in the middle of it */
  const reset = () => { clearTimeout(tm); st = null; if (drag) { drag = null; cancelAnimationFrame(raf); if (sel) { paint(); if (sel && !d.hidden) tools(); } } };
  const back = () => { reset(); fresh(); if (touch.matches) b.classList.add('own'); if (sel) { paint(); if (sel && !pen) tools(); } };
  d.addEventListener('visibilitychange', () => d.hidden ? reset() : back()); addEventListener('pagehide', reset); addEventListener('pageshow', back); d.addEventListener('resume', back); addEventListener('blur', reset);
  /* the browser's own selection must not appear beside ours */
  d.addEventListener('selectionchange', () => { const s = getSelection(); if (own() && !s.isCollapsed && s.anchorNode && root.contains(s.anchorNode) && !/^(INPUT|TEXTAREA)$/.test(d.activeElement.nodeName)) s.removeAllRanges(); });
  /* a thing to press (a K-map cell, a node) keeps its press */
  const press = t => t.closest(NO) || (!t.closest('a,mark,.hl') && /pointer|grab|resize/.test(getComputedStyle(t).cursor));
  d.addEventListener('touchstart', e => {
    if (e.touches.length === 1) { if (drag) reset(); } else { clearTimeout(tm); st = null; if (drag) done(); return; }
    clearTimeout(tm); st = null; if (!e.target.closest || e.target.closest('#pen,#sel,.panel,.scrim,#side')) return;
    const t = e.changedTouches[0]; st = { x: t.clientX, y: t.clientY, t: Date.now(), y0: scrollY, on: e.target }; if (root.contains(e.target) && !press(e.target)) tm = setTimeout(begin, 320);
  }, { passive: true });
  d.addEventListener('touchmove', e => { if (drag) return; const t = e.touches[0]; if (st && Math.hypot(t.clientX - st.x, t.clientY - st.y) > 12) { clearTimeout(tm); st.far = true; } }, { passive: true });
  root.addEventListener('touchmove', move, { passive: false });
  d.addEventListener('touchend', e => { clearTimeout(tm); if (drag) return done(e); /* a short tap beside the selection ends it and does nothing else */ if (sel && st && !st.far && Math.abs(scrollY - st.y0) < 3 && Date.now() - st.t < 320) { clearSel(); if (root.contains(e.target) && e.cancelable) e.preventDefault(); } });
  d.addEventListener('touchcancel', () => { clearTimeout(tm); if (drag) done(); });
  d.addEventListener('contextmenu', e => { if (own() && root.contains(e.target) && !e.target.closest('input,textarea') && (sel || !e.target.closest('a[href]'))) e.preventDefault(); });
  d.addEventListener('dragstart', e => { if (own()) e.preventDefault(); });
  const again = () => { fresh(); if (sel) requestAnimationFrame(paint); }; addEventListener('resize', again); d.addEventListener('toggle', again, true); d.addEventListener('scroll', e => { if (e.target !== d) again(); }, { capture: true, passive: true });
}

/* a tick box in a table: the whole cell works */
d.addEventListener('click', e => { if (e.target.matches('.sim td')) { const i = $('input[type=checkbox]', e.target); if (i) i.click(); } });

/* ---------- panels ---------- */
let shut = null, back = null;
function open(cls, html, after) { clearSel(); hidePen(); close(); back = d.activeElement; const sc = el('div', 'scrim'), p = el('div', 'panel ' + cls, html); p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); sc.onclick = close; b.append(sc, p); d.documentElement.style.overflow = 'hidden'; shut = () => { sc.remove(); p.remove(); d.documentElement.style.overflow = ''; shut = null; if (back && back.focus) back.focus({ preventScroll: true }); }; after(p); return p; }
function close() { if (shut) shut(); }
function marksPanel() {
  const M = all(); let view = pid && (M[pid] || []).length ? 'page' : 'all';
  open('side', `<div class="ph"><b>Your marks</b>${pid ? '<button class="chip sm" data-v="page">This page</button><button class="chip sm" data-v="all">All</button>' : ''}<button class="bm" style="margin:0" data-x aria-label="Close">${S.i('x')}</button></div><div class="pb"></div><div class="pf"><button class="chip sm" data-cp>Copy marks</button><button class="chip sm" data-ex>Save to a file</button><button class="chip sm" data-im>Load from a file</button></div>`, p => {
    const body = $('.pb', p); const item = (id, m) => { const x = S.byId[id]; return `<div class="mk"><a href="${S.url(x.path + '#' + m.sec)}" data-go="${m.i}" data-p="${id}">${m.k === 'b' ? `<span><b>${esc(m.h)}</b></span><small>Bookmarked section</small>` : `<span><em class="hl-${m.c}">${esc(m.x)}</em></span><small>${esc(m.h)}</small>`}</a><button class="bm" data-del="${m.i}" aria-label="Remove">${S.i('bin')}</button></div>`; };
    const paint = () => { const M = all(); $$('[data-v]', p).forEach(x => x.setAttribute('aria-pressed', x.dataset.v === view)); const ids = view === 'page' ? [pid] : Object.keys(S.byId).filter(i => M[i]); const h = ids.map(i => { const L = (M[i] || []).slice(); if (!L.length) return ''; const x = S.byId[i]; const ord = i === pid ? $$('[data-sec]').map(s => s.id) : null; if (ord) L.sort((a, c) => ord.indexOf(a.sec) - ord.indexOf(c.sec) || (a.s || -1) - (c.s || -1)); return (view === 'all' ? `<div class="pg">${x.c.code} · ${x.x.t}</div>` : '') + L.map(m => item(i, m)).join(''); }).join(''); body.innerHTML = h || `<p class="none">${view === 'page' ? 'Nothing marked on this page yet.' : 'Nothing marked yet.'}<br>${own() ? 'Press and hold a word in a lesson, drag over the text and pick a colour.' : 'Select any text in a lesson and pick a colour.'} Or tap the bookmark next to a heading.</p>`; };
    p.onclick = e => { const t = e.target.closest('[data-v],[data-x],[data-del],[data-go],[data-cp],[data-ex],[data-im]'); if (!t) return; if (t.dataset.v) { view = t.dataset.v; paint(); } else if ('x' in t.dataset) close(); else if (t.dataset.del) { drop(t.dataset.del); paint(); } else if (t.dataset.go && t.dataset.p === pid) { e.preventDefault(); const g = t.dataset.go, m = (all()[pid] || []).find(m => m.i === g); close(); goMark(g, m && m.sec); } else if (t.dataset.go) { S.set('go', t.dataset.go); } else if ('cp' in t.dataset) { const M = all(), ids = view === 'page' ? [pid] : Object.keys(S.byId).filter(i => M[i]), o = ids.map(i => { const L = (M[i] || []).filter(m => m.k !== 'b'), x = S.byId[i], ord = i === pid ? $$('[data-sec]').map(s => s.id) : null; if (ord) L.sort((a, c) => ord.indexOf(a.sec) - ord.indexOf(c.sec) || a.s - c.s); let h = ''; return L.length ? x.c.code + ' · ' + x.x.t + '\n' + L.map(m => (m.h !== h ? '\n' + (h = m.h) + '\n' : '') + '- ' + m.x).join('\n') : ''; }).filter(Boolean).join('\n\n'); if (o) copy(o); else toast('No coloured text yet'); } else if ('ex' in t.dataset) { const f = new Blob([JSON.stringify({ l2t3: 1, marks: all(), pins: pins() })], { type: 'application/json' }), a = el('a'); a.href = URL.createObjectURL(f); a.download = 'l2t3-marks.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } else if ('im' in t.dataset) { const i = el('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = async () => { try { const j = JSON.parse(await i.files[0].text()); if (!j.l2t3) throw 0; const M = all(); for (const k in j.marks) if (S.byId[k]) { const have = new Set((M[k] || []).map(m => m.i)); M[k] = (M[k] || []).concat(j.marks[k].filter(m => !have.has(m.i))); } save(M); S.set('pins', [...new Set([...pins(), ...(j.pins || [])])]); location.reload(); } catch (x) { body.insertAdjacentHTML('afterbegin', '<p class="err">That file is not a marks file from this site.</p>'); } }; i.click(); } };
    paint(); $('[data-x]', p).focus();
  });
}
function goMark(i, sec) { const k = $(`[data-h="${i}"]`) || d.getElementById(sec); if (!k) return; k.scrollIntoView({ block: 'center' }); k.classList.add('flash'); setTimeout(() => k.classList.remove('flash'), 1700); }
const pend = S.get('go', null); if (pend && pid) { S.set('go', null); const m = (all()[pid] || []).find(m => m.i === pend); if (m) addEventListener('load', () => setTimeout(() => goMark(pend, m.sec), 60)); }

/* search. nm: small letters, ⁿ and ₁ as n and 1, one character for one character, so positions stay the same */
const nm = s => [...String(s)].map(c => { const k = c.normalize('NFKD'); return k.length === c.length ? k : c; }).join('').toLowerCase();
let ix; const load = () => ix ? Promise.resolve() : new Promise((ok, no) => { const s = el('script'); s.src = S.base + 'assets/js/search-index.js'; s.onload = () => { ix = window.L2T3_INDEX; (window.L2T3_SIMS || []).forEach(x => { x.T = nm(x[1]); x.K = nm(x.slice(1).join(' ') + ' simulation'); }); ix.forEach(r => { r.H = nm(r[2]); r.T = nm(r[3] + ' ' + (r[4] || '')); }); ok(); }; s.onerror = no; d.head.append(s); });
function findPanel(first) {
  open('find', `<div class="ph">${S.i('find')}<input type="text" style="font-size:18px" placeholder="Search lessons, papers, simulations" aria-label="Search" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="bm" style="margin:0" data-x aria-label="Close">${S.i('x')}</button></div><div class="pb" role="listbox"></div>`, p => {
    const i = $('input', p), body = $('.pb', p); let sel = 0; $('[data-x]', p).onclick = close; i.focus();
    const run = () => { const q = nm(i.value.replace(/[\^_]/g, '')).trim().split(/\s+/).filter(Boolean); let R; if (!q.length) { R = S.courses.flatMap(c => S.items(c, b.dataset.p || S.get('part', 'mid')).filter(x => !me || x.c === me.c).slice(0, me ? 20 : 3)).map(x => ({ x, h: '', t: '' })); } else { R = ix.map(e => { const [id, sec, h, t] = e; const x = S.byId[id]; if (!x) return null; const H = e.H, T = e.T, P = (x.x.t + ' ' + x.c.code + ' ' + x.c.name + ' ' + x.c.short).toLowerCase(); let sc = 0; for (const w of q) { const a = H.includes(w) ? (H.startsWith(w) ? 9 : 6) : 0, z = P.includes(w) ? 3 : 0, y = T.includes(w) ? 1.5 : 0; if (!(a || z || y)) return null; sc += a + z + y; } if (me && x.c === me.c) sc += 1; if (!sec) sc += 1; return { x, sec, h, t, sc }; }).filter(Boolean).sort((a, c) => c.sc - a.sc).slice(0, 24); }
      const hi = s => { let r = esc(s); q.forEach(w => { r = r.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![^<]*>)', 'ig'), '<u>$1</u>'); }); return r; }; const snip = t => { const T = nm(t), k = q.map(w => T.indexOf(w)).filter(z => z >= 0)[0] || 0; const a = k < 60 ? 0 : k - 40; return (a ? '…' : '') + t.slice(a, a + 130); }; sel = 0;
      const Z = !q.length ? [] : (window.L2T3_SIMS || []).filter(x => q.every(w => x.K.includes(w))).sort((a, c) => q.filter(w => c.T.includes(w)).length - q.filter(w => a.T.includes(w)).length).slice(0, 3); const zs = Z.map((x, k) => `<a class="hit" role="option" aria-selected="${k === 0 && !R.length}" href="${S.url('simulations/' + x[0] + '/')}"><b>${hi(x[1])}</b><small>${x[4]} · Simulation</small></a>`).join('');
      const G = R.map((r, k) => { const s = r.t ? snip(r.t) : ''; return `<a class="hit" role="option" aria-selected="${k === 0}" href="${S.url(r.x.path + (r.sec ? '#' + r.sec : ''))}"><b>${hi(r.h || r.x.x.t)}</b><small>${r.x.c.code} · ${r.h ? r.x.x.t : r.x.solved ? 'Solved paper' : 'Lesson ' + r.x.x.n}</small>${s ? `<small class="x">${hi(s)}</small>` : ''}</a>`; }); /* the best lesson first, then the simulations */ body.innerHTML = G.length || zs ? (G[0] || '') + zs + G.slice(1).join('') : '<p class="none">No match. Try a shorter word.</p>'; };
    load().then(run, () => { body.innerHTML = '<p class="err">Search could not load.</p>'; }); if (first) i.value = first; i.oninput = () => ix && run();
    p.onkeydown = e => { const L = $$('.hit', body); if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!L.length) return; L[sel].setAttribute('aria-selected', false); sel = (sel + (e.key === 'ArrowDown' ? 1 : L.length - 1)) % L.length; L[sel].setAttribute('aria-selected', true); L[sel].scrollIntoView({ block: 'nearest' }); } else if (e.key === 'Enter' && L[sel]) { e.preventDefault(); L[sel].click(); } }; body.onclick = e => { if (e.target.closest('.hit')) setTimeout(close, 0); };
  });
}

/* course picker on phones */
function coursePop(btn) { const o = $('.pop'); if (o) return o.remove(); const c = S.course, part = b.dataset.p || 'mid'; const p = el('div', 'pop', S.courses.map(k => `<div class="it${k === c ? ' cur' : ''}"><a class="nm" href="${S.url(k.slug + '/' + part + '/')}"><small>${k.code}</small>${k.name}</a><a class="chip" href="${S.url(k.slug + '/mid/')}"${k === c && part === 'mid' && !me ? ' aria-current="true"' : ''}>Mid</a><a class="chip" href="${S.url(k.slug + '/final/')}"${k === c && part === 'final' ? ' aria-current="true"' : ''}>Final</a></div>`).join('')); p.style.position = 'fixed'; p.style.top = btn.offsetTop + btn.offsetHeight + 6 + 'px'; p.style.left = '8px'; b.append(p); const off = e => { if (!p.contains(e.target) && !btn.contains(e.target)) { p.remove(); d.removeEventListener('pointerdown', off); } }; d.addEventListener('pointerdown', off); }

/* actions */
d.addEventListener('click', e => { const t = e.target.closest('[data-act],[data-pin],[data-unpin],[data-bm]'); if (!t) return; if (t.dataset.pin) { e.preventDefault(); togglePin(t.dataset.pin); } else if (t.dataset.unpin) { e.preventDefault(); togglePin(t.dataset.unpin); } else if (t.dataset.bm) toggleBM(t.dataset.bm); else ({ find: findPanel, marks: marksPanel, theme, course: () => coursePop(t) })[t.dataset.act](); });
d.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); clearSel(); hidePen(); const o = $('.pop'); if (o) o.remove(); return; } if (shut || e.altKey || e.defaultPrevented) return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); findPanel(); return; } if (e.ctrlKey || e.metaKey) return; const a = d.activeElement; if (a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.nodeName)) return; if (e.key === '/') { e.preventDefault(); findPanel(); } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && (a === b || !a)) { const g = nb[e.key === 'ArrowLeft' ? 0 : 1]; if (g) location.href = S.url(g.path); } });

/* previous / next, dock, contents, reading position */
let nb = [null, null];
if (me) {
  const L = S.items(me.c, me.p), k = L.findIndex(x => x.id === pid); nb = [L[k - 1], L[k + 1]]; const lab = x => x.solved ? 'Solved ' + x.x.h : (/^Session/.test(x.x.t) ? '' : x.x.n + ' ') + x.x.t;
  const N = $('#next'); if (N) N.innerHTML = (nb[0] ? `<a href="${S.url(nb[0].path)}" rel="prev"><small>Previous</small><b>${lab(nb[0])}</b></a>` : '<span></span>') + (nb[1] ? `<a href="${S.url(nb[1].path)}" rel="next"><small>Next</small><b>${lab(nb[1])}</b></a>` : `<a href="${S.url(me.c.slug + '/' + me.p + '/')}"><small>End of ${me.p === 'final' ? 'Final' : 'Mid'}</small><b>Back to ${me.c.code}</b></a>`);
  const dk = el('nav'); dk.id = 'dock'; dk.setAttribute('aria-label', 'Page tools'); dk.innerHTML = (nb[0] ? `<a href="${S.url(nb[0].path)}" aria-label="Previous: ${lab(nb[0])}">${S.i('l')}</a>` : `<span aria-disabled="true">${S.i('l')}</span>`) + `<button data-act="find" aria-label="Search">${S.i('find')}</button><a href="${S.url('simulations/')}" aria-label="Simulations">${S.i('sim')}</a><button data-act="marks" aria-label="Your marks">${S.i('pen')}</button>` + (nb[1] ? `<a href="${S.url(nb[1].path)}" aria-label="Next: ${lab(nb[1])}">${S.i('r')}</a>` : `<span aria-disabled="true">${S.i('r')}</span>`); b.append(dk);
  const secs = $$('[data-sec]', root), links = $$('.toc a'); let cur; const spy = () => { const y = scrollY + $('#top').offsetHeight + 60; let c = secs[0]; for (const s of secs) if (s.offsetTop <= y) c = s; if (innerHeight + scrollY >= d.documentElement.scrollHeight - 4) c = secs[secs.length - 1]; if (c !== cur) { cur = c; links.forEach(a => a.classList.toggle('on', a.hash === '#' + c.id)); const on = links.find(a => a.classList.contains('on')); if (on) on.scrollIntoView({ block: 'nearest' }); } };
  addEventListener('scroll', spy, { passive: true }); spy(); S.at = () => cur;
}
/* ---------- the bar, the place in the text, the button to the top ---------- */
{
  let y0 = scrollY, tm = 0, lab = 0, hold = 0, keep = null, far = null, W = innerWidth; const H = d.documentElement, top = $('#top');
  const end = () => innerHeight + scrollY >= H.scrollHeight - 30;
  /* a place: [section, number of the block in it, how far into the block, its first words] */
  const LINES = 'p,li,tr,h2,h3,h4,pre,summary,dt,dd,.fig,.sim,.box,.katex-display', blocks = s => $$(LINES, s).filter(x => { const k = x.parentElement.closest('.sim,svg'); return !k || !s.contains(k); }), say = x => x.textContent.replace(/\s+/g, ' ').trim().slice(0, 40);
  const line = () => Math.max(0, top.getBoundingClientRect().bottom) + 6;
  const here = () => { if (scrollY < 200) return null; const y = line(); let s = null; for (const x of $$('[data-sec]', root)) { const q = x.getBoundingClientRect(); if (q.height && q.top <= y) s = x; } if (!s) return null; const B = blocks(s); let n = -1, f = 0, g = -1; for (let i = 0; i < B.length; i++) { const q = B[i].getBoundingClientRect(); if (!q.height) continue; if (q.top <= y && q.bottom > y) { n = i; f = (y - q.top) / q.height; } else if (q.top > y && n < 0 && g < 0) g = i; else if (q.top > y && n >= 0) break; } if (n < 0) n = g; return n < 0 ? [s.id, -1, 0, ''] : [s.id, n, +f.toFixed(3), say(B[n])]; };
  const go = p => { const s = d.getElementById(p[0]); if (!s) return false; let x = s, f = 0; if (p[1] >= 0) { const B = blocks(s), same = B[p[1]] && (say(B[p[1]]) === p[3] || B[p[1]].matches('.sim')) ? B[p[1]] : B.find(z => say(z) === p[3]); if (same) { x = same; f = p[2]; for (let k = x.parentElement; k && k !== s; k = k.parentElement) if (k.matches('details')) k.open = true; } } const q = x.getBoundingClientRect(); b.classList.remove('hide'); scrollTo({ top: Math.max(0, q.top + scrollY + f * q.height - top.offsetHeight - 6), behavior: 'instant' }); y0 = scrollY; return true; };
  const note = () => { if (!me || Date.now() < hold) return; keep = here(); const M = S.get('pos', {}); if (keep) M[pid] = keep; else delete M[pid]; S.set('pos', M); const c = keep && d.getElementById(keep[0]); S.set('last', { id: pid, sec: keep ? keep[0] : '', h: c ? c.dataset.sec : '' }); };
  /* the button. lab: for a few seconds it says what it does */
  const up = el('button', '', S.i('up') + '<span></span>'); up.id = 'up'; up.type = 'button'; up.hidden = true; const word = $('span', up); let mode = '', ut = 0;
  const show = () => { up.hidden = !(mode || scrollY > 600); up.setAttribute('aria-label', word.textContent || 'Go to the top'); up.title = up.getAttribute('aria-label'); };
  const tell = (m, t, ms) => { mode = m; word.textContent = t; $('.i', up).classList.toggle('dn', m === 'back'); clearTimeout(ut); if (m) ut = setTimeout(() => tell('', ''), ms); show(); };
  up.onclick = () => { if (mode === 'back' && far !== null) { const y = far; far = null; tell('', ''); hold = 0; scrollTo({ top: y, behavior: 'instant' }); return; } const y = scrollY; b.classList.remove('hide'); scrollTo({ top: 0, behavior: y < 4000 && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' }); if (y > 600) { far = y; tell('back', 'Back to where I was', 7000); } };
  const side = el('div'); side.id = 'side'; side.append(up); b.append(side);
  /* full screen. A browser leaves it when another page opens, so the wish is kept and the first tap there turns it on again. Not offered where the browser cannot do it (iPhone) */
  if (d.fullscreenEnabled || d.webkitFullscreenEnabled) {
    const fs = el('button'); fs.id = 'fs'; fs.type = 'button'; side.prepend(fs); const is = () => d.fullscreenElement || d.webkitFullscreenElement; let going = false;
    const wish = v => { try { if (v === undefined) return sessionStorage.getItem('l2t3:fs') === '1'; if (v) sessionStorage.setItem('l2t3:fs', '1'); else sessionStorage.removeItem('l2t3:fs'); } catch (e) { /* no storage */ } return false; };
    const draw = () => { const on = !!is(); fs.innerHTML = S.i(on ? 'small' : 'full'); fs.title = on ? 'Leave full screen' : 'Full screen'; fs.setAttribute('aria-label', fs.title); fs.setAttribute('aria-pressed', on); };
    const enter = () => { try { const q = H.requestFullscreen ? H.requestFullscreen({ navigationUI: 'hide' }) : H.webkitRequestFullscreen(); if (q && q.catch) q.catch(() => {}); } catch (e) { /* not allowed */ } };
    fs.onclick = () => { if (is()) { wish(false); (d.exitFullscreen || d.webkitExitFullscreen).call(d); } else { wish(true); enter(); } };
    const change = () => { draw(); if (!is() && !going && !d.hidden) wish(false); }; d.addEventListener('fullscreenchange', change); d.addEventListener('webkitfullscreenchange', change);
    addEventListener('beforeunload', () => { going = true; }); addEventListener('pagehide', () => { going = true; }); addEventListener('pageshow', () => { going = false; draw(); });
    d.addEventListener('click', e => { if (wish() && !is() && !fs.contains(e.target) && !e.target.closest('a[href]')) enter(); }); draw();
  }
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - y0) > 8) { b.classList.toggle('hide', y > y0 && y > 140 && !pen && !shut && !end()); y0 = y; } show(); clearTimeout(tm); tm = setTimeout(note, 250); }, { passive: true });
  addEventListener('pagehide', () => { clearTimeout(tm); note(); }); d.addEventListener('visibilitychange', () => { if (d.hidden) { clearTimeout(tm); note(); } });
  /* turning the phone changes every line, so go to the same paragraph again */
  addEventListener('resize', () => { if (innerWidth === W) return; W = innerWidth; if (!keep) return; const p = keep; hold = Date.now() + 500; clearSel(); requestAnimationFrame(() => { go(p); setTimeout(() => { go(p); }, 120); }); });
  if (me) {
    const nav = (performance.getEntriesByType('navigation')[0] || {}).type || 'navigate', p = (S.get('pos', {}) || {})[pid], goesTo = pend || (location.hash && nav === 'navigate');
    if (!goesTo && p && go(p)) {
      keep = p; hold = Date.now() + 2500; let free = false; const stop = () => { if (free) return; free = true; hold = 0; ro.disconnect(); }, again = () => { if (!free) go(p); };
      /* formulas, fonts and simulations may still change the height above: stay on the paragraph until the reader moves */
      const ro = new ResizeObserver(again); ro.observe(root); ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, stop, { once: true, passive: true, capture: true })); addEventListener('load', () => { again(); setTimeout(stop, 900); }); setTimeout(stop, 2500);
      if (scrollY > 400) tell('top', 'Start from the top', 7000);
      const L = S.at && S.at(); S.set('last', { id: pid, sec: p[0], h: (d.getElementById(p[0]) || L || { dataset: {} }).dataset.sec || '' });
    } else if (!goesTo) S.set('last', { id: pid, sec: '', h: '' });
    /* moving inside the page with Back works as usual */
    if ('scrollRestoration' in history) addEventListener('load', () => setTimeout(() => { history.scrollRestoration = 'auto'; }, 800));
  }
  show();
}

/* ---------- a page that was left open for a long time ---------- */
/* When the phone comes back to it, look if the site has a newer version. If so, load it; the reader stays at the same paragraph. */
if (/^http/.test(location.protocol)) {
  const mine = (($('script[src*="shell.js"]') || {}).src || '').split('v=')[1], nav = (performance.getEntriesByType('navigation')[0] || {}).type; let left = 0;
  const look = () => fetch(S.base + 'assets/version.txt?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(v => { v = v.trim(); let seen = ''; try { seen = sessionStorage.getItem('l2t3:v'); } catch (e) { return; } if (!/^\w{6,12}$/.test(v) || !mine || v === mine || v === seen || d.hidden || sel || shut || /^(INPUT|TEXTAREA)$/.test(d.activeElement.nodeName)) return; sessionStorage.setItem('l2t3:v', v); location.reload(); }).catch(() => {});
  d.addEventListener('visibilitychange', () => { if (d.hidden) left = Date.now(); else if (left && Date.now() - left > 3e5) look(); }); if (nav === 'back_forward' || nav === 'reload') setTimeout(look, 300);
}

/* ---------- the list of simulations ---------- */
if ($('#simq')) {
  const q = $('#simq'), C = $$('.simc'); C.forEach(c => { c.K = nm(c.dataset.k); }); let sub = location.hash.slice(1); try { q.value = sessionStorage.getItem('l2t3:simq') || ''; } catch (e) { /* no storage */ }
  const run = () => { const w = nm(q.value.replace(/[\^_]/g, '')).trim().split(/\s+/).filter(Boolean); let n = 0; C.forEach(c => { const on = (!sub || c.dataset.c.split(' ').includes(sub)) && w.every(k => c.K.includes(k)); c.hidden = !on; if (on) n++; }); $$('.simg').forEach(g => { g.hidden = !$$('.simc', g).some(c => !c.hidden); }); $('#sim0').hidden = n > 0; $$('[data-sc]').forEach(x => { const on = x.dataset.sc === sub; x.setAttribute('aria-pressed', on); if (on) { const r = x.parentNode; r.scrollLeft = x.offsetLeft - r.offsetLeft - 60; } }); try { sessionStorage.setItem('l2t3:simq', q.value); } catch (e) { /* no storage */ } };
  const pick = () => { sub = $$('[data-sc]').some(x => x.dataset.sc === location.hash.slice(1)) ? location.hash.slice(1) : ''; run(); };
  $$('[data-sc]').forEach(x => { x.onclick = () => { sub = x.dataset.sc; history.replaceState(null, '', sub ? '#' + sub : location.pathname + location.search); run(); scrollTo({ top: 0, behavior: 'instant' }); }; }); q.oninput = run; addEventListener('hashchange', pick); pick(); if (sub) addEventListener('load', () => scrollTo({ top: 0, behavior: 'instant' }));
}

/* scrolling tables and figures should be reachable by keyboard */
const more = x => x.toggleAttribute('data-more', x.scrollLeft + x.clientWidth < x.scrollWidth - 6);
/* Tables that do not fit. A little too wide: tighter cells. On a phone also: few rows and many columns: turned (each row becomes a column). Two equal halves side by side: one under the other. Anything else scrolls sideways and keeps its first column in view. Only classes change, never the text. */
const small = matchMedia('screen and (max-width:760px)'), TC = ['t1', 't2', 'loose', 'flip', 'fold', 'stick'];
const fitT = root => $$('.tw>table.keep,.tw>table.duo,.tw>table.itb', root).forEach(t => {
  const w = t.parentNode, big = () => w.scrollWidth > w.clientWidth + 1; if (t.classList.contains('fold')) $$('[style*=order]', t).forEach(c => c.style.removeProperty('order')); t.classList.remove(...TC); if (!big()) return;
  t.classList.add('t1'); if (!big()) return; t.classList.add('t2'); if (!big()) return; t.classList.remove('t2'); if (!t.classList.contains('keep')) { if (!small.matches) t.classList.remove('t1'); return; }
  if ($('.nb', t)) { t.classList.add('loose'); if (!big()) return; t.classList.add('t2'); if (!big()) return; t.classList.remove('t2', 'loose'); } t.classList.remove('t1'); if (!small.matches) return;
  const R = [...t.rows], h = [...R[0].cells].map(c => c.textContent.trim()), n = h.length, plain = R.every(r => r.cells.length === n && [...r.cells].every(c => c.colSpan === 1 && c.rowSpan === 1));
  let p = 1; while (p < n && !(n % p === 0 && h.every((x, i) => x === h[i % p]))) p++;
  if (plain && p > 1 && p < n) { R.forEach(r => [...r.cells].forEach((c, i) => { if (i >= p) c.style.order = i / p | 0; })); t.style.setProperty('--n', p); t.classList.add('fold'); if (!big()) return; t.classList.add('t1'); if (!big()) return; $$('[style*=order]', t).forEach(c => c.style.removeProperty('order')); t.classList.remove('fold', 't1'); }
  if (plain && n >= 7 && R.length <= 4) { t.style.setProperty('--n', n); t.classList.add('flip'); if (!big()) return; t.classList.add('t1'); if (!big()) return; t.classList.remove('flip', 't1'); }
  t.classList.add('t1'); if (R[0].cells[0].offsetWidth <= w.clientWidth * .46) t.classList.add('stick');
});
const fitAll = () => { fitT(); $$('.fig>.scroll').forEach(x => x.parentNode.classList.toggle('wide', x.scrollWidth > x.clientWidth + 2)); $$('.katex-display').forEach(x => { x.classList.remove('wr'); if (x.scrollWidth > x.clientWidth + 2 && !x.querySelector('.mtable')) x.classList.add('wr'); }); $$('.scroll,.tw,.katex-display').forEach(x => { if (x.scrollWidth > x.clientWidth + 2) { x.tabIndex = 0; if (!x.dataset.sc) { x.dataset.sc = 1; x.addEventListener('scroll', () => more(x), { passive: true }); } } more(x); }); };
fitAll(); let fw = innerWidth; addEventListener('resize', () => { if (innerWidth !== fw) { fw = innerWidth; fitAll(); } }); if (d.fonts && d.fonts.ready) d.fonts.ready.then(fitAll); d.addEventListener('toggle', fitAll, true); S.fitAll = fitAll;
$$('.sim').forEach(s => new MutationObserver(() => { fitT(s); $$('.tw', s).forEach(more); }).observe(s, { childList: true, subtree: true }));
/* a printed page shows the folded boxes too */
let foldedNow = []; addEventListener('beforeprint', () => { foldedNow = $$('main details:not([open])'); foldedNow.forEach(x => { x.open = true; }); }); addEventListener('afterprint', () => { foldedNow.forEach(x => { x.open = false; }); foldedNow = []; });
/* wide figures can be opened full screen (useful on phones) */
$$('.fig .scroll').forEach(s => { const v = s.querySelector('svg.d'); if (!v || parseFloat(v.style.getPropertyValue('--w')) < 430) return; const z = el('button', 'zoom', S.i('full')); z.setAttribute('aria-label', 'Open this figure full screen'); z.title = 'Full screen'; z.onclick = () => open('full', `<div class="ph"><b>Figure</b><button class="bm" style="margin:0" data-x aria-label="Close">${S.i('x')}</button></div><div class="fz"></div>`, p => { const c = v.cloneNode(true), w = parseFloat(v.style.getPropertyValue('--w')), h = w * v.viewBox.baseVal.height / v.viewBox.baseVal.width, F = $('.fz', p); c.classList.remove('play'); F.append(c); /* a wide figure is turned sideways on an upright phone, so all of it is visible */ const lay = () => { if (!p.isConnected) return removeEventListener('resize', lay); const A = F.clientWidth - 20, H = F.clientHeight - 20, up = Math.min(A / w, H / h, 1.7), side = Math.min(H / w, A / h, 1.7); if (up < .92 && side > up * 1.15) { const k = Math.max(side, .7); F.classList.add('turn'); c.style.cssText = `width:${w * k}px;height:${h * k}px;max-width:none;min-width:0;margin:0;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(90deg)`; } else { F.classList.remove('turn'); c.style.cssText = `width:${w * Math.max(up, .9)}px;max-width:none;min-width:0;height:auto`; } }; lay(); addEventListener('resize', lay); $('[data-x]', p).onclick = close; $('[data-x]', p).focus(); }); s.parentNode.insertBefore(z, s); });
paintPins(); paintBM(); addEventListener('pageshow', () => { paintPins(); paintBM(); });
/* answer lists: hide them to practise, tap one to see it */
d.querySelectorAll('.rl').forEach(r => { const b = $('.rl-t', r); b.onclick = () => { const h = r.classList.toggle('hid'); b.setAttribute('aria-pressed', h); b.textContent = h ? 'Show all answers' : 'Hide the answers'; r.querySelectorAll('.show').forEach(x => x.classList.remove('show')); r.querySelectorAll('td.re').forEach(x => { if (h) { x.tabIndex = 0; x.setAttribute('role', 'button'); x.setAttribute('aria-label', 'Show the answer'); } else { x.removeAttribute('tabindex'); x.removeAttribute('role'); x.removeAttribute('aria-label'); } }); }; const open = x => { if (x && r.classList.contains('hid')) { x.classList.add('show'); x.removeAttribute('aria-label'); x.removeAttribute('role'); } }; r.addEventListener('click', e => open(e.target.closest('td.re'))); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const x = e.target.closest('td.re'); if (x) { e.preventDefault(); open(x); } } }); });
/* math inside simulations */
S.katex = () => window.katex ? Promise.resolve(window.katex) : new Promise(ok => { const s = el('script'); s.src = S.base + 'assets/katex/katex.min.js'; s.onload = () => ok(window.katex); d.head.append(s); });
S.tex = (node, t, disp) => S.katex().then(k => k.render(t, node, { displayMode: disp !== false, throwOnError: false }));
S.el = el; S.esc = esc;
})();
