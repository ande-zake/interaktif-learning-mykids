/*
 * SUARA DAN MUSIK (contoh rancangan Dream Builders), semuanya dibuat langsung oleh Web Audio.
 * Musik berlapis: makin jauh proyeknya, makin lengkap alat musiknya (S.layers = 1..7).
 */
(function () {
  'use strict';
  var C, out, sfx, mus, duckG, nb, timer, step = 0, nextT = 0, S = { on: true, style: 'chill', layers: 2 };
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function kit(ctx) {
    var i, c, d; C = ctx;
    nb = C.createBuffer(1, C.sampleRate * 2, C.sampleRate); d = nb.getChannelData(0); for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var ir = C.createBuffer(2, C.sampleRate * 2.6 | 0, C.sampleRate); for (c = 0; c < 2; c++) { d = ir.getChannelData(c); for (i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); }
    var comp = C.createDynamicsCompressor(), rev = C.createConvolver(), wet = C.createGain(), lim = C.createWaveShaper(), cv = new Float32Array(1025);
    for (i = 0; i < 1025; i++) cv[i] = .9 * Math.tanh((i - 512) / 512 * 1.5); lim.curve = cv; comp.threshold.value = -15; comp.ratio.value = 6; comp.attack.value = .004; comp.release.value = .22; rev.buffer = ir; wet.gain.value = .32;
    out = C.createGain(); out.gain.value = S.on ? .9 : 0; sfx = C.createGain(); sfx.gain.value = 1; mus = C.createGain(); mus.gain.value = .5; duckG = C.createGain(); mus.connect(duckG); duckG.connect(comp); duckG.connect(rev); sfx.connect(comp); sfx.connect(rev); rev.connect(wet); wet.connect(comp); comp.connect(lim); lim.connect(out); out.connect(C.destination);
  }
  function boot() { if (!C) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return false; kit(new A()); } if (C.state === 'suspended') C.resume(); return true; }
  function env(t, d, g, a, to) { var e = C.createGain(); a = Math.min(a || .008, d * .9); e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(Math.max(.0002, g), t + a); e.gain.exponentialRampToValueAtTime(.0001, t + d); e.connect(to || sfx); return e; }
  function O(t, d, w, f, f2, g, o) { o = o || {}; var s = C.createOscillator(), n = s; s.type = w; s.frequency.setValueAtTime(f, t); if (f2 !== f) s.frequency.exponentialRampToValueAtTime(f2, t + (o.sw || d)); if (o.det) s.detune.value = o.det; if (o.lp) { var q = C.createBiquadFilter(); q.type = 'lowpass'; q.Q.value = o.q || .7; q.frequency.setValueAtTime(o.lp, t); q.frequency.exponentialRampToValueAtTime(o.lp2 || o.lp, t + d); s.connect(q); n = q; } n.connect(env(t, d, g, o.a, o.to)); s.start(t); s.stop(t + d + .03); }
  function N(t, d, ty, f, f2, g, o) { o = o || {}; var s = C.createBufferSource(), q = C.createBiquadFilter(); s.buffer = nb; s.loop = true; q.type = ty; q.Q.value = o.q || .8; q.frequency.setValueAtTime(f, t); q.frequency.exponentialRampToValueAtTime(f2, t + (o.sw || d)); s.connect(q); q.connect(env(t, d, g, o.a, o.to)); s.start(t, Math.random()); s.stop(t + d + .03); }
  function duck(t, amt, d) { var g = duckG.gain; g.cancelScheduledValues(t); g.setValueAtTime(amt, t); g.linearRampToValueAtTime(1, t + d); }

  var FX = {
    tap: function (t, n) { var sc = [0, 2, 4, 7, 9], m = 72 + sc[n % 5] + 12 * (Math.floor(n / 5) % 2); O(t, .35, 'sine', hz(m), hz(m), .22); O(t, .2, 'triangle', hz(m + 12), hz(m + 12), .1); },
    ui: function (t) { O(t, .1, 'triangle', 520, 780, .2); },
    thump: function (t) { O(t, .9, 'sine', 150, 32, 1, { sw: .35 }); N(t, .5, 'lowpass', 1800, 90, .6, { a: .003 }); duck(t, .35, .8); },
    slam: function (t, n) { O(t, .7, 'sine', 130 + (n || 0) * 12, 36, .85, { sw: .3 }); N(t, .12, 'highpass', 2600, 5200, .35, { a: .002 }); [0, 7, 12].forEach(function (k, i) { var f = hz(79 + (n || 0) * 2 + k); O(t + .01 + i * .012, 1.5, 'sine', f, f, .13); O(t, .8, 'triangle', f * 2.76, f * 2.76, .05); }); duck(t, .5, .5); },
    whoosh: function (t, d) { N(t, d || .8, 'bandpass', 250, 2600, .9, { q: 1.4, a: (d || .8) * .7 }); },
    glint: function (t) { [0, 4, 7, 11, 14, 19].forEach(function (k, i) { var f = hz(84 + k); O(t + i * .05, .9, 'sine', f, f, .09); }); },
    water: function (t, d) { N(t, d, 'lowpass', 500, 2400, .5, { a: .5 }); N(t, d, 'bandpass', 900, 3200, .3, { a: 1, q: .5 }); O(t, d, 'sine', 44, 62, .5, { a: .7 }); for (var i = 0; i < d * 9; i++) { var f = 280 + Math.random() * 700; O(t + .5 + Math.random() * (d - .9), .12, 'sine', f, f * 1.9, .09); } for (i = 0; i < 16; i++) { var m = 57 + [0, 3, 7, 10, 12, 15, 19, 22][i % 8] + (i > 7 ? 12 : 0), x = hz(m); O(t + .6 + i * (d - 1.2) / 16, .8, 'triangle', x, x, .07 + i * .004); } },
    riser: function (t, d) { N(t, d, 'bandpass', 300, 5200, .42, { a: d * .92, q: 1.6 }); O(t, d, 'sawtooth', 70, 420, .16, { a: d * .9, lp: 400, lp2: 4200 }); },
    down: function (t) { O(t, 1.5, 'sawtooth', 260, 28, .3, { lp: 1600, lp2: 80 }); duck(t, .06, 3.4); },
    clank: function (t, n) { [430, 1130, 1875, 2760].forEach(function (f, i) { O(t, .5 - i * .08, 'square', f, f * .99, .05, { lp: 5000 }); }); O(t, .5, 'sine', 120, 40, .7, { sw: .2 }); O(t + .03, 1.4, 'sawtooth', hz(45 + (n || 0) * 5), hz(45 + (n || 0) * 5), .12, { lp: 300, lp2: 2600, a: .3 }); },
    grow: function (t) { for (var i = 0; i < 10; i++) { var f = hz(67 + [0, 2, 4, 7, 9][i % 5] + 12 * (i / 5 | 0)); O(t + i * .085, .3, 'sine', f * .7, f, .13, { sw: .06 }); } },
    splash: function (t, g) { g = g || 1; N(t, .8, 'lowpass', 4200, 300, .55 * g, { a: .004 }); N(t + .04, .5, 'highpass', 3000, 1600, .16 * g); O(t, .3, 'sine', 320, 90, .4 * g); for (var i = 0; i < 6; i++) { var f = 400 + Math.random() * 700; O(t + .12 + i * .06, .1, 'sine', f, f * 2, .09 * g); } },
    jump: function (t) { O(t, .35, 'triangle', 240, 900, .2, { sw: .25 }); },
    heart: function (t) { O(t, .22, 'sine', 70, 42, .95); O(t + .24, .28, 'sine', 60, 36, .7); },
    whale: function (t) { O(t, 2.6, 'sine', 180, 310, .3, { a: .7, sw: 1.5 }); O(t + .1, 2.6, 'triangle', 91, 152, .22, { a: .8, sw: 1.5, lp: 700 }); O(t + 1.9, 1.9, 'sine', 330, 140, .22, { a: .4 }); },
    epic: function (t) { O(t, 2.4, 'sine', 110, 27, 1, { sw: .6 }); N(t, 1.8, 'lowpass', 3600, 70, .7, { a: .004 }); [50, 57, 62, 66, 69, 74].forEach(function (m) { [-9, 9].forEach(function (d) { O(t, 2.6, 'sawtooth', hz(m), hz(m), .075, { lp: 3400, lp2: 500, a: .03, det: d }); }); }); FX.glint(t + .25); duck(t, .2, 2.2); },
    crowd: function (t, d) { N(t, d, 'bandpass', 900, 1300, .6, { a: .5, q: .6 }); N(t, d, 'bandpass', 2300, 2600, .3, { a: .7, q: 1 }); for (var i = 0; i < 22; i++) { var f = 380 + Math.random() * 500; O(t + Math.random() * d * .6, .4, 'sawtooth', f, f * (1.2 + Math.random() * .5), .018, { lp: 2200, a: .1 }); } for (i = 0; i < d * 34; i++) N(t + .2 + Math.random() * (d - .4), .03, 'bandpass', 1500 + Math.random() * 1200, 1600, .13, { q: 1.2, a: .002 }); },
    fire: function (t) { O(t, .7, 'sine', 500, 1500, .07); N(t + .65, .9, 'lowpass', 2400, 110, .6, { a: .004 }); O(t + .65, .6, 'sine', 130, 40, .6, { sw: .2 }); for (var i = 0; i < 12; i++) N(t + .85 + Math.random() * .7, .04, 'highpass', 3500, 5000, .13, { a: .002 }); },
    snip: function (t) { N(t, .06, 'highpass', 4000, 7000, .4, { a: .002 }); N(t + .09, .07, 'highpass', 5000, 8000, .45, { a: .002 }); O(t + .1, .5, 'triangle', 2400, 2400, .08); },
    fanfare: function (t) { [[0, 62], [.16, 62], [.32, 62], [.48, 69], [.9, 66], [1.14, 69], [1.4, 74]].forEach(function (x, i, A) { var d = i === A.length - 1 ? 2.2 : .4; [0, -5, -12].forEach(function (k, j) { O(t + x[0], d, 'sawtooth', hz(x[1] + k), hz(x[1] + k), .11 - j * .02, { lp: 900, lp2: 3000, a: .025, det: j * 6 }); }); }); O(t, .6, 'sine', 120, 45, .7); O(t + 1.4, 1.2, 'sine', 120, 36, .9, { sw: .4 }); N(t + 1.4, 1.8, 'highpass', 6000, 3000, .22); duck(t, .25, 3); }
  };
  S.fx = function (n, at, x) { if (!S.on || !boot()) return; FX[n](C.currentTime + .01 + (at || 0), x); };

  /* ---------- musik ---------- */
  var ST = {
    chill: { bpm: 84, ch: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 66]], ld: [76, 0, 0, 74, 0, 0, 72, 0, 71, 0, 72, 0, 0, 0, 67, 0] },
    pop: { bpm: 126, ch: [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]], ld: [79, 0, 76, 0, 72, 0, 76, 79, 0, 81, 0, 79, 0, 76, 74, 0] },
    epic: { bpm: 100, ch: [[50, 57, 62, 65], [46, 53, 58, 65], [53, 57, 60, 65], [48, 55, 60, 64]], ld: [74, 0, 0, 0, 77, 0, 76, 74, 69, 0, 0, 0, 72, 0, 74, 0] }
  };
  function near(m, ch) { var b = m, bd = 99; ch.forEach(function (c) { for (var k = -24; k <= 36; k += 12) { var d = Math.abs(c + k - m); if (d < bd) { bd = d; b = c + k; } } }); return b; }
  function kick(t, g) { O(t, .32, 'sine', 150, 42, g, { sw: .1, to: mus }); N(t, .02, 'highpass', 3000, 3000, g * .25, { to: mus }); }
  function hat(t, g) { N(t, .05, 'highpass', 7500, 8000, g, { to: mus, a: .002 }); }
  function snare(t, g) { N(t, .17, 'highpass', 1700, 2600, g, { to: mus, a: .002 }); O(t, .12, 'triangle', 220, 150, g * .7, { to: mus }); }
  function play(i, t, name, L) {
    var s = ST[name], bar = (i >> 4) % 4, k = i % 16, ch = s.ch[bar], b = 60 / s.bpm, odd = (i >> 6) % 2, m;
    if (name === 'chill') {
      if (k === 0) ch.forEach(function (n, j) { O(t, b * 4.2, 'triangle', hz(n), hz(n), .15, { a: .9, lp: 900, to: mus, det: j % 2 ? 6 : -6 }); });
      if (k % 2 === 0) { m = ch[[0, 2, 3, 1, 2, 3, 1, 2][k / 2]] + 12; O(t, .9, 'sine', hz(m), hz(m), .17, { to: mus }); O(t, .16, 'triangle', hz(m + 12), hz(m + 12), .05, { to: mus }); }
      if (L > 1 && (k === 0 || k === 7 || k === 10)) O(t, b * 1.3, 'sine', hz(ch[0] - 12), hz(ch[0] - 12), .42, { to: mus });
      if (L > 2) { if (k === 0 || k === 10) kick(t, .5); if (k === 4 || k === 12) snare(t, .13); if (L > 3 && k % 2) hat(t, .05); }
      if (L > 4 && s.ld[k]) { m = near(s.ld[k] + (odd ? 2 : 0), ch); O(t, 1, 'sine', hz(m), hz(m), .2, { a: .03, to: mus }); }
      if (L > 5 && k === 0) ch.forEach(function (n) { O(t, b * 4, 'sawtooth', hz(n + 12), hz(n + 12), .03, { a: 1, lp: 1600, to: mus }); });
    } else if (name === 'pop') {
      m = ch[[0, 1, 2, 3, 2, 1, 2, 3][k % 8]] + (k > 7 ? 12 : 0); O(t, .13, 'square', hz(m), hz(m), .085, { lp: 3200, to: mus });
      if (L > 1 && k % 4 === 2) O(t, .2, 'sawtooth', hz(ch[0] - 24 + (k === 14 ? 12 : 0)), hz(ch[0] - 24 + (k === 14 ? 12 : 0)), .36, { lp: 900, lp2: 260, to: mus });
      if (L > 2) { if (k % 4 === 0) kick(t, .62); if (k === 4 || k === 12) snare(t, .24); if (L > 3 && k % 4 === 2) hat(t, .12); if (L > 3 && k % 2) hat(t, .05); }
      if (L > 3 && (k === 0 || k === 3 || k === 6 || k === 11)) ch.slice(0, 3).forEach(function (n, j) { O(t, .22, 'sawtooth', hz(n + 12), hz(n + 12), .055, { lp: 4200, lp2: 900, det: j * 7 - 7, to: mus }); });
      if (L > 4 && s.ld[k]) { m = near(s.ld[k] + (odd ? 3 : 0), ch); O(t, .22, 'square', hz(m), hz(m), .12, { lp: 5000, to: mus }); O(t, .22, 'sawtooth', hz(m), hz(m), .05, { det: 12, to: mus }); }
    } else {
      if (k % 2 === 0) { m = ch[[0, 1, 2, 1, 3, 2, 1, 2][k / 2]]; [-7, 7].forEach(function (d) { O(t, .2, 'sawtooth', hz(m), hz(m), k % 8 ? .075 : .12, { lp: 2400, lp2: 600, det: d, to: mus }); }); }
      if (k === 0) [0, 7].forEach(function (d) { O(t, b * 4, 'sawtooth', hz(ch[0] - 12), hz(ch[0] - 12), .11, { a: .4, lp: 420, det: d, to: mus }); });
      if (L > 1 && (k === 0 || k === 3 || k === 6 || k === 10 || k === 12 || (k === 14 && bar === 3))) { O(t, .5, 'sine', k ? 120 : 95, 46, k ? .42 : .7, { sw: .16, to: mus }); N(t, .12, 'lowpass', 900, 200, .22, { to: mus }); }
      if (L > 3 && (k === 4 || k === 12)) snare(t, .2); if (L > 3 && bar === 3 && k > 11) snare(t, .1 + (k - 12) * .04);
      if (L > 2 && k === 0) ch.forEach(function (n) { O(t, b * 4, 'triangle', hz(n + 12), hz(n + 12), .07, { a: .8, lp: 1500, to: mus }); });
      if (L > 4 && s.ld[k]) { m = near(s.ld[k] + (odd ? 3 : 0), ch); [0, -12].forEach(function (x) { O(t, .75, 'sawtooth', hz(m + x), hz(m + x), .085, { a: .04, lp: 800, lp2: 2600, to: mus }); }); }
    }
  }
  function loop() { if (!C || !S.on || C.state !== 'running') return; if (nextT < C.currentTime - .3) nextT = C.currentTime + .05; while (nextT < C.currentTime + .22) { play(step, nextT, S.style, S.layers); step++; nextT += 60 / ST[S.style].bpm / 4; } }
  S.music = function (n) { if (n && n !== S.style) { S.style = n; step = 0; } if (!S.on || !boot()) return; if (!timer) { nextT = C.currentTime + .08; timer = setInterval(loop, 60); } };
  S.toggle = function () { S.on = !S.on; if (C) out.gain.setTargetAtTime(S.on ? .9 : 0, C.currentTime, .05); if (S.on) S.music(); return S.on; };
  // untuk uji volume tanpa pengeras suara
  S.render = function (what, dur) { var keep = [C, out, sfx, mus, duckG, nb], X = new OfflineAudioContext(2, 44100 * dur, 44100); kit(X); if (ST[what]) { var t = .05, i = 0, st = 60 / ST[what].bpm / 4; while (t < dur) { play(i++, t, what, 7); t += st; } } else FX[what](.05, what === 'water' || what === 'crowd' ? dur - .5 : what === 'riser' ? 2 : what === 'tap' ? 3 : undefined); C = keep[0]; out = keep[1]; sfx = keep[2]; mus = keep[3]; duckG = keep[4]; nb = keep[5]; return X.startRendering().then(function (b) { var d = b.getChannelData(0), p = 0, r = 0; for (var i = 0; i < d.length; i++) { p = Math.max(p, Math.abs(d[i])); r += d[i] * d[i]; } return { peak: +p.toFixed(2), rms: +Math.sqrt(r / d.length).toFixed(3) }; }); };
  S.names = Object.keys(FX); S.ctx = function () { return C; };
  window.DBSuara = S;
})();
