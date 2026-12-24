/*
 * SNEAKY S · DUNIA 3D
 * Panggung, kamera, partikel, dan para aktor yang menuruti kalimat. Tidak tahu aturan grammar (itu urusan sneaky.js).
 * Butuh dream/mesin.js, dream/suara.js, dream/alat.js.
 *   SSDunia.init(kanvas) → false kalau perangkat tidak punya WebGL2
 *   .actors([['run', {...}], ...])   ganti pemain; .mode(m, i) mengubah keadaan: 'on' (melakukan), 'off' (tidak), 'bug' (kalimat rusak)
 *   .proj([x, y, z]) → {x, y, s}     titik dunia menjadi titik layar; s = piksel untuk satu satuan dunia
 *   .at(px, py, z) → [x, y]          titik layar menjadi titik pada bidang z
 * Aktor baru: ACT.nama = {init(D), step(D, dt, m, k), draw(L, D, m, k, t, Q)}; k = detik sejak keadaannya berganti.
 */
(function () {
  'use strict';
  var A = window.DBAlat, S = window.DBSuara, G = A.G, PI = Math.PI, ez = A.ez, cl = A.cl, E, cv, calm = false;
  try { calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* abaikan */ }
  var st = { t: 0, dark: 0, darkTo: 0, actors: [], conf: [], look: null, me: { act: 'idle', x: -4.6 } }, ps = [], rings = [], later = [], cam = null, view = 'main', shake = 0, flash = 0, pl = { p: [0, 4, 4], c: [1, 1, 1], k: 0 }, freeze = false, painter = null, stepper = null;
  var WZ = 7.6;   // tempat kata-kata berdiri

  /* ---------- partikel ---------- */
  function R(a, b) { return a + Math.random() * (b - a); }
  function rgb(c) { return typeof c === 'string' ? A.col(c) : c; }
  function P(o) { if (ps.length < 1500) ps.push({ x: o.x, y: o.y, z: o.z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g || 0, dr: o.dr || 0, s: o.s || .2, gs: o.gs || 0, l: o.l || 1, fo: o.fo, a: o.a == null ? 1 : o.a, c: rgb(o.c), k: o.k || 0 }); }
  function burst(n, x, y, z, sp, c, o) { o = o || {}; for (var i = 0; i < n; i++) { var a = R(0, 6.283), b = Math.acos(R(-1, 1)), v = sp * R(.3, 1); P(Object.assign({ g: 5, dr: 1, s: .24, l: .9 }, o, { x: x, y: y, z: z, vx: Math.sin(b) * Math.cos(a) * v, vy: Math.cos(b) * v + (o.up || 0), vz: Math.sin(b) * Math.sin(a) * v, c: Array.isArray(c) && typeof c[0] === 'string' ? c[i % c.length] : c })); } }
  function dust(x, z, n) { for (var i = 0; i < n; i++) P({ x: x + R(-.4, .4), y: .15, z: z + R(-.3, .3), vx: R(-1, 1), vy: R(.4, 1.6), vz: R(-.4, .8), dr: 2, s: R(.4, .9), gs: .5, l: R(.4, .8), a: .55, c: [.92, .86, .74], k: 1 }); }
  function ring(x, y, z, r, c) { rings.push({ x: x, y: y, z: z, r: r, t: 0, c: rgb(c) }); }
  function after(d, f) { later.push([st.t + d, f]); }
  function hit(k) { if (!calm) shake = Math.max(shake, k); }
  function firework(i) { var x = R(-9, 9), y = R(8, 12), c = ['#ffd23f', '#ff5d73', '#4cc9f0', '#7cf29c'][i % 4]; P({ x: x, y: 1, z: -9, vy: (y - 1) / .65, s: .7, l: .65, c: c, k: 3 }); S.fx('fire'); after(.62, function () { burst(90, x, y, -9, 9, c, { g: 3, dr: 1.5, s: .55, l: 1.4, fo: .8 }); pl.p = [x, y, -5]; pl.c = rgb(c); pl.k = 20; }); }
  function confetti(n) { for (var i = 0; i < n; i++) st.conf.push({ x: R(-8, 8), y: R(8, 15), z: R(-3, 9), v: R(1.6, 3.2), r: R(0, 6), w: R(2, 7), p: R(0, 6), c: ['#ff3b5c', '#ffd23f', '#4cc9f0', '#7cf29c', '#b388ff', '#ff9f43'][i % 6] }); }

  /* ---------- kamera: jaraknya mengikuti lebar layar supaya kata-kata selalu muat ---------- */
  var F0 = 44, TH = Math.tan(F0 * PI / 360);
  function rowW() { return E.aspect() < .62 ? 6.5 : E.aspect() < 1.15 ? 9.5 : 12.6; }   // lebar yang harus terlihat di tempat kata
  function dist() { return Math.max(12, rowW() / (2 * TH * E.aspect())); }
  function half() { return Math.max(1.4, (dist() + WZ) * TH * E.aspect() - 1.5); }   // setengah lebar panggung di z = 0
  function aim() {
    var d = dist(), sl = E.aspect() < .62 ? .72 : E.aspect() < 1.1 ? .54 : .43, y = .75 + d * sl, sway = calm ? 0 : Math.sin(st.t * .25) * .35, k = st.lift || 0;
    if (view === 'intro') return { e: [Math.sin(st.t * .1) * 7, 4.6, 12 + d * .35], t: [0, 2.6, 0], f: 46 };
    if (view === 'close' && E.aspect() > 1.1) return { e: [sway, y * .72, WZ + d * .82], t: [0, 1.7, 0], f: 40 };
    if (view === 'up') return { e: [sway, 3.4, WZ + d], t: [0, 5.4, -6], f: 50 };
    if (view === 'storm') return { e: [sway, y * .92, WZ + d * 1.14], t: [sway * .3, y - (d + 7.5) * (sl - .27) + k, 0], f: F0 };
    return { e: [sway, y + k * .5, WZ + d], t: [sway * .3, y - (d + 7.5) * (sl - .195) + k, 0], f: F0 };
  }
  function basis() {
    var e = cam.e, z = [e[0] - cam.t[0], e[1] - cam.t[1], e[2] - cam.t[2]], l = Math.hypot(z[0], z[1], z[2]), r; z = [z[0] / l, z[1] / l, z[2] / l]; r = Math.hypot(z[0], z[2]); var x = [z[2] / r, 0, -z[0] / r];
    return { x: x, y: [z[1] * x[2], z[2] * x[0] - z[0] * x[2], -z[1] * x[0]], z: z, th: Math.tan(cam.f * PI / 360) };
  }
  function proj(p) {
    var b = basis(), v = [p[0] - cam.e[0], p[1] - cam.e[1], p[2] - cam.e[2]], W = cv.clientWidth, H = cv.clientHeight, d = -(v[0] * b.z[0] + v[1] * b.z[1] + v[2] * b.z[2]), s = H / 2 / (d * b.th);
    return { x: W / 2 + (v[0] * b.x[0] + v[2] * b.x[2]) * s, y: H / 2 - (v[0] * b.y[0] + v[1] * b.y[1] + v[2] * b.y[2]) * s, s: s };
  }
  function at(px, py, z) {
    var b = basis(), W = cv.clientWidth, H = cv.clientHeight, nx = (px / W * 2 - 1) * b.th * W / H, ny = (1 - py / H * 2) * b.th, d = [0, 1, 2].map(function (i) { return -b.z[i] + b.x[i] * nx + b.y[i] * ny; }), k = (z - cam.e[2]) / d[2];
    return [cam.e[0] + d[0] * k, cam.e[1] + d[1] * k];
  }

  /* ---------- aktor ---------- */
  var ACT = {}, KID = [{ skin: '#f3c79b', shirt: '#ec4899', pants: '#4b3621', hair: '#2b1d14', style: 'kuncir' }, { skin: '#d9a066', shirt: '#10b981', pants: '#1f2a44', hair: '#101828', style: 'jabrik' }, { skin: '#f6d7b8', shirt: '#f59e0b', pants: '#0f766e', hair: '#5b3a29', style: 'bob' }];
  function zed(L, x, y, z, t) { for (var i = 0; i < 3; i++) { var k = (t * .45 + i / 3) % 1; A.text(L, null, 'Z', x + k * 1.2 + Math.sin(t * 2 + i) * .1, y + k * 2.2, z, .05 + k * .07, '#ffffff', .6); } }
  function lids(L, P, o) { var h = G(G(P, 0, 0, 0, 0, 0, 0, o.s || 1), 0, .98, .62); [-1, 1].forEach(function (s) { L.box(h, s * .17, .16, .29, .15, .18, .05, o.c); L.box(h, s * .17, .12, .32, .15, .03, .02, '#20222c'); }); }

  // berlari ke kiri dan kanan. Tidak: mengerem lalu duduk. Rusak: kakinya berputar di tempat
  ACT.run = {
    init: function (D) { D.x = D.x || 0; D.d = D.d || 1; D.v = 5; D.ry = PI / 2; D.f = 0; },
    step: function (D, dt, m) {
      var w = half() - (st.look && E.aspect() > 1 ? 1.7 : 0), to;
      if (m === 'on') { D.v += (5.4 - D.v) * Math.min(1, dt * 4); D.x += D.v * D.d * dt; if (D.x * D.d > w) D.d = -D.d; to = D.d * PI / 2; D.f -= dt; if (D.f < 0) { D.f = .14; dust(D.x - D.d * .9, D.z || 0, 2); } }
      else if (m === 'off') { D.v *= Math.exp(-3.2 * dt); D.x += D.v * D.d * dt * (Math.abs(D.x) > w ? 0 : 1); if (D.v > 1.2) { dust(D.x + D.d * .8, D.z || 0, 1); to = D.d * PI / 2; } else { to = 0; D.x += (((D.i || 0) * 2.6 - (D.n ? 1.3 : 0)) - D.x) * Math.min(1, dt * .8); } }
      else { D.v = 5; D.ry += dt * 9; return; }
      D.ry += (((to - D.ry + PI * 3) % (2 * PI)) - PI) * Math.min(1, dt * 9);
    },
    draw: function (L, D, m, k, t) {
      var sit = m === 'off' && D.v < 1.2 ? Math.min(1, k * .7) : 0, hop = m === 'on' ? Math.abs(Math.sin(t * 12)) * .2 : 0, skid = m === 'off' ? cl(D.v / 5) : 0, P0 = G(null, D.x, hop + sit * .06, D.z || 0, D.ry, -skid * .3 - sit * .32, m === 'bug' ? Math.sin(t * 30) * .3 : 0, 1.75);
      A.pet(L, P0, D.o, t, { walk: m !== 'off' || D.v > 1.2, hy: sit * Math.sin(t * 1.4) * .5, hx: sit * .3 });
    }
  };
  // melompat-lompat di tempat
  ACT.jump = {
    init: function (D) { D.h = 0; },
    step: function (D, dt, m, k) { var h = m === 'on' ? Math.abs(Math.sin(st.t * 4.4)) : m === 'bug' ? Math.abs(Math.sin(st.t * 14)) * .3 : 0; if (m === 'on' && h < .12 && D.h >= .12) dust(D.x || 0, 0, 4); D.h = m === 'off' ? D.h * Math.exp(-7 * dt) : h; },
    draw: function (L, D, m, k, t) { var off = m === 'off' ? ez(0, .8, k) : 0, P0 = G(null, D.x || 0, D.h * 2.6, 0, .35, -.3 * D.h - off * .3, m === 'bug' ? PI + Math.sin(t * 25) * .2 : 0, 1.85); if (m === 'bug') P0 = G(null, D.x || 0, 2.4 + D.h, 0, t * 5, 0, PI, 1.85); A.pet(L, P0, D.o, t, { hy: off * Math.sin(t * 1.5) * .5 }); }
  };
  // tidur. Tidak: bangun dan melompat senang
  ACT.sleep = {
    init: function () {}, step: function () {},
    draw: function (L, D, m, k, t) {
      var o = D.o, on = m === 'on', y = on ? -.38 : m === 'bug' ? .5 : Math.abs(Math.sin(k * 5)) * .8 * Math.max(.25, 1 - k * .2), P0 = G(null, D.x || 0, y, 0, on ? .7 : m === 'bug' ? t * 7 : .2, 0, m === 'bug' ? .5 : 0, 1.85);
      if (on) { L.box(null, 0, .12, 0, 4.4, .24, 3.2, '#c4b5fd'); L.box(null, 0, .28, 0, 3.7, .16, 2.5, '#ede9fe'); P0 = G(null, 0, y + .32, 0, .7, 0, 0, 1.85 + Math.sin(t * 2) * .03); }
      A.pet(L, P0, o, t * (on ? .15 : 1), {}); if (on) { lids(L, P0, o); zed(L, 1, 2, 1, t); }
    }
  };
  // burung: terbang atau hinggap
  ACT.fly = {
    init: function (D) { D.k = 1; }, step: function (D, dt, m) { D.k += ((m === 'off' ? 0 : 1) - D.k) * Math.min(1, dt * 2.6); if (m === 'off' && !D.land && D.k < .08) { D.land = 1; dust(0, 0, 10); } },
    draw: function (L, D, m, k, t) {
      var w = Math.min(4.4, half()), C = [['#38bdf8', '#7dd3fc', '#0284c7'], ['#fb7185', '#fda4af', '#e11d48'], ['#facc15', '#fde68a', '#ca8a04']];
      for (var i = 0; i < 3; i++) { var a = t * 1.5 + i * 2.1, fx = Math.cos(a) * w, fy = 3.4 + Math.sin(a * 2 + i) * .8, gx = (i - 1) * Math.min(2, w * .62), q = D.k * D.k * (3 - 2 * D.k), air = D.k > .1; A.bird(L, G(null, gx + (fx - gx) * q, fy * q, Math.sin(a) * 1.8 * q, (air ? -a : Math.sin(t + i) * .5), 0, m === 'bug' ? PI + Math.sin(t * 20) * .3 : 0, 2.1), C[i], t + i, air); if (m === 'sleep') zed(L, gx + .3, 2, .6, t + i * .3); }
    }
  };
  ACT.nap = { init: function () {}, step: function () {}, draw: function (L, D, m, k, t) { [-1, 0, 1].forEach(function (i) { var x = i * Math.min(2, half() * .6); L.box(null, x, .15, 0, 1.9, .3, 1.7, '#b45309'); L.box(null, x, .32, 0, 1.4, .12, 1.2, '#fde68a'); var P0 = G(null, x, .26, 0, 0, .16, 0, 2 + Math.sin(t * 2 + i) * .04); A.bird(L, P0, [['#38bdf8', '#7dd3fc', '#0284c7'], ['#fb7185', '#fda4af', '#e11d48'], ['#facc15', '#fde68a', '#ca8a04']][i + 1], t, false); [-1, 1].forEach(function (s) { L.box(P0, s * .1, .68, .3, .1, .1, .03, ['#7dd3fc', '#fda4af', '#fde68a'][i + 1]); L.box(P0, s * .1, .66, .32, .1, .02, .02, '#20222c'); }); zed(L, x + .3, 1.9, .6, t + i * .37); }); } };
  // robot menari
  function robot(L, P0, t, dance, sad) {
    var s = dance ? Math.sin(t * 8) : 0, c = '#8b5cf6', i; L.box(P0, 0, 1.25, 0, 1, .95, .7, c); L.box(P0, 0, 1.3, .36, .6, .5, .04, '#1e1b4b'); for (i = 0; i < 3; i++) L.box(P0, -.18 + i * .18, 1.3 + (dance ? Math.sin(t * 9 + i) * .1 : 0), .39, .1, .22, .02, ['#22d3ee', '#facc15', '#f472b6'][i], sad ? 0 : 1);
    [-1, 1].forEach(function (d) { var g = G(P0, d * .62, 1.6, 0, 0, dance ? -1.6 - s * d * 1.1 : .1, d * .2); L.box(g, 0, -.3, 0, .22, .7, .22, '#c4b5fd'); L.box(g, 0, -.68, 0, .32, .2, .32, '#facc15'); g = G(P0, d * .26, .8, 0, 0, dance ? s * d * .6 : 0); L.box(g, 0, -.34, 0, .24, .7, .26, '#6d28d9'); L.box(g, 0, -.7, .06, .34, .18, .5, '#4c1d95'); });
    var h = G(P0, 0, 1.78, 0, dance ? s * .3 : 0, sad ? .35 : 0, dance ? s * .18 : 0); L.box(h, 0, .4, 0, .95, .72, .72, '#ddd6fe'); L.box(h, 0, .42, .37, .74, .42, .03, '#1e1b4b'); [-1, 1].forEach(function (d) { L.box(h, d * .18, .45, .4, .15, sad ? .05 : .2, .02, '#22d3ee', 1); }); L.box(h, 0, .92, 0, .06, .34, .06, '#94a3b8'); L.box(h, 0, 1.12, 0, .18, .18, .18, sad ? '#ef4444' : '#4ade80', 1);
  }
  ACT.robot = { init: function (D) { D.x = D.x || 0; }, step: function (D, dt, m) { if (m === 'bug' && Math.random() < dt * 20) burst(3, D.x + R(-1, 1), R(1, 4), .8, 3, '#facc15', { s: .16, l: .4, k: 3 }); }, draw: function (L, D, m, k, t) { var b = m === 'bug', on = m === 'on'; if (b) t = Math.floor(t * 12) / 12; robot(L, G(null, D.x + (b ? Math.sin(t * 91) * .5 : 0), on ? Math.abs(Math.sin(t * 8)) * .35 : 0, 0, on ? Math.sin(t * 2) * .6 : 0, 0, b ? Math.sin(t * 57) * .3 : 0, 1.55), t, on || b, m === 'off'); } };
  // anak-anak menyanyi
  ACT.sing = {
    init: function (D) { D.f = 0; }, step: function (D, dt, m) { D.f -= dt; if (m === 'on' && D.f < 0) { D.f = .16; P({ x: R(-3, 3), y: 3.2, z: .6, vx: R(-.4, .4), vy: R(1.2, 2.2), s: R(.3, .55), l: 1.4, c: ['#ffd23f', '#ff5d9e', '#4cc9f0', '#7cf29c'][Math.random() * 4 | 0], k: 3 }); } },
    draw: function (L, D, m, k, t) { var w = Math.min(2.3, half() * .75), on = m === 'on', b = m === 'bug'; KID.forEach(function (o, i) { var s = Math.sin(t * 5 + i); A.human(L, G(null, (i - 1) * w, on ? Math.abs(s) * .22 : 0, b ? Math.sin(t * 9 + i * 2) : 0, b ? t * 6 : 0, 0, on ? s * .08 : 0, 1.35), o, { l: on ? 1.5 + s * .4 : .05, r: on ? 1.5 - s * .4 : .05, joy: on || b ? 1 : 0, hx: on ? -.2 : .22 }); }); }
  };
  // peti harta: punya uang atau kosong
  ACT.chest = {
    init: function (D) { D.f = 0; D.g = 1; }, step: function (D, dt, m) { D.g += ((m === 'off' ? 0 : 1) - D.g) * Math.min(1, dt * 3.4); D.f -= dt; if (m === 'on' && D.f < 0) { D.f = .5; burst(3, 1.4, 1.7, .3, 2, '#ffd34d', { up: 2.4, s: .3, k: 3 }); } if (m === 'bug' && D.f < 0) { D.f = .12; burst(3, 1.4, 1.6, .3, 5, '#ffd34d', { up: 3, s: .2 }); } },
    draw: function (L, D, m, k, t) {
      var b = m === 'bug', P0 = G(null, 1.4, b ? Math.abs(Math.sin(t * 17)) * .3 : 0, 0, -.2, 0, b ? Math.sin(t * 23) * .1 : 0, 1.3), i, g = b ? .5 + .5 * Math.sin(t * 13) : D.g, l; L.box(P0, 0, .1, 0, 2.1, .2, 1.3, '#7c3f12'); [[0, .5, .6, 2.1, .9, .12], [0, .5, -.6, 2.1, .9, .12], [-1, .5, 0, .12, .9, 1.3], [1, .5, 0, .12, .9, 1.3]].forEach(function (q) { L.box(P0, q[0], q[1], q[2], q[3], q[4], q[5], '#9a5518'); }); [-1, 1].forEach(function (s) { L.box(P0, s * .7, .5, .68, .16, .94, .06, '#ffc629', .15); }); L.box(P0, 0, .72, .7, .3, .34, .08, '#ffc629', .3);
      l = G(P0, 0, .96, -.62, 0, -1.9); L.box(l, 0, .12, .62, 2.1, .24, 1.3, '#9a5518'); [-1, 1].forEach(function (s) { L.box(l, s * .7, .14, .62, .16, .28, 1.34, '#ffc629', .15); });
      if (g > .03) for (i = 0; i < 34; i++) { var r = A.rnd(i * 3.7), q = A.rnd(i * 9.1); L.box(P0, (r - .5) * 1.7, .25 + g * (.35 + (i % 5) * .16 * (1 - Math.abs(r - .5) * 1.3)), (q - .5) * .95, .3 * g, .1, .3 * g, i % 3 ? '#ffd34d' : '#ffb020', .3, i); }
      if (m === 'off' && k > .7) { var a = t * 2.4; A.bird(L, G(null, 1.4 + Math.cos(a) * .9, 2.3 + Math.sin(a * 1.7) * .4, .4 + Math.sin(a) * .5, -a, 0, 0, .55), ['#a8a29e', '#d6d3d1', '#e7e5e4'], t, true); }
      A.human(L, G(null, -1.3, m === 'on' ? Math.abs(Math.sin(t * 5)) * .25 : 0, .3, .5, 0, 0, 1.4), KID[0], m === 'on' ? { l: 2.6, r: 2.6 + Math.sin(t * 9) * .3, o: .3, joy: 1 } : m === 'off' ? { l: .7, r: .7, o: .7, hx: .3 } : { l: Math.sin(t * 20) * 2, r: Math.cos(t * 20) * 2, hy: Math.sin(t * 15) });
    }
  };
  // kue
  ACT.cake = {
    init: function (D) { D.g = 1; }, step: function (D, dt, m) { D.g += ((m === 'off' ? 0 : 1) - D.g) * Math.min(1, dt * 3); if (m === 'off' && !D.p) { D.p = 1; burst(30, 0, 1.8, .4, 4, ['#ffffff', '#f9a8d4'], { s: .5, k: 1, g: 1 }); } if (m !== 'off') D.p = 0; },
    draw: function (L, D, m, k, t) {
      var b = m === 'bug', g = D.g, P0 = G(null, 0, 0, 0, 0, 0, b ? Math.sin(t * 22) * .15 : 0); L.box(P0, 0, .5, 0, 2.3, 1, 1.5, '#93c5fd'); L.box(P0, 0, 1.03, 0, 2.6, .1, 1.8, '#ffffff');
      if (g > .05) { var c = G(P0, 0, 1.08 + (b ? Math.abs(Math.sin(t * 14)) : 0), 0, t * .5, 0, 0, g); A.cyl(L, c, 0, .28, 0, .72, .56, '#f472b6'); A.cyl(L, c, 0, .6, 0, .76, .12, '#fff7ed'); A.cyl(L, c, 0, .86, 0, .48, .46, '#fb923c'); A.cyl(L, c, 0, 1.12, 0, .52, .1, '#fff7ed'); for (var i = 0; i < 4; i++) { var x = Math.cos(i * 1.57) * .28, z = Math.sin(i * 1.57) * .28; L.box(c, x, 1.32, z, .07, .32, .07, '#60a5fa'); L.box(c, x, 1.55 + Math.sin(t * 14 + i) * .02, z, .09, .16, .09, '#fde047', 2); } } else L.box(P0, 0, 1.1, 0, 1, .04, .8, '#e2e8f0');
      [-1, 1].forEach(function (s, i) { A.human(L, G(null, s * Math.min(2.6, half()), m === 'on' ? Math.abs(Math.sin(t * 5 + i)) * .3 : 0, .2, -s * .6, 0, 0, 1.35), KID[i + 1], m === 'on' ? { l: 2.6, r: 2.6, o: .3, joy: 1 } : { l: .3, r: .3, hx: m === 'off' ? .35 : 0, hy: b ? Math.sin(t * 16) : 0 }); });
    }
  };
  // anak dengan robot atau kucing (isi kotak misteri)
  ACT.friend = { init: function () {}, step: function () {}, draw: function (L, D, m, k, t) { A.human(L, G(null, -1.3, 0, .2, .3, 0, 0, 1.4), KID[0], { l: .1, r: 2.5 + Math.sin(t * 7) * .3, o: .3, joy: 1 }); if (D.robot) robot(L, G(null, 1.4, 0, 0, -.2, 0, 0, 1.25), t, true); else A.pet(L, G(null, 1.4, Math.abs(Math.sin(t * 4)) * .2, 0, -.2, 0, 0, 1.5), { c: '#f59e0b', c2: '#fff7e6', ear: 'up' }, t, {}); } };
  // hujan. Tidak: matahari dan pelangi
  ACT.rain = {
    init: function (D) { D.k = 1; }, step: function (D, dt, m) { D.k += ((m === 'off' ? 0 : 1) - D.k) * Math.min(1, dt * 1.7); var n = D.k > .2 ? dt * 300 * D.k : 0, w = half() + 4; while (n-- > Math.random()) { var x = R(-w, w), z = R(-5, 6); P({ x: x, y: R(6, 11), z: z, vy: -17, s: .1, l: .5, c: [.55, .8, 1], a: .6, k: 1 }); if (Math.random() < .4) P({ x: x, y: .1, z: z, vy: 1.6, g: 8, s: .16, l: .3, c: [.8, .95, 1], k: 2 }); } },
    draw: function (L, D, m, k, t) {
      var i, b = m === 'bug' ? Math.sin(t * 20) * .8 : 0; for (i = 0; i < 5; i++) { var x = (i - 2) * 4 + (i < 2.5 ? -1 : 1) * (1 - D.k) * 22, c = '#64748b'; L.box(null, x + b, 9.6 + (i % 2) * .7, -4, 4.6, 1.5, 3, c); L.box(null, x + .4 + b, 10.6 + (i % 2) * .7, -4, 2.8, 1.2, 2.6, '#7c8aa0'); }
      for (i = 0; i < 90 * D.k; i++) { var rx = (A.rnd(i) - .5) * 26, rz = -6 + A.rnd(i * 3.3) * 12, ry = 10 - ((t * (15 + A.rnd(i * 7) * 5) + i * 1.7) % 10); L.box(null, rx, ry, rz, .045, .75, .045, '#cfeaff', .5); }
      if (m === 'off') { var q = ez(.5, 2, k), N = 26, j; ['#ef4444', '#f97316', '#facc15', '#4ade80', '#38bdf8', '#a78bfa'].forEach(function (c, j) { var r = 9.4 - j * .42; for (var n = 0; n < N * q; n++) { var a = PI * (n + .5) / N; L.box(null, -Math.cos(a) * r, Math.sin(a) * r * .95 - .6, -8, r * PI / N * 1.06, .42, .3, c, .45, 0, 0, PI / 2 - a); } }); }
    }
  };
  // serigala melolong
  ACT.howl = {
    init: function (D) { D.f = 0; }, step: function (D, dt, m) { D.f -= dt; if (m !== 'off' && D.f < 0) { D.f = 1.1; [-1, 0, 1].forEach(function (i) { var x = i * Math.min(2.7, half() * .8); for (var n = 0; n < 3; n++) P({ x: x, y: 2.9 + n * .2, z: .9, vy: 1.9 + n * .3, s: .16 + n * .1, gs: .35, l: .9, c: [.75, .85, 1], k: 2, a: .4 }); }); } },
    draw: function (L, D, m, k, t) { [-1, 0, 1].forEach(function (i) { var off = m === 'off' ? ez(0, .6, k) : 0, x = i * Math.min(2.7, half() * .8), b = m === 'bug'; A.pet(L, G(null, x, off ? Math.abs(Math.sin(t * 5 + i)) * .18 : 0, 0, b ? t * 8 : -i * .25, 0, 0, 1.55), { c: ['#64748b', '#475569', '#7c8596'][i + 1], c2: '#e2e8f0', ear: 'up' }, t + i, { hx: off ? .1 : -.95 + Math.sin(t * 6 + i) * .06 }); }); }
  };
  // naga: menyembur api, diam, ingin ikan, senang
  ACT.dragon = {
    init: function (D) { D.f = 0; }, step: function (D, dt, m) {
      D.f -= dt; var y = 4.3; if (m === 'on' && st.t % 3 < 1.9) { for (var i = 0; i < 4; i++) P({ x: R(-.2, .2), y: y, z: -3.2, vx: R(-1.6, 1.6) + Math.sin(st.t * 3) * 3, vy: R(-1.6, .6), vz: R(5, 9), s: R(.4, .8), gs: 1.4, l: R(.4, .75), c: i % 2 ? '#ff7a1a' : '#ffd23f' }); pl.p = [0, 4, 2]; pl.c = [1, .45, .12]; pl.k = 16; if (D.f < 0) { D.f = 3; S.fx('whoosh', 0, 1.6); } }
      if (m === 'off' && D.f < 0) { D.f = .5; P({ x: R(-.2, .2), y: y, z: -3, vy: 1, vz: .8, s: .5, gs: .8, l: 1.3, c: [.6, .6, .65], k: 1, a: .6 }); } if (m === 'happy' && D.f < 0) { D.f = .25; burst(3, R(-3, 3), 5.4, -2, 2, '#ff5d9e', { up: 2, g: 0, s: .5, k: 3 }); }
    },
    draw: function (L, D, m, k, t) {
      var c = '#16a34a', c2 = '#bbf7d0', c3 = '#f97316', on = m === 'on', hap = m === 'happy', b = m === 'bug', P0 = G(null, 0, hap ? Math.abs(Math.sin(t * 5)) * .8 : 0, -6, b ? Math.sin(t * 12) * .8 : 0, 0, 0, 1.15), i, f = Math.sin(t * (hap ? 10 : 3)) * .45;
      L.box(P0, 0, 1.4, 0, 2.6, 2.3, 2.6, c); L.box(P0, 0, 1.3, 1.32, 1.8, 1.9, .1, c2); for (i = 0; i < 4; i++) L.box(P0, 0, .7 + i * .45, 1.38, 1.7, .07, .04, '#86efac'); [-1, 1].forEach(function (s) { L.box(P0, s * 1.1, .4, .7, .8, .8, 1.3, '#15803d'); L.box(P0, s * 1.1, .12, 1.4, .8, .2, .3, '#fef3c7'); L.box(G(P0, s * 1.35, 1.8, .7, 0, -.7 - (hap ? 1 : 0), s * .3), 0, -.3, 0, .34, .8, .34, c); for (i = 0; i < 3; i++) L.box(G(P0, s * 1.2, 2.3, -.5, s * (.3 + f), 0, s * (.35 + f * .5)), s * (.7 + i * .75), .2 - i * .12, 0, .72, 1.7 - i * .42, .1, i % 2 ? '#fdba74' : c3, .1); });
      L.box(P0, 0, 2.7, .3, 1.1, 1, 1.1, c); var h = G(P0, 0, 3.4, .6, on ? Math.sin(t * 3) * .25 : Math.sin(t * .8) * .15, m === 'want' ? .25 : on ? -.05 : .06), op = on && t % 3 < 1.9 ? .42 : hap || m === 'want' ? .22 : .04; L.box(h, 0, .3, 0, 1.7, 1.15, 1.5, c); L.box(h, 0, .22, 1, 1.3, .5, .8, '#22c55e'); L.box(h, 0, -.1 - op * .5, .9, 1.2, .2, .8, c); L.box(h, 0, -.02 - op * .2, .9, 1, op, .7, '#7f1d1d', on ? 1 : 0); [-1, 1].forEach(function (s) { L.box(h, s * .42, .6, .77, .42, .46, .06, '#ffffff'); L.box(h, s * .4, .56, .81, .2, .28, .04, '#20222c'); L.box(h, s * .35, .46, 1.41, .12, .1, .04, '#14532d'); if (on || b) L.box(h, s * .42, .86, .82, .5, .12, .08, '#14532d', 0, 0, 0, s * .4); L.box(h, s * .5, 1.05, -.3, .22, .6, .22, '#fef3c7', 0, 0, -.3); });
      for (i = 0; i < 5; i++) L.box(P0, 0, 2.6 - i * .42, -1.2 - i * .5, .3, .5, .5, c3); for (i = 0; i < 4; i++) L.box(G(P0, 0, .5, -1.5, Math.sin(t * 2) * .3 + i * .16), 0, 0, -i * .8, 1.1 - i * .22, .8 - i * .16, .9, c);
      if (m === 'want' || hap) { var y = m === 'want' ? 4.6 + Math.sin(t * 3) * .2 : 4.3 + (1 - ez(0, .6, k)) * 2, z = m === 'want' ? 1.4 : 1.4 - ez(.2, .7, k) * 2, u = hap ? 1 - ez(.6, .8, k) : 1, x = m === 'want' ? Math.min(3.4, half()) : Math.min(3.4, half()) * (1 - ez(0, .6, k)); if (m === 'want') { [0, 1, 2].forEach(function (i) { L.box(null, x - 1.4 - i * .35, y - .7 + i * .1, z, .2 + i * .12, .2 + i * .12, .2, '#ffffff', .4); }); L.box(null, x + .1, y, z - .2, 2.4, 1.7, .2, '#eef6ff'); } if (u > .02) { var F = G(null, x, y, z, 0, 0, 0, u); L.box(F, 0, 0, 0, 1.1, .6, .3, '#0369a1'); L.box(F, .1, -.14, 0, .8, .26, .34, '#38bdf8'); L.box(F, .72, 0, 0, .34, .7, .2, '#075985'); L.box(F, -.32, .1, .17, .12, .14, .04, '#20222c'); } }
    }
  };
  // kotak misteri: isinya baru terlihat kalau pertanyaannya benar
  ACT.box = {
    init: function (D) { D.o = 0; }, step: function (D, dt, m, k) { if (m === 'off') { D.o = Math.min(1, D.o + dt * 1.5); } },
    draw: function (L, D, m, k, t) {
      var o = D.o, sh = m === 'on' && Math.sin(t * 1.3) > .5 ? Math.sin(t * 34) * .05 : m === 'bug' ? Math.sin(t * 40) * .14 : 0, w = Math.min(6, half() * 2), h = 4.4; if (o >= 1) return; var a = o * o * 1.6;
      [[0, 1], [PI / 2, -1], [-PI / 2, 1], [PI, 1]].forEach(function (q, i) { var d = i === 0 || i === 3 ? 1.9 : w / 2, ww = i === 0 || i === 3 ? w : 3.8, g = G(G(null, sh * 2, 0, 0, q[0], 0, sh), 0, 0, d, 0, a); L.box(g, 0, h / 2, 0, ww, h, .2, '#7c3aed'); L.box(g, 0, .2, .06, ww, .4, .2, '#ffc629', .2); L.box(g, 0, h - .2, .06, ww, .4, .2, '#ffc629', .2); if (i < 1) { L.box(g, 0, 3, .16, 1.5, .4, .1, '#ffffff', .5); L.box(g, .6, 2.6, .16, .4, .8, .1, '#ffffff', .5); L.box(g, .2, 2, .16, .8, .4, .1, '#ffffff', .5); L.box(g, 0, 1.7, .16, .4, .5, .1, '#ffffff', .5); L.box(g, 0, 1, .16, .4, .4, .1, '#ffffff', .5); } });
      L.box(null, sh * 2, h + .12 + o * o * 16, 0, w + .3, .3, 4.1, '#6d28d9', 0, o * 5, o * 3);
    }
  };

  /* ---------- waktu ---------- */
  function sim(dt) {
    var i, p, e; st.t += dt; if (stepper) stepper(dt, st.t);
    for (i = later.length - 1; i >= 0; i--) if (later[i] && later[i][0] <= st.t) later.splice(i, 1)[0][1]();
    st.actors.forEach(function (a) { a.k += dt; ACT[a.n].step(a.D, dt, a.m, a.k); });
    for (i = ps.length - 1; i >= 0; i--) { p = ps[i]; p.l -= dt; if (p.l <= 0) { ps[i] = ps[ps.length - 1]; ps.pop(); continue; } var q = Math.max(0, 1 - p.dr * dt); p.vx *= q; p.vy = p.vy * q - p.g * dt; p.vz *= q; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.s += p.gs * dt; }
    for (i = st.conf.length - 1; i >= 0; i--) { p = st.conf[i]; p.y -= p.v * dt; p.x += Math.sin(st.t * 2 + p.p) * dt * .9; p.r += p.w * dt; if (p.y < .1) st.conf.splice(i, 1); }
    for (i = rings.length - 1; i >= 0; i--) { rings[i].t += dt * 1.6; if (rings[i].t > 1) rings.splice(i, 1); }
    shake *= Math.pow(.004, dt); flash *= Math.pow(.02, dt); pl.k *= Math.pow(.03, dt); st.dark += (st.darkTo - st.dark) * Math.min(1, dt * 1.6);
    var go = aim(); if (!cam) cam = go; else { e = Math.min(1, dt * 3.4); cam.e = cam.e.map(function (v, n) { return v + (go.e[n] - v) * e; }); cam.t = cam.t.map(function (v, n) { return v + (go.t[n] - v) * e; }); cam.f += (go.f - cam.f) * e; }
  }

  /* ---------- lukisan ---------- */
  function m3(c, q) { return [c[0] * q, c[1] * q, c[2] * q]; }
  function drawMe(L, t) {   // tokoh milik anak sendiri (dibuat di Penjaga Angka atau Dream Builders)
    var a = st.me.act, w = (dist() + WZ - 2.6) * TH * E.aspect() - 1.1, p = { l: Math.sin(t * 1.8) * .08, r: -Math.sin(t * 1.8) * .08, joy: 1, t: t }, y = 0; if (!st.look || view === 'close' || E.aspect() < 1) return;
    if (a === 'cheer') { p.l = p.r = 2.7 + Math.sin(t * 12) * .3; p.o = .35; y = Math.abs(Math.sin(t * 6)) * .5; } else if (a === 'think') { p.r = 2.2; p.o = -.3; p.joy = 0; }
    A.human(L, G(null, -w, y, 2.6, .7, 0, 0, 1.25), st.look, p);
  }
  function paint() {
    var L = E.dy, Q = E.gs, S0 = A.STYLE.blok, t = st.t, dk = st.dark, k = 1 - dk * .6; L.n = 0; Q.n = 0; A.sky(L, 'blok', t); st.actors.forEach(function (a) { ACT[a.n].draw(L, a.D, a.m, a.k, t, Q); }); drawMe(L, t); if (painter) painter(L, t, Q);
    st.conf.forEach(function (o) { L.box(null, o.x, o.y, o.z, .17, .03, .24, o.c, .2, o.r, o.r * 1.3, o.r * .7); });
    rings.forEach(function (r) { var w = r.r * Math.sqrt(r.t); E.quad([r.x - w, r.y - w, r.z], [r.x + w, r.y - w, r.z], [r.x + w, r.y + w, r.z], [r.x - w, r.y + w, r.z], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], r.c, (1 - r.t) * .9); });
    var c = { e: cam.e, t: cam.t, f: cam.f, r: 0 }; if (shake > .01) { c.e = cam.e.map(function (v, n) { return v + Math.sin(t * (61 + n * 17)) * shake * .14; }); c.r = Math.sin(t * 47) * shake * .01; }
    E.render({ t: t, sun: S0.sun, sunC: m3(S0.sunC, 1 - dk * .75), skyA: m3(S0.skyA, k), gndA: m3(S0.gndA, k), top: m3(S0.top, 1 - dk * .8), hor: m3(S0.hor, 1 - dk * .72), low: m3(S0.low, 1 - dk * .72), star: 0, wat: S0.wat, fogD: S0.fogD, edge: S0.edge, soft: S0.soft, shR: 19, bloom: S0.bloom + dk * .3, tilt: 0, sat: S0.sat, pl: pl.p, pc: m3(pl.c, pl.k), lv: 1, lamp: 0, wave: 0, flash: flash, fade: 0, ch: shake * .6 }, c, ps);
  }
  var last = 0, acc = 0, cnt = 0;
  function loop(n) {
    requestAnimationFrame(loop); if (freeze) return; var real = (n - last) / 1000 || .016; last = n; sim(Math.min(.05, real)); paint();
    if (real > .12) return; acc += real; if (++cnt === 70) { var a = acc / cnt; if (a > .027 && E.quality() > .5) E.quality(E.quality() * .82); acc = cnt = 0; }
  }

  window.SSDunia = {
    WZ: WZ, st: st, ACT: ACT, R: R, P: P, burst: burst, dust: dust, ring: ring, after: after, hit: hit, firework: firework, confetti: confetti, calm: calm,
    init: function (canvas) { cv = canvas; try { E = new DB3D.Engine(cv); } catch (e) { console.error(e); } if (!E || !E.render) return false; A.build(E, 'blok'); cam = aim(); requestAnimationFrame(loop); return true; },
    actors: function (l) { st.actors = l.map(function (x) { var D = Object.assign({}, x[1]), a = { n: x[0], D: D, m: x[2] || 'on', k: 9 }; ACT[a.n].init(D); return a; }); },
    mode: function (m, i) { st.actors.forEach(function (a, n) { if ((i == null || i === n) && a.m !== m) { a.m = m; a.k = 0; } }); },
    clear: function () { later = []; rings = []; st.conf = []; }, view: function (v) { view = v; }, lift: function (v) { st.lift = v; }, flash: function (k) { flash = Math.max(flash, calm ? k * .4 : k); }, dark: function (k) { st.darkTo = k; },
    on: function (s, p) { stepper = s; painter = p; }, proj: proj, at: at, rowW: rowW, aspect: function () { return E.aspect(); },
    // alat uji: jalankan waktu tanpa menunggu layar
    step: function (s) { freeze = true; for (var x = 0; x < s; x += 1 / 30) sim(1 / 30); paint(); return { dy: E.dy.n, over: E.dy.over, ps: ps.length, err: E.gl.getError() }; }, freeze: function (v) { freeze = v; }
  };
})();
