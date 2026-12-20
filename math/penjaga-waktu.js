/*
 * PENJAGA WAKTU · game belajar jam (Bab 1–3)
 * ------------------------------------------
 * Alur tiap bab: latihan guru → 3 Kabut kecil (dengan bantuan) → 1 Kabut besar (5 soal, tanpa bantuan).
 * Jawaban = serangan. Salah tidak membuat kalah: Tiko menjelaskan, lalu muncul soal serupa.
 * Jarum PENDEK selalu biru, jarum PANJANG selalu merah.
 * Butuh: shared/progress.js, penjaga-waktu.figur.js
 */
(function () {
  'use strict';
  var ID = 'math/penjaga-waktu', F = window.PWFigur, P = window.TamanProgress;
  var game = document.getElementById('game');

  /* ================= data tersimpan ================= */
  var save = Object.assign({ hero: null, ch: {}, errs: {}, sound: true }, P.getData(ID));
  function store() {
    P.setData(ID, save);
    var s = 0; [1, 2, 3].forEach(function (c) { s += save.ch[c] || 0; });
    P.setStars(ID, s, 9);
  }

  /* ================= util ================= */
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[ri(0, a.length - 1)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = ri(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function h12(h) { h = ((h % 12) + 12) % 12; return h === 0 ? 12 : h; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tm(h, m) { return h12(h) + ':' + pad(m); }
  function stage(figEl) { var s = el('div', 'stage'); s.appendChild(figEl); return s; }

  var ctx;
  function tone(notes, type, gap) {
    if (!save.sound) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * (gap || 0.1);
        o.type = type || 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.24);
      });
    } catch (e) { /* tanpa suara */ }
  }
  var SND = { tap: function () { tone([620]); }, hit: function () { tone([392, 523, 784]); }, block: function () { tone([240, 200], 'sine', 0.14); }, gong: function () { tone([330, 660], 'sine', 0.02); }, win: function () { tone([523, 659, 784, 1047, 1319], 'triangle', 0.13); } };
  function speak(html) {
    try {
      var d = el('div', '', html.replace(/<br>/g, '. ')), u = new SpeechSynthesisUtterance(d.textContent.replace(/(\d+):(\d\d)/g, '$1 lewat $2 menit'));
      speechSynthesis.cancel(); u.lang = 'id-ID'; u.rate = 0.92; speechSynthesis.speak(u);
    } catch (e) { /* abaikan */ }
  }

  /* ================= JAM yang bisa diputar =================
     mode 'h' (jarum pendek saja; nilai = jam pecahan 0–12), 'm' (jarum panjang saja; 0–55), 'hm' (total menit 0–719) */
  function clockSVG(o) {
    var C = 120, s = '<circle cx="120" cy="120" r="114" fill="#fff" stroke="#334155" stroke-width="7"/>', i, a;
    if (o.sector != null) {   // daerah "jam H"
      var a1 = o.sector * Math.PI / 6, a2 = a1 + Math.PI / 6;
      s += '<path d="M120 120L' + (C + 104 * Math.sin(a1)) + ' ' + (C - 104 * Math.cos(a1)) + 'A104 104 0 0 1 ' + (C + 104 * Math.sin(a2)) + ' ' + (C - 104 * Math.cos(a2)) + 'Z" fill="#DBEAFE"/>';
    }
    for (i = 0; i < 60; i++) {
      a = i * Math.PI / 30; var big = i % 5 === 0;
      s += '<line x1="' + (C + 109 * Math.sin(a)).toFixed(1) + '" y1="' + (C - 109 * Math.cos(a)).toFixed(1) + '" x2="' + (C + (big ? 99 : 104) * Math.sin(a)).toFixed(1) + '" y2="' + (C - (big ? 99 : 104) * Math.cos(a)).toFixed(1) + '" stroke="#64748B" stroke-width="' + (big ? 3 : 1) + '"/>';
    }
    for (i = 1; i <= 12; i++) {
      a = i * Math.PI / 6;
      s += '<text x="' + (C + 84 * Math.sin(a)).toFixed(1) + '" y="' + (C - 84 * Math.cos(a) + 7.5).toFixed(1) + '" font-size="21" font-weight="bold" text-anchor="middle" fill="#1E293B">' + i + '</text>';
      if (o.mins) s += '<text x="' + (C + 60 * Math.sin(a)).toFixed(1) + '" y="' + (C - 60 * Math.cos(a) + 5).toFixed(1) + '" font-size="13" font-weight="bold" text-anchor="middle" fill="#E11D48">' + (i * 5) % 60 + '</text>';
    }
    function hand(deg, len, w, col, ghost, knob) {
      return '<g transform="rotate(' + deg.toFixed(2) + ' 120 120)"' + (ghost ? ' opacity=".9"' : '') + '><line x1="120" y1="' + (ghost ? 120 : 130) + '" x2="120" y2="' + (C - len) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (ghost ? ' stroke-dasharray="2 ' + (w + 4) + '"' : '') + '/>' +
        (ghost ? '' : '<path d="M120 ' + (C - len - 13) + 'l' + w + ' 15h' + (-2 * w) + 'z" fill="' + col + '"/>') +
        (knob ? '<circle cx="120" cy="' + (C - (len > 60 ? 50 : 27)) + '" r="11" fill="' + col + '" stroke="#fff" stroke-width="3"/>' : '') + '</g>';
    }
    if (o.ghost) {
      if (o.ghost.h != null) s += hand(o.ghost.h * 30, 46, 9, '#16A34A', true);
      if (o.ghost.m != null) s += hand(o.ghost.m * 6, 78, 6, '#16A34A', true);
    }
    if (o.h != null) s += hand(o.h * 30, 46, 10, '#2563EB', false, o.knob);
    if (o.m != null) s += hand(o.m * 6, 70, 6, '#E11D48', false, o.knob);
    return s + '<circle cx="120" cy="120" r="8" fill="#1E293B"/>';
  }
  function pic(h, m, extra) { return '<svg class="clock still" viewBox="0 0 240 240" role="img" aria-label="jam">' + clockSVG(Object.assign({ h: h, m: m }, extra || {})) + '</svg>'; }

  function Clock(host, o) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), v = o.value || 0, live = true, opt = { mins: o.mins }, me;
    svg.setAttribute('viewBox', '0 0 240 240'); svg.setAttribute('class', 'clock'); svg.setAttribute('tabindex', '0');
    svg.setAttribute('role', 'slider'); svg.setAttribute('aria-label', 'Jam. Putar jarumnya, atau pakai tombol panah.');
    host.appendChild(svg);
    function hands() {
      if (o.mode === 'h') return { h: v };
      if (o.mode === 'm') return { m: v };
      return { h: v / 60, m: v % 60 };
    }
    function draw() {
      var q = hands();
      svg.innerHTML = clockSVG(Object.assign({ knob: live, sector: o.sector ? Math.floor(v + 1e-6) % 12 : null }, opt, q));
      svg.setAttribute('aria-valuetext', o.mode === 'h' ? 'jarum pendek di ' + v.toFixed(1) : o.mode === 'm' ? v + ' menit' : tm(Math.floor(v / 60), v % 60));
    }
    function set(nv, user) {
      var mod = o.mode === 'h' ? 12 : o.mode === 'm' ? 60 : 720, old = v;
      v = ((nv % mod) + mod) % mod; draw();
      if (user && o.onChange && v !== old) o.onChange(v, nv - old);
    }
    function ang(e) {
      var r = svg.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      return { d: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, r: Math.sqrt(x * x + y * y) / r.width * 240 };
    }
    function gap(a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
    var drag = null;
    function turn(p) {
      if (drag === 'h') {
        if (o.mode === 'h') { var h = p.d / 30, n = Math.round(h); set(Math.abs(h - n) < 0.07 ? n : h, true); }
        else { var mm = v % 60, hh = Math.round(p.d / 30 - mm / 60); set((((hh % 12) + 12) % 12) * 60 + mm, true); }
      } else {
        var m = (Math.round(p.d / 30) * 5) % 60;
        if (o.mode === 'm') set(m, true);
        else { var dl = m - v % 60; if (dl > 30) dl -= 60; if (dl < -30) dl += 60; if (dl) set(v + dl, true); }
      }
    }
    svg.addEventListener('pointerdown', function (e) {
      if (!live) return;
      var p = ang(e), q = hands();
      if (o.mode !== 'hm') drag = o.mode;
      else {
        var gh = gap(p.d, q.h * 30), gm = gap(p.d, q.m * 6);
        drag = Math.abs(gh - gm) < 14 ? (p.r > 42 ? 'm' : 'h') : gh < gm ? 'h' : 'm';
      }
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ }
      if (o.mode !== 'hm') turn(p);
      e.preventDefault();
    });
    svg.addEventListener('pointermove', function (e) { if (live && drag) turn(ang(e)); });
    ['pointerup', 'pointercancel'].forEach(function (k) { svg.addEventListener(k, function () { drag = null; }); });
    svg.addEventListener('keydown', function (e) {
      var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (!d || !live) return;
      e.preventDefault();
      if (o.mode === 'h') set(Math.round((v + d * 0.25) * 4) / 4, true); else if (o.mode === 'm') set(v + d * 5, true); else set(v + d * (e.shiftKey ? 60 : 5), true);
    });
    draw();
    me = { get: function () { return v; }, set: set, lock: function (ghost) { live = false; drag = null; opt.ghost = ghost; svg.setAttribute('class', 'clock still'); draw(); } };
    return me;
  }

  /* ================= BAB ================= */
  var CH = {
    1: { t: 'Jarum Pendek', m: 'Arun, penjaga fajar', foe: 'Kabut Lupa', boss: 'Kabut Besar Lupa-Jam', needle: ['#F59E0B', 'Jarum Fajar'], move: ['Sinar Fajar!', 'Tebasan Pagi!'],
      small: ['set1', 'read1', 'between1'], bossQ: ['between1', 'near1', 'set1', 'between1', 'near1'] },
    2: { t: 'Jarum Panjang', m: 'Gentala, penabuh genta', foe: 'Kabut Hitung', boss: 'Kabut Besar Bongkah-Menit', needle: ['#16A34A', 'Jarum Genta'], move: ['Lompatan Lima!', 'Gema Genta!'],
      small: ['set2', 'read2', 'set2'], bossQ: ['read2', 'set2', 'num2', 'read2', 'set2'] },
    3: { t: 'Dua Jarum', m: 'Si Kembar Jarum', foe: 'Kabut Tukar', boss: 'Kabut Besar Si Ruwet', needle: ['#DB2777', 'Jarum Kembar'], move: ['Putaran Kembar!', 'Serangan Dua Jarum!'],
      small: ['read3', 'set3', 'pick3'], bossQ: ['read3', 'set3', 'pick3', 'read3', 'set3'] }
  };
  var ERR = { hourNext: 'jam yang belum sampai (7:45 dibaca 8:45)', near: 'arti "hampir" dan "lewat sedikit"', minuteNumber: 'angka di jam = kelipatan 5 menit', count5: 'menghitung lompat 5', swap: 'jarum pendek dan panjang tertukar', hour: 'posisi jarum pendek', minute: 'posisi jarum panjang' };
  var SH = '<span class="s">jarum pendek</span>', LO = '<span class="l">jarum panjang</span>';

  function opts(ok, wrongs) {   // wrongs: [label, tag, penjelasan]
    var out = [{ html: ok, ok: true }], seen = {}; seen[ok] = 1;
    wrongs.forEach(function (w) { if (out.length < 4 && !seen[w[0]]) { seen[w[0]] = 1; out.push({ html: w[0], tag: w[1], why: w[2] }); } });
    return shuffle(out);
  }
  function circ(a, b, n) { var d = ((a - b) % n + n) % n; return d > n / 2 ? d - n : d; }

  /* setiap pembuat soal: {text, en, clock|null, options|check, reveal, good} */
  var GEN = {
    set1: function () {
      var H = ri(1, 12);
      return { text: 'Arahkan ' + SH + ' ke <b>jam ' + H + '</b>.', en: H + ' o\'clock', set: 'h', start: h12(H + ri(3, 9)) % 12, reveal: { h: H }, good: 'Tepat! Jarum pendek di angka ' + H + ' = jam ' + H + '.',
        check: function (v) {
          if (Math.abs(circ(v, H, 12)) <= 0.13) return { ok: true };
          return { tag: 'hour', why: 'Untuk jam ' + H + ', jarum pendek harus <b>tepat</b> menunjuk angka ' + H + '. Lihat garis hijau.' };
        } };
    },
    read1: function () {
      var H = ri(1, 12);
      return { text: SH.replace('j', 'J') + ' menunjuk jam berapa?', en: 'What hour is it?', clock: { h: H }, good: 'Benar, jam ' + H + '!',
        options: opts('Jam ' + H, [[H + 1, 1], [H - 1, 1], [H + 6, 1]].map(function (x) { return ['Jam ' + h12(x[0]), 'hour', 'Ikuti jarum birunya sampai ke ujung. Angkanya <b>' + H + '</b>.']; })) };
    },
    between1: function (aid) {
      var H = ri(1, 12), N = h12(H + 1), f = pick(aid ? [0.35, 0.5] : [0.4, 0.6, 0.75, 0.85]);
      return { text: 'Jarumnya di antara ' + H + ' dan ' + N + '. Sekarang jam berapa?', en: 'It is past…', clock: { h: H + f, sector: aid ? H % 12 : null }, good: 'Hebat! Jarum sudah lewat ' + H + ' tapi belum sampai ' + N + ', jadi masih jam ' + H + '.',
        options: opts('Jam ' + H + ' lewat', [
          ['Jam ' + N + ' lewat', 'hourNext', 'Jarum pendek <b>belum sampai</b> ' + N + '. Yang sudah dilewati angka ' + H + ', jadi masih <b>jam ' + H + '</b>.'],
          ['Jam ' + h12(H - 1) + ' lewat', 'hour', 'Cari angka terakhir yang <b>sudah dilewati</b> jarum. Itu angka ' + H + '.']]) };
    },
    near1: function () {
      var H = ri(1, 12), N = h12(H + 1), k = ri(0, 2);
      var t = [['jam ' + H + ' lewat sedikit', 'just after ' + H + ' o\'clock', 0.07, 0.42, 0.2], ['hampir jam ' + N, 'almost ' + N + ' o\'clock', 0.6, 0.94, 0.85], ['tengah-tengah antara jam ' + H + ' dan jam ' + N, 'halfway between ' + H + ' and ' + N, 0.36, 0.64, 0.5]][k];
      return { text: 'Arahkan ' + SH + ' ke <b>' + t[0] + '</b>.', en: t[1], set: 'h', start: (H + 6) % 12, reveal: { h: H + t[4] }, good: 'Mantap! Tepat di ' + t[0] + '.',
        check: function (v) {
          var d = circ(v, H, 12);
          if (d >= t[2] && d <= t[3]) return { ok: true };
          if (k === 1 && d > 0.94 && d < 2) return { tag: 'near', why: '<b>Hampir</b> jam ' + N + ' artinya <b>belum sampai</b> ' + N + '. Jarumnya harus berhenti sedikit <b>sebelum</b> ' + N + '.' };
          if (k === 0 && d <= 0.07 && d > -1) return { tag: 'near', why: '<b>Lewat sedikit</b> artinya <b>sudah melewati</b> angka ' + H + '. Geser sedikit ke arah ' + N + '.' };
          return { tag: 'near', why: 'Jarumnya harus ada <b>di antara</b> ' + H + ' dan ' + N + '. Lihat garis hijau.' };
        } };
    },
    set2: function () {
      var M = pick([5, 10, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
      return { text: 'Buat ' + LO + ' menunjuk <b>' + M + ' menit</b>.', en: M + ' minutes past', set: 'm', gong: true, start: 0, reveal: { m: M }, good: M + ' menit = angka ' + M / 5 + ', karena ' + M / 5 + ' × 5 = ' + M + '.',
        check: function (v) {
          if (v === M) return { ok: true };
          if (M <= 12 && v === (M * 5) % 60) return { tag: 'minuteNumber', why: 'Kamu menunjuk <b>angka ' + M + '</b>. Untuk menit, angka ' + M + ' artinya ' + M + ' × 5 = ' + M * 5 + ' menit. <b>' + M + ' menit</b> ada di angka ' + M / 5 + '.' };
          return { tag: 'count5', why: 'Jarummu di ' + v + ' menit. Hitung lompat 5 dari angka 12: ' + jumps(M) + '. Berhenti di angka <b>' + M / 5 + '</b>.' };
        } };
    },
    read2: function (aid) { var M = ri(1, 11) * 5; return { text: LO.replace('j', 'J') + ' menunjuk berapa menit?', en: 'How many minutes?', clock: { m: M, mins: aid }, good: 'Benar! Angka ' + M / 5 + ' = ' + M / 5 + ' × 5 = ' + M + ' menit.', options: minOpts(M) }; },
    num2: function () { var M = ri(3, 11) * 5; return { text: LO.replace('j', 'J') + ' di <b>angka ' + M / 5 + '</b>. Berapa menit?', en: 'The minute hand points to ' + M / 5 + '.', good: 'Benar! ' + M / 5 + ' × 5 = ' + M + ' menit.', options: minOpts(M) }; },
    read3: function (aid) {
      var t = time3(aid), H = t[0], M = t[1], n = h12(H + 1), o = [];
      if (M >= 30) o.push([tm(n, M), 'hourNext', 'Kamu membaca ' + tm(n, M) + '. Jarum pendek <b>belum sampai ' + n + '</b>, jadi masih <b>jam ' + H + '</b>.']);
      if (M) o.push([tm(M / 5, (H % 12) * 5), 'swap', 'Jarumnya tertukar! Yang <b class="s">pendek biru</b> = jam (' + H + '), yang <b class="l">panjang merah</b> = menit (' + M + ').']);
      if (M) o.push([tm(H, M / 5), 'minuteNumber', 'Jarum panjang di angka ' + M / 5 + ' bukan ' + M / 5 + ' menit, tapi ' + M / 5 + ' × 5 = <b>' + M + ' menit</b>.']);
      o.push([tm(n, M), 'hourNext', 'Jarum pendek menunjuk <b>' + H + '</b>, jadi jam ' + H + '.'], [tm(H, (M + 30) % 60), 'minute', 'Lihat lagi jarum panjang merah. Hitung lompat 5 sampai ke ujungnya: <b>' + M + ' menit</b>.'], [tm(H - 1, M), 'hour', 'Jarum pendek sudah lewat ' + H + ', jadi jam ' + H + '.']);
      return { text: 'Jam berapa sekarang?', en: 'What time is it?', clock: { h: H + M / 60, m: M, mins: aid }, good: 'Tepat! Jam ' + H + (M ? ' lewat ' + M + ' menit' : ' pas') + ' = ' + tm(H, M) + '.', options: opts(tm(H, M), o) };
    },
    set3: function (aid) {
      var t = time3(aid), H = t[0], M = t[1], T = (H % 12) * 60 + M;
      return { text: 'Putar kedua jarum ke <b>' + tm(H, M) + '</b>.', en: 'Set the clock to ' + tm(H, M) + '.', set: 'hm', mins: aid, start: ((H + ri(3, 8)) % 12) * 60, reveal: { h: H + M / 60, m: M }, good: 'Sempurna! Pendek di ' + (M ? 'antara ' + H + ' dan ' + h12(H + 1) : 'angka ' + H) + ', panjang di angka ' + (M / 5 || 12) + '.',
        check: function (v) {
          if (v === T) return { ok: true };
          var h = h12(Math.floor(v / 60)), m = v % 60;
          if (m === (H % 12) * 5 && Math.abs(circ(v / 60, M / 5, 12)) < 1) return { tag: 'swap', why: 'Jarumnya tertukar! Yang <b>pendek biru</b> untuk jam ' + H + ', yang <b>panjang merah</b> untuk ' + M + ' menit.' };
          if (m === M && h === h12(H - 1)) return { tag: 'hourNext', why: 'Jammu menunjukkan <b>' + tm(h, m) + '</b>. Jarum pendek harus <b>sudah lewat</b> angka ' + H + '.' };
          if (m === M) return { tag: 'hour', why: 'Menitnya sudah benar 👍 Sekarang jarum pendek: jammu menunjukkan ' + tm(h, m) + ', harusnya jam <b>' + H + '</b>.' };
          if (M <= 12 && m === (M * 5) % 60) return { tag: 'minuteNumber', why: M + ' menit bukan di angka ' + M + '. ' + M + ' menit ada di angka <b>' + (M / 5 || 12) + '</b>.' };
          return { tag: 'minute', why: 'Jammu menunjukkan ' + tm(h, m) + '. Untuk ' + M + ' menit, jarum panjang ada di angka <b>' + (M / 5 || 12) + '</b>.' };
        } };
    },
    pick3: function (aid) {
      var t, H, M; do { t = time3(aid); H = t[0]; M = t[1]; } while (!M || M / 5 === H);
      var up = M >= 30, h2 = up ? H + 1 : H + 2;
      return { text: 'Jam mana yang menunjukkan <b>' + tm(H, M) + '</b>?', en: 'Which clock shows ' + tm(H, M) + '?', clocks: true, good: 'Benar! Pendek di antara ' + H + ' dan ' + h12(H + 1) + ', panjang di angka ' + M / 5 + '.',
        options: opts(pic(H + M / 60, M), [
          [pic(M / 5, (H % 12) * 5), 'swap', 'Di jam itu jarumnya tertukar. Yang <b>pendek biru</b> harus menunjukkan jam ' + H + '.'],
          [pic(h2 + M / 60, M), up ? 'hourNext' : 'hour', 'Jam itu menunjukkan ' + tm(h2, M) + '. Untuk jam ' + H + ', jarum pendek ada di antara <b>' + H + ' dan ' + h12(H + 1) + '</b>.']]) };
    }
  };
  function jumps(M) { var a = []; for (var i = 5; i <= M; i += 5) a.push(i); return a.length > 6 ? a.slice(0, 3).join(', ') + ' … ' + M : a.join(', '); }
  function time3(aid) { return [ri(1, 12), pick(aid ? [0, 10, 15, 20, 30] : [5, 20, 25, 35, 40, 45, 45, 50, 55])]; }
  function minOpts(M) {
    return opts(M + ' menit', [
      [M / 5 + ' menit', 'minuteNumber', 'Angka ' + M / 5 + ' itu untuk <b>jam</b>. Untuk menit, kalikan 5: ' + M / 5 + ' × 5 = <b>' + M + ' menit</b>.'],
      [M + 5 + ' menit', 'count5', 'Kelebihan satu lompatan. ' + M / 5 + ' × 5 = <b>' + M + '</b>.'],
      [M - 5 + ' menit', 'count5', 'Kurang satu lompatan. ' + M / 5 + ' × 5 = <b>' + M + '</b>.'],
      [M + 10 + ' menit', 'count5', M / 5 + ' × 5 = <b>' + M + '</b>.']]);
  }

  /* latihan guru: setiap langkah selesai saat done(v, gerak) benar */
  var TRAIN = {
    1: [
      { say: 'Aku Arun! Ini ' + SH + '. Tugasnya menunjuk <b>JAM</b>. Putar ke angka <b>3</b>.', mode: 'h', v: 0, read: function (v) { return 'Jarum di ' + (Math.abs(v - Math.round(v)) < .1 ? 'angka ' + h12(Math.round(v)) : 'antara ' + h12(Math.floor(v)) + ' dan ' + h12(Math.floor(v) + 1)); }, done: function (v) { return Math.abs(v - 3) < 0.13; }, ok: 'Bagus! Itu jam 3.' },
      { say: 'Sekarang geser <b>pelan-pelan</b> dari 7 sampai <b>hampir 8</b>. Lihat tulisannya!', mode: 'h', v: 7, sector: true, read: function (v) { var f = v - Math.floor(v), h = h12(Math.floor(v)); return f < 0.1 ? 'Tepat jam ' + h : 'MASIH jam ' + h + (f > 0.7 ? ' (hampir ' + h12(h + 1) + ')' : ' lewat'); }, done: function (v) { return v > 7.7 && v < 7.97; }, ok: 'Ingat ya: lihat angka yang <b>sudah dilewati</b>. Belum sampai 8 = masih jam 7!' }
    ],
    2: [
      { say: 'Aku Gentala! Ini ' + LO + '. Setiap pukulan genta = lompat <b>5 menit</b>. Pukul sampai <b>15 menit</b>!', mode: 'm', v: 0, gong: true, mins: true, read: function (v) { return v ? jumps(v) + ' menit' : '0 menit'; }, done: function (v) { return v === 15; }, ok: 'Angka 3 = 3 lompatan = 15 menit. Jadi <b>3 × 5 = 15</b>.' },
      { say: 'Sekarang putar sampai <b>30 menit</b>. Angka merah kecil itu menitnya.', mode: 'm', v: 0, mins: true, read: function (v) { return 'Angka ' + (v / 5 || 12) + ' = ' + v + ' menit'; }, done: function (v) { return v === 30; }, ok: 'Setengah putaran = 30 menit. Angka di jam <b>dikali 5</b> jadi menit!' }
    ],
    3: [
      { say: 'Kami Si Kembar! Putar ' + LO + ' <b>satu putaran penuh</b>. Perhatikan si biru ikut berjalan!', mode: 'hm', v: 420, read: function (v) { return tm(Math.floor(v / 60), v % 60); }, done: function (v) { return v >= 480 && v < 520; }, ok: 'Satu putaran panjang = <b>60 menit</b>, dan si pendek pindah dari 7 ke 8.' },
      { say: 'Buat <b>7:45</b>. Lihat, si biru <b>hampir</b> di 8, tapi belum sampai!', mode: 'hm', v: 420, mins: true, read: function (v) { return tm(Math.floor(v / 60), v % 60); }, done: function (v) { return v === 465; }, ok: 'Cara membaca: <b>1. Biru dulu</b> (jam yang sudah dilewati), <b>2. Merah</b> (menit).' }
    ]
  };

  /* ================= LAYAR: buat pendekar ================= */
  var SKIN = ['#FFDBAC', '#F1C27D', '#D9A066', '#A86B3C', '#6F4424'];
  var HAIRC = ['#3F2A1D', '#1E293B', '#B45309', '#0D9488', '#7C3AED', '#EAB308', '#DB6B97'];
  var CLOAK = ['#0EA5E9', '#DC2626', '#EA580C', '#15803D', '#7C3AED', '#334155', '#DB2777'];
  function needles() { var n = [['#94A3B8', 'Jarum Besi']]; [1, 2, 3].forEach(function (c) { if (save.ch[c]) n.push(CH[c].needle); }); return n; }

  function nav(map) { document.getElementById('nav-map').hidden = !map; document.getElementById('nav-menu').hidden = !!map; }
  function screen() { game.innerHTML = ''; window.scrollTo(0, 0); }

  function makerScreen() {
    screen(); nav(!!save.hero);
    var h = Object.assign({ name: '', sex: 'l', skin: SKIN[1], hair: 'pendek', hairC: HAIRC[0], cloak: CLOAK[0], needle: '#94A3B8' }, save.hero || {});
    var box = el('section', 'card-w'), grid = el('div', 'maker'), view = el('div', 'stage'), side = el('div');
    box.appendChild(el('h1', '', '🕰️ Penjaga Waktu'));
    box.appendChild(el('p', '', 'Kabut mengacaukan semua jam di Desa Jam! Buat pendekarmu, lalu selamatkan waktunya.')).style.margin = '6px 0 12px';
    grid.appendChild(view); grid.appendChild(side); box.appendChild(grid); game.appendChild(box);
    var ry = 22, down = null;
    function draw() { view.innerHTML = ''; var f = F.hero(h); f.style.setProperty('--ry', ry + 'deg'); view.appendChild(f); }
    view.addEventListener('pointerdown', function (e) { down = [e.clientX, ry]; });
    window.addEventListener('pointermove', function (e) { if (down && view.isConnected) { ry = down[1] + (e.clientX - down[0]) * 0.8; view.firstChild.style.setProperty('--ry', ry + 'deg'); } });
    window.addEventListener('pointerup', function () { down = null; });
    var nm = el('div', 'opt-row', '<b><label for="hero-name">Nama pendekar</label></b>'), inp = el('input'); inp.id = 'hero-name'; inp.maxLength = 14; inp.value = h.name; inp.placeholder = 'Tulis nama…'; inp.autocomplete = 'off';
    nm.appendChild(inp); side.appendChild(nm);
    var hairPicked = !!save.hero, rows = {};
    function mark(key) { rows[key].forEach(function (x) { x.b.classList.toggle('on', x.v === h[key]); x.b.setAttribute('aria-pressed', x.v === h[key]); }); }
    function row(title, key, list, swatch, after) {
      rows[key] = [];
      var r = el('div', 'opt-row', '<b>' + title + '</b>'), o = el('div', 'opts');
      list.forEach(function (x, i) {
        var val = Array.isArray(x) ? x[0] : x, b = el('button', (swatch ? 'sw' : 'chip') + (h[key] === val ? ' on' : ''), swatch ? '' : x[1]);
        if (swatch) { b.style.background = val; b.setAttribute('aria-label', Array.isArray(x) ? x[1] : title + ' ' + (i + 1)); b.title = Array.isArray(x) ? x[1] : ''; }
        b.addEventListener('click', function () { h[key] = val; mark(key); if (after) after(val); draw(); SND.tap(); });
        rows[key].push({ v: val, b: b }); o.appendChild(b);
      });
      mark(key); r.appendChild(o); side.appendChild(r);
    }
    row('Pendekar', 'sex', [['l', '👦 Laki-laki'], ['p', '👧 Perempuan']], false, function (v) {
      // ganti ke rambut awal yang cocok, kecuali pemain sudah memilih rambut sendiri
      if (!hairPicked) { h.hair = v === 'p' ? 'dua' : 'pendek'; mark('hair'); }
    });
    row('Rambut', 'hair', [['pendek', 'Pendek'], ['jabrik', 'Jabrik'], ['bob', 'Bob'], ['panjang', 'Panjang'], ['kuncir', 'Kuncir'], ['dua', 'Kuncir dua'], ['kepang', 'Kepang']], false, function () { hairPicked = true; });
    row('Warna rambut', 'hairC', HAIRC, true); row('Warna kulit', 'skin', SKIN, true); row('Warna jubah', 'cloak', CLOAK, true);
    row('Senjata jarum jam' + (needles().length < 4 ? ' (menangkan bab untuk warna baru)' : ''), 'needle', needles(), true);
    var go = el('button', 'big-btn', save.hero ? '✔️ Simpan' : '🗡️ Mulai petualangan'); go.style.marginTop = '16px';
    go.addEventListener('click', function () { h.name = inp.value.trim() || 'Pendekar'; save.hero = h; store(); SND.hit(); mapScreen(); });
    side.appendChild(go);
    draw();
  }

  /* ================= LAYAR: peta ================= */
  function mapScreen() {
    screen(); nav(false);
    var v = el('section', 'village'), top = el('div', 'village-top'), next = [1, 2, 3].filter(function (c) { return !save.ch[c]; })[0];
    top.appendChild(stage(F.hero(save.hero)));
    var t = el('div', '', '<b style="font-size:20px">Halo, ' + esc(save.hero.name) + '!</b><p style="font-size:15px">' + (next ? 'Ayo belajar dari guru di Bab ' + next + '.' : 'Tiga bab selesai! Ulangi untuk mengumpulkan semua bintang.') + '</p>'); t.style.flex = '1';
    var ed = el('button', 'chip', '🎨 Ubah'); ed.addEventListener('click', makerScreen);
    top.appendChild(t); top.appendChild(ed); v.appendChild(top);
    var g = el('div', 'stations');
    [1, 2, 3].forEach(function (c) {
      var s = save.ch[c] || 0, b = el('button', 'station' + (c === next ? ' next' : ''));
      if (c === next) b.appendChild(el('span', 'flag', 'Mulai di sini'));
      b.appendChild(stage(F.master(c)));
      b.appendChild(el('div', '', '<h2>Bab ' + c + ' · ' + CH[c].t + '</h2><p>' + CH[c].m + '</p><div class="st" aria-label="' + s + ' dari 3 bintang">' + '⭐'.repeat(s) + '<span style="opacity:.28">' + '⭐'.repeat(3 - s) + '</span></div>'));
      b.addEventListener('click', function () { SND.tap(); startChapter(c); });
      g.appendChild(b);
    });
    v.appendChild(g);
    v.appendChild(el('div', 'soon', ['4 · Quarter & half', '5 · a.m. / p.m.', '6 · Berapa lama?', '7 · Jadwal', '👑 Raja Kabut'].map(function (x) { return '<span>🔒 Segera: ' + x + '</span>'; }).join('')));
    game.appendChild(v);
  }

  /* ================= LAYAR: pertarungan ================= */
  var run = 0;   // pengaman: batalkan timer bila pemain keluar dari bab
  function startChapter(c) {
    var my = ++run, C = CH[c], slots = C.small.concat(C.bossQ), slot = 0, first = true, miss = 0, clean = 0, errs = {}, used = {};
    screen(); nav(true);
    var arena = el('section', 'arena', '<div class="dawn"></div><div class="orb moon"></div><div class="orb sun"></div><div class="hill b" style="left:0;width:17%;height:58px"></div><div class="hill" style="left:12%;width:22%;height:32px"></div><div class="hill b" style="right:22%;width:16%;height:26px"></div><div class="hill" style="right:0;width:24%;height:50px"></div><div class="ground"></div>');
    var me = el('div', 'actor me stage'), foe = el('div', 'actor foe stage'), hp = el('div', 'hp'), step = el('div', 'steps-pw');
    me.appendChild(F.hero(save.hero)); arena.appendChild(me); arena.appendChild(foe); arena.appendChild(hp); arena.appendChild(step);
    var panel = el('section', 'card-w'); panel.style.marginTop = '14px';
    game.appendChild(arena); game.appendChild(panel);

    function later(fn, ms) { setTimeout(function () { if (my === run) fn(); }, ms); }
    function light(x) { arena.querySelector('.dawn').style.opacity = x; arena.querySelector('.moon').style.top = 14 + x * 190 + 'px'; arena.querySelector('.sun').style.top = 205 - x * 190 + 'px'; }
    function pop(t) { var p = el('div', 'pop', t); arena.appendChild(p); setTimeout(function () { p.remove(); }, 1150); }
    function anim(n, k) { n.classList.remove('strike', 'hit', 'guard', 'enter', 'poof'); void n.offsetWidth; if (k) n.classList.add(k); }
    function foeShow(f) { foe.innerHTML = ''; foe.appendChild(f); anim(foe, 'enter'); }
    function tiko(html, good) { var b = el('div', 'tiko' + (good ? ' good' : '')); b.appendChild(stage(F.owl())); b.appendChild(el('div', '', html)); b.setAttribute('role', 'status'); return b; }
    function head(q) {
      var d = el('div', 'q-head', '<div class="q-text">' + q.text + ' </div>' + (q.en ? '<div class="q-en">🇬🇧 ' + q.en + '</div>' : ''));
      var s = el('button', 'spk', '🔊'); s.setAttribute('aria-label', 'Bacakan'); s.addEventListener('click', function () { speak(q.text); });
      d.firstChild.appendChild(s); return d;
    }
    function layout(clockOn) {
      panel.innerHTML = '';
      var g = el('div', 'q-panel' + (clockOn ? '' : ' noclock')), ch = el('div', 'q-clock'), side = el('div', 'q-side');
      if (clockOn) g.appendChild(ch);
      g.appendChild(side); panel.appendChild(g);
      return { clock: ch, side: side };
    }
    function gongBtn(k) { var b = el('button', 'gong', '🔔 Pukul genta (+5 menit)'); b.addEventListener('click', function () { k().set(k().get() + 5, true); SND.gong(); }); return b; }

    /* ---- latihan guru ---- */
    function train(i) {
      var T = TRAIN[c][i], L = layout(true), K, ro = el('div', 'readout'), done = false;
      light(0.45); hp.hidden = true; step.textContent = 'Latihan ' + (i + 1) + '/2 · ' + C.m;
      if (!i) foeShow(F.master(c));
      L.side.appendChild(head({ text: T.say }));
      K = Clock(L.clock, { mode: T.mode, value: T.v, mins: T.mins, sector: T.sector, onChange: function (v) {
        ro.textContent = T.read(v);
        if (!done && T.done(v)) {
          done = true; SND.hit(); if (gb) gb.disabled = true;
          L.side.appendChild(tiko(T.ok, true));
          var n = el('button', 'big-btn', i ? '⚔️ Lawan Kabut!' : 'Lanjut ➡️');
          n.addEventListener('click', function () { if (i) next(); else train(1); });
          L.side.appendChild(n);
        }
      } });
      L.clock.appendChild(ro); ro.textContent = T.read(T.v);
      var gb = T.gong ? gongBtn(function () { return K; }) : null;
      if (gb) L.side.appendChild(gb);
      if (!i) { var sk = el('button', 'chip', 'Lewati latihan'); sk.style.alignSelf = 'flex-start'; sk.addEventListener('click', next); if (save.ch[c]) L.side.appendChild(sk); }
    }

    /* ---- soal ---- */
    function boss() { return slot >= 3; }
    function hud() {
      var left = boss() ? 8 - slot : 1, max = boss() ? 5 : 1, p = '';
      for (var i = 0; i < max; i++) p += '<i class="' + (i < left ? '' : 'off') + '"></i>';
      hp.hidden = false; hp.innerHTML = (boss() ? C.boss : C.foe) + '<div class="pips">' + p + '</div>';
      step.textContent = boss() ? miss >= 2 ? 'Kabut Besar · Tiko membantu' : 'Kabut Besar · tanpa bantuan' : 'Kabut ' + (slot + 1) + ' dari 3';
      light(slot / 8);
    }
    function next() {
      if (slot >= slots.length) return finish();
      if (slot <= 3 && first) foeShow(F.monster(c, boss()));
      hud(); ask();
    }
    function ask() {
      var kind = slots[slot], q, g = 0, aid = !boss() || miss >= 2;   // dua kali salah → bantuan muncul lagi
      do { q = GEN[kind](aid); } while (used[kind + q.text + JSON.stringify(q.clock || '')] && g++ < 25);
      used[kind + q.text + JSON.stringify(q.clock || '')] = 1;
      var L = layout(!!(q.set || q.clock)), lock = false, K;
      L.side.appendChild(head(q));
      function answer(r, reveal) {
        if (lock) return; lock = true;
        reveal();
        if (r.ok) {
          if (first) clean++;
          SND.hit(); anim(me, 'strike'); pop(pick(C.move));
          slot++; first = true; miss = 0;
          var kill = slot <= 3 || slot === 8;
          anim(foe, kill ? 'poof' : 'hit');
          if (kill) later(function () { anim(foe); foe.innerHTML = ''; foe.appendChild(F.cloud()); light(slot / 8); }, 1200); else { hud(); }
          L.side.appendChild(tiko(q.good, true));
          more(slot === 8 ? 'Lihat hadiah 🎁' : slot === 3 ? 'Kabut Besar datang! ➡️' : 'Lanjut ➡️', kill ? 1250 : 800);
        } else {
          first = false; miss++; errs[r.tag] = (errs[r.tag] || 0) + 1; save.errs[r.tag] = (save.errs[r.tag] || 0) + 1; store();
          SND.block(); anim(me, 'strike'); anim(foe, 'guard'); pop('Ditangkis!');
          L.side.appendChild(tiko(r.why));
          more('Coba soal serupa 💪', 500);
        }
      }
      function more(t, ms) {
        later(function () { var b = el('button', 'big-btn alt', t); b.addEventListener('click', next); L.side.appendChild(b); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, ms);
      }
      if (q.set) {
        var atk = el('button', 'big-btn', '⚔️ Serang!'); atk.disabled = true;
        K = Clock(L.clock, { mode: q.set, value: q.start, mins: q.mins || (q.set === 'm' && aid), sector: q.set === 'h' && aid, onChange: function () { atk.disabled = lock; } });
        var gb = q.gong ? gongBtn(function () { return K; }) : null;
        if (gb) L.side.appendChild(gb);
        atk.addEventListener('click', function () { var r = q.check(K.get()); answer(r, function () { K.lock(r.ok ? null : q.reveal); atk.remove(); if (gb) gb.remove(); }); });
        L.side.appendChild(atk);
      } else {
        if (q.clock) L.clock.innerHTML = pic(q.clock.h, q.clock.m, q.clock);
        var mc = el('div', 'mc' + (q.clocks ? ' clocks' : ''));
        q.options.forEach(function (o) {
          var b = el('button', '', o.html); o.b = b;
          b.addEventListener('click', function () { answer(o, function () { q.options.forEach(function (x) { x.b.disabled = true; if (x.ok) x.b.classList.add('right'); }); if (!o.ok) b.classList.add('wrong'); }); });
          mc.appendChild(b);
        });
        L.side.appendChild(mc);
      }
    }

    /* ---- hasil ---- */
    function finish() {
      run++;
      var st = clean >= 7 ? 3 : clean >= 5 ? 2 : 1, isNew = !save.ch[c];
      save.ch[c] = Math.max(save.ch[c] || 0, st);
      if (isNew) save.hero.needle = C.needle[0];
      store(); SND.win(); screen();
      var r = el('section', 'card-w result', '<h1>Jam di Desa kembali berputar! 🎉</h1><div class="stars" aria-label="' + st + ' bintang">' + '⭐'.repeat(st) + '<span style="opacity:.25">' + '⭐'.repeat(3 - st) + '</span></div><p>' + clean + ' dari 8 serangan langsung kena di percobaan pertama.</p>');
      var g = el('div', 'gcard'); g.appendChild(stage(F.master(c))); g.appendChild(el('div', '', '<b>Kartu Guru</b><br>' + C.m)); r.appendChild(g);
      if (isNew) r.appendChild(el('p', '', '🗡️ Senjata baru: <b style="color:' + C.needle[0] + '">' + C.needle[1] + '</b> sudah kamu pakai!'));
      var bad = Object.keys(errs).sort(function (a, b) { return errs[b] - errs[a]; });
      if (bad.length) r.appendChild(el('p', '', '🔎 Latih lagi: ' + ERR[bad[0]] + '.'));
      var bs = el('div', 'opts'); bs.style.justifyContent = 'center';
      function btn(t, fn, alt) { var b = el('button', 'big-btn' + (alt ? ' alt' : ''), t); b.addEventListener('click', fn); bs.appendChild(b); }
      if (c < 3) btn('Bab ' + (c + 1) + ' ➡️', function () { startChapter(c + 1); });
      btn('🔁 Ulangi', function () { startChapter(c); }, true); btn('🗺️ Peta', function () { mapScreen(); }, true);
      r.appendChild(bs); game.appendChild(r);
    }
    train(0);
  }

  /* ================= mulai ================= */
  document.getElementById('nav-map').addEventListener('click', function () { run++; try { speechSynthesis.cancel(); } catch (e) { /* abaikan */ } mapScreen(); });
  var sb = document.getElementById('nav-sound');
  function sLabel() { sb.textContent = save.sound ? '🔊 Suara' : '🔇 Senyap'; }
  sb.addEventListener('click', function () { save.sound = !save.sound; store(); sLabel(); SND.tap(); });
  sLabel();
  window.PWTest = { GEN: GEN, CH: CH };
  if (save.hero) mapScreen(); else makerScreen();
})();
