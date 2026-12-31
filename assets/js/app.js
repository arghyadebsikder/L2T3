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
  if (L) h += `<div class="sec-t">Continue reading</div><div class="cards"><a class="card" href="${S.url(L.path + (last.sec ? '#' + last.sec : ''))}"><small>${L.c.code} ${L.solved ? 'solved paper' : 'lesson ' + L.x.n}</small><b>${L.x.t}</b>${last.h ? `<small>${esc(last.h)}</small>` : ''}</a></div>`;
  h += `<div class="sec-t">Pinned</div>` + (p.length ? '<div class="cards">' + p.map(i => { const x = S.byId[i]; return `<div style="position:relative"><a class="card" href="${S.url(x.path)}"><small>${x.c.code} ${x.solved ? 'solved paper' : 'lesson ' + x.x.n}</small><b>${x.x.t}</b></a><button class="bm" style="position:absolute;right:4px;top:4px;margin:0" data-unpin="${i}" aria-label="Unpin ${x.x.t}" title="Unpin">${S.i('x')}</button></div>`; }).join('') + '</div>' : '<p class="soon" style="margin:0">Open any lesson and tap “Pin to home”. It will wait for you here.</p>');
  box.innerHTML = h;
}

/* Mid or Final on the home page */
if ($('[data-list]')) { const show = p => { $$('[data-list]').forEach(x => { x.hidden = x.dataset.list !== p; }); $$('[data-part]').forEach(x => x.setAttribute('aria-pressed', x.dataset.part === p)); }; $$('[data-part]').forEach(x => { x.onclick = () => { show(x.dataset.part); S.set('part', x.dataset.part); }; }); if (S.get('part', 'mid') === 'final') show('final'); }

/* ---------- marker ---------- */
const root = $('main'), all = () => S.get('marks', {}), save = m => S.set('marks', m);
const SKIP = '.tl,button,input,select,textarea,svg,.sim,.fa-run,.step-bar,.katex-mathml,.no-mark,.hint,.rec,script,style';
const LAYOUT = /^(TABLE|TBODY|THEAD|TR|UL|OL|DL|SECTION|MAIN|DIV|FIGURE)$/;
function units(sec) { const o = []; let p = 0; (function walk(n) { if (n.nodeType === 3) { if (!n.data || (LAYOUT.test(n.parentNode.nodeName) && !n.data.trim())) return; o.push({ n, p, l: n.data.length, t: n.data }); p += n.data.length; } else if (n.nodeType === 1) { if (n.classList.contains('katex')) { const a = n.querySelector('annotation'); o.push({ a: n, p, l: 1, t: '\uFFFC', tex: a ? a.textContent : '' }); p++; return; } if (n.matches(SKIP)) return; n.childNodes.forEach(walk); } })(sec); return o; }
const text = u => u.map(x => x.t).join('');
const pretty = (u, s, e) => { let r = ''; for (const x of u) { const a = Math.max(s, x.p), z = Math.min(e, x.p + x.l); if (a < z) r += x.a ? ' ' + tex(x.tex) + ' ' : x.t.slice(a - x.p, z - x.p); } return r.replace(/\u2060/g, '').replace(/\s+/g, ' ').trim(); };
const tex = t => t.replace(/\\(?:text|mathrm|textbf|mathbf|operatorname)\{([^}]*)\}/g, '$1').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\\times/g, '×').replace(/\\cdot/g, '·').replace(/\\log/g, 'log').replace(/\\Sigma|\\sum/g, 'Σ').replace(/\\(?:left|right|,|;|quad|!)/g, '').replace(/\\oplus/g, '⊕').replace(/\\varepsilon|\\epsilon/g, 'ε').replace(/\\delta/g, 'δ').replace(/\\approx/g, '≈').replace(/\\to|\\rightarrow/g, '→').replace(/[{}\\]/g, '').replace(/\s+/g, ' ');
function apply(m) {
  const sec = d.getElementById(m.sec); if (!sec) return false; const u = units(sec), T = text(u); let { s, e } = m;
  if (T.slice(s, e) !== m.q) { let i = m.b ? T.indexOf(m.b + m.q) : -1; if (i >= 0) i += m.b.length; else i = T.indexOf(m.q); if (i < 0) return false; s = i; e = i + m.q.length; }
  for (const x of u) { const a = Math.max(s, x.p), z = Math.min(e, x.p + x.l); if (a >= z) continue; if (x.a) { x.a.classList.add('hl', 'hl-' + m.c); x.a.dataset.h = m.i; continue; } let n = x.n; if (z - x.p < n.data.length) n.splitText(z - x.p); if (a > x.p) n = n.splitText(a - x.p); const k = el('mark', 'hl hl-' + m.c); k.dataset.h = m.i; n.parentNode.insertBefore(k, n); k.append(n); }
  return true;
}
const unapply = i => $$(`[data-h="${i}"]`).forEach(k => { if (k.nodeName === 'MARK') { const p = k.parentNode; while (k.firstChild) p.insertBefore(k.firstChild, k); k.remove(); p.normalize(); } else { k.classList.remove('hl', 'hl-y', 'hl-g', 'hl-b', 'hl-p'); delete k.dataset.h; } });
function add(range, c) {
  const M = all(), L = M[pid] = M[pid] || []; let made = 0;
  for (const sec of $$('[data-sec]', root)) { if (!range.intersectsNode(sec)) continue; const u = units(sec); let s = -1, e = -1; for (const x of u) { const n = x.a || x.n; if (!range.intersectsNode(n)) continue; let a = 0, z = x.l; if (x.n) { if (n === range.startContainer) a = range.startOffset; if (n === range.endContainer) z = range.endOffset; } if (a >= z) continue; if (s < 0) s = x.p + a; e = x.p + z; } if (s < 0) continue;
    const T = text(u); while (s < e && /\s/.test(T[s])) s++; while (e > s && /\s/.test(T[e - 1])) e--; if (s >= e) continue;
    L.filter(o => o.k !== 'b' && o.sec === sec.id && o.s >= s && o.e <= e).forEach(o => { unapply(o.i); L.splice(L.indexOf(o), 1); });
    const m = { i: Date.now().toString(36) + (made++), sec: sec.id, s, e, q: T.slice(s, e), b: T.slice(Math.max(0, s - 24), s), c, x: pretty(u, s, e).slice(0, 240), h: sec.dataset.sec }; L.push(m); apply(m); }
  if (made) { save(M); S.set('pen', c); } return made;
}
const drop = i => { unapply(i); const M = all(); for (const p in M) { M[p] = M[p].filter(m => m.i !== i); if (!M[p].length) delete M[p]; } save(M); paintBM(); };
const recolour = (i, c) => { const M = all(); (M[pid] || []).forEach(m => { if (m.i === i) { m.c = c; unapply(i); apply(m); } }); save(M); S.set('pen', c); };

/* section bookmarks */
const paintBM = () => { const L = all()[pid] || []; $$('[data-bm]').forEach(x => { const on = L.some(m => m.k === 'b' && m.sec === x.dataset.bm); x.setAttribute('aria-pressed', on); x.title = on ? 'Bookmarked' : 'Bookmark this section'; }); };
const toggleBM = sec => { const M = all(), L = M[pid] = M[pid] || [], i = L.findIndex(m => m.k === 'b' && m.sec === sec); if (i >= 0) L.splice(i, 1); else L.push({ i: Date.now().toString(36) + 'b', k: 'b', sec, h: d.getElementById(sec).dataset.sec }); if (!L.length) delete M[pid]; save(M); paintBM(); };

/* pen toolbar */
let pen; const hidePen = () => { if (pen) { pen.remove(); pen = null; b.classList.remove('penning'); } };
const COL = { y: 'Yellow', g: 'Green', b: 'Blue', p: 'Pink' };
function showPen(rect, pick, del) {
  hidePen(); pen = el('div'); pen.id = 'pen'; pen.y0 = scrollY; pen.setAttribute('role', 'toolbar'); pen.setAttribute('aria-label', 'Marker');
  for (const c in COL) { const x = el('button', '', `<i class="hl-${c}"></i>`); x.setAttribute('aria-label', COL[c] + ' marker'); x.title = COL[c]; x.onpointerdown = e => e.preventDefault(); x.onclick = () => { pick(c); hidePen(); }; pen.append(x); }
  if (del) { const x = el('button', '', S.i('bin')); x.setAttribute('aria-label', 'Remove mark'); x.title = 'Remove'; x.onpointerdown = e => e.preventDefault(); x.onclick = () => { del(); hidePen(); }; pen.append(x); }
  b.append(pen); if (touch.matches) { pen.classList.add('dockd'); return; }
  const w = pen.offsetWidth, h = pen.offsetHeight; let x = rect.left + rect.width / 2 - w / 2, y = rect.top - h - 8; if (y < $('#top').getBoundingClientRect().bottom + 4) y = rect.bottom + 8; pen.style.left = Math.max(8, Math.min(innerWidth - w - 8, x)) + 'px'; pen.style.top = Math.min(innerHeight - h - 8, y) + 'px';
}
if (pid && root) {
  let t; const check = () => { const s = getSelection(); if (!s.rangeCount || s.isCollapsed) { if (pen && !pen.dataset.k) hidePen(); return; } const r = s.getRangeAt(0); const A = r.commonAncestorContainer, n = A.nodeType === 1 ? A : A.parentNode; if (!root.contains(n) || !s.toString().trim() || n.closest('.sim,.fa-run,input,textarea')) return; const rg = r.cloneRange(); showPen(r.getBoundingClientRect(), c => { add(rg, c); getSelection().removeAllRanges(); }); };
  d.addEventListener('selectionchange', () => { clearTimeout(t); t = setTimeout(check, touch.matches ? 350 : 220); });
  root.addEventListener('click', e => { const k = e.target.closest('[data-h]'); if (!k || !getSelection().isCollapsed || e.target.closest('a')) return; e.stopPropagation(); const i = k.dataset.h; showPen(k.getBoundingClientRect(), c => recolour(i, c), () => drop(i)); pen.dataset.k = 1; });
  d.addEventListener('pointerdown', e => { if (pen && !pen.contains(e.target) && !(e.target.closest && e.target.closest('[data-h]'))) hidePen(); });
  addEventListener('scroll', () => { if (pen && !pen.classList.contains('dockd') && Math.abs(scrollY - pen.y0) > 60) hidePen(); }, { passive: true });
  (all()[pid] || []).filter(m => m.k !== 'b').forEach(apply);
}

/* ---------- panels ---------- */
let shut = null, back = null;
function open(cls, html, after) { close(); back = d.activeElement; const sc = el('div', 'scrim'), p = el('div', 'panel ' + cls, html); p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); sc.onclick = close; b.append(sc, p); d.documentElement.style.overflow = 'hidden'; shut = () => { sc.remove(); p.remove(); d.documentElement.style.overflow = ''; shut = null; if (back && back.focus) back.focus({ preventScroll: true }); }; after(p); return p; }
function close() { if (shut) shut(); }
function marksPanel() {
  const M = all(); let view = pid && (M[pid] || []).length ? 'page' : 'all';
  open('side', `<div class="ph"><b>Your marks</b>${pid ? '<button class="chip sm" data-v="page">This page</button><button class="chip sm" data-v="all">All</button>' : ''}<button class="bm" style="margin:0" data-x aria-label="Close">${S.i('x')}</button></div><div class="pb"></div><div class="pf"><button class="chip sm" data-ex>Save to a file</button><button class="chip sm" data-im>Load from a file</button></div>`, p => {
    const body = $('.pb', p); const item = (id, m) => { const x = S.byId[id]; return `<div class="mk"><a href="${S.url(x.path + '#' + m.sec)}" data-go="${m.i}" data-p="${id}">${m.k === 'b' ? `<span><b>${esc(m.h)}</b></span><small>Bookmarked section</small>` : `<span><em class="hl-${m.c}">${esc(m.x)}</em></span><small>${esc(m.h)}</small>`}</a><button class="bm" data-del="${m.i}" aria-label="Remove">${S.i('bin')}</button></div>`; };
    const paint = () => { const M = all(); $$('[data-v]', p).forEach(x => x.setAttribute('aria-pressed', x.dataset.v === view)); const ids = view === 'page' ? [pid] : Object.keys(S.byId).filter(i => M[i]); const h = ids.map(i => { const L = (M[i] || []).slice(); if (!L.length) return ''; const x = S.byId[i]; const ord = i === pid ? $$('[data-sec]').map(s => s.id) : null; if (ord) L.sort((a, c) => ord.indexOf(a.sec) - ord.indexOf(c.sec) || (a.s || -1) - (c.s || -1)); return (view === 'all' ? `<div class="pg">${x.c.code} · ${x.x.t}</div>` : '') + L.map(m => item(i, m)).join(''); }).join(''); body.innerHTML = h || `<p class="none">${view === 'page' ? 'Nothing marked on this page yet.' : 'Nothing marked yet.'}<br>Select any text in a lesson and pick a colour, or tap ${'the bookmark next to a heading'}.</p>`; };
    p.onclick = e => { const t = e.target.closest('[data-v],[data-x],[data-del],[data-go],[data-ex],[data-im]'); if (!t) return; if (t.dataset.v) { view = t.dataset.v; paint(); } else if ('x' in t.dataset) close(); else if (t.dataset.del) { drop(t.dataset.del); paint(); } else if (t.dataset.go && t.dataset.p === pid) { e.preventDefault(); const g = t.dataset.go, m = (all()[pid] || []).find(m => m.i === g); close(); goMark(g, m && m.sec); } else if (t.dataset.go) { S.set('go', t.dataset.go); } else if ('ex' in t.dataset) { const f = new Blob([JSON.stringify({ l2t3: 1, marks: all(), pins: pins() })], { type: 'application/json' }), a = el('a'); a.href = URL.createObjectURL(f); a.download = 'l2t3-marks.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } else if ('im' in t.dataset) { const i = el('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = async () => { try { const j = JSON.parse(await i.files[0].text()); if (!j.l2t3) throw 0; const M = all(); for (const k in j.marks) if (S.byId[k]) { const have = new Set((M[k] || []).map(m => m.i)); M[k] = (M[k] || []).concat(j.marks[k].filter(m => !have.has(m.i))); } save(M); S.set('pins', [...new Set([...pins(), ...(j.pins || [])])]); location.reload(); } catch (x) { body.insertAdjacentHTML('afterbegin', '<p class="err">That file is not a marks file from this site.</p>'); } }; i.click(); } };
    paint(); $('[data-x]', p).focus();
  });
}
function goMark(i, sec) { const k = $(`[data-h="${i}"]`) || d.getElementById(sec); if (!k) return; k.scrollIntoView({ block: 'center' }); k.classList.add('flash'); setTimeout(() => k.classList.remove('flash'), 1700); }
const pend = S.get('go', null); if (pend && pid) { S.set('go', null); const m = (all()[pid] || []).find(m => m.i === pend); if (m) addEventListener('load', () => setTimeout(() => goMark(pend, m.sec), 60)); }

/* search. nm: small letters, ⁿ and ₁ as n and 1, one character for one character, so positions stay the same */
const nm = s => [...String(s)].map(c => { const k = c.normalize('NFKD'); return k.length === c.length ? k : c; }).join('').toLowerCase();
let ix; const load = () => ix ? Promise.resolve() : new Promise((ok, no) => { const s = el('script'); s.src = S.base + 'assets/js/search-index.js'; s.onload = () => { ix = window.L2T3_INDEX; ix.forEach(r => { r.H = nm(r[2]); r.T = nm(r[3] + ' ' + (r[4] || '')); }); ok(); }; s.onerror = no; d.head.append(s); });
function findPanel() {
  open('find', `<div class="ph">${S.i('find')}<input type="text" style="font-size:18px" placeholder="Search lessons and solved papers" aria-label="Search" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="bm" style="margin:0" data-x aria-label="Close">${S.i('x')}</button></div><div class="pb" role="listbox"></div>`, p => {
    const i = $('input', p), body = $('.pb', p); let sel = 0; $('[data-x]', p).onclick = close; i.focus();
    const run = () => { const q = nm(i.value.replace(/[\^_]/g, '')).trim().split(/\s+/).filter(Boolean); let R; if (!q.length) { R = S.courses.flatMap(c => S.items(c, b.dataset.p || S.get('part', 'mid')).filter(x => !me || x.c === me.c).slice(0, me ? 20 : 3)).map(x => ({ x, h: '', t: '' })); } else { R = ix.map(e => { const [id, sec, h, t] = e; const x = S.byId[id]; if (!x) return null; const H = e.H, T = e.T, P = (x.x.t + ' ' + x.c.code + ' ' + x.c.name + ' ' + x.c.short).toLowerCase(); let sc = 0; for (const w of q) { const a = H.includes(w) ? (H.startsWith(w) ? 9 : 6) : 0, z = P.includes(w) ? 3 : 0, y = T.includes(w) ? 1.5 : 0; if (!(a || z || y)) return null; sc += a + z + y; } if (me && x.c === me.c) sc += 1; if (!sec) sc += 1; return { x, sec, h, t, sc }; }).filter(Boolean).sort((a, c) => c.sc - a.sc).slice(0, 24); }
      const hi = s => { let r = esc(s); q.forEach(w => { r = r.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![^<]*>)', 'ig'), '<u>$1</u>'); }); return r; }; const snip = t => { const T = nm(t), k = q.map(w => T.indexOf(w)).filter(z => z >= 0)[0] || 0; const a = k < 60 ? 0 : k - 40; return (a ? '…' : '') + t.slice(a, a + 130); }; sel = 0;
      body.innerHTML = R.length ? R.map((r, k) => { const s = r.t ? snip(r.t) : ''; return `<a class="hit" role="option" aria-selected="${k === 0}" href="${S.url(r.x.path + (r.sec ? '#' + r.sec : ''))}"><b>${hi(r.h || r.x.x.t)}</b><small>${r.x.c.code} · ${r.h ? r.x.x.t : r.x.solved ? 'Solved paper' : 'Lesson ' + r.x.x.n}</small>${s ? `<small class="x">${hi(s)}</small>` : ''}</a>`; }).join('') : '<p class="none">No match. Try a shorter word.</p>'; };
    load().then(run, () => { body.innerHTML = '<p class="err">Search could not load.</p>'; }); i.oninput = () => ix && run();
    p.onkeydown = e => { const L = $$('.hit', body); if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!L.length) return; L[sel].setAttribute('aria-selected', false); sel = (sel + (e.key === 'ArrowDown' ? 1 : L.length - 1)) % L.length; L[sel].setAttribute('aria-selected', true); L[sel].scrollIntoView({ block: 'nearest' }); } else if (e.key === 'Enter' && L[sel]) { e.preventDefault(); L[sel].click(); } }; body.onclick = e => { if (e.target.closest('.hit')) setTimeout(close, 0); };
  });
}

/* course picker on phones */
function coursePop(btn) { const o = $('.pop'); if (o) return o.remove(); const c = S.course, part = b.dataset.p || 'mid'; const p = el('div', 'pop', S.courses.map(k => `<div class="it${k === c ? ' cur' : ''}"><span><small>${k.code}</small>${k.name}</span><a class="chip" href="${S.url(k.slug + '/mid/')}"${k === c && part === 'mid' && !me ? ' aria-current="true"' : ''}>Mid</a><a class="chip" href="${S.url(k.slug + '/final/')}"${k === c && part === 'final' ? ' aria-current="true"' : ''}>Final</a></div>`).join('')); p.style.position = 'fixed'; p.style.top = btn.offsetTop + btn.offsetHeight + 6 + 'px'; p.style.left = '8px'; b.append(p); const off = e => { if (!p.contains(e.target) && !btn.contains(e.target)) { p.remove(); d.removeEventListener('pointerdown', off); } }; d.addEventListener('pointerdown', off); }

/* actions */
d.addEventListener('click', e => { const t = e.target.closest('[data-act],[data-pin],[data-unpin],[data-bm]'); if (!t) return; if (t.dataset.pin) { e.preventDefault(); togglePin(t.dataset.pin); } else if (t.dataset.unpin) { e.preventDefault(); togglePin(t.dataset.unpin); } else if (t.dataset.bm) toggleBM(t.dataset.bm); else ({ find: findPanel, marks: marksPanel, theme, course: () => coursePop(t) })[t.dataset.act](); });
d.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); hidePen(); const o = $('.pop'); if (o) o.remove(); return; } if (shut || e.altKey || e.defaultPrevented) return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); findPanel(); return; } if (e.ctrlKey || e.metaKey) return; const a = d.activeElement; if (a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.nodeName)) return; if (e.key === '/') { e.preventDefault(); findPanel(); } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && (a === b || !a)) { const g = nb[e.key === 'ArrowLeft' ? 0 : 1]; if (g) location.href = S.url(g.path); } });

/* previous / next, dock, contents, reading position */
let nb = [null, null];
if (me) {
  const L = S.items(me.c, me.p), k = L.findIndex(x => x.id === pid); nb = [L[k - 1], L[k + 1]]; const lab = x => x.solved ? 'Solved ' + x.x.h : (/^Session/.test(x.x.t) ? '' : x.x.n + ' ') + x.x.t;
  const N = $('#next'); if (N) N.innerHTML = (nb[0] ? `<a href="${S.url(nb[0].path)}" rel="prev"><small>Previous</small><b>${lab(nb[0])}</b></a>` : '<span></span>') + (nb[1] ? `<a href="${S.url(nb[1].path)}" rel="next"><small>Next</small><b>${lab(nb[1])}</b></a>` : `<a href="${S.url(me.c.slug + '/' + me.p + '/')}"><small>End of ${me.p === 'final' ? 'Final' : 'Mid'}</small><b>Back to ${me.c.code}</b></a>`);
  const dk = el('nav'); dk.id = 'dock'; dk.setAttribute('aria-label', 'Page tools'); dk.innerHTML = (nb[0] ? `<a href="${S.url(nb[0].path)}" aria-label="Previous: ${lab(nb[0])}">${S.i('l')}</a>` : `<span aria-disabled="true">${S.i('l')}</span>`) + `<button data-act="find" aria-label="Search">${S.i('find')}</button><button data-act="marks" aria-label="Your marks">${S.i('pen')}</button>` + (nb[1] ? `<a href="${S.url(nb[1].path)}" aria-label="Next: ${lab(nb[1])}">${S.i('r')}</a>` : `<span aria-disabled="true">${S.i('r')}</span>`); b.append(dk);
  const secs = $$('[data-sec]', root), links = $$('.toc a'); let y0 = scrollY, tm, cur; const spy = () => { const y = scrollY + $('#top').offsetHeight + 60; let c = secs[0]; for (const s of secs) if (s.offsetTop <= y) c = s; if (innerHeight + scrollY >= d.documentElement.scrollHeight - 4) c = secs[secs.length - 1]; if (c !== cur) { cur = c; links.forEach(a => a.classList.toggle('on', a.hash === '#' + c.id)); const on = links.find(a => a.classList.contains('on')); if (on) on.scrollIntoView({ block: 'nearest' }); } };
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - y0) > 8) { b.classList.toggle('hide', y > y0 && y > 140 && !pen); y0 = y; } spy(); clearTimeout(tm); tm = setTimeout(() => S.set('last', { id: pid, sec: cur && scrollY > 200 ? cur.id : '', h: cur && scrollY > 200 ? cur.dataset.sec : '' }), 400); }, { passive: true }); spy(); S.set('last', { id: pid, sec: '', h: '' });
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
