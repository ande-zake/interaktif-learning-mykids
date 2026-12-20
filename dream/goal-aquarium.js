/*
 * DREAM BUILDERS · GOAL 1: AQUARIUM
 * draw() menggambar semua tahap dari waktu T[1..6] (0 = belum, 999 = selesai); FILM[k] = adegan; STAGES[k-1] = barang, soal, dan tugas.
 */
(function () {
  'use strict';
  var A = DBAlat, Q$ = DBSoal, G = A.G, PI = A.PI, rnd = A.rnd, cl = A.cl, ez = A.ez, fall = A.fall, pop = A.pop, m = Q$.m, n = Q$.n, ri = Q$.ri, pick = Q$.pick, near = Q$.near, TX = 7, TZ = 2.7;
  var HIT = { base: .95, post: [1.35, 1.55, 1.75, 1.95], pane: [2.6, 3.1, 3.6, 4.3], lamp: [2.7, 3.15, 3.6, 4.05] }, SIGN = { t: 'AQUARIUM', y: 10.75, z: -3.35, rz: 4.6, vz: 8.4, w: 15.4 };
  var COUNT = [8, 14, 18], LAMP = [null, [1.2, .62, .3], [.5, 1.1, .85]], FRAME = [null, ['#7dd3fc', '#2563eb'], ['#c084fc', '#f472b6']];

  /* ---------- ikan ---------- */
  function fish(L, P, c, t, k, gl) {   // k: 0 bulat, 1 tinggi pipih, 2 panjang
    var h = [.56, .82, .36][k], w = [.34, .22, .28][k], l = [.9, .78, 1.15][k], e = gl * .55, sw = Math.sin(t * 9);
    L.box(P, 0, 0, 0, l, h, w, c[0], e); L.box(P, l * .56, -h * .04, 0, l * .3, h * .7, w * .86, c[0], e); L.box(P, l * .74, -h * .1, 0, .07, h * .3, w * .6, c[1], e);
    L.box(P, l * .2, 0, 0, l * .15, h * 1.03, w * 1.06, c[1], e); L.box(P, -l * .2, 0, 0, l * .13, h * 1.03, w * 1.06, c[k === 2 ? 2 : 1], e); L.box(P, 0, h * .56, 0, l * .55, h * .22, w * .3, c[2], e * .7); L.box(P, -.05, -h * .55, 0, l * .3, h * .18, w * .3, c[2], e * .7);
    var g = G(P, -l * .5, 0, 0, sw * .5); L.box(g, -.09, 0, 0, .2, h * .45, w * .5, c[0], e); L.box(g, -.27, h * .24, 0, .24, h * .42, w * .3, c[2], e, 0, 0, -.5); L.box(g, -.27, -h * .24, 0, .24, h * .42, w * .3, c[2], e, 0, 0, .5);
    [-1, 1].forEach(function (s) { L.box(P, l * .55, h * .13, s * w * .45, .15, .17, .04, '#ffffff', gl * .5); L.box(P, l * .58, h * .13, s * w * .47, .08, .1, .06, '#14161f'); L.box(G(P, l * .16, -h * .12, s * w * .52, s * (.5 + sw * .25)), -.1, 0, 0, .24, .16, .05, c[2], e); });
  }
  function turtle(L, P, t, gl) { var f = Math.sin(t * 2.2) * .5; L.box(P, 0, .1, 0, 1.1, .34, .95, '#3f8f4f', gl * .2); L.box(P, 0, .3, 0, .8, .2, .65, '#56b066', gl * .4); for (var i = -1; i <= 1; i++) L.box(P, i * .28, .4, 0, .2, .08, .3, '#8fdc8f', gl * .6); L.box(P, 0, -.1, 0, .95, .12, .8, '#f1dc9a'); L.box(P, .78, .1, 0, .42, .34, .34, '#86c96b'); [-1, 1].forEach(function (s) { L.box(P, .88, .18, s * .17, .09, .11, .04, '#14161f'); L.box(G(P, .35, 0, s * .5, s * -.5, s * -f), 0, 0, s * .4, .3, .08, .8, '#86c96b'); L.box(G(P, -.45, 0, s * .4, s * .5, s * -f * .6), 0, 0, s * .22, .24, .08, .45, '#86c96b'); }); }
  function whale(L, P, t, lit, dark) {   // hiu paus: terdiri dari ruas yang meliuk
    var A = dark ? '#071226' : '#24477f', B = dark ? '#071226' : '#e8f1ff', D = dark ? '#071226' : '#1b3765', Y = dark && lit < .02 ? '#071226' : '#ffe27a', w = [.82, 1.1, 1.16, 1.02, .76, .46], h = [.74, 1.02, 1.1, .96, .72, .42], g = G(P, 1.75, 0, 0, Math.sin(t * 1.6) * .08), i, j;
    for (i = 0; i < 6; i++) {
      L.box(g, 0, .08, 0, .78, h[i] * .78, w[i], i % 2 ? A : D); L.box(g, 0, -h[i] * .36, 0, .77, h[i] * .3, w[i] * .9, B);
      for (j = 0; j < 5; j++) { var a = rnd(i * 5 + j) * .6 - .3, b = (j / 4 - .5) * w[i] * .8; L.box(g, a, .08 + h[i] * .4, b, .13, .04, .13, Y, lit); }
      for (j = 0; j < 4; j++) [-1, 1].forEach(function (s) { L.box(g, rnd(i * 7 + j) * .6 - .3, .34 * h[i] - j * .2 * h[i], s * w[i] * .505, .12, .12, .03, Y, lit); });
      if (i === 0) { L.box(g, .46, .06, 0, .22, .46, .78, A); L.box(g, .58, -.08, 0, .04, .1, .66, '#0b1526'); [-1, 1].forEach(function (s) { L.box(g, .24, .1, s * .42, .13, .14, .05, '#ffffff', .4); L.box(g, .27, .1, s * .44, .07, .08, .06, '#05070d'); }); }
      if (i === 2) { L.box(g, -.1, h[i] * .75, 0, .5, .55, .12, D, 0, 0, 0, .4); [-1, 1].forEach(function (s) { L.box(G(g, .2, -.2, s * .55, s * .45, s * (.35 + Math.sin(t * 1.6) * .16)), -.1, 0, s * .5, .42, .1, 1.1, A); }); }
      g = G(g, -.72, 0, 0, Math.sin(t * 1.6 - i * .7) * .13);
    }
    L.box(g, .1, .42, 0, .3, 1, .12, A, 0, 0, 0, .45); L.box(g, .12, -.3, 0, .26, .6, .12, A, 0, 0, 0, -.45);
  }

  function jelly(L, P, t, c, lit) { var b = 1 + Math.sin(t * 2.4) * .08, i, k; L.box(P, 0, 0, 0, .9 * b, .42, .9 * b, c, lit); L.box(P, 0, .28, 0, .6 * b, .24, .6 * b, c, lit * 1.2); for (i = 0; i < 6; i++) for (k = 0; k < 4; k++) L.box(P, Math.cos(i * 1.05) * .3 + Math.sin(t * 2 + k + i) * .05 * k, -.36 - k * .28, Math.sin(i * 1.05) * .3, .07, .24, .07, c, lit * .7); }
  function manta(L, P, t, c, dark) {   // pari manta: sayap lebar yang mengepak
    var a = dark ? '#071226' : c[0], b = dark ? '#071226' : c[1], f = Math.sin(t * 1.8) * .42; L.box(P, 0, 0, 0, 1.9, .42, 1.1, a); L.box(P, 0, -.2, 0, 1.7, .1, .9, b); L.box(P, 1.05, 0, 0, .36, .3, .8, a);
    [-1, 1].forEach(function (s) { L.box(P, 1.3, -.02, s * .36, .5, .16, .14, a); L.box(P, 1.1, .06, s * .42, .12, .14, .06, dark ? a : '#ffffff', .3); var g = G(P, 0, 0, s * .5, 0, s * f), h; L.box(g, -.05, .02, s * .42, 1.5, .26, .86, a); L.box(g, -.05, -.1, s * .42, 1.3, .08, .8, b); h = G(g, -.15, 0, s * .84, 0, s * f * .8); L.box(h, 0, .02, s * .36, 1, .18, .74, a); L.box(h, -.1, 0, s * .86, .5, .12, .34, a); });
    var g = G(P, -.95, 0, 0, Math.sin(t * 2) * .2); L.box(g, -.6, 0, 0, 1.3, .1, .1, a);
  }

  /* ---------- karang ---------- */
  var CORAL = []; (function () { for (var i = 0; i < 15; i++) { var x = -6.3 + i * .9 + rnd(i) * .5, z = -2 + rnd(i * 3) * 3.4; if (Math.abs(x) < 1.3 && z > 0) z = -1.6; CORAL.push({ x: x, z: z, k: i % 4, c: i * 2 + (i >> 2), s: .75 + rnd(i * 5) * .6, d: rnd(i * 8) }); } })();
  function coral(L, o, S, t, g) {
    if (g <= 0) return; var P = G(null, o.x, 1.3, o.z, o.d * 6, 0, 0, o.s * g), c = S.coral[o.c % 5], c2 = S.coral[(o.c + 2) % 5], e = S.glow * .8, i, j;
    if (o.k === 0) { L.box(P, 0, .35, 0, .22, .8, .22, c, e); for (i = 0; i < 5; i++) { j = G(P, 0, .3 + i * .16, 0, i * 1.3, 0, .75); L.box(j, 0, .36, 0, .15, .6, .15, c, e); L.box(j, 0, .7, 0, .2, .16, .2, c2, e * 1.3); } }
    else if (o.k === 1) { for (i = 0; i < 6; i++) { var h = .5 + rnd(i + o.c) * 1.1; L.box(P, Math.cos(i * 1.05) * .32, h / 2, Math.sin(i * 1.05) * .32, .27, h, .27, c, e * .6); L.box(P, Math.cos(i * 1.05) * .32, h + .03, Math.sin(i * 1.05) * .32, .3, .09, .3, c2, e * 1.6); } }
    else if (o.k === 2) { for (j = 0; j < 4; j++) { var q = G(P, (j - 1.5) * .26, 0, rnd(j) * .4, 0); for (i = 0; i < 7; i++) { q = G(q, 0, i ? .3 : .1, 0, 0, 0, Math.sin(t * 1.3 + i * .5 + o.d * 9 + j) * .12); L.box(q, 0, .14, 0, .2 - i * .015, .31, .08, i % 2 ? S.weed : '#3fbf62', S.glow * .35); } } }
    else { L.box(P, 0, .25, 0, 1, .55, .8, S.rock); L.box(P, .3, .6, .1, .55, .4, .5, S.rock); for (i = 0; i < 5; i++) { L.box(P, -.35 + i * .17, .62 + (i % 2) * .22, -.1 + rnd(i) * .3, .2, .2, .2, c, e * 1.2); } }
  }

  /* ---------- gerak ikan ---------- */
  function path(i, t) { var w = .22 + rnd(i * 3) * .2, p = i * 1.7, d = i % 2 ? 1 : -1; return [Math.sin(w * t * d + p) * (3.4 + rnd(i) * 2.2), 2.4 + rnd(i * 11) * 3.3 + Math.sin(t * .7 + p) * .3, Math.cos(w * 1.5 * t + p * 2) * 1.7]; }
  function entry(i) { return [-4.6 + rnd(i * 13) * 9.2, 0, -1 + rnd(i * 17) * 2]; }
  function launch(i) { return 1 + (i < 1 ? 0 : 1.5 + i * .26); }   // ikan pertama sendirian, gerak lambat
  function fishAt(i, T4, t, lv) {   // posisi ikan; null kalau belum muncul
    var a = T4 - launch(i), p = path(i, t), e = entry(i), k; if (a < 0) return null;
    if (a < 1.15) { k = a / 1.15; return { air: 1, x: -9 + (e[0] + 9) * k, y: 1.5 + (lv - 1.5) * k + Math.sin(k * PI) * 5.2, z: 12 + (e[2] - 12) * k, dx: e[0] + 9, dy: (lv - 1.5) + Math.cos(k * PI) * 16, dz: e[2] - 12 }; }
    k = ez(1.15, 3.4, a); var q = path(i, t + .06), s = Math.max(0, 1 - (a - 1.15) / 2.2); var y0 = lv - 2.6 * (1 - Math.exp(-(a - 1.15) * 2.4));
    return { x: e[0] + (p[0] - e[0]) * k, y: y0 + (p[1] - y0) * k, z: e[2] + (p[2] - e[2]) * k, dx: (q[0] - p[0]) / .06 * k + .01, dy: (q[1] - p[1]) / .06 * k - 3 * s, dz: (q[2] - p[2]) / .06 * k };
  }
  function whaleAt(T5, t) { var a = -2.3 + t * .24; return { x: Math.sin(a) * 4, y: 4.4 + Math.sin(t * .5) * .3, z: Math.cos(a) * .35, ry: Math.atan2(Math.sin(a) * .35 * .9, Math.cos(a) * 4) }; }


  /* ---------- hiasan yang bisa dibeli dan diletakkan sendiri ---------- */
  var DECO = [
    { id: 'star', n: 'Starfish', i: '⭐', p: 40, draw: function (L, P, S) { for (var i = 0; i < 5; i++) { var g = G(P, 0, .1, 0, i * 1.257); L.box(g, 0, 0, .22, .2, .14, .44, '#ff8a3d', S.glow * .5); } L.box(P, 0, .14, 0, .28, .16, .28, '#ffc27a', S.glow * .5); } },
    { id: 'shell', n: 'Pearl Shell', i: '🐚', p: 60, draw: function (L, P, S, t) { var o = .5 + Math.sin(t * .9) * .25; L.box(P, 0, .1, 0, .9, .2, .7, '#f9a8d4'); for (var i = -2; i < 3; i++) L.box(G(P, i * .18, .2, -.32, 0, -o), 0, .04, .34, .17, .1, .66 - Math.abs(i) * .08, i % 2 ? '#fbcfe8' : '#f9a8d4'); L.box(P, 0, .32, .06, .24, .24, .24, '#ffffff', .5); } },
    { id: 'arch', n: 'Coral Arch', i: '🪸', p: 90, draw: function (L, P, S) { for (var i = 0; i <= 8; i++) { var a = i / 8 * PI; L.box(P, Math.cos(a) * .95, .1 + Math.sin(a) * 1.3, 0, .36, .36, .4, i % 2 ? S.coral[0] : S.coral[1], S.glow * .6, 0, 0, a); } L.box(P, -.95, .5, .2, .2, .5, .2, S.coral[2], S.glow); L.box(P, .95, .4, .2, .2, .4, .2, S.coral[3], S.glow); } },
    { id: 'kapal', n: 'Sunken Ship', i: '⛵', p: 140, draw: function (L, P, S) { var g = G(P, 0, .4, 0, 0, .06, .16), i; L.box(g, 0, .1, 0, 1.9, .5, .7, S.wood); L.box(g, 0, -.2, 0, 1.4, .26, .5, '#7a4a25'); L.box(g, 1.05, .28, 0, .5, .3, .5, S.wood); L.box(g, -.85, .55, 0, .5, .5, .66, '#9a6234'); for (i = -1; i < 2; i++) L.box(g, i * .42, .14, .36, .16, .16, .04, '#1f2937'); L.box(g, .1, 1.1, 0, .1, 1.5, .1, '#7a4a25'); L.box(g, .1, 1.3, .06, .9, .7, .04, '#e7dcc3'); } },
    { id: 'castle', n: 'Sea Castle', i: '🏰', p: 180, draw: function (L, P, S) { var c = '#a78bfa', d = '#8b5cf6', i; L.box(P, 0, .45, 0, 1.2, .9, .8, c); L.box(P, 0, .3, .41, .36, .56, .04, '#3b1d7a'); [-1, 1].forEach(function (s) { L.box(P, s * .7, .65, 0, .46, 1.3, .5, d); L.box(P, s * .7, 1.42, 0, .56, .16, .6, c); L.box(P, s * .7, 1.65, 0, .3, .34, .3, '#f472b6', S.glow); L.box(P, s * .7, .9, .26, .14, .2, .03, '#fde68a', .9); }); for (i = -1; i < 2; i++) L.box(P, i * .36, .98, .3, .2, .18, .2, d); L.box(P, 0, 1.2, 0, .4, .7, .4, d); L.box(P, 0, 1.7, 0, .24, .36, .24, '#f472b6', S.glow); } },
    { id: 'volcano', n: 'Bubble Volcano', i: '🌋', p: 220, draw: function (L, P, S, t) { for (var i = 0; i < 4; i++) L.box(P, 0, .16 + i * .3, 0, 1.5 - i * .32, .32, 1.3 - i * .28, i % 2 ? '#78350f' : '#92400e'); L.box(P, 0, 1.28, 0, .36, .1, .32, '#fb923c', 1 + Math.sin(t * 4) * .4); for (i = 0; i < 5; i++) { var k = (t * .5 + i * .2) % 1; L.box(P, Math.sin(t * 2 + i * 2) * .16, 1.4 + k * 1.9, 0, .12 + k * .1, .12 + k * .1, .12 + k * .1, '#bff3ff', .4); } } },
    { id: 'crystal', n: 'Glow Crystals', i: '💎', p: 280, draw: function (L, P, S, t) { [[0, 1.5, 0, 0], [.34, 1, .1, -.35], [-.36, 1.1, 0, .35], [.1, .7, .34, 0], [-.16, .6, .3, .2]].forEach(function (c, i) { L.box(G(P, c[0], 0, c[2], i, 0, c[3]), 0, c[1] / 2, 0, .26, c[1], .26, i % 2 ? '#67e8f9' : '#c084fc', .55 + Math.sin(t * 2 + i) * .25); }); } },
    { id: 'sub', n: 'Yellow Submarine', i: '🤿', p: 360, draw: function (L, P, S, t) { var g = G(P, 0, 1.5 + Math.sin(t) * .15, 0, 0, 0, Math.sin(t * .8) * .06); L.box(g, 0, 0, 0, 1.6, .7, .7, '#facc15'); L.box(g, .9, 0, 0, .3, .5, .5, '#eab308'); L.box(g, -.9, 0, 0, .3, .5, .5, '#eab308'); L.box(g, 0, .5, 0, .6, .36, .4, '#eab308'); L.box(g, .1, .86, 0, .08, .4, .08, '#64748b'); L.box(g, .2, 1.04, 0, .26, .08, .08, '#64748b'); [-.4, .1, .6].forEach(function (x) { L.box(g, x, .04, .36, .26, .26, .04, '#bae6fd', .6); }); var q = G(g, -1.1, 0, 0, 0, t * 9); L.box(q, 0, 0, 0, .06, .7, .14, '#94a3b8'); L.box(q, 0, 0, 0, .06, .14, .7, '#94a3b8'); } }
  ];

  /* ---------- soal bertema. tiap tahap: 2 Math, 2 Science, 2 English + tugas memasang ---------- */
  var STAGES = [
    { n: 'Crystal Walls', id: 'Kaca', buy: 'glass walls', brief: 'We need strong glass walls. First, let’s measure the base!', briefId: 'Kita butuh dinding kaca yang kuat. Ukur alasnya dulu, yuk!',
      items: [{ n: 'Clear Glass', p: 90 }, { n: 'Blue Frame Glass', p: 150 }, { n: 'Candy Frame Glass', p: 240 }],
      show: function (L, P, v, S) { var f = FRAME[v] || [S.frame, S.trim]; L.box(P, 0, 1.2, 0, 2.2, 1.9, .06, '#bfe6f7', .25); [-1, 1].forEach(function (s) { L.box(P, s * 1.15, 1.2, 0, .16, 2.2, .16, f[0]); L.box(P, 0, 1.2 + s * 1.05, 0, 2.4, .16, .16, f[0]); L.box(P, s * 1.15, 2.34, 0, .26, .18, .26, f[1], S.glow); }); },
      task: function () { var a = ri(6, 14), b = ri(3, 5), p = 2 * (a + b); return n('m', 'Measure the base before you order the glass. The base is a rectangle, <b>' + a + ' m</b> long and <b>' + b + ' m</b> wide. What is its <b>perimeter</b> in metres?', 'Ukur alasnya sebelum memesan kaca. Alas berbentuk persegi panjang, panjang ' + a + ' m dan lebar ' + b + ' m. Berapa meter kelilingnya?', p, 'Keliling = jumlah semua sisi: panjang + lebar + panjang + lebar.', a + ' + ' + b + ' + ' + a + ' + ' + b + ' = ' + p + ' m'); },
      soal: [
        function () { var a = ri(4, 9), b = ri(3, 6); return m('m', 'One glass wall is ' + a + ' m long and ' + b + ' m high. What is its <b>area</b>?', 'Satu dinding kaca panjangnya ' + a + ' m dan tingginya ' + b + ' m. Berapa luasnya?', near(a * b, [2 * (a + b), a + b, a * b + a]).map(function (x) { return x + ' m²'; }), 'Luas = panjang × tinggi.', a + ' × ' + b + ' = ' + a * b + ' m²'); },
        function () { var a = ri(5, 12), b = ri(2, 4), s = a + b; return n('m', 'A rectangular tank base has a perimeter of ' + 2 * s + ' m. It is ' + a + ' m long. How <b>wide</b> is it in metres?', 'Alas akuarium persegi panjang kelilingnya ' + 2 * s + ' m. Panjangnya ' + a + ' m. Berapa meter lebarnya?', b, 'Setengah keliling = panjang + lebar = ' + s + ' m.', s + ' − ' + a + ' = ' + b + ' m'); },
        m('s', 'Glass is a <b>solid</b>. What is true about a solid?', 'Kaca adalah benda padat. Mana yang benar tentang benda padat?', ['It keeps its own shape.', 'It flows like water.', 'It fills the whole room.', 'It takes the shape of its container.'], 'Bayangkan gelas di meja. Apakah bentuknya berubah sendiri?', 'A solid keeps its own shape. Benda padat bentuknya tetap.'),
        m('s', 'How are the <b>particles</b> arranged in a solid like glass?', 'Bagaimana susunan partikel di benda padat seperti kaca?', ['close together in fixed places', 'far apart and moving fast', 'close together but sliding past each other', 'there are no particles'], 'Benda padat tidak mengalir, jadi partikelnya tidak berpindah tempat.', 'In a solid, particles are close together in fixed places. They only vibrate.'),
        m('e', 'Choose the best word: “___ careful! The glass is heavy.”', 'Pilih kata yang tepat untuk kalimat perintah: "Hati-hati! Kacanya berat."', ['Be', 'Is', 'Are', 'Being'], 'Kalimat perintah memakai kata kerja dasar.', 'Imperative: “Be careful!”'),
        m('e', 'Which instruction comes <b>first</b> when you build a wall?', 'Perintah mana yang PERTAMA saat membangun dinding?', ['First, measure the base.', 'Then, put the glass in place.', 'After that, clean the glass.', 'Finally, check the wall.'], 'Cari kata urutan yang berarti "pertama".', '“First” = pertama, then = lalu, after that = setelah itu, finally = terakhir.')
      ] },
    { n: 'Ocean Rise', id: 'Air', buy: 'water', brief: 'The walls are ready. Now we need lots of water!', briefId: 'Dindingnya sudah siap. Sekarang kita butuh banyak air!',
      items: [{ n: 'Fresh Blue Water', p: 90 }, { n: 'Tropical Water', p: 160 }, { n: 'Magic Purple Water', p: 260 }],
      show: function (L, P, v, S, t) { var c = [['#22b4ee', '#7fdcff'], ['#12cfa8', '#8ff5da'], ['#9a4dff', '#d9b8ff']][v]; for (var i = 0; i < 5; i++) L.box(P, 0, .25 + i * .36, 0, 1.5, .36, 1.5, i % 2 ? c[0] : c[1], .15); for (i = 0; i < 6; i++) L.box(P, -.6 + i * .24, 2 + Math.sin(t * 3 + i) * .08, 0, .24, .22, 1.5, c[1], .3); },
      task: function () { var s = pick([50, 100, 150, 200, 250]), f = s * ri(1, 3), a = [f, f + s, f + 2 * s, f + 3 * s]; return n('m', 'The pump fills the tank. The water meter shows: <b>' + a.join(', ') + ', …</b> litres. What number comes <b>next</b>?', 'Pompa mengisi akuarium. Meteran air menunjukkan: ' + a.join(', ') + ', … liter. Angka berapa berikutnya?', f + 4 * s, 'Cari selisih dua angka yang berurutan.', 'Setiap kali bertambah ' + s + ': ' + (f + 3 * s) + ' + ' + s + ' = ' + (f + 4 * s)); },
      soal: [
        function () { var a = ri(12, 48) * 10, b = ri(11, 39) * 10; return n('m', 'There are ' + a + ' litres of water in the tank. We add ' + b + ' litres. How many litres are there now?', 'Ada ' + a + ' liter air di akuarium. Kita tambahkan ' + b + ' liter. Berapa liter sekarang?', a + b, 'Tambahkan ratusan dulu, lalu puluhan.', a + ' + ' + b + ' = ' + (a + b)); },
        function () { var b = ri(3, 9), c = pick([10, 20, 25, 50, 100]); return n('m', 'One bucket holds ' + c + ' litres. We pour in ' + b + ' full buckets. How many litres is that?', 'Satu ember berisi ' + c + ' liter. Kita tuang ' + b + ' ember penuh. Berapa liter?', b * c, 'Ember × isi satu ember.', b + ' × ' + c + ' = ' + b * c + ' litres'); },
        m('s', 'What happens to the <b>shape</b> of water when you pour it into the tank?', 'Apa yang terjadi pada bentuk air saat dituang ke akuarium?', ['It takes the shape of the tank.', 'It keeps the shape of the bucket.', 'It becomes a cube by itself.', 'It disappears.'], 'Benda cair mengalir dan mengikuti wadahnya.', 'A liquid takes the shape of its container.'),
        m('s', 'What do we call it when a liquid changes into a <b>solid</b>, like water into ice?', 'Apa sebutannya saat benda cair berubah menjadi padat, misalnya air menjadi es?', ['freezing', 'melting', 'pouring', 'boiling'], 'Terjadi di freezer.', 'Freezing = membeku (liquid → solid). Melting = mencair (solid → liquid).'),
        m('e', 'Put in order: “First, close the tap. ___, take away the pipe.”', 'Lengkapi kata urutan: "Pertama, tutup keran. ___, angkat pipanya."', ['Then', 'But', 'Because', 'Or'], 'Kata yang berarti "lalu".', '“Then” menunjukkan langkah berikutnya.'),
        m('e', 'Choose the best word: “There isn’t ___ water in the bucket. It is empty.”', 'Pilih kata yang tepat: "Tidak ada air di ember. Embernya kosong."', ['any', 'some', 'many', 'a'], 'Kalimat negatif memakai … bukan "some".', 'some = kalimat positif, any = kalimat negatif dan pertanyaan.')
      ] },
    { n: 'Power On', id: 'Lampu', buy: 'lights', brief: 'It is too dark in here. Corals need light to look beautiful!', briefId: 'Di sini terlalu gelap. Karang butuh cahaya supaya indah!',
      items: [{ n: 'White Lamps', p: 100 }, { n: 'Sunset Lamps', p: 170 }, { n: 'Aurora Lamps', p: 280 }],
      show: function (L, P, v, S) { var c = ['#fff6d6', '#ffb27a', '#8dffd6'][v]; L.box(P, 0, 2.2, 0, 1.5, .42, 1.2, S.frame); L.box(P, 0, 1.96, 0, 1.25, .1, .95, c, 1.8); L.box(P, 0, 2.9, 0, .1, 1, .1, S.frame); for (var i = 0; i < 3; i++) L.box(P, 0, 1.6 - i * .5, 0, 1.2 + i * .12, .05, 1 + i * .1, c, .35); },
      task: function () { var a = ri(3, 8), c = pick([12, 15, 20, 25]), b = a * c; return n('m', 'We need <b>' + a + ' lamps</b>. Each lamp costs <b>$' + c + '</b>. How many dollars do the lamps cost <b>altogether</b>?', 'Kita butuh ' + a + ' lampu. Harga satu lampu $' + c + '. Berapa dolar harga semuanya?', b, 'Jumlah lampu × harga satu lampu.', a + ' × ' + c + ' = ' + b); },
      soal: [
        function () { var h = ri(7, 10), d = ri(5, 9); return m('m', 'The lights go on at ' + h + ':00 a.m. and go off ' + d + ' hours later. What time do they go off?', 'Lampu menyala jam ' + h + '.00 pagi dan mati ' + d + ' jam kemudian. Jam berapa lampu mati?', [h + d - 12 + ':00 p.m.', h + d - 12 + ':00 a.m.', h + d - 11 + ':00 p.m.', h + d - 13 + ':00 p.m.'].map(function (x) { return x.replace(/^0:/, '12:'); }), 'Hitung maju melewati jam 12 siang.', h + ' + ' + d + ' = ' + (h + d) + ':00 = ' + (h + d - 12 || 12) + ':00 p.m.'); },
        function () { var a = pick([4, 5, 6, 8]), b = ri(3, 9); return n('m', 'There are ' + a * b + ' bulbs in ' + a + ' equal boxes. How many bulbs are in <b>one</b> box?', 'Ada ' + a * b + ' bohlam di ' + a + ' kotak yang isinya sama. Berapa bohlam di satu kotak?', b, 'Bagi sama rata.', a * b + ' ÷ ' + a + ' = ' + b); },
        m('s', 'A lamp changes electrical energy into…', 'Lampu mengubah energi listrik menjadi…', ['light and heat', 'sound only', 'stored energy in food', 'movement only'], 'Apa yang kamu lihat dan rasakan di dekat lampu yang menyala?', 'Electrical energy → light energy + heat energy.'),
        m('s', 'The pump moves water around the tank. It changes electrical energy into…', 'Pompa menggerakkan air di akuarium. Pompa mengubah energi listrik menjadi…', ['movement energy', 'light energy', 'food', 'no energy at all'], 'Airnya bergerak.', 'Electrical energy → movement (kinetic) energy.'),
        m('e', 'Why do we use a lamp? “We use a lamp ___ the tank bright.”', 'Untuk apa kita memakai lampu? Lengkapi: "…untuk membuat akuarium terang."', ['to make', 'make', 'making', 'for make'], 'Tujuan ditulis dengan to + kata kerja dasar.', 'Infinitive of purpose: to + verb → “to make the tank bright”.'),
        m('e', 'Choose the best word: “This lamp is ___ than the old lamp.”', 'Pilih kata yang tepat: "Lampu ini lebih terang daripada lampu lama."', ['brighter', 'bright', 'brightest', 'more bright than'], 'Membandingkan dua benda: … + than.', 'Comparative: bright → brighter than.')
      ] },
    { n: 'First Splash', id: 'Ikan', buy: 'fish', brief: 'The corals are growing. It is time to welcome the fish!', briefId: 'Karangnya sudah tumbuh. Saatnya menyambut ikan!',
      items: [{ n: '8 Reef Fish', p: 100 }, { n: '14 Reef Fish', p: 180 }, { n: '18 Fish and a Turtle', p: 300 }],
      show: function (L, P, v, S, t) { for (var i = 0; i < 1 + v; i++) fish(L, G(P, Math.sin(i * 2.1) * .5, 1 + i * .75, Math.cos(i * 2.1) * .4, i * .6, 0, 0, 1.25), S.fish[(i + v) % 5], t + i, [0, 1, 2][i % 3], S.glow); },
      task: function () { var d = pick([2, 4, 5]), k = ri(2, 5), t = d * k; return n('m', 'There are <b>' + t + '</b> fish in the box. <b>1/' + d + '</b> of them are orange. How many fish are <b>orange</b>?', 'Ada ' + t + ' ikan di kotak. 1/' + d + ' dari ikan itu berwarna oranye. Berapa ikan yang oranye?', k, 'Bagi ' + t + ' ikan menjadi ' + d + ' kelompok sama banyak. Ambil satu kelompok.', t + ' ÷ ' + d + ' = ' + k); },
      soal: [
        function () { var t = pick([20, 40, 60, 80]), p = pick([10, 25, 50]), a = t * p / 100; return m('m', p + '% of the ' + t + ' fish are blue. How many fish are blue?', p + '% dari ' + t + ' ikan berwarna biru. Berapa ikan yang biru?', near(a, [p, t - a, a * 2]), p === 50 ? '50% = setengah.' : p === 25 ? '25% = seperempat.' : '10% = sepersepuluh.', p + '% of ' + t + ' = ' + a); },
        function () { var a = ri(2, 5), b = ri(1, 3), d = a + b + ri(1, 3); return m('m', a + '/' + d + ' of the fish are yellow and ' + b + '/' + d + ' are red. What fraction are yellow <b>or</b> red?', a + '/' + d + ' ikan berwarna kuning dan ' + b + '/' + d + ' merah. Berapa bagian yang kuning atau merah?', [(a + b) + '/' + d, (a + b) + '/' + 2 * d, (a + b + 1) + '/' + d, a * b + '/' + (d + 1)], 'Penyebutnya sama, jadi tambahkan pembilangnya saja.', a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d); },
        m('s', 'Fish are <b>vertebrates</b>. What does that mean?', 'Ikan adalah vertebrata. Apa artinya?', ['They have a backbone.', 'They live in water.', 'They have fins.', 'They lay eggs.'], 'Ingat tulang di punggungmu.', 'Vertebrates are animals with a backbone (tulang belakang).'),
        m('s', 'Which of these sea animals is an <b>invertebrate</b>?', 'Hewan laut mana yang invertebrata (tidak bertulang belakang)?', ['octopus', 'clownfish', 'sea turtle', 'dolphin'], 'Hewan ini sangat lentur dan bisa masuk lubang kecil.', 'An octopus has no backbone, so it is an invertebrate.'),
        m('e', 'Choose the best word: “The blue fish is the ___ fish in the tank.”', 'Pilih kata yang tepat: "Ikan biru adalah ikan yang PALING besar di akuarium."', ['biggest', 'bigger', 'big', 'more big'], 'Paling … = the …est', 'Superlative: big → the biggest.'),
        m('e', 'Choose the best word: “I like ___ the fish every morning.”', 'Pilih kata yang tepat: "Aku suka memberi makan ikan setiap pagi."', ['feeding', 'feed', 'feeds', 'fed'], 'like + kata kerja -ing', 'After “like” we can use verb + -ing: “I like feeding the fish.”')
      ] },
    { n: 'Legendary Arrival', id: 'Tamu langka', buy: 'a special animal', brief: 'Shhh… Something very rare is coming to our aquarium!', briefId: 'Ssst… Ada hewan sangat langka yang akan datang!',
      items: [{ n: 'Moon Jellyfish', p: 110 }, { n: 'Giant Manta Ray', p: 220 }, { n: 'Starry Whale Shark', p: 380 }],
      show: function (L, P, v, S, t) { if (v === 0) jelly(L, G(P, 0, 2, 0, 0, 0, 0, 1.2), t, '#e9d5ff', .7); else if (v === 1) manta(L, G(P, 0, 1.6, 0, 0, 0, 0, .75), t, ['#334155', '#f1f5f9']); else whale(L, G(P, .6, 1.6, 0, 0, 0, 0, .6), t, 1, false); },
      task: function () { var a = ri(8, 12), b = ri(2, 5); return n('m', 'A whale shark is <b>' + a + ' m</b> long. A manta ray is <b>' + b + ' m</b> long. How many metres <b>longer</b> is the whale shark?', 'Panjang hiu paus ' + a + ' m. Panjang pari manta ' + b + ' m. Berapa meter lebih panjang hiu pausnya?', a - b, '"Longer than" artinya cari selisihnya.', a + ' − ' + b + ' = ' + (a - b) + ' m'); },
      soal: [
        function () { var a = ri(2, 9) * 100 + ri(1, 9) * 10 + ri(1, 9), p = pick(['hundreds', 'tens', 'ones']), d = String(a)[{ hundreds: 0, tens: 1, ones: 2 }[p]]; return m('m', 'A rare animal weighs ' + a + ' kg. What is the value of the <b>' + p + '</b> digit?', 'Berat hewan langka ' + a + ' kg. Berapa nilai angka di tempat ' + { hundreds: 'ratusan', tens: 'puluhan', ones: 'satuan' }[p] + '?', near(d * { hundreds: 100, tens: 10, ones: 1 }[p], [d * 1, d * 10, d * 100]), 'Nilai tempat: ratusan × 100, puluhan × 10, satuan × 1.', a + ' = ' + String(a)[0] + '00 + ' + String(a)[1] + '0 + ' + String(a)[2]); },
        function () { var a = -ri(2, 9), b = a - ri(1, 4); return m('m', 'The cold water tank is ' + a + ' °C. The ice tank is ' + b + ' °C. Which is <b>colder</b>?', 'Tangki air dingin bersuhu ' + a + ' °C. Tangki es bersuhu ' + b + ' °C. Mana yang lebih dingin?', ['the ice tank, ' + b + ' °C', 'the cold water tank, ' + a + ' °C', 'They are the same.'], 'Di garis bilangan, makin ke kiri makin dingin.', b + ' < ' + a + ', jadi ' + b + ' °C lebih dingin.'); },
        m('s', 'What does a <b>skeleton</b> do for an animal?', 'Apa tugas kerangka bagi hewan?', ['It supports and protects the body.', 'It gives the animal food.', 'It makes the animal sleep.', 'It keeps water out of the sea.'], 'Pikirkan tengkorak dan tulang rusuk.', 'A skeleton supports the body, protects organs, and helps movement.'),
        m('s', 'How do muscles move a fin? Muscles work…', 'Bagaimana otot menggerakkan sirip? Otot bekerja…', ['in pairs: one contracts, the other relaxes', 'alone, without bones', 'only when the animal sleeps', 'by becoming bones'], 'Seperti otot lenganmu, depan dan belakang.', 'Muscles work in pairs. One contracts while the other relaxes.'),
        m('e', 'Yesterday we ___ a giant manta ray.', 'Kemarin kami MELIHAT pari manta raksasa. Pilih kata yang tepat.', ['saw', 'see', 'seed', 'seeing'], '"Yesterday" = lampau. Kata kerja ini tidak beraturan.', 'Past simple: see → saw.'),
        m('e', 'Choose the best word: “It ___ be a shark, but I am not sure.”', 'Pilih kata yang tepat: "Itu MUNGKIN hiu, tapi aku tidak yakin."', ['might', 'is', 'must to', 'does'], 'Belum yakin = mungkin.', 'might / could = mungkin.')
      ] },
    { n: 'Grand Opening', id: 'Pembukaan', buy: 'the opening party', brief: 'Everything is ready. Let’s open the aquarium and invite everyone!', briefId: 'Semuanya siap. Ayo buka akuarium dan undang semua orang!',
      items: [{ n: 'Ribbon Party', p: 120 }, { n: 'Music Party', p: 220 }, { n: 'Firework Party', p: 360 }],
      show: function (L, P, v, S, t) { L.box(P, -.3, .9, 0, .55, .5, .2, '#ff3b5c', .2, 0, 0, .4); L.box(P, .3, .9, 0, .55, .5, .2, '#ff3b5c', .2, 0, 0, -.4); L.box(P, 0, .9, 0, .24, .24, .26, '#ffd34d', .4); if (v > 0) { L.box(P, -.8, .5, 0, .6, .8, .6, '#8b5cf6'); L.box(P, -.8, .55, .32, .4, .4, .04, '#1e1b4b'); L.box(P, .8, .5, 0, .6, .8, .6, '#8b5cf6'); L.box(P, .8, .55, .32, .4, .4, .04, '#1e1b4b'); } if (v > 1) for (var i = 0; i < 12; i++) { var a = i * .524, r = .5 + (t * .7 % 1) * .7; L.box(P, Math.cos(a) * r, 2.4 + Math.sin(a) * r, 0, .14, .14, .14, S.fire[i % 4], 1); } },
      task: function () { var h = ri(8, 10), mn = pick([15, 30, 45]), d = pick([45, 60, 90]), e = h * 60 + mn + d, f = function (x) { var a = Math.floor(x / 60), b = x % 60; return a + ':' + (b < 10 ? '0' : '') + b; }; return m('m', 'The show starts at <b>' + h + ':' + mn + '</b> and lasts <b>' + d + ' minutes</b>. What time does it end?', 'Acaranya mulai jam ' + h + '.' + mn + ' dan berlangsung ' + d + ' menit. Jam berapa selesai?', [f(e), f(e + 15), f(e - 15), f(e + 60)], 'Hitung dulu sampai jam penuh berikutnya.', h + ':' + mn + ' + ' + d + ' minutes = ' + f(e)); },
      soal: [
        function () { var a = ri(3, 8), c = pick([4, 5, 6]), p = 10 * Math.ceil(a * c / 10) + 10; return n('m', 'A ticket costs $' + c + '. A family buys ' + a + ' tickets and pays with $' + p + '. How many dollars <b>change</b> do they get?', 'Harga tiket $' + c + '. Satu keluarga membeli ' + a + ' tiket dan membayar $' + p + '. Berapa dolar kembaliannya?', p - a * c, 'Hitung harga semua tiket dulu, lalu kurangkan.', a + ' × ' + c + ' = ' + a * c + ', ' + p + ' − ' + a * c + ' = ' + (p - a * c)); },
        function () { var a = ri(120, 380), b = ri(110, 290); return n('m', a + ' children and ' + b + ' adults visit the aquarium. How many visitors are there <b>altogether</b>?', a + ' anak dan ' + b + ' orang dewasa berkunjung. Berapa pengunjung semuanya?', a + b, 'Jumlahkan ratusan, puluhan, lalu satuan.', a + ' + ' + b + ' = ' + (a + b)); },
        m('s', 'The fish eat food every day. What does food give them?', 'Ikan makan setiap hari. Apa yang diberikan makanan kepada ikan?', ['energy', 'electricity', 'sunlight', 'a backbone'], 'Makanan menyimpan sesuatu yang dipakai untuk bergerak dan tumbuh.', 'Food is a store of energy for living things.'),
        m('s', 'In a food chain, plants get their energy from…', 'Dalam rantai makanan, tumbuhan mendapat energi dari…', ['the Sun', 'the fish', 'the glass', 'the lamps of the car'], 'Sumber energi utama di Bumi.', 'Plants use light energy from the Sun to make food.'),
        m('e', 'Which sign is a <b>rule</b> for visitors?', 'Tulisan mana yang merupakan ATURAN untuk pengunjung?', ['Don’t tap the glass!', 'The fish are orange.', 'We opened yesterday.', 'I like this aquarium.'], 'Larangan dimulai dengan Don’t.', 'Negative imperative: Don’t + verb.'),
        m('e', 'Which sentence has the correct <b>punctuation</b>?', 'Kalimat mana yang tanda bacanya benar?', ['“Welcome to my aquarium!” said Nina.', 'Welcome to my aquarium! said Nina.', '“Welcome to my aquarium! said Nina.”', '“welcome to my aquarium” Said nina'], 'Tanda kutip hanya mengapit kata yang diucapkan.', 'Speech marks go around the words that are spoken.')
      ] }
  ];

  var RARE = [['Moon Jellyfish', 'A jellyfish has no backbone. It is an invertebrate.', 'Rare'], ['Giant Manta Ray', 'A manta ray flaps its big fins to move.', 'Epic'], ['Starry Whale Shark', 'The whale shark is the biggest fish in the world.', 'Legendary']];
  var CAM = [
    [[0, 6, 1.1, 16, 0, 7, 0, 50], [.95, 5, 1.2, 14.5, 0, 2.4, 0, 50], [2.1, 2, 2, 14.5, 0, 4.4, 0, 48], [2.15, -15, 8, 11, 0, 3.6, 0, 42, 'cut'], [3.6, -6, 5, 15, 0, 4, 0, 44], [3.7, 5.5, 2.4, 12.5, 0, 4, 0, 48, 'cut'], [4.4, 3.5, 2.6, 12, 0, 4, 0, 46], [6.6, 0, 5, 19, 0, 4, 0, 42]],
    [[0, 4, 9, 15, -3, 7, 0, 44], [1.1, -1, 6, 12, -4, 3, 0, 46], [1.2, -4.4, 1.7, 2.2, -4.4, 5.2, -.6, 74, 'cut'], [2.5, -1.5, 2.4, 2.2, -4.4, 3.8, 0, 72], [2.55, 8.6, 2, 9, -1, 2.8, 0, 46, 'cut'], [5.2, 0, 4.8, 13, 0, 4.4, 0, 46], [6.8, -4, 8.6, 15, 0, 5.6, 0, 42], [8.4, 0, 6, 20, 0, 4, 0, 42]],
    [[0, 0, 5, 20, 0, 4, 0, 42], [1.9, -3, 3, 16, 0, 5, 0, 40], [2.4, -9, 4.6, 8, -5, 7, 0, 46], [4.1, 8.6, 4.6, 9, 4, 7, 0, 46], [4.35, -5, 2.2, 1.9, -1, 2.6, -1, 66, 'cut'], [6.2, 4, 2.6, 2, 0, 2.6, -1.4, 66], [6.25, 7, 7, 15, 0, 4, 0, 42, 'cut'], [8, 0, 5.4, 19.5, 0, 4, 0, 42]],
    [[0, -11, 3, 17, -6, 4, 6, 46], [1, -10, 2.6, 15.5, -8, 4, 9, 44], [1.7, -4, 7.6, 12, -5, 8, 5, 40], [2.15, 0, 8.4, 9, -2, 7, 0, 42], [2.2, 1.5, 4.2, 2.2, -2.2, 6, 0, 72, 'cut'], [3.4, 0, 3.4, 2.2, -1.6, 4.4, -.4, 70], [3.45, 10, 9.5, 12, 0, 6.8, 0, 44, 'cut'], [5.6, -7, 9, 13, 0, 6.2, 0, 44], [5.65, -5.6, 2.4, 2, 1, 4, -.8, 70, 'cut'], [8.2, 4.6, 3.6, 2, -1, 4, -.8, 70], [8.25, -6, 5, 15, 0, 4.2, 0, 42, 'cut'], [10, 0, 5, 18.5, 0, 4, 0, 42]],
    [[0, 0, 4.6, 17, 0, 4, 0, 42], [1.8, 3, 3, 13, 0, 4.2, 0, 42], [2, 2.6, 2.6, 2.3, -3.4, 4.6, 0, 62, 'cut'], [4.1, 1.6, 2.9, 2.3, -3.4, 4.4, 0, 48], [4.2, -2.4, 3.6, 10.5, -3, 4.4, 0, 46, 'cut'], [6.6, -1, 4.6, 12.5, -1.4, 4.4, 0, 46], [6.65, 5.8, 2.3, 2, -1.6, 4.8, 0, 72, 'cut'], [8.6, 5.6, 4.4, 2, -.4, 4.4, 0, 70], [10.4, 0, 5, 18.5, 0, 4, 0, 42]]];
  var FILM = [null,
    { n: 'Crystal Walls', fact: 'The base is 14 m by 5 m. Perimeter: 14 + 5 + 14 + 5 = 38 m', d: 6.6, at: 4.6, cam: CAM[0],
      ev: function (C) {
        return [[.2, function () { C.fx('whoosh', 0, .75); C.hero(-5.6, 7.2, 2.6, 'lift'); }], [HIT.base, function () { C.fx('thump'); C.hit(1); C.dust(0, 0, 70, 15); C.ring(0, .1, 0, 15, [1.4, 1.2, .8]); C.light([0, 1, 6], [1, .9, .7], 4); }],
          [4.45, function () { C.fx('glint'); C.hero(-5.6, 7.2, 2.6, 'cheer'); for (var i = 0; i < 40; i++) C.P({ x: C.R(-7, 7), y: C.R(1.2, 7.6), z: 2.9, s: C.R(.4, 1), l: C.R(.4, 1.5), c: [1, 1.1, 1.2], k: 3 }); }]]
          .concat(HIT.post.map(function (h, i) { return [h, function () { C.fx('slam', 0, i); C.hit(.35); C.dust(i % 2 ? 7 : -7, i < 2 ? -2.7 : 2.7, 12, 1); }]; }))
          .concat(HIT.pane.map(function (h, i) { return [h, function () { var p = [[0, 4, -2], [-7, 4, 0], [7, 4, 0], [0, 4, 3]][i]; C.fx('slam', 0, i + 3); if (HIT.pane[i + 1]) C.fx('whoosh', .02, .45); C.hit(.65); C.burst(46, p[0], p[1], p[2], 8, [.8, 1.1, 1.4], { dr: 2.2, s: .34, l: .7, k: i === 3 ? 3 : 0 }); C.light([p[0], 4, p[2] + 3], [.7, 1, 1.3], 7); if (i === 3) C.flash(.3); }]; }));
      } },
    { n: 'Ocean Rise', fact: 'Water is a liquid. It takes the shape of its container.', d: 8.4, at: 5.2, cam: CAM[1],
      ev: function (C) { return [[.05, function () { C.fx('clank', 0, 0); C.hero(-8.8, 4.4, 1.9, 'lift'); }], [.75, function () { C.fx('water', 0, 6.2); C.hit(.4); }], [1.15, function () { C.fx('splash', 0, 1); }], [5.1, function () { C.fx('glint'); }], [6.9, function () { C.fx('splash', 0, .7); C.hero(-5.6, 6.4, .5, 'cheer'); C.splash(-4.4, 0, 1); }]]; } },
    { n: 'Power On', fact: 'A lamp changes electrical energy into light energy.', d: 8, at: 4.9, cam: CAM[2],
      ev: function (C) {
        return [[0, function () { C.fx('down'); C.hero(-5.6, 6.4, 2.6, 'look'); }], [1, function () { C.fx('heart'); }], [1.2, function () { C.fx('riser', 0, 1.5); }], [1.85, function () { C.fx('heart'); }], [4.12, function () { C.fx('epic'); C.flash(.25); }], [4.35, function () { C.fx('grow'); }], [5.1, function () { C.fx('grow'); C.hero(-5.6, 6.4, .5, 'cheer'); }]]
          .concat(HIT.lamp.map(function (h, i) { return [h, function () { C.fx('clank', 0, i); C.hit(.5); C.light([-5.1 + i * 3.4, 7.6, 2], [1.3, 1.1, .7], 16); C.burst(24, -5.1 + i * 3.4, 8.3, .6, 5, [1.4, 1.1, .6], { g: 9, s: .22, l: .6 }); }]; }));
      } },
    { n: 'First Splash', fact: 'Fish are vertebrates. They have a backbone.', d: 10, at: 6.6, cam: CAM[3],
      ev: function (C) {
        var l = [[0, function () { C.hero(-9, 11, .6, 'lift'); C.fx('riser', 0, 1); }], [1, function () { C.fx('jump'); C.fx('whoosh', .05, .9); C.slow(.55); }], [2.3, function () { C.hero(-5.6, 6.4, 2.7, 'cheer'); }], [3.4, function () { C.slow(1); }], [6.5, function () { C.fx('glint'); }]];
        for (var i = 0; i < COUNT[C.st.V[4]]; i++) (function (i) { l.push([launch(i) + 1.15, function () { var e = entry(i); C.fx('splash', 0, i ? .45 : 1.2); C.splash(e[0], e[2], i ? .6 : 2); if (!i) { C.hit(.5); C.ring(e[0], C.st.lv + .06, e[2], 2.4, [.8, 1, 1.2]); } }]); })(i);
        return l;
      } },
    { name: function (V) { return RARE[V[5]]; }, d: 10.4, at: 4.5, cam: CAM[4],
      ev: function (C) {
        return [[0, function () { C.fx('down'); C.hero(-5.6, 6.4, 2.6, 'look'); }], [.9, function () { C.fx('heart'); }], [1.7, function () { C.fx('whale'); }], [1.9, function () { C.fx('heart'); C.hit(.2); }], [2.6, function () { C.fx('riser', 0, 1.6); }], [3, function () { C.fx('heart'); }],
          [4.2, function () { C.fx('epic'); C.flash(.4); C.hit(1); C.light([-3, 5, 4], '#ffd34d', 22); C.burst(120, -3, 4.4, 0, 8, '#ffd34d', { dr: 2, s: .4, l: 1.5, k: 3 }); C.burst(70, -3, 4.4, 0, 5, [.6, .9, 1.4], { dr: 1.6, s: .5, l: 1.4 }); for (var i = 0; i < 60; i++) C.bubble(C.R(-6, 0), C.R(1.6, 4), C.R(-1, 1.6)); C.hero(-5.6, 6.4, 2.7, 'cheer'); }], [7, function () { C.fx('whale'); }]];
      } },
    A.openFilm(SIGN, 'Welcome to my aquarium! Please don’t tap the glass.')
  ];

  window.DBGoals = window.DBGoals || [];
  window.DBGoals.push({
    id: 'aquarium', name: 'Dream Aquarium', tag: 'AQUARIUM', icon: '🐠', color: '#1d8fe0', desc: 'Bangun akuarium raksasa, isi dengan ikan, lalu sambut hewan langka.', tank: true, home: [-5.6, 6.4, .5],
    client: { name: 'Captain Nina', skin: '#d9a066', shirt: '#0f4c81', trim: '#ffd34d', pants: '#ffffff', hair: '#2b1d14', style: 'bob', cap: '#ffffff' },
    topics: ['math/area-perimeter', 'math/fractions', 'science/materials', 'science/living-things', 'english/u1-grammar', 'english/u3-grammar'],
    stages: STAGES, deco: DECO, zone: { x0: -6, x1: 6, z0: -1.9, z1: 1.9, y: 1.34 }, film: FILM,
    level: function (T) { return T[2] > 900 ? 6.95 : T[2] > 0 ? 1 + 5.95 * (ez(.9, 6.9, T[2]) * .55 + cl((T[2] - .9) / 6) * .45) : 1; },
    wat: function (V, S) { return V[2] === 1 ? DB3D.col('#0fc9a8') : V[2] === 2 ? DB3D.col('#8a3dff') : S.wat; },
    lamp: function (T, dk) { var l = 0, i; for (i = 0; i < 4; i++) if (T[3] > HIT.lamp[i]) l += .25 * (T[3] - HIT.lamp[i] < .28 && Math.sin(T[3] * 60) < 0 ? .4 : 1); if (T[5] > 0 && T[5] < 4.15) l *= 1 - .9 * ez(0, 1, T[5]); return (T[3] > HIT.lamp[0] ? 0 : .34 * (1 - dk)) + l * .82; },
    dark: function (T) { var d = 0; if (T[3] > 0 && T[3] < 900) d = ez(0, .8, T[3]) * (1 - ez(4.1, 5, T[3])); if (T[5] > 0 && T[5] < 900) d = Math.max(d, ez(0, 1, T[5]) * (1 - ez(4.15, 4.6, T[5]) * .55 - ez(6.5, 8, T[5]) * .45)); return d; },
    beams: function (beam, s, S) { var T = s.T, on = T[5] > 0 && T[5] < 4.15 ? .12 : 1, c = LAMP[s.V[3]] || S.lampC; for (var i = 0; i < 4; i++) if (T[3] > HIT.lamp[i]) { var x = -5.1 + i * 3.4, w = Math.sin(s.t * .5 + i) * .5; beam([x, 7.95, 0], [x + w, 1.2, .3], .5, 1.9, c, .11 * on * (s.V[3] ? 1.8 : 1)); beam([x, 7.95, -.4], [x - w, 1.2, -.8], .3, .8, c, .08 * on * (s.V[3] ? 1.8 : 1)); } },
    sim: function (dt, C, s) {
      var T = s.T, R = C.R, i; if (T[2] > 1.1 && T[2] < 6.7) for (i = 0; i < 5; i++) { C.P({ x: -4.4 + R(-.5, .5), y: s.lv, z: R(-.5, .5), vx: R(-2.6, 2.6), vy: R(1, 4.4), vz: R(-1.6, 1.6), g: 10, s: R(.1, .32), l: .8, c: [.8, .96, 1], k: i % 2 + 1, a: .8 }); if (s.lv > 1.5) C.bubble(-4.4 + R(-.8, .8), R(1.2, s.lv), R(-.7, .7), R(.08, .24)); }
      if (T[2] > 900 && Math.random() < dt * 9) C.bubble([-5.6, 4.9, 1.9][Math.random() * 3 | 0] + R(-.15, .15), 1.7, R(-.6, .9));
    },
    aim: function (k, t, cam, s, w) { if (k === 4 && t > 1 && t < 3.45) { var p = fishAt(0, t, s.t, s.lv), q = ez(1, 2.15, t); cam.t = [p.x, p.y, p.z]; cam.f = t < 2.2 ? 46 - 6 * q : 66; cam.e = t < 2.2 ? [p.x + (-3 + 8 * q) * w, p.y - 1.6 + 2.6 * q, p.z + (6 + q) * w] : [Math.min(6.4, p.x + 2.6 - (t - 2.2) * .8), 3.9, 2.2]; } },
    draw: draw
  });

  function draw(L, Q, s, S) {
    var T = s.T, t = s.t, V = s.V, i, j, k, y, fr = FRAME[V[1]] || [S.frame, S.trim];
    // 1. alas, tiang, kaca
    if (T[1] > .1) {
      y = 16 * (1 - fall(HIT.base, .6, T[1])); L.box(null, 0, y + .36, 0, 16.4, .72, 7.4, S.base2); L.box(null, 0, y + .86, 0, 15.4, .28, 6.5, S.base); L.box(null, 0, y + .5, 3.72, 16, .16, .06, S.trim, S.glow);
      HIT.post.forEach(function (h, n) { var q = fall(h, .5, T[1]); if (T[1] > h - .5) { var yy = 14 * (1 - q), x = n % 2 ? TX : -TX, z = n < 2 ? -TZ : TZ; L.box(null, x, yy + 4.3, z, .34, 6.6, .34, fr[0]); L.box(null, x, yy + 7.7, z, .5, .24, .5, fr[1], S.glow); } });
      HIT.pane.forEach(function (h, n) {
        if (T[1] < h - .75) return; var q = 1 - fall(h, .75, T[1]), P = [[0, 4.3, -TZ], [-TX, 4.3, 0], [TX, 4.3, 0], [0, 4.3, TZ]][n], far = [[0, 5, -26], [-26, 6, 6], [26, 6, 6], [0, 4, 24]][n], g = G(null, P[0] + far[0] * q, P[1] + far[1] * q, P[2] + far[2] * q, q * 2.4 * (n % 2 ? 1 : -1), q * 1.6, 0), side = n === 1 || n === 2;
        if (n === 0) L.box(g, 0, 0, -.06, 14, 6.6, .1, S.back, S.glow * .05); else Q.box(g, 0, 0, 0, side ? .1 : 14, 6.6, side ? 5.4 : .1, S.glass);
      });
      k = ez(4.2, 4.5, T[1]); if (k > 0) { y = 7.72; L.box(null, 0, y, TZ, 14 * k, .2, .26, fr[0]); L.box(null, 0, y, -TZ, 14 * k, .2, .26, fr[0]); L.box(null, -TX, y, 0, .26, .2, 5.4 * k, fr[0]); L.box(null, TX, y, 0, .26, .2, 5.4 * k, fr[0]); }
      k = ez(4.5, 5.6, T[1]); if (k > 0) { for (i = 0; i < 14; i++) L.box(null, -6.45 + i * .992, 1 + .17 * k, 0, 1, (.22 + rnd(i) * .2) * k, 5.3, i % 2 ? S.sand : S.sand); L.box(null, -4.4, 1 + .4 * k, -1.4, 2.2, .9 * k, 1.5, S.rock); L.box(null, 4.7, 1 + .5 * k, -1.3, 1.9, 1.2 * k, 1.5, S.rock); L.box(null, 5.4, 1 + .3 * k, -.2, 1, .7 * k, .9, S.rock); }
    }
    // 2. pipa air
    if (T[2] > 0 && T[2] < 8) { k = ez(0, .5, T[2]) * (1 - ez(6.9, 7.6, T[2])); if (k > 0) { y = 9.4 + (1 - k) * 8; L.box(null, -4.4, y, 0, 1, .8, 1, S.trim, S.glow); L.box(null, -4.4, y + .9, 0, .74, 1.4, .74, S.frame); L.box(null, -9, y + 1.5, 0, 9.8, .74, .74, S.frame); if (T[2] > .75 && T[2] < 6.7) { var top = y - .4, bot = Math.max(s.lv - .1, 1.2), f = cl((T[2] - .75) / .35); bot = top - (top - bot) * f; for (i = 0; i < 9; i++) { var w = .62 + Math.sin(t * 17 + i * 2) * .07, hh = (top - bot) / 9; L.box(null, -4.4 + Math.sin(t * 13 + i) * .04, top - hh * (i + .5), 0, w, hh * 1.02, w, i + (t * 14 | 0) & 1 ? '#9be7ff' : '#6fd6ff', .22); } } } }
    // 3. lampu dan karang
    if (T[3] > .3) { k = ez(.3, 1.1, T[3]); y = 8.2 + (1 - k) * 7; L.box(null, 0, y + .36, 0, 13.4, .2, .3, S.frame); for (i = 0; i < 4; i++) { var lx = -5.1 + i * 3.4, on = T[3] > HIT.lamp[i] ? 1 : 0; L.box(null, lx, y + .05, 0, 1.5, .42, 1.2, S.frame); L.box(null, lx, y - .2, 0, 1.25, .1, .95, on ? ['#fff6d6', '#ffb27a', '#8dffd6'][V[3]] : '#59606e', on * 1.6); } for (i = 0; i < CORAL.length; i++) coral(L, CORAL[i], S, t, pop(4.3 + i * .09, 1.1, T[3])); }
    // peti harta
    k = pop(5.2, 1, T[3]); if (k > 0) { var cg = G(null, 1.9, 1.3, -.2, -.35, 0, 0, k * .95), op = Math.max(0, Math.sin(t * .8)) * .7; L.box(cg, 0, .28, 0, 1.2, .56, .8, S.wood); [-.45, .45].forEach(function (x) { L.box(cg, x, .28, 0, .12, .6, .84, '#ffcf4a', S.glow * .4); }); L.box(cg, 0, .54, 0, 1, .1, .6, '#ffd95a', .5 + S.glow); L.box(G(cg, 0, .58, -.4, 0, -op), 0, .14, .4, 1.22, .26, .82, S.wood); }
    // 4. ikan
    if (T[4] > 0) { for (i = 0; i < COUNT[V[4]]; i++) { var a = fishAt(i, T[4], t, s.lv); if (!a) continue; var ry = Math.atan2(-a.dz, a.dx), rz = Math.atan2(a.dy, Math.hypot(a.dx, a.dz) + .25) * (a.air ? 1 : .5), big = [.95, 1.1, .8, .9, 1][i % 5]; fish(L, G(null, a.x, a.y, a.z, ry, 0, rz, big), S.fish[i % 5], t + i, [0, 1, 1, 0, 2][i % 5], S.glow); } k = V[4] > 1 ? ez(5, 7, T[4]) : 0; if (k > 0) { var ta = t * .2, tp = [Math.sin(ta) * 5, 5.6 + Math.sin(t * .5) * .3, -1 + Math.cos(ta) * .7]; turtle(L, G(null, tp[0], tp[1], tp[2], Math.atan2(Math.sin(ta) * .7, Math.cos(ta) * 5), 0, 0, k), t, S.glow); } }
    // 5. hiu paus
    if (T[5] > 1) {
      var w = whaleAt(T[5], s.tw), dark = T[5] < 4.2, lit = dark ? ez(2.7, 4.1, T[5]) * .5 * (.6 + .4 * Math.sin(T[5] * 11)) : 1 + Math.sin(t * 3) * .25, gr = ez(1, 2, T[5]);
      if (V[5] === 2) whale(L, G(null, w.x, w.y, w.z, w.ry, 0, Math.sin(t * .5) * .06, 1.02 * gr), t, lit, dark);
      else if (V[5] === 1) manta(L, G(null, w.x, w.y, w.z, w.ry, 0, Math.sin(t * .5) * .08, 1.05 * gr), t, ['#334155', '#f1f5f9'], dark);
      else for (i = 0; i < 5; i++) jelly(L, G(null, (dark ? w.x : Math.sin(t * .13 + i * 1.3) * 5) * .9 + (dark ? (i - 2) * .9 : 0), 4 + Math.sin(t * .7 + i * 2) * 1.1, Math.cos(t * .17 + i * 2) * 1.2, 0, 0, 0, (.75 + rnd(i) * .5) * gr), t + i, dark ? '#4c3a78' : i % 2 ? '#fbcfe8' : '#ddd6fe', dark ? lit : .22 + S.glow * .6);
    }
    if (s.town && T[2] > 900) Q.box(null, 0, 3.95, 0, 13.9, 5.8, 5.3, ['#22b4ee', '#12cfa8', '#9a4dff'][V[2]]);
    A.opening(L, S, T[6], t, Object.assign({ guests: !s.town && s.guests }, SIGN));
  }
})();
