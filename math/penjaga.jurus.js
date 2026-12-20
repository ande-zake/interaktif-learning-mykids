/*
 * ULTIMATE SKILLS · jurus sinematik (dipakai Penjaga Waktu dan Penjaga Angka)
 * Alur setiap jurus (ms): 0 mengumpulkan tenaga, kamera mendekat, nama jurus muncul → 1050 serangan → 1800 kena → 2900 selesai.
 *   PWJurus.play(arena, me, foe, {move, name, tier, color, foeColors, kill}) → {hit, end, gone, ult: true}
 * Efek digambar di dua kanvas di dalam .cam: satu di belakang tokoh, satu di depannya. Suara: penjaga.suara.js (waktunya sama).
 * Jurus baru: tambah satu entri di M (warna + back/front/start) dan satu resep suara.
 */
(function () {
  'use strict';
  var S0 = 1050, HIT = 1800, END = 2900, PI = Math.PI, TAU = PI * 2;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function prog(t, a, b) { return clamp((t - a) / (b - a)); }
  function outC(k) { return 1 - Math.pow(1 - k, 3); }
  function inC(k) { return k * k * k; }
  function smooth(k) { return k * k * (3 - 2 * k); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rep(n, f) { for (var i = 0; i < n; i++) f(i); }
  function noise(i) { var x = Math.sin(i * 127.1) * 43758.5; return x - Math.floor(x); }   // acak yang tetap

  var GL = {};
  function glowImg(c) {   // bola cahaya, digambar sekali per warna
    if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    if (GL[c]) return GL[c];
    var v = document.createElement('canvas'); v.width = v.height = 64; var x = v.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, '#fff'); g.addColorStop(0.18, c); g.addColorStop(1, c + '00'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return GL[c] = v;
  }

  /* ---------- alat gambar ---------- */
  function Pen(c) { this.c = c; }
  Pen.prototype = {
    glow: function (x, y, r, col, a) { var c = this.c; if (a <= 0 || r <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, a); c.drawImage(glowImg(col), x - r, y - r, r * 2, r * 2); c.restore(); },
    box: function (x, y, w, h, col, a, rot) { var c = this.c; c.save(); c.globalAlpha = a == null ? 1 : clamp(a); c.translate(x, y); if (rot) c.rotate(rot); c.fillStyle = col; c.fillRect(-w / 2, -h / 2, w, h); c.restore(); },
    poly: function (pts, col, a) { var c = this.c; c.save(); c.globalAlpha = a == null ? 1 : clamp(a); c.fillStyle = col; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); c.restore(); },
    ring: function (x, y, r, w, col, a, sq) { if (a <= 0 || r <= 0) return; var c = this.c; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = clamp(a); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, r, r * (sq || 1), 0, 0, TAU); c.stroke(); c.restore(); },
    // garis tebasan: tipis di ujung, tebal di tengah
    cut: function (x, y, len, rot, w, col, a) {
      if (a <= 0) return; var c = this.c; c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(rot); c.globalAlpha = clamp(a);
      [[1, col, 1], [0.45, '#FFFFFF', 0.92]].forEach(function (k) { c.fillStyle = k[1]; c.beginPath(); c.moveTo(-len * k[2], 0); c.lineTo(0, -w * k[0]); c.lineTo(len * k[2], 0); c.lineTo(0, w * k[0]); c.closePath(); c.fill(); }); c.restore();
    },
    moon: function (x, y, r, rot, col, a) {   // bulan sabit angin
      if (a <= 0) return; var c = this.c; c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(rot);
      [[1, col, 0.8], [0.9, '#FFFFFF', 0.95]].forEach(function (k, i) { c.globalAlpha = clamp(a * k[2]); c.fillStyle = k[1]; c.beginPath(); c.arc(0, 0, r, -1.25, 1.25); c.arc(-r * (i ? 0.16 : 0.42), 0, r * (i ? 1.02 : 1.06), 1.08, -1.08, true); c.closePath(); c.fill(); }); c.restore();
    },
    bolt: function (x1, y1, x2, y2, amp, w, col, a, seed) {
      var c = this.c, n = 11, p = [[x1, y1]], i; for (i = 1; i < n; i++) p.push([lerp(x1, x2, i / n) + (noise(seed * 31 + i) - 0.5) * amp, lerp(y1, y2, i / n) + (noise(seed * 17 + i * 3) - 0.5) * amp * 0.3]); p.push([x2, y2]);
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineJoin = 'miter';
      [[w * 3.2, col, 0.28], [w * 1.5, col, 0.8], [w * 0.6, '#FFFFFF', 1]].forEach(function (k) { c.globalAlpha = clamp(a * k[2]); c.strokeStyle = k[1]; c.lineWidth = k[0]; c.beginPath(); p.forEach(function (q, j) { if (j) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); }); c.restore();
      return p;
    },
    sword: function (x, y, s, rot, col, a) { var c = this.c; c.save(); c.globalAlpha = clamp(a); c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(-s * 0.09, -s * 0.16); c.lineTo(-s * 0.09, -s * 0.78); c.lineTo(s * 0.09, -s * 0.78); c.lineTo(s * 0.09, -s * 0.16); c.fill(); c.fillStyle = '#FFFFFF'; c.fillRect(-s * 0.025, -s * 0.76, s * 0.05, s * 0.6); c.fillStyle = '#FBBF24'; c.fillRect(-s * 0.2, -s * 0.84, s * 0.4, s * 0.07); c.fillStyle = '#1E293B'; c.fillRect(-s * 0.04, -s, s * 0.08, s * 0.17); c.restore(); }
  };

  /* ---------- pertunjukan: waktu, partikel, dan posisi ---------- */
  function Show(box, me, foe, grow, o) {
    var s = this, H = s.H = box.clientHeight + grow, W = s.W = box.clientWidth, dpr = Math.min(1.5, window.devicePixelRatio || 1);
    s.hx = me.offsetLeft + me.offsetWidth / 2; s.fx = foe.offsetLeft + foe.offsetWidth / 2; s.u = foe.offsetHeight * 0.5; s.gy = me.offsetTop + grow + me.offsetHeight * 0.92; s.fy = foe.offsetTop + grow + foe.offsetHeight * 0.52;
    s.hy = s.gy - s.u * 0.95; s.tx = s.hx + s.u * 0.16; s.ty = s.gy - s.u * 2.05; s.o = o; s.parts = []; s.ev = []; s.t = 0;
    function layer(z) { var v = document.createElement('canvas'); v.className = 'ult-cv'; v.width = Math.round(W * dpr); v.height = Math.round(H * dpr); v.style.cssText = 'width:' + W + 'px;height:' + H + 'px;z-index:' + z; var c = v.getContext('2d'); c.scale(dpr, dpr); return { v: v, c: c, pen: new Pen(c) }; }
    s.B = layer(0); s.F = layer(3);
  }
  Show.prototype = {
    at: function (t, fn) { this.ev.push([t, fn]); },
    every: function (a, b, step, fn) { for (var t = a, i = 0; t <= b; t += step, i++) (function (j) { this.at(t, function () { fn(j); }); }).call(this, i); },
    add: function (p) { if (this.parts.length < 420) this.parts.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, g: 0, drag: 0.98, life: 700, age: 0, s: 8, col: '#fff', k: 'sq', rot: Math.random() * 6, spin: rnd(-0.2, 0.2) }, p)); },
    burst: function (x, y, n, pow, cols, o) { var s = this; rep(n, function (i) { var a = i / n * TAU + rnd(-0.3, 0.3), v = pow * rnd(0.35, 1.1); s.add(Object.assign({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.85, g: 0.16, s: rnd(5, 13), col: pick(cols), life: rnd(450, 1000) }, o)); }); },
    step: function (dt) {
      var f = dt / 16.7, P = this.parts, B = this.B, F = this.F;
      for (var i = P.length - 1; i >= 0; i--) {
        var p = P[i]; p.age += dt; if (p.age >= p.life) { P.splice(i, 1); continue; }
        if (p.to) { var k = inC(p.age / p.life); p.x = lerp(p.x0, p.to[0], k); p.y = lerp(p.y0, p.to[1], k); }
        else { p.vx *= Math.pow(p.drag, f); p.vy = p.vy * Math.pow(p.drag, f) + p.g * f; p.x += p.vx * f; p.y += p.vy * f; }
        p.rot += p.spin * f;
        var q = p.age / p.life, a = Math.min(1, q * 8) * (q > 0.6 ? (1 - q) / 0.4 : 1), L = p.back ? B : F, pen = L.pen;
        if (p.k === 'glow') pen.glow(p.x, p.y, p.s * (p.grow ? 1 + q * p.grow : 1 - q * 0.5), p.col, a * (p.a || 1));
        else if (p.k === 'line') { L.c.save(); L.c.globalCompositeOperation = 'lighter'; L.c.globalAlpha = a; L.c.strokeStyle = p.col; L.c.lineWidth = p.s; L.c.beginPath(); L.c.moveTo(p.x, p.y); L.c.lineTo(p.x - p.vx * 3.2, p.y - p.vy * 3.2); L.c.stroke(); L.c.restore(); }
        else if (p.k === 'shard') pen.poly([0, 2.2, 4].map(function (z) { return [p.x + Math.cos(p.rot + z) * p.s, p.y + Math.sin(p.rot + z) * p.s]; }), p.col, a);
        else if (p.k === 'petal') { L.c.save(); L.c.globalAlpha = a; L.c.translate(p.x, p.y); L.c.rotate(p.rot); L.c.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(p.rot * 1.7))); L.c.fillStyle = p.col; L.c.beginPath(); L.c.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, TAU); L.c.fill(); L.c.restore(); }
        else { if (p.hot) pen.glow(p.x, p.y, p.s * 2, p.hot, a * 0.7); pen.box(p.x, p.y, p.s * (1 - q * 0.6), p.s * (1 - q * 0.6), p.col, a, p.rot); }
      }
    }
  };

  /* ---------- jurus ---------- */
  var FIRE = ['#FDE047', '#FB923C', '#EF4444', '#FFF7ED'];
  function speed(s, t, a, b, col) {   // garis kecepatan mendatar di belakang tokoh
    if (t < a || t > b) return; var c = s.B.c; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = col;
    rep(20, function (i) { var w = s.W * (0.15 + noise(i) * 0.4), x = ((noise(i + 40) * s.W * 2 + t * (1.6 + noise(i + 9) * 2)) % (s.W * 1.8)) - s.W * 0.5; c.globalAlpha = 0.1 + noise(i + 3) * 0.28; c.fillRect(x, noise(i + 77) * s.H, w, 1.5 + noise(i + 5) * 3); }); c.restore();
  }
  function path3(s, k) {   // lintasan naga: naik dari pendekar, melingkar di langit, menukik ke lawan
    var a = [s.tx, s.ty], b = [s.W * 0.1, s.H * 0.12], c = [s.W * 1.02, s.H * 0.1], d = [s.fx, s.fy], m = 1 - k, w = Math.sin(k * 15) * s.u * 0.2 * (1 - k);
    return [m * m * m * a[0] + 3 * m * m * k * b[0] + 3 * m * k * k * c[0] + k * k * k * d[0], m * m * m * a[1] + 3 * m * m * k * b[1] + 3 * m * k * k * c[1] + k * k * k * d[1] + w];
  }
  var M = {
    angin: { col: ['#67E8F9', '#22D3EE', '#A7F3D0'], sky: '#083344',
      start: function (s) { s.every(S0, HIT + 300, 22, function () { s.add({ x: rnd(-20, s.W * 0.5), y: rnd(s.H * 0.15, s.gy), vx: rnd(14, 24), vy: rnd(-2, 1), k: 'line', s: rnd(1.5, 4), col: pick(this.col), life: 380, drag: 1 }); }.bind(this)); },
      back: function (s, t) { speed(s, t, S0, HIT + 350, '#A5F3FC'); },
      front: function (s, t, p) {
        rep(3, function (i) { var k = prog(t, S0 + i * 190, S0 + i * 190 + 360); if (k > 0 && k < 1) { var x = lerp(s.hx, s.fx, smooth(k)), r = s.u * (0.75 + i * 0.28) * (0.7 + k * 0.5); rep(4, function (j) { p.moon(x - j * s.u * 0.2, s.hy - i * 6, r * (1 - j * 0.07), (i - 1) * 0.32, '#22D3EE', (1 - j * 0.26) * Math.min(1, (1 - k) * 4)); }); } });
        rep(5, function (i) { var k = prog(t, HIT - 40 + i * 45, HIT + 420 + i * 45); if (k > 0 && k < 1) p.cut(s.fx, s.fy, s.u * 1.9 * outC(k), [0.5, -0.7, 1.4, -0.1, 2.5][i], s.u * 0.12 * (1 - k), '#22D3EE', 1 - k); });
      } },
    hujan: { col: ['#93C5FD', '#3B82F6', '#F8FAFC'], sky: '#0B1B4D',
      start: function (s) { var me = this; me.sw = []; rep(24, function (i) { var d = 1180 + i * 30; me.sw.push({ t: d, x: s.fx + (noise(i + 2) - 0.5) * s.u * 3.1, r: (noise(i + 8) - 0.5) * 0.34, z: 0.75 + noise(i + 5) * 0.65 }); s.at(d + 230, function () { var q = me.sw[i]; s.burst(q.x, s.gy, 4, 5, me.col, { life: 300, s: 5 }); }); }); },
      back: function (s, t, p) {   // lingkaran sihir di langit
        var k = prog(t, 620, 1150) * (1 - prog(t, HIT, HIT + 350)), c = p.c, y = s.H * 0.16, r = s.u * 1.75 * outC(k); if (k <= 0) return;
        p.glow(s.fx, y, r * 1.4, '#3B82F6', 0.55 * k); [1, 0.82, 0.5].forEach(function (z) { p.ring(s.fx, y, r * z, 3, '#BFDBFE', k, 0.3); });
        c.save(); c.globalAlpha = k; c.translate(s.fx, y); c.scale(1, 0.3); c.rotate(t / 500); c.strokeStyle = '#93C5FD'; c.lineWidth = 3; rep(2, function (i) { c.rotate(PI / 4 * i); c.strokeRect(-r * 0.58, -r * 0.58, r * 1.16, r * 1.16); }); c.restore();
      },
      front: function (s, t, p) { var o = s.o; this.sw.forEach(function (q, i) { if (t < q.t) return; var k = prog(t, q.t, q.t + 230), y = lerp(s.H * 0.14, s.gy + s.u * 0.12, inC(k) * 0.6 + k * 0.4), a = 1 - prog(t, HIT + 350, HIT + 750); if (k < 1) p.glow(q.x, y - s.u * 0.4, s.u * 0.35, '#60A5FA', 0.5); p.sword(q.x, y, s.u * q.z, q.r, i % 3 ? '#93C5FD' : o.color, a); }); var b = prog(t, HIT - 160, HIT), yy = lerp(-s.H * 0.4, s.gy, inC(b)); if (b > 0) { p.glow(s.fx, yy - s.u, s.u * 1.4, '#3B82F6', 0.7 * (1 - prog(t, HIT, HIT + 600))); p.sword(s.fx, yy, s.u * 2.5, 0, o.color, 1 - prog(t, HIT + 450, HIT + 850)); } } },
    ombak: { col: ['#38BDF8', '#E0F2FE', '#0EA5E9'], sky: '#082F49',
      start: function (s) { var me = this; s.every(S0 + 60, HIT + 250, 26, function () { var x = me.cx || 0; s.add({ x: x + rnd(-20, 60), y: s.gy - s.u * rnd(1.1, 2), vx: rnd(3, 10), vy: rnd(-5, 1), g: 0.35, s: rnd(5, 12), col: pick(['#fff', '#BAE6FD', '#7DD3FC']), life: 700 }); }); s.at(HIT, function () { s.burst(s.fx, s.fy, 46, 12, ['#fff', '#7DD3FC', '#38BDF8'], { g: 0.4, life: 1000 }); }); },
      wave: function (s, t, p, off, col, amp) {
        var k = prog(t, S0 - 120, HIT + 60), cx = this.cx = lerp(-s.W * 0.25, s.fx - s.u * 0.1, k * k * 0.5 + k * 0.5), fall = 1 - outC(prog(t, HIT + 60, HIT + 900)), A = s.u * 2.25 * amp * fall * Math.min(1, k * 2.4), w = s.W * 0.17 + s.u * 0.4, st = 12, c = p.c; if (k <= 0 || fall <= 0.01) return;
        for (var x = 0; x < s.W; x += st) { var d = (x - cx - off) / w, h = d > 0 ? A * Math.exp(-d * d * 9) : A * (0.32 + 0.68 * Math.exp(-d * d * 1.2)); h += Math.sin(x / 40 + t / 120) * 5 * fall; if (h < 2) continue; c.globalAlpha = 0.86; c.fillStyle = col; c.fillRect(x, s.gy + 34 - h, st + 0.5, h + 60); c.globalAlpha = 0.95; c.fillStyle = d > -0.5 && d < 0.4 ? '#FFFFFF' : '#BAE6FD'; c.fillRect(x, s.gy + 34 - h, st + 0.5, d > -0.5 && d < 0.4 ? 13 : 5); } c.globalAlpha = 1;
      },
      back: function (s, t, p) { this.wave(s, t, p, 34, '#0369A1', 1.12); this.wave(s, t, p, 10, '#0284C7', 0.95); },
      front: function (s, t, p) { if (t > S0 - 100) this.wave(s, t, p, -26, 'rgba(14,165,233,.78)', 0.66); } },
    petir: { col: ['#FDE047', '#FEF9C3', '#A5B4FC'], sky: '#0F0A2E',
      start: function (s) { var me = this; me.b = []; [1150, 1320, 1460, 1600].forEach(function (d, i) { var x = s.fx + [-1.5, 1.1, -0.7, 0.5][i] * s.u; me.b.push([d, x]); s.at(d, function () { s.flash(0.35); s.burst(x, s.gy, 8, 7, me.col, { life: 350, s: 6 }); }); }); s.at(HIT, function () { s.burst(s.fx, s.fy, 40, 14, ['#FDE047', '#fff', '#A5B4FC'], { k: 'line', s: 3, g: 0, life: 420 }); }); },
      back: function (s, t, p) { var a = prog(t, 350, 900) * (1 - prog(t, 2300, 2700)); rep(16, function (i) { var x = (i / 15) * s.W * 1.1 - s.W * 0.05 + Math.sin(t / 500 + i) * 8; p.box(x, s.H * 0.05 + noise(i) * 20, 110, 50 + noise(i + 4) * 36, i % 2 ? '#1E1B4B' : '#312E81', a * 0.95); }); },
      front: function (s, t, p) {
        var sd = Math.floor(t / 42);
        this.b.forEach(function (b) { var k = prog(t, b[0], b[0] + 190); if (k > 0 && k < 1) { p.bolt(b[1] + 30, 0, b[1], s.gy, s.u * 0.8, 4, '#818CF8', 1 - k, sd + b[1]); p.glow(b[1], s.gy, s.u, '#818CF8', 0.6 * (1 - k)); } });
        var k = prog(t, HIT - 30, HIT + 420); if (k > 0 && k < 1) { var a = k < 0.6 ? 1 : (1 - k) / 0.4; rep(3, function (i) { p.bolt(s.fx + (i - 1) * 40, -10, s.fx + (i - 1) * s.u * 0.35, s.gy, s.u * 0.9, i === 1 ? 13 : 5, '#FACC15', a, sd + i * 7); }); p.glow(s.fx, s.fy, s.u * 2.4, '#FDE047', a * 0.85); rep(4, function (i) { p.bolt(s.fx, s.gy, s.fx + (i - 1.5) * s.u * 1.5, s.gy - 8, 34, 3, '#FDE047', a, sd + i * 13); }); }
        if (t > 500 && t < S0 + 100) p.bolt(s.tx + 20, -10, s.tx, s.ty, 60, 3, '#FDE047', noise(sd) > 0.45 ? 0.9 : 0, sd);
      } },
    sinar: { col: ['#FDE047', '#FB923C', '#FFFBEB'], sky: '#431407',
      start: function (s) { s.every(1500, 2250, 16, function () { s.add({ x: s.hx + s.u * 0.7, y: s.hy + rnd(-0.3, 0.3) * s.u, vx: rnd(16, 30), vy: rnd(-1.5, 1.5), k: 'line', s: rnd(2, 4), col: pick(['#fff', '#FDE047', '#FDBA74']), life: 420, drag: 1 }); }); },
      back: function (s, t, p) {   // matahari terbit di belakang pendekar
        var k = outC(prog(t, 250, 1100)) * (1 - prog(t, 2250, 2700)), y = lerp(s.gy + s.u, s.gy - s.u * 1.05, k), c = p.c; if (k <= 0) return;
        c.save(); c.globalCompositeOperation = 'lighter'; c.translate(s.hx, y); c.rotate(t / 2600); rep(14, function (i) { c.rotate(TAU / 14); c.globalAlpha = 0.13 * k; c.fillStyle = '#FDBA74'; c.beginPath(); c.moveTo(0, 0); c.lineTo(s.W, -s.u * 0.32); c.lineTo(s.W, s.u * 0.32); c.fill(); }); c.restore(); p.glow(s.hx, y, s.u * 2.2, '#FB923C', k); p.glow(s.hx, y, s.u * 1.2, '#FDE047', k);
      },
      front: function (s, t, p) {
        var x0 = s.hx + s.u * 0.72, y = s.hy, k = prog(t, S0 - 80, 1500), b = prog(t, 1500, HIT), off = 1 - prog(t, 2250, 2450), pul = 1 + Math.sin(t / 26) * 0.1;
        if (k > 0 && off > 0) { p.glow(x0, y, s.u * (0.35 + k * 0.75) * pul * off, '#FB923C', 1); p.glow(x0, y, s.u * (0.2 + k * 0.45) * pul * off, '#FDE047', 1); }
        if (b > 0 && off > 0) { var L = (s.W * 1.15 - x0) * inC(b), c = p.c; c.save(); c.globalCompositeOperation = 'lighter'; [[0.62, '#EA580C', 0.5], [0.42, '#FB923C', 0.8], [0.27, '#FDE047', 1], [0.13, '#FFFFFF', 1]].forEach(function (z) { var h = s.u * z[0] * 2 * pul * off; c.globalAlpha = z[2]; c.fillStyle = z[1]; c.fillRect(x0, y - h / 2, L, h); }); c.restore(); rep(5, function (i) { p.ring(x0 + ((t * 0.9 + i * 170) % Math.max(60, L)), y, s.u * 0.6 * off, 4, '#FFF7ED', b * 0.8 * off, 2.1); }); if (b >= 1) p.glow(s.fx, y, s.u * 2 * pul, '#FDE047', 0.8 * off); }
      } },
    pusaran: { col: ['#FDE047', '#67E8F9', '#FEF3C7'], sky: '#1C1917',
      start: function (s) { s.at(HIT, function () { s.burst(s.fx, s.fy, 44, 13, ['#FEF3C7', '#F59E0B', '#67E8F9'], { k: 'shard', s: 14, g: 0.25, life: 1100 }); }); s.every(S0, HIT - 60, 18, function (i) { var a = i * 0.7; s.add({ x: s.fx + Math.cos(a) * s.u * 2.6, y: s.fy + Math.sin(a) * s.u * 2, x0: s.fx + Math.cos(a) * s.u * 2.6, y0: s.fy + Math.sin(a) * s.u * 2, to: [s.fx, s.fy], k: 'glow', s: 12, col: '#67E8F9', life: 420 }); }); },
      back: function (s, t, p) {
        var k = outC(prog(t, 700, 1200)), x = t < HIT ? 1 : 1 + outC(prog(t, HIT, HIT + 260)) * 0.8, a = k * (1 - prog(t, HIT, HIT + 260)), r = s.u * 1.55 * k * x, c = p.c, spin = inC(prog(t, S0, HIT)); if (a <= 0) return;
        p.glow(s.fx, s.fy, r * 1.7, '#F59E0B', a * 0.6); c.save(); c.globalAlpha = a; c.translate(s.fx, s.fy); c.fillStyle = 'rgba(69,26,3,.82)'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.strokeStyle = '#FBBF24'; c.lineWidth = 9; c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r * 0.82, 0, TAU); c.stroke();
        rep(12, function (i) { c.save(); c.rotate(i * PI / 6 - spin * 2); c.fillStyle = '#FDE68A'; c.fillRect(-4, -r * 0.95, 8, r * (i % 3 ? 0.1 : 0.19)); c.restore(); });
        [[spin * 60, 0.78, 7, '#F43F5E'], [spin * 9 + 1, 0.5, 11, '#38BDF8']].forEach(function (h) { c.save(); c.rotate(h[0]); c.fillStyle = h[3]; c.fillRect(-h[2] / 2, -r * h[1], h[2], r * h[1]); c.restore(); }); c.restore();
        rep(3, function (i) { p.ring(s.fx, s.fy, r * (1.15 + i * 0.22) * (1 + 0.04 * Math.sin(t / 60 + i)), 3, '#67E8F9', a * 0.6); });
      },
      front: function (s, t, p) { var k = prog(t, S0 + 150, HIT); if (k > 0 && k < 1) rep(3, function (i) { p.ring(s.fx, s.fy, s.u * 2.3 * (1 - ((k * 3 + i / 3) % 1)), 4, '#A5F3FC', 0.7); }); } },
    es: { col: ['#A5F3FC', '#E0F2FE', '#38BDF8'], sky: '#0C2A44',
      start: function (s) { var me = this; me.sp = []; rep(13, function (i) { var k = (i + 1) / 13, big = i > 9; me.sp.push({ t: S0 + i * 48, x: lerp(s.hx + s.u * 0.5, s.fx + (i - 11) * s.u * 0.42, k), h: s.u * (big ? 1.9 : 0.5 + k * 0.75) * (0.85 + noise(i) * 0.3), w: s.u * (big ? 0.42 : 0.26), r: (noise(i + 3) - 0.5) * 0.4 }); }); s.every(200, 2600, 45, function () { s.add({ x: rnd(0, s.W), y: -10, vx: rnd(-1, 1), vy: rnd(1.5, 3.5), drag: 1, s: rnd(3, 7), col: '#F0F9FF', life: 1600 }); }); s.at(HIT, function () { s.burst(s.fx, s.fy, 60, 14, ['#E0F2FE', '#7DD3FC', '#fff', '#BAE6FD'], { k: 'shard', s: rnd(10, 18), g: 0.3, life: 1150 }); }); },
      front: function (s, t, p) {
        this.sp.forEach(function (q, i) { var k = outC(prog(t, q.t, q.t + 150)), a = 1 - prog(t, HIT + (i > 8 ? 0 : 250), HIT + (i > 8 ? 60 : 700)); if (k <= 0 || a <= 0) return; var c = p.c, h = q.h * k, w = q.w; c.save(); c.translate(q.x, s.gy + 14); c.rotate(q.r); c.globalAlpha = a * 0.92; c.fillStyle = '#38BDF8'; c.beginPath(); c.moveTo(-w, 0); c.lineTo(-w * 0.55, -h * 0.6); c.lineTo(0, -h); c.lineTo(w * 0.6, -h * 0.55); c.lineTo(w, 0); c.fill(); c.fillStyle = '#BAE6FD'; c.beginPath(); c.moveTo(-w, 0); c.lineTo(-w * 0.55, -h * 0.6); c.lineTo(0, -h); c.lineTo(-w * 0.1, 0); c.fill(); c.fillStyle = '#FFFFFF'; c.globalAlpha = a * 0.85; c.beginPath(); c.moveTo(-w * 0.55, -h * 0.6); c.lineTo(0, -h); c.lineTo(-w * 0.2, -h * 0.5); c.fill(); c.restore(); });
        var f = prog(t, 1600, 1740) * (t < HIT ? 1 : 0); if (f > 0) { p.box(s.fx, s.fy + s.u * 0.1, s.u * 1.75, s.u * 1.9, '#7DD3FC', 0.5 * f); p.box(s.fx - s.u * 0.45, s.fy - s.u * 0.1, s.u * 0.18, s.u * 1.4, '#FFFFFF', 0.55 * f, 0.25); } p.glow(s.fx, s.fy, s.u * 2, '#38BDF8', 0.5 * f);
      } },
    sakura: { col: ['#FBCFE8', '#F472B6', '#FFFFFF'], sky: '#3B0A2A',
      start: function (s) { var me = this; s.every(150, 2500, 26, function () { s.add({ x: rnd(-40, s.W), y: rnd(-30, s.H * 0.4), vx: rnd(1.5, 5), vy: rnd(0.8, 2.6), drag: 1, k: 'petal', s: rnd(5, 10), col: pick(me.col), life: 1300, spin: rnd(0.04, 0.14), back: Math.random() < 0.4 }); }); s.at(HIT, function () { s.burst(s.fx, s.fy, 60, 12, me.col, { k: 'petal', s: 10, g: 0.04, life: 1300, spin: 0.15 }); }); },
      swirl: function (s, t, p, front) { var a = prog(t, S0 - 100, S0 + 200) * (1 - prog(t, HIT, HIT + 150)), me = this; if (a <= 0) return; rep(46, function (i) { var an = t / 130 + i * 0.71, sn = Math.sin(an); if ((sn > 0) !== front) return; var h = noise(i + 11), r = s.u * (0.75 + h * 0.75); p.c.save(); p.c.globalAlpha = a; p.c.translate(s.fx + Math.cos(an) * r, s.gy - h * s.u * 2.3 + sn * 10); p.c.rotate(an * 2); p.c.fillStyle = me.col[i % 3]; p.c.beginPath(); p.c.ellipse(0, 0, 9, 4.5, 0, 0, TAU); p.c.fill(); p.c.restore(); }); },
      back: function (s, t, p) { this.swirl(s, t, p, false); },
      front: function (s, t, p) { this.swirl(s, t, p, true); rep(7, function (i) { var d = S0 + 90 + i * 85, k = prog(t, d, d + 230); if (k > 0 && k < 1) p.cut(s.fx + (noise(i) - 0.5) * s.u * 0.6, s.fy + (noise(i + 5) - 0.5) * s.u * 0.6, s.u * 1.7 * outC(k), i * 1.13, s.u * 0.07 * (1 - k), '#F472B6', 1 - k * k); }); var k = prog(t, HIT - 30, HIT + 480); if (k > 0 && k < 1) [0.75, -0.75].forEach(function (r) { p.cut(s.fx, s.fy, s.W * 0.55 * outC(k), r, s.u * 0.22 * (1 - k), '#EC4899', 1 - k); }); } },
    api: { col: ['#FB923C', '#FDE047', '#EF4444'], sky: '#450A0A',
      start: function (s) { var me = this; s.every(S0 - 60, HIT, 12, function () { var q = me.head; if (q) s.add({ x: q[0] + rnd(-14, 14), y: q[1] + rnd(-14, 14), vx: rnd(-2, 2), vy: rnd(-3, 0), k: 'glow', s: rnd(16, 34), col: pick(['#EF4444', '#FB923C', '#F59E0B']), life: 520, g: -0.05 }); }); s.every(HIT, HIT + 600, 24, function () { s.add({ x: s.fx + rnd(-1, 1) * s.u, y: s.gy, vx: rnd(-1, 1), vy: rnd(-9, -4), k: 'glow', s: rnd(24, 46), col: pick(['#EF4444', '#FB923C', '#FDE047']), life: 650, drag: 0.97 }); }); s.at(HIT, function () { s.burst(s.fx, s.fy, 56, 14, FIRE, { hot: '#EF4444', life: 950 }); }); },
      front: function (s, t, p) {
        var k = prog(t, S0 - 120, HIT), kk = k * 1.0 + prog(t, HIT, HIT + 420) * 0.75, n = 30, i; if (k <= 0 || kk >= 1.75) { this.head = null; return; }
        for (i = n; i > 0; i--) { var z = kk - i * 0.024; if (z <= 0 || z > 1) continue; var q = path3(s, z), g = path3(s, Math.min(1, z + 0.01)), an = Math.atan2(g[1] - q[1], g[0] - q[0]), r = s.u * (0.1 + 0.3 * Math.pow(1 - i / n, 0.8)); p.glow(q[0], q[1], r * 2.1, '#EF4444', 0.5); p.box(q[0], q[1], r * 1.5, r * 1.5, i % 2 ? '#DC2626' : '#EA580C', 1, an); p.box(q[0] + Math.sin(an) * r * 0.35, q[1] - Math.cos(an) * r * -0.45, r * 1.1, r * 0.4, '#FDBA74', 0.9, an); p.box(q[0] + Math.sin(an) * r * 0.95, q[1] - Math.cos(an) * r * 0.95, r * 0.5, r * 0.62, '#FDE047', 1, an + 0.78); }
        if (kk <= 1) {
          var h = this.head = path3(s, kk), h2 = path3(s, Math.min(1, kk + 0.012)), ha = Math.atan2(h2[1] - h[1], h2[0] - h[0]) || 1, c = p.c, R = s.u * 0.52, flip = Math.cos(ha) < 0 ? -1 : 1; p.glow(h[0], h[1], R * 3, '#FB923C', 0.8);
          c.save(); c.translate(h[0], h[1]); c.rotate(ha); c.scale(1, flip);
          [['#991B1B', -0.9, -1.05, 0.28, 0.6], ['#FDE047', -0.75, -1.25, 0.2, 0.55], ['#DC2626', -0.75, -0.65, 1.25, 1.2], ['#EF4444', 0.35, -0.42, 0.95, 0.5], ['#7F1D1D', 0.35, 0.12, 0.8, 0.14], ['#DC2626', 0.3, 0.26, 0.8, 0.26], ['#FFFFFF', 0.95, 0.08, 0.12, 0.2], ['#FFFFFF', 0.6, 0.08, 0.1, 0.18], ['#FDE047', -0.1, -0.4, 0.34, 0.26], ['#1E293B', 0.06, -0.36, 0.12, 0.2], ['#1E293B', 1.1, -0.32, 0.1, 0.12], ['#FB923C', -1.05, -0.35, 0.36, 0.28], ['#FDE047', -1.2, 0.05, 0.5, 0.24]].forEach(function (b) { c.fillStyle = b[0]; c.fillRect(b[1] * R, b[2] * R, b[3] * R, b[4] * R); }); c.restore();
        } else this.head = null;
      } },
    meteor: { col: ['#FB923C', '#FDE047', '#F87171'], sky: '#450A0A',
      pos: function (s, k) { var q = k * 0.35 + inC(k) * 0.65; return [lerp(s.W * 0.06, s.fx, q), lerp(-s.H * 0.45, s.fy, q)]; },
      start: function (s) { var me = this; s.every(S0, HIT, 10, function () { var q = me.pos(s, prog(s.t, S0, HIT)); s.add({ x: q[0] + rnd(-0.5, 0.5) * s.u, y: q[1] + rnd(-0.5, 0.5) * s.u, vx: rnd(-4, -1), vy: rnd(-4, -1), k: 'glow', s: rnd(24, 52), col: pick(['#EF4444', '#FB923C', '#FDE047']), life: 520, back: true }); }); s.at(HIT, function () { s.burst(s.fx, s.gy, 60, 17, ['#57534E', '#78350F', '#FB923C', '#FDE047'], { hot: '#EF4444', g: 0.5, life: 1150, s: rnd(9, 18) }); }); s.every(HIT, HIT + 500, 28, function () { s.add({ x: s.fx + rnd(-1.4, 1.4) * s.u, y: s.gy + 6, vx: rnd(-2, 2), vy: rnd(-5, -2), k: 'glow', s: rnd(30, 56), col: pick(['#EF4444', '#F59E0B', '#78716C']), life: 800 }); }); },
      back: function (s, t, p) { rep(9, function (i) { var k = prog(t, 700 + i * 120, 1300 + i * 120); if (k > 0 && k < 1) { var x = lerp(noise(i) * s.W * 0.8 - 60, noise(i) * s.W * 0.8 + 160, k), y = lerp(-30, s.gy, k); p.cut(x - 20, y - 30, 60, 0.95, 5, '#FB923C', 0.8); p.box(x, y, 12, 12, '#78350F', 1, t / 90); } }); },
      front: function (s, t, p) {
        var w = prog(t, S0 - 300, S0) * (t < HIT ? 1 : 0); if (w > 0) { p.ring(s.fx, s.gy + 6, s.u * (1.5 - 0.15 * Math.sin(t / 50)), 5, '#EF4444', w, 0.24); p.ring(s.fx, s.gy + 6, s.u * 0.9, 3, '#FDE047', w, 0.24); }
        var k = prog(t, S0, HIT); if (k <= 0 || k >= 1) return; var q = this.pos(s, k), R = s.u * 0.95, c = p.c; p.glow(q[0], q[1], R * 2.3, '#F97316', 0.95);
        c.save(); c.translate(q[0], q[1]); c.rotate(t / 260); [['#44403C', -0.75, -0.6, 1.5, 1.25], ['#57534E', -0.55, -0.82, 1.05, 1.6], ['#78350F', -0.5, -0.5, 0.5, 0.4], ['#292524', 0.1, 0.1, 0.45, 0.4], ['#FB923C', -0.62, 0.12, 0.62, 0.11], ['#FDE047', -0.1, -0.42, 0.11, 0.6], ['#FB923C', 0.12, -0.2, 0.55, 0.1]].forEach(function (b) { c.fillStyle = b[0]; c.fillRect(b[1] * R, b[2] * R, b[3] * R, b[4] * R); }); c.restore();
      } },
    bayangan: { col: ['#A78BFA', '#7C3AED', '#E9D5FF'], sky: '#0B0219',
      start: function (s, A) {   // bayangan pendekar melesat satu per satu; semua tebasan menyala bersamaan saat kena
        this.L = []; var me = this; rep(6, function (i) { me.L.push([S0 + 40 + i * 110, (i % 2 ? -1 : 1) * (0.15 + noise(i) * 0.5), (noise(i + 9) - 0.5) * s.u * 1.1]); });
        rep(5, function (i) { var g = A.me.cloneNode(true); g.classList.add('ghost'); A.cam.insertBefore(g, A.me); A.trash.push(g); g.animate([{ transform: 'translateX(0)', opacity: 0 }, { opacity: 0.9, offset: 0.15 }, { transform: 'translateX(' + (s.fx - s.hx + s.u * 1.9) + 'px) translateY(' + ((i % 3 - 1) * 16) + 'px)', opacity: 0 }], { duration: 300, delay: S0 + i * 110, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }); });
        s.every(300, HIT, 22, function () { s.add({ x: rnd(0, s.W), y: s.gy + rnd(0, 20), vx: rnd(-1, 1), vy: rnd(-3, -0.6), k: 'glow', s: rnd(22, 50), col: '#4C1D95', life: 900, drag: 1, back: true, a: 0.7 }); });
        s.at(HIT, function () { s.burst(s.fx, s.fy, 44, 13, me.col, { k: 'line', s: 3, g: 0, life: 480 }); });
      },
      back: function (s, t) { speed(s, t, S0, HIT, '#A78BFA'); },
      front: function (s, t, p) { this.L.forEach(function (q) { if (t < q[0] || t > HIT + 520) return; if (t < HIT - 20) { var k = prog(t, q[0], q[0] + 130); p.cut(s.fx, s.fy + q[2], s.u * 2.2 * outC(k), q[1], k < 1 ? 9 : 2, '#7C3AED', k < 1 ? 1 : 0.55); } else { var z = prog(t, HIT - 20, HIT + 520); p.cut(s.fx, s.fy + q[2], s.W * 0.6, q[1], s.u * 0.17 * (1 - z), '#A78BFA', 1 - z); } }); } },
    supernova: { col: ['#F0ABFC', '#67E8F9', '#FDE047'], sky: '#05010F',
      start: function (s) { var C = ['#F472B6', '#A78BFA', '#67E8F9', '#FDE047', '#fff']; s.every(S0 - 250, HIT - 120, 9, function () { var a = rnd(0, TAU), r = s.u * rnd(2.2, 4.4), x = s.fx + Math.cos(a) * r, y = s.fy + Math.sin(a) * r * 0.7; s.add({ x: x, y: y, x0: x, y0: y, to: [s.fx, s.fy], k: Math.random() < 0.5 ? 'glow' : 'sq', s: rnd(6, 15), col: pick(C), life: rnd(320, 560) }); }); s.at(HIT, function () { s.burst(s.fx, s.fy, 90, 19, C, { k: 'glow', s: 22, g: 0, life: 1150, drag: 0.95 }); s.burst(s.fx, s.fy, 50, 24, C, { k: 'line', s: 4, g: 0, life: 620 }); }); },
      back: function (s, t, p) {
        var a = prog(t, 250, 900) * (1 - prog(t, 2400, 2800)); rep(60, function (i) { p.box(noise(i) * s.W, noise(i + 50) * s.H, 2 + noise(i + 7) * 3, 2 + noise(i + 7) * 3, i % 5 ? '#fff' : '#A5F3FC', a * (0.35 + 0.65 * Math.abs(Math.sin(t / 300 + i)))); });
        var z = prog(t, HIT, HIT + 1000); if (z > 0 && z < 1) { var c = p.c; c.save(); c.globalCompositeOperation = 'lighter'; c.translate(s.fx, s.fy); rep(90, function (i) { var r = s.u * 3 * outC(z) * (i / 90), an = i * 0.24 + (i % 2) * PI + z * 2; c.globalAlpha = (1 - z) * 0.9; c.fillStyle = ['#F0ABFC', '#67E8F9', '#FDE047'][i % 3]; c.fillRect(Math.cos(an) * r, Math.sin(an) * r * 0.6, 6, 6); }); c.restore(); }
      },
      front: function (s, t, p) {
        var k = outC(prog(t, S0 - 200, 1500)), x = inC(prog(t, 1600, HIT)), r = s.u * 0.95 * k * (1 - x), c = p.c;
        if (t < HIT && r > 1) { p.glow(s.fx, s.fy, r * 3, '#A855F7', 0.75 * k); c.save(); c.translate(s.fx, s.fy); c.rotate(-0.28); [[2.3, '#7C3AED'], [1.95, '#F472B6'], [1.6, '#FDBA74'], [1.35, '#FEF3C7']].forEach(function (b, i) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.85; c.strokeStyle = b[1]; c.lineWidth = r * 0.16; c.setLineDash([r * 1.4, r * 0.25]); c.lineDashOffset = -t * (0.5 + i * 0.2); c.beginPath(); c.ellipse(0, 0, r * b[0], r * b[0] * 0.3, 0, 0, TAU); c.stroke(); }); c.setLineDash([]); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.fillStyle = '#000'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.strokeStyle = '#FDE68A'; c.lineWidth = 3; c.stroke(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = '#FDBA74'; c.lineWidth = r * 0.2; c.globalAlpha = 0.9; c.beginPath(); c.ellipse(0, 0, r * 1.75, r * 0.4, 0, 0.1, PI - 0.1); c.stroke(); c.restore(); }
        rep(4, function (i) { var z = prog(t, HIT + i * 70, HIT + 760 + i * 70); p.ring(s.fx, s.fy, s.W * 0.75 * outC(z), 16 * (1 - z), ['#FDE047', '#F472B6', '#67E8F9', '#A78BFA'][i], z > 0 ? 1 - z : 0); }); var f = prog(t, HIT, HIT + 600); if (f > 0) p.glow(s.fx, s.fy, s.u * 5 * (1 - f * 0.4), '#FFFFFF', 1 - f);
      } }
  };

  /* ---------- gerakan pendekar, lawan, dan kamera ---------- */
  function pose(me, u) {
    var FX = window.PWFx, tr = FX.track, q = FX.q, T = END;
    tr(me, T, { x: [[220, -8], [900, -10], [1080, 18], [2200, 16], [2650, 0]] });
    tr(q(me, '.bod'), T, { y: [[200, 9], [480, -u * 0.3], [960, -u * 0.36], [1090, 2], [1300, 0], [2300, 0], [2500, -14], [2700, 0]], rx: [[200, 12], [500, 9], [960, 12], [1090, -20], [2250, -17], [2650, 0]], ry: [[200, -14], [900, -20], [1090, 24], [2250, 20], [2650, 0]], sy: [[200, 0.88], [480, 1.07], [960, 1.04], [1095, 0.88], [1260, 1]] });
    tr(q(me, '.arm.r'), T, { rx: [[200, 40], [480, 172], [960, 176], [1090, 80], [2250, 74], [2700, 0]] });
    tr(q(me, '.needle'), T, { rx: [[200, -40], [480, -146], [960, -150], [1090, -120], [2250, -118], [2700, 0]] });
    tr(q(me, '.arm.l'), T, { rx: [[200, -24], [480, 150], [960, 156], [1090, -54], [2250, -46]] }, { blend: true });
    tr(q(me, '.leg.l'), T, { rx: [[200, 8], [480, 30], [960, 26], [1090, 32], [2250, 28], [2650, 0]] }); tr(q(me, '.leg.r'), T, { rx: [[200, -8], [480, -20], [960, -24], [1090, -34], [2250, -30], [2650, 0]] });
    tr(q(me, '.cape'), T, { rx: [[200, -6], [480, -58], [700, -40], [960, -62], [1120, -78], [1500, -30], [2300, -22]] }, { blend: true });
  }
  function camera(cam, s) {
    function f(z, x, y, dx, dy) { var tx = Math.min(0, Math.max(s.W - s.W * z, s.W / 2 - x * z + (dx || 0))), ty = Math.min(0, Math.max(s.H - s.H * z, s.H * 0.55 - y * z + (dy || 0)));   // tepi gambar tidak pernah terlihat
      return 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + z + ')'; }
    var K = [[0, f(1, s.W / 2, s.H / 2), 'cubic-bezier(.2,.8,.2,1)'], [380, f(1.42, s.hx, s.hy), 'linear'], [960, f(1.55, s.hx, s.hy - 10), 'cubic-bezier(.7,0,.2,1)'], [1180, f(1.04, s.W / 2, s.H / 2), 'linear'], [1640, f(1.1, s.fx, s.fy), 'cubic-bezier(.6,0,.9,.4)'], [HIT, f(1.34, s.fx, s.fy), 'linear']];
    [[1840, 14, -8], [1880, -13, 9], [1925, 11, 7], [1975, -9, -6], [2030, 6, 4], [2090, -4, 2]].forEach(function (z) { K.push([z[0], f(1.3 - (z[0] - HIT) / 1600, s.fx - 12, s.fy, z[1] * 1.3, z[2] * 1.3), 'linear']); });   // guncangan
    K.push([2350, f(1.04, s.W / 2, s.H / 2), 'ease-in-out'], [END, f(1, s.W / 2, s.H / 2), 'linear']);
    cam.style.transformOrigin = '0 0'; cam.animate(K.map(function (k) { return { offset: k[0] / END, transform: k[1], easing: k[2] }; }), { duration: END });
  }
  function reaction(foe, o, s) {
    var FX = window.PWFx, tr = FX.track, b = FX.q(foe, '.bod'), t = { hit: HIT, end: END, ult: true };
    tr(b, 700, { x: [[80, -4], [160, 5], [240, -5], [330, 6], [420, -6], [520, 7], [620, -5]] }, { delay: S0 });
    if (o.kill) {
      tr(foe, 900, { x: [[80, 26], [260, 34]] }, { delay: HIT });
      tr(b, 620, { y: [[90, -10], [300, -50], [620, -130]], rz: [[90, 14], [300, -18], [620, 140]], sx: [[70, 1.3], [170, 1.05], [620, 0.01]], sy: [[70, 0.66], [170, 1.2], [620, 0.01]], sz: [[620, 0.01]] }, { delay: HIT, fill: 'forwards' });
      s.at(HIT + 380, function () { s.burst(s.fx, s.fy - s.u * 0.4, 26, 10, o.foeColors, { life: 800 }); }); t.gone = HIT + 630;
    } else {
      tr(foe, 800, { x: [[90, 36], [260, 40], [560, -5]] }, { delay: HIT });
      tr(b, 800, { rz: [[90, 18], [300, -9], [520, 5]], sx: [[70, 1.3], [230, 0.9], [420, 1.06]], sy: [[70, 0.68], [230, 1.14], [420, 0.95]] }, { delay: HIT });
    }
    return t;
  }

  function play(box, me, foe, o) {
    var m = M[o.move], cam = box.querySelector('.cam'), shop = !!box.closest('.shop-view'), grow = shop ? 0 : Math.max(0, (window.innerWidth > 720 ? 350 : 300) - box.clientHeight), s = new Show(box, me, foe, grow, o), trash = [], dim, start = null, last = 0, freeze = 0;
    function el(cls, html, host) { var e = document.createElement('div'); e.className = cls; if (html) e.innerHTML = html; (host || box).appendChild(e); trash.push(e); return e; }
    // di HP arena bisa sedang tergulung ke atas: tampilkan dulu
    if (!shop) { var rc = box.getBoundingClientRect(); if (rc.top < 4 || rc.top + s.H > window.innerHeight) window.scrollTo({ top: Math.max(0, window.pageYOffset + rc.top - Math.max(10, (window.innerHeight - s.H) / 2)), behavior: 'smooth' }); dim = el('ult-dim', '', document.body); }
    box.style.setProperty('--grow', grow + 'px'); box.classList.add('cine'); cam.insertBefore(s.B.v, me); cam.appendChild(s.F.v); trash.push(s.B.v, s.F.v);
    var bars = el('ult-bars', '<i></i><i></i>'), white = el('ult-flash'); bars.setAttribute('aria-hidden', 'true');
    s.flash = function (a) { white.animate([{ opacity: a }, { opacity: 0 }], { duration: 160 }); };
    // potongan gambar: wajah pendekar + nama jurus
    var cut = el('ult-cut t-' + (o.tier || 'rare'), '<div class="ult-face stage"></div><div class="ult-name"><small>ULTIMATE SKILL</small><b>' + o.name + '</b></div>'); cut.style.setProperty('--c', m.col[1]); cut.firstChild.appendChild(me.querySelector('.fig').cloneNode(true)); cut.setAttribute('role', 'status');
    pose(me, s.u); camera(cam, s); var r = reaction(foe, o, s);
    // ketuk di mana saja sebelum kena: percikan bertambah dan ledakannya makin besar (hanya hiasan, tidak wajib)
    var power = 0, tapE = el('ult-tap', 'TAP! TAP!');
    function tap(e) {
      if (s.t >= HIT) return; e.preventDefault(); power = Math.min(15, power + 1); tapE.textContent = 'POWER ×' + power; tapE.animate([{ fontSize: '30px' }, { fontSize: '21px' }], { duration: 160 });
      s.burst(s.tx, s.ty, 9, 7 + power * 0.4, m.col.concat('#fff'), { life: 420, s: rnd(5, 9) }); if (window.PWSuara) window.PWSuara.tap(power);
    }
    box.addEventListener('pointerdown', tap); if (dim) dim.addEventListener('pointerdown', tap);
    // mengumpulkan tenaga
    s.every(80, 960, 14, function () { var a = rnd(0, TAU), d = s.u * rnd(1.2, 2.6), x = s.tx + Math.cos(a) * d, y = s.ty + Math.sin(a) * d; s.add({ x: x, y: y, x0: x, y0: y, to: [s.tx, s.ty], k: 'glow', s: rnd(7, 15), col: pick(m.col), life: 360 }); });
    s.every(260, 1000, 34, function () { s.add({ x: s.hx + rnd(-1, 1) * s.u, y: s.gy + 6, vy: rnd(-4.5, -1.5), drag: 1, s: rnd(5, 12), col: pick(['#94A3B8', '#64748B', m.col[0]]), life: 620 }); });
    if (m.start) m.start(s, { me: me, foe: foe, cam: cam, trash: trash });
    s.at(HIT, function () { freeze = 80; tapE.remove(); if (power) { s.burst(s.fx, s.fy, 20 + power * 5, 12 + power * 0.5, m.col.concat('#fff'), { k: 'line', s: 4, g: 0, life: 520 }); el('ult-crit', (power > 9 ? 'MAX POWER' : 'POWER') + ' ×' + power + '!'); } white.animate([{ opacity: 1 }, { opacity: 0.85, offset: 0.15 }, { opacity: 0 }], { duration: 460, easing: 'ease-out' }); s.burst(s.fx, s.fy, 30, 11, m.col.concat('#fff'), { life: 800 }); rep(10, function (i) { s.add({ x: s.fx, y: s.gy + 6, vx: (i - 4.5) * 2.6, vy: rnd(-2, 0), drag: 0.94, s: rnd(10, 20), col: '#CBD5E1', life: 620 }); }); });
    s.ev.sort(function (a, b) { return a[0] - b[0]; });

    function common(t) {
      var b = s.B, p = s.F.pen, a = prog(t, 0, 260) * (1 - prog(t, 2450, END - 60)); b.c.save(); b.c.globalAlpha = a * 0.74; b.c.fillStyle = m.sky; b.c.fillRect(0, 0, s.W, s.H); b.c.restore();   // langit berubah sesuai jurus
      var k = prog(t, 120, 960) * (1 - prog(t, 1060, 1200)); if (k > 0) { rep(3, function (i) { var z = (t / 420 + i / 3) % 1; b.pen.ring(s.hx, s.gy + 8, s.u * (0.35 + z * 1.05), 4, m.col[1], k * (1 - z), 0.26); }); b.pen.glow(s.hx, s.hy, s.u * 1.6 * k, m.col[1], 0.55); p.glow(s.tx, s.ty, s.u * (0.18 + 0.5 * k + 0.06 * Math.sin(t / 30)), m.col[1], 1); p.glow(s.tx, s.ty, s.u * 0.28 * k, '#FFFFFF', 1); }
      rep(3, function (i) { var z = prog(t, HIT + i * 80, HIT + 560 + i * 80); if (z > 0 && z < 1) p.ring(s.fx, s.fy, s.u * (0.4 + 2.6 * outC(z)), 12 * (1 - z), i % 2 ? '#FFFFFF' : m.col[0], 1 - z); }); var g = prog(t, HIT, HIT + 480); if (g > 0 && g < 1) p.ring(s.fx, s.gy + 8, s.W * 0.5 * outC(g), 10 * (1 - g), '#FFFFFF', 1 - g, 0.16);
    }
    function frame(now) {
      if (!box.isConnected) return clean();
      if (start == null) { start = now; last = now; } var dt = Math.min(60, now - last); last = now; if (freeze > 0) { freeze -= dt; start += 0; }
      var t = s.t = now - start; while (s.ev.length && s.ev[0][0] <= t) s.ev.shift()[1]();
      [s.B, s.F].forEach(function (L) { L.c.clearRect(0, 0, s.W, s.H); }); common(t);
      if (m.back) m.back(s, t, s.B.pen); if (freeze <= 0) s.step(dt); else s.step(0.01); if (m.front) m.front(s, t, s.F.pen);
      if (t < END) requestAnimationFrame(frame); else clean();
    }
    function clean() { box.classList.remove('cine'); box.removeEventListener('pointerdown', tap); trash.forEach(function (e) { e.remove(); }); trash = []; }
    if (window.PWSuara) window.PWSuara.ult(o.move);
    requestAnimationFrame(frame); setTimeout(clean, END + 900);   // jaring pengaman kalau halaman sempat disembunyikan
    return r;
  }

  window.PWJurus = { play: play, has: function (id) { return !!M[id]; }, ids: Object.keys(M), colors: function (id) { return M[id].col; } };
})();
