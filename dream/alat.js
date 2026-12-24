/*
 * DREAM BUILDERS · ALAT BERSAMA
 * Gaya dunia, lingkungan, tokoh (memakai skin dari Penjaga Angka), hewan, huruf balok, dan acara pembukaan.
 * Semua bentuk disusun dari balok: L.box(induk, x, y, z, lebar, tinggi, tebal, warna, nyala, putarY, putarX, putarZ).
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
      name: 'Block Island', sun: [.55, .85, .62], sunC: [1.5, 1.3, 1], skyA: [.36, .5, .74], gndA: [.3, .27, .2], top: col('#1f7fe0'), hor: col('#b8e4ff'), low: col('#5bb7e8'), wat: col('#22b4ee'), fogD: .0085, edge: .3, bloom: .2, star: 0, tilt: 0, sat: 1.12, soft: 1.1, glow: 0,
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
      for (x = -13; x <= 13; x++) for (z = -5; z <= 9; z++) { r = rnd(x * 31 + z * 7); L.box(null, x * 1.5, -.3, z * 1.5, 1.46, .6, 1.46, (x + z) & 1 ? '#d3c2a0' : r > .5 ? '#e0d1b1' : '#dac9a6'); }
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
  function sky(L, id, t) {   // hiasan langit yang bergerak
    var i, j, k, S = STYLE[id];
    if (id === 'blok') for (i = 0; i < 7; i++) { var cx = ((i * 23 + t * .7) % 130) - 65, cy = 19 + rnd(i) * 12, cz = -48 - rnd(i * 2) * 22; L.box(null, cx, cy, cz, 11, 2, 5, '#ffffff', .25); L.box(null, cx + 1, cy + 1.6, cz, 6, 2, 4, '#ffffff', .25); }
    if (id === 'neon') for (i = 0; i < 6; i++) { var jx = -19 + i * 7.6, jy = 14.5 + Math.sin(t * .6 + i * 2) * 1.3, jp = G(null, jx, jy, -14 - i % 2 * 4, t * .2, 0, 0, 1.1 + Math.sin(t * 1.8 + i) * .06), jc = S.coral[i % 5]; L.box(jp, 0, 0, 0, 2, .9, 2, jc, .75); L.box(jp, 0, .6, 0, 1.3, .5, 1.3, jc, 1); for (j = 0; j < 6; j++) for (k = 0; k < 4; k++) L.box(jp, Math.cos(j) * .7 + Math.sin(t * 2 + k + j) * .12 * k, -.8 - k * .6, Math.sin(j) * .7, .13, .5, .13, jc, .5); }
    if (id === 'toy') for (i = 0; i < 5; i++) { var kx = -16 + i * 8, ky = 14.2 + Math.sin(t * .8 + i) * .25; L.box(null, kx, ky + 7, -13, .05, 13, .05, '#d9b99a'); L.box(null, kx, ky, -13, 3.4, 1, .8, i % 2 ? '#ffffff' : '#ffeef0'); L.box(null, kx + .3, ky + .7, -13, 1.9, .9, .8, '#ffffff'); }
  }

  /* ---------- tokoh. o.suit/o.hat/o.back mengikuti barang yang dibeli di Penjaga Angka ---------- */
  var SUIT = { ninja: ['#1e293b', '#dc2626', '#0f172a'], samurai: ['#991b1b', '#f59e0b', '#450a0a'], knight: ['#2563eb', '#fbbf24', '#64748b'], mecha: ['#334155', '#22d3ee', '#1e293b'], inferno: ['#7f1d1d', '#fde047', '#1c1917'], galaksi: ['#4c1d95', '#f0abfc', '#1e1b4b'] };
  function human(L, P, o, p) {
    p = p || {}; var su = SUIT[o.suit], shirt = su ? su[0] : o.shirt, trim = su ? su[1] : o.trim || '#ffffff', pants = su ? su[2] : o.pants, i;
    L.box(P, 0, .7, 0, .78, .2, .42, pants);
    [-1, 1].forEach(function (s) { var g = G(P, s * .21, .72, 0, 0, (p.walk || 0) * s); L.box(g, 0, -.34, 0, .34, .68, .36, pants); L.box(g, 0, -.63, .05, .37, .2, .48, o.shoe || '#2b2f3a'); });
    L.box(P, 0, 1.16, 0, .84, .78, .46, shirt); L.box(P, 0, 1.2, .235, .84, .16, .02, trim);
    if (o.coat) { L.box(P, 0, 1.02, 0, .9, 1.02, .5, '#ffffff'); L.box(P, 0, 1.12, .256, .16, .7, .02, shirt); L.box(P, .24, 1.22, .262, .2, .07, .02, '#ef4444'); L.box(P, .24, 1.22, .262, .07, .2, .02, '#ef4444'); }
    if (su) { L.box(P, 0, .84, 0, .9, .12, .52, trim); L.box(P, 0, 1.28, .25, .26, .26, .05, trim, o.suit === 'mecha' || o.suit === 'galaksi' || o.suit === 'inferno' ? .7 : .1, 0, 0, .785); [-1, 1].forEach(function (s) { L.box(P, s * .58, 1.55, 0, .4, .18, .46, trim); }); }
    [-1, 1].forEach(function (s) { var a = s < 0 ? p.l || 0 : p.r || 0, g = G(P, s * .57, 1.46, 0, 0, -a, s * (p.o || .06)); L.box(g, 0, -.2, 0, .28, .42, .32, o.coat ? '#ffffff' : shirt); L.box(g, 0, -.52, 0, .25, .3, .28, o.skin); if (s > 0 && p.tool) { L.box(g, 0, -.62, .3, .09, .09, .8, '#8a5a34'); L.box(g, 0, -.62, .68, .16, .36, .2, '#94a3b8'); } });
    var h = G(P, 0, 1.58, 0, p.hy || 0, p.hx || 0), hr = o.hair, st = o.style || (o.long ? 'panjang' : 'pendek'); L.box(h, 0, .34, 0, .66, .64, .62, o.skin);
    [-1, 1].forEach(function (s) { L.box(h, s * .15, .36, .315, .12, .17, .02, '#20222c'); L.box(h, s * .13, .4, .325, .04, .05, .02, '#ffffff', .5); L.box(h, s * .23, .22, .313, .1, .05, .02, '#ff9d9d'); });
    L.box(h, 0, .17, .315, .2, p.joy ? .1 : .04, .02, p.joy ? '#7a1f2b' : '#5b2b2b');
    L.box(h, 0, .7, -.02, .72, .16, .7, hr); L.box(h, 0, .42, -.3, .72, .5, .14, hr); L.box(h, 0, .63, .3, .7, .12, .1, hr); [-1, 1].forEach(function (s) { L.box(h, s * .33, .5, -.06, .08, .34, .52, hr); });
    if (st === 'jabrik' && !o.cap && !o.hat) for (i = 0; i < 4; i++) L.box(h, -.24 + i * .16, .84, i % 2 ? -.12 : .12, .16, .26, .3, hr, 0, 0, 0, (i - 1.5) * -.25);
    if (st === 'panjang' || st === 'kuncir') { L.box(h, 0, .02, -.36, st === 'kuncir' ? .2 : .5, .7, .16, hr); if (st === 'panjang') [-1, 1].forEach(function (s) { L.box(h, s * .4, .1, -.1, .16, .6, .2, hr); }); else L.box(h, 0, .42, -.42, .24, .12, .12, '#ef4444'); }
    if (st === 'dua' || st === 'kepang') [-1, 1].forEach(function (s) { L.box(h, s * .42, st === 'dua' ? .44 : .3, -.14, .2, .22, .22, '#ef4444'); for (i = 0; i < 3; i++) L.box(h, s * (st === 'dua' ? .5 + i * .03 : .42), (st === 'dua' ? .28 : .12) - i * .22, -.14, st === 'dua' ? .24 - i * .03 : .18, .22, .22 - i * .02, hr); });
    if (st === 'bob') [-1, 1].forEach(function (s) { L.box(h, s * .37, .24, -.04, .12, .5, .56, hr); });
    if (o.cap) { L.box(h, 0, .78, 0, .74, .2, .72, o.cap); L.box(h, 0, .7, .46, .6, .06, .34, o.cap); L.box(h, 0, .8, .37, .2, .14, .02, '#ffffff'); }
    if (o.hat) hat(L, h, o.hat); if (o.back) back(L, P, o.back, p.t || 0);
    if (o.pack && !o.back) { L.box(P, 0, 1.18, -.36, .56, .6, .28, o.pack); L.box(P, 0, 1.08, -.52, .4, .26, .08, '#ffffff'); }
  }
  function hat(L, h, id) {
    var B = function (x, y, z, w, hh, d, c, e, rz) { L.box(h, x, y, z, w, hh, d, c, e || 0, 0, 0, rz || 0); }, s, i;
    if (id === 'ikat') { B(0, .58, 0, .76, .12, .74, '#ef4444'); B(.3, .5, -.44, .1, .34, .06, '#ef4444', 0, .3); }
    else if (id === 'chef') { B(0, .78, 0, .74, .26, .72, '#ffffff'); B(0, 1.06, 0, .9, .36, .86, '#ffffff'); B(.1, 1.28, .04, .6, .2, .6, '#f1f5f9'); }
    else if (id === 'kucing') { for (s = -1; s < 2; s += 2) { B(s * .22, .9, 0, .22, .26, .16, '#1f2937'); B(s * .22, .88, .09, .1, .14, .02, '#f9a8d4'); } }
    else if (id === 'sihir') { B(0, .8, 0, 1.1, .08, 1.1, '#4338ca'); B(0, 1, 0, .66, .34, .66, '#4f46e5'); B(0, 1.3, -.04, .42, .34, .42, '#4f46e5'); B(.06, 1.58, -.1, .2, .28, .2, '#6366f1'); B(0, 1.02, .35, .2, .2, .04, '#fde047', .8, .785); }
    else if (id === 'robot') { B(0, .5, 0, .8, .72, .76, '#64748b'); B(0, .42, .39, .6, .2, .04, '#22d3ee', 1); B(0, 1, 0, .08, .3, .08, '#94a3b8'); B(0, 1.16, 0, .16, .16, .16, '#f43f5e', 1); }
    else if (id === 'ninja') { B(0, .6, 0, .78, .4, .74, '#111827'); B(0, .14, .06, .76, .26, .64, '#111827'); B(0, .6, .38, .8, .1, .04, '#dc2626'); }
    else if (id === 'viking') { B(0, .78, 0, .78, .34, .76, '#94a3b8'); B(0, .64, 0, .82, .1, .8, '#b45309'); for (s = -1; s < 2; s += 2) { B(s * .52, .8, 0, .3, .16, .16, '#fef3c7'); B(s * .66, 1, 0, .14, .34, .14, '#fef3c7'); } }
    else if (id === 'mahkota' || id === 'galaksi') { var c = id === 'galaksi' ? '#a855f7' : '#fbbf24', e = id === 'galaksi' ? .7 : .25; B(0, .86, 0, .76, .18, .74, c, e); for (i = 0; i < 4; i++) B(i % 2 ? .28 : -.28, 1.04, i > 1 ? .28 : -.28, .14, .24, .14, c, e); B(0, 1.06, .34, .18, .3, .08, '#67e8f9', .9); }
    else if (id === 'oni') for (s = -1; s < 2; s += 2) { B(s * .24, .92, .1, .18, .3, .18, '#ef4444', .3); B(s * .28, 1.14, .1, .12, .26, .12, '#fb923c', 1); }
    else if (id === 'halo') for (i = 0; i < 12; i++) B(Math.cos(i * .524) * .42, 1.14, Math.sin(i * .524) * .42, .2, .07, .2, '#fde68a', 1.1);
    else if (id === 'naga') { B(0, .76, .02, .8, .34, .84, '#16a34a'); B(0, .7, .5, .6, .18, .24, '#22c55e'); for (s = -1; s < 2; s += 2) { B(s * .22, .92, .36, .14, .14, .06, '#fde047', .8); B(s * .26, 1.1, -.16, .12, .36, .12, '#fef3c7'); } for (i = 0; i < 3; i++) B(0, 1, -.1 - i * .2, .1, .2, .14, '#f97316'); }
    else if (id === 'phoenix') for (i = -2; i < 3; i++) B(i * .14, 1 + .16 * (2 - Math.abs(i)), 0, .12, .5, .14, i % 2 ? '#fde047' : '#f97316', .9, -i * .2);
  }
  function back(L, P, id, t) {
    var f = Math.sin(t * 3) * .18, s, i, c = { sayap: ['#ffffff', '#e0f2fe', .15], kristal: ['#67e8f9', '#a5f3fc', .7], iblis: ['#581c87', '#7c3aed', .3], phoenix: ['#f97316', '#fde047', .9] }[id];
    if (c) { for (s = -1; s < 2; s += 2) for (i = 0; i < 4; i++) L.box(G(P, s * .2, 1.4, -.28, s * (.45 + f)), s * (.3 + i * .24), .22 - i * .16, 0, .26, .9 - i * .12, .08, c[i % 2], c[2]); }
    else if (id === 'balon') { L.box(P, .1, 2.3, -.5, .03, 1.7, .03, '#ffffff'); L.box(P, .1, 3.3 + f * .4, -.5, .6, .7, .6, '#ef4444'); }
    else if (id === 'roket') for (s = -1; s < 2; s += 2) { L.box(P, s * .2, 1.2, -.42, .3, .8, .3, '#e2e8f0'); L.box(P, s * .2, 1.66, -.42, .2, .16, .2, '#ef4444'); L.box(P, s * .2, .68, -.42, .18, .22 + Math.abs(f), .18, '#fb923c', 1.2); }
    else if (id === 'katana') for (s = -1; s < 2; s += 2) { L.box(P, 0, 1.2, -.32, .1, 1.5, .08, '#cbd5e1', .1, 0, 0, s * .7); L.box(P, s * -.56, 1.84, -.32, .12, .3, .12, '#dc2626', 0, 0, 0, s * .7); }
    else if (id === 'gir') { var g = G(P, 0, 1.2, -.36, 0, 0, t * .6); L.box(g, 0, 0, 0, .7, .7, .14, '#d97706'); for (i = 0; i < 8; i++) L.box(g, Math.cos(i * .785) * .5, Math.sin(i * .785) * .5, 0, .2, .2, .16, '#fbbf24', 0, 0, 0, i * .785); }
    else if (id === 'galaksi') for (i = 0; i < 5; i++) L.box(P, 0, 1.36 - i * .26, -.3 - i * .05 + f * .1 * i, .8 + i * .06, .28, .06, i % 2 ? '#7c3aed' : '#4c1d95', .45);
  }
  var SK = ['#f3c79b', '#d9a066', '#a86b3c', '#8d5524', '#f6d7b8'], HR = ['#2b1d14', '#5b3a29', '#101828', '#b45309', '#7f1d1d'], SH = ['#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#0ea5e9', '#84cc16'];
  function guest(L, P, i, pose) { human(L, P, { skin: SK[i % 5], shirt: SH[i % 7], pants: ['#1f2a44', '#4b3621', '#0f766e'][i % 3], hair: HR[(i * 3) % 5], style: ['pendek', 'panjang', 'bob', 'jabrik'][i % 4], cap: i % 5 === 0 ? SH[(i + 3) % 7] : null }, pose); }
  function cheer(L, x, z, i, t, live) { human(L, G(null, x, .14 + Math.abs(Math.sin(t * (4.6 + rnd(i) * 1.6) + i)) * .5 * (live ? 1 : .2), z, PI + (rnd(i * 7) - .5) * .4, 0, 0, .82 + rnd(i * 2) * .25), { skin: SK[i % 5], shirt: SH[i % 7], pants: ['#1f2a44', '#4b3621', '#0f766e'][i % 3], hair: HR[(i * 3) % 5], style: ['pendek', 'panjang', 'bob', 'jabrik'][i % 4], cap: i % 5 === 0 ? SH[(i + 3) % 7] : null }, { l: live || i % 3 ? 2.6 + Math.sin(t * 9 + i) * .35 : .2, r: 2.6 + Math.sin(t * 9 + i) * .35, o: .3, joy: 1 }); }

  /* ---------- kelinci percobaan sederhana: hewan empat kaki. o: warna, telinga, ekor ---------- */
  function pet(L, P, o, t, p) {
    p = p || {}; var w = p.walk ? Math.sin(t * 12) * .6 : 0, b = o.s || 1, c = o.c, c2 = o.c2 || '#ffffff'; P = G(P, 0, 0, 0, 0, 0, 0, b);
    [-1, 1].forEach(function (s) { [-1, 1].forEach(function (f) { var g = G(P, s * .2, .46, f * .36, 0, w * s * f); L.box(g, 0, -.22, 0, .2, .46, .2, c); L.box(g, 0, -.42, .03, .22, .1, .26, c2); }); });
    L.box(P, 0, .66, 0, .62, .52, 1.06, c); L.box(P, 0, .46, 0, .5, .16, .96, c2); if (o.spot) { L.box(P, .22, .8, -.2, .24, .3, .34, o.spot); L.box(P, -.2, .86, .2, .26, .14, .3, o.spot); }
    var h = G(P, 0, .98, .62, p.hy || 0, (p.hx || 0) + Math.sin(t * 2) * .05); L.box(h, 0, .08, 0, .6, .54, .5, c); L.box(h, 0, -.05, .32, .34, .24, .2, c2); L.box(h, 0, .03, .43, .14, .1, .04, '#20222c');
    [-1, 1].forEach(function (s) { L.box(h, s * .17, .16, .26, .1, .14, .02, '#20222c'); if (o.ear === 'up') L.box(h, s * .19, .44, -.04, .18, .26, .14, o.spot || c); else if (o.ear === 'long') { L.box(h, s * .15, .64, -.06, .16, .66, .12, c); L.box(h, s * .15, .62, .01, .08, .5, .02, '#f9a8d4'); } else L.box(h, s * .34, .1, -.02, .12, .4, .26, o.spot || c2); });
    L.box(G(P, 0, .84, -.52, Math.sin(t * 9) * .5, o.tail === 'short' ? 0 : -.6), 0, .02, -.16, .14, .14, o.tail === 'short' ? .14 : .44, o.spot || c);
    if (o.cone) for (var i = 0; i < 8; i++) L.box(h, Math.cos(i * .785) * .46, .06 + Math.sin(i * .785) * .46, .2, .36, .05, .42, '#e0f2fe', .1, 0, 0, i * .785 + PI / 2);
  }
  function bird(L, P, c, t, fly) { var f = fly ? Math.sin(t * 16) * .9 : .1; L.box(P, 0, .3, 0, .34, .42, .4, c[0]); L.box(P, 0, .62, .12, .32, .32, .32, c[1]); L.box(P, 0, .6, .34, .12, .12, .16, '#f59e0b'); [-1, 1].forEach(function (s) { L.box(P, s * .1, .68, .29, .06, .08, .02, '#20222c'); L.box(G(P, s * .18, .42, 0, 0, 0, s * f), s * .2, -.04, 0, .44, .08, .34, c[2]); }); L.box(P, 0, .2, -.34, .2, .1, .4, c[2]); }

  /* ---------- huruf balok untuk papan nama ---------- */
  var FONT = {}; ('1:00100 01100 00100 00100 00100 00100 01110|2:01110 10001 00001 00110 01000 10000 11111|3:01110 10001 00001 00110 00001 10001 01110|G:01111 10000 10000 10011 10001 10001 01111|Y:10001 10001 01010 00100 00100 00100 00100|V:10001 10001 10001 10001 10001 01010 00100|W:10001 10001 10001 10101 10101 11011 10001|A:01110 10001 10001 11111 10001 10001 10001|B:11110 10001 10001 11110 10001 10001 11110|C:01111 10000 10000 10000 10000 10000 01111|D:11110 10001 10001 10001 10001 10001 11110|E:11111 10000 10000 11110 10000 10000 11111|F:11111 10000 10000 11110 10000 10000 10000|H:10001 10001 10001 11111 10001 10001 10001|I:1 1 1 1 1 1 1|K:10001 10010 10100 11000 10100 10010 10001|L:10000 10000 10000 10000 10000 10000 11111|M:10001 11011 10101 10101 10001 10001 10001|N:10001 11001 10101 10011 10001 10001 10001|O:01110 10001 10001 10001 10001 10001 01110|P:11110 10001 10001 11110 10000 10000 10000|Q:01110 10001 10001 10001 10101 10010 01101|R:11110 10001 10001 11110 10100 10010 10001|S:01111 10000 10000 01110 00001 00001 11110|T:11111 00100 00100 00100 00100 00100 00100|U:10001 10001 10001 10001 10001 10001 01110|X:10001 10001 01010 00100 01010 10001 10001').split('|').forEach(function (r) { FONT[r[0]] = r.slice(2).split(' '); });
  ('J:00111 00010 00010 00010 00010 10010 01100|Z:11111 00001 00010 00100 01000 10000 11111|0:01110 10001 10011 10101 11001 10001 01110|4:00010 00110 01010 10010 11111 00010 00010|5:11111 10000 11110 00001 00001 10001 01110|6:00110 01000 10000 11110 10001 10001 01110|7:11111 00001 00010 00100 01000 01000 01000|8:01110 10001 10001 01110 10001 10001 01110|9:01110 10001 10001 01111 00001 00010 01100|Q:01110 10001 10001 10001 10101 10010 01101|X:10001 10001 01010 00100 01010 10001 10001|!:1 1 1 1 1 0 1').split('|').forEach(function (r) { r = [r[0], r.slice(2)]; if (!FONT[r[0]]) FONT[r[0]] = r[1].split(' '); });
  function textW(s) { return s.split('').reduce(function (n, c) { return n + (FONT[c] ? FONT[c][0].length + 1 : 3); }, -1); }
  // tulisan balok di x tengah; q(n) = kemajuan jatuh huruf ke-n (0..1)
  function text(L, P, str, x, y, z, u, c, e, q, glow) {
    var X = x - textW(str) * u / 2, n = 0; str.split('').forEach(function (ch) {
      var R = FONT[ch], k, w, g, i, j; if (!R) { X += 3 * u; return; } k = q ? q(n) : 1; n++; w = R[0].length;
      if (k > 0) { g = G(P, X + w * u / 2, y + 9 * (1 - k), z + 7 * (1 - k), 0, 0, (1 - k) * 2); for (j = 0; j < 7; j++) { i = 0; while (i < w) { if (R[j][i] !== '1') { i++; continue; } var b = i; while (i < w && R[j][i] === '1') i++; L.box(g, ((b + i) / 2 - w / 2) * u, (3 - j) * u, 0, (i - b) * u, u, u * 1.1, c, (e || 0) + (glow ? glow(X + b * u) : 0)); } } }
      X += (w + 1) * u;
    });
  }

  /* ---------- pembukaan: papan nama, pita, pengunjung (dipakai semua goal). o: {t tulisan, y, z, u, w, rz pita, rw lebar pita, vz baris pengunjung} ---------- */
  var HIT_SIGN = function (i) { return 2.9 + i * .17; };
  function opening(L, S, T, t, o) {
    if (T <= .4) return; var k = ez(.4, 1.3, T), y = 12 * (1 - k), nm = window.DBAlat.nama || o.t, u = Math.min(o.u || .268, ((o.w || 15) - .6) / textW(nm)), W = Math.max(o.w || 0, textW(nm) * u + 3), z = o.z, i;   // nama: pilihan anak di My Creation
    if (o.post !== false) [-1, 1].forEach(function (d) { L.box(null, d * (W / 2 - .2), (o.y + 1.2) / 2 + y, z, .5, o.y + 1.2, .5, S.frame); });
    L.box(null, 0, o.y + y, z, W, 10 * u, .3, S.board); L.box(null, 0, o.y + 5.3 * u + y, z + .05, W + .4, .2, .5, S.trim, S.glow); L.box(null, 0, o.y - 5.3 * u + y, z + .05, W + .4, .2, .5, S.trim, S.glow);
    var done = T > 900; text(L, null, nm, 0, o.y, z + .3, u, S.sign, S.signE, function (n) { return done ? 1 : T > HIT_SIGN(n) - .45 ? fall(HIT_SIGN(n), .45, T) : 0; }, function (x) { return Math.max(0, Math.sin(t * 2.4 - x * .5) - .7) * .9; });
    var rz = o.rz, rw = o.rw || 7.4; if (T < 4) { var sn = cl((T - 1.7) / .9); [-1, 1].forEach(function (d) { var g = G(null, d * rw, 2.3, rz, d * sn * 1.3, 0, d * sn * .5); if (sn < 1) L.box(g, -d * rw / 2, -sn * 1.2, 0, rw, .34, .08, '#ff3b5c', .15); L.box(null, d * rw, 1.3, rz, .28, 2.6, .28, S.frame); L.box(null, d * rw, 2.7, rz, .42, .3, .42, '#ffd34d', .3); }); if (sn <= 0) { [-1, 1].forEach(function (d) { L.box(null, d * .35, 2.3, rz + .1, .6, .55, .14, '#ff3b5c', .15, 0, 0, -d * .4); }); L.box(null, 0, 2.3, rz + .14, .24, .24, .2, '#ffd34d', .3); } }
    if (o.guests !== false) for (i = 0; i < 16; i++) {
      var ar = 2.4 + (i % 8) * .14, w2 = ez(ar, ar + 1.6, T), row = i >> 3, vx = -8.4 + (i % 8) * 2.4 + row * 1.1, vz = o.vz + row * 2.1 + rnd(i) * .5 + (1 - w2) * 14; if (w2 <= 0) continue;
      if (w2 < 1) guest(L, G(null, vx, .14, vz, PI, 0, 0, .82 + rnd(i * 2) * .25), i, { walk: Math.sin(t * 11 + i) * .6, joy: 1 }); else cheer(L, vx, vz, i, t, !done);
    }
  }
  // acara pembukaan yang sama untuk semua goal: kamera + kejadian
  function openFilm(o, fact) {
    var r = o.r || 1, y = o.y, z = o.z, rz = o.rz;
    return { n: 'Grand Opening', id: 'Pembukaan', fact: fact, d: 13.5, at: 4.95,
      cam: [[0, -3, 3, rz + 7.4, 0, 2.3, rz, 40], [1.75, 1.4, 2.6, rz + 3.8, 0, 2.3, rz, 38], [2.3, 3, 4, rz + 10.4, 0, 5, 0, 46], [2.7, -8, y - 2.7, z + 11.4, -2, y - .5, z, 50, 'cut'], [4.4, 5.6, y - 1.4, z + 12.6, 2, y - .7, z, 46], [4.6, 0, 3.4, 23 * r, 0, 6.4, 0, 46, 'cut'], [8.4, 7, 6, 23 * r, 0, 6.2, 0, 46], [13.5, 0, 8.6, 27 * r, 0, 5.6, 0, 44]],
      ev: function (C) {
        var n = (window.DBAlat.nama || o.t).replace(/ /g, '').length, S = C.S(), e = [[0, function () { C.hero(-.9, rz + 1.2, 2.7, 'point'); C.fx('riser', 0, 1.6); }], [1.7, function () { C.fx('snip'); C.burst(40, 0, 2.3, rz + .2, 5, '#ff3b5c', { g: 6, s: .26, l: 1 }); C.flash(.12); C.hero(0, rz + 2, 0, 'cheer'); }], [2.1, function () { C.fx('crowd', 0, 5); }], [4.75, function () { C.fx('fanfare'); C.flash(.25); C.hit(.7); C.confetti(230); C.hero(-3, rz + 2, 0, 'cheer'); }], [7.4, function () { C.fx('crowd', 0, 5); C.confetti(90); }]], i;
        for (i = 0; i < n; i++) (function (i) { e.push([HIT_SIGN(i), function () { C.fx('slam', 0, i); C.hit(.32); C.burst(16, (i - (n - 1) / 2) * 11 / n, y - .4, z + .6, 4, S.sign, { s: .3, l: .6 }); }]); })(i);
        [[4.7, -13, 13], [5.3, 12, 15], [5.9, -6, 17], [6.6, 8, 14], [7.3, -15, 15], [7.9, 2, 18], [8.6, 14, 13], [9.2, -9, 16], [10, 5, 17], [10.7, -13, 14], [11.4, 10, 16]].forEach(function (f, i) { e.push([f[0] - .5, function () { C.firework(f[1], f[2], z - 8, i); }]); });
        return e;
      } };
  }

  // dinding dari balok yang tersusun satu per satu. q = kemajuan 0..1
  function wall(L, P, x, y, z, w, h, d, c1, c2, q, nx, ny, hole) {
    var i, j, N = nx * ny, bw = w / nx, bh = h / ny; for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { if (hole && hole(i, j)) continue; var k = cl(q * (N + 6) - (j * nx + i)) ; if (k <= 0) continue; k = k > 1 ? 1 : k; var r = 1 - Math.min(1, k / 1); L.box(P, x - w / 2 + (i + .5) * bw, y + (j + .5) * bh + r * 4, z + r * 3, bw * .985, bh * .985, d, (i + j) & 1 ? c1 : c2, 0, r * 2); }
  }
  function cyl(L, P, x, y, z, r, h, c, e) { for (var i = 0; i < 4; i++) L.box(P, x, y, z, r * 2, h, r * .84, c, e || 0, i * PI / 4); }   // tabung dari 4 balok
  function tip(L, P, x, y, z, r, h, c, k, e) { for (var i = 0; i < k; i++) cyl(L, P, x, y + h * (i + .5) / k, z, r * (1 - (i + .4) / k), h / k * 1.02, c, e); }   // kerucut
  function flower(L, P, x, z, c, s) { s = s || 1; L.box(P, x, .22 * s, z, .07 * s, .44 * s, .07 * s, '#3f9c4c'); L.box(P, x, .5 * s, z, .3 * s, .16 * s, .3 * s, c); L.box(P, x, .58 * s, z, .14 * s, .08 * s, .14 * s, '#ffe14d'); }

  window.DBAlat = { G: G, col: col, PI: PI, rnd: rnd, cl: cl, ez: ez, fall: fall, pop: pop, STYLE: STYLE, build: build, sky: sky, tree: tree, human: human, guest: guest, cheer: cheer, pet: pet, bird: bird, text: text, textW: textW, opening: opening, openFilm: openFilm, signHit: HIT_SIGN, wall: wall, cyl: cyl, tip: tip, flower: flower };
})();
