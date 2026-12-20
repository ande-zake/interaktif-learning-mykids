/*
 * ADEGAN SINEMATIK (contoh rancangan Dream Builders): kamera, kejadian, partikel, dan tombol.
 */
(function () {
  'use strict';
  var D = DBDunia, S = DBSuara, col = DB3D.col, ez = D.ez, cl = D.cl, HIT = D.HIT, $ = function (q) { return document.querySelector(q); };
  var cv = $('#kanvas'), E, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { E = new DB3D.Engine(cv); } catch (e) { console.error(e); }
  if (!E || !E.render) { $('#gagal').hidden = false; return; }

  var st = { style: 'blok', T: [0, 0, 0, 0, 0, 0, 0], t: 0, tw: 0, lv: 1, hero: { x: -5.6, z: 6.4, ry: .5, act: 'idle' }, conf: [] };
  var ps = [], rings = [], act = 0, ct = 0, fired = 0, queue = [], shake = 0, flash = 0, slow = 1, slowTo = 1, taps = 0, mix = 0, lastCam;
  var pl = { p: [0, 5, 4], c: [0, 0, 0], k: 0 }, orb = { a: 0, h: 0 };

  /* ---------- partikel ---------- */
  function R(a, b) { return a + Math.random() * (b - a); }
  function rgb(c) { return typeof c === 'string' ? col(c) : c; }
  function P(o) { if (ps.length < 2400) ps.push({ x: o.x, y: o.y, z: o.z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g || 0, dr: o.dr || 0, s: o.s || .2, gs: o.gs || 0, l: o.l || 1, fo: o.fo, a: o.a == null ? 1 : o.a, c: o.c, k: o.k || 0, w: o.w }); }
  function burst(n, x, y, z, sp, c, o) {
    o = o || {}; c = rgb(c);
    for (var i = 0; i < n; i++) {
      var a = R(0, 6.283), b = Math.acos(R(-1, 1)), v = sp * (o.even ? R(.85, 1) : R(.25, 1));
      P({ x: x, y: y, z: z, vx: Math.sin(b) * Math.cos(a) * v, vy: Math.cos(b) * v, vz: Math.sin(b) * Math.sin(a) * v, g: o.g || 0, dr: o.dr || 1, s: R(.6, 1.2) * (o.s || .3), l: R(.6, 1.1) * (o.l || 1), fo: o.fo, c: c, k: o.k || 0, a: o.a });
    }
  }
  function dust(x, z, n, w) { for (var i = 0; i < n; i++) { var a = R(0, 6.283); P({ x: x + Math.cos(a) * w * .5, y: .3, z: z + Math.sin(a) * w * .25, vx: Math.cos(a) * R(2, 6), vy: R(.4, 2.4), vz: Math.sin(a) * R(2, 5), dr: 2.4, s: R(.8, 2.2), gs: 1.4, l: R(.6, 1.3), a: .34, c: st.style === 'neon' ? [.12, .1, .3] : [.9, .84, .74], k: 1 }); } }
  function bubble(x, y, z, s) { P({ x: x, y: y, z: z, vx: R(-.1, .1), vy: R(.9, 1.9), s: s || R(.06, .16), l: 6, fo: .1, c: [.8, 1, 1], k: 2, a: .9, w: 1 }); }
  function splash(x, z, g) {
    var i; for (i = 0; i < 40 * g; i++) { var a = R(0, 6.283), v = R(.6, 2.6); P({ x: x, y: st.lv, z: z, vx: Math.cos(a) * v, vy: R(2, 7.5) * Math.sqrt(g), vz: Math.sin(a) * v, g: 11, s: R(.1, .3), l: R(.7, 1.3), c: [.75, .95, 1], k: i % 3 ? 2 : 1, a: .9 }); }
    for (i = 0; i < 26 * g; i++) bubble(x + R(-.4, .4), st.lv - R(.1, 1.4), z + R(-.4, .4), R(.06, .2));
  }
  function hit(k) { if (!calm) shake = Math.max(shake, k); }
  function light(p, c, k) { pl.p = p; pl.c = rgb(c); pl.k = k; }
  function ring(x, y, z, r, c) { rings.push({ x: x, y: y, z: z, r: r, t: 0, c: rgb(c) }); }
  function firework(x, y, z, n) {
    var C = D.STYLE[st.style].fire[n % 4]; P({ x: x, y: 1, z: z, vy: (y - 1) / .65, s: .7, l: .65, c: col(C), k: 3 });
    later.push([st.t + .62, function () { burst(110, x, y, z, 9, C, { even: 1, g: 3.2, dr: 1.5, s: .55, l: 1.5, fo: .8 }); burst(36, x, y, z, 5, '#ffffff', { g: 2, dr: 1.5, s: .9, l: 1.1, k: 3 }); light([x, y, z + 4], C, 26); }]); S.fx('fire');
  }
  var later = [];
  function confetti(n) { for (var i = 0; i < n; i++) st.conf.push({ x: R(-11, 11), y: R(11, 19), z: R(-2, 11), v: R(1.4, 3), r: R(0, 6), w: R(2, 7), p: R(0, 6), c: ['#ff3b5c', '#ffd23f', '#4cc9f0', '#7cf29c', '#b388ff', '#ff9f43'][i % 6] }); }
  function H(x, z, ry, a) { st.hero = { x: x, z: z, ry: ry, act: a }; }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  /* ---------- adegan. cam: [waktu, mata xyz, sasaran xyz, sudut, 'cut'] ---------- */
  var FILM = [null,
    { n: 'Crystal Walls', fact: 'Perimeter of the base: 14 + 5 + 14 + 5 = 38', d: 6.6, at: 4.6,
      cam: [[0, 6, 1.1, 16, 0, 7, 0, 50], [.95, 5, 1.2, 14.5, 0, 2.4, 0, 50], [2.1, 2, 2, 14.5, 0, 4.4, 0, 48], [2.15, -15, 8, 11, 0, 3.6, 0, 42, 'cut'], [3.6, -6, 5, 15, 0, 4, 0, 44], [3.7, 5.5, 2.4, 12.5, 0, 4, 0, 48, 'cut'], [4.4, 3.5, 2.6, 12, 0, 4, 0, 46], [6.6, 0, 5, 19, 0, 4, 0, 42]],
      ev: [[.2, function () { S.fx('whoosh', 0, .75); H(-5.6, 7.2, 2.6, 'lift'); }],
        [HIT.base, function () { S.fx('thump'); hit(1); dust(0, 0, 70, 15); ring(0, .1, 0, 15, [1.4, 1.2, .8]); light([0, 1, 6], [1, .9, .7], 4); }],
        [4.45, function () { S.fx('glint'); H(-5.6, 7.2, 2.6, 'cheer'); for (var i = 0; i < 40; i++) P({ x: R(-7, 7), y: R(1.2, 7.6), z: 2.9, s: R(.4, 1), l: R(.4, 1.5), c: [1, 1.1, 1.2], k: 3 }); }]]
        .concat(HIT.post.map(function (h, i) { return [h, function () { S.fx('slam', 0, i); hit(.35); dust(i % 2 ? 7 : -7, i < 2 ? -2.7 : 2.7, 12, 1); }]; }))
        .concat(HIT.pane.map(function (h, i) {
          return [h, function () {
            var p = [[0, 4, -2], [-7, 4, 0], [7, 4, 0], [0, 4, 3]][i]; S.fx('slam', 0, i + 3); if (HIT.pane[i + 1]) S.fx('whoosh', .02, .45); hit(.65);
            burst(46, p[0], p[1], p[2], 8, [.8, 1.1, 1.4], { dr: 2.2, s: .34, l: .7, k: i === 3 ? 3 : 0 }); light([p[0], 4, p[2] + 3], [.7, 1, 1.3], 7); if (i === 3) flash = .3;
          }];
        })) },
    { n: 'Ocean Rise', fact: 'Water is a liquid. It takes the shape of its container.', d: 8.4, at: 5.2,
      cam: [[0, 4, 9, 15, -3, 7, 0, 44], [1.1, -1, 6, 12, -4, 3, 0, 46], [1.2, -4.4, 1.7, 2.2, -4.4, 5.2, -.6, 74, 'cut'], [2.5, -1.5, 2.4, 2.2, -4.4, 3.8, 0, 72], [2.55, 8.6, 2, 9, -1, 2.8, 0, 46, 'cut'], [5.2, 0, 4.8, 13, 0, 4.4, 0, 46], [6.8, -4, 8.6, 15, 0, 5.6, 0, 42], [8.4, 0, 6, 20, 0, 4, 0, 42]],
      ev: [[.05, function () { S.fx('clank', 0, 0); H(-8.8, 4.4, 1.9, 'lift'); }], [.75, function () { S.fx('water', 0, 6.2); hit(.4); }], [1.15, function () { S.fx('splash', 0, 1); }], [5.1, function () { S.fx('glint'); }], [6.9, function () { S.fx('splash', 0, .7); H(-5.6, 6.4, .5, 'cheer'); splash(-4.4, 0, 1); }]] },
    { n: 'Power On', fact: 'Electrical energy changes into light energy.', d: 8, at: 4.9,
      cam: [[0, 0, 5, 20, 0, 4, 0, 42], [1.9, -3, 3, 16, 0, 5, 0, 40], [2.4, -9, 4.6, 8, -5, 7, 0, 46], [4.1, 8.6, 4.6, 9, 4, 7, 0, 46], [4.35, -5, 2.2, 1.9, -1, 2.6, -1, 66, 'cut'], [6.2, 4, 2.6, 2, 0, 2.6, -1.4, 66], [6.25, 7, 7, 15, 0, 4, 0, 42, 'cut'], [8, 0, 5.4, 19.5, 0, 4, 0, 42]],
      ev: [[0, function () { S.fx('down'); H(-5.6, 6.4, 2.6, 'look'); }], [1, function () { S.fx('heart'); }], [1.2, function () { S.fx('riser', 0, 1.5); }], [1.85, function () { S.fx('heart'); }],
        [4.12, function () { S.fx('epic'); flash = .25; }], [4.35, function () { S.fx('grow'); }], [5.1, function () { S.fx('grow'); H(-5.6, 6.4, .5, 'cheer'); }]]
        .concat(HIT.lamp.map(function (h, i) { return [h, function () { S.fx('clank', 0, i); hit(.5); light([-5.1 + i * 3.4, 7.6, 2], [1.3, 1.1, .7], 16); burst(24, -5.1 + i * 3.4, 8.3, .6, 5, [1.4, 1.1, .6], { g: 9, s: .22, l: .6 }); }]; })) },
    { n: 'First Splash', fact: 'Fish are vertebrates. They have a backbone.', d: 10, at: 6.6,
      cam: [[0, -11, 3, 17, -6, 4, 6, 46], [1, -10, 2.6, 15.5, -8, 4, 9, 44], [1.7, -4, 7.6, 12, -5, 8, 5, 40], [2.15, 0, 8.4, 9, -2, 7, 0, 42], [2.2, 1.5, 4.2, 2.2, -2.2, 6, 0, 72, 'cut'], [3.4, 0, 3.4, 2.2, -1.6, 4.4, -.4, 70], [3.45, 10, 9.5, 12, 0, 6.8, 0, 44, 'cut'], [5.6, -7, 9, 13, 0, 6.2, 0, 44], [5.65, -5.6, 2.4, 2, 1, 4, -.8, 70, 'cut'], [8.2, 4.6, 3.6, 2, -1, 4, -.8, 70], [8.25, -6, 5, 15, 0, 4.2, 0, 42, 'cut'], [10, 0, 5, 18.5, 0, 4, 0, 42]],
      ev: [[0, function () { H(-9, 11, .6, 'lift'); S.fx('riser', 0, 1); }], [1, function () { S.fx('jump'); S.fx('whoosh', .05, .9); slowTo = .55; }], [2.3, function () { H(-5.6, 6.4, 2.7, 'cheer'); }], [3.4, function () { slowTo = 1; }], [6.5, function () { S.fx('glint'); }]]
        .concat(range(D.N).map(function (i) { return [D.launch(i) + 1.15, function () { var e = D.entry(i); S.fx('splash', 0, i ? .45 : 1.2); splash(e[0], e[2], i ? .6 : 2); if (!i) { hit(.5); ring(e[0], st.lv + .06, e[2], 2.4, [.8, 1, 1.2]); } }]; })) },
    { n: 'Starry Whale Shark', fact: 'The whale shark is the biggest fish in the world.', d: 10.4, at: 4.5, rare: 'Legendary',
      cam: [[0, 0, 4.6, 17, 0, 4, 0, 42], [1.8, 3, 3, 13, 0, 4.2, 0, 42], [2, 2.6, 2.6, 2.3, -3.4, 4.6, 0, 62, 'cut'], [4.1, 1.6, 2.9, 2.3, -3.4, 4.4, 0, 48], [4.2, -2.4, 3.6, 10.5, -3, 4.4, 0, 46, 'cut'], [6.6, -1, 4.6, 12.5, -1.4, 4.4, 0, 46], [6.65, 5.8, 2.3, 2, -1.6, 4.8, 0, 72, 'cut'], [8.6, 5.6, 4.4, 2, -.4, 4.4, 0, 70], [10.4, 0, 5, 18.5, 0, 4, 0, 42]],
      ev: [[0, function () { S.fx('down'); H(-5.6, 6.4, 2.6, 'look'); }], [.9, function () { S.fx('heart'); }], [1.7, function () { S.fx('whale'); }], [1.9, function () { S.fx('heart'); hit(.2); }], [2.6, function () { S.fx('riser', 0, 1.6); }], [3, function () { S.fx('heart'); }],
        [4.2, function () { S.fx('epic'); flash = .4; hit(1); light([-3, 5, 4], '#ffd34d', 22); burst(120, -3, 4.4, 0, 8, '#ffd34d', { dr: 2, s: .4, l: 1.5, k: 3 }); burst(70, -3, 4.4, 0, 5, [.6, .9, 1.4], { dr: 1.6, s: .5, l: 1.4 }); for (var i = 0; i < 60; i++) bubble(R(-6, 0), R(1.6, 4), R(-1, 1.6)); H(-5.6, 6.4, 2.7, 'cheer'); }], [7, function () { S.fx('whale'); }]] },
    { n: 'Grand Opening', fact: 'Welcome to my aquarium! Please don’t tap the glass.', d: 13.5, at: 4.75,
      cam: [[0, -3, 3, 12, 0, 2.3, 4.6, 40], [1.75, 1.4, 2.6, 8.4, 0, 2.3, 4.6, 38], [2.3, 3, 4, 15, 0, 5, 0, 46], [2.7, -8, 8, 8, -2, 10, -3, 50, 'cut'], [4.4, 5.6, 9.2, 9.5, 2, 9.8, -3, 46], [4.6, 0, 3.4, 23, 0, 6.4, 0, 46, 'cut'], [8.4, 7, 6, 23, 0, 6.2, 0, 46], [13.5, 0, 8.6, 27, 0, 5.6, 0, 44]],
      ev: [[0, function () { H(-.9, 5.8, 2.7, 'point'); S.fx('riser', 0, 1.6); }], [1.7, function () { S.fx('snip'); burst(40, 0, 2.3, 4.8, 5, '#ff3b5c', { g: 6, s: .26, l: 1 }); flash = .12; H(0, 6.6, 0, 'cheer'); }], [2.1, function () { S.fx('crowd', 0, 5); }],
        [4.6, function () { S.fx('fanfare'); flash = .25; hit(.7); confetti(230); H(-3, 6.6, 0, 'cheer'); }], [7.4, function () { S.fx('crowd', 0, 5); confetti(90); }]]
        .concat(range(8).map(function (i) { return [HIT.sign(i), function () { S.fx('slam', 0, i); hit(.32); burst(16, -5.2 + i * 1.5, 10, -2.8, 4, D.STYLE[st.style].sign, { s: .3, l: .6 }); }]; }))
        .concat([[4.7, -13, 13], [5.3, 12, 15], [5.9, -6, 17], [6.6, 8, 14], [7.3, -15, 15], [7.9, 2, 18], [8.6, 14, 13], [9.2, -9, 16], [10, 5, 17], [10.7, -13, 14], [11.4, 10, 16]].map(function (f, i) { return [f[0] - .5, function () { firework(f[1], f[2], -11, i); }]; })) }
  ];
  FILM.forEach(function (f) { if (f) f.ev.sort(function (a, b) { return a[0] - b[0]; }); });

  /* ---------- kamera ---------- */
  function wide() { return Math.min(2.1, Math.max(1, Math.pow(1.5 / E.aspect(), .85))); }   // layar tegak: kamera mundur
  function inside(e) { return Math.abs(e[0]) < 7 && Math.abs(e[2]) < 2.7 && e[1] > 1 && e[1] < 7.6; }
  function shot(f, t) {
    var K = f.cam, i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
    var a = K[i], b = K[i + 1], k = b[8] === 'cut' ? 0 : ez(a[0], b[0], t); if (t >= b[0]) { a = b; k = 0; }
    var v = []; for (i = 1; i < 8; i++) v.push(a[i] + (b[i] - a[i]) * k);
    var e = v.slice(0, 3), g = v.slice(3, 6), w = wide();
    if (!inside(e)) e = e.map(function (q, n) { return n === 1 ? Math.max(.5, g[1] + (q - g[1]) * (1 + (w - 1) * .6)) : g[n] + (q - g[n]) * w; });
    return { e: e, t: g, f: v[6], r: 0 };
  }
  function idle() {
    var done = st.T[6] > 900, a = orb.a + (calm ? 0 : Math.sin(st.t * .12) * .34), r = 19.5 * wide() * (done ? 1.22 : 1), tall = E.aspect() < 1, y = 5.4 + orb.h + (done ? 3.2 : 0);
    return { e: [Math.sin(a) * r, Math.max(.8, y), Math.cos(a) * r], t: [0, (done ? 4.7 : 3) - (tall ? 5 : .6), 0], f: 43, r: 0 };   // sasaran diturunkan supaya akuarium berada di atas panel
  }

  /* ---------- putar adegan ---------- */
  function go(list) { queue = list.slice(); next(); }
  function next() {
    var k = queue.shift(); if (!k) { act = 0; slow = slowTo = 1; document.body.classList.remove('film'); H(-5.6, 6.4, .5, 'idle'); mix = 1; marks(); return; }
    for (var i = 1; i <= 6; i++) st.T[i] = i < k ? 999 : 0;
    if (k < 6) st.conf = []; if (k === 5) st.tw = 0; if (k === 1) taps = 0;
    act = k; ct = 0; fired = 0; slow = slowTo = 1; S.layers = k + 1; document.body.classList.add('film'); $('#kartu').className = ''; $('#adegan').textContent = 'Scene ' + k + ' of 6'; marks(); power();
  }
  function stop() { queue = []; if (act) { st.T[act] = 999; S.layers = act + 1; } $('#kartu').className = ''; next(); }
  function card(f) { var c = $('#kartu'); c.innerHTML = (f.rare ? '<b class="langka">' + f.rare + '</b>' : '') + '<h2>' + f.n + '</h2><p>' + f.fact + '</p>'; c.className = 'muncul' + (f.rare ? ' emas' : ''); }
  function marks() { document.querySelectorAll('[data-adegan]').forEach(function (b) { b.classList.toggle('sudah', st.T[+b.dataset.adegan] > 900); }); }
  function power() { $('#daya i').style.transform = 'scaleX(' + Math.min(1, taps / 40) + ')'; $('#daya span').textContent = taps >= 40 ? 'MAX POWER!' : 'TAP! POWER'; $('#daya').classList.toggle('penuh', taps >= 40); }

  /* ---------- satu langkah waktu ---------- */
  function sim(dt) {
    var i, p, S0 = D.STYLE[st.style], d; slow += (slowTo - slow) * Math.min(1, dt * 8); d = dt * slow; st.t += d; st.tw += d;
    if (act) {
      var f = FILM[act]; ct += d; st.T[act] = Math.max(.0001, ct); while (fired < f.ev.length && f.ev[fired][0] <= ct) f.ev[fired++][1]();
      if (ct >= f.at && $('#kartu').className === '') card(f); if (ct > f.at + 3 + (f.rare ? 1.3 : 0)) $('#kartu').classList.add('hilang');
      if (ct >= f.d) { st.T[act] = 999; next(); }
    }
    for (i = later.length - 1; i >= 0; i--) if (later[i][0] <= st.t) later.splice(i, 1)[0][1]();
    st.lv = st.T[2] > 900 ? 6.95 : st.T[2] > 0 ? 1 + 5.95 * (ez(.9, 6.9, st.T[2]) * .55 + cl((st.T[2] - .9) / 6) * .45) : 1;
    if (st.T[2] > 1.1 && st.T[2] < 6.7) for (i = 0; i < 5; i++) { P({ x: -4.4 + R(-.5, .5), y: st.lv, z: R(-.5, .5), vx: R(-2.6, 2.6), vy: R(1, 4.4), vz: R(-1.6, 1.6), g: 10, s: R(.1, .32), l: .8, c: [.8, .96, 1], k: i % 2 + 1, a: .8 }); if (st.lv > 1.5) bubble(-4.4 + R(-.8, .8), R(1.2, st.lv), R(-.7, .7), R(.08, .24)); }
    if (st.T[2] > 900 && Math.random() < dt * 9) bubble([-5.6, 4.9, 1.2][Math.random() * 3 | 0] + R(-.15, .15), 1.7, R(-.6, .9));
    if (st.style === 'neon' && Math.random() < dt * 8) P({ x: R(-16, 16), y: R(.5, 4), z: R(-6, 12), vy: R(.2, .7), s: R(.1, .24), l: 4, fo: 2, c: col(S0.coral[Math.random() * 5 | 0]), a: .8 });
    if (st.style === 'toy' && Math.random() < dt * 5) P({ x: R(-14, 14), y: R(2, 12), z: R(-4, 12), vx: .15, vy: R(-.1, .15), s: R(.06, .13), l: 5, fo: 2, c: [1, .86, .6], a: .55 });
    for (i = ps.length - 1; i >= 0; i--) {
      p = ps[i]; p.l -= d; if (p.w && p.y > st.lv - .05) p.l = 0; if (p.l <= 0) { ps[i] = ps[ps.length - 1]; ps.pop(); continue; }
      var q = Math.max(0, 1 - p.dr * d); p.vx *= q; p.vy = p.vy * q - p.g * d; p.vz *= q; p.x += p.vx * d + (p.w ? Math.sin(st.t * 5 + i) * d * .25 : 0); p.y += p.vy * d; p.z += p.vz * d; p.s += p.gs * d;
    }
    for (i = st.conf.length - 1; i >= 0; i--) { p = st.conf[i]; if (p.y > .17) { p.y -= p.v * d; p.x += Math.sin(st.t * 2 + p.p) * d * .9; p.r += p.w * d; } else { p.y = .17; p.r = 0; } }
    for (i = rings.length - 1; i >= 0; i--) { rings[i].t += d * 1.5; if (rings[i].t > 1) rings.splice(i, 1); }
    shake *= Math.pow(.004, dt); flash *= Math.pow(.02, dt); pl.k *= Math.pow(.03, d);
  }

  function beam(a, b, w1, w2, c, al, eye) {   // pita cahaya yang selalu menghadap kamera
    var d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [eye[0] - a[0], eye[1] - a[1], eye[2] - a[2]], n = [d[1] * v[2] - d[2] * v[1], d[2] * v[0] - d[0] * v[2], d[0] * v[1] - d[1] * v[0]], l = Math.hypot(n[0], n[1], n[2]) || 1;
    function o(p, w) { return [p[0] + n[0] / l * w, p[1] + n[1] / l * w, p[2] + n[2] / l * w]; }
    E.quad(o(a, -w1), o(a, w1), o(b, w2), o(b, -w2), [[-1, 0, 0], [1, 0, 0], [1, 1, 0], [-1, 1, 0]], c, al);
  }
  function m3(c, q) { return [c[0] * q, c[1] * q, c[2] * q]; }
  function paint() {
    var S0 = D.STYLE[st.style], T = st.T, i, x, cam, dk = 0, lamp = 0, neon = st.style === 'neon', on;
    for (i = 0; i < 4; i++) if (T[3] > HIT.lamp[i]) lamp += .25 * (T[3] - HIT.lamp[i] < .28 && Math.sin(T[3] * 60) < 0 ? .4 : 1);
    if (T[3] > 0 && T[3] < 900) dk = ez(0, .8, T[3]) * (1 - ez(4.1, 5, T[3]));
    if (T[5] > 0 && T[5] < 900) { dk = Math.max(dk, ez(0, 1, T[5]) * (1 - ez(4.15, 4.6, T[5]) * .55 - ez(6.5, 8, T[5]) * .45)); if (T[5] < 4.15) lamp *= 1 - .9 * ez(0, 1, T[5]); }
    if (T[6] > 3.6) dk = Math.max(dk, (st.style === 'blok' ? .74 : .4) * ez(3.6, 4.6, T[6]));

    cam = act ? shot(FILM[act], ct) : idle();
    if (act === 4 && ct > 1 && ct < 3.45) { var fp = D.fishAt(0, ct, st.t, st.lv), q = ez(1, 2.15, ct), w = wide(); cam.t = [fp.x, fp.y, fp.z]; cam.f = ct < 2.2 ? 46 - 6 * q : 66; cam.e = ct < 2.2 ? [fp.x + (-3 + 8 * q) * w, fp.y - 1.6 + 2.6 * q, fp.z + (6 + q) * w] : [Math.min(6.4, fp.x + 2.6 - (ct - 2.2) * .8), 3.9, 2.2]; }   // kamera mengikuti ikan pertama
    if (act) lastCam = { e: cam.e.slice(), t: cam.t.slice() };
    else if (mix > 0 && lastCam) { mix = Math.max(0, mix - .012); var m = ez(0, 1, mix); cam.e = cam.e.map(function (v, n) { return v + (lastCam.e[n] - v) * m; }); cam.t = cam.t.map(function (v, n) { return v + (lastCam.t[n] - v) * m; }); }
    if (shake > .01) { cam.e = cam.e.map(function (v, n) { return v + Math.sin(st.t * (61 + n * 17)) * shake * .16; }); cam.r = Math.sin(st.t * 47) * shake * .012; }

    D.frame(E, st); on = T[5] > 0 && T[5] < 4.15 ? .12 : 1;
    for (i = 0; i < 4; i++) if (T[3] > HIT.lamp[i]) { x = -5.1 + i * 3.4; var sw = Math.sin(st.t * .5 + i) * .5; beam([x, 7.95, 0], [x + sw, 1.2, .3], .5, 1.9, S0.lampC, .11 * on * (neon ? .9 : 1), cam.e); beam([x, 7.95, -.4], [x - sw, 1.2, -.8], .3, .8, S0.lampC, .08 * on, cam.e); }
    if (T[6] > 3.8) for (i = 0; i < 4; i++) { var a = Math.sin(st.t * (.7 + i * .13) + i * 2) * .5; x = [-13, -10, 10, 13][i]; beam([x, .4, -5], [x + Math.sin(a) * 26, 26, -8 + Math.cos(i + st.t * .4) * 4], .3, 3, col(S0.fire[i]), .26 * ez(3.8, 4.8, T[6]), cam.e); }
    rings.forEach(function (r) { var w = r.r * Math.sqrt(r.t); E.quad([r.x - w, r.y, r.z - w], [r.x + w, r.y, r.z - w], [r.x + w, r.y, r.z + w], [r.x - w, r.y, r.z + w], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], r.c, (1 - r.t) * .8); });
    var k = 1 - dk * .86;
    E.render({
      t: st.t, sun: S0.sun, sunC: m3(S0.sunC, 1 - dk * .95), skyA: m3(S0.skyA, k), gndA: m3(S0.gndA, k), top: m3(S0.top, 1 - dk * .93), hor: m3(S0.hor, 1 - dk * .88), low: m3(S0.low, 1 - dk * .88),
      star: Math.max(S0.star, dk > .5 ? (dk - .5) * 1.4 : 0), wat: S0.wat, fogD: S0.fogD, edge: S0.edge, soft: S0.soft, bloom: S0.bloom + dk * .5, tilt: S0.tilt, sat: S0.sat, pl: pl.p, pc: m3(pl.c, pl.k), lv: st.lv,
      lamp: (T[3] > HIT.lamp[0] ? 0 : .34 * (1 - dk)) + lamp * .82, wave: T[2] > 0 && T[2] < 900 ? 1.9 : 1, flash: flash, fade: 0, ch: shake
    }, cam, ps);
  }

  /* ---------- putaran utama; mutu gambar turun sendiri kalau perangkat berat ---------- */
  var last = 0, acc = 0, cnt = 0, freeze = false;
  function loop(n) {
    requestAnimationFrame(loop); if (freeze) return; var real = (n - last) / 1000 || .016, dt = Math.min(.05, real); last = n; sim(dt); paint();
    if (real > .12) return; acc += real; if (++cnt === 70) { var a = acc / cnt; if (a > .027 && E.quality() > .5) E.quality(E.quality() * .82); window.DBfps = Math.round(1 / a); acc = cnt = 0; }
  }

  /* ---------- tombol ---------- */
  var MN = { chill: 'Ocean Chill', pop: 'Arcade Pop', epic: 'Epic Quest' };
  function press(sel, key, id) { document.querySelectorAll(sel).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[key] === id); }); $('#pilihan').textContent = D.STYLE[st.style].name + ' + ' + MN[S.style]; }
  function style(id) { st.style = id; D.build(E, id); ps.length = 0; document.documentElement.dataset.gaya = id; press('[data-gaya-btn]', 'gayaBtn', id); }
  document.querySelectorAll('[data-gaya-btn]').forEach(function (b) { b.onclick = function () { S.fx('ui'); style(b.dataset.gayaBtn); }; });
  document.querySelectorAll('[data-musik]').forEach(function (b) { b.onclick = function () { S.layers = Math.max(6, S.layers); S.music(b.dataset.musik); press('[data-musik]', 'musik', b.dataset.musik); }; });
  document.querySelectorAll('[data-adegan]').forEach(function (b) { b.onclick = function () { taps = 0; S.music(); go([+b.dataset.adegan]); }; });
  function full() { S.music(); st.conf = []; go([1, 2, 3, 4, 5, 6]); }
  $('#film').onclick = full; $('#lewati').onclick = stop;
  $('#mulai').onclick = function () { $('#awal').remove(); document.body.classList.remove('awal'); full(); };
  $('#sendiri').onclick = function () { $('#awal').remove(); document.body.classList.remove('awal'); S.music(); };
  $('#suara').onclick = function () { var on = S.toggle(); this.setAttribute('aria-pressed', on); this.textContent = on ? 'Suara: nyala' : 'Suara: mati'; };

  // geser untuk memutar pandangan; ketuk saat film untuk menambah POWER
  var dr = null;
  cv.addEventListener('pointerdown', function (e) {
    dr = { x: e.clientX, y: e.clientY, a: orb.a, h: orb.h }; if (!act || !lastCam) return; taps++; power(); S.fx('tap', 0, taps);
    var c = lastCam, f = m3([c.t[0] - c.e[0], c.t[1] - c.e[1], c.t[2] - c.e[2]], 1), l = Math.hypot(f[0], f[1], f[2]); f = m3(f, 1 / l);
    var rl = Math.hypot(f[0], f[2]) || 1, rx = [-f[2] / rl, 0, f[0] / rl], uy = [-rx[2] * f[1], rx[2] * f[0] - rx[0] * f[2], rx[0] * f[1]], th = Math.tan(.384), nx = (e.clientX / innerWidth * 2 - 1) * th * E.aspect(), ny = (1 - e.clientY / innerHeight * 2) * th, q = Math.min(3.5, l * .5);
    var at = [0, 1, 2].map(function (n) { return c.e[n] + (f[n] + rx[n] * nx + uy[n] * ny) * q; }); burst(taps >= 40 ? 34 : 18, at[0], at[1], at[2], 2.4, D.STYLE[st.style].fire[taps % 4], { dr: 2, s: .2, l: .7, k: taps % 2 ? 3 : 0 });
  });
  addEventListener('pointermove', function (e) { if (!dr || act) return; orb.a = dr.a - (e.clientX - dr.x) * .006; orb.h = Math.max(-4, Math.min(9, dr.h + (e.clientY - dr.y) * .03)); });
  ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function () { dr = null; }); });

  style('blok'); for (var z0 = 1; z0 <= 6; z0++) st.T[z0] = 999;   // layar awal memamerkan akuarium yang sudah jadi
  requestAnimationFrame(loop);

  // alat uji: menggambar satu saat tertentu tanpa menunggu
  window.DB = {
    st: st, film: FILM, go: go, stop: stop, free: function () { freeze = false; },
    run: function (dt) { freeze = true; sim(dt); paint(); return act; },
    bench: function (n) { var gl = E.gl, px = new Uint8Array(4), t; freeze = true; gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); t = performance.now(); for (var i = 0; i < n; i++) { paint(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return +((performance.now() - t) / n).toFixed(1); },
    count: function () { return { st: E.st.n, dy: E.dy.n, gs: E.gs.n, ps: ps.length, q: E.quality(), err: E.gl.getError() }; },
    at: function (id, k, t) {
      var keep = S.on, x, i; S.on = false; freeze = true; ps.length = 0; st.conf = []; rings = []; later = []; shake = flash = 0; if (st.style !== id) style(id);
      if (k) { go([k]); for (x = 0; x < t; x += 1 / 40) sim(1 / 40); } else { act = 0; mix = 0; document.body.classList.remove('film'); for (i = 1; i <= 6; i++) st.T[i] = i <= t ? 999 : 0; for (x = 0; x < 2; x += .05) sim(.05); }
      paint(); S.on = keep; return this.count();
    }
  };
})();
