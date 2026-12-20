/*
 * BANK SOAL · Jago Pecahan & Persen (math/pecahan) · Cambridge Stage 4: equivalent fractions, fractions of amounts, percentages
 * Semua soal dibuat acak. Pembuatnya dicatat di TOPIC_MAKERS supaya game Penjaga Angka bisa meminta soal baru kapan saja.
 * Halaman belajarnya tetap math/pecahan.html.
 */
(function () {
  'use strict';
  var T = 'math/pecahan', QB = window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {}, MK = window.TOPIC_MAKERS = window.TOPIC_MAKERS || {}, M = window.TamanMath || {};
  QB[T] = QB[T] || []; MK[T] = MK[T] || {};
  var PCT = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]];
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[ri(0, a.length - 1)]; }
  function B(s) { return '<b>' + s + '</b>'; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function pc(f) { return f[0] * 100 / f[1]; }
  function add(tpl, level, make) {
    var f = function () { var q = make(); q.level = q.level || level; return q; }; MK[T]['pc-' + tpl] = f;
    for (var i = 0; i < 4; i++) { var q = f(); q.id = 'pc-' + tpl + '-' + i; q.tpl = 'pc-' + tpl; QB[T].push(q); }
  }
  function grid(k) { return { widget: 'percent-grid', params: { k: k }, caption: k + ' dari 100 kotak.' }; }

  add('amount', 2, function () {   // cerita: pecahan dari jumlah
    var d = pick([2, 3, 4, 5, 6, 8, 10]), n = ri(1, d - 1), e = ri(2, 6), t = d * e, a = n * e, f = n + '/' + d;
    var s = pick([
      ['There are ' + B(t) + ' cupcakes. ' + B(f) + ' of them are chocolate. How many cupcakes are chocolate?', 'Ada ' + t + ' kue mangkuk. ' + f + '-nya rasa cokelat. Berapa kue yang rasa cokelat?', '🧁'],
      ['A box has ' + B(t) + ' pencils. ' + B(f) + ' of the pencils are red. How many red pencils are there?', 'Sebuah kotak berisi ' + t + ' pensil. ' + f + '-nya berwarna merah. Berapa pensil merah?', '✏️'],
      ['Mia has ' + B(t) + ' stickers. She gives away ' + B(f) + ' of them. How many stickers does she give away?', 'Mia punya ' + t + ' stiker. Ia membagikan ' + f + '-nya. Berapa stiker yang ia bagikan?', '⭐']
    ]);
    return { type: 'short', q: s[0], qId: s[1], answer: [String(a)], hint: 'Bagi dulu dengan penyebut (' + t + ' ÷ ' + d + '), lalu kalikan pembilang (× ' + n + ').', help: { widget: 'fraction-of', params: { n: t, den: d, num: n, item: s[2] }, caption: 'Bagi ke ' + d + ' kelompok, ambil ' + n + '.' },
      explain: t + ' ÷ ' + d + ' = ' + e + ', then ' + e + ' × ' + n + ' = ' + a + '.', explainId: t + ' ÷ ' + d + ' = ' + e + ', lalu ' + e + ' × ' + n + ' = ' + a + '.' };
  });
  add('equiv', 2, function () {   // 2/3 = □/12
    var b = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]]), k = ri(2, b[1] > 4 ? 2 : 4), top = Math.random() < 0.6, N = b[0] * k, D = b[1] * k;
    return { type: 'short', q: 'What is the missing number? ' + B(b.join('/') + ' = ' + (top ? '□/' + D : N + '/□')), qId: 'Berapa angka yang hilang? ' + b.join('/') + ' = ' + (top ? '□/' + D : N + '/□'), answer: [String(top ? N : D)],
      hint: top ? b[1] + ' dikali berapa menjadi ' + D + '? Kalikan atasnya dengan angka yang sama.' : b[0] + ' dikali berapa menjadi ' + N + '? Kalikan bawahnya dengan angka yang sama.', help: { widget: 'fraction-compare', params: { list: [b, [N, D]] }, caption: 'Panjang bagian oranye harus sama.' },
      explain: 'Multiply the top and the bottom by ' + k + ': ' + b.join('/') + ' = ' + N + '/' + D + '.', explainId: 'Kalikan atas dan bawah dengan ' + k + ': ' + b.join('/') + ' = ' + N + '/' + D + '.' };
  });
  add('topct', 2, function () {
    var f = pick(PCT), p = pc(f), s = f.join('/'), m = 100 / f[1];
    return { type: 'short', q: 'Write ' + B(s) + ' as a percentage.', qId: 'Tulis ' + s + ' sebagai persen.', answer: [String(p), p + '%'], hint: 'Ubah penyebutnya menjadi 100: ' + f[1] + ' × ' + m + ' = 100. Atasnya juga × ' + m + '.', help: grid(p),
      explain: s + ' = ' + p + '/100 = ' + p + '%.', explainId: s + ' = ' + p + '/100 = ' + p + '%.' };
  });
  add('simple', 3, function () {   // persen → pecahan paling sederhana
    var f = pick(PCT.filter(function (x) { return pc(x) % 10 === 0 || x[1] === 4; })), p = pc(f), s = f.join('/'), g = gcd(p, 100), o = [s];
    ['1/' + p, p + '/10', (f[1] - f[0]) + '/' + f[1], '1/3', f[0] + '/' + (f[1] + 1), '2/3'].forEach(function (c) { var q = c.split('/'); if (o.length < 4 && o.indexOf(c) < 0 && +q[0] * f[1] !== +q[1] * f[0]) o.push(c); });
    return { type: 'mcq', q: 'Write ' + B(p + '%') + ' as a fraction in its <b>simplest form</b>.', qId: 'Tulis ' + p + '% sebagai pecahan paling sederhana.', options: o, answer: s, hint: p + '% = ' + p + '/100. Bagi atas dan bawah dengan ' + g + '.', help: grid(p),
      explain: p + '/100: divide the top and the bottom by ' + g + ' to get ' + s + '.', explainId: p + '/100: bagi atas dan bawah dengan ' + g + ' menjadi ' + s + '.' };
  });
  add('grid', 1, function () {   // berapa persen yang diwarnai
    var k = pick([10, 20, 25, 30, 40, 45, 50, 60, 65, 70, 75, 80, 90]), o = [k + '%'];
    [100 - k, k + 10, k - 5, k % 10 ? k - 10 : k / 10, k + 5].forEach(function (c) { c = c + '%'; if (o.length < 4 && o.indexOf(c) < 0) o.push(c); });
    return { type: 'mcq', q: 'What percentage of the hundred square is shaded?', qId: 'Berapa persen kotak seratus yang diwarnai?', visual: '<div style="width:170px;margin:0 auto">' + (M.hundredSVG ? M.hundredSVG(k) : '') + '</div>', options: o, answer: o[0],
      hint: 'Satu baris penuh = 10 kotak = 10%.', help: grid(k), explain: k + ' out of 100 squares are shaded, so ' + k + '%.', explainId: k + ' dari 100 kotak diwarnai, jadi ' + k + '%.' };
  });
  add('cmp', 3, function () {
    var f = pick(PCT), p = pc(f), d = pick([-15, -10, 0, 10, 15]), c = p + d, s = f.join('/'), eq = 'They are equal'; if (c < 5 || c > 95) c = p - d;
    var a = c === p ? eq : p > c ? s : c + '%';
    return { type: 'mcq', keepOrder: true, q: 'Which is <b>greater</b>: ' + s + ' or ' + c + '%?', qId: 'Mana yang lebih besar: ' + s + ' atau ' + c + '%?', options: [s, c + '%', eq], optionsId: [s, c + '%', 'Sama besar'], answer: a, hint: 'Ubah ' + s + ' menjadi persen dulu.', help: grid(p),
      explain: s + ' = ' + p + '%. ' + (c === p ? 'So they are equal.' : p + '% is ' + (p > c ? 'more' : 'less') + ' than ' + c + '%.'), explainId: s + ' = ' + p + '%. ' + (c === p ? 'Jadi sama besar.' : p + '% lebih ' + (p > c ? 'besar' : 'kecil') + ' dari ' + c + '%.') };
  });
  add('pctof', 3, function () {   // cerita: persen dari jumlah
    var f = pick([[1, 2], [1, 4], [1, 10], [3, 4], [1, 5]]), p = pc(f), e = ri(2, 8), t = f[1] * e, a = f[0] * e;
    var s = pick([
      ['There are ' + B(t) + ' children in a class. ' + B(p + '%') + ' of them walk to school. How many children walk to school?', 'Ada ' + t + ' anak di sebuah kelas. ' + p + '% dari mereka berjalan kaki ke sekolah. Berapa anak yang berjalan kaki?', '🧒'],
      ['A farmer has ' + B(t) + ' apples. He sells ' + B(p + '%') + ' of them. How many apples does he sell?', 'Seorang petani punya ' + t + ' apel. Ia menjual ' + p + '%-nya. Berapa apel yang ia jual?', '🍎']
    ]);
    return { type: 'short', q: s[0], qId: s[1], answer: [String(a)], hint: p + '% = ' + f.join('/') + '. Cari ' + f.join('/') + ' dari ' + t + '.', help: { widget: 'fraction-of', params: { n: t, den: f[1], num: f[0], item: s[2] }, caption: p + '% = ' + f.join('/') + '.' },
      explain: p + '% = ' + f.join('/') + '. ' + t + ' ÷ ' + f[1] + ' = ' + e + (f[0] > 1 ? ', then ' + e + ' × ' + f[0] + ' = ' + a : '') + '.', explainId: p + '% = ' + f.join('/') + '. ' + t + ' ÷ ' + f[1] + ' = ' + e + (f[0] > 1 ? ', lalu ' + e + ' × ' + f[0] + ' = ' + a : '') + '.' };
  });
})();
