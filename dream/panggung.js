/*
 * DREAM BUILDERS · PANGGUNG 3D
 * Menggambar goal, kota, tokoh, dan memutar adegan sinematik. Tidak tahu soal atau poin (itu urusan game.js).
 *   DBPanggung.init(canvas)            false kalau perangkat tidak punya WebGL2
 *   .setStyle(id) .setGoal(goal, {T, V, deco}) .setTown([{goal, n, V, deco}], pilih)
 *   .view('idle'|'job'|'show'|'hero'|'town'|'place', data)   sudut pandang; shift(x, y) menggeser pusat layar
 *   .film(k, selesai) .skip()          adegan ke-k (1..6); ketukan anak selama film menambah POWER (hanya efek)
 * Adegan sebuah goal: goal.film[k] = {n, id, fact, d, at, rare, cam: [[detik, mata xyz, sasaran xyz, sudut, 'cut'?]], ev: function (C) → [[detik, fungsi]]}
 */
(function () {
  'use strict';
  var A = DBAlat, S = DBSuara, col = A.col, ez = A.ez, cl = A.cl, G = A.G, E, cv, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = { style: 'blok', goal: null, T: [0, 0, 0, 0, 0, 0, 0], V: [0, 0, 0, 0, 0, 0, 0], deco: [], t: 0, tw: 0, lv: 1, hero: null, conf: [], town: null, crates: 0, crateT: 0 };
  var look = { skin: '#f3c79b', shirt: '#0ea5e9', trim: '#ffd34d', pants: '#1e3a8a', hair: '#3b2417', style: 'pendek', cap: '#ff7a1a', pack: '#ef4444' };
  var ps = [], rings = [], later = [], act = 0, ct = 0, fired = 0, evs = null, onEnd = null, onTap = null, taps = 0, shake = 0, flash = 0, slow = 1, slowTo = 1, freeze = false, envKey = '', onCard = null;
  var pl = { p: [0, 5, 4], c: [0, 0, 0], k: 0 }, orb = { a: 0, h: 0 }, view = { n: 'idle' }, cam = null, sh = { x: 0, y: 0, tx: 0, ty: 0 }, town = { a: 0, sel: 0 };

  /* ---------- partikel ---------- */
  function R(a, b) { return a + Math.random() * (b - a); }
  function rgb(c) { return typeof c === 'string' ? col(c) : c; }
  function P(o) { if (ps.length < 2400) ps.push({ x: o.x, y: o.y, z: o.z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g || 0, dr: o.dr || 0, s: o.s || .2, gs: o.gs || 0, l: o.l || 1, fo: o.fo, a: o.a == null ? 1 : o.a, c: rgb(o.c), k: o.k || 0, w: o.w }); }
  function burst(n, x, y, z, sp, c, o) {
    o = o || {}; c = rgb(c);
    for (var i = 0; i < n; i++) { var a = R(0, 6.283), b = Math.acos(R(-1, 1)), v = sp * (o.even ? R(.85, 1) : R(.25, 1)); P({ x: x, y: y, z: z, vx: Math.sin(b) * Math.cos(a) * v, vy: Math.cos(b) * v + (o.up || 0), vz: Math.sin(b) * Math.sin(a) * v, g: o.g || 0, dr: o.dr || 1, s: R(.6, 1.2) * (o.s || .3), gs: o.gs, l: R(.6, 1.1) * (o.l || 1), fo: o.fo, c: c, k: o.k || 0, a: o.a }); }
  }
  function dustC() { return st.style === 'neon' ? [.12, .1, .3] : [.9, .84, .74]; }
  function dust(x, z, n, w) { for (var i = 0; i < n; i++) { var a = R(0, 6.283); P({ x: x + Math.cos(a) * w * .5, y: .3, z: z + Math.sin(a) * w * .25, vx: Math.cos(a) * R(2, 6), vy: R(.4, 2.4), vz: Math.sin(a) * R(2, 5), dr: 2.4, s: R(.8, 2.2), gs: 1.4, l: R(.6, 1.3), a: .34, c: dustC(), k: 1 }); } }
  function bubble(x, y, z, s) { P({ x: x, y: y, z: z, vx: R(-.1, .1), vy: R(.9, 1.9), s: s || R(.06, .16), l: 6, fo: .1, c: [.8, 1, 1], k: 2, a: .9, w: 1 }); }
  function splash(x, z, g, y) {
    var i; y = y == null ? st.lv : y; for (i = 0; i < 40 * g; i++) { var a = R(0, 6.283), v = R(.6, 2.6); P({ x: x, y: y, z: z, vx: Math.cos(a) * v, vy: R(2, 7.5) * Math.sqrt(g), vz: Math.sin(a) * v, g: 11, s: R(.1, .3), l: R(.7, 1.3), c: [.75, .95, 1], k: i % 3 ? 2 : 1, a: .9 }); }
    if (st.lv > 1.1) for (i = 0; i < 26 * g; i++) bubble(x + R(-.4, .4), st.lv - R(.1, 1.4), z + R(-.4, .4), R(.06, .2));
  }
  function hit(k) { if (!calm) shake = Math.max(shake, k); }
  function light(p, c, k) { pl.p = p; pl.c = rgb(c); pl.k = k; }
  function ring(x, y, z, r, c) { rings.push({ x: x, y: y, z: z, r: r, t: 0, c: rgb(c) }); }
  function after(d, f) { later.push([st.t + d, f]); }
  function firework(x, y, z, n) {
    var c = A.STYLE[st.style].fire[n % 4]; P({ x: x, y: 1, z: z, vy: (y - 1) / .65, s: .7, l: .65, c: c, k: 3 }); S.fx('fire');
    after(.62, function () { burst(110, x, y, z, 9, c, { even: 1, g: 3.2, dr: 1.5, s: .55, l: 1.5, fo: .8 }); burst(36, x, y, z, 5, '#ffffff', { g: 2, dr: 1.5, s: .9, l: 1.1, k: 3 }); light([x, y, z + 4], c, 26); });
  }
  function confetti(n, o) { o = o || {}; for (var i = 0; i < n; i++) st.conf.push({ x: R(-11, 11) + (o.x || 0), y: R(11, 19), z: R(-2, 11) + (o.z || 0), v: R(1.4, 3), r: R(0, 6), w: R(2, 7), p: R(0, 6), c: ['#ff3b5c', '#ffd23f', '#4cc9f0', '#7cf29c', '#b388ff', '#ff9f43'][i % 6] }); }
  function hero(x, z, ry, a, y) { st.hero = { x: x, z: z, ry: ry || 0, act: a || 'idle', y: y || 0 }; }
  function home() { var h = st.goal && st.goal.home || [-5.6, 6.4, .5]; hero(h[0], h[1], h[2], 'idle'); }
  var C = { fx: function (n, at, x) { S.fx(n, at, x); }, burst: burst, dust: dust, bubble: bubble, splash: splash, hit: hit, light: light, ring: ring, after: after, firework: firework, confetti: confetti, hero: hero, flash: function (k) { flash = Math.max(flash, calm ? k * .4 : k); }, slow: function (k) { slowTo = k; }, P: P, R: R, st: st, S: function () { return st.town ? A.STYLE[st.style] : styleOf(st.goal); } };

  /* ---------- kamera ---------- */
  function wide() { return Math.min(2.1, Math.max(1, Math.pow(1.5 / E.aspect(), .85))); }   // layar tegak: kamera mundur
  function inTank(e) { return st.goal && st.goal.tank && Math.abs(e[0]) < 7 && Math.abs(e[2]) < 2.7 && e[1] > 1 && e[1] < 7.6; }
  function shot(f, t) {
    var K = f.cam, i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
    var a = K[i], b = K[i + 1], k = b[8] === 'cut' ? 0 : ez(a[0], b[0], t); if (t >= b[0]) { a = b; k = 0; }
    var v = []; for (i = 1; i < 8; i++) v.push(a[i] + (b[i] - a[i]) * k);
    var e = v.slice(0, 3), g = v.slice(3, 6), w = wide();
    if (!inTank(e)) e = e.map(function (q, n) { return n === 1 ? Math.max(.5, g[1] + (q - g[1]) * (1 + (w - 1) * .6)) : g[n] + (q - g[n]) * w; });
    return { e: e, t: g, f: v[6], r: 0 };
  }
  function aim() {   // sudut pandang di luar film
    var g = st.goal, w = wide(), n = view.n, sway = calm ? 0 : Math.sin(st.t * .12), h = st.hero || { x: 0, z: 6 }, a, r;
    if (n === 'town') { a = town.a + orb.a; return { e: [Math.sin(a) * (15 + 18 * w), 8 + orb.h + (w - 1) * 5, Math.cos(a) * (15 + 18 * w)], t: [Math.sin(a) * 12, 3, Math.cos(a) * 12], f: 40, r: 0 }; }
    if (n === 'hero') { a = orb.a + sway * .25; return { e: [h.x + Math.sin(a) * 5.6, 2.2, h.z + Math.cos(a) * 5.6], t: [h.x, 1.35, h.z], f: 38, r: 0 }; }
    if (n === 'job') { a = .32 + orb.a + sway * .12; r = 6.4 * Math.pow(w, .8); return { e: [h.x + 1.4 + Math.sin(a) * r, 2.7, h.z + Math.cos(a) * r], t: [h.x + 1.4, 1.5, h.z], f: 44, r: 0 }; }
    if (n === 'meja') { a = orb.a * .5 + sway * .1; r = 8.6 * Math.pow(w, .88); return { e: [Math.sin(a) * r, 2 + r * .24, 11 + Math.cos(a) * r], t: [0, 2.1, 11], f: 40, r: 0 }; }
    if (n === 'show') { a = orb.a; r = 6.8 * w; return { e: [Math.sin(a) * r, 2.9, 11 + Math.cos(a) * r], t: [0, 1.75, 11], f: 40, r: 0 }; }
    if (n === 'place') { var z = g.zone; return { e: [(z.x0 + z.x1) / 2 + orb.a * 6, z.y + 9 * w, (z.z0 + z.z1) / 2 + 12.5 * w], t: [(z.x0 + z.x1) / 2, z.y, (z.z0 + z.z1) / 2], f: 46, r: 0 }; }
    var done = st.T[6] > 900, q = g && g.cam || {}; a = orb.a + (q.a || 0) + sway * .3; r = (q.r || 19.5) * w * (done ? 1.42 : 1);
    return { e: [Math.sin(a) * r, Math.max(.8, (q.y || 5.4) + orb.h + (done ? 2.6 : 0)), Math.cos(a) * r], t: [0, (q.ty || 3) + (done ? 1.9 : 0), 0], f: 43, r: 0 };
  }

  /* ---------- waktu ---------- */
  function sim(dt) {
    var i, p, d, g = st.goal, S0 = A.STYLE[st.style]; slow += (slowTo - slow) * Math.min(1, dt * 8); d = dt * slow; st.t += d; st.tw += d;
    if (act) {
      var f = g.film[act]; ct += d; st.T[act] = Math.max(.0001, ct); while (fired < evs.length && evs[fired][0] <= ct) evs[fired++][1]();
      if (onCard && ct >= f.at) { onCard(f); onCard = null; }
      if (ct >= f.d) end();
    }
    for (i = later.length - 1; i >= 0; i--) if (later[i][0] <= st.t) later.splice(i, 1)[0][1]();
    st.lv = g && g.level && !st.town ? g.level(st.T) : 1;
    if (g && g.sim && !st.town) g.sim(dt, C, st);
    if (st.style === 'neon' && Math.random() < dt * 8) P({ x: R(-16, 16), y: R(.5, 4), z: R(-6, 12), vy: R(.2, .7), s: R(.1, .24), l: 4, fo: 2, c: S0.coral[Math.random() * 5 | 0], a: .8 });
    if (st.style === 'toy' && Math.random() < dt * 5) P({ x: R(-14, 14), y: R(2, 12), z: R(-4, 12), vx: .15, vy: R(-.1, .15), s: R(.06, .13), l: 5, fo: 2, c: [1, .86, .6], a: .55 });
    var au = { sakura: '#ff8fc0', es: '#9be7ff', petir: '#ffe14d', api: '#ff7a1a', bayangan: '#6d28d9', emas: '#ffd34d', galaksi: '#c084fc' }[look.aura], h = st.hero;
    if (au && h && Math.random() < dt * 26) { var an = R(0, 6.28); P({ x: h.x + Math.cos(an) * .8, y: .2 + (h.y || 0), z: h.z + Math.sin(an) * .8, vy: R(1, 2.4), s: R(.12, .34), l: 1.1, c: au, k: Math.random() < .3 ? 3 : 0 }); }
    for (i = ps.length - 1; i >= 0; i--) {
      p = ps[i]; p.l -= d; if (p.w && p.y > st.lv - .05) p.l = 0; if (p.l <= 0) { ps[i] = ps[ps.length - 1]; ps.pop(); continue; }
      var q = Math.max(0, 1 - p.dr * d); p.vx *= q; p.vy = p.vy * q - p.g * d; p.vz *= q; p.x += p.vx * d + (p.w ? Math.sin(st.t * 5 + i) * d * .25 : 0); p.y += p.vy * d; p.z += p.vz * d; p.s += p.gs * d;
    }
    for (i = st.conf.length - 1; i >= 0; i--) { p = st.conf[i]; if (p.y > .17) { p.y -= p.v * d; p.x += Math.sin(st.t * 2 + p.p) * d * .9; p.r += p.w * d; } else { p.y = .17; p.r = 0; } }
    for (i = rings.length - 1; i >= 0; i--) { rings[i].t += d * 1.5; if (rings[i].t > 1) rings.splice(i, 1); }
    shake *= Math.pow(.004, dt); flash *= Math.pow(.02, dt); pl.k *= Math.pow(.03, d); st.crateT = Math.min(st.crateT + dt, 9);
    var e = Math.min(1, dt * 5); sh.x += ((act ? 0 : sh.tx) - sh.x) * e; sh.y += ((act ? 0 : sh.ty) - sh.y) * e;
    var go = act ? shot(g.film[act], ct) : aim(); if (act && g.aim) g.aim(act, ct, go, st, wide());
    if (act || !cam) cam = go; else { e = Math.min(1, dt * (view.n === 'town' ? 5 : 3.6)); cam.e = cam.e.map(function (v, n) { return v + (go.e[n] - v) * e; }); cam.t = cam.t.map(function (v, n) { return v + (go.t[n] - v) * e; }); cam.f += (go.f - cam.f) * e; cam.r = 0; }
    if (view.n === 'town') { var ta = town.sel * 2 * Math.PI / Math.max(1, st.town ? st.town.length : 1), df = (ta - town.a + Math.PI * 3) % (Math.PI * 2) - Math.PI; town.a += df * Math.min(1, dt * 4); }
  }

  /* ---------- lukisan ---------- */
  // My Creation: nama dan warna pilihan anak. mine[goalId] = {name, trim, board}
  var MS = {}; function styleOf(g) { var o = g && st.mine && st.mine[g.id]; A.nama = o && o.name || ''; if (!o || !o.trim) return A.STYLE[st.style]; var k = st.style + o.trim; return MS[k] || (MS[k] = Object.assign({}, A.STYLE[st.style], { trim: o.trim, board: o.board })); }
  // warga di depan bangunan kota: {o: tokoh, ask: masih menunggu bantuan}
  function folkAt(i, t) { var f = st.folk[i], a = town.sel * 2 * Math.PI / Math.max(1, st.town.length), k = st.folk.slice(0, i).filter(function (q) { return !q.ask === !f.ask; }).length, off, r; if (f.ask) { off = [5.9, -5.9, 7.7][k % 3]; r = [12.4, 12.4, 11][k % 3]; } else { off = (k % 2 ? -1 : 1) * (5.3 + (k >> 1) * 1.5); r = 9.4 + Math.sin(t * .3 + k * 1.9) * 2; } return { x: Math.sin(a) * r + Math.cos(a) * off, z: Math.cos(a) * r - Math.sin(a) * off, ry: f.ask ? a : a + (Math.cos(t * .3 + k * 1.9) > 0 ? 0 : 3.14) }; }
  function drawFolk(L, t) { (st.folk || []).forEach(function (f, i) { var p = folkAt(i, t), y = .02 + (f.ask ? Math.abs(Math.sin(t * 3 + i)) * .14 : 0), g = G(null, p.x, y, p.z, p.ry, 0, 0, .92); A.human(L, g, f.o, f.ask ? { r: 2.7 + Math.sin(t * 7 + i) * .4, l: 0, o: .2, joy: 1, t: t } : { walk: Math.sin(t * 8 + i) * .5, l: Math.sin(t * 8 + i) * .4, r: -Math.sin(t * 8 + i) * .4, joy: 1, t: t }); if (f.ask) { L.box(g, 0, 3.5, 0, .9, 1.1, .3, '#ffffff', .3); L.box(g, 0, 2.9, 0, .24, .24, .24, '#ffffff', .3, 0, 0, .78); L.box(g, 0, 3.62, .17, .17, .5, .08, '#ff3b5c', .3); L.box(g, 0, 3.2, .17, .17, .17, .08, '#ff3b5c', .3); } }); }
  function m3(c, q) { return [c[0] * q, c[1] * q, c[2] * q]; }
  function beam(a, b, w1, w2, c, al) {   // pita cahaya yang selalu menghadap kamera
    var eye = cam.e, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [eye[0] - a[0], eye[1] - a[1], eye[2] - a[2]], n = [d[1] * v[2] - d[2] * v[1], d[2] * v[0] - d[0] * v[2], d[0] * v[1] - d[1] * v[0]], l = Math.hypot(n[0], n[1], n[2]) || 1;
    function o(p, w) { return [p[0] + n[0] / l * w, p[1] + n[1] / l * w, p[2] + n[2] / l * w]; }
    E.quad(o(a, -w1), o(a, w1), o(b, w2), o(b, -w2), [[-1, 0, 0], [1, 0, 0], [1, 1, 0], [-1, 1, 0]], rgb(c), al);
  }
  function pose(h, t) {
    var p = { l: Math.sin(t * 1.8) * .08, r: -Math.sin(t * 1.8) * .08, hx: 0, joy: 1, t: t }, a = h.act;
    if (a === 'lift') { p.r = 2.8; p.l = .2; } else if (a === 'cheer') { p.l = p.r = 2.7 + Math.sin(t * 12) * .3; p.o = .35; } else if (a === 'look') { p.hx = -.35; p.r = 2.3; } else if (a === 'point') p.r = 1.7;
    else if (a === 'work') { p.r = 1.5 + Math.sin(t * 9) * .7; p.l = .5; p.hx = .18; p.tool = 1; } else if (a === 'walk') { p.walk = Math.sin(t * 11) * .6; p.l = Math.sin(t * 11) * .5; p.r = -p.l; } else if (a === 'sad') { p.hx = .4; p.joy = 0; } else if (a === 'think') { p.r = 2.2; p.o = -.3; p.hx = -.1; p.joy = 0; }
    return p;
  }
  function drawHero(L, t) { var h = st.hero; if (!h || h.hide) return; A.human(L, G(null, h.x, .14 + (h.y || 0) + (h.act === 'cheer' ? Math.abs(Math.sin(t * 6)) * .5 : 0), h.z, h.ry, 0, h.rz || 0, 1.05), look, pose(h, t)); }
  function decoIn(L, g, list, S0, t) { list.forEach(function (d, i) { var it = g.deco.filter(function (x) { return x.id === d.id; })[0]; if (it) it.draw(L, G(null, d.x, g.zone.y, d.z, d.r || 0, 0, 0, d.s || 1), S0, t + i); }); }
  function sign(L, S0, g, i, n) {   // kavling yang belum dibangun
    var c = g.color; L.box(null, 0, .35, 0, 15.6, .3, 10, st.style === 'neon' ? '#2c2570' : '#d8b98a'); for (var k = 0; k < 4; k++) { L.box(null, k % 2 ? 7.4 : -7.4, 1, k > 1 ? 4.6 : -4.6, .3, 1.4, .3, S0.frame); L.box(null, k % 2 ? 7.4 : -7.4, 1.8, k > 1 ? 4.6 : -4.6, .5, .3, .5, S0.trim, S0.glow); }
    L.box(null, 0, 1.5, 3.8, .5, 2.6, .4, S0.wood); L.box(null, 0, 4.2, 3.8, 9, 3.4, .5, c); L.box(null, 0, 4.2, 3.7, 9.6, 4, .4, '#ffffff'); A.text(L, null, g.tag, 0, 4.2, 4.2, Math.min(.24, 8 / A.textW(g.tag)), '#ffffff', .2);
  }
  var GND = { blok: ['#4fb547', '#45a83f', '#d9c79c', '#1c8fd0'], neon: ['#1f1a52', '#1a1547', '#34307a', '#0b0a2c'], toy: ['#ffd9d2', '#fff1e2', '#ffe08a', '#a9dcec'] };
  function buildTown() {   // pulau kota: semua goal dalam bentuk kecil, yang dipilih digambar hidup di daftar bergerak
    var L = E.st, i, x, z, r, c = GND[st.style], S0 = A.STYLE[st.style], n = st.town.length; L.n = 0; E.gs.n = 0;
    for (x = -84; x <= 84; x += 12) for (z = -84; z <= 84; z += 12) L.box(null, x, -2.3 + A.rnd(x + z * 5) * .14, z, 12, 1, 12, c[3]);
    for (x = -24; x <= 24; x += 2) for (z = -24; z <= 24; z += 2) { r = Math.hypot(x, z); if (r > 24) continue; var rd = r < 6.5, k = A.rnd(x * 3.3 + z); L.box(null, x, -.55 + (rd ? .1 : k * .1), z, 2, .9, 2, rd ? c[2] : k > .5 ? c[0] : c[1]); }
    for (i = 0; i < 12; i++) L.box(null, Math.cos(i * .524) * 2.4, .5, Math.sin(i * .524) * 2.4, 1.3, .6, .5, S0.frame, 0, -i * .524 + Math.PI / 2); L.box(null, 0, .4, 0, 4, .3, 4, '#5cc8f2', .2); L.box(null, 0, 1.2, 0, .8, 1.8, .8, S0.frame); L.box(null, 0, 2.2, 0, 1.8, .3, 1.8, S0.frame); L.box(null, 0, 2.7, 0, .5, .8, .5, S0.trim, S0.glow);
    if (st.style !== 'neon') for (i = 0; i < n * 2; i++) { var a = ((i >> 1) * 2 + 1) * Math.PI / n + (i % 2 ? .15 : -.15); A.tree(L, Math.sin(a) * (i % 2 ? 19 : 21), Math.cos(a) * (i % 2 ? 19 : 21), .9 + A.rnd(i) * .4, st.style === 'toy' ? '#93ddc0' : '#39a845', st.style === 'toy' ? '#b5ead3' : '#4fc25a'); }
    st.town.forEach(function (o, i) { if (i !== town.sel) plot(L, E.gs, o, i, 0); }); st.gsN = E.gs.n; E.touch();
  }
  function plot(L, Q, o, i, t) {
    var a = i * 2 * Math.PI / st.town.length, S0 = styleOf(o.goal); L.root = Q.root = G(null, Math.sin(a) * 14, .02, Math.cos(a) * 14, a, 0, 0, .56);
    if (!o.n) sign(L, S0, o.goal); else { var T = [0], k; for (k = 1; k <= 6; k++) T.push(k <= o.n ? 999 : 0); o.goal.draw(L, Q, { T: T, V: o.V, t: t, tw: t, style: st.style, lv: o.n > 1 ? 6.95 : 1, town: true }, S0); if (o.deco) decoIn(L, o.goal, o.deco, S0, t); }
    L.root = Q.root = null;
  }
  function paint() {
    var g = st.goal, S0 = st.town ? A.STYLE[st.style] : styleOf(g), L = E.dy, Q = E.gs, T = st.T, t = st.t, i, dk = 0, lamp = 0, o;
    var key = st.town ? 'town' + st.style + town.sel + st.townV : (g && g.envKey ? g.envKey(T) : '') + '/' + st.style;
    if (key !== envKey) { envKey = key; if (st.town) buildTown(); else if (g && g.buildEnv && g.envKey(T)) g.buildEnv(E, st.style); else A.build(E, st.style); }
    L.n = 0; Q.n = st.town ? st.gsN : 0; var space = !st.town && g && g.space ? g.space(T) : 0;
    if (space < 1) A.sky(L, st.style, t);
    if (st.town) { plot(L, Q, st.town[town.sel], town.sel, t); drawFolk(L, t); }
    else if (g) {
      st.guests = view.n === 'idle' || !!act; if (!T[1] && !g.bare) sign(L, S0, g); g.draw(L, Q, st, S0, C); if (!act || act === 6 || g.tank) decoIn(L, g, st.deco, S0, t);   // hiasan tidak boleh menutupi adegan
      if (g.beams) g.beams(beam, st, S0, act);
      if (g.dark) dk = g.dark(T, act); if (g.lamp) lamp = g.lamp(T, dk);
      if (T[6] > 3.6) { dk = Math.max(dk, (st.style === 'blok' ? .74 : .4) * ez(3.6, 4.6, T[6]) * (view.n === 'place' ? .3 : 1)); if (!space) for (i = 0; i < 4; i++) { var a = Math.sin(t * (.7 + i * .13) + i * 2) * .5, x = [-13, -10, 10, 13][i]; beam([x, .4, -5], [x + Math.sin(a) * 26, 26, -8 + Math.cos(i + t * .4) * 4], .3, 3, S0.fire[i], .26 * ez(3.8, 4.8, T[6])); } }
    }
    if (view.n === 'show' && view.draw) { L.box(null, 0, .3, 11, 3.4, .5, 3.4, S0.frame); L.box(null, 0, .62, 11, 3, .16, 3, S0.trim, S0.glow); view.draw(L, G(null, 0, .7, 11, t * .7, 0, 0, view.s || 1), S0, t); if (Math.random() < .12) P({ x: R(-1.6, 1.6), y: R(.8, 3.4), z: 11 + R(-1.2, 1.2), vy: .4, s: R(.2, .5), l: .8, c: '#fff2b8', k: 3 }); }
    if (view.n === 'meja' && view.draw) view.draw(L, Q, G(null, 0, 0, 11), S0, t);
    if (view.n === 'place' && view.ghost) { o = view.ghost; var it = g.deco.filter(function (q) { return q.id === o.id; })[0]; L.box(null, o.x, g.zone.y + .03, o.z, 1.5, .06, 1.5, '#ffe14d', .9); it.draw(L, G(null, o.x, g.zone.y + .12 + Math.sin(t * 5) * .06, o.z, o.r, 0, 0, o.s || 1), S0, t); }
    if (!st.town && view.n !== 'show' && view.n !== 'place') drawHero(L, t);
    if (view.n === 'job' && st.hero) { for (i = 0; i < st.crates; i++) { var ky = i === st.crates - 1 ? Math.pow(1 - cl(st.crateT / .4), 2) * 6 : 0, cx = st.hero.x + 1.7 + (i % 3) * .86 - (i > 2 ? -.43 : 0), cy = .5 + (i > 2 ? .84 : 0); L.box(null, cx, cy + ky, st.hero.z - .5, .8, .8, .8, S0.wood); L.box(null, cx, cy + ky, st.hero.z - .5, .84, .16, .84, S0.trim, S0.glow); } if (view.client) A.human(L, G(null, st.hero.x + 2.9, .14, st.hero.z - .5, -.75, 0, 0, 1), view.client, { r: 1.2 + Math.sin(t * 3) * .3, l: 0, joy: 1 }); }
    for (i = 0; i < st.conf.length; i++) { o = st.conf[i]; L.box(null, o.x, o.y, o.z, .17, .03, .24, o.c, .12 + S0.glow * .5, o.r, o.r * 1.3, o.r * .7); }
    rings.forEach(function (r) { var w = r.r * Math.sqrt(r.t); E.quad([r.x - w, r.y, r.z - w], [r.x + w, r.y, r.z - w], [r.x + w, r.y, r.z + w], [r.x - w, r.y, r.z + w], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], r.c, (1 - r.t) * .8); });
    var c = { e: cam.e, t: cam.t, f: cam.f, r: cam.r, ox: sh.x, oy: sh.y }; if (shake > .01) { c.e = cam.e.map(function (v, n) { return v + Math.sin(t * (61 + n * 17)) * shake * .16; }); c.r = Math.sin(t * 47) * shake * .012; }
    var k = 1 - dk * .86, sp = space, nt = [.004, .006, .02]; function mixC(a, b) { return [0, 1, 2].map(function (n) { return a[n] + (b[n] - a[n]) * sp; }); }
    var glow = g && g.glow && !st.town && pl.k < .6 ? g.glow(T, t) : null;
    E.render({
      t: t, sun: S0.sun, sunC: m3(mixC(S0.sunC, [1.6, 1.52, 1.36]), 1 - dk * .95), skyA: m3(mixC(S0.skyA, [.16, .2, .34]), k), gndA: m3(mixC(S0.gndA, [.1, .16, .3]), k), top: m3(mixC(S0.top, nt), 1 - dk * .93), hor: m3(mixC(S0.hor, nt), 1 - dk * .88), low: m3(mixC(S0.low, nt), 1 - dk * .88),
      star: Math.max(S0.star, sp, dk > .5 ? (dk - .5) * 1.4 : 0), wat: g && g.wat && !st.town ? g.wat(st.V, S0) : S0.wat, fogD: S0.fogD * (1 - sp) * (st.town ? .5 : 1), edge: S0.edge, soft: S0.soft, shR: st.town ? 27 : view.n === 'idle' || act ? 19 : 17, bloom: S0.bloom + dk * .5 + sp * .2, tilt: S0.tilt * (view.n === 'place' ? .3 : 1), sat: S0.sat, pl: glow ? glow.p : pl.p, pc: glow ? m3(col(glow.c), glow.k) : m3(pl.c, pl.k), lv: st.lv,
      lamp: lamp, wave: g && g.tank && T[2] > 0 && T[2] < 900 ? 1.9 : 1, flash: flash, fade: 0, ch: shake
    }, c, ps);
  }

  /* ---------- film ---------- */
  function film(k, done, card) {
    var g = st.goal, f = g.film[k]; for (var i = 1; i <= 6; i++) st.T[i] = i < k ? 999 : 0; if (k < 6) st.conf = []; ps.length = 0; later = [];
    act = k; ct = 0; fired = 0; taps = 0; slow = slowTo = 1; onEnd = done; onCard = card; st.tw = 0; evs = f.ev(C).slice().sort(function (a, b) { return a[0] - b[0]; }); S.layers = k + 1;
  }
  function end() { var f = onEnd; st.T[act] = 999; act = 0; slow = slowTo = 1; onEnd = onCard = null; home(); if (f) f(); }

  var last = 0, acc = 0, cnt = 0;
  function loop(n) {
    requestAnimationFrame(loop); if (freeze) return; var real = (n - last) / 1000 || .016, dt = Math.min(.05, real); last = n; sim(dt); paint();
    if (real > .12) return; acc += real; if (++cnt === 70) { var a = acc / cnt; if (a > .027 && E.quality() > .5) E.quality(E.quality() * .82); window.DBfps = Math.round(1 / a); acc = cnt = 0; }   // perangkat berat: mutu turun sendiri
  }

  /* ---------- sentuhan ---------- */
  function ray(x, y) {
    var c = cam, f = [c.t[0] - c.e[0], c.t[1] - c.e[1], c.t[2] - c.e[2]], l = Math.hypot(f[0], f[1], f[2]); f = m3(f, 1 / l); var rl = Math.hypot(f[0], f[2]) || 1, rx = [-f[2] / rl, 0, f[0] / rl], uy = [-rx[2] * f[1], rx[2] * f[0] - rx[0] * f[2], rx[0] * f[1]], th = Math.tan(c.f * Math.PI / 360), r = cv.getBoundingClientRect(), nx = ((x - r.left) / r.width * 2 - 1 - sh.x) * th * E.aspect(), ny = (1 - (y - r.top) / r.height * 2 - sh.y) * th;
    return { d: [0, 1, 2].map(function (n) { return f[n] + rx[n] * nx + uy[n] * ny; }), l: l };
  }
  function floorAt(x, y, h) { var r = ray(x, y), k = (h - cam.e[1]) / r.d[1]; return k > 0 ? [cam.e[0] + r.d[0] * k, cam.e[2] + r.d[2] * k] : null; }
  function move(x, y) { var z = st.goal.zone, p = floorAt(x, y, z.y), o = view.ghost; if (!p || !o) return; o.x = Math.max(z.x0, Math.min(z.x1, p[0])); o.z = Math.max(z.z0, Math.min(z.z1, p[1])); }
  function touch() {
    var dr = null;
    cv.addEventListener('pointerdown', function (e) {
      dr = { x: e.clientX, y: e.clientY, a: orb.a, h: orb.h }; if (view.n === 'place') return move(e.clientX, e.clientY); if (!act) return;
      taps++; S.fx('tap', 0, taps); if (onTap) onTap(taps); var r = ray(e.clientX, e.clientY), q = Math.min(3.5, r.l * .5); burst(taps >= 30 ? 34 : 18, cam.e[0] + r.d[0] * q, cam.e[1] + r.d[1] * q, cam.e[2] + r.d[2] * q, 2.4, A.STYLE[st.style].fire[taps % 4], { dr: 2, s: .2, l: .7, k: taps % 2 ? 3 : 0 });
    });
    addEventListener('pointermove', function (e) { if (!dr || act) return; if (view.n === 'place') return move(e.clientX, e.clientY); orb.a = dr.a - (e.clientX - dr.x) * .006; if (view.n === 'idle' || view.n === 'town') orb.h = Math.max(-3.4, Math.min(8, dr.h + (e.clientY - dr.y) * .03)); });
    addEventListener('pointerup', function (e) { if (dr && view.n === 'town' && Math.abs(e.clientX - dr.x) > 60 && M.onSwipe) { M.onSwipe(e.clientX < dr.x ? 1 : -1); } else if (dr && view.n === 'town' && Math.hypot(e.clientX - dr.x, e.clientY - dr.y) < 12 && M.onFolk && st.folk) { var q = floorAt(e.clientX, e.clientY, 1.4), hit = q ? st.folk.findIndex(function (f, i) { var p = folkAt(i, st.t); return f.ask && Math.hypot(p.x - q[0], p.z - q[1]) < 2.4; }) : -1; if (hit >= 0) M.onFolk(st.folk[hit]); } if (view.n === 'town') orb.a = 0; dr = null; }); addEventListener('pointercancel', function () { dr = null; });
  }

  var M = window.DBPanggung = {
    init: function (canvas) { cv = canvas; try { E = new DB3D.Engine(cv); } catch (e) { console.error(e); } if (!E || !E.render) return false; cam = null; M.E = E; touch(); requestAnimationFrame(loop); return true; },
    st: st, C: C, look: look, setLook: function (o) { Object.keys(look).forEach(function (k) { delete look[k]; }); Object.assign(look, o); },
    setStyle: function (id) { st.style = id; document.documentElement.dataset.gaya = id; ps.length = 0; },
    setGoal: function (g, o) { st.town = null; st.goal = g; for (var i = 1; i <= 6; i++) { st.T[i] = i <= o.n ? 999 : 0; st.V[i] = o.V[i] || 0; } st.deco = o.deco || []; st.conf = []; ps.length = 0; st.tw = st.t; orb.a = orb.h = 0; S.layers = Math.max(2, o.n + 1); home(); },
    setTown: function (l, sel) { st.town = l; st.townV = (st.townV || 0) + 1; town.sel = sel || 0; town.a = town.sel * 2 * Math.PI / l.length; st.hero = null; st.conf = []; ps.length = 0; orb.a = orb.h = 0; M.view('town'); cam = null; },
    pickTown: function (i) { town.sel = i; orb.a = 0; },
    view: function (n, o) { view = Object.assign({ n: n }, o || {}); if (n !== 'idle') orb.a = orb.h = 0; }, get now() { return view; }, cut: function () { cam = null; },
    shift: function (x, y) { sh.tx = x; sh.ty = y; }, home: home, hero: hero,
    crate: function (n) { st.crates = n; st.crateT = 0; },
    photo: function () { var v = view; view = { n: 'idle' }; sh.x = sh.y = 0; cam = null; sim(.001); paint(); view = v; return cv; },   // gambar harus disalin langsung, sebelum layar berikutnya
    film: film, skip: function () { if (act) end(); }, get acting() { return act; }, onTap: function (f) { onTap = f; },
    // alat uji
    freeze: function (v) { freeze = v; }, run: function (dt) { sim(dt); paint(); return act; }, step: function (s) { freeze = true; for (var x = 0; x < s; x += 1 / 40) sim(1 / 40); paint(); return M.count(); },
    count: function () { return { st: E.st.n, dy: E.dy.n, over: E.dy.over + E.st.over, gs: E.gs.n, ps: ps.length, q: E.quality(), err: E.gl.getError() }; },
    bench: function (n) { var gl = E.gl, px = new Uint8Array(4), t; gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); t = performance.now(); for (var i = 0; i < n; i++) { paint(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return +((performance.now() - t) / n).toFixed(1); }
  };
})();
