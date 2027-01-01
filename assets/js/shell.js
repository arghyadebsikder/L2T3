/* Draws the header right away (runs before the page paints). Lessons come from manifest.js. */
(function () {
  var S = window.L2T3, src = document.currentScript.src, B = S.base = src.replace(/assets\/js\/shell\.js.*$/, ''), d = document, b = d.body, D = b.dataset;
  var file = location.protocol === 'file:'; S.url = function (p) { p = p || ''; var h = p.split('#'); return B + h[0] + (file && (h[0] === '' || /\/$/.test(h[0])) ? 'index.html' : '') + (h[1] ? '#' + h[1] : ''); };
  try { S.store = window.localStorage; S.store.getItem('x'); } catch (e) { S.store = null; }
  S.get = function (k, f) { try { var v = S.store.getItem('l2t3:' + k); return v === null ? f : JSON.parse(v); } catch (e) { return f; } };
  S.set = function (k, v) { try { S.store.setItem('l2t3:' + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  var th = S.get('theme', null); if (th) d.documentElement.dataset.theme = th;
  var I = S.icons = { find: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', pen: '<path d="M5 15.5 14.5 6l3.5 3.5L8.500 19H5zM12.500 8 16 11.500M4 21.500h16"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>', bm: '<path d="M7 4h10v16l-5-4-5 4z"/>', pin: '<path d="M9 4h6l-.8 6 3.300 3.500H6.500L9.800 10zM12 13.500V20"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', l: '<path d="m14.500 5-7 7 7 7"/>', r: '<path d="m9.500 5 7 7-7 7"/>', dn: '<path d="m7 10 5 5 5-5"/>', bin: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>', copy: '<rect x="8.500" y="8.500" width="11" height="11.500" rx="2"/><path d="M15.500 8.500V6a2 2 0 0 0-2-2H6.500a2 2 0 0 0-2 2v7.500a2 2 0 0 0 2 2h2"/>', share: '<path d="M12 14.500V4M8 7.500 12 3.800l4 3.700M6.500 11H5v9h14v-9h-1.500"/>', grow: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8.500 10h7M8.500 14h5"/>', up: '<path d="M12 20V5M5.500 11.500 12 5l6.500 6.500"/>', out: '<path d="M13 5h6v6M19 5l-8.500 8.500M10 6H5v13h13v-5"/>', sim: '<path d="M4 8h7.500M17 8h3M4 16h3M12.500 16H20"/><circle cx="14.300" cy="8" r="2.700"/><circle cx="9.700" cy="16" r="2.700"/>', small: '<path d="M10 4v6H4M14 20v-6h6M4 4l6 6M20 20l-6-6"/>', chk: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', full: '<path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/>' };
  S.i = function (n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; };
  S.course = S.courses.filter(function (c) { return c.id === D.c; })[0]; var c = S.course, part = D.p || 'mid'; if (c) S.set('part', part);
  S.items = function (c, p) { var P = c.parts[p]; return P.items.map(function (x) { return { c: c, p: p, x: x, id: c.id + '/' + p + '/' + x.s, path: c.slug + '/' + p + '/' + x.s + '/' }; }).concat(P.solved.map(function (x) { return { c: c, p: p, x: x, solved: 1, id: c.id + '/' + p + '/' + x.s, path: c.slug + '/' + p + '/' + x.s + '/' }; })); };
  S.byId = {}; S.courses.forEach(function (c) { ['mid', 'final'].forEach(function (p) { S.items(c, p).forEach(function (i) { S.byId[i.id] = i; }); }); });
  S.me = c && D.s ? S.byId[c.id + '/' + part + '/' + D.s] : null;
  /* a lesson opens where it was left, so the browser must not choose the place itself */
  if (S.me && 'scrollRestoration' in history) history.scrollRestoration = 'manual';
  var tools = '<div class="tools"><button class="chip find" data-act="find" aria-label="Search">' + S.i('find') + '<span>Search</span><kbd>/</kbd></button><a class="chip ic simk" href="' + S.url('simulations/') + '" aria-label="Simulations" title="Simulations"' + (b.classList.contains('sims') ? ' aria-current="page"' : '') + '>' + S.i('sim') + '</a><button class="chip ic" data-act="marks" aria-label="Your marks" title="Your marks">' + S.i('pen') + '</button><button class="chip ic" data-act="theme" aria-label="Light or dark" title="Light or dark">' + S.i('sun') + '</button></div>';
  var h = '<div class="r1">' + (b.classList.contains('home') ? '' : '<a class="chip brand" href="' + S.url('') + '" title="Home">L2T3</a>');
  function chip(i, sh) { var cur = S.me && S.me.id === i.id; return '<a class="chip" href="' + S.url(i.path) + '"' + (cur ? ' aria-current="page"' : '') + ' title="' + i.x.t + '" aria-label="' + (i.solved ? 'Solved ' : '') + i.x.t + '"><span class="n">' + (i.solved ? i.x.h : '<b>' + i.x.n + '</b> ' + i.x.h) + '</span><span class="s">' + (i.solved ? i.x.k : i.x.n) + '</span></a>'; }
  var its = c ? S.items(c, part) : [], ls = its.filter(function (i) { return !i.solved; }), sv = its.filter(function (i) { return i.solved; });
  if (c) {
    h += '<nav class="courses" aria-label="Courses">' + S.courses.map(function (k) { return '<a class="chip" href="' + S.url(k.slug + '/' + part + '/') + '" title="' + k.code + ' ' + k.name + '"' + (k === c ? ' aria-current="true"' : '') + '>' + k.short + '</a>'; }).join('') + '</nav>';
    h += '<button class="chip cp" data-act="course" aria-haspopup="true"><b>' + c.code + '</b> ' + (part === 'final' ? 'Final' : 'Mid') + S.i('dn') + '</button>';
    h += '<nav class="seg" aria-label="Exam">' + ['mid', 'final'].map(function (p) { return '<a class="chip" href="' + S.url(c.slug + '/' + p + '/') + '"' + (p === part ? ' aria-current="true"' : '') + '>' + (p === 'mid' ? 'Mid' : 'Final') + '</a>'; }).join('') + '</nav>';
    if (b.classList.contains('lesson') && sv.length) h += '<div class="svm" hidden></div>';
  }
  h += '<span class="sp"></span>' + tools + '</div>';
  if (b.classList.contains('lesson')) h += '<nav class="r2" aria-label="Lessons"><div class="ls">' + ls.map(chip).join('') + '</div>' + (sv.length ? '<div class="sv"><span class="lb">Solved</span>' + sv.map(chip).join('') + '</div>' : '') + '</nav>';
  var top = d.getElementById('top'); top.innerHTML = h;
  /* on phones the solved papers sit in the first row, lessons in the second */
  var mq = matchMedia('(max-width:760px),(max-height:500px) and (orientation:landscape) and (pointer:coarse)'), r2 = top.querySelector('.r2'), svm = top.querySelector('.svm');
  function fit() { if (r2) { var phone = mq.matches; if (svm) { svm.hidden = !phone; if (phone && !svm.innerHTML) svm.innerHTML = r2.querySelector('.sv').innerHTML.replace(/<span class="lb">.*?<\/span>/, ''); if (phone) svm.querySelectorAll('.n').forEach(function (n) { n.style.display = 'none'; }); svm.querySelectorAll('.s').forEach(function (n) { n.style.display = phone ? 'inline' : ''; }); } r2.classList.remove('nums'); if (phone || r2.scrollWidth > r2.clientWidth + 1) r2.classList.add('nums'); } d.documentElement.style.setProperty('--hh', top.offsetHeight + 'px'); }
  fit(); addEventListener('resize', fit); if (d.fonts && d.fonts.ready) d.fonts.ready.then(fit); S.fit = fit;
})();
