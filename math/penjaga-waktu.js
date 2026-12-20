/*
 * PENJAGA WAKTU · game belajar jam (Bab 1–7 + Raja Kabut)
 * ------------------------------------------
 * Alur tiap bab: latihan guru → 3 Kabut kecil (dengan bantuan) → 1 Kabut besar (5 soal, tanpa bantuan).
 * Jawaban = serangan. Salah tidak membuat kalah: Tiko menjelaskan, lalu muncul soal serupa.
 * Jarum PENDEK selalu biru, jarum PANJANG selalu merah.
 * Jawaban benar memberi koin. Koin dipakai di toko: skin, jurus, dan kekuatan. Kekuatan membantu belajar, tidak melewatkan soal.
 * Raja Kabut (KING) terbuka setelah 7 bab menang: 8 soal, satu dari tiap bab + satu soal gabungan.
 * Butuh: shared/progress.js, penjaga-waktu.lanjut.js (soal Bab 6, 7, Raja Kabut), penjaga-waktu.figur.js, penjaga-waktu.fx.js
 */
(function () {
  'use strict';
  var ID = 'math/penjaga-waktu', F = window.PWFigur, FX = window.PWFx, P = window.TamanProgress;
  var game = document.getElementById('game');

  var ALL = [1, 2, 3, 4, 5, 6, 7], KING = 8, EVERY = ALL.concat(KING);

  /* ================= data tersimpan ================= */
  var save = Object.assign({ hero: null, ch: {}, errs: {}, sound: true, coins: null, owned: {}, gear: {}, pow: {} }, P.getData(ID));
  if (save.coins == null) {   // simpanan sebelum ada koin: hadiah sesuai bintang yang sudah diraih
    save.coins = 0; ALL.forEach(function (c) { if (save.ch[c]) save.coins += 50 + save.ch[c] * 20; });
  }
  function store() {
    P.setData(ID, save);
    var s = 0; EVERY.forEach(function (c) { s += save.ch[c] || 0; });
    P.setStars(ID, s, EVERY.length * 3);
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
  function stage(figEl) { var s = el('div', 'stage'); s.appendChild(F.lite(figEl, 3)); return s; }
  function cardFig(c) { return c === KING ? F.monster(KING, true) : F.master(c); }
  function heroFig(extra) { return F.hero(Object.assign({}, save.hero, save.gear, extra || {})); }
  var coinBtn = document.getElementById('nav-coin'), coinN = document.getElementById('coin-n');
  function coinLabel() { coinN.textContent = save.coins; coinBtn.hidden = !save.hero; }
  function COIN(n) { return n + ' <span class="coin"></span>'; }

  var toasts = [], toastOn = false;
  function toast(html) { toasts.push(html); if (!toastOn) nextToast(); }
  function nextToast() {
    var h = toasts.shift(); toastOn = !!h; if (!h) return;
    var t = el('div', 'toast', h); t.setAttribute('role', 'status'); document.body.appendChild(t); SND.coin();
    setTimeout(function () { t.remove(); nextToast(); }, 2600);
  }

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
  var SND = { swing: function () { tone([180, 320, 520], 'sine', 0.045); }, coin: function () { tone([988, 1319], 'square', 0.07); }, buy: function () { tone([659, 784, 988, 1319], 'triangle', 0.08); }, tap: function () { tone([620]); }, hit: function () { tone([392, 523, 784]); }, block: function () { tone([240, 200], 'sine', 0.14); }, gong: function () { tone([330, 660], 'sine', 0.02); }, win: function () { tone([523, 659, 784, 1047, 1319], 'triangle', 0.13); } };
  function speak(html, say) {   // say = ungkapan bahasa Inggris, dibaca dengan suara Inggris
    try {
      var d = el('div', '', html.replace(/<br>/g, '. ')), u, e;
      if (say) [].forEach.call(d.querySelectorAll('.en'), function (x) { x.textContent = ''; });
      u = new SpeechSynthesisUtterance(d.textContent.replace(/(\d+):(\d\d)/g, '$1 lewat $2 menit'));
      speechSynthesis.cancel(); u.lang = 'id-ID'; u.rate = 0.92; speechSynthesis.speak(u);
      if (say) { e = new SpeechSynthesisUtterance(say); e.lang = 'en-GB'; e.rate = 0.85; speechSynthesis.speak(e); }
    } catch (e) { /* abaikan */ }
  }

  /* ================= JAM yang bisa diputar =================
     mode 'day' = 'hm' untuk 24 jam (0–1439). mode 'h' (jarum pendek saja; nilai = jam pecahan 0–12), 'm' (jarum panjang saja; 0–55), 'hm' (total menit 0–719) */
  function clockSVG(o) {
    var C = 120, s = '<circle cx="120" cy="120" r="114" fill="#fff" stroke="#334155" stroke-width="7"/>', i, a;
    if (o.pie && o.m) {   // potongan kue dari 12 sampai jarum panjang
      var pa = o.m * Math.PI / 30;
      s += '<path d="M120 120L120 16A104 104 0 ' + (o.m > 30 ? 1 : 0) + ' 1 ' + (C + 104 * Math.sin(pa)) + ' ' + (C - 104 * Math.cos(pa)) + 'Z" fill="#FBCFE8"/>';
    }
    if (o.pie) s += '<path d="M120 16V224M16 120H224" stroke="#F472B6" stroke-width="3" stroke-dasharray="6 6"/>';
    if (o.arc) {   // lama waktu: [menit awal, lamanya], kurang dari 1 jam
      var b1 = o.arc[0] * Math.PI / 30, b2 = b1 + o.arc[1] * Math.PI / 30;
      s += '<path d="M120 120L' + (C + 98 * Math.sin(b1)) + ' ' + (C - 98 * Math.cos(b1)) + 'A98 98 0 ' + (o.arc[1] > 30 ? 1 : 0) + ' 1 ' + (C + 98 * Math.sin(b2)) + ' ' + (C - 98 * Math.cos(b2)) + 'Z" fill="#FED7AA"/>';
    }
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
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), v = o.value || 0, live = true, opt = { mins: o.mins, pie: o.pie }, both = o.mode === 'hm' || o.mode === 'day', me;
    svg.setAttribute('viewBox', '0 0 240 240'); svg.setAttribute('class', 'clock'); svg.setAttribute('tabindex', '0');
    svg.setAttribute('role', 'slider'); svg.setAttribute('aria-label', 'Jam. Putar jarumnya, atau pakai tombol panah.');
    host.appendChild(svg);
    function hands() {
      if (o.mode === 'h') return { h: v };
      if (o.mode === 'm') return { m: v };
      return { h: v / 60, m: v % 60 };
    }
    function draw() {
      var q = hands(), sp = o.from == null ? 0 : (((v - o.from) % 720) + 720) % 720;
      opt.arc = sp && sp < 60 ? [o.from % 60, sp] : null;
      svg.innerHTML = clockSVG(Object.assign({ knob: live, sector: o.sector ? Math.floor(v + 1e-6) % 12 : null }, opt, q));
      svg.setAttribute('aria-valuetext', o.mode === 'h' ? 'jarum pendek di ' + v.toFixed(1) : o.mode === 'm' ? v + ' menit' : o.mode === 'day' ? f24(v) : tm(Math.floor(v / 60), v % 60));
    }
    function set(nv, user) {
      var mod = o.mode === 'h' ? 12 : o.mode === 'm' ? 60 : o.mode === 'day' ? 1440 : 720, old = v;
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
        else { var mm = v % 60, hh = Math.round(p.d / 30 - mm / 60), dh = (((hh * 60 + mm - v) % 720) + 1080) % 720 - 360; if (dh) set(v + dh, true); }
      } else {
        var m = (Math.round(p.d / 30) * 5) % 60;
        if (o.mode === 'm') set(m, true);
        else { var dl = m - v % 60; if (dl > 30) dl -= 60; if (dl < -30) dl += 60; if (dl) set(v + dl, true); }
      }
    }
    svg.addEventListener('pointerdown', function (e) {
      if (!live) return;
      var p = ang(e), q = hands();
      if (!both) drag = o.mode;
      else {
        var gh = gap(p.d, q.h * 30), gm = gap(p.d, q.m * 6);
        drag = Math.abs(gh - gm) < 14 ? (p.r > 42 ? 'm' : 'h') : gh < gm ? 'h' : 'm';
      }
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ }
      if (!both) turn(p);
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
    me = { aid: function () { if (o.mode === 'h') o.sector = true; else opt.mins = true; draw(); }, get: function () { return v; }, set: set, lock: function (ghost) { live = false; drag = null; opt.ghost = ghost; svg.setAttribute('class', 'clock still'); draw(); } };
    return me;
  }

  /* ================= BAB ================= */
  var CH = {
    1: { say: 'Lihat angka yang sudah dilewati.', t: 'Jarum Pendek', m: 'Arun, penjaga fajar', foe: 'Kabut Lupa', boss: 'Kabut Besar Lupa-Jam', needle: ['#F59E0B', 'Jarum Fajar'], move: ['Sinar Fajar!', 'Tebasan Pagi!'],
      small: ['set1', 'read1', 'between1'], bossQ: ['between1', 'near1', 'set1', 'between1', 'near1'] },
    2: { say: 'Setiap angka = lompat 5 menit.', t: 'Jarum Panjang', m: 'Gentala, penabuh genta', foe: 'Kabut Hitung', boss: 'Kabut Besar Bongkah-Menit', needle: ['#16A34A', 'Jarum Genta'], move: ['Lompatan Lima!', 'Gema Genta!'],
      small: ['set2', 'read2', 'set2'], bossQ: ['read2', 'set2', 'num2', 'read2', 'set2'] },
    3: { say: 'Biru dulu, lalu merah.', t: 'Dua Jarum', m: 'Si Kembar Jarum', foe: 'Kabut Tukar', boss: 'Kabut Besar Si Ruwet', needle: ['#DB2777', 'Jarum Kembar'], move: ['Putaran Kembar!', 'Serangan Dua Jarum!'],
      small: ['read3', 'set3', 'pick3'], bossQ: ['read3', 'set3', 'pick3', 'read3', 'set3'] },
    4: { say: 'To = menuju. Past = sudah lewat.', t: 'Quarter & Half', m: 'Koki Mochi', foe: 'Kabut Adonan', boss: 'Kabut Besar Setengah-Setengah', needle: ['#F472B6', 'Jarum Mochi'], move: ['Potongan Seperempat!', 'Adonan Terbang!'],
      small: ['read4', 'set4', 'half4'], bossQ: ['half4', 'set4', 'to4', 'read4', 'match4'] },
    5: { say: 'Sehari, jarum pendek berputar dua kali.', t: 'a.m. & p.m.', m: 'Surya & Candra', foe: 'Kabut Siang-Malam', boss: 'Kabut Besar Gerhana', needle: ['#6366F1', 'Jarum Candra'], move: ['Cahaya Surya!', 'Sabit Candra!'],
      small: ['side5', 'to24', 'to12'], bossQ: ['same5', 'to24', 'set5', 'to12', 'same5'] }
  };
  var ERR = { hourNext: 'jam yang belum sampai (7:45 dibaca 8:45)', near: 'arti "hampir" dan "lewat sedikit"', minuteNumber: 'angka di jam = kelipatan 5 menit', count5: 'menghitung lompat 5', swap: 'jarum pendek dan panjang tertukar', hour: 'posisi jarum pendek', minute: 'posisi jarum panjang', quarter: 'quarter = 15 menit, half = 30 menit', half: '"setengah delapan" = 7:30 = half past 7', toPast: '"to" = menuju, "past" = sudah lewat', ampm: 'beda a.m. dan p.m.', plus12: 'mengubah ke jam 24 (± 12)', noon: 'jam 12 siang dan 12 malam' };
  var SH = '<span class="s">jarum pendek</span>', LO = '<span class="l">jarum panjang</span>';

  function opts(ok, wrongs) {   // wrongs: [label, tag, penjelasan]
    var out = [{ html: ok, ok: true }], seen = {}; seen[ok] = 1;
    wrongs.forEach(function (w) { if (out.length < 4 && !seen[w[0]]) { seen[w[0]] = 1; out.push({ html: w[0], tag: w[1], why: w[2] }); } });
    return shuffle(out);
  }
  function circ(a, b, n) { var d = ((a - b) % n + n) % n; return d > n / 2 ? d - n : d; }

  // ungkapan Inggris: 7:45 → quarter to 8
  function phr(H, M) { var N = h12(H + 1); return M === 0 ? h12(H) + " o'clock" : M === 15 ? 'quarter past ' + h12(H) : M === 30 ? 'half past ' + h12(H) : M === 45 ? 'quarter to ' + N : M < 30 ? M + ' past ' + h12(H) : 60 - M + ' to ' + N; }
  function EN(t) { return '<b class="en">' + t + '</b>'; }
  function words4(H, M) {   // pilihan ungkapan untuk jam H:M, M = 15 / 30 / 45
    var N = h12(H + 1);
    return opts(phr(H, M), {
      15: [['quarter to ' + H, 'toPast', '<b>To</b> = menuju, belum sampai. Jarumnya <b>sudah lewat</b> ' + H + ', jadi quarter <b>past</b> ' + H + '.'], ['half past ' + H, 'quarter', '<b>Half</b> = 30 menit (angka 6). Jarum panjang di angka 3 = 15 menit = <b>quarter</b>.'], ['quarter past ' + N, 'hour', 'Jarum pendek baru melewati <b>' + H + '</b>, jadi quarter past ' + H + '.']],
      30: [['half past ' + N, 'half', 'Jarum pendek <b>belum sampai</b> ' + N + ', jadi half past <b>' + H + '</b>. Dalam bahasa Indonesia memang disebut “setengah ' + N + '”.'], ['quarter past ' + H, 'quarter', '<b>Quarter</b> = 15 menit (angka 3). Jarum panjang di angka 6 = 30 menit = <b>half</b>.'], ['quarter to ' + N, 'quarter', 'Quarter to = kurang 15 menit (angka 9). Jarum panjang di angka 6 = <b>half past</b>.']],
      45: [['quarter past ' + N, 'toPast', '<b>Past</b> = sudah lewat. Jarum pendek <b>belum sampai</b> ' + N + ', jadi quarter <b>to</b> ' + N + '.'], ['quarter to ' + H, 'hour', 'Jam yang <b>dituju</b> adalah ' + N + ', jadi quarter to <b>' + N + '</b>.'], ['quarter past ' + H, 'toPast', 'Quarter past = angka 3. Jarum panjang di angka 9 = kurang 15 menit lagi = quarter <b>to</b> ' + N + '.']]
    }[M]);
  }
  // 24 jam: v = menit sejak tengah malam
  function f24(v) { return pad(Math.floor(v / 60)) + ':' + pad(v % 60); }
  function f12(v) { return tm(Math.floor(v / 60), v % 60) + (v < 720 ? ' a.m.' : ' p.m.'); }
  function time5() { var k = Math.random(), h = k < 0.6 ? ri(13, 23) : k < 0.85 ? ri(1, 11) : pick([0, 12]); return h * 60 + pick([0, 5, 15, 20, 30, 40, 45, 50]); }
  function rule5(v) {   // cara mengubah 24 jam <-> a.m./p.m.
    var h = Math.floor(v / 60);
    return h === 0 ? 'Tengah malam = <b>00</b>, awal hari baru, jadi 12 a.m. = 00.' : h === 12 ? 'Jam 12 siang tetap <b>12</b> dan termasuk <b>p.m.</b>' : h > 12 ? 'p.m. → tambah 12: <b>' + (h - 12) + ' + 12 = ' + h + '</b>.' : 'a.m. → angkanya <b>tetap</b>: ' + h + ' a.m. = ' + pad(h) + '.';
  }
  var ACT = [[390, 'sarapan sebelum sekolah'], [420, 'berangkat ke sekolah'], [345, 'melihat matahari terbit'], [570, 'istirahat pertama di sekolah'], [630, 'belajar di kelas'], [750, 'makan siang'], [735, 'berdiri di bawah matahari yang sangat terik'], [840, 'pulang sekolah'], [990, 'main sepeda sore-sore'], [1080, 'melihat matahari terbenam'], [1140, 'makan malam'], [1245, 'sikat gigi sebelum tidur'], [1290, 'sudah tidur nyenyak'], [10, 'bermimpi, baru lewat tengah malam']];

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
    },
    /* ---- Bab 4: quarter, half, to / past ---- */
    read4: function (aid) { var H = ri(1, 12), M = pick([15, 30, 45]); return { text: 'Jam berapa ini dalam bahasa Inggris?', en: 'What time is it?', words: true, clock: { h: H + M / 60, m: M, mins: aid }, good: 'Tepat! ' + tm(H, M) + ' = ' + EN(phr(H, M)) + '.', options: words4(H, M) }; },
    match4: function () { var H = ri(1, 12), M = pick([15, 30, 45]); return { text: '<b>' + tm(H, M) + '</b> dalam bahasa Inggris?', en: 'Say ' + tm(H, M) + ' in words.', words: true, good: 'Tepat! ' + tm(H, M) + ' = ' + EN(phr(H, M)) + '.', options: words4(H, M) }; },
    set4: function (aid) {
      var H = ri(1, 12), M = pick([15, 30, 45]), N = h12(H + 1), T = (H % 12) * 60 + M, p = phr(H, M);
      return { text: 'Putar jam ke ' + EN(p) + '.', en: 'Set the clock to ' + p + '.', say: p, set: 'hm', mins: aid, start: ((H + ri(3, 8)) % 12) * 60, reveal: { h: H + M / 60, m: M }, good: 'Sempurna! ' + p + ' = ' + tm(H, M) + '.',
        check: function (v) {
          if (v === T) return { ok: true };
          var h = h12(Math.floor(v / 60)), m = v % 60, now = 'Jammu menunjukkan <b>' + tm(h, m) + '</b>. ';
          if (M === 45 && h === N && (m === 15 || m === 45)) return { tag: 'toPast', why: now + '<b>To ' + N + '</b> = menuju ' + N + ', belum sampai. Jadi masih jam ' + H + ': <b>' + tm(H, 45) + '</b>.' };
          if (M === 15 && m === 45) return { tag: 'toPast', why: now + '<b>Past</b> = sudah lewat. Quarter past ' + H + ' = ' + H + ' lewat 15 menit, jarum panjang di angka <b>3</b>.' };
          if (M === 30 && m === 30 && h === h12(H - 1)) return { tag: 'half', why: now + 'Itu “setengah ' + H + '” dalam bahasa Indonesia. <b>Half past ' + H + '</b> = ' + H + ' <b>lewat</b> 30 = ' + tm(H, 30) + '.' };
          if (m !== M) return { tag: 'quarter', why: now + 'Quarter past = angka <b>3</b>, half past = angka <b>6</b>, quarter to = angka <b>9</b>.' };
          return { tag: 'hour', why: now + 'Menitnya benar 👍 Jarum pendek harus di antara <b>' + H + ' dan ' + N + '</b>.' };
        } };
    },
    half4: function () {
      var H = ri(1, 12), N = h12(H + 1), why = '“Setengah ' + N + '” = setengah jam <b>sebelum</b> jam ' + N + ', yaitu <b>' + tm(H, 30) + '</b>. Bahasa Inggrisnya half past <b>' + H + '</b>.', qu = 'Setengah = <b>30 menit</b>, bukan 15 menit. Jadi ' + tm(H, 30) + '.';
      if (Math.random() < 0.5) return { text: 'Kata Tiko: “Sekarang <b>setengah ' + N + '</b>.” Jam berapa itu?', en: 'Careful! Indonesian “setengah” is different.', good: 'Hebat! Setengah ' + N + ' = ' + tm(H, 30) + ' = half past ' + H + '.', options: opts(tm(H, 30), [[tm(N, 30), 'half', why], [tm(N, 0), 'half', why], [tm(H, 15), 'quarter', qu]]) };
      return { text: '“<b>Setengah ' + N + '</b>” sama dengan…', en: 'Choose the English words.', words: true, good: 'Hebat! Setengah ' + N + ' = ' + tm(H, 30) + ' = half past ' + H + '.', options: opts('half past ' + H, [['half past ' + N, 'half', why], ['quarter to ' + N, 'quarter', qu], ['quarter past ' + H, 'quarter', qu]]) };
    },
    to4: function () {
      var H = ri(1, 12), k = pick([5, 10, 20, 25]), to = Math.random() < 0.65, N = h12(H + 1), p = to ? k + ' to ' + N : k + ' past ' + H, ok = to ? tm(H, 60 - k) : tm(H, k);
      var why = to ? '<b>To ' + N + '</b> = kurang ' + k + ' menit <b>menuju</b> jam ' + N + '. Jadi 60 − ' + k + ' = ' + (60 - k) + ' → <b>' + ok + '</b>.' : '<b>Past ' + H + '</b> = <b>sudah lewat</b> ' + k + ' menit dari jam ' + H + ' → <b>' + ok + '</b>.';
      return { text: EN(p) + ' itu jam berapa?', en: 'What time is ' + p + '?', say: p, good: 'Tepat! ' + p + ' = ' + ok + '.', options: opts(ok, (to ? [tm(N, k), tm(N, 60 - k), tm(H, k)] : [tm(H - 1, 60 - k), tm(H, 60 - k), tm(H + 1, k)]).map(function (x) { return [x, 'toPast', why]; })) };
    },
    /* ---- Bab 5: a.m. / p.m. dan 24 jam ---- */
    side5: function () {
      var a = pick(ACT), am = a[0] < 720, noon = a[0] < 60 || Math.floor(a[0] / 60) === 12, r = am ? 'a.m.' : 'p.m.';
      return { text: 'Jam ' + tm(Math.floor(a[0] / 60), a[0] % 60) + ', kamu <b>' + a[1] + '</b>. a.m. atau p.m.?', en: 'Is it a.m. or p.m.?', good: 'Benar! ' + f12(a[0]) + ' = ' + f24(a[0]) + '.',
        options: opts(r, [[am ? 'p.m.' : 'a.m.', noon ? 'noon' : 'ampm', '<b>a.m.</b> = tengah malam sampai sebelum jam 12 siang. <b>p.m.</b> = jam 12 siang sampai sebelum tengah malam. Jadi ini <b>' + r + '</b>']]) };
    },
    to24: function () {
      var v = time5(), h = Math.floor(v / 60), m = v % 60, f = function (x) { return pad(x) + ':' + pad(m); }, why = rule5(v);
      return { text: '<b>' + f12(v) + '</b> dalam jam 24 = …', en: 'Write it in 24-hour time.', good: 'Tepat! ' + f12(v) + ' = ' + f24(v) + '.',
        options: opts(f24(v), h % 12 === 0 ? [[f(12 - h), 'noon', why], [f(24), 'noon', h ? why : 'Jam 24 ditulis <b>00</b>. ' + why], [f(h + 1), 'noon', why]] : h > 12 ? [[f(h - 12), 'ampm', 'Itu jam pagi (a.m.). ' + why], [f(h - 2), 'plus12', why], [f(h === 23 ? 22 : h + 1), 'plus12', why]] : [[f(h + 12), 'ampm', 'Itu sore atau malam (p.m.). ' + why], [f(h + 10), 'plus12', why], [f(h + 1), 'plus12', why]]) };
    },
    to12: function () {
      var v = time5(), h = Math.floor(v / 60), g = function (x) { return f12(((x % 24) + 24) % 24 * 60 + v % 60); };
      var why = h > 12 ? 'Lebih dari 12 → p.m. Kurangi 12: <b>' + h + ' − 12 = ' + (h - 12) + '</b>.' : rule5(v);
      return { text: '<b>' + f24(v) + '</b> = … (a.m. / p.m.)', en: 'Write it in 12-hour time.', good: 'Tepat! ' + f24(v) + ' = ' + f12(v) + '.',
        options: opts(f12(v), h % 12 === 0 ? [[g(h + 12), 'noon', why], [g(h + 1), 'noon', why], [g(h + 2), 'noon', why]] : [[g(h + 12), 'ampm', why], [g(h > 12 ? h - 10 : h + 2), 'plus12', why], [g(h > 12 ? h - 11 : h + 1), 'plus12', why]]) };
    },
    same5: function () {
      var v = time5(), h = Math.floor(v / 60), same = Math.random() < 0.45, flip = h % 12 === 0 || Math.random() < 0.65, w = same ? v : flip ? (v + 720) % 1440 : h > 12 ? v - 120 : v + 600;
      var why = rule5(v) + ' Jadi ' + f12(v) + ' = <b>' + f24(v) + '</b>' + (same ? '.' : ', sedangkan ' + f24(w) + ' = ' + f12(w) + '.'), tag = h % 12 === 0 ? 'noon' : same || !flip ? 'plus12' : 'ampm';
      return { text: 'Apakah <b>' + f12(v) + '</b> sama dengan <b>' + f24(w) + '</b>?', en: 'Are they the same time?', good: 'Benar! ' + f12(v) + ' = ' + f24(v) + (same ? '.' : ', bukan ' + f24(w) + '.'), options: opts(same ? 'Ya, sama' : 'Tidak sama', [[same ? 'Tidak sama' : 'Ya, sama', tag, why]]) };
    },
    set5: function (aid) {
      var v = ri(13, 23) * 60 + pick([0, 15, 30, 45, 10, 50]), h = Math.floor(v / 60), M = v % 60, T = v - 720, H = h - 12;
      return { text: 'Putar jam ke <b>' + f24(v) + '</b>.', en: 'Set the clock to ' + f24(v) + '.', set: 'hm', mins: aid, start: ((H + ri(3, 8)) % 12) * 60, reveal: { h: H + M / 60, m: M }, good: 'Sempurna! ' + f24(v) + ' = ' + f12(v) + '.',
        check: function (x) {
          if (x === T) return { ok: true };
          var now = 'Jammu menunjukkan <b>' + tm(Math.floor(x / 60), x % 60) + '</b>. ';
          if (x % 60 !== M) return { tag: 'minute', why: now + 'Untuk ' + M + ' menit, jarum panjang ada di angka <b>' + (M / 5 || 12) + '</b>.' };
          return { tag: 'plus12', why: now + 'Kurangi 12 dulu: <b>' + h + ' − 12 = ' + H + '</b>. Jarum pendek ke jam ' + H + '.' };
        } };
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

  var X = window.PWLanjut({ ri: ri, pick: pick, shuffle: shuffle, h12: h12, pad: pad, tm: tm, opts: opts, f12: f12, f24: f24, LO: LO });
  Object.assign(CH, X.CH); Object.assign(ERR, X.ERR); Object.assign(GEN, X.GEN);

  /* jadwal: ketuk sebuah kotak untuk menyorot baris dan kolomnya */
  function Table(host, t, onPick) {
    var d = el('table', 'ttable', '<thead><tr>' + t.head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + t.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td tabindex="0">' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody>');
    host.appendChild(d);
    function cell(r, c) { return d.tBodies[0].rows[r].cells[c]; }
    function ruler(r, c) {   // r / c boleh kosong
      [].forEach.call(d.querySelectorAll('th,td'), function (x) { x.classList.remove('on', 'at'); });
      if (r != null) [].forEach.call(d.tBodies[0].rows[r].cells, function (x) { x.classList.add('on'); });
      if (c != null) [].forEach.call(d.rows, function (x) { x.cells[c].classList.add('on'); });
      if (r != null && c != null) cell(r, c).classList.add('at');
    }
    function tap(e) {
      var x = e.target.closest('td'); if (!x) return;
      var r = x.parentNode.sectionRowIndex, c = x.cellIndex;
      ruler(r, t.head.length > 2 ? c : null); SND.tap(); if (onPick) onPick(r, c, x.textContent);
    }
    d.addEventListener('click', tap); d.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } });
    return { aid: function () { if (t.aid) ruler(t.aid.r, t.aid.c); }, reveal: function () { ruler(); t.mark.forEach(function (m) { cell(m[0], m[1]).classList.add('hit'); }); } };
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
    ],
    4: [
      { say: 'Aku Mochi! Kue jamku dibagi 4. Satu potong = <b>quarter</b> = seperempat jam. Putar ' + LO + ' sampai <b>satu potong</b>.', mode: 'm', v: 0, pie: true, read: function (v) { return v + ' menit' + ({ 15: ' = quarter', 30: ' = half (2 potong)', 45: ' = 3 potong' }[v] || ''); }, done: function (v) { return v === 15; }, ok: '<b>Quarter = 15 menit</b> (angka 3). Dua potong = <b>half = 30 menit</b> (angka 6).' },
      { say: 'Sekarang putar ke <b>half past 7</b>, artinya 7 lewat 30.', mode: 'hm', v: 420, mins: true, read: function (v) { return tm(Math.floor(v / 60), v % 60) + ' · ' + phr(Math.floor(v / 60), v % 60); }, done: function (v) { return v === 450; }, ok: 'Awas jebakan! <b>half past 7</b> dalam bahasa Indonesia = <b>setengah 8</b>. Dua-duanya 7:30.' },
      { say: 'Terakhir: <b>quarter to 8</b>. <b>To</b> = menuju, jadi belum sampai jam 8.', mode: 'hm', v: 450, mins: true, read: function (v) { return tm(Math.floor(v / 60), v % 60) + ' · ' + phr(Math.floor(v / 60), v % 60); }, done: function (v) { return v === 465; }, ok: 'Kurang satu potong lagi ke jam 8, jadi <b>quarter to 8 = 7:45</b>.' }
    ],
    5: [
      { say: 'Kami Surya dan Candra! Sekarang 6 pagi. Putar ' + SH + ' <b>satu putaran</b> sampai jam <b>6 sore</b>, dan lihat langitnya!', mode: 'day', v: 360, sky: true, read: function (v) { return f24(v) + ' = ' + f12(v); }, done: function (v) { return v === 1080; }, ok: 'Jarumnya sama-sama di 6! Pagi = <b>6:00 a.m. = 06:00</b>. Sore = <b>6:00 p.m. = 18:00</b>.' },
      { say: 'Lewat jam 12 siang, hitungan lanjut: 13, 14, 15… Putar ke <b>19:30</b>.', mode: 'day', v: 720, sky: true, read: function (v) { return f24(v) + ' = ' + f12(v); }, done: function (v) { return v === 1170; }, ok: 'Triknya <b>12</b>: 19 − 12 = 7, jadi 19:30 = <b>7:30 p.m.</b> Untuk a.m., angkanya tetap.' }
    ]
  };
  Object.assign(TRAIN, X.TRAIN);

  /* ================= TOKO ================= */
  var SHOP = {
    skin: { t: '👒 Skin', groups: [
      { slot: 'hat', t: 'Topi', items: [['ikat', '🎗️', 'Ikat Kepala Jam', 60], ['kucing', '🐱', 'Telinga Kucing', 90], ['sihir', '🌟', 'Topi Bintang', 130], ['robot', '🤖', 'Helm Robot', 180], ['mahkota', '👑', 'Mahkota Waktu', 300]] },
      { slot: 'back', t: 'Punggung', items: [['balon', '🎈', 'Balon Jam', 100], ['sayap', '🕊️', 'Sayap Kertas', 180], ['roket', '🚀', 'Ransel Roket', 280]] },
      { slot: 'weapon', t: 'Bentuk senjata', items: [['palu', '🔨', 'Palu Jam', 120], ['tombak', '🔱', 'Tombak Kembar', 180], ['kristal', '💎', 'Jarum Kristal', 260]] }] },
    jurus: { t: '⚔️ Jurus', groups: [
      { slot: 'move', t: 'Keluar saat 2 jawaban beruntun benar, dan saat mengalahkan Kabut', items: [['angin', '🌪️', 'Tebasan Angin', 120], ['hujan', '🌧️', 'Hujan Jarum', 180], ['sinar', '🌅', 'Sinar Fajar', 260], ['pusaran', '🌀', 'Pusaran Waktu', 360]] }] },
    kuat: { t: '✨ Kekuatan', groups: [
      { slot: 'pow', t: 'Naik sampai level 3', items: [['hint', '🦉', 'Bisikan Tiko'], ['shield', '🛡️', 'Perisai Beruntun'], ['purse', '💰', 'Kantong Ajaib']] }] }
  };
  var POW = {
    price: [80, 160, 280],
    hint: function (n) { return n + '× per bab, Tiko memberi petunjuk saat melawan Kabut Besar.'; },
    shield: function (n) { return n + '× per bab, jawaban salah tidak memutus beruntunmu.'; },
    purse: function (n) { return 'Koin yang kamu dapat bertambah ' + n * 10 + '%.'; }
  };
  function owns(slot, id) { return !!save.owned[slot + ':' + id]; }
  function lv(id) { return save.pow[id] || 0; }
  function price(slot, it) { return slot === 'pow' ? POW.price[lv(it[0])] : it[3]; }   // undefined = sudah level 3
  function each(fn) { Object.keys(SHOP).forEach(function (t) { SHOP[t].groups.forEach(function (g) { g.items.forEach(function (it) { fn(t, g.slot, it); }); }); }); }
  function cheapest() {   // barang termurah yang belum dimiliki
    var best = null;
    each(function (t, slot, it) { var p = price(slot, it); if (p && (slot === 'pow' || !owns(slot, it[0])) && (!best || p < best.p)) best = { t: t, p: p, n: it[2] }; });
    return best;
  }
  function goalText() {
    var b = cheapest(); if (!b) return 'Semua barang di toko sudah kamu miliki! 👑';
    return save.coins >= b.p ? '🛒 Koinmu cukup untuk <b>' + b.n + '</b>!' : 'Kurang ' + COIN(b.p - save.coins) + ' lagi untuk <b>' + b.n + '</b>.';
  }

  function shopScreen(tab, sel) {
    run++; screen(); nav(true); coinLabel();
    tab = tab || 'skin';
    var S = SHOP[tab], box = el('section', 'card-w'), grid = el('div', 'shop'), view = el('div', 'shop-view'), list = el('div'), cur = null;
    S.groups.forEach(function (g) { g.items.forEach(function (it) { if (!cur || (sel && sel === it[0])) cur = { slot: g.slot, it: it }; }); });
    box.appendChild(el('h1', '', '🛒 Toko Desa Jam'));
    var tabs = el('div', 'tabs');
    Object.keys(SHOP).forEach(function (k) { var b = el('button', 'chip' + (k === tab ? ' on' : ''), SHOP[k].t); b.setAttribute('aria-pressed', k === tab); b.addEventListener('click', function () { SND.tap(); shopScreen(k); }); tabs.appendChild(b); });
    box.appendChild(tabs); grid.appendChild(view); grid.appendChild(list); box.appendChild(grid); game.appendChild(box);

    function demo(id) {   // jurus diperagakan langsung
      var A = makeArena(2), busy = false; A.light(0.1); A.me.appendChild(F.lite(heroFig(), 3)); A.foe.appendChild(F.lite(F.monster(1, false), 2)); view.appendChild(A.box);
      function go() { if (busy || !A.box.isConnected) return; busy = true; SND.swing(); var f = FX.attack(A.box, A.me, A.foe, { ok: true, move: id, color: save.hero.needle, foeColors: F.FOG[1] }); setTimeout(function () { SND.hit(); }, f.hit); setTimeout(function () { busy = false; }, f.end); }
      setTimeout(go, 350);
      var b = el('button', 'chip', '▶️ Lihat lagi'); b.addEventListener('click', go); view.appendChild(b);
    }
    function show() {
      view.innerHTML = '';
      var slot = cur.slot, id = cur.it[0], p = price(slot, cur.it), have = slot !== 'pow' && owns(slot, id), on = save.gear[slot] === id, ex = {}, desc = '';
      if (slot === 'move') demo(id);
      else if (slot === 'pow') view.appendChild(el('div', 'pw-icon', cur.it[1]));
      else { ex[slot] = id; view.appendChild(stage(heroFig(ex))); }
      view.appendChild(el('h2', '', cur.it[2] + (slot === 'pow' ? ' · level ' + lv(id) : '')));
      if (slot === 'pow') desc = (lv(id) ? 'Sekarang: ' + POW[id](lv(id)) : '') + (p ? (lv(id) ? '<br>' : '') + 'Level ' + (lv(id) + 1) + ': ' + POW[id](lv(id) + 1) : '');
      if (desc) view.appendChild(el('p', '', desc));
      var b = el('button', 'big-btn' + (have ? ' alt' : ''));
      if (have) b.innerHTML = on ? 'Lepas' : 'Pakai';
      else if (!p) { b.innerHTML = 'Level tertinggi 👑'; b.disabled = true; }
      else if (save.coins < p) { b.innerHTML = 'Kurang ' + COIN(p - save.coins); b.disabled = true; }
      else b.innerHTML = (slot === 'pow' ? 'Naikkan level · ' : 'Beli · ') + COIN(p);
      b.addEventListener('click', function () {
        if (have) { save.gear[slot] = on ? '' : id; SND.tap(); }
        else {
          if (save.coins < p) return;
          save.coins -= p;
          if (slot === 'pow') save.pow[id] = lv(id) + 1; else { save.owned[slot + ':' + id] = 1; save.gear[slot] = id; }
          SND.buy();
        }
        store(); coinLabel(); show(); goods();
      });
      view.appendChild(b);
    }
    function goods() {
      list.innerHTML = '';
      S.groups.forEach(function (g) {
        list.appendChild(el('h3', '', g.t));
        var o = el('div', 'goods');
        g.items.forEach(function (it) {
          var p = price(g.slot, it), tag = g.slot === 'pow' ? 'Lv ' + lv(it[0]) + (p ? ' · ' + COIN(p) : ' 👑') : save.gear[g.slot] === it[0] ? '✔ Dipakai' : owns(g.slot, it[0]) ? 'Milikmu' : COIN(p);
          var b = el('button', 'good-i' + (cur.it === it ? ' on' : ''), '<span class="ic">' + it[1] + '</span><b>' + it[2] + '</b><span class="tag' + (tag[0] === '✔' ? ' eq' : '') + '">' + tag + '</span>');
          b.setAttribute('aria-pressed', cur.it === it);
          b.addEventListener('click', function () { cur = { slot: g.slot, it: it }; SND.tap(); show(); goods(); if (view.getBoundingClientRect().top < 0) view.scrollIntoView({ behavior: 'smooth' }); });
          o.appendChild(b);
        });
        list.appendChild(o);
      });
    }
    show(); goods();
  }

  /* ================= LAYAR: buat pendekar ================= */
  var SKIN = ['#FFDBAC', '#F1C27D', '#D9A066', '#A86B3C', '#6F4424'];
  var HAIRC = ['#3F2A1D', '#1E293B', '#B45309', '#0D9488', '#7C3AED', '#EAB308', '#DB6B97'];
  var CLOAK = ['#0EA5E9', '#DC2626', '#EA580C', '#15803D', '#7C3AED', '#334155', '#DB2777'];
  function needles() { var n = [['#94A3B8', 'Jarum Besi']]; EVERY.forEach(function (c) { if (save.ch[c]) n.push(CH[c].needle); }); return n; }

  function nav(map) { coinBtn.disabled = false; document.getElementById('nav-map').hidden = !map; document.getElementById('nav-menu').hidden = !!map; }
  function screen() { game.innerHTML = ''; window.scrollTo(0, 0); }

  function startScreen() {   // pertama kali: satu ketukan langsung main, dandan belakangan lewat "Ubah"
    screen(); nav(false); coinLabel();
    var box = el('section', 'card-w first'), inp = el('input');
    box.appendChild(el('h1', '', '🕰️ Penjaga Waktu'));
    box.appendChild(el('p', '', 'Kabut mengacaukan semua jam di Desa Jam! <b>Ketuk pendekarmu</b> untuk mulai.'));
    var g = el('div', 'pickers');
    [['l', 'pendek', CLOAK[0], 'Laki-laki'], ['p', 'dua', CLOAK[4], 'Perempuan']].forEach(function (x) {
      var h = { sex: x[0], skin: SKIN[1], hair: x[1], hairC: HAIRC[0], cloak: x[2], needle: '#94A3B8' }, b = el('button', 'picker');
      b.appendChild(stage(F.hero(h))); b.appendChild(el('b', '', x[3]));
      b.addEventListener('click', function () { h.name = inp.value.trim() || 'Pendekar'; save.hero = h; store(); SND.hit(); startChapter(1); });
      g.appendChild(b);
    });
    box.appendChild(g);
    var nm = el('div', 'opt-row', '<b><label for="hero-name">Nama pendekar (boleh dikosongkan)</label></b>'); inp.id = 'hero-name'; inp.maxLength = 14; inp.placeholder = 'Tulis nama…'; inp.autocomplete = 'off';
    nm.appendChild(inp); box.appendChild(nm);
    box.appendChild(el('p', 'sub', 'Rambut, warna, dan skin bisa diganti nanti di peta.'));
    game.appendChild(box);
  }

  function makerScreen() {
    screen(); nav(!!save.hero); coinLabel();
    var h = Object.assign({ name: '', sex: 'l', skin: SKIN[1], hair: 'pendek', hairC: HAIRC[0], cloak: CLOAK[0], needle: '#94A3B8' }, save.hero || {});
    var box = el('section', 'card-w'), grid = el('div', 'maker'), view = el('div', 'stage'), side = el('div');
    box.appendChild(el('h1', '', '🕰️ Penjaga Waktu'));
    box.appendChild(el('p', '', 'Kabut mengacaukan semua jam di Desa Jam! Buat pendekarmu, lalu selamatkan waktunya.')).style.margin = '6px 0 12px';
    grid.appendChild(view); grid.appendChild(side); box.appendChild(grid); game.appendChild(box);
    var ry = 22, down = null;
    function draw() { view.innerHTML = ''; var f = F.hero(Object.assign({}, h, save.gear)); f.style.setProperty('--ry', ry + 'deg'); view.appendChild(f); }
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
    row('Warna senjata' + (needles().length <= EVERY.length ? ' (menangkan bab untuk warna baru)' : ''), 'needle', needles(), true);
    var go = el('button', 'big-btn', save.hero ? '✔️ Simpan' : '🗡️ Mulai petualangan'); go.style.marginTop = '16px';
    go.addEventListener('click', function () { h.name = inp.value.trim() || 'Pendekar'; save.hero = h; store(); SND.hit(); mapScreen(); });
    side.appendChild(go);
    draw();
  }

  /* ================= LAYAR: peta ================= */
  function albumScreen() { screen(); nav(true); coinLabel(); game.appendChild(M.album()); }
  function reportScreen() { screen(); nav(!!save.hero); coinLabel(); game.appendChild(M.report()); }

  function mapScreen() {
    if (location.hash) history.replaceState(null, '', location.pathname);
    screen(); nav(false); M.ensure(); coinLabel(); toasts = toasts.filter(function (t) { return t.indexOf('di peta') < 0; });
    var v = el('section', 'village'), top = el('div', 'village-top'), next = EVERY.filter(function (c) { return !save.ch[c]; })[0], won = ALL.filter(function (c) { return save.ch[c]; }).length, open = won === ALL.length;
    top.appendChild(stage(heroFig()));
    var t = el('div', '', '<b style="font-size:20px">Halo, ' + esc(save.hero.name) + '!</b><p style="font-size:15px">' + (next === KING ? 'Tujuh guru sudah siap. Saatnya menghadapi Raja Kabut!' : next ? 'Ayo belajar dari guru di Bab ' + next + '.' : 'Semua bab selesai! Ulangi untuk bintang dan koin.') + '</p><p class="goal">' + goalText() + '</p>'); t.style.flex = '1';
    var ed = el('button', 'chip', '🎨 Ubah'); ed.addEventListener('click', makerScreen);
    var sh = el('button', 'chip shop-b', '🛒 Toko'), bx = el('div', 'vt-btns'); sh.addEventListener('click', function () { SND.tap(); shopScreen(); });
    var al = el('button', 'chip', '📖 Album'); al.addEventListener('click', function () { SND.tap(); albumScreen(); });
    bx.appendChild(sh); bx.appendChild(al); bx.appendChild(ed); top.appendChild(t); top.appendChild(bx); v.appendChild(top);
    function claimed(b) { FX.coins(b, coinBtn, 5); SND.buy(); coinLabel(); v.querySelector('.misi').replaceWith(M.panel(claimed)); }
    v.appendChild(M.panel(claimed));
    var g = el('div', 'stations');
    EVERY.forEach(function (c) {
      var s = save.ch[c] || 0, lock = c === KING && !open, b = el('button', 'station w' + c + (c === next ? ' next' : '') + (lock ? ' shut' : ''));
      if (c === next) b.appendChild(el('span', 'flag', 'Mulai di sini'));
      b.appendChild(stage(cardFig(c)));
      b.appendChild(el('div', '', '<h2>' + (c === KING ? '👑 ' : 'Bab ' + c + ' · ') + CH[c].t + '</h2><p>' + (lock ? '🔒 Menangkan 7 bab dulu (' + won + '/7)' : c === KING ? 'Rebut kembali 8 angka Jam Agung' : CH[c].m) + '</p><div class="st" aria-label="' + s + ' dari 3 bintang">' + '⭐'.repeat(s) + '<span style="opacity:.28">' + '⭐'.repeat(3 - s) + '</span></div>'));
      b.addEventListener('click', function () { SND.tap(); startChapter(c); }); b.disabled = lock;
      g.appendChild(b);
    });
    v.appendChild(g);
    game.appendChild(v);
    var pr = el('button', 'parent-l', '👨‍👩‍👧 Laporan untuk orang tua'); pr.addEventListener('click', reportScreen); game.appendChild(pr);
    M.badges();
  }

  /* ================= LAYAR: pertarungan ================= */
  var run = 0;   // pengaman: batalkan timer bila pemain keluar dari bab
  function makeArena(c) {
    var b = el('section', 'arena w' + c, '<div class="dawn"></div><div class="orb moon"></div><div class="orb sun"></div><div class="cl"></div><div class="cl c2"></div><div class="hill b" style="left:0;width:17%;height:58px"></div><div class="hill" style="left:12%;width:22%;height:32px"></div><div class="hill b" style="right:22%;width:16%;height:26px"></div><div class="hill" style="right:0;width:24%;height:50px"></div><div class="ground"></div>');
    b.insertBefore(window.PWDunia.scene(c), b.lastChild);
    var me = el('div', 'actor me stage'), foe = el('div', 'actor foe stage');
    b.appendChild(me); b.appendChild(foe);
    return { box: b, me: me, foe: foe, light: function (x) {
      b.querySelector('.dawn').style.opacity = x;
      b.querySelector('.moon').style.transform = 'translateY(' + (14 + x * 190) + 'px)';
      b.querySelector('.sun').style.transform = 'translateY(' + (205 - x * 190) + 'px)';
    } };
  }
  var HINT = {
    set1: 'Jarum pendek tepat di angka jamnya.', read1: 'Ikuti jarum biru sampai ke ujungnya.', between1: 'Cari angka terakhir yang <b>sudah dilewati</b> jarum biru.',
    near1: '<b>Hampir</b> = belum sampai. <b>Lewat sedikit</b> = baru saja melewati.', set2: 'Angka di jam <b>× 5</b> = menit.', read2: 'Angka di jam <b>× 5</b> = menit.', num2: 'Angka di jam <b>× 5</b> = menit. Hitung lompat 5.',
    read3: '<b>Biru dulu</b>: angka yang sudah dilewati. Lalu <b>merah</b>: angka × 5.', set3: 'Putar <b>merah</b> ke menitnya dulu, lalu <b>biru</b> ke jamnya.', pick3: 'Cek jarum <b>merah</b> dulu, lalu lihat biru sudah melewati angka berapa.',
    read4: 'Jarum panjang: angka 3 = quarter past, 6 = half past, 9 = quarter to.', match4: ':15 = quarter past, :30 = half past, :45 = quarter to jam berikutnya.', set4: '<b>To</b> = belum sampai. <b>Past</b> = sudah lewat.', half4: 'Setengah … = setengah jam <b>sebelum</b> jam itu.', to4: '<b>To</b> = kurang berapa menit lagi. <b>Past</b> = sudah lewat berapa menit.',
    side5: 'Sebelum jam 12 siang = a.m. Mulai jam 12 siang = p.m.', to24: 'p.m. tambah 12. a.m. tetap. Jam 12 itu istimewa!', to12: 'Lebih dari 12? Kurangi 12 dan tulis p.m.', same5: 'Ubah dulu ke jam 24: p.m. tambah 12, a.m. tetap.', set5: 'Kurangi 12 dulu untuk tahu jarum pendeknya.'
  };
  Object.assign(HINT, X.HINT);
  function startChapter(c) {
    var my = ++run, C = CH[c], king = c === KING, easy = C.small.length, slots = king ? ALL.map(function (x) { return pick(CH[x].bossQ); }).concat('king8') : C.small.concat(C.bossQ), slot = 0, first = true, miss = 0, clean = 0, errs = {}, used = {};
    var combo = 0, best = 0, earned = 0, hints = lv('hint'), shields = lv('shield');
    screen(); nav(true); coinLabel(); coinBtn.disabled = true;
    var A = makeArena(c), arena = A.box, me = A.me, foe = A.foe, light = A.light, hp = el('div', 'hp'), step = el('div', 'steps-pw'), owl = stage(F.owl());
    me.appendChild(F.lite(heroFig(), 3)); arena.appendChild(hp); arena.appendChild(step);
    var panel = el('section', 'card-w'); panel.style.marginTop = '14px';
    game.appendChild(arena); game.appendChild(panel);

    function later(fn, ms) { setTimeout(function () { if (my === run) fn(); }, ms); }
    function pop(t) { var p = el('div', 'pop', t); arena.appendChild(p); setTimeout(function () { p.remove(); }, 1150); }
    function foeShow(f) { foe.innerHTML = ''; foe.appendChild(F.lite(f, 2)); foe.classList.remove('enter'); void foe.offsetWidth; foe.classList.add('enter'); }
    function earn(n) { var v = Math.round(n * (1 + lv('purse') / 10)); save.coins += v; earned += v; store(); return v; }
    function part() { return !king ? c : slot < 7 ? slot + 1 : 6; }   // bab asal soal, untuk laporan dan misi
    function tiko(html, good, line) { var b = el('div', 'tiko' + (good ? ' good' : '')); b.appendChild(owl); b.appendChild(el('div', '', dots(html))); if (line) b.insertAdjacentHTML('beforeend', line); b.setAttribute('role', 'status'); return b; }
    function dots(s) { return s.replace(/([ap]\.m\.)(<\/b>)?\./g, '$1$2'); }   // "p.m.." → "p.m."
    function head(q) {
      var d = el('div', 'q-head', '<div class="q-text">' + dots(q.text) + ' </div>' + (q.en ? '<div class="q-en">🇬🇧 ' + q.en + '</div>' : ''));
      var s = el('button', 'spk', '🔊'); s.setAttribute('aria-label', 'Bacakan'); s.addEventListener('click', function () { speak(q.text, q.say); });
      d.firstChild.appendChild(s); return d;
    }
    function layout(clockOn) {
      panel.innerHTML = '';
      var g = el('div', 'q-panel' + (!clockOn ? ' noclock' : clockOn === 'table' ? ' tabled' : '')), ch = el('div', 'q-clock'), side = el('div', 'q-side');
      if (clockOn) g.appendChild(ch);
      g.appendChild(side); panel.appendChild(g);
      return { clock: ch, side: side };
    }
    function gongBtn(k) { var b = el('button', 'gong', '🔔 Pukul genta (+5 menit)'); b.addEventListener('click', function () { k().set(k().get() + 5, true); SND.gong(); }); return b; }

    /* ---- latihan guru ---- */
    function train(i) {
      var T = TRAIN[c][i], L = layout(T.table ? 'table' : true), K, ro = el('div', 'readout'), done = false;
      var last = i === TRAIN[c].length - 1;
      function sky(v) { var h = v / 60; light(h < 5 || h >= 19 ? 0 : h < 7 ? (h - 5) / 2 : h < 17 ? 1 : (19 - h) / 2); }
      if (T.sky) sky(T.v); else light(0.45);
      hp.hidden = true; step.textContent = 'Latihan ' + (i + 1) + '/' + TRAIN[c].length + ' · ' + C.m;
      if (!i) foeShow(F.master(c));
      L.side.appendChild(head({ text: T.say }));
      function moved(v, w, t) {   // v = nilai jam, atau (baris, kolom, isi) di jadwal
        ro.textContent = T.read(v, w, t); if (T.sky) sky(v);
        if (!done && T.done(v, w)) {
          done = true; SND.hit(); if (gb) gb.disabled = true;
          L.side.appendChild(tiko(T.ok, true, T.line));
          var n = el('button', 'big-btn', last ? '⚔️ Lawan Kabut!' : 'Lanjut ➡️');
          n.addEventListener('click', function () { if (last) next(); else train(i + 1); });
          L.side.appendChild(n);
        }
      }
      if (T.table) Table(L.clock, T.table, moved);
      else K = Clock(L.clock, { mode: T.mode, value: T.v, mins: T.mins, sector: T.sector, pie: T.pie, from: T.from, onChange: function (v) { moved(v); } });
      L.clock.appendChild(ro); ro.textContent = T.idle || T.read(T.v);
      var gb = T.gong ? gongBtn(function () { return K; }) : null;
      if (gb) L.side.appendChild(gb);
      if (!i) { var sk = el('button', 'chip', 'Lewati latihan'); sk.style.alignSelf = 'flex-start'; sk.addEventListener('click', next); if (save.ch[c]) L.side.appendChild(sk); }
    }

    function intro() {   // Raja Kabut: cerita singkat, tanpa latihan
      panel.innerHTML = ''; hp.hidden = true; step.textContent = 'Istana Kabut'; light(0); foeShow(F.monster(KING, true));
      panel.appendChild(el('h2', '', '👑 Raja Kabut mencuri 8 angka Jam Agung!'));
      panel.appendChild(el('p', '', 'Tujuh gurumu meminjamkan ilmunya. Setiap jawaban benar merebut kembali satu angka.')).style.margin = '6px 0 10px';
      var row = el('div', 'gurus'); ALL.forEach(function (x) { row.appendChild(stage(F.master(x))); }); panel.appendChild(row);
      var b = el('button', 'big-btn', '⚔️ Hadapi Raja Kabut!'); b.addEventListener('click', function () { SND.hit(); next(); }); panel.appendChild(b);
    }

    /* ---- soal ---- */
    function boss() { return slot >= easy; }
    function hud() {
      var left = boss() ? 8 - slot : 1, max = boss() ? 8 - easy : 1, p = '';
      for (var i = 0; i < max; i++) p += king ? '<i class="n' + (i < slot ? ' got' : '') + '">' + C.nums[i] + '</i>' : '<i class="' + (i < left ? '' : 'off') + '"></i>';
      hp.hidden = false; hp.innerHTML = (boss() ? C.boss : C.foe) + '<div class="pips">' + p + '</div>';
      step.innerHTML = king ? 'Angka direbut: ' + slot + '/8' : boss() ? miss >= 2 ? '<span class="lbl">Kabut Besar · </span>Tiko membantu' : '<span class="lbl">Kabut Besar · </span>tanpa bantuan' : 'Kabut ' + (slot + 1) + ' dari 3';
      if (combo > 1) step.innerHTML += '<br>🔥 ' + combo + ' beruntun' + (shields ? ' 🛡️' : '');
      light(slot / 8);
    }
    function next() {
      if (slot >= slots.length) return finish();
      if (slot <= easy && first) foeShow(F.monster(c, boss()));
      hud(); ask();
    }
    function ask() {
      var kind = slots[slot], q, g = 0, aid = !boss() || miss >= 2;   // dua kali salah → bantuan muncul lagi
      do { q = GEN[kind](aid); } while (used[kind + q.text + JSON.stringify(q.clock || '')] && g++ < 25);
      used[kind + q.text + JSON.stringify(q.clock || '')] = 1;
      var L = layout(q.table ? 'table' : !!(q.set || q.clock)), lock = false, K, qc = part(), tb = null;
      if (king) { var gu = el('div', 'lend'); gu.appendChild(stage(F.master(qc))); gu.appendChild(el('div', '', slot === 7 ? '<b>Semua guru:</b> Satu serangan terakhir!' : '<b>' + CH[qc].m.split(',')[0] + ':</b> “' + CH[qc].say + '”')); panel.insertBefore(gu, panel.firstChild); }
      var hd = head(q); L.side.appendChild(hd);
      function help() { if (q.help && !L.side.querySelector('.help')) hd.after(el('div', 'help', q.help)); }
      if (aid) help();
      function answer(r, reveal) {
        if (lock) return; lock = true;
        reveal();
        if (hb) hb.remove();
        var was = first; if (was) M.record(qc, r.ok, r.tag);
        var kill = r.ok && (slot < easy || slot === 7), done = slot, note = '', jurus = '', f;
        if (r.ok) {
          if (first) { clean++; combo++; best = Math.max(best, combo); }
          jurus = first && (combo >= 2 || kill) ? save.gear.move || '' : '';
        } else {
          miss++; errs[r.tag] = (errs[r.tag] || 0) + 1; save.errs[r.tag] = (save.errs[r.tag] || 0) + 1; store();
          if (first && combo > 1 && shields) { shields--; note = '<br>🛡️ Perisaimu menjaga ' + combo + ' beruntun!'; } else combo = 0;
        }
        f = FX.attack(arena, me, foe, { ok: r.ok, kill: kill, move: jurus, color: save.hero.needle, foeColors: F.FOG[c] });
        if (r.ok) pop(jurus ? moveName(jurus) + '!' : pick(C.move));
        later(SND.swing, Math.max(0, f.hit - 130));
        if (r.ok) {
          var got = (first ? 10 : 5) + (first ? Math.min(combo - 1, 5) * 2 : 0);   // jawaban langsung benar 10, setelah belajar dari salah 5, beruntun +2
          slot++; first = true; miss = 0;
          later(function () {
            var v = earn(got), g = el('div', 'gain', '+' + COIN(v)); SND.hit();
            arena.appendChild(g); setTimeout(function () { g.remove(); }, 1250);
            FX.coins(foe, coinBtn, 4); later(function () { SND.coin(); coinLabel(); }, 620);
            if (!kill || king) hud();
            if (king && !kill) { var nm = foe.querySelector('.f' + done); if (nm) nm.style.visibility = 'hidden'; }
            M.tick({ c: qc, first: was, combo: combo, boss: done === 7 });
            L.side.appendChild(tiko(q.good, true));
          }, f.hit + 20);
          if (kill) later(function () { foe.classList.remove('enter'); foe.innerHTML = ''; foe.appendChild(F.lite(F.cloud(king), 2)); FX.appear(foe); light(slot / 8); }, f.gone || f.hit + 60);
          more(done === 7 ? 'Lihat hadiah 🎁' : done === easy - 1 ? 'Kabut Besar datang! ➡️' : 'Lanjut ➡️', f.end);
        } else {
          first = false;
          later(function () { SND.block(); pop('Ditangkis!'); var h = L.side.querySelector('.help'); if (h && q.line) h.remove(); L.side.appendChild(tiko(r.why + note, false, q.line)); }, f.hit + 20);
          more('Coba soal serupa 💪', f.end);
        }
      }
      function more(t, ms) {
        later(function () { var b = el('button', 'big-btn alt', t); b.addEventListener('click', next); L.side.appendChild(b); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, ms);
      }
      var hb = null, showAid = function () {};
      if (boss() && !aid && hints > 0) {
        hb = el('button', 'gong', '🦉 Bisikan Tiko (' + hints + ')');
        hb.addEventListener('click', function () { if (lock) return; hints--; showAid(); help(); var t = tiko('💡 ' + HINT[kind]); hb.replaceWith(t); hb = t; SND.tap(); });
      }
      if (q.set) {
        var atk = el('button', 'big-btn', '⚔️ Serang!'); atk.disabled = true;
        K = Clock(L.clock, { mode: q.set, value: q.start, mins: q.mins || (q.set === 'm' && aid), sector: q.set === 'h' && aid, from: aid ? q.from : null, onChange: function () { atk.disabled = lock; } });
        showAid = function () { K.aid(); };
        var gb = q.gong ? gongBtn(function () { return K; }) : null;
        if (gb) L.side.appendChild(gb);
        atk.addEventListener('click', function () { var r = q.check(K.get()); answer(r, function () { K.lock(r.ok ? null : q.reveal); atk.remove(); if (gb) gb.remove(); }); });
        L.side.appendChild(atk);
      } else {
        if (q.clock) {
          L.clock.innerHTML = pic(q.clock.h, q.clock.m, q.clock);
          showAid = function () { L.clock.innerHTML = pic(q.clock.h, q.clock.m, q.clock.m == null ? { sector: Math.floor(q.clock.h) % 12 } : { mins: true }); };
        }
        if (q.table) { tb = Table(L.clock, q.table); if (aid) tb.aid(); showAid = tb.aid; }
        var mc = el('div', 'mc' + (q.clocks ? ' clocks' : q.words ? ' words' : ''));
        q.options.forEach(function (o) {
          var b = el('button', '', o.html); o.b = b;
          b.addEventListener('click', function () { answer(o, function () { if (tb) tb.reveal(); q.options.forEach(function (x) { x.b.disabled = true; if (x.ok) x.b.classList.add('right'); }); if (!o.ok) b.classList.add('wrong'); }); });
          mc.appendChild(b);
        });
        L.side.appendChild(mc);
      }
      if (hb) L.side.appendChild(hb);
      window.PWTest.now = { q: q, K: K, slot: slot };   // hanya untuk pengujian otomatis
    }

    /* ---- hasil ---- */
    function finish() {
      run++;
      var st = clean >= 7 ? 3 : clean >= 5 ? 2 : 1, isNew = !save.ch[c];
      save.ch[c] = Math.max(save.ch[c] || 0, st);
      if (isNew) save.hero.needle = C.needle[0];
      if (clean === 8) M.perfect();
      var hits = earned, bonus = earn(st * 20), firstB = isNew ? earn(king ? 200 : 50) : 0;
      store(); SND.win(); screen(); coinLabel(); coinBtn.disabled = false;
      var r = el('section', 'card-w result', (king ? '<h1>Jam Agung berdentang lagi! 👑🎉</h1><p>Semua angka kembali, dan Raja Kabut menjadi awan yang baik hati.</p>' : '<h1>Jam di Desa kembali berputar! 🎉</h1>') + '<div class="stars" aria-label="' + st + ' bintang">' + '⭐'.repeat(st) + '<span style="opacity:.25">' + '⭐'.repeat(3 - st) + '</span></div><p>' + clean + ' dari 8 serangan langsung kena di percobaan pertama.</p>');
      var g = el('div', 'gcard'); g.appendChild(stage(king ? F.cloud(true) : F.master(c))); g.appendChild(el('div', '', king ? '<b>Awan Raja</b><br>“' + C.say + '”' : '<b>Kartu Guru</b><br>' + C.m)); r.appendChild(g);
      r.appendChild(el('table', 'tally', '<tr><td>⚔️ Serangan kena</td><td>' + COIN(hits) + '</td></tr><tr><td>⭐ Bonus ' + st + ' bintang</td><td>' + COIN(bonus) + '</td></tr>' + (firstB ? '<tr><td>🎉 Pertama kali menang</td><td>' + COIN(firstB) + '</td></tr>' : '') + '<tr><td>Koin didapat</td><td>' + COIN(earned) + '</td></tr>'));
      r.appendChild(el('p', '', (best > 1 ? '🔥 Beruntun terpanjang: <b>' + best + '</b>. ' : '') + goalText()));
      if (isNew) r.appendChild(el('p', '', '🗡️ Warna senjata baru: <b style="color:' + C.needle[0] + '">' + C.needle[1] + '</b> sudah kamu pakai!'));
      var bad = Object.keys(errs).sort(function (a, b) { return errs[b] - errs[a]; });
      if (bad.length) r.appendChild(el('p', '', '🔎 Latih lagi: ' + ERR[bad[0]] + '.'));
      var bs = el('div', 'opts'); bs.style.justifyContent = 'center';
      function btn(t, fn, alt) { var b = el('button', 'big-btn' + (alt ? ' alt' : ''), t); b.addEventListener('click', fn); bs.appendChild(b); }
      if (M.ready()) r.appendChild(el('p', 'goal', '🎁 Ada hadiah misi yang bisa diambil di <b>peta</b>!'));
      var todo = ALL.filter(function (x) { return !save.ch[x]; }), go = king ? 0 : c < ALL.length ? c + 1 : todo.length ? todo[0] : KING;
      if (go) btn(go === KING ? '👑 Raja Kabut ➡️' : 'Bab ' + go + ' ➡️', function () { startChapter(go); });
      btn('🛒 Toko', function () { shopScreen(); }, true); btn('🔁 Ulangi', function () { startChapter(c); }, true); btn('🗺️ Peta', function () { mapScreen(); }, true);
      r.appendChild(bs); game.appendChild(r); M.badges();
    }
    if (king) intro(); else train(0);
  }

  function moveName(id) { var n = ''; SHOP.jurus.groups[0].items.forEach(function (x) { if (x[0] === id) n = x[2]; }); return n; }

  var M = window.PWMisi({ save: save, store: store, el: el, esc: esc, COIN: COIN, CH: CH, ALL: ALL, KING: KING, toast: toast, coins: coinLabel, card: function (c) { return stage(cardFig(c)); } });

  /* ================= mulai ================= */
  document.getElementById('nav-map').addEventListener('click', function () { run++; try { speechSynthesis.cancel(); } catch (e) { /* abaikan */ } mapScreen(); });
  coinBtn.addEventListener('click', function () { if (save.hero) { SND.tap(); shopScreen(); } });
  var sb = document.getElementById('nav-sound');
  function sLabel() { sb.innerHTML = save.sound ? '🔊<span class="lbl"> Suara</span>' : '🔇<span class="lbl"> Senyap</span>'; }
  sb.addEventListener('click', function () { save.sound = !save.sound; store(); sLabel(); SND.tap(); });
  sLabel();
  window.PWTest = { GEN: GEN, CH: CH };
  if (location.hash === '#laporan') reportScreen(); else if (save.hero) mapScreen(); else startScreen();
})();
