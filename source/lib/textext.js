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
