/*
 * STORY MACHINE · PEMAIN CERITA
 * Peternakan, tangki air, toko roti, bingkai foto, dan mesinnya. Panggung, kamera, dan partikel memakai SSDunia (english/sneaky.dunia.js).
 * Banyak benda di layar selalu sama dengan angkanya: 456 telur berarti 456 balok telur.
 *   Keadaan (mode): b0, b1, b2 = kalimat ke-1, 2, 3 · siap = angka sudah muncul · bug = rumus salah (D.hasil, D.op) · win = jawaban benar
 *   D.lab = [[x, y, z, tulisan, kelas]]: angka yang ditempel di atas benda (digambar story-machine.js)
 */
(function () {
  'use strict';
  var D = window.SSDunia, A = window.DBAlat, S = window.DBSuara, G = A.G, PI = Math.PI, ez = A.ez, cl = A.cl, rnd = A.rnd, R = D.R, TH = Math.tan(22 * PI / 180), k = 1;
  function half() { var a = D.aspect(), d = Math.max(12, D.rowW() / (2 * TH * a)); return Math.max(1.4, (d + D.WZ) * TH * a - 1.5); }
  function skala() { return Math.min(1.05, (half() + (D.aspect() < 1 ? .9 : 0)) / 6.2); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  // semua adegan digambar selebar ±6 satuan, lalu dikecilkan supaya muat di layar sempit
  function act(n, o) {
    D.ACT[n] = { init: function (d) { d.lab = []; if (o.init) o.init(d); }, step: function (d, dt, m, t) { k = skala(); o.step(d, dt, m, t); },
      draw: function (L, d, m, q, t, Q) { k = skala(); d.lab = []; L.root = Q.root = G(null, 0, 0, 0, 0, 0, 0, k); o.draw(L, d, m, q, t, Q); L.root = Q.root = null; d.lab.forEach(function (l) { l[0] *= k; l[1] *= k; l[2] *= k; }); } };
  }
  function P(o) { o.x *= k; o.y *= k; o.z *= k; D.P(o); }
  function semburan(n, x, y, z, v, c, o) { D.burst(n, x * k, y * k, z * k, v, c, o); }
  function dekat(a, b, q) { return a + (b - a) * Math.min(1, q); }
  function asap(d, dt, x, y, z) { d.fa = (d.fa || 0) - dt; if (d.fa < 0) { d.fa = .07; P({ x: x + R(-.8, .8), y: y, z: z, vx: R(-.5, .5), vy: R(1, 2.4), s: R(.5, 1), gs: .9, l: R(.6, 1.1), a: .55, c: [.35, .35, .4], k: 1 }); } }
  function simbol(L, P0, op, u, c, e) {
    if (op === '÷') { L.box(P0, 0, 0, 0, u, u * .22, .2, c, e); [-1, 1].forEach(function (s) { L.box(P0, 0, s * u * .36, 0, u * .24, u * .24, .2, c, e); }); return; }
    var r = op === '×' ? PI / 4 : 0; L.box(P0, 0, 0, 0, u, u * .24, .2, c, e, 0, 0, r); if (op !== '−') L.box(P0, 0, 0, 0, u, u * .24, .19, c, e, 0, 0, r + PI / 2);
  }

  /* ---------- 1. telur ---------- */
  var TANI = { skin: '#d9a066', shirt: '#dc2626', pants: '#1d4ed8', hair: '#5b3a29', style: 'pendek', cap: '#d9a441' };
  function telur(L, x, z, n) {   // tumpukan 10 x 7 telur per lapis
    var i, w = 10, d = 7, u = .33; L.box(null, x, .12, z, w * u + .35, .24, d * u + .35, '#9a5518'); [-1, 1].forEach(function (s) { L.box(null, x + s * (w * u / 2 + .12), .42, z, .12, .6, d * u + .35, '#b9773f'); }); L.box(null, x, .34, z + d * u / 2 + .12, w * u + .35, .44, .1, '#c98a4b');
    n = Math.round(n); for (i = 0; i < n; i++) { var r = rnd(i * 1.7); L.box(null, x + (i % w - (w - 1) / 2) * u, .43 + Math.floor(i / 70) * .34, z + ((Math.floor(i / w) % d) - (d - 1) / 2) * u, .25, .3, .25, r > .7 ? '#d9a878' : r > .35 ? '#efd9b8' : '#e3bf93'); }
  }
  function tinggi(n) { return .5 + Math.ceil(n / 70) * .34; }
  function ayam(L, x, z, ry, t, h) { var P0 = G(null, x, h || 0, z, ry, 0, 0, 1.5); A.bird(L, P0, ['#ffffff', '#ffffff', '#e2e8f0'], t, h > .1); L.box(P0, 0, .84, .1, .08, .16, .2, '#ef4444'); L.box(P0, 0, .5, .32, .08, .12, .06, '#ef4444'); }
  act('telur', {
    init: function (d) { d.a = d.b = 0; d.f = 0; d.x = 1; },
    step: function (d, dt, m, q) {
      var a = 456, b = m === 'b0' ? 0 : 85; if (m === 'win') { b = 85 * (1 - ez(.3, 1.8, q)); a = 541 - b; } if (m === 'bug') { if (d.op === '−') { a = 371; b = 0; } if (d.op === '×') { a = 700; b = 700; for (var i = 0; i < 5; i++) P({ x: R(-6, 6), y: 9, z: R(-3, 2), vy: -6, g: 6, s: .4, l: 1.2, c: '#fff4e0', k: 1 }); } if (d.op === '÷') asap(d, dt, 0, 1.4, 0); }
      d.a = m === 'win' ? a : dekat(d.a, a, dt * 2.2); d.b = m === 'win' ? b : dekat(d.b, b, dt * 2.2); d.x = dekat(d.x, m === 'win' ? 0 : 1, m === 'win' && q > 1.6 ? dt * 3 : 0); if (m !== 'win') d.x = 1; d.px = dekat(d.px || 0, m === 'win' ? 3.4 : 0, dt * 5);
      if (m === 'win' && q < 1.8) { d.f -= dt; if (d.f < 0) { d.f = .04; var g = R(0, 1); P({ x: 2.9 - g * .3, y: 1.4, z: .4, vx: -5.4, vy: 5.5, g: 9, s: .42, l: 1.05, c: '#fff4e0', k: 1 }); } }
    },
    draw: function (L, d, m, q, t) {
      var i, sore = m === 'b0' ? 0 : 1, jalan = (m === 'b0' || m === 'b1') && q < 2.4; L.box(null, 0, 2.2, -5, 6, 4.4, 3, '#c0392b'); [-1, 1].forEach(function (s) { L.box(null, s * 1.6, 5, -5, 4, .35, 3.6, '#7f1d1d', 0, 0, 0, -s * .55); L.box(null, s * .68, 1.5, -3.46, 1.3, 2.9, .1, '#fff7ed'); L.box(null, s * .68, 1.5, -3.4, 1, 2.6, .06, '#a93226'); }); L.box(null, 0, 4.4, -3.46, 1.2, .9, .1, '#fff7ed');
      telur(L, -2.6 * d.x, -.4, d.a); if (m !== 'b0' && d.x > .6) telur(L, 2.6, -.4, d.b);
      A.human(L, G(null, d.px, m === 'win' ? Math.abs(Math.sin(t * 6)) * .35 : 0, m === 'win' ? .9 : -.2, jalan ? -.8 : -.35, 0, 0, 1.35), TANI, m === 'win' ? { l: 2.7, r: 2.7 + Math.sin(t * 10) * .3, o: .3, joy: 1 } : m === 'bug' ? { l: 2.2, r: 2.2, o: -.3, hx: -.1 } : { l: jalan ? 1.2 + Math.sin(t * 8) * .3 : .1, r: jalan ? 1.2 - Math.sin(t * 8) * .3 : .1, joy: 1, walk: jalan ? Math.sin(t * 9) * .4 : 0 });
      for (i = 0; i < 3; i++) ayam(L, [-5.6, -4.9, 5.4][i], [.8, 1.8, 1.2][i], [.6, 1.1, -.5][i] + (m === 'bug' ? t * 6 : 0), t + i, m === 'win' ? Math.abs(Math.sin(t * 6 + i)) * .7 : m === 'bug' ? .6 : 0);
      if (m === 'win') d.lab.push([-2.6 * d.x, tinggi(d.a) + .7, 0, q > 1.8 ? '541' : fmt(Math.round(d.a)), 'besar']); else if (m === 'bug') d.lab.push([0, 4.4, 0, d.hasil ? fmt(d.hasil) + '?!' : '⚠️', 'rusak']); else { d.lab.push([-2.6, tinggi(d.a) + .6, 0, d.angka ? '456' : '☀️', 'n1']); if (sore) d.lab.push([2.6, tinggi(d.b) + .6, 0, d.angka ? '85' : '🌇', 'n2']); }
    }
  });

  /* ---------- 2. tangki air ---------- */
  var KEBUN = { skin: '#f3c79b', shirt: '#16a34a', pants: '#4b3621', hair: '#2b1d14', style: 'kuncir', cap: '#facc15' };
  act('tangki', {
    init: function (d) { d.v = 1; d.g = 0; d.f = 0; },
    step: function (d, dt, m, q) {
      var v = m === 'b0' ? 1 : 475 / 850, i; if (m === 'bug') v = d.op === '÷' ? .03 : 1.06; d.v = dekat(d.v, v, dt * (m === 'bug' ? 3 : 1.1)); d.g = dekat(d.g, m === 'b0' ? 0 : 1, dt * .9);
      if (m === 'b1' && q < 3.4) for (i = 0; i < 3; i++) { var u = R(0, 1); P({ x: 1.7, y: 1.9, z: .9, vx: R(2, 6.4), vy: R(1.8, 3.2), vz: R(-.6, .4), g: 8, s: R(.12, .24), l: .75, c: [.55, .85, 1], k: 1, a: .8 }); }
      if (m === 'bug' && d.op !== '÷') for (i = 0; i < 6; i++) P({ x: -2.9 + R(-2, 2), y: 4.9, z: R(.4, 1.6), vx: R(-3, 3), vy: R(0, 2.4), vz: R(0, 3), g: 9, s: R(.2, .45), l: 1, c: [.45, .8, 1], k: 1, a: .8 }); if (m === 'bug' && d.op === '÷') asap(d, dt, -2.9, 1, 1.4);
    },
    draw: function (L, d, m, q, t, Q) {
      var x = -2.9, H = 4.2, h = H * d.v, i, s; L.box(null, x, .15, -.6, 4.2, .3, 3, '#64748b'); L.box(null, x, .3 + h / 2, -.6, 3.6, h, 2.4, '#1c9be8', .12); for (i = 0; i < 6; i++) L.box(null, x - 1.5 + i * .6, .3 + h + Math.sin(t * 3 + i * 1.3) * .05, -.6, .6, .12, 2.4, '#7dd3fc', .3); Q.box(null, x, .3 + H / 2 + .1, -.6, 3.85, H + .2, 2.65, '#bfe6f7');
      [-1, 1].forEach(function (s) { [-1, 1].forEach(function (z) { L.box(null, x + s * 1.95, .3 + H / 2, -.6 + z * 1.35, .16, H + .2, .16, '#e2e8f0'); }); }); L.box(null, x, H + .45, -.6, 4.1, .16, 2.9, '#e2e8f0'); for (i = 1; i < 5; i++) L.box(null, x + 1.65, .3 + H * i / 5, .78, .5, .06, .05, '#ffffff', .3);
      L.box(null, x + 2.6, .55, .4, 1.3, .2, .2, '#ef4444'); L.box(null, .5, .25, .8, 2.4, .16, .16, '#ef4444'); var kerja = m === 'b1' && q < 3.4;
      A.human(L, G(null, 1.1, m === 'win' ? Math.abs(Math.sin(t * 6)) * .35 : 0, .9, kerja ? 1.3 : .2, 0, 0, 1.35), KEBUN, m === 'win' ? { l: 2.7, r: 2.7 + Math.sin(t * 10) * .3, o: .3, joy: 1 } : m === 'bug' ? { l: 2.4, r: 2.4, o: .4, hx: -.2 } : { l: kerja ? 1.4 : .1, r: kerja ? 1.4 : .1, joy: 1 });
      for (i = 0; i < 8; i++) { var fx = 2.7 + (i % 4) * .95, fz = -1.4 + Math.floor(i / 4) * 1.6, g = .35 + d.g * (1 + rnd(i) * .5), c = ['#ff5d73', '#ffd23f', '#c86bfa', '#ff9f43'][i % 4]; L.box(null, fx, .12, fz, .85, .24, .9, '#7c4a24'); L.box(null, fx, .24 + g / 2, fz, .12, g, .12, '#2fa84f'); L.box(null, fx + .16, .2 + g * .45, fz, .28, .08, .16, '#39b85a', 0, 0, 0, .4); var b = .18 + d.g * .34; L.box(null, fx, .3 + g, fz, b * 1.7, b * .7, b * 1.7, c, 0, Math.sin(t + i) * .2); L.box(null, fx, .32 + g, fz, b * .7, b, b * .7, '#fff3b0', .2); }
      if (m === 'bug') d.lab.push([x, H + 1.3, 0, d.hasil ? fmt(d.hasil) + '?!' : '⚠️', 'rusak']); else if (m === 'win') d.lab.push([x, .3 + h * .55, .8, '475', 'besar']); else { d.lab.push([x, H + 1.1, 0, d.angka ? '850' : '💧', 'n1']); if (m !== 'b0') { d.lab.push([4.1, 2.9, 0, d.angka ? '375' : '🌱', 'n2']); d.lab.push([x, .3 + h * .55, .8, '?', 'nq']); } }
    }
  });

  /* ---------- 3. toko roti: satu rak = satu hari = 85 roti (5 x 17) ---------- */
  var ROTI = { skin: '#f6d7b8', shirt: '#ffffff', pants: '#334155', hair: '#5b3a29', style: 'pendek', hat: 'chef', trim: '#ef4444' };
  act('roti', {
    init: function (d) { d.n = 0; },
    step: function (d, dt, m, q) {
      var to = m === 'b0' ? 1 : m === 'win' ? 7 : d.angka ? 7 : m === 'b1' || m === 'b2' || m === 'siap' ? 4 : 1; if (m === 'bug') to = d.op === '÷' ? 1 : d.hasil / 85; if (m === 'win' && !d.w) { d.w = 1; d.n = 0; }
      var v = m === 'win' ? 2.4 : 1.7, l = Math.floor(d.n); d.n += Math.max(-dt * 6, Math.min(dt * v, to - d.n)); if (m === 'win' && Math.floor(d.n + .001) > l) { S.fx('tap', 0, l); semburan(16, (l - 3) * 1.6, 3.6, .3, 4, ['#ffd34d', '#ffffff'], { s: .26 }); } if (m === 'bug' && d.op === '÷') asap(d, dt, 0, 2, 0);
    },
    draw: function (L, d, m, q, t) {
      var i, j, n = d.n; L.box(null, 0, 2.6, -4.6, 13, 5.2, .6, '#f6c98f'); for (i = 0; i < 13; i++) L.box(null, -6 + i, 5, -3.9, 1, .3, 1.6, i % 2 ? '#ffffff' : '#ef4444', 0, 0, .35); L.box(null, 0, 3, -4.2, 3, 2.4, .3, '#8a4b2a'); L.box(null, 0, 2.8, -4.02, 2, 1.4, .1, '#ff7a1a', 1.1 + Math.sin(t * 7) * .2);
      for (i = 0; i < 7; i++) { var u = cl(n - i), x = (i - 3) * 1.6, y = 0; if (u <= 0) continue; if (m === 'win' && u >= 1) y = Math.abs(Math.sin(cl((n - i - 1) * 1.2) * PI)) * .4 + (n >= 7 ? Math.abs(Math.sin(t * 5 - i * .6)) * .2 : 0); [-1, 1].forEach(function (s) { L.box(null, x + s * .68, y + 1.6, 0, .08, 3.2, .7, '#b9773f'); }); for (j = 0; j < 4; j++) L.box(null, x, y + .1 + j * 1.02, 0, 1.4, .06, .7, '#9a5518'); var c = Math.round(u * 85); for (j = 0; j < c; j++) { var r = Math.floor(j / 5); L.box(null, x - .5 + (j % 5) * .25, y + .22 + r * .178, .02, .21, .15, .5, rnd(j * 2.3 + i) > .5 ? '#d9903d' : '#e8a650'); } if (m !== 'bug' && u > .6) d.lab.push([x, y + 3.7, 0, m === 'win' ? '✓' : k > .8 && i < 7 ? 'Day ' + (i + 1) : String(i + 1), m === 'win' ? 'kecil hijau' : 'kecil']); }
      if (m === 'b1' || m === 'b2' || (m === 'siap' && !d.angka)) d.lab.push([3.6, 1.8, 0, '…', 'nq']); A.human(L, G(null, -5.2, m === 'win' ? Math.abs(Math.sin(t * 6)) * .35 : 0, 2.2, .5, 0, 0, 1.25), ROTI, m === 'win' ? { l: 2.7, r: 2.7 + Math.sin(t * 10) * .3, o: .3, joy: 1 } : m === 'bug' ? { l: 2.2, r: 2.2, o: -.3 } : { l: .1, r: 1.6 + Math.sin(t * 4) * .3, joy: 1 });
      if (m === 'bug') d.lab.push([0, 4.6, 0, d.hasil ? fmt(d.hasil) + '?!' : '⚠️', 'rusak']); if (m === 'win') d.lab.push([0, 4.9, 0, fmt(Math.floor(n + .001) * 85), 'besar']);
    }
  });

  /* ---------- 4. foto: satu bingkai berisi 8 (4 x 2) ---------- */
  var SAFIA = { skin: '#d9a066', shirt: '#8b5cf6', pants: '#1f2a44', hair: '#2b1d14', style: 'panjang' }, FW = ['#4cc9f0', '#ff9f43', '#7cf29c', '#ff5d9e', '#ffd23f', '#b388ff'];
  act('foto', {
    init: function (d) { d.f = 0; },
    step: function (d, dt, m, q) { var to = m === 'b0' ? 0 : m === 'win' ? 70 : 8, l = Math.floor(d.f / 8); d.f += Math.max(-dt * 60, Math.min(dt * (m === 'win' ? 17 : 5), to - d.f)); if (m === 'win' && Math.floor(d.f / 8) > l) { S.fx('glint'); S.fx('tap', 0, l); var j = l; semburan(18, -1.05 + (j % 3) * 2.25, 4 - Math.floor(j / 3) * 1.42, -.6, 3.5, ['#ffd34d', '#ffffff'], { s: .26 }); } if (m === 'bug') asap(d, dt, 1.2, 1.4, .4); },
    draw: function (L, d, m, q, t) {
      var i, j; L.box(null, 1.2, 2.45, -1.7, 7.4, 4.9, .3, '#0f766e'); L.box(null, 1.2, 4.95, -1.6, 7.7, .22, .5, '#ffc629', .15);
      for (j = 0; j < 9; j++) { if (d.f <= j * 8 + .01 && !(j === 0 && m !== 'b0')) continue; var fx = -1.05 + (j % 3) * 2.25, fy = 4 - Math.floor(j / 3) * 1.42, penuh = d.f >= j * 8 + 8, c = penuh ? '#ffc629' : '#94a3b8', p = penuh && m === 'win' ? .35 + Math.sin(t * 4 - j) * .15 : .05; L.box(null, fx, fy, -1.5, 2.1, 1.38, .12, '#fffaf0'); L.box(null, fx, fy + .7, -1.42, 2.2, .1, .22, c, p); L.box(null, fx, fy - .7, -1.42, 2.2, .1, .22, c, p); [-1, 1].forEach(function (s) { L.box(null, fx + s * 1.06, fy, -1.42, .1, 1.4, .22, c, p); }); for (i = 0; i < 8; i++) L.box(null, fx - .72 + (i % 4) * .48, fy + .32 - Math.floor(i / 4) * .64, -1.42, .4, .54, .02, '#dbe4ee'); }
      for (i = 0; i < 70; i++) { var u = cl((d.f - i) * .5 + (d.f > i ? .5 : 0)), b = Math.floor(i / 8), n = i % 8, a = i * 2.4, r = .35 + Math.sqrt(i) * .17, x0 = -4.1 + Math.cos(a) * r * 1.2, y0 = .25 + (i % 10) * .06 + (1 - r / 1.8) * .7 + (m === 'b0' ? Math.abs(Math.sin(t * 3 + i)) * .12 : 0), z0 = .5 + Math.sin(a) * r, x1 = -1.05 + (b % 3) * 2.25 - .72 + (n % 4) * .48, y1 = 4 - Math.floor(b / 3) * 1.42 + .32 - Math.floor(n / 4) * .64, v = u * u * (3 - 2 * u), g; if (d.f <= i) v = 0; g = G(null, x0 + (x1 - x0) * v, y0 + (y1 - y0) * v + Math.sin(v * PI) * 1.4, z0 + (-1.36 - z0) * v, (1 - v) * a, (1 - v) * -1.35, 0); L.box(g, 0, 0, 0, .4, .54, .04, '#ffffff'); L.box(g, 0, .05, .025, .33, .36, .02, FW[i % 6]); L.box(g, 0, -.02, .04, .12, .16, .02, FW[(i + 3) % 6]); }
      A.human(L, G(null, -5.6, m === 'win' ? Math.abs(Math.sin(t * 6)) * .35 : 0, -.6, .6, 0, 0, 1.35), SAFIA, m === 'win' ? { l: 2.7, r: 2.7 + Math.sin(t * 10) * .3, o: .3, joy: 1 } : m === 'bug' ? { l: 2.2, r: 2.2, o: -.3 } : { l: .1, r: m === 'b1' ? 2 : .4, joy: 1 });
      if (m === 'bug') d.lab.push([1.2, 3.2, 0, d.hasil ? fmt(d.hasil) + '?!' : '⚠️', 'rusak']); else if (m === 'win') { if (d.f >= 69.9) { d.lab.push([5.9, 3.9, 0, '8 ✓', 'besar']); d.lab.push([3.45, 1.95, 0, '6', 'kecil']); } } else { d.lab.push([-4.1, 2.5, 0, d.angka ? '70' : '📷', 'n1']); if (m !== 'b0') d.lab.push([.75, 4.1, 0, d.angka ? '8' : '🖼️', 'n2']); }
    }
  });

  /* ---------- mesinnya ---------- */
  var OPS = ['+', '−', '×', '÷'], WOP = { '+': '#22c55e', '−': '#ef4444', '×': '#3b82f6', '÷': '#f59e0b' };
  act('mesin', {
    init: function (d) { d.f = 0; }, step: function (d, dt, m) { d.f -= dt; if (m === 'bug') asap(d, dt, 0, 4.4, 0); if (m === 'win' && d.f < 0) { d.f = .07; P({ x: R(-.5, .5), y: 5.4, z: 0, vx: R(-3, 3), vy: R(4, 8), g: 8, s: .4, l: 1.2, c: ['#ffd23f', '#4cc9f0', '#ff5d9e', '#7cf29c'][Math.random() * 4 | 0], k: 3 }); } },
    draw: function (L, d, m, q, t) {
      var g = m === 'bug' ? Math.sin(t * 40) * .1 : 0, y = m === 'win' ? Math.abs(Math.sin(t * 8)) * .15 : 0, P0 = G(null, g, y, -.8, 0, 0, g * .4), i, x; L.box(P0, 0, .3, 0, 6.6, .6, 3, '#4c1d95'); L.box(P0, 0, 2.3, 0, 6, 3.6, 2.6, '#7c3aed'); [-1, 1].forEach(function (s) { L.box(P0, s * 3, 2.3, 0, .24, 3.8, 2.8, '#ffc629', .1); }); L.box(P0, 0, 4.15, 0, 6.3, .24, 2.9, '#ffc629', .1);
      for (i = 0; i < 4; i++) L.box(P0, 0, 4.4 + i * .28, 0, 1.4 + i * .55, .28, 1.2 + i * .4, i % 2 ? '#a78bfa' : '#c4b5fd'); L.box(P0, 0, 3.3, 1.34, 5.2, 1.1, .1, '#1e1b4b');
      [-1, 1].forEach(function (s) { var h = G(P0, s * 1.2, 3.3, 1.42); L.box(h, 0, 0, 0, .8, m === 'bug' ? .2 : (t * .4) % 1 > .96 ? .1 : .8, .06, '#ffffff', .4); L.box(h, Math.sin(t * .8) * .14, 0, .05, .34, m === 'bug' ? .16 : .42, .05, '#111827'); }); L.box(P0, 0, 3.05, 1.42, .7, m === 'win' ? .34 : .1, .06, m === 'win' ? '#fb7185' : '#e9d5ff', .4);
      OPS.forEach(function (o, i) { x = (i - 1.5) * 1.35; var on = d.op ? d.op === o : m !== 'bug' && Math.floor(t * 1.6) % 4 === i; L.box(P0, x, 1.55, 1.36, 1.15, 1.15, .16, '#1e1b4b'); L.box(P0, x, 1.55, 1.45, 1, 1, .06, WOP[o], on ? .9 : .06); simbol(L, G(P0, x, 1.55, 1.56), o, .62, '#ffffff', on ? .8 : .15); });
      [-1, 1].forEach(function (s) { var r = G(P0, s * 3.45, 2.6, .2, 0, t * (m === 'bug' ? -6 : 1.4) * s); for (i = 0; i < 4; i++) L.box(r, 0, 0, 0, .3, 1.9, .36, '#94a3b8', 0, 0, i * PI / 4); L.box(r, 0, 0, 0, .5, .5, .5, '#ffc629'); }); for (i = 0; i < 3; i++) { var u = (t * .22 + i / 3) % 1; L.box(null, (1 - u) * (i % 2 ? 5 : -5), 6.4 - u * u * 1.8 + Math.sin(u * PI) * 1.2, -.8, 1 * (1 - u * .5), .05, .75 * (1 - u * .5), '#fffaf0', .3, t + i, .4 + t); }
    }
  });
  window.SMDunia = { simbol: simbol, warna: WOP, fmt: fmt, skala: skala };
})();
