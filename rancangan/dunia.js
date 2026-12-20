/*
 * DUNIA AKUARIUM (contoh rancangan Dream Builders): tiga gaya visual, tokoh, ikan, karang, dan hiasan.
 * Semua bentuk disusun dari balok. DBDunia.build(E, gaya) mengisi benda diam; DBDunia.frame(E, s) mengisi benda bergerak.
 */
(function () {
  'use strict';
  var G = DB3D.G, col = DB3D.col, PI = Math.PI;
  function rnd(s) { var x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ez(a, b, t) { t = cl((t - a) / (b - a)); return t * t * (3 - 2 * t); }
  function fall(hit, d, t) { var k = cl((t - hit + d) / d); return k * k * k; }   // jatuh makin cepat, sampai tepat di waktu `hit`
  function pop(a, d, t) { var k = cl((t - a) / d); return k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(2, -9 * k) * Math.cos(k * 9); }

  var STYLE = {
    blok: {
      name: 'Block Island', sun: [.55, .85, .62], sunC: [1.75, 1.52, 1.18], skyA: [.36, .5, .74], gndA: [.3, .27, .2], top: col('#1f7fe0'), hor: col('#b8e4ff'), low: col('#5bb7e8'), wat: col('#22b4ee'), fogD: .0085, edge: .3, bloom: .34, star: 0, tilt: 0, sat: 1.12, soft: 1.1, glow: 0,
      frame: '#f8fafc', trim: '#ffb020', base: '#3b82f6', base2: '#2563eb', back: '#0b4f8f', sand: '#f6dda4', rock: '#8d97a8', sign: '#ffc629', signE: .25, board: '#1d4ed8', glass: '#bfe6f7', lampC: [1, .95, .78], wood: '#b9773f',
      coral: ['#ff5d73', '#ff9f43', '#c86bfa', '#2fd6a5', '#ffd23f'], weed: '#2fa84f', fire: ['#ffd23f', '#ff5d73', '#4cc9f0', '#7cf29c'],
      fish: [['#ff7a1a', '#ffffff', '#1b1b1f'], ['#1f6bff', '#ffd60a', '#0b1f5c'], ['#ffd60a', '#ffef9a', '#f59e0b'], ['#e83f6f', '#ffd1dc', '#8f1239'], ['#19c9b0', '#e7fff9', '#0b6e62']]
    },
    neon: {
      name: 'Neon Deep', sun: [.35, .8, .6], sunC: [.2, .3, .75], skyA: [.16, .13, .42], gndA: [.16, .04, .22], top: col('#04051a'), hor: col('#3a1470'), low: col('#0b0620'), wat: col('#0a7dff'), fogD: .013, edge: .9, bloom: .62, star: 1, tilt: 0, sat: 1.2, soft: 1.4, glow: .75,
      frame: '#26215a', trim: '#19f0ff', base: '#1b1642', base2: '#130f31', back: '#05123d', sand: '#3a3f86', rock: '#3b3470', sign: '#ff3ddb', signE: 1.1, board: '#120c2e', glass: '#8fe9ff', lampC: [.45, .85, 1.25], wood: '#4a3f8f',
      coral: ['#ff3ddb', '#19f0ff', '#8b5cff', '#3dffa2', '#ffe14d'], weed: '#19d98b', fire: ['#19f0ff', '#ff3ddb', '#ffe14d', '#8b5cff'],
      fish: [['#ff6a00', '#ffe9d6', '#ff2d75'], ['#19b8ff', '#e0fbff', '#2b50ff'], ['#ffe14d', '#fff7c2', '#ffa400'], ['#ff3ddb', '#ffd6f7', '#8b1fff'], ['#3dffa2', '#d6ffe9', '#00b5a8']]
    },
    toy: {
      name: 'Toy Room', sun: [-.62, .8, .58], sunC: [1.45, 1.14, .84], skyA: [.46, .42, .46], gndA: [.36, .26, .22], top: col('#f0b596'), hor: col('#f7d3b4'), low: col('#e9b48c'), wat: col('#54cfe2'), fogD: .007, edge: .42, bloom: .3, star: 0, tilt: 1, sat: 1.06, soft: 3, glow: 0,
      frame: '#fff6e8', trim: '#ff8f8f', base: '#ffb7a8', base2: '#f7958a', back: '#5fb6cc', sand: '#ffe7bd', rock: '#b9a6c9', sign: '#fff6e2', signE: .2, board: '#3f87b8', glass: '#cfeaf0', lampC: [1, .9, .72], wood: '#d9a066',
      coral: ['#ff9aa8', '#ffc48a', '#c5a8f2', '#93ddc0', '#ffe08a'], weed: '#83c98d', fire: ['#ff9aa8', '#ffe08a', '#93ddc0', '#a9c8ff'],
      fish: [['#ff9d5c', '#fffaf2', '#6b4a3a'], ['#7fa8f5', '#ffe9a8', '#3c5a9c'], ['#ffd977', '#fff6d8', '#eda93c'], ['#f58fb0', '#fff0f5', '#b04c73'], ['#7ed6c0', '#f2fffb', '#3c8f7c']]
    }
  };

  /* ---------- benda diam ---------- */
  function tree(L, x, z, s, a, b) { L.box(null, x, s * .9, z, s * .42, s * 1.8, s * .42, '#8a5a34'); L.box(null, x, s * 2.2, z, s * 1.9, s * 1.1, s * 1.9, a); L.box(null, x, s * 3.05, z, s * 1.35, s * .8, s * 1.35, b); L.box(null, x + s * .6, s * 2.5, z + s * .7, s * .8, s * .7, s * .8, b); }
  function build(E, id) {
    var L = E.st, S = STYLE[id], x, z, i, r, h; L.n = 0;
    if (id === 'blok') {
      for (x = -13; x <= 13; x++) for (z = -5; z <= 9; z++) { r = rnd(x * 31 + z * 7); L.box(null, x * 1.5, -.3, z * 1.5, 1.46, .6, 1.46, (x + z) & 1 ? '#eadfca' : r > .5 ? '#f6eedd' : '#f1e6d0'); }
      for (x = -22; x <= 22; x += 2) for (z = -20; z <= 18; z += 2) if (Math.abs(x) > 20.4 || z < -8.4 || z > 15) { r = rnd(x * 3.3 + z); h = Math.hypot(x, z) > 25 ? -1 : 0; if (h === 0) L.box(null, x, -.55 + r * .16, z, 2, .9, 2, r > .5 ? '#6fce5a' : '#62c150'); }
      for (x = -90; x <= 90; x += 12) for (z = -100; z <= 60; z += 12) L.box(null, x, -2.3 + rnd(x + z * 5) * .14, z, 12, 1, 12, rnd(x * 2 + z) > .5 ? '#2aa3e0' : '#33afe9');
      [[-17, -11, 1.5], [-12, -14, 1.9], [13, -13, 2], [18, -10, 1.4], [8, -16, 1.6], [-21, -5, 1.3], [21.5, -3, 1.5], [-5, -17, 1.7]].forEach(function (t) { tree(L, t[0], t[1], t[2], '#39a845', '#4fc25a'); });
      [[-38, -62, 13], [-52, -55, 8], [34, -70, 17], [52, -60, 10], [8, -84, 12]].forEach(function (m, k) { for (i = 0; i < 5; i++) L.box(null, m[0] + i * .5, -2 + m[2] * (i + .5) / 5, m[1], m[2] * 2 * (1 - i / 5.4), m[2] / 5, m[2] * 1.5 * (1 - i / 5.4), i > 3 ? '#ffffff' : i > 1 ? '#8fb3c9' : '#5fb061'); });
      [[-10.6, 4], [10.6, 4], [-10.6, 10], [10.6, 10]].forEach(function (p, k) { L.box(null, p[0], .4, p[1], 2, .8, 2, '#ffffff'); L.box(null, p[0], .9, p[1], 1.7, .3, 1.7, '#5c9e46'); for (i = 0; i < 7; i++) L.box(null, p[0] - .6 + rnd(i + k) * 1.2, 1.25, p[1] - .6 + rnd(i * 3 + k) * 1.2, .28, .4, .28, S.coral[(i + k) % 5]); });
    } else if (id === 'neon') {
      for (x = -14; x <= 14; x++) for (z = -7; z <= 10; z++) { r = rnd(x * 17 + z * 5); L.box(null, x * 1.6, -.3, z * 1.6, 1.5, .6, 1.5, r > .6 ? '#15113a' : '#1a1547'); if (r > .965) L.box(null, x * 1.6, .01, z * 1.6, 1.1, .04, 1.1, r > .98 ? '#ff3ddb' : '#19f0ff', .5); }
      for (i = -14; i <= 14; i += 4) { L.box(null, i * 1.6 + .8, -.01, 2, .05, .06, 29, '#5b3dff', .75); } for (i = -6; i <= 10; i += 4) L.box(null, 0, -.01, i * 1.6 + .8, 46, .06, .05, '#5b3dff', .75);
      for (i = 0; i < 46; i++) { x = -62 + i * 2.8; h = 7 + rnd(i * 3.1) * 22 * (.45 + Math.abs(x) / 70); z = -38 - rnd(i * 7.7) * 22; L.box(null, x, h / 2 - 2, z, 2.6 + rnd(i) * 2.6, h, 3, i % 3 ? '#140f38' : '#1b1250'); for (var k = 0; k < 7; k++) if (rnd(i * 9 + k) > .4) L.box(null, x - .9 + rnd(i + k * 5) * 1.8, 1 + k * h / 8, z + 1.55, .5, .5, .05, rnd(i * 4 + k) > .5 ? '#ffcf5c' : '#19f0ff', .9); }
      [[-10.5, -3], [10.5, -3], [-12, 4], [12, 4], [-13, 10], [13, 10]].forEach(function (p, k) { L.box(null, p[0], 3, p[1], .8, 6, .8, '#1d1850'); L.box(null, p[0], 6.2, p[1], 1.1, .5, 1.1, '#2c2570'); for (i = 0; i < 4; i++) L.box(null, p[0], 1 + i * 1.5, p[1], .9, .14, .9, k % 2 ? '#ff3ddb' : '#19f0ff', 1); });
    } else {
      for (i = -13; i <= 13; i++) for (z = -2; z <= 2; z++) { r = rnd(i * 3 + z * 13); L.box(null, i * 2.6, -.4, z * 13 + (i & 1 ? 5 : 0), 2.54, .8, 12.9, r > .66 ? '#e2b07a' : r > .33 ? '#dba76f' : '#e8ba88'); }
      for (x = -8; x <= 8; x++) for (z = -2; z <= 5; z++) if (Math.hypot(x / 8.6, (z - 1.5) / 4.6) < 1) L.box(null, x * 1.6, .06, z * 1.6 + 1, 1.6, .16, 1.6, (x + z) & 1 ? '#fff1e2' : '#ffd9d2');
      [[-14, -6, 4.2, '#ff9aa8', .3], [-14.4, -6.2, 3.2, '#93ddc0', -.2, 4.2], [-17.4, -2.5, 3.4, '#ffe08a', .5], [14.5, -7, 4.4, '#a9c8ff', -.35], [18.4, -3, 3.3, '#ffc48a', .2], [14.2, -7, 3, '#c5a8f2', .1, 4.4]].forEach(function (b) { var y = (b[5] || 0) + b[2] / 2; L.box(null, b[0], y, b[1], b[2], b[2], b[2], b[3], 0, b[4]); L.box(G(null, b[0], y, b[1], b[4]), 0, 0, b[2] / 2, b[2] * .72, b[2] * .72, .1, '#fffaf0'); L.box(G(null, b[0], y, b[1], b[4]), 0, 0, b[2] / 2 + .05, b[2] * .34, b[2] * .34, .1, b[3]); });
      [['#ff7f87', -11.6, 7, .5], ['#6fb7f2', 11.8, 6.6, -.6], ['#ffd25e', 12.8, 9.2, -.4]].forEach(function (c) { var g = G(null, c[1], .5, c[2], c[3]); L.box(g, 0, 0, 0, 5, .78, .78, c[0]); L.box(g, 0, 0, 0, 3, .84, .84, '#fffaf0'); L.box(g, 2.75, 0, 0, .6, .5, .5, c[0]); L.box(g, 3.15, 0, 0, .4, .25, .25, c[0]); });
      L.box(null, 0, 12, -26, 90, 30, 1, '#f3c3a2'); for (i = -5; i <= 5; i++) L.box(null, i * 8, 12, -25.4, 3.2, 30, .2, '#f8d0b3'); L.box(null, 0, -.2, -25, 90, 2.4, .8, '#fff6ea');
      [[-12, 15], [12.5, 16]].forEach(function (w) { L.box(null, w[0], w[1], -25.2, 9, 9, .4, '#ffffff'); L.box(null, w[0], w[1], -25, 8, 8, .4, '#9ed8f5', .35); L.box(null, w[0], w[1], -24.8, .4, 8, .3, '#ffffff'); L.box(null, w[0], w[1], -24.8, 8, .4, .3, '#ffffff'); });
    }
    E.touch();
  }

  /* ---------- tokoh ---------- */
  function human(L, P, o, p) {
    L.box(P, 0, .7, 0, .78, .2, .42, o.pants); [-1, 1].forEach(function (s) { var g = G(P, s * .21, .72, 0, 0, (p.walk || 0) * s); L.box(g, 0, -.34, 0, .34, .68, .36, o.pants); L.box(g, 0, -.63, .05, .37, .2, .48, o.shoe || '#2b2f3a'); });
    L.box(P, 0, 1.16, 0, .84, .78, .46, o.shirt); L.box(P, 0, 1.2, .235, .84, .16, .02, o.trim || '#ffffff');
    [-1, 1].forEach(function (s) { var a = s < 0 ? p.l || 0 : p.r || 0, g = G(P, s * .57, 1.46, 0, 0, -a, s * (p.o || .06)); L.box(g, 0, -.2, 0, .28, .42, .32, o.shirt); L.box(g, 0, -.52, 0, .25, .3, .28, o.skin); });
    var h = G(P, 0, 1.58, 0, p.hy || 0, p.hx || 0); L.box(h, 0, .34, 0, .66, .64, .62, o.skin);
    [-1, 1].forEach(function (s) { L.box(h, s * .15, .36, .315, .12, .17, .02, '#20222c'); L.box(h, s * .13, .4, .325, .04, .05, .02, '#ffffff', .5); L.box(h, s * .23, .22, .313, .1, .05, .02, '#ff9d9d'); });
    L.box(h, 0, .17, .315, .2, p.joy ? .1 : .04, .02, p.joy ? '#7a1f2b' : '#5b2b2b');
    L.box(h, 0, .7, -.02, .72, .16, .7, o.hair); L.box(h, 0, .42, -.3, .72, .5, .14, o.hair); L.box(h, 0, .63, .3, .7, .12, .1, o.hair); [-1, 1].forEach(function (s) { L.box(h, s * .33, .5, -.06, .08, .34, .52, o.hair); });
    if (o.long) { L.box(h, 0, .02, -.36, .5, .7, .16, o.hair); [-1, 1].forEach(function (s) { L.box(h, s * .4, .1, -.1, .16, .6, .2, o.hair); }); }
    if (o.cap) { L.box(h, 0, .78, 0, .74, .2, .72, o.cap); L.box(h, 0, .7, .46, .6, .06, .34, o.cap); L.box(h, 0, .8, .37, .2, .14, .02, '#ffffff'); }
    if (o.pack) { L.box(P, 0, 1.18, -.36, .56, .6, .28, o.pack); L.box(P, 0, 1.08, -.52, .4, .26, .08, '#ffffff'); }
  }
  var SK = ['#f3c79b', '#d9a066', '#a86b3c', '#8d5524', '#f6d7b8'], HR = ['#2b1d14', '#5b3a29', '#101828', '#b45309', '#7f1d1d'], SH = ['#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#0ea5e9', '#84cc16'];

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

  /* ---------- karang ---------- */
  var CORAL = []; (function () { for (var i = 0; i < 15; i++) { var x = -6.3 + i * .9 + rnd(i) * .5, z = -2 + rnd(i * 3) * 3.4; if (Math.abs(x) < 1.3 && z > 0) z = -1.6; CORAL.push({ x: x, z: z, k: i % 4, c: i * 2 + (i >> 2), s: .75 + rnd(i * 5) * .6, d: rnd(i * 8) }); } })();
  function coral(L, o, S, t, g) {
    if (g <= 0) return; var P = G(null, o.x, 1.3, o.z, o.d * 6, 0, 0, o.s * g), c = S.coral[o.c % 5], c2 = S.coral[(o.c + 2) % 5], e = S.glow * .8, i, j;
    if (o.k === 0) { L.box(P, 0, .35, 0, .22, .8, .22, c, e); for (i = 0; i < 5; i++) { j = G(P, 0, .3 + i * .16, 0, i * 1.3, 0, .75); L.box(j, 0, .36, 0, .15, .6, .15, c, e); L.box(j, 0, .7, 0, .2, .16, .2, c2, e * 1.3); } }
    else if (o.k === 1) { for (i = 0; i < 6; i++) { var h = .5 + rnd(i + o.c) * 1.1; L.box(P, Math.cos(i * 1.05) * .32, h / 2, Math.sin(i * 1.05) * .32, .27, h, .27, c, e * .6); L.box(P, Math.cos(i * 1.05) * .32, h + .03, Math.sin(i * 1.05) * .32, .3, .09, .3, c2, e * 1.6); } }
    else if (o.k === 2) { for (j = 0; j < 4; j++) { var q = G(P, (j - 1.5) * .26, 0, rnd(j) * .4, 0); for (i = 0; i < 7; i++) { q = G(q, 0, i ? .3 : .1, 0, 0, 0, Math.sin(t * 1.3 + i * .5 + o.d * 9 + j) * .12); L.box(q, 0, .14, 0, .2 - i * .015, .31, .08, i % 2 ? S.weed : '#3fbf62', S.glow * .35); } } }
    else { L.box(P, 0, .25, 0, 1, .55, .8, S.rock); L.box(P, .3, .6, .1, .55, .4, .5, S.rock); for (i = 0; i < 5; i++) { L.box(P, -.35 + i * .17, .62 + (i % 2) * .22, -.1 + rnd(i) * .3, .2, .2, .2, c, e * 1.2); } }
  }

  /* ---------- satu bingkai ---------- */
  var FONT = { A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'], Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'], U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'], R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'], I: ['1', '1', '1', '1', '1', '1', '1'], M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'] };
  var HIT = { base: .95, post: [1.35, 1.55, 1.75, 1.95], pane: [2.6, 3.1, 3.6, 4.3], lamp: [2.7, 3.15, 3.6, 4.05], sign: function (i) { return 2.9 + i * .17; } }, N = 14;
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

  function frame(E, s) {
    var L = E.dy, Q = E.gs, S = STYLE[s.style], T = s.T, t = s.t, i, j, k, y, TX = E.TX, TZ = E.TZ; L.n = 0; Q.n = 0;
    // hiasan yang bergerak
    if (s.style === 'blok') for (i = 0; i < 7; i++) { var cx = ((i * 23 + t * .7) % 130) - 65, cy = 19 + rnd(i) * 12, cz = -48 - rnd(i * 2) * 22; L.box(null, cx, cy, cz, 11, 2, 5, '#ffffff', .25); L.box(null, cx + 1, cy + 1.6, cz, 6, 2, 4, '#ffffff', .25); }
    if (s.style === 'neon') for (i = 0; i < 6; i++) { var jx = -19 + i * 7.6, jy = 12.5 + Math.sin(t * .6 + i * 2) * 1.3, jp = G(null, jx, jy, -13 - i % 2 * 4, t * .2, 0, 0, 1.1 + Math.sin(t * 1.8 + i) * .06), jc = S.coral[i % 5]; L.box(jp, 0, 0, 0, 2, .9, 2, jc, .75); L.box(jp, 0, .6, 0, 1.3, .5, 1.3, jc, 1); for (j = 0; j < 6; j++) for (k = 0; k < 4; k++) L.box(jp, Math.cos(j) * .7 + Math.sin(t * 2 + k + j) * .12 * k, -.8 - k * .6, Math.sin(j) * .7, .13, .5, .13, jc, .5); }
    if (s.style === 'toy') for (i = 0; i < 5; i++) { var kx = -16 + i * 8, ky = 13.2 + Math.sin(t * .8 + i) * .25; L.box(null, kx, ky + 7, -12, .05, 13, .05, '#d9b99a'); L.box(null, kx, ky, -12, 3.4, 1, .8, i % 2 ? '#ffffff' : '#ffeef0'); L.box(null, kx + .3, ky + .7, -12, 1.9, .9, .8, '#ffffff'); }

    // 1. alas, tiang, kaca
    if (T[1] > .1) {
      y = 16 * (1 - fall(HIT.base, .6, T[1])); L.box(null, 0, y + .36, 0, 16.4, .72, 7.4, S.base2); L.box(null, 0, y + .86, 0, 15.4, .28, 6.5, S.base); L.box(null, 0, y + .5, 3.72, 16, .16, .06, S.trim, S.glow);
      HIT.post.forEach(function (h, n) { var q = fall(h, .5, T[1]); if (T[1] > h - .5) { var yy = 14 * (1 - q), x = n % 2 ? TX : -TX, z = n < 2 ? -TZ : TZ; L.box(null, x, yy + 4.3, z, .34, 6.6, .34, S.frame); L.box(null, x, yy + 7.7, z, .5, .24, .5, S.trim, S.glow); } });
      HIT.pane.forEach(function (h, n) {
        if (T[1] < h - .75) return; var q = 1 - fall(h, .75, T[1]), P = [[0, 4.3, -TZ], [-TX, 4.3, 0], [TX, 4.3, 0], [0, 4.3, TZ]][n], far = [[0, 5, -26], [-26, 6, 6], [26, 6, 6], [0, 4, 24]][n], g = G(null, P[0] + far[0] * q, P[1] + far[1] * q, P[2] + far[2] * q, q * 2.4 * (n % 2 ? 1 : -1), q * 1.6, 0), side = n === 1 || n === 2;
        if (n === 0) L.box(g, 0, 0, -.06, 14, 6.6, .1, S.back, S.glow * .05); else Q.box(g, 0, 0, 0, side ? .1 : 14, 6.6, side ? 5.4 : .1, S.glass);
      });
      k = ez(4.2, 4.5, T[1]); if (k > 0) { y = 7.72; L.box(null, 0, y, TZ, 14 * k, .2, .26, S.frame); L.box(null, 0, y, -TZ, 14 * k, .2, .26, S.frame); L.box(null, -TX, y, 0, .26, .2, 5.4 * k, S.frame); L.box(null, TX, y, 0, .26, .2, 5.4 * k, S.frame); }
      k = ez(4.5, 5.6, T[1]); if (k > 0) { for (i = 0; i < 14; i++) L.box(null, -6.45 + i * .992, 1 + .17 * k, 0, 1, (.22 + rnd(i) * .2) * k, 5.3, i % 2 ? S.sand : S.sand); L.box(null, -4.4, 1 + .4 * k, -1.4, 2.2, .9 * k, 1.5, S.rock); L.box(null, 4.7, 1 + .5 * k, -1.3, 1.9, 1.2 * k, 1.5, S.rock); L.box(null, 5.4, 1 + .3 * k, -.2, 1, .7 * k, .9, S.rock); }
    }
    // 2. pipa air
    if (T[2] > 0 && T[2] < 8) { k = ez(0, .5, T[2]) * (1 - ez(6.9, 7.6, T[2])); if (k > 0) { y = 9.4 + (1 - k) * 8; L.box(null, -4.4, y, 0, 1, .8, 1, S.trim, S.glow); L.box(null, -4.4, y + .9, 0, .74, 1.4, .74, S.frame); L.box(null, -9, y + 1.5, 0, 9.8, .74, .74, S.frame); if (T[2] > .75 && T[2] < 6.7) { var top = y - .4, bot = Math.max(s.lv - .1, 1.2), f = cl((T[2] - .75) / .35); bot = top - (top - bot) * f; for (i = 0; i < 9; i++) { var w = .62 + Math.sin(t * 17 + i * 2) * .07, hh = (top - bot) / 9; L.box(null, -4.4 + Math.sin(t * 13 + i) * .04, top - hh * (i + .5), 0, w, hh * 1.02, w, i + (t * 14 | 0) & 1 ? '#9be7ff' : '#6fd6ff', .22); } } } }
    // 3. lampu dan karang
    if (T[3] > .3) { k = ez(.3, 1.1, T[3]); y = 8.2 + (1 - k) * 7; L.box(null, 0, y + .36, 0, 13.4, .2, .3, S.frame); for (i = 0; i < 4; i++) { var lx = -5.1 + i * 3.4, on = T[3] > HIT.lamp[i] ? 1 : 0; L.box(null, lx, y + .05, 0, 1.5, .42, 1.2, S.frame); L.box(null, lx, y - .2, 0, 1.25, .1, .95, on ? '#fff6d6' : '#59606e', on * 1.6); } for (i = 0; i < CORAL.length; i++) coral(L, CORAL[i], S, t, pop(4.3 + i * .09, 1.1, T[3])); }
    else if (T[1] > 900) { /* karang baru tumbuh bersama lampu */ }
    // peti harta
    k = pop(5.2, 1, T[3]); if (k > 0) { var cg = G(null, 1.9, 1.3, -.2, -.35, 0, 0, k * .95), op = Math.max(0, Math.sin(t * .8)) * .7; L.box(cg, 0, .28, 0, 1.2, .56, .8, S.wood); [-.45, .45].forEach(function (x) { L.box(cg, x, .28, 0, .12, .6, .84, '#ffcf4a', S.glow * .4); }); L.box(cg, 0, .54, 0, 1, .1, .6, '#ffd95a', .5 + S.glow); L.box(G(cg, 0, .58, -.4, 0, -op), 0, .14, .4, 1.22, .26, .82, S.wood); }
    // 4. ikan
    if (T[4] > 0) { for (i = 0; i < N; i++) { var a = fishAt(i, T[4], t, s.lv); if (!a) continue; var ry = Math.atan2(-a.dz, a.dx), rz = Math.atan2(a.dy, Math.hypot(a.dx, a.dz) + .25) * (a.air ? 1 : .5), big = [.95, 1.1, .8, .9, 1][i % 5]; fish(L, G(null, a.x, a.y, a.z, ry, 0, rz, big), S.fish[i % 5], t + i, [0, 1, 1, 0, 2][i % 5], S.glow); } k = ez(5, 7, T[4]); if (k > 0) { var ta = t * .2, tp = [Math.sin(ta) * 5, 5.6 + Math.sin(t * .5) * .3, -1 + Math.cos(ta) * .7]; turtle(L, G(null, tp[0], tp[1], tp[2], Math.atan2(Math.sin(ta) * .7, Math.cos(ta) * 5), 0, 0, k), t, S.glow); } }
    // 5. hiu paus
    if (T[5] > 1) { var wq = whaleAt(T[5], s.tw); whale(L, G(null, wq.x, wq.y, wq.z, wq.ry, 0, Math.sin(t * .5) * .06, 1.02 * ez(1, 2, T[5])), t, T[5] < 4.2 ? ez(2.7, 4.1, T[5]) * .5 * (.6 + .4 * Math.sin(T[5] * 11)) : 1 + Math.sin(t * 3) * .25, T[5] < 4.2); }
    // 6. papan nama, pita, pengunjung
    if (T[6] > .4) {
      k = ez(.4, 1.3, T[6]); y = 12 * (1 - k); [-1, 1].forEach(function (d) { L.box(null, d * 7.5, 5.8 + y, -3.3, .5, 11.6, .5, S.frame); }); L.box(null, 0, 10.75 + y, -3.35, 15.4, 2.7, .3, S.board); L.box(null, 0, 12.18 + y, -3.3, 15.8, .2, .5, S.trim, S.glow); L.box(null, 0, 9.32 + y, -3.3, 15.8, .2, .5, S.trim, S.glow);
      var u = .268, X = -43 * u / 2; 'AQUARIUM'.split('').forEach(function (c, n) { var R = FONT[c], wd = R[0].length, h = HIT.sign(n), q = fall(h, .45, T[6]); if (T[6] > h - .45) { var bx = X + wd * u / 2, g = G(null, bx, 10.75 + 9 * (1 - q), -3.05 + 7 * (1 - q), 0, 0, (1 - q) * 2), fl = T[6] > 900 || T[6] > h + .4 ? 1 : 1.8; for (j = 0; j < 7; j++) for (var x = 0; x < wd; x++) if (R[j][x] === '1') L.box(g, (x - wd / 2 + .5) * u, (3 - j) * u, 0, u, u, .3, S.sign, S.signE * fl + Math.max(0, Math.sin(t * 2.4 - (bx + x * u) * .5) - .7) * .9); } X += (wd + 1) * u; });
      if (T[6] < 4) { var sn = cl((T[6] - 1.7) / .9); [-1, 1].forEach(function (d) { var g = G(null, d * 7.4, 2.3, 4.6, d * sn * 1.3, 0, d * sn * .5); if (sn < 1) L.box(g, -d * 3.7, -sn * 1.2, 0, 7.4, .34, .08, '#ff3b5c', .15); L.box(null, d * 7.4, 1.3, 4.6, .28, 2.6, .28, S.frame); L.box(null, d * 7.4, 2.7, 4.6, .42, .3, .42, '#ffd34d', .3); }); if (sn <= 0) { L.box(null, -.35, 2.3, 4.7, .6, .55, .14, '#ff3b5c', .15, 0, 0, .4); L.box(null, .35, 2.3, 4.7, .6, .55, .14, '#ff3b5c', .15, 0, 0, -.4); L.box(null, 0, 2.3, 4.74, .24, .24, .2, '#ffd34d', .3); } }
      for (i = 0; i < 16; i++) { var arr = 2.4 + (i % 8) * .14, w2 = ez(arr, arr + 1.6, T[6]), row = i >> 3, vx = -8.4 + (i % 8) * 2.4 + row * 1.1, vz = 8.4 + row * 2.1 + rnd(i) * .5 + (1 - w2) * 14; if (w2 <= 0) continue; var mv = w2 < 1, jmp = mv ? 0 : Math.abs(Math.sin(t * (4.6 + rnd(i) * 1.6) + i)) * .55 * (T[6] < 900 ? 1 : .22), arm = mv ? 0 : 2.6 + Math.sin(t * 9 + i) * .35; human(L, G(null, vx, jmp + .14, vz, PI + (rnd(i * 7) - .5) * .4, 0, 0, .82 + rnd(i * 2) * .25), { skin: SK[i % 5], shirt: SH[i % 7], pants: ['#1f2a44', '#4b3621', '#0f766e'][i % 3], hair: HR[(i * 3) % 5], long: i % 2, cap: i % 5 === 0 ? SH[(i + 3) % 7] : null }, { walk: mv ? Math.sin(t * 11 + i) * .6 : 0, l: T[6] < 900 || i % 3 ? arm : .2, r: arm, o: mv ? .06 : .3, joy: 1 }); }
    }
    // pahlawan: pembangun
    var H = s.hero, hp = { l: Math.sin(t * 1.8) * .08, r: -Math.sin(t * 1.8) * .08, hx: 0, joy: 1 }; if (H.act === 'lift') { hp.r = 2.8; hp.l = .2; } else if (H.act === 'cheer') { hp.l = hp.r = 2.7 + Math.sin(t * 12) * .3; hp.o = .35; } else if (H.act === 'look') { hp.hx = -.35; hp.r = 2.3; } else if (H.act === 'point') hp.r = 1.7;
    human(L, G(null, H.x, .14 + (H.act === 'cheer' ? Math.abs(Math.sin(t * 6)) * .5 : 0), H.z, H.ry, 0, 0, 1.05), { skin: '#f3c79b', shirt: s.style === 'neon' ? '#7c3aed' : '#0ea5e9', trim: '#ffd34d', pants: '#1e3a8a', hair: '#3b2417', cap: '#ff7a1a', pack: '#ef4444' }, hp);
    for (i = 0; i < s.conf.length; i++) { k = s.conf[i]; L.box(null, k.x, k.y, k.z, .17, .03, .24, k.c, .12 + S.glow * .5, k.r, k.r * 1.3, k.r * .7); }
  }
  window.DBDunia = { STYLE: STYLE, build: build, frame: frame, HIT: HIT, launch: launch, entry: entry, fishAt: fishAt, whaleAt: whaleAt, N: N, ez: ez, cl: cl, rnd: rnd };
})();
