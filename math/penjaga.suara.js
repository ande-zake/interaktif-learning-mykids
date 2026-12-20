/*
 * SUARA SINEMATIK JURUS (dibuat langsung oleh Web Audio, tanpa file suara)
 *   PWSuara.on = true/false          mengikuti tombol Suara
 *   PWSuara.ult(id)                  suara satu jurus; waktunya sama dengan penjaga.jurus.js: serangan mulai 1,05 dtk, kena 1,8 dtk
 *   PWSuara.tap(n)                   suara ketukan POWER ke-n
 *   PWSuara.render(ctx, id)          menulis suara ke AudioContext mana pun (dipakai juga untuk menguji volume)
 * Semua suara lewat satu kompresor supaya tidak pernah pecah atau terlalu keras.
 */
(function () {
  'use strict';
  var S = 1.05, HIT = 1.8, live = null;

  function kit(ctx) {
    if (ctx._pw) return ctx._pw;
    var i, c, len = ctx.sampleRate * 2, nb = ctx.createBuffer(1, len, ctx.sampleRate), nd = nb.getChannelData(0);
    for (i = 0; i < len; i++) nd[i] = Math.random() * 2 - 1;
    var ir = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 1.9), ctx.sampleRate);   // gema ruangan besar
    for (c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
    var master = ctx.createGain(), comp = ctx.createDynamicsCompressor(), rev = ctx.createConvolver(), wet = ctx.createGain();
    master.gain.value = 0.5; comp.threshold.value = -16; comp.ratio.value = 9; comp.attack.value = 0.004; comp.release.value = 0.2; wet.gain.value = 0.34; rev.buffer = ir;
    master.connect(comp); master.connect(rev); rev.connect(wet); wet.connect(comp);
    var lim = ctx.createWaveShaper(), cv = new Float32Array(1025); for (i = 0; i < 1025; i++) cv[i] = 0.92 * Math.tanh((i - 512) / 512 * 1.7);   // batas halus: lebih penuh, tidak pernah pecah
    lim.curve = cv; comp.connect(lim); lim.connect(ctx.destination);

    function env(t, dur, g, a) { var e = ctx.createGain(); a = Math.min(a || 0.01, dur * 0.9); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(g, t + a); e.gain.exponentialRampToValueAtTime(0.0001, t + dur); e.connect(master); return e; }
    // desis yang disaring: angin, api, ombak, ledakan
    function N(t, dur, type, f0, f1, g, o) {
      o = o || {}; var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = nb; s.loop = true; f.type = type; f.Q.value = o.q || 0.8;
      f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + (o.sweep || dur)); s.connect(f); f.connect(env(t, dur, g, o.a)); s.start(t, Math.random()); s.stop(t + dur + 0.02);
    }
    // nada yang meluncur
    function O(t, dur, wave, f0, f1, g, o) {
      o = o || {}; var s = ctx.createOscillator(), end = s; s.type = wave; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(f1, t + (o.sweep || dur)); if (o.det) s.detune.value = o.det;
      if (o.lp) { var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(o.lp, t); f.frequency.exponentialRampToValueAtTime(o.lp2 || o.lp, t + dur); s.connect(f); end = f; }
      end.connect(env(t, dur, g, o.a)); s.start(t); s.stop(t + dur + 0.02);
    }
    var K = {
      N: N, O: O,
      boom: function (t, g) { O(t, 1.3, 'sine', 165, 30, 0.95 * g, { sweep: 0.5 }); O(t, 0.5, 'triangle', 90, 38, 0.5 * g); N(t, 1.1, 'lowpass', 2600, 70, 0.75 * g, { a: 0.004 }); N(t, 0.09, 'highpass', 2500, 5000, 0.35 * g, { a: 0.002 }); },
      drum: function (t, g) { O(t, 0.42, 'sine', 190, 52, 0.7 * g, { sweep: 0.16 }); N(t, 0.1, 'lowpass', 1800, 300, 0.3 * g, { a: 0.002 }); },
      rise: function (t, dur, g) { N(t, dur, 'bandpass', 260, 5200, 0.3 * g, { a: dur * 0.85, q: 1.4 }); O(t, dur, 'sawtooth', 55, 220, 0.1 * g, { a: dur * 0.85, lp: 300, lp2: 2600 }); O(t, dur, 'sawtooth', 55.7, 222, 0.1 * g, { a: dur * 0.85, lp: 300, lp2: 2600 }); },
      whoosh: function (t, dur, g) { N(t, dur, 'bandpass', 500, 3400, 0.5 * g, { a: dur * 0.45, q: 1.1, sweep: dur * 0.5 }); },
      shing: function (t, g) { [2093, 3136, 4450, 6270].forEach(function (f, i) { O(t, 0.75 - i * 0.1, 'sine', f, f * 1.004, 0.085 * g / (1 + i * 0.4), { a: 0.004 }); }); N(t, 0.16, 'highpass', 5200, 9000, 0.2 * g, { a: 0.003 }); },
      pad: function (t, dur, notes, g, lp) { notes.forEach(function (f) { [-9, 7].forEach(function (d) { O(t, dur, 'sawtooth', f, f, 0.06 * g, { a: dur * 0.3, det: d, lp: lp || 500, lp2: (lp || 500) * 4 }); }); }); },
      spark: function (t, notes, gap, g) { notes.forEach(function (f, i) { O(t + i * gap, 0.6, 'sine', f, f, 0.12 * g, { a: 0.006 }); O(t + i * gap, 0.3, 'triangle', f * 2, f * 2, 0.04 * g, { a: 0.004 }); }); },
      zap: function (t, g) { O(t, 0.22, 'sawtooth', 2600, 70, 0.22 * g, { a: 0.002 }); N(t, 0.3, 'highpass', 1500, 4200, 0.45 * g, { a: 0.002 }); N(t + 0.05, 0.5, 'lowpass', 700, 90, 0.5 * g, { a: 0.01 }); },
      crack: function (t, g) { for (var j = 0; j < 5; j++) N(t + j * 0.028, 0.07, 'highpass', 2800 + j * 600, 7000, 0.28 * g, { a: 0.001 }); [2637, 3520, 4186].forEach(function (f, j) { O(t + j * 0.02, 0.4, 'sine', f, f * 0.98, 0.07 * g, { a: 0.002 }); }); }
    };
    ctx._pw = K; return K;
  }

  /* ---------- resep tiap jurus (detik sejak mulai) ---------- */
  var R = {
    angin: function (k, t) { [0, 0.2, 0.4].forEach(function (d) { k.whoosh(t + S + d, 0.34, 1); }); k.shing(t + HIT - 0.06, 1); k.boom(t + HIT, 0.6); },
    hujan: function (k, t) { for (var i = 0; i < 10; i++) { k.N(t + S + 0.12 + i * 0.062, 0.12, 'bandpass', 4200, 1400, 0.3, { a: 0.02, q: 3 }); k.drum(t + S + 0.2 + i * 0.062, 0.3); } k.shing(t + S, 0.8); k.shing(t + HIT, 1); k.boom(t + HIT, 0.8); },
    ombak: function (k, t) { k.N(t + S - 0.1, 1.5, 'lowpass', 260, 2600, 0.8, { a: 0.75, sweep: 0.85 }); k.N(t + HIT, 1.5, 'bandpass', 2400, 420, 0.7, { a: 0.02 }); k.boom(t + HIT, 0.9); k.spark(t + HIT + 0.25, [1319, 988, 1568, 1175], 0.07, 0.6); },
    petir: function (k, t) { k.N(t + 0.2, 1.5, 'lowpass', 90, 220, 0.7, { a: 0.7 }); [1.15, 1.32, 1.46, 1.6].forEach(function (d, i) { k.zap(t + d, 0.45 + i * 0.08); }); k.zap(t + HIT, 1); k.zap(t + HIT + 0.07, 0.8); k.boom(t + HIT, 1); k.N(t + HIT + 0.2, 1.4, 'lowpass', 380, 60, 0.7, { a: 0.05 }); },
    sinar: function (k, t) { k.pad(t + 0.3, 2.4, [130.8, 196, 261.6, 329.6, 392], 1.1, 700); k.spark(t + 0.5, [523, 659, 784, 1047, 1319], 0.09, 0.8); k.O(t + 1.45, 1.1, 'sawtooth', 110, 440, 0.2, { a: 0.3, lp: 500, lp2: 4000 }); k.N(t + 1.45, 1.15, 'bandpass', 900, 3600, 0.45, { a: 0.3 }); k.boom(t + HIT, 0.9); },
    pusaran: function (k, t) { for (var i = 0; i < 9; i++) k.O(t + 0.35 + i * (0.2 - i * 0.012), 0.06, 'square', i % 2 ? 1500 : 2000, i % 2 ? 1400 : 1900, 0.1, { a: 0.002 }); k.O(t + S, 0.75, 'sine', 900, 60, 0.4, { a: 0.1 }); k.N(t + S, 0.75, 'bandpass', 4000, 200, 0.4, { a: 0.3, q: 2 }); [261.6, 523, 784, 1245].forEach(function (f) { k.O(t + HIT, 1.8, 'sine', f, f, 0.16, { a: 0.005 }); }); k.crack(t + HIT, 1); k.boom(t + HIT, 0.9); },
    es: function (k, t) { k.N(t + 0.2, 1.4, 'highpass', 3500, 7500, 0.16, { a: 0.8 }); for (var i = 0; i < 8; i++) k.crack(t + S + i * 0.075, 0.28 + i * 0.03); k.spark(t + 1.5, [2093, 2637, 3136], 0.05, 0.6); k.crack(t + HIT, 1.3); k.crack(t + HIT + 0.09, 1); k.boom(t + HIT, 0.85); k.spark(t + HIT + 0.2, [3136, 2637, 2093, 1568, 1319], 0.08, 0.6); },
    sakura: function (k, t) { k.spark(t + 0.35, [587, 698, 880, 1175], 0.16, 1); for (var i = 0; i < 7; i++) { k.whoosh(t + S + 0.08 + i * 0.085, 0.16, 0.7); k.shing(t + S + 0.1 + i * 0.085, 0.45); } k.shing(t + HIT, 1.3); k.boom(t + HIT, 0.75); k.spark(t + HIT + 0.2, [1175, 880, 698, 587], 0.13, 0.8); },
    api: function (k, t) { k.pad(t + 0.1, 2.3, [73.4, 110, 146.8, 174.6], 1.5, 400); k.O(t + S - 0.15, 0.85, 'sawtooth', 70, 190, 0.34, { a: 0.25, lp: 420, lp2: 1500 }); k.O(t + S - 0.15, 0.85, 'sawtooth', 73, 178, 0.34, { a: 0.25, lp: 420, lp2: 1500 }); k.N(t + S - 0.1, 1, 'bandpass', 350, 1500, 0.9, { a: 0.5, q: 0.6 }); k.boom(t + HIT, 1.15); k.N(t + HIT, 1.6, 'bandpass', 1400, 260, 0.8, { a: 0.02, q: 0.5 }); },
    meteor: function (k, t) { k.drum(t + 0.3, 0.8); k.drum(t + 0.6, 0.9); k.drum(t + 0.9, 1); k.O(t + S, 0.76, 'sine', 1500, 130, 0.2, { a: 0.3 }); k.N(t + S - 0.1, 0.9, 'lowpass', 300, 2400, 0.9, { a: 0.75 }); k.boom(t + HIT, 1.35); k.boom(t + HIT + 0.16, 0.8); k.N(t + HIT + 0.1, 1.7, 'lowpass', 600, 60, 0.9, { a: 0.05 }); },
    bayangan: function (k, t) { k.O(t + 0.2, 0.9, 'sine', 70, 50, 0.6, { a: 0.4 }); for (var i = 0; i < 5; i++) { k.whoosh(t + S + 0.02 + i * 0.11, 0.15, 1); k.N(t + S + 0.06 + i * 0.11, 0.06, 'highpass', 5000, 8000, 0.25, { a: 0.002 }); } k.shing(t + HIT, 1.5); k.shing(t + HIT + 0.06, 1); k.shing(t + HIT + 0.12, 0.8); k.boom(t + HIT, 0.95); },
    supernova: function (k, t) { k.O(t + 0.2, 1.5, 'sine', 48, 28, 0.9, { a: 0.8 }); k.pad(t + 0.2, 1.5, [65.4, 98, 103.8, 155.6], 1.5, 300); k.N(t + S, 0.66, 'bandpass', 3800, 130, 0.7, { a: 0.5, q: 2.2 }); k.O(t + S, 0.64, 'sawtooth', 700, 40, 0.16, { a: 0.4, lp: 2500, lp2: 200 }); k.boom(t + HIT, 1.5); k.boom(t + HIT + 0.1, 1); k.pad(t + HIT, 2, [130.8, 196, 261.6, 392, 523], 1.7, 900); k.spark(t + HIT + 0.2, [1047, 1319, 1568, 2093, 2637, 3136], 0.09, 0.9); }
  };

  function render(ctx, id, at) {
    var k = kit(ctx), t = at == null ? ctx.currentTime + 0.03 : at;
    k.rise(t, S, 0.9); k.whoosh(t + 0.18, 0.22, 0.8); k.shing(t + 0.32, 0.7); k.drum(t + 0.3, 0.8);   // mengumpulkan tenaga + nama jurus muncul
    (R[id] || R.angin)(k, t);
  }
  function open() { live = live || new (window.AudioContext || window.webkitAudioContext)(); if (live.state === 'suspended') live.resume(); }
  window.addEventListener('pointerup', function un() { try { open(); kit(live); } catch (e) { /* tanpa suara */ } window.removeEventListener('pointerup', un); });   // iPad: suara baru boleh setelah ketukan pertama
  window.PWSuara = {
    on: true, has: function (id) { return !!R[id]; }, render: render, ids: Object.keys(R),
    tap: function (n) {   // ketukan POWER, makin tinggi
      if (!this.on || !live) return;
      try { var k = kit(live), t = live.currentTime; k.O(t, 0.16, 'square', 330 + n * 55, 660 + n * 90, 0.12, { a: 0.004 }); k.drum(t, 0.35); } catch (e) { /* tanpa suara */ }
    },
    ult: function (id) {
      if (!this.on) return;
      try { open(); render(live, id); } catch (e) { /* tanpa suara */ }
    }
  };
})();
