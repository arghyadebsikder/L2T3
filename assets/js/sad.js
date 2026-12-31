/* Data flow diagrams: follow the data one arrow at a time. Decision trees: answer the questions and watch the path. */
(function () {
'use strict';
const S = window.L2T3, el = S.el, esc = S.esc;
const put = (f, x) => { const c = f.querySelector('figcaption'); f.insertBefore(x, c); };
document.querySelectorAll('[data-dfd]').forEach(f => {
  const L = JSON.parse(f.dataset.dfd), svg = f.querySelector('svg'), sc = f.querySelector('.scroll'), bar = el('div', 'step-bar'); let k = -1; const go = el('button', 'chip sm', 'Follow the data'); bar.append(go); put(f, bar);
  const show = () => { svg.classList.toggle('play', k >= 0); svg.querySelectorAll('.fl0,.ft').forEach(g => { const i = +g.dataset.i; g.classList.toggle('cur', i === k); g.classList.toggle('done', k >= 0 && i < k); }); bar.innerHTML = ''; if (k < 0) { bar.append(go); return; }
    const b = el('button', 'chip sm', 'Back'), n = el('button', 'chip sm', k === L.length - 1 ? 'Done' : 'Next'), x = el('button', 'chip sm', 'Show all'); b.onclick = () => { k = Math.max(0, k - 1); show(); }; n.onclick = () => { k = k === L.length - 1 ? -1 : k + 1; show(); }; x.onclick = () => { k = -1; show(); }; const [a, c, t] = L[k]; bar.append(b, n, x, el('div', 'now', `${k + 1} of ${L.length} · ${esc(a)} → ${esc(c)}${t ? ': <b>' + esc(t) + '</b>' : ''}`));
    const g = svg.querySelector(`.fl0[data-i="${k}"]`); if (g && sc && sc.scrollWidth > sc.clientWidth) { const r = g.getBoundingClientRect(), s = sc.getBoundingClientRect(); sc.scrollBy({ left: r.left + r.width / 2 - s.left - s.width / 2, behavior: 'smooth' }); } n.focus({ preventScroll: true }); };
  go.onclick = () => { k = 0; show(); };
});
document.querySelectorAll('[data-tree]').forEach(f => {
  const R = JSON.parse(f.dataset.tree), svg = f.querySelector('svg'), sc = f.querySelector('.scroll'), T = f.dataset.table && document.getElementById(f.dataset.table), bar = el('div', 'step-bar'); let P = null; put(f, bar);
  const show = () => { svg.querySelectorAll('.on').forEach(x => x.classList.remove('on')); if (T) T.querySelectorAll('.on').forEach(x => x.classList.remove('on')); bar.innerHTML = ''; if (!P) { const b = el('button', 'chip sm', 'Try a case'); b.onclick = () => { P = [R]; show(); }; bar.append(b); return; }
    P.forEach(n => svg.querySelectorAll(`[data-t="${n.i}"]`).forEach(g => g.classList.add('on'))); const n = P[P.length - 1]; if (n.c.length) { bar.append(el('div', 'now', `<b>${esc(n.t)}</b>`)); n.c.forEach(c => { const b = el('button', 'chip sm', esc(c.l)); b.onclick = () => { P.push(c); show(); }; bar.append(b); }); } else { bar.append(el('div', 'now', `Result: <b>${esc(n.t)}</b>${T ? ` (rule R${n.r} in the table)` : ''}`)); if (T) T.querySelectorAll(`[data-r="${n.r}"]`).forEach(x => x.classList.add('on')); }
    const s = el('button', 'chip sm', 'Start again'); s.onclick = () => { P = [R]; show(); }; if (P.length > 1) bar.append(s); const g = svg.querySelector(`.tn[data-t="${n.i}"]`); if (g && sc && sc.scrollWidth > sc.clientWidth) { const r = g.getBoundingClientRect(), q = sc.getBoundingClientRect(); sc.scrollBy({ left: r.left + r.width / 2 - q.left - q.width / 2, behavior: 'smooth' }); } }; show();
});
})();
