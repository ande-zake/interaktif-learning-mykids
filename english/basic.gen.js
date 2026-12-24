/*
 * ENGLISH · BASIC GRAMMAR · bank soal + pembuat soal acak
 * =======================================================
 * Butuh shared/grammar-widgets.js (window.TamanGrammar). Dipakai Latihan, Drill (basic-drill.js), dan Dream Builders.
 *   TOPIC_MAKERS['english/basic-…'][jenis]()  → satu soal baru
 *   BASIC_KINDS                               → 12 jenis soal untuk Drill: [kunci, bahasan, judul, contoh]
 * Setiap soal membawa peragaan dari kalimatnya sendiri (help), jadi penjelasannya selalu cocok.
 */
(function () {
  'use strict';
  var G = window.TamanGrammar; if (!G) return;
  var QB = window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {}, MK = window.TOPIC_MAKERS = window.TOPIC_MAKERS || {}, PER = 5;
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[ri(0, a.length - 1)]; }

  /* ---------- bahan kalimat ---------- */
  var ONE = ['She', 'He', 'My mother', 'My father', 'My sister', 'My brother', 'Tom', 'Ana', 'Mr Lee', 'Mrs Lee'], ONE_A = ['The cat', 'My dog', 'The bird', 'The rabbit'];
  var MANY = ['I', 'You', 'We', 'They', 'My friends', 'Tom and Ana', 'The children', 'My parents', 'My brother and I', 'You and I'], MANY_A = ['The cats', 'My dogs', 'The birds'];
  // [kata kerja, sisa, arti]
  var ACT = [['have', 'money', 'punya uang'], ['have', 'a new bike', 'punya sepeda baru'], ['have', 'two cats', 'punya dua kucing'], ['have', 'a big house', 'punya rumah besar'], ['like', 'milk', 'suka susu'], ['like', 'chocolate', 'suka cokelat'], ['play', 'football', 'bermain sepak bola'], ['play', 'the piano', 'bermain piano'],
    ['go', 'to school', 'pergi ke sekolah'], ['watch', 'TV', 'menonton TV'], ['eat', 'fruit', 'makan buah'], ['drink', 'tea', 'minum teh'], ['read', 'comics', 'membaca komik'], ['study', 'English', 'belajar bahasa Inggris'], ['live', 'in Jakarta', 'tinggal di Jakarta'], ['want', 'a new bag', 'mau tas baru'],
    ['speak', 'English', 'berbicara bahasa Inggris'], ['need', 'help', 'butuh bantuan'], ['wash', 'the car', 'mencuci mobil'], ['fix', 'old bikes', 'memperbaiki sepeda tua'], ['walk', 'to the park', 'berjalan ke taman'], ['carry', 'a big bag', 'membawa tas besar']];
  var ACT_A = [['have', 'a long tail', 'punya ekor panjang'], ['eat', 'fish', 'makan ikan'], ['like', 'water', 'suka air'], ['need', 'food', 'butuh makanan'], ['sleep', 'in the garden', 'tidur di kebun'], ['run', 'fast', 'berlari cepat']];
  var SPELL = [['go', 'gos', 'goies'], ['watch', 'watchs', 'watchies'], ['study', 'studys', 'studyes'], ['fly', 'flys', 'flyes'], ['wash', 'washs', 'washies'], ['fix', 'fixs', 'fixies'], ['carry', 'carrys', 'carryes'], ['teach', 'teachs', 'teachies'], ['cry', 'crys', 'cryes'], ['do', 'dos', 'doies'], ['play', 'plaies', 'playes'], ['buy', 'buies', 'buyes']];
  var IS = [['happy', 'senang'], ['tired', 'lelah'], ['hungry', 'lapar'], ['at home', 'di rumah'], ['at school', 'di sekolah'], ['in the garden', 'di kebun'], ['thirsty', 'haus'], ['ready', 'siap']], IS_A = [['hungry', 'lapar'], ['in the garden', 'di kebun'], ['small', 'kecil'], ['under the table', 'di bawah meja']];
  var WHEN = [['every day', 'setiap hari'], ['every morning', 'setiap pagi']];

  // kalimat perbuatan: {s, v, r, id, one}. one: true | false | kosong (acak)
  function act(one, onlyV) {
    if (one == null) one = Math.random() < .62; var animal = !onlyV && Math.random() < .2, s = pick(one ? (animal ? ONE_A : ONE) : (animal ? MANY_A : MANY)), a = pick(animal ? ACT_A : onlyV ? ACT.filter(onlyV) : ACT);
    return { s: s, v: a[0], r: a[1], act: a[2], one: one, id: G.tr(s) + ' ' + a[2], no: G.tr(s) + ' tidak ' + a[2], ask: 'Apakah ' + trLow(s) + ' ' + a[2] };
  }
  function state(one) { if (one == null) one = Math.random() < .55; var animal = Math.random() < .25, s = pick(one ? (animal ? ONE_A : ONE) : (animal ? MANY_A : MANY)), a = pick(animal ? IS_A : IS); return { s: s, r: a[0], one: one, id: G.tr(s) + ' ' + a[1], no: G.tr(s) + ' tidak ' + a[1], ask: 'Apakah ' + trLow(s) + ' ' + a[1], what: a[1] }; }
  // untuk pertanyaan: subjek selain I ("Do I like milk?" janggal)
  function noI(make) { var x; do x = make(); while (/\bI$/.test(x.s)); return x; }
  function trLow(s) { var t = G.tr(s); return /^(Tom|Ana|Pak|Bu)\b/.test(t) ? t : G.low(t); }
  function wrongV(v) { return v === 'have' ? 'has' : G.conj(v); }

  /* ---------- pembuat soal ---------- */
  function mcq(level, q, qId, o, hint, explain, help) { var out = []; o.forEach(function (x) { if (out.indexOf(x) < 0 && out.length < 4) out.push(x); }); return { type: 'mcq', level: level, q: q, qId: qId, options: out, answer: o[0], hint: hint, explain: explain, help: help }; }
  function short(level, q, qId, a, hint, explain, help) { return { type: 'short', level: level, q: q, qId: qId, answer: a, hint: hint, explain: explain, help: help }; }
  function move(x, to) { return { widget: 'g-move', params: { items: [[x.s, x.v || G.be(x.s), x.r, to === 'q' ? x.ask + '?' : x.no + '.']], to: to, auto: true }, caption: 'Perhatikan perjalanannya.' }; }
  function slot(t, a, o, why, id) { return { widget: 'g-slot', params: { items: [{ t: t, a: a, o: o, why: why, id: id }] }, caption: 'Coba pasang sendiri bloknya.' }; }
  var HE = 'Ganti dulu subjeknya. Bisa menjadi he, she, atau it?';
  // "My mother = she, jadi …" tetapi "She …" tanpa koma
  function wh(s, txt) { var w = G.who(s); return w + (w.indexOf('=') > 0 ? ', ' : ' ') + txt; }
  function whyS(x) { return wh(x.s, x.one ? 'jadi kata kerjanya memakai S: <b>' + G.red(x.v) + '</b>.' : 'jadi kata kerjanya tanpa S: <b>' + x.v + '</b>.').replace('</b> jadi kata kerjanya', '</b> membuat kata kerjanya'); }
  function whyMove(x) { return x.one ? (G.who(x.s).indexOf('=') > 0 ? G.who(x.s) + '. ' : '') + 'S pindah ke <b>do</b> menjadi <b>do<i class="g-s">es</i></b>, jadi kata kerjanya kembali polos: <b>' + x.v + '</b>.' : wh(x.s, 'tidak memakai S. Jadi <b>do</b> tetap <b>do</b>, dan kata kerjanya <b>' + x.v + '</b>.'); }

  var M = {
    /* bagian 1 */
    'bb-ganti': function () {
      var all = Object.keys(G.SUB).filter(function (s) { return !/^(I|You|We|They|He|She|It)$/.test(s); }), s = pick(all), p = G.pron(s), a = G.up(p), o = [a].concat(p === 'they' ? ['She', 'We', 'It'] : p === 'we' ? ['They', 'He', 'She'] : p === 'it' ? ['They', 'We', 'You'] : p === 'he' ? ['She', 'It', 'They'] : ['He', 'It', 'They']);
      var why = p === 'they' ? 'Lebih dari satu, dan aku tidak ikut: <b>they</b>.' : p === 'we' ? 'Lebih dari satu, dan ada <b>I</b> (aku) di dalamnya: <b>we</b>.' : p === 'it' ? 'Satu hewan: <b>it</b>.' : p === 'he' ? 'Satu orang laki-laki: <b>he</b>.' : 'Satu orang perempuan: <b>she</b>.';
      return mcq(1, 'Which word can replace <b>' + s + '</b>?', 'Kata ganti mana yang bisa menggantikan "' + G.tr(s) + '"?', o, 'Satu atau lebih dari satu? Aku (I) ikut atau tidak?', why, slot([s, '=', '_'], p, o.map(G.low), why, G.tr(s)));
    },
    'bb-be': function () {
      var x = state(), a = G.be(x.s), why = wh(x.s, 'berpasangan dengan <b>' + a + '</b>.'), o = [a, 'am', 'is', 'are', 'be'].filter(function (v, i, l) { return l.indexOf(v) === i; });
      return mcq(1, x.s + ' ___ ' + x.r + '.', x.id + '.', o, 'I → am. He, she, it → is. You, we, they → are.', why, slot([x.s, '_', x.r, '.'], a, ['am', 'is', 'are'], why, x.id + '.'));
    },
    'bb-act': function () {
      if (Math.random() < .5) { var x = state(), b = G.be(x.s), w = '<b>' + x.r + '</b> (' + x.what + ') bukan perbuatan, jadi butuh <b>' + b + '</b>.'; return mcq(2, x.s + ' ___ ' + x.r + '.', x.id + '.', [b, x.one ? 'has' : 'have', x.one ? 'does' : 'do', x.one ? 'are' : 'is'], 'Apakah "' + x.r + '" itu perbuatan? Kalau bukan, pakai am, is, atau are.', w, slot([x.s, '_', x.r, '.'], b, [b, x.one ? 'has' : 'have', x.one ? 'does' : 'do'], w, x.id + '.')); }
      var y = act(), v = y.one ? G.conj(y.v) : y.v, c = G.be(y.s), e = '<b>' + y.v + '</b> sudah kata kerja, jadi tidak ditemani ' + c + '. ' + whyS(y);
      return mcq(2, y.s + ' ___ ' + y.r + '.', y.id + '.', [v, c, c + ' ' + y.v, y.one ? y.v : G.conj(y.v)], 'Kalimat ini punya perbuatan: ' + y.act + '. Kata kerja biasa tidak perlu am, is, atau are.', e, slot([y.s, '_', y.r, '.'], v, [v, c, c + ' ' + y.v], e, y.id + '.'));
    },
    'bb-ubah': function () {
      var q = Math.random() < .5, x = q ? noI(state) : state(), b = G.be(x.s), s = x.s, r = x.r, d = x.one ? 'does' : 'do', ot = b === 'are' ? 'is' : 'are';
      if (q) return mcq(2, 'Change it to a question: <b>' + G.pos(s, b, r) + '</b>', 'Ubah menjadi pertanyaan: "' + x.id + '."', [G.ask(s, b, r), G.up(d) + ' ' + G.low(s) + ' ' + r + '?', G.up(ot) + ' ' + G.low(s) + ' ' + r + '?', G.up(d) + ' ' + G.low(s) + ' ' + b + ' ' + r + '?'], 'Am, is, are bisa melompat sendiri ke depan.', '<b>' + G.up(b) + '</b> melompat ke depan kalimat. Tidak perlu ' + d + '.', move(x, 'q'));
      return mcq(2, 'Make it negative: <b>' + G.pos(s, b, r) + '</b>', 'Ubah menjadi kalimat "tidak": "' + x.id + '."', [G.neg(s, b, r), s + ' ' + d + ' not ' + r + '.', s + ' not ' + b + ' ' + r + '.', s + ' ' + d + ' not ' + b + ' ' + r + '.'], 'Am, is, are itu kuat. Cukup tambah not di belakangnya.', '<b>not</b> berdiri tepat di belakang <b>' + b + '</b>. Tidak perlu ' + d + '.', move(x, 'neg'));
    },

    /* bagian 2 */
    'bs-verb': function () {
      var x = act(null, function (a) { return a[0] !== 'have' && a[0] !== 'live' && a[0] !== 'want' && a[0] !== 'need' && a[0] !== 'like'; }), w = pick(WHEN), v = x.one ? G.conj(x.v) : x.v, why = whyS(x), ing = x.v.replace(/([^aeiou])?e$/, '$1') + 'ing';
      return mcq(1, x.s + ' ___ ' + x.r + ' ' + w[0] + '.', x.id + ' ' + w[1] + '.', [v, x.one ? x.v : G.conj(x.v), ing, x.one ? 'is ' + x.v : 'are ' + x.v], HE + ' Kalau bisa, pakai S.', why, slot([x.s, '_', x.r, w[0], '.'], v, [x.v, G.conj(x.v)], why, x.id + ' ' + w[1] + '.'));
    },
    'bs-have': function () {
      var x = act(null, function (a) { return a[0] === 'have'; }), v = x.one ? 'has' : 'have', why = wh(x.s, x.one ? 'memakai S. Have + S = <b>ha<i class="g-s">s</i></b>.' : 'tanpa S, jadi <b>have</b>.');
      return mcq(1, x.s + ' ___ ' + x.r + '.', x.id + '.', [v, x.one ? 'have' : 'has', 'haves', 'having'], HE + ' Has = have yang memakai S.', why, slot([x.s, '_', x.r, '.'], v, ['have', 'has'], why, x.id + '.'));
    },
    'bs-spell': function () {
      var e = pick(SPELL), v = e[0], a = G.conj(v), y = /y$/.test(v), why = y ? (/ies$/.test(a) ? 'Sebelum <b>y</b> ada huruf mati, jadi y menjadi i, lalu + es: <b>' + G.red(v) + '</b>.' : 'Sebelum <b>y</b> ada huruf vokal, jadi cukup + s: <b>' + G.red(v) + '</b>.') : /o$/.test(v) ? 'Berakhir <b>o</b>, jadi + es: <b>' + G.red(v) + '</b>.' : 'Akhirnya berdesis, jadi butuh e: <b>' + G.red(v) + '</b>.';
      return mcq(2, 'She + <b>' + v + '</b> = ?', 'Bentuk mana yang ejaannya benar untuk "she"?', [a, e[1], e[2], v], y ? 'Huruf sebelum y: vokal atau huruf mati?' : 'Lihat huruf terakhirnya. Perlu s saja, atau es?', why, slot(['She', '_'], a, [a, e[1], v], why));
    },
    'bs-one': function () {
      var n = pick([['cat', 'sleep', 'Kucing itu tidur'], ['dog', 'run', 'Anjing itu berlari'], ['bird', 'sing', 'Burung itu bernyanyi'], ['boy', 'swim', 'Anak laki-laki itu berenang'], ['girl', 'dance', 'Anak perempuan itu menari'], ['baby bird', 'eat', 'Anak burung itu makan']]), many = Math.random() < .5;
      var A = 'The ' + n[0] + ' ' + n[1] + 's.', B = 'The ' + n[0] + 's ' + n[1] + '.', X = 'The ' + n[0] + 's ' + n[1] + 's.', Y = 'The ' + n[0] + ' ' + n[1] + '.', why = many ? 'Lebih dari satu: S ada di <b>' + n[0] + 's</b>, jadi kata kerjanya tanpa S.' : 'Hanya satu: S ada di <b>' + n[1] + 's</b>, bukan di bendanya.';
      return mcq(2, many ? 'There are <b>three</b> of them. Which sentence is correct?' : 'There is only <b>one</b>. Which sentence is correct?', (many ? 'Ada tiga. ' : 'Hanya ada satu. ') + 'Kalimat mana yang benar? (' + n[2] + ')', [many ? B : A, X, Y, many ? A : B], 'S cuma satu: di bendanya (kalau banyak) atau di kata kerjanya (kalau satu).', why, slot(['The ' + n[0] + (many ? 's' : ''), '_', '.'], many ? n[1] : n[1] + 's', [n[1], n[1] + 's'], why));
    },
    'bs-balik': function () {
      var x = act(), v = x.one ? G.conj(x.v) : x.v, a = pick(x.one ? ['She', 'He', 'My mother', 'Tom'] : ['They', 'We', 'I', 'My friends']), no = x.one ? ['They', 'We', 'I', 'You', 'My friends'] : ['She', 'He', 'My mother', 'Tom', 'My brother'], o = [a]; while (o.length < 4) { var c = pick(no); if (o.indexOf(c) < 0) o.push(c); }
      var why = x.one ? '<b>' + v + '</b> memakai S, jadi subjeknya he, she, atau it: <b>' + a + '</b>.' : '<b>' + v + '</b> tanpa S, jadi subjeknya bukan he, she, atau it: <b>' + a + '</b>.';
      return mcq(2, '___ ' + v + ' ' + x.r + '.', 'Subjek mana yang cocok? "___ ' + x.act + '."', o, 'Lihat kata kerjanya: ada S atau tidak? (Has juga memakai S.)', why, slot(['_', v, x.r, '.'], a, o, why));
    },
    'bs-tulis': function () { var x = act(true), a = G.conj(x.v); return short(2, x.s + ' ___ (<b>' + x.v + '</b>) ' + x.r + '. Write the correct word.', 'Tulis bentuk yang benar dari kata di dalam kurung. (' + x.id + ')', [a], HE, whyS(x), slot([x.s, '_', x.r, '.'], a, [x.v, a], whyS(x), x.id + '.')); },

    /* bagian 3 */
    'bd-aux': function () { var x = act(), a = x.one ? 'does' : 'do'; return mcq(1, x.s + ' ___ not ' + x.v + ' ' + x.r + '.', x.no + '.', [a, x.one ? 'do' : 'does', G.be(x.s), x.one ? 'has' : 'have'].filter(function (o) { return o !== x.v; }), 'Ada kata kerja (' + x.v + '), jadi pembantunya DO. Perlu S atau tidak?', whyMove(x), move(x, 'neg')); },
    'bd-verb': function () { var x = act(true), ask = Math.random() < .4, q = ask ? 'Does ' + G.low(x.s) + ' ___ ' + x.r + '?' : x.s + ' does not ___ ' + x.r + '.', ing = x.v.replace(/([^aeiou])?e$/, '$1') + 'ing'; if (x.v === 'run') ing = 'running'; return mcq(2, q, ask ? x.ask + '?' : x.no + '.', [x.v, wrongV(x.v), ing, 'is ' + x.v], 'S sudah ada di does. S cuma boleh satu.', 'S sudah dipakai di <b>do<i class="g-s">es</i></b>, jadi kata kerjanya polos: <b>' + x.v + '</b>.', move(x, ask ? 'q' : 'neg')); },
    'bd-neg': function () { var x = act(), w = wrongV(x.v), a = x.one ? 'does' : 'do', b = x.one ? 'do' : 'does'; return mcq(2, 'Make it negative: <b>' + G.pos(x.s, x.v, x.r) + '</b>', 'Ubah menjadi kalimat "tidak": "' + x.id + '."', [G.neg(x.s, x.v, x.r), x.s + ' ' + a + ' not ' + w + ' ' + x.r + '.', x.s + ' ' + b + ' not ' + x.v + ' ' + x.r + '.', x.s + ' not ' + (x.one ? w : x.v) + ' ' + x.r + '.'], 'NOT datang, DO keluar. Lalu, ke mana S pindah?', whyMove(x), move(x, 'neg')); },
    'bd-q': function () { var x = noI(act), w = wrongV(x.v), l = G.low(x.s), a = x.one ? 'Does' : 'Do', b = x.one ? 'Do' : 'Does'; return mcq(2, 'Change it to a question: <b>' + G.pos(x.s, x.v, x.r) + '</b>', 'Ubah menjadi pertanyaan: "' + x.id + '."', [G.ask(x.s, x.v, x.r), a + ' ' + l + ' ' + w + ' ' + x.r + '?', b + ' ' + l + ' ' + x.v + ' ' + x.r + '?', G.up(G.be(x.s)) + ' ' + l + ' ' + x.v + ' ' + x.r + '?'], 'DO melompat ke depan. Kalau ada S, S ikut DO.', whyMove(x), move(x, 'q')); },
    'bd-balik': function () { var x = act(true), w = G.conj(x.v); return mcq(3, 'Make it positive: <b>' + G.neg(x.s, x.v, x.r) + '</b>', 'Hilangkan "tidak": "' + x.no + '."', [G.pos(x.s, x.v, x.r), x.s + ' ' + x.v + ' ' + x.r + '.', x.s + ' does ' + w + ' ' + x.r + '.', x.s + ' is ' + x.v + ' ' + x.r + '.'], 'NOT pergi, jadi DO bersembunyi lagi. S pulang ke mana?', 'NOT pergi, DO bersembunyi lagi, dan S <b>pulang</b> ke kata kerja: <b>' + G.red(x.v) + '</b>.', move(x, 'neg')); },
    'bd-salah': function () {
      var x = act(true), k = ri(0, 2), t, bad, why;
      if (k === 0) { t = x.s + ' does not ' + wrongV(x.v); bad = wrongV(x.v); why = 'S sudah ada di <b>does</b>. Yang benar: does not <b>' + x.v + '</b>.'; } else if (k === 1) { t = x.s + ' do not ' + x.v; bad = 'do'; why = G.who(x.s) + ' membawa S ke do. Yang benar: <b>does</b> not ' + x.v + '.'; } else { t = x.s + ' ' + x.v; bad = x.v; why = G.who(x.s) + ' memakai S. Yang benar: <b>' + G.red(x.v) + '</b>.'; }
      var words = [bad].concat([x.s, k < 2 ? 'not' : x.r, k === 0 ? 'does' : k === 1 ? x.v : '']).filter(Boolean);
      return mcq(3, 'Which word is wrong? <b>' + t + ' ' + x.r + '.</b>', 'Kata mana yang salah? (' + (k < 2 ? x.no : x.id) + ')', words.length < 4 ? words.concat(['No mistake']) : words, 'Hitung S-nya. He, she, it: harus tepat satu.', why, k < 2 ? move(x, 'neg') : slot([x.s, '_', x.r, '.'], G.conj(x.v), [x.v, G.conj(x.v)], whyS(x), x.id + '.'));
    },
    'bd-jawab': function () { var x = act(), y = Math.random() < .5, s = pick(x.one ? ['she', 'he'] : ['they', 'we']), full = G.up(s), d = x.one ? 'does' : 'do', n = d + 'n’t', q = G.ask(full, x.v, x.r), o = y ? ['Yes, ' + s + ' ' + d + '.', 'Yes, ' + s + ' ' + G.be(full) + '.', 'Yes, ' + s + ' ' + (x.one ? 'do' : 'does') + '.', 'Yes, ' + s + ' not.'] : ['No, ' + s + ' ' + n + '.', 'No, ' + s + ' ' + G.be(full) + 'n’t.', 'No, ' + s + ' ' + (x.one ? 'don’t' : 'doesn’t') + '.', 'No, ' + s + ' not.']; return mcq(2, q + ' ' + (y ? 'Yes, …' : 'No, …'), 'Jawaban pendek mana yang benar? (Apakah ' + trLow(full) + ' ' + x.act + '?)', o, 'Pakai pembantu yang sama dengan kata pertama pertanyaannya.', 'Tanyanya <b>' + G.up(d) + '</b>, jawabnya ' + (y ? 'juga <b>' + d : d + ' + not = <b>' + n) + '</b>.', slot([q, y ? 'Yes, ' + s : 'No, ' + s, '_', '.'], y ? d : n, y ? ['do', 'does', G.be(full)] : ['don’t', 'doesn’t', G.be(full) + 'n’t'], 'Tanyanya <b>' + G.up(d) + '</b>, jawabnya ' + (y ? 'juga <b>' + d : d + ' + not = <b>' + n) + '</b>.')); },
    'bd-pilih': function () {
      if (Math.random() < .5) { var x = noI(state), a = G.up(G.be(x.s)), w = '<b>' + x.r + '</b> (' + x.what + ') bukan kata kerja. Tidak ada kata kerja lain, jadi <b>' + a + '</b>.'; return mcq(2, '___ ' + G.low(x.s) + ' ' + x.r + '?', x.ask + '?', [a, x.one ? 'Does' : 'Do', x.one ? 'Are' : 'Is', x.one ? 'Do' : 'Does'], 'Ada kata kerja di kalimat ini? Kalau tidak ada, pakai am, is, atau are.', w, move(x, 'q')); }
      var y = noI(act), b = y.one ? 'Does' : 'Do'; return mcq(2, '___ ' + G.low(y.s) + ' ' + y.v + ' ' + y.r + '?', y.ask + '?', [b, G.up(G.be(y.s)), y.one ? 'Do' : 'Does', y.one ? 'Has' : 'Have'], 'Ada kata kerja di kalimat ini? Kalau ada, panggil DO.', 'Ada kata kerja <b>' + y.v + '</b>, jadi butuh pembantu. ' + G.who(y.s) + ': <b>' + b + '</b>.', move(y, 'q'));
    },
    'bd-tulis': function () { var x = act(null), a = G.neg(x.s, x.v, x.r), c = a.replace('does not', 'doesn\'t').replace('do not', 'don\'t'); return short(3, 'Write the negative sentence: <b>' + G.pos(x.s, x.v, x.r) + '</b>', 'Tulis kalimat "tidak"-nya: "' + x.no + '."', [a, c, c.replace('\'', '’'), c.replace('\'', '‘')], 'NOT datang, DO keluar. S ikut DO.', whyMove(x), move(x, 'neg')); }
  };
  var TOPIC = { bb: 'english/basic-be', bs: 'english/basic-s', bd: 'english/basic-does' };

  /* ---------- 12 gembok drill ---------- */
  window.BASIC_KINDS = [
    ['bb-ganti', 'Ganti namanya', 'Tom and Ana → they'], ['bb-be', 'Am, is, are', 'She is happy.'], ['bb-act', 'Sifat atau perbuatan', 'is tall · has a bike'], ['bs-verb', 'Pakai S atau tidak', 'She plays. They play.'],
    ['bs-have', 'Have atau has', 'She has money.'], ['bs-spell', 'Ejaan S', 'goes, watches, studies'], ['bs-one', 'S cuma satu', 'Cats sleep. A cat sleeps.'], ['bd-aux', 'Do not, does not', 'She does not…'],
    ['bd-verb', 'Kata kerja jadi polos', 'does not have'], ['bd-q', 'Bertanya', 'Does she have…?'], ['bd-pilih', 'Is atau does', 'Is she…? Does she…?'], ['bd-tulis', 'Tulis sendiri', 'She does not have money.']
  ];

  /* ---------- soal tetap: alasan dan cerita ---------- */
  var LINA = '<p>My name is Lina. I have a brother. His name is Dito. Every morning, Dito <b>(1)</b> to school by bike, but I walk. We <b>(2)</b> a small cat. Her name is Mochi. Mochi <b>(3)</b> fish, but she <b>(4)</b> not like milk.</p>', JOB = '<p>Mr Hadi is a farmer. He gets up early every day. He has ten cows and a dog. The cows eat grass. The dog does not eat grass. It eats meat. Mr Hadi does not have a horse, but he wants one.</p>';
  function f(id, level, q, qId, o, hint, explain, more) { var x = mcq(level, q, qId, o, hint, explain); x.id = id; if (!x.help) delete x.help; for (var k in more || {}) x[k] = more[k]; return x; }
  var FIX = {
    'english/basic-be': [
      f('bbx-1', 1, 'What is the <b>subject</b> of this sentence? "The two boys are at the park."', 'Apa subjek kalimat ini?', ['The two boys', 'are', 'at the park', 'park'], 'Siapa yang dibicarakan?', 'Yang dibicarakan adalah <b>the two boys</b> (dua anak laki-laki itu).'),
      f('bbx-2', 2, 'Which sentence is correct?', 'Kalimat mana yang benar? (Dia senang.)', ['She is happy.', 'She happy.', 'She are happy.', 'She does happy.'], 'Bahasa Inggris tidak boleh "Dia senang" tanpa pasangan.', '<b>happy</b> itu sifat, jadi butuh pasangan. She → <b>is</b>.'),
      f('bbx-3', 2, 'Why do we say "Tom and Ana <b>are</b> tired"?', 'Mengapa kita memakai "are" di sini?', ['Because Tom and Ana = they', 'Because Tom is a boy', 'Because Ana = she', 'Because they are friends'], 'Ganti dulu "Tom and Ana" dengan satu kata.', 'Tom and Ana dua orang, jadi <b>they</b>. Pasangan they adalah <b>are</b>.'),
      f('bbx-4', 3, 'Which sentence has a mistake?', 'Kalimat mana yang salah?', ['My mother is have a car.', 'My mother is tall.', 'My mother has a car.', 'My mother is at home.'], 'Cari kalimat yang memakai is dan kata kerja biasa sekaligus.', '<b>have</b> sudah kata kerja, jadi tidak ditemani is. Yang benar: My mother <b>has</b> a car.'),
      f('bbx-5', 2, 'Are you ready? No, I ___ not.', 'Apakah kamu siap? Tidak.', ['am', 'are', 'do', 'is'], 'Subjeknya sekarang I.', 'Yang menjawab adalah <b>I</b>, jadi pasangannya <b>am</b>.')
    ],
    'english/basic-s': [
      f('bsx-1', 2, 'Why does "play" have <b>-s</b> in "Ana plays football"?', 'Mengapa "play" memakai -s di kalimat ini?', ['Because Ana = she', 'Because there are many footballs', 'Because it happened yesterday', 'Because Ana is a name'], 'Ganti Ana dengan kata ganti.', 'Ana = <b>she</b>. He, she, it memakai S pada kata kerjanya.'),
      f('bsx-2', 1, 'Choose the word for gap <b>(1)</b>.', 'Pilih kata untuk nomor (1).', ['goes', 'go', 'gos', 'going'], 'Dito = he. Go berakhir o.', 'Dito = <b>he</b>, jadi memakai S. Go berakhir o: <b>goes</b>.', { passage: LINA, passageTitle: 'My brother and my cat' }),
      f('bsx-3', 1, 'Choose the word for gap <b>(2)</b>.', 'Pilih kata untuk nomor (2).', ['have', 'has', 'haves', 'are'], 'Subjeknya We.', '<b>We</b> tanpa S, jadi <b>have</b>.', { passage: LINA, passageTitle: 'My brother and my cat' }),
      f('bsx-4', 1, 'Choose the word for gap <b>(3)</b>.', 'Pilih kata untuk nomor (3).', ['likes', 'like', 'is like', 'liking'], 'Mochi satu kucing.', 'Mochi satu kucing, jadi memakai S: <b>likes</b>.', { passage: LINA, passageTitle: 'My brother and my cat' }),
      f('bsx-5', 3, 'Which sentence is correct?', 'Kalimat mana yang benar?', ['My brothers play chess.', 'My brothers plays chess.', 'My brother play chess.', 'My brothers is play chess.'], 'S cuma satu: di brothers atau di plays.', '<b>brothers</b> sudah memakai S (banyak), jadi kata kerjanya tanpa S.')
    ],
    'english/basic-does': [
      f('bdx-1', 2, 'She <b>has</b> money. She does not <b>have</b> money. Why does "has" change to "have"?', 'Mengapa "has" berubah menjadi "have"?', ['Because the S moved to "does"', 'Because she has no money', 'Because "not" has an S', 'Because money is not a person'], 'S cuma satu. Di mana S sekarang?', 'S pindah dari <b>ha<i class="g-s">s</i></b> ke <b>do<i class="g-s">es</i></b>. Jadi has kembali menjadi have.', { help: { widget: 'g-move', params: { items: [['She', 'have', 'money', 'Dia tidak punya uang.']], to: 'neg', auto: true }, caption: 'Lihat S-nya pindah.' } }),
      f('bdx-2', 2, 'Choose the word for gap <b>(4)</b>.', 'Pilih kata untuk nomor (4).', ['does', 'do', 'is', 'has'], 'She + not + like. Siapa pembantunya?', 'Ada kata kerja like, jadi pembantunya DO. She membawa S: <b>does</b> not like.', { passage: LINA, passageTitle: 'My brother and my cat' }),
      f('bdx-3', 2, 'Does Mr Hadi have a horse?', 'Apakah Pak Hadi punya kuda?', ['No, he doesn’t.', 'Yes, he does.', 'No, he isn’t.', 'No, he don’t.'], 'Cari kata horse di dalam bacaan.', 'Di bacaan: Mr Hadi <b>does not have</b> a horse. Tanyanya Does, jawabnya <b>doesn’t</b>.', { passage: JOB, passageTitle: 'Mr Hadi the farmer' }),
      f('bdx-4', 3, 'Which question matches this answer? "Yes, it does."', 'Pertanyaan mana yang cocok dengan jawaban itu?', ['Does the dog eat meat?', 'Is the dog a farmer?', 'Do the cows eat grass?', 'Does the dog eat grass?'], 'Jawabannya memakai it dan does. Isinya juga harus sesuai bacaan.', '<b>it does</b> cocok dengan <b>Does the dog…?</b> Dan menurut bacaan, anjingnya makan daging (meat).', { passage: JOB, passageTitle: 'Mr Hadi the farmer' }),
      f('bdx-5', 3, 'Which sentence has <b>too many</b> S?', 'Kalimat mana yang S-nya kebanyakan?', ['He does not likes tea.', 'He does not like tea.', 'He likes tea.', 'Does he like tea?'], 'Hitung S pada does dan kata kerjanya.', 'do<b>es</b> dan like<b>s</b>: ada dua S. Yang benar: He does not <b>like</b> tea.')
    ]
  };

  Object.keys(TOPIC).forEach(function (k) { QB[TOPIC[k]] = FIX[TOPIC[k]]; MK[TOPIC[k]] = {}; });
  Object.keys(M).forEach(function (tpl) {
    var t = TOPIC[tpl.slice(0, 2)], n = 0; MK[t][tpl] = function () { var q = M[tpl](); q.tpl = tpl; q.id = tpl + '-' + (++n); return q; };
    var seen = {}, i = 0, tries = 0; while (i < PER && tries++ < 40) { var q = MK[t][tpl](); if (seen[q.q]) continue; seen[q.q] = 1; QB[t].push(q); i++; }
  });
  window.basicMake = function (tpl) { return MK[TOPIC[tpl.slice(0, 2)]][tpl](); };
})();
