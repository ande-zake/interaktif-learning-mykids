/*
 * GENERATOR SOAL MATH (soal acak tanpa batas)
 * ===========================================
 * Setiap kali halaman dibuka, setiap bahasan Math mendapat soal baru dengan angka acak
 * (gaya soal Cambridge Stage 4, dua bahasa). Soal hasil generator punya:
 *   id   unik untuk sesi ini, mis. 'g-nu-round-4'
 *   tpl  jenis soalnya, mis. 'g-nu-round' (dipakai untuk mencatat jenis soal yang sering salah)
 * Muat sesudah <bahasan>.data.js / .id.js dan shared/math-widgets.js.
 * Soal hanya ditambahkan ke bank yang sudah ada di window.TOPIC_QUESTIONS.
 * Pembuatnya juga dicatat di window.TOPIC_MAKERS[bahasan][tpl], supaya game Penjaga Angka bisa meminta soal baru kapan saja.
 */
(function () {
  'use strict';
  var QB = window.TOPIC_QUESTIONS;
  if (!QB) return;
  var M = window.TamanMath || {};
  var PER_TPL = 6;   // jumlah soal per jenis setiap kali halaman dibuka

  /* ---------- util ---------- */
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function fmt(n) { return M.fmt ? M.fmt(n) : String(n); }
  function plain(n) { return String(n); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function neg(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }
  function negAnswers(n) {
    if (n >= 0) return [String(n)];
    return ['-' + Math.abs(n), '−' + Math.abs(n), 'minus ' + Math.abs(n), 'negative ' + Math.abs(n)];
  }
  function negAnswersId(n) { return n >= 0 ? [] : ['minus ' + Math.abs(n), 'negatif ' + Math.abs(n)]; }
  // 4 pilihan unik: jawaban + pengecoh (diambil dari daftar, lalu diisi acak bila kurang)
  function options(answer, cands, filler) {
    var out = [answer];
    cands.forEach(function (c) { if (out.length < 4 && out.indexOf(c) < 0 && c !== '' && c != null) out.push(c); });
    var guard = 0;
    while (out.length < 4 && guard++ < 50) { var f = filler(); if (out.indexOf(f) < 0) out.push(f); }
    return out;
  }
  function numOpts(ans, cands, spread, show) {
    show = show || fmt;
    var nums = options(ans, cands.filter(function (c) { return c !== ans && c >= 0; }), function () {
      return Math.max(0, ans + ri(1, spread) * (Math.random() < 0.5 ? -1 : 1));
    });
    return nums.map(show);
  }
  function hhmm(m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm; }
  function t12(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':' + (mm < 10 ? '0' : '') + mm + (h < 12 ? ' a.m.' : ' p.m.');
  }
  function dur(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return { en: (h ? h + ' hour' + (h > 1 ? 's' : '') + (m ? ' ' : '') : '') + (m ? m + ' minutes' : ''),
             id: (h ? h + ' jam' + (m ? ' ' : '') : '') + (m ? m + ' menit' : '') };
  }

  /* ---------- pembuat soal ---------- */
  function add(topic, tpl, make) {
    if (!QB[topic]) return;
    var mk = window.TOPIC_MAKERS = window.TOPIC_MAKERS || {}; (mk[topic] = mk[topic] || {})['g-' + tpl] = make;
    for (var i = 0; i < PER_TPL; i++) {
      var q = make(i);
      if (!q) continue;
      q.id = 'g-' + tpl + '-' + i;
      q.tpl = 'g-' + tpl;
      q.level = q.level || 2;
      QB[topic].push(q);
    }
  }
  function mcq(o) { o.type = 'mcq'; o.answer = o.options[0]; return o; }
  function short(o) { o.type = 'short'; return o; }

  /* =================================================================
     NUMBERS
     ================================================================= */
  var T = 'math/numbers';
  add(T, 'nu-value', function () {
    var n = ri(1000, 9999), s = String(n), pos = ri(0, 3), d = +s[pos];
    if (d === 0) { pos = 0; d = +s[0]; }
    var place = [1000, 100, 10, 1][pos], val = d * place;
    var nameEn = ['thousands', 'hundreds', 'tens', 'ones'][pos], nameId = ['ribuan', 'ratusan', 'puluhan', 'satuan'][pos];
    return mcq({
      q: 'What is the value of the digit <b>' + d + '</b> in <b>' + fmt(n) + '</b>?',
      qId: 'Berapa nilai angka ' + d + ' pada bilangan ' + fmt(n) + '?',
      options: numOpts(val, [d, d * 10, d * 100, d * 1000], 50),
      hint: 'Lihat kolom tempat angka ' + d + ' berada: ribuan, ratusan, puluhan, atau satuan.',
      help: { widget: 'place-value', params: { start: n }, caption: 'Lihat kolom tempat angka ' + d + ' berada.' },
      explain: 'The ' + d + ' is in the ' + nameEn + ' column, so its value is ' + fmt(val) + '.',
      explainId: 'Angka ' + d + ' ada di kolom ' + nameId + ', jadi nilainya ' + fmt(val) + '.'
    });
  });
  add(T, 'nu-x10', function () {
    var by = pick([10, 100]), n = by === 10 ? ri(12, 450) : ri(12, 95), ans = n * by;
    return short({
      q: fmt(n) + ' × ' + by + ' = ?', qId: fmt(n) + ' × ' + by + ' = ?',
      answer: [plain(ans)],
      hint: '× ' + by + ': angka-angkanya bergeser ' + (by === 10 ? 'satu' : 'dua') + ' tempat ke kiri.',
      help: { widget: 'times-ten', params: { start: n }, caption: 'Geser angka-angkanya ke kiri.' },
      explain: 'When you multiply by ' + by + ', the digits move ' + (by === 10 ? 'one place' : 'two places') + ' to the left: ' + fmt(n) + ' → ' + fmt(ans) + '.',
      explainId: 'Jika dikali ' + by + ', angka-angkanya bergeser ' + (by === 10 ? 'satu' : 'dua') + ' tempat ke kiri: ' + fmt(n) + ' → ' + fmt(ans) + '.'
    });
  });
  add(T, 'nu-div10', function () {
    var by = pick([10, 100]), ans = by === 10 ? ri(12, 900) : ri(12, 95), n = ans * by;
    return short({
      q: fmt(n) + ' ÷ ' + by + ' = ?', qId: fmt(n) + ' ÷ ' + by + ' = ?',
      answer: [plain(ans)],
      hint: '÷ ' + by + ': angka-angkanya bergeser ' + (by === 10 ? 'satu' : 'dua') + ' tempat ke kanan.',
      help: { widget: 'times-ten', params: { start: n }, caption: 'Coba tombol ÷ untuk menggeser ke kanan.' },
      explain: 'Dividing by ' + by + ' moves the digits ' + (by === 10 ? 'one place' : 'two places') + ' to the right: ' + fmt(n) + ' → ' + fmt(ans) + '.',
      explainId: 'Dibagi ' + by + ', angka-angkanya bergeser ' + (by === 10 ? 'satu' : 'dua') + ' tempat ke kanan: ' + fmt(n) + ' → ' + fmt(ans) + '.'
    });
  });
  add(T, 'nu-round', function () {
    var to = pick([10, 100]), n = to === 10 ? ri(101, 999) : ri(1001, 9999);
    if (n % to === 0) n += 3;
    var down = Math.floor(n / to) * to, up = down + to, ans = (n - down) >= to / 2 ? up : down;
    return mcq({
      q: 'Round <b>' + fmt(n) + '</b> to the nearest <b>' + to + '</b>.',
      qId: 'Bulatkan ' + fmt(n) + ' ke puluhan/ratusan terdekat (' + to + ' terdekat).',
      options: numOpts(ans, [ans === up ? down : up, ans + to, ans - to, n - (n % (to / 10 || 1))], to),
      hint: fmt(n) + ' ada di antara ' + fmt(down) + ' dan ' + fmt(up) + '. Mana yang lebih dekat? Angka 5 ke atas → bulatkan ke atas.',
      help: { widget: 'number-line', params: { min: down, max: up, step: to / 2, minor: to / 10, marks: [n], highlight: ans }, caption: fmt(n) + ' lebih dekat ke ' + fmt(ans) + '.' },
      explain: fmt(n) + ' is between ' + fmt(down) + ' and ' + fmt(up) + '. It is closer to ' + fmt(ans) + ' (5 or more rounds up).',
      explainId: fmt(n) + ' ada di antara ' + fmt(down) + ' dan ' + fmt(up) + '. Lebih dekat ke ' + fmt(ans) + ' (5 atau lebih dibulatkan ke atas).'
    });
  });
  add(T, 'nu-temp', function () {
    var start = ri(-3, 8), lo = Math.max(1, start + 1), fall = ri(lo, lo + 6), ans = start - fall;
    return short({
      q: 'The temperature is <b>' + neg(start) + ' °C</b>. It falls by <b>' + fall + ' degrees</b>. What is the new temperature?',
      qId: 'Suhunya ' + neg(start) + ' °C. Suhu turun ' + fall + ' derajat. Berapa suhu sekarang?',
      answer: negAnswers(ans).concat(negAnswers(ans).map(function (a) { return a + ' °c'; })),
      answerId: negAnswersId(ans),
      hint: 'Turun = bergerak ke bawah pada termometer. Lewat 0 berarti bilangan negatif.',
      help: { widget: 'thermometer', params: { start: start, target: ans }, caption: 'Turunkan suhunya ' + fall + ' derajat.' },
      explain: neg(start) + ' − ' + fall + ' = ' + neg(ans) + ' °C.',
      explainId: neg(start) + ' turun ' + fall + ' derajat = ' + neg(ans) + ' °C.'
    });
  });
  add(T, 'nu-seq', function () {
    var step = pick([25, 50, 100, 250, 500, -25, -50, -100, -500]), a = ri(2, 40) * 50;
    if (step < 0) a += 2000;
    var seq = [a, a + step, a + 2 * step, a + 3 * step], ans = a + 4 * step;
    return short({
      q: 'What is the next number in the sequence? <b>' + seq.map(fmt).join(', ') + ', …</b>',
      qId: 'Bilangan berikutnya dari barisan ini? ' + seq.map(fmt).join(', ') + ', …',
      answer: [plain(ans)],
      hint: 'Cari aturannya: berapa selisih dari satu bilangan ke bilangan berikutnya?',
      explain: 'The rule is ' + (step > 0 ? '+' : '−') + Math.abs(step) + ': ' + fmt(seq[3]) + (step > 0 ? ' + ' : ' − ') + Math.abs(step) + ' = ' + fmt(ans) + '.',
      explainId: 'Aturannya ' + (step > 0 ? '+' : '−') + Math.abs(step) + ': ' + fmt(seq[3]) + (step > 0 ? ' + ' : ' − ') + Math.abs(step) + ' = ' + fmt(ans) + '.'
    });
  });
  add(T, 'nu-order', function () {
    var base = ri(1, 9) * 1000, nums = [];
    while (nums.length < 4) {
      var x = base + pick([ri(0, 9) * 100 + ri(0, 9) * 10 + ri(0, 9), ri(0, 9) * 100 + ri(0, 9)]);
      if (nums.indexOf(x) < 0) nums.push(x);
    }
    var big = Math.random() < 0.5, ans = big ? Math.max.apply(null, nums) : Math.min.apply(null, nums);
    return mcq({
      q: 'Which number is the <b>' + (big ? 'largest' : 'smallest') + '</b>?',
      qId: 'Bilangan mana yang paling ' + (big ? 'besar' : 'kecil') + '?',
      options: [fmt(ans)].concat(nums.filter(function (x) { return x !== ans; }).map(fmt)),
      hint: 'Bandingkan dari nilai tempat terbesar: ribuan, lalu ratusan, lalu puluhan.',
      explain: 'Compare the digits from the left (thousands, hundreds, tens, ones). ' + fmt(ans) + ' is the ' + (big ? 'largest' : 'smallest') + '.',
      explainId: 'Bandingkan angka dari kiri (ribuan, ratusan, puluhan, satuan). ' + fmt(ans) + ' paling ' + (big ? 'besar' : 'kecil') + '.'
    });
  });

  /* =================================================================
     TIME
     ================================================================= */
  T = 'math/time';
  add(T, 'ti-read', function () {
    var m = ri(1, 12) * 60 + ri(0, 11) * 5, ans = t12(m).replace(/ [ap]\.m\./, '');
    var hh = Math.floor(m / 60) % 12 || 12, mm = m % 60;
    function c(h, mi) { return h + ':' + (mi < 10 ? '0' : '') + mi; }
    return mcq({
      q: 'What time does the clock show?', qId: 'Jam berapa yang ditunjukkan jam ini?',
      visual: M.clockSVG ? M.clockSVG(hhmm(m), 150) : '',
      options: options(ans, [c(mm / 5 || 12, hh * 5 % 60), c(hh % 12 + 1, mm), c(hh, (mm + 15) % 60), c(hh === 1 ? 12 : hh - 1, mm)], function () { return c(ri(1, 12), ri(0, 11) * 5); }),
      hint: 'Jarum pendek = jam. Jarum panjang = menit (setiap angka = 5 menit).',
      help: { widget: 'clock', params: { time: hhmm(m), mode: 'show' }, caption: 'Perhatikan jarum pendek dan jarum panjang.' },
      explain: 'The short hand shows the hour and the long hand shows the minutes: ' + ans + '.',
      explainId: 'Jarum pendek menunjukkan jam dan jarum panjang menunjukkan menit: ' + ans + '.'
    });
  });
  add(T, 'ti-24to12', function () {
    var m = ri(13, 23) * 60 + ri(0, 11) * 5, ans = t12(m);
    var wrongH = t12(m - 120), am = t12(m - 720), raw = hhmm(m).replace(/^(\d\d)/, function (x) { return String(+x - 10); }) + ' p.m.';
    return mcq({
      q: 'Write <b>' + hhmm(m) + '</b> as a 12-hour time.', qId: 'Tulis ' + hhmm(m) + ' dalam format 12 jam.',
      options: options(ans, [am, wrongH, raw], function () { return t12(ri(13, 23) * 60 + ri(0, 11) * 5); }),
      hint: 'Jam 13 ke atas: kurangi 12, lalu tambahkan p.m. (siang/sore/malam).',
      help: { widget: 'clock', params: { time: hhmm(m) }, caption: 'Lihat jam 24 dan jam 12-nya.' },
      explain: (Math.floor(m / 60)) + ' − 12 = ' + (Math.floor(m / 60) - 12) + ', and it is after midday, so ' + ans,
      explainId: (Math.floor(m / 60)) + ' − 12 = ' + (Math.floor(m / 60) - 12) + ', dan ini sesudah tengah hari, jadi ' + ans
    });
  });
  add(T, 'ti-12to24', function () {
    var m = ri(13, 23) * 60 + ri(0, 11) * 5, ans = hhmm(m);
    return mcq({
      q: 'Write <b>' + t12(m) + '</b> as a 24-hour time.', qId: 'Tulis ' + t12(m) + ' dalam format 24 jam.',
      options: options(ans, [hhmm(m - 720), hhmm(m - 60), hhmm(m + 60)], function () { return hhmm(ri(0, 23) * 60 + ri(0, 11) * 5); }),
      hint: 'p.m. → tambahkan 12 pada jamnya.',
      help: { widget: 'clock', params: { time: ans }, caption: 'Lihat jam 12 dan jam 24-nya.' },
      explain: 'p.m. means after midday: ' + (Math.floor(m / 60) - 12) + ' + 12 = ' + Math.floor(m / 60) + ', so ' + ans + '.',
      explainId: 'p.m. berarti sesudah tengah hari: ' + (Math.floor(m / 60) - 12) + ' + 12 = ' + Math.floor(m / 60) + ', jadi ' + ans + '.'
    });
  });
  add(T, 'ti-duration', function () {
    var s = ri(7, 17) * 60 + ri(0, 11) * 5, len = ri(4, 21) * 5, e = s + len, d = dur(len);
    var what = pick([['A film', 'Sebuah film'], ['A swimming lesson', 'Les renang'], ['A football match', 'Pertandingan sepak bola'], ['A train journey', 'Perjalanan kereta']]);
    return short({
      q: what[0] + ' starts at <b>' + hhmm(s) + '</b> and ends at <b>' + hhmm(e) + '</b>. How many minutes does it last?',
      qId: what[1] + ' mulai pukul ' + hhmm(s) + ' dan selesai pukul ' + hhmm(e) + '. Berapa menit lamanya?',
      answer: [plain(len), len + ' minutes', len + ' min'], answerId: [len + ' menit'],
      hint: 'Hitung maju dari waktu mulai: lompat ke jam bulat dulu, lalu ke waktu selesai.',
      help: { widget: 'time-jumps', params: { from: hhmm(s), to: hhmm(e) }, caption: 'Lompat dari waktu mulai ke waktu selesai.' },
      explain: hhmm(s) + ' → ' + hhmm(e) + ' = ' + len + ' minutes' + (len >= 60 ? ' (' + d.en + ')' : '') + '.',
      explainId: hhmm(s) + ' → ' + hhmm(e) + ' = ' + len + ' menit' + (len >= 60 ? ' (' + d.id + ')' : '') + '.'
    });
  });
  add(T, 'ti-later', function () {
    var s = ri(7, 18) * 60 + ri(0, 11) * 5, add = ri(3, 20) * 5, ans = hhmm(s + add);
    return mcq({
      q: 'It is <b>' + hhmm(s) + '</b>. What time will it be in <b>' + add + ' minutes</b>?',
      qId: 'Sekarang pukul ' + hhmm(s) + '. Pukul berapa ' + add + ' menit lagi?',
      options: options(ans, [hhmm(s + add - 10), hhmm(s + add + 10), hhmm(s + add + 60), hhmm(s + add - 60)], function () { return hhmm(s + ri(1, 30) * 5); }),
      hint: 'Tambahkan menitnya. Ingat: 60 menit = 1 jam.',
      help: { widget: 'time-jumps', params: { from: hhmm(s), to: ans }, caption: 'Lompat ' + add + ' menit.' },
      explain: hhmm(s) + ' + ' + add + ' minutes = ' + ans + '.', explainId: hhmm(s) + ' + ' + add + ' menit = ' + ans + '.'
    });
  });
  add(T, 'ti-units', function () {
    var kind = ri(0, 3), n = ri(2, 9), ans, en, id, unitEn, unitId;
    if (kind === 0) { ans = n * 60; en = n + ' hours'; id = n + ' jam'; unitEn = 'minutes'; unitId = 'menit'; }
    else if (kind === 1) { ans = n * 60; en = n + ' minutes'; id = n + ' menit'; unitEn = 'seconds'; unitId = 'detik'; }
    else if (kind === 2) { ans = n * 7; en = n + ' weeks'; id = n + ' minggu'; unitEn = 'days'; unitId = 'hari'; }
    else { ans = n * 24; n = ri(2, 4); ans = n * 24; en = n + ' days'; id = n + ' hari'; unitEn = 'hours'; unitId = 'jam'; }
    return short({
      q: 'How many <b>' + unitEn + '</b> are there in <b>' + en + '</b>?', qId: 'Ada berapa ' + unitId + ' dalam ' + id + '?',
      answer: [plain(ans), ans + ' ' + unitEn], answerId: [ans + ' ' + unitId],
      hint: '1 jam = 60 menit · 1 menit = 60 detik · 1 minggu = 7 hari · 1 hari = 24 jam.',
      explain: en + ' = ' + ans + ' ' + unitEn + '.', explainId: id + ' = ' + ans + ' ' + unitId + '.'
    });
  });

  /* =================================================================
     ADDITION & SUBTRACTION
     ================================================================= */
  T = 'math/add-subtract';
  add(T, 'as-add', function () {
    var a = ri(1200, 6999), b = ri(150, 2999), ans = a + b;
    var noCarry = +String(a).split('').map(Number).reverse().map(function (d, i) { return (d + (+String(b).split('').reverse()[i] || 0)) % 10; }).reverse().join('');
    return mcq({
      q: fmt(a) + ' + ' + fmt(b) + ' = ?', qId: fmt(a) + ' + ' + fmt(b) + ' = ?',
      options: numOpts(ans, [noCarry, ans + 10, ans - 100, ans + 100], 30),
      hint: 'Susun ke bawah: satuan, puluhan, ratusan, ribuan. Jangan lupa menyimpan (carry).',
      help: { widget: 'column', params: { a: a, b: b, op: '+' }, caption: 'Jumlahkan bersusun mulai dari satuan.' },
      explain: fmt(a) + ' + ' + fmt(b) + ' = ' + fmt(ans) + '.', explainId: fmt(a) + ' + ' + fmt(b) + ' = ' + fmt(ans) + '.'
    });
  });
  add(T, 'as-sub', function () {
    var a = ri(2000, 9000), b = ri(250, a - 300), ans = a - b;
    return short({
      q: fmt(a) + ' − ' + fmt(b) + ' = ?', qId: fmt(a) + ' − ' + fmt(b) + ' = ?',
      answer: [plain(ans)],
      hint: 'Kurangkan bersusun mulai dari satuan. Kalau angka atas lebih kecil, pinjam dari kolom sebelah kiri.',
      help: { widget: 'column', params: { a: a, b: b, op: '-' }, caption: 'Kurangkan bersusun mulai dari satuan.' },
      explain: fmt(a) + ' − ' + fmt(b) + ' = ' + fmt(ans) + '. Check: ' + fmt(ans) + ' + ' + fmt(b) + ' = ' + fmt(a) + '.',
      explainId: fmt(a) + ' − ' + fmt(b) + ' = ' + fmt(ans) + '. Cek: ' + fmt(ans) + ' + ' + fmt(b) + ' = ' + fmt(a) + '.'
    });
  });
  add(T, 'as-missing', function () {
    var plus = Math.random() < 0.5, x = ri(120, 900), b = ri(100, 800), c = plus ? x + b : x - b;
    if (!plus && c <= 0) { x = b + ri(50, 400); c = x - b; }
    return short({
      q: 'Find the missing number: <b>□ ' + (plus ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(c) + '</b>',
      qId: 'Cari angka yang hilang: □ ' + (plus ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(c),
      answer: [plain(x)],
      hint: 'Pakai operasi kebalikan (inverse): ' + (plus ? fmt(c) + ' − ' + fmt(b) : fmt(c) + ' + ' + fmt(b)) + '.',
      explain: 'Use the inverse operation: ' + (plus ? fmt(c) + ' − ' + fmt(b) : fmt(c) + ' + ' + fmt(b)) + ' = ' + fmt(x) + '.',
      explainId: 'Pakai operasi kebalikan: ' + (plus ? fmt(c) + ' − ' + fmt(b) : fmt(c) + ' + ' + fmt(b)) + ' = ' + fmt(x) + '.'
    });
  });
  add(T, 'as-oddeven', function () {
    var a = ri(11, 99), b = ri(11, 99), op = pick(['+', '−']);
    if (op === '−' && b > a) { var t = a; a = b; b = t; }
    var r = op === '+' ? a + b : a - b, ans = r % 2 === 0 ? 'even' : 'odd';
    return mcq({
      q: 'Is the answer to <b>' + a + ' ' + op + ' ' + b + '</b> odd or even?', qId: 'Apakah hasil ' + a + ' ' + op + ' ' + b + ' ganjil atau genap?',
      options: [ans, ans === 'even' ? 'odd' : 'even'], optionsId: ans === 'even' ? ['genap', 'ganjil'] : ['ganjil', 'genap'], keepOrder: true,
      hint: 'Ganjil ± ganjil = genap · genap ± genap = genap · ganjil ± genap = ganjil.',
      explain: a + ' is ' + (a % 2 ? 'odd' : 'even') + ' and ' + b + ' is ' + (b % 2 ? 'odd' : 'even') + ', so the answer (' + r + ') is ' + ans + '.',
      explainId: a + ' ' + (a % 2 ? 'ganjil' : 'genap') + ' dan ' + b + ' ' + (b % 2 ? 'ganjil' : 'genap') + ', jadi hasilnya (' + r + ') ' + (ans === 'even' ? 'genap' : 'ganjil') + '.'
    });
  });
  add(T, 'as-word', function () {
    var kind = ri(0, 2), a = ri(250, 900), b = ri(120, 480), q, qId, ans, ex, exId;
    if (kind !== 1 && b > a - 30) b = ri(100, a - 30);   // yang diambil tidak boleh lebih banyak dari yang ada
    if (kind === 0) { ans = a - b; q = 'A library has <b>' + a + '</b> books. <b>' + b + '</b> books are borrowed. How many books are left?'; qId = 'Perpustakaan punya ' + a + ' buku. ' + b + ' buku dipinjam. Berapa buku yang tersisa?'; ex = a + ' − ' + b + ' = ' + ans + '.'; }
    else if (kind === 1) { ans = a + b; q = 'On Saturday <b>' + a + '</b> people visit the zoo. On Sunday <b>' + b + '</b> people visit. How many people visit altogether?'; qId = 'Hari Sabtu ' + a + ' orang mengunjungi kebun binatang. Hari Minggu ' + b + ' orang. Berapa jumlah pengunjung seluruhnya?'; ex = a + ' + ' + b + ' = ' + ans + '.'; }
    else { ans = a - b; q = 'Sara has <b>' + a + '</b> stickers. She gives <b>' + b + '</b> stickers to her friends. How many stickers does she have now?'; qId = 'Sara punya ' + a + ' stiker. Ia memberi ' + b + ' stiker kepada teman-temannya. Berapa stiker Sara sekarang?'; ex = a + ' − ' + b + ' = ' + ans + '.'; }
    return short({
      q: q, qId: qId, answer: [plain(ans)],
      hint: kind === 1 ? 'Kata "altogether" = seluruhnya → dijumlah.' : 'Ada yang berkurang → dikurangi.',
      help: { widget: 'column', params: { a: a, b: b, op: kind === 1 ? '+' : '-' }, caption: 'Hitung bersusun.' },
      explain: ex, explainId: ex
    });
  });
  add(T, 'as-inverse', function () {
    var a = ri(300, 900), b = ri(100, Math.floor(a / 2) - 15), c = a - b;
    return mcq({
      q: 'Which calculation can you use to check <b>' + a + ' − ' + b + ' = ' + c + '</b>?',
      qId: 'Hitungan mana yang bisa dipakai untuk mengecek ' + a + ' − ' + b + ' = ' + c + '?',
      options: [c + ' + ' + b + ' = ' + a, a + ' + ' + b + ' = ' + (a + b), c + ' − ' + b + ' = ' + (c - b), a + ' + ' + c + ' = ' + (a + c)],
      hint: 'Penjumlahan adalah kebalikan (inverse) dari pengurangan.',
      explain: 'Addition is the inverse of subtraction: ' + c + ' + ' + b + ' = ' + a + '.',
      explainId: 'Penjumlahan adalah kebalikan dari pengurangan: ' + c + ' + ' + b + ' = ' + a + '.'
    });
  });

  /* =================================================================
     MULTIPLICATION, MULTIPLES & FACTORS
     ================================================================= */
  T = 'math/multiplication';
  add(T, 'mu-fact', function () {
    var a = ri(2, 10), b = ri(3, 10), ans = a * b;
    return short({
      q: a + ' × ' + b + ' = ?', qId: a + ' × ' + b + ' = ?', answer: [plain(ans)],
      hint: 'Hitung lompat ' + a + ' sebanyak ' + b + ' kali, atau pakai fakta yang sudah kamu hafal.',
      help: ans <= 40 ? { widget: 'array', params: { n: ans }, caption: 'Susun ' + ans + ' titik menjadi ' + a + ' baris.' } : undefined,
      explain: a + ' × ' + b + ' = ' + ans + '.', explainId: a + ' × ' + b + ' = ' + ans + '.'
    });
  });
  add(T, 'mu-div', function () {
    var a = ri(2, 10), ans = ri(2, 10), p = a * ans;
    return short({
      q: p + ' ÷ ' + a + ' = ?', qId: p + ' ÷ ' + a + ' = ?', answer: [plain(ans)],
      hint: 'Pikirkan perkalian: ' + a + ' × ? = ' + p + '.',
      explain: a + ' × ' + ans + ' = ' + p + ', so ' + p + ' ÷ ' + a + ' = ' + ans + '.',
      explainId: a + ' × ' + ans + ' = ' + p + ', jadi ' + p + ' ÷ ' + a + ' = ' + ans + '.'
    });
  });
  add(T, 'mu-multiple', function () {
    var k = pick([3, 4, 6, 7, 8, 9]), ans = k * ri(3, 11), others = [];
    while (others.length < 3) { var x = ri(12, 99); if (x % k !== 0 && others.indexOf(x) < 0) others.push(x); }
    return mcq({
      q: 'Which number is a <b>multiple of ' + k + '</b>?', qId: 'Bilangan mana yang merupakan kelipatan ' + k + '?',
      options: [plain(ans)].concat(others.map(plain)),
      hint: 'Kelipatan ' + k + ' = hasil ' + k + ' × 1, ' + k + ' × 2, ' + k + ' × 3, …',
      help: { widget: 'hundred-square', params: { n: k, pick: false }, caption: 'Kelipatan ' + k + ' pada kotak seratus.' },
      explain: ans + ' = ' + k + ' × ' + (ans / k) + ', so it is a multiple of ' + k + '.',
      explainId: ans + ' = ' + k + ' × ' + (ans / k) + ', jadi termasuk kelipatan ' + k + '.'
    });
  });
  add(T, 'mu-factor', function () {
    var n = pick([12, 16, 18, 20, 24, 30, 36, 40, 42, 48]), fs = [], nf = [];
    for (var i = 2; i < n; i++) (n % i === 0 ? fs : nf).push(i);
    var ans = pick(fs), wrong = [];
    while (wrong.length < 3) { var w = pick(nf.filter(function (x) { return x <= 12; }).length ? nf.filter(function (x) { return x <= 12; }) : nf); if (wrong.indexOf(w) < 0) wrong.push(w); }
    return mcq({
      q: 'Which number is a <b>factor of ' + n + '</b>?', qId: 'Bilangan mana yang merupakan faktor dari ' + n + '?',
      options: [plain(ans)].concat(wrong.map(plain)),
      hint: 'Faktor membagi ' + n + ' habis, tanpa sisa.',
      explain: n + ' ÷ ' + ans + ' = ' + (n / ans) + ' with no remainder, so ' + ans + ' is a factor of ' + n + '.',
      explainId: n + ' ÷ ' + ans + ' = ' + (n / ans) + ' tanpa sisa, jadi ' + ans + ' adalah faktor dari ' + n + '.'
    });
  });
  add(T, 'mu-grid', function () {
    var a = ri(13, 79), b = ri(3, 9), ans = a * b, t = Math.floor(a / 10) * 10, o = a % 10;
    return mcq({
      q: a + ' × ' + b + ' = ?', qId: a + ' × ' + b + ' = ?',
      options: numOpts(ans, [t * b + o, t * b, ans + 10, ans - b], 15),
      hint: 'Pecah ' + a + ' menjadi ' + t + ' dan ' + o + ', kalikan masing-masing dengan ' + b + ', lalu jumlahkan.',
      help: { widget: 'grid-method', params: { a: a, b: b }, caption: 'Metode kotak (grid method).' },
      explain: t + ' × ' + b + ' = ' + (t * b) + ', ' + o + ' × ' + b + ' = ' + (o * b) + '. ' + (t * b) + ' + ' + (o * b) + ' = ' + ans + '.',
      explainId: t + ' × ' + b + ' = ' + (t * b) + ', ' + o + ' × ' + b + ' = ' + (o * b) + '. ' + (t * b) + ' + ' + (o * b) + ' = ' + ans + '.'
    });
  });
  add(T, 'mu-word', function () {
    var a = ri(3, 9), b = ri(12, 25), ans = a * b;
    var it = pick([['boxes', 'pencils', 'kotak', 'pensil'], ['bags', 'marbles', 'kantong', 'kelereng'], ['rows', 'chairs', 'baris', 'kursi'], ['packs', 'cards', 'pak', 'kartu']]);
    return short({
      q: 'There are <b>' + a + '</b> ' + it[0] + ' with <b>' + b + '</b> ' + it[1] + ' in each. How many ' + it[1] + ' are there altogether?',
      qId: 'Ada ' + a + ' ' + it[2] + ', masing-masing berisi ' + b + ' ' + it[3] + '. Berapa ' + it[3] + ' seluruhnya?',
      answer: [plain(ans), ans + ' ' + it[1]], answerId: [ans + ' ' + it[3]],
      hint: 'Sama banyak di setiap ' + it[2] + ' → dikalikan: ' + a + ' × ' + b + '.',
      help: { widget: 'grid-method', params: { a: b, b: a }, caption: 'Hitung ' + b + ' × ' + a + '.' },
      explain: a + ' × ' + b + ' = ' + ans + ' ' + it[1] + '.', explainId: a + ' × ' + b + ' = ' + ans + ' ' + it[3] + '.'
    });
  });

  /* =================================================================
     2D SHAPES
     ================================================================= */
  T = 'math/2d-shapes';
  var POLY = [['triangle', 'segitiga', 3, 'triangle'], ['quadrilateral', 'segi empat', 4, 'square'], ['pentagon', 'segi lima', 5, 'pentagon'],
    ['hexagon', 'segi enam', 6, 'hexagon'], ['octagon', 'segi delapan', 8, 'octagon']];
  add(T, 'sh-sides', function () {
    var p = pick(POLY);
    return short({
      q: 'How many sides does a <b>' + p[0] + '</b> have?', qId: 'Berapa banyak sisi ' + p[1] + ' (' + p[0] + ')?',
      answer: [plain(p[2])],
      hint: 'tri = 3 · quad = 4 · penta = 5 · hexa = 6 · octa = 8.',
      help: { widget: 'polygons', params: { highlight: p[3] }, caption: 'Ketuk bangun untuk menghitung sisinya.' },
      explain: 'A ' + p[0] + ' has ' + p[2] + ' sides.', explainId: cap(p[1]) + ' (' + p[0] + ') punya ' + p[2] + ' sisi.'
    });
  });
  add(T, 'sh-name', function () {
    var p = pick(POLY), others = POLY.filter(function (x) { return x !== p; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3);
    return mcq({
      q: 'A flat shape has <b>' + p[2] + ' straight sides</b>. What is it called?', qId: 'Sebuah bangun datar punya ' + p[2] + ' sisi lurus. Apa namanya?',
      visual: M.shapeSVG && p[3] !== 'square' ? '<div style="width:110px;margin:auto">' + M.shapeSVG(p[3]) + '</div>' : '',
      options: [p[0]].concat(others.map(function (x) { return x[0]; })),
      optionsId: [p[1] + ' (' + p[0] + ')'].concat(others.map(function (x) { return x[1] + ' (' + x[0] + ')'; })),
      hint: 'tri = 3 · quad = 4 · penta = 5 · hexa = 6 · octa = 8.',
      help: { widget: 'polygons', params: { highlight: p[3] }, caption: 'Lihat nama-nama bangun datar.' },
      explain: 'A shape with ' + p[2] + ' straight sides is a ' + p[0] + '.', explainId: 'Bangun dengan ' + p[2] + ' sisi lurus disebut ' + p[1] + ' (' + p[0] + ').'
    });
  });
  var SYM = [['square', 'persegi', 4, 'square'], ['rectangle', 'persegi panjang', 2, 'rectangle'], ['equilateral triangle', 'segitiga sama sisi', 3, 'triangle'],
    ['parallelogram', 'jajar genjang', 0, 'parallelogram'], ['regular hexagon', 'segi enam beraturan', 6, null], ['regular pentagon', 'segi lima beraturan', 5, null], ['kite', 'layang-layang', 1, null]];
  add(T, 'sh-sym', function () {
    var s = pick(SYM);
    return short({
      q: 'How many lines of symmetry does a <b>' + s[0] + '</b> have?', qId: 'Berapa banyak garis simetri ' + s[1] + ' (' + s[0] + ')?',
      answer: [plain(s[2])],
      hint: 'Garis simetri membagi bangun menjadi dua bagian yang sama persis seperti cermin. Bangun beraturan: banyak garis simetri = banyak sisi.',
      help: s[3] ? { widget: 'symmetry', params: { shape: s[3] }, caption: 'Coba lipat bangunnya.' } : undefined,
      explain: 'A ' + s[0] + ' has ' + s[2] + ' line' + (s[2] === 1 ? '' : 's') + ' of symmetry.',
      explainId: cap(s[1]) + ' punya ' + s[2] + ' garis simetri.'
    });
  });
  add(T, 'sh-tess', function () {
    var s = pick([['square', 'persegi', true], ['regular hexagon', 'segi enam beraturan', true], ['equilateral triangle', 'segitiga sama sisi', true],
      ['rectangle', 'persegi panjang', true], ['circle', 'lingkaran', false], ['regular octagon', 'segi delapan beraturan', false], ['regular pentagon', 'segi lima beraturan', false]]);
    return mcq({
      q: 'Do <b>' + s[0] + 's</b> tessellate (fit together with no gaps)?', qId: 'Apakah ' + s[1] + ' bisa membentuk pengubinan (menempel tanpa celah)?',
      options: s[2] ? ['Yes', 'No'] : ['No', 'Yes'], optionsId: s[2] ? ['Ya', 'Tidak'] : ['Tidak', 'Ya'], keepOrder: true,
      hint: 'Bayangkan ubin lantai: apakah bangun ini bisa disusun rapat tanpa celah dan tanpa tumpang tindih?',
      help: { widget: 'tessellation', params: { shape: s[0].indexOf('hexagon') >= 0 ? 'hexagon' : s[0].indexOf('octagon') >= 0 ? 'octagon' : s[0] === 'circle' ? 'circle' : 'square' }, caption: 'Lihat apakah ada celah.' },
      explain: s[2] ? cap(s[0]) + 's fit together with no gaps, so they tessellate.' : cap(s[0]) + 's leave gaps, so they do not tessellate.',
      explainId: s[2] ? cap(s[1]) + ' menempel tanpa celah, jadi bisa membentuk pengubinan.' : cap(s[1]) + ' menyisakan celah, jadi tidak bisa membentuk pengubinan.'
    });
  });

  /* =================================================================
     FRACTIONS & PERCENTAGES
     ================================================================= */
  T = 'math/fractions';
  add(T, 'fr-of', function () {
    var den = pick([2, 3, 4, 5, 6, 8, 10]), num = ri(1, den - 1), each = ri(2, 9), n = den * each, ans = num * each;
    return short({
      q: 'What is <b>' + num + '/' + den + ' of ' + n + '</b>?', qId: 'Berapa ' + num + '/' + den + ' dari ' + n + '?',
      answer: [plain(ans)],
      hint: 'Bagi dengan penyebut dulu (' + n + ' ÷ ' + den + '), lalu kalikan dengan pembilang (× ' + num + ').',
      help: { widget: 'fraction-of', params: { n: n, den: den, num: num }, caption: 'Bagi ke ' + den + ' kelompok, ambil ' + num + '.' },
      explain: n + ' ÷ ' + den + ' = ' + each + ', then ' + each + ' × ' + num + ' = ' + ans + '.',
      explainId: n + ' ÷ ' + den + ' = ' + each + ', lalu ' + each + ' × ' + num + ' = ' + ans + '.'
    });
  });
  add(T, 'fr-equiv', function () {
    var b = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5]]), k = ri(2, 4), ans = (b[0] * k) + '/' + (b[1] * k);
    var wrong = [(b[0] + k) + '/' + (b[1] + k), (b[0] * k) + '/' + (b[1] + k), b[0] + '/' + (b[1] * k), (b[0] * k + 1) + '/' + (b[1] * k)];
    wrong = wrong.filter(function (w, i) { var p = w.split('/'); return wrong.indexOf(w) === i && +p[0] * b[1] !== +p[1] * b[0]; }).slice(0, 3);
    return mcq({
      q: 'Which fraction is <b>equivalent</b> to <b>' + b[0] + '/' + b[1] + '</b>?', qId: 'Pecahan mana yang senilai dengan ' + b[0] + '/' + b[1] + '?',
      options: [ans].concat(wrong),
      hint: 'Kalikan pembilang DAN penyebut dengan angka yang sama.',
      help: { widget: 'fraction-compare', params: { list: [b, [b[0] * k, b[1] * k]] }, caption: 'Bandingkan panjang batangnya.' },
      explain: b[0] + '/' + b[1] + ' = ' + ans + ' (multiply the top and bottom by ' + k + ').',
      explainId: b[0] + '/' + b[1] + ' = ' + ans + ' (pembilang dan penyebut dikali ' + k + ').'
    });
  });
  add(T, 'fr-add', function () {
    var den = pick([5, 6, 7, 8, 9, 10, 12]), sub = Math.random() < 0.4, a = ri(1, den - 2), b = ri(1, den - 1 - a);
    if (sub) { a = ri(2, den - 1); b = ri(1, a - 1); }
    var r = sub ? a - b : a + b;
    return short({
      q: a + '/' + den + ' ' + (sub ? '−' : '+') + ' ' + b + '/' + den + ' = ?', qId: a + '/' + den + ' ' + (sub ? '−' : '+') + ' ' + b + '/' + den + ' = ?',
      answer: [r + '/' + den],
      hint: 'Penyebutnya sama → ' + (sub ? 'kurangkan' : 'jumlahkan') + ' pembilangnya saja. Penyebut tetap ' + den + '.',
      help: { widget: 'fraction-add', params: sub ? { a: a, b: b, den: den, op: '-' } : { a: a, b: b, den: den }, caption: 'Gabungkan bagiannya.' },
      explain: a + (sub ? ' − ' : ' + ') + b + ' = ' + r + ', and the denominator stays ' + den + ': ' + r + '/' + den + '.',
      explainId: a + (sub ? ' − ' : ' + ') + b + ' = ' + r + ', penyebutnya tetap ' + den + ': ' + r + '/' + den + '.'
    });
  });
  add(T, 'fr-compare', function () {
    var unit = Math.random() < 0.5, f1, f2;
    if (unit) { var d = [2, 3, 4, 5, 6, 8, 10].sort(function () { return Math.random() - 0.5; }); f1 = [1, d[0]]; f2 = [1, d[1]]; }
    else { var dd = pick([5, 6, 7, 8, 9, 10]), x = ri(1, dd - 1), y = ri(1, dd - 1); if (x === y) y = x === 1 ? 2 : x - 1; f1 = [x, dd]; f2 = [y, dd]; }
    var big = f1[0] / f1[1] > f2[0] / f2[1] ? f1 : f2, s1 = f1.join('/'), s2 = f2.join('/');
    return mcq({
      q: 'Which fraction is <b>larger</b>: ' + s1 + ' or ' + s2 + '?', qId: 'Pecahan mana yang lebih besar: ' + s1 + ' atau ' + s2 + '?',
      options: [big.join('/'), big === f1 ? s2 : s1], keepOrder: false,
      hint: unit ? 'Pembilangnya sama-sama 1: makin besar penyebut, makin kecil bagiannya.' : 'Penyebutnya sama: bandingkan pembilangnya.',
      help: { widget: 'fraction-compare', params: { list: [f1, f2] }, caption: 'Bandingkan panjang batangnya.' },
      explain: unit ? 'Both numerators are 1, so the smaller denominator gives the bigger part: ' + big.join('/') + '.' : 'Same denominator, so compare the numerators: ' + big.join('/') + ' is larger.',
      explainId: unit ? 'Pembilangnya sama-sama 1, jadi penyebut yang lebih kecil memberi bagian yang lebih besar: ' + big.join('/') + '.' : 'Penyebutnya sama, jadi bandingkan pembilangnya: ' + big.join('/') + ' lebih besar.'
    });
  });
  add(T, 'fr-pct', function () {
    var p = pick([[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 10, 10], [3, 10, 30], [7, 10, 70], [1, 5, 20], [2, 5, 40]]);
    var toPct = Math.random() < 0.5;
    if (toPct) {
      return mcq({
        q: 'Write <b>' + p[0] + '/' + p[1] + '</b> as a percentage.', qId: 'Tulis ' + p[0] + '/' + p[1] + ' sebagai persen.',
        options: options(p[2] + '%', [(p[0] * 10) + '%', p[0] + p[1] + '%', (100 - p[2]) + '%', p[0] + '' + p[1] + '%'], function () { return ri(1, 19) * 5 + '%'; }),
        hint: 'Persen = per seratus. Ubah penyebutnya menjadi 100.',
        help: { widget: 'percent-grid', params: { k: p[2] }, caption: p[2] + ' dari 100 kotak.' },
        explain: p[0] + '/' + p[1] + ' = ' + p[2] + '/100 = ' + p[2] + '%.', explainId: p[0] + '/' + p[1] + ' = ' + p[2] + '/100 = ' + p[2] + '%.'
      });
    }
    var s = p[0] + '/' + p[1];
    return mcq({
      q: 'Which fraction is equal to <b>' + p[2] + '%</b>?', qId: 'Pecahan mana yang sama dengan ' + p[2] + '%?',
      options: options(s, ['1/' + p[2], p[2] + '/10', '1/3', '2/3', '1/8'].filter(function (x) { return x !== s; }), function () { return '1/' + ri(6, 9); }),
      hint: p[2] + '% = ' + p[2] + '/100. Sederhanakan.',
      help: { widget: 'percent-grid', params: { k: p[2] }, caption: p[2] + ' dari 100 kotak.' },
      explain: p[2] + '% = ' + p[2] + '/100 = ' + s + '.', explainId: p[2] + '% = ' + p[2] + '/100 = ' + s + '.'
    });
  });

  /* =================================================================
     3D SHAPES & NETS
     ================================================================= */
  T = 'math/3d-shapes';
  var SOL = [['cube', 'kubus', 'cube', 6, 12, 8], ['cuboid', 'balok', 'cuboid', 6, 12, 8], ['triangular prism', 'prisma segitiga', 'prism', 5, 9, 6],
    ['square-based pyramid', 'limas segi empat', 'pyramid', 5, 8, 5], ['tetrahedron (triangular pyramid)', 'limas segitiga (tetrahedron)', 'tetra', 4, 6, 4]];
  add(T, '3d-count', function () {
    var s = pick(SOL), k = ri(0, 2), en = ['faces', 'edges', 'vertices'][k], id = ['sisi (faces)', 'rusuk (edges)', 'titik sudut (vertices)'][k], ans = s[3 + k];
    return short({
      q: 'How many <b>' + en + '</b> does a <b>' + s[0] + '</b> have?', qId: 'Berapa banyak ' + id + ' pada ' + s[1] + '?',
      visual: M.solidPicture ? '<div style="width:120px;margin:auto">' + M.solidPicture(s[2]) + '</div>' : '',
      answer: [plain(ans)],
      hint: 'faces = sisi datar · edges = garis tempat dua sisi bertemu · vertices = titik sudut.',
      help: { widget: 'solid-3d', params: { only: [s[2]] }, caption: 'Putar bangunnya dan hitung.' },
      explain: 'A ' + s[0] + ' has ' + s[3] + ' faces, ' + s[4] + ' edges and ' + s[5] + ' vertices.',
      explainId: cap(s[1]) + ' punya ' + s[3] + ' sisi, ' + s[4] + ' rusuk, dan ' + s[5] + ' titik sudut.'
    });
  });
  add(T, '3d-net', function () {
    var n = pick([['6 squares', '6 persegi', 'cube', 'kubus'], ['1 square and 4 triangles', '1 persegi dan 4 segitiga', 'square-based pyramid', 'limas segi empat'],
      ['2 triangles and 3 rectangles', '2 segitiga dan 3 persegi panjang', 'triangular prism', 'prisma segitiga'], ['2 circles and 1 rectangle', '2 lingkaran dan 1 persegi panjang', 'cylinder', 'tabung'],
      ['4 triangles', '4 segitiga', 'tetrahedron', 'limas segitiga (tetrahedron)'], ['6 rectangles', '6 persegi panjang', 'cuboid', 'balok']]);
    var all = [['cube', 'kubus'], ['square-based pyramid', 'limas segi empat'], ['triangular prism', 'prisma segitiga'], ['cylinder', 'tabung'], ['tetrahedron', 'limas segitiga (tetrahedron)'], ['cuboid', 'balok'], ['cone', 'kerucut']];
    var others = all.filter(function (x) { return x[0] !== n[2]; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3);
    return mcq({
      q: 'A net is made of <b>' + n[0] + '</b>. Which 3D shape does it make?', qId: 'Sebuah jaring-jaring terdiri dari ' + n[1] + '. Bangun ruang apa yang terbentuk?',
      options: [n[2]].concat(others.map(function (x) { return x[0]; })),
      optionsId: [n[3] + ' (' + n[2] + ')'].concat(others.map(function (x) { return x[1] + ' (' + x[0] + ')'; })),
      hint: 'Bayangkan jaring-jaringnya dilipat. Setiap bagian datar menjadi satu sisi.',
      help: { widget: 'net-fold', params: {}, caption: 'Lihat jaring-jaring dilipat.' },
      explain: cap(n[0]) + ' fold up to make a ' + n[2] + '.', explainId: cap(n[1]) + ' bisa dilipat menjadi ' + n[3] + '.'
    });
  });
  add(T, '3d-name', function () {
    var d = pick([['It has 1 curved surface and no edges or vertices.', 'Bangun ini punya 1 permukaan melengkung, tanpa rusuk dan titik sudut.', 'sphere', 'bola'],
      ['It has a circular base, a curved surface and 1 vertex.', 'Bangun ini punya alas lingkaran, permukaan melengkung, dan 1 titik sudut.', 'cone', 'kerucut'],
      ['It has 2 circular flat faces and 1 curved surface.', 'Bangun ini punya 2 sisi datar lingkaran dan 1 permukaan melengkung.', 'cylinder', 'tabung'],
      ['It has 6 square faces, 12 edges and 8 vertices.', 'Bangun ini punya 6 sisi persegi, 12 rusuk, dan 8 titik sudut.', 'cube', 'kubus'],
      ['It has a square base and 4 triangular faces that meet at a point.', 'Bangun ini punya alas persegi dan 4 sisi segitiga yang bertemu di satu titik.', 'square-based pyramid', 'limas segi empat']]);
    var all = [['sphere', 'bola'], ['cone', 'kerucut'], ['cylinder', 'tabung'], ['cube', 'kubus'], ['square-based pyramid', 'limas segi empat'], ['cuboid', 'balok']];
    var others = all.filter(function (x) { return x[0] !== d[2]; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3);
    return mcq({
      q: 'Which 3D shape is this? <b>' + d[0] + '</b>', qId: 'Bangun ruang apakah ini? ' + d[1],
      options: [d[2]].concat(others.map(function (x) { return x[0]; })),
      optionsId: [d[3] + ' (' + d[2] + ')'].concat(others.map(function (x) { return x[1] + ' (' + x[0] + ')'; })),
      hint: 'Perhatikan: ada permukaan melengkung? Berapa titik sudutnya?',
      help: { widget: 'solid-3d', params: {}, caption: 'Putar bangun-bangun ruang ini.' },
      explain: 'This is a ' + d[2] + '.', explainId: 'Ini adalah ' + d[3] + ' (' + d[2] + ').'
    });
  });

  /* =================================================================
     AREA & PERIMETER
     ================================================================= */
  T = 'math/area-perimeter';
  function unitAns(n, u, sq) {
    var s = u + (sq ? '²' : '');
    var out = [plain(n), n + ' ' + s, n + s];
    if (sq) out.push(n + ' ' + u + '2', n + u + '2', n + ' square ' + (u === 'm' ? 'metres' : 'centimetres'));
    else out.push(n + ' ' + (u === 'm' ? 'metres' : 'centimetres'));
    return out;
  }
  add(T, 'ap-area', function () {
    var l = ri(3, 12), w = ri(2, 9), u = pick(['cm', 'm']), ans = l * w;
    return short({
      q: 'A rectangle is <b>' + l + ' ' + u + '</b> long and <b>' + w + ' ' + u + '</b> wide. What is its <b>area</b>?',
      qId: 'Sebuah persegi panjang panjangnya ' + l + ' ' + u + ' dan lebarnya ' + w + ' ' + u + '. Berapa luasnya?',
      answer: unitAns(ans, u, true), answerId: [ans + ' ' + u + ' persegi'],
      hint: 'Luas = panjang × lebar. Satuannya ' + u + '².',
      help: { widget: 'rectangle', params: { l: l, w: w, unit: u }, caption: 'Hitung kotak di dalamnya.' },
      explain: 'Area = ' + l + ' × ' + w + ' = ' + ans + ' ' + u + '².', explainId: 'Luas = ' + l + ' × ' + w + ' = ' + ans + ' ' + u + '².'
    });
  });
  add(T, 'ap-perim', function () {
    var l = ri(4, 15), w = ri(2, l - 1), u = pick(['cm', 'm']), ans = 2 * (l + w);
    return short({
      q: 'A rectangle is <b>' + l + ' ' + u + '</b> long and <b>' + w + ' ' + u + '</b> wide. What is its <b>perimeter</b>?',
      qId: 'Sebuah persegi panjang panjangnya ' + l + ' ' + u + ' dan lebarnya ' + w + ' ' + u + '. Berapa kelilingnya?',
      answer: unitAns(ans, u, false),
      hint: 'Keliling = jumlah semua sisi: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + '.',
      help: { widget: 'rectangle', params: { l: l, w: w, unit: u }, caption: 'Jalan mengelilingi tepinya.' },
      explain: 'Perimeter = ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = ' + ans + ' ' + u + '.', explainId: 'Keliling = ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = ' + ans + ' ' + u + '.'
    });
  });
  add(T, 'ap-square', function () {
    var s = ri(3, 12), fromSide = Math.random() < 0.5;
    if (fromSide) {
      return short({
        q: 'A square has sides of <b>' + s + ' cm</b>. What is its perimeter?', qId: 'Sebuah persegi sisinya ' + s + ' cm. Berapa kelilingnya?',
        answer: unitAns(4 * s, 'cm', false), hint: 'Persegi punya 4 sisi yang sama panjang: 4 × ' + s + '.',
        help: { widget: 'rectangle', params: { l: s, w: s }, caption: 'Keempat sisinya sama panjang.' },
        explain: '4 × ' + s + ' = ' + (4 * s) + ' cm.', explainId: '4 × ' + s + ' = ' + (4 * s) + ' cm.'
      });
    }
    return short({
      q: 'The perimeter of a square is <b>' + (4 * s) + ' cm</b>. How long is each side?', qId: 'Keliling sebuah persegi ' + (4 * s) + ' cm. Berapa panjang setiap sisinya?',
      answer: unitAns(s, 'cm', false), hint: 'Keliling dibagi 4 sisi yang sama: ' + (4 * s) + ' ÷ 4.',
      help: { widget: 'rectangle', params: { l: s, w: s }, caption: 'Keempat sisinya sama panjang.' },
      explain: (4 * s) + ' ÷ 4 = ' + s + ' cm.', explainId: (4 * s) + ' ÷ 4 = ' + s + ' cm.'
    });
  });
  add(T, 'ap-missing', function () {
    var l = ri(3, 10), w = ri(2, 9), a = l * w;
    return short({
      q: 'A rectangle has an area of <b>' + a + ' cm²</b>. It is <b>' + l + ' cm</b> long. How wide is it?',
      qId: 'Sebuah persegi panjang luasnya ' + a + ' cm². Panjangnya ' + l + ' cm. Berapa lebarnya?',
      answer: unitAns(w, 'cm', false), hint: 'Luas = panjang × lebar, jadi lebar = luas ÷ panjang.',
      help: { widget: 'rectangle', params: { l: l, w: w }, caption: 'Berapa baris kotak yang dibutuhkan?' },
      explain: a + ' ÷ ' + l + ' = ' + w + ' cm.', explainId: a + ' ÷ ' + l + ' = ' + w + ' cm.'
    });
  });
  add(T, 'ap-which', function () {
    var l = ri(4, 9), w = ri(2, l - 1), area = Math.random() < 0.5, ans = area ? l * w : 2 * (l + w), other = area ? 2 * (l + w) : l * w;
    var u = area ? ' cm²' : ' cm';
    return mcq({
      q: 'A rectangle is ' + l + ' cm by ' + w + ' cm. What is its <b>' + (area ? 'area' : 'perimeter') + '</b>?',
      qId: 'Sebuah persegi panjang berukuran ' + l + ' cm × ' + w + ' cm. Berapa ' + (area ? 'luasnya' : 'kelilingnya') + '?',
      options: options(ans + u, [other + (area ? ' cm²' : ' cm'), (l + w) + u, ans + (area ? ' cm' : ' cm²')], function () { return ri(8, 60) + u; }),
      hint: area ? 'Luas = panjang × lebar (cm²).' : 'Keliling = jumlah semua sisi (cm).',
      help: { widget: 'rectangle', params: { l: l, w: w }, caption: area ? 'Hitung kotak di dalamnya.' : 'Jalan mengelilingi tepinya.' },
      explain: area ? l + ' × ' + w + ' = ' + ans + ' cm².' : l + ' + ' + w + ' + ' + l + ' + ' + w + ' = ' + ans + ' cm.',
      explainId: area ? l + ' × ' + w + ' = ' + ans + ' cm².' : l + ' + ' + w + ' + ' + l + ' + ' + w + ' = ' + ans + ' cm.'
    });
  });
})();
