/*
 * BANK SOAL · Missing Number Mystery (math/persamaan) · Cambridge Stage 4: missing numbers & inverse operations
 * Semua soal dibuat acak. Pembuatnya dicatat di TOPIC_MAKERS supaya game Penjaga Angka bisa meminta soal baru kapan saja.
 * Halaman belajarnya tetap math/persamaan-simple.html. Ilustrasi: widget 'inverse' di shared/math-widgets.js.
 */
(function () {
  'use strict';
  var T = 'math/persamaan', QB = window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {}, MK = window.TOPIC_MAKERS = window.TOPIC_MAKERS || {};
  QB[T] = QB[T] || []; MK[T] = MK[T] || {};
  var INV = { '+': '−', '−': '+', '×': '÷', '÷': '×' }, NAME = { '+': 'tambah', '−': 'kurang', '×': 'kali', '÷': 'bagi' }, NAMEEN = { '+': 'add', '−': 'subtract', '×': 'multiply', '÷': 'divide' };
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[ri(0, a.length - 1)]; }
  function run(x, o) { return o[0] === '+' ? x + o[1] : o[0] === '−' ? x - o[1] : o[0] === '×' ? x * o[1] : x / o[1]; }
  function B(s) { return '<b>' + s + '</b>'; }
  function E(s) { return B(String(s).replace(/ /g, '\u00a0')); }   // persamaan tidak terpotong di ujung baris
  function add(tpl, level, make) {
    var f = function () { var q = make(); q.level = q.level || level; return q; }; MK[T]['ps-' + tpl] = f;
    for (var i = 0; i < 4; i++) { var q = f(); q.id = 'ps-' + tpl + '-' + i; q.tpl = 'ps-' + tpl; QB[T].push(q); }
  }
  // jalan mundur untuk satu atau dua operasi: 65 − 27 = 38
  function back(res, ops) { var v = res; return ops.slice().reverse().map(function (o) { var w = run(v, [INV[o[0]], o[1]]), s = v + ' ' + INV[o[0]] + ' ' + o[1] + ' = ' + w; v = w; return s; }); }
  function aid(res, ops, caption) { return { widget: 'inverse', params: { res: res, ops: ops }, caption: caption || 'Berjalan mundur dari hasilnya.' }; }
  function tell(res, ops) {
    var b = back(res, ops), op = ops.slice().reverse();
    return { hint: 'Lakukan kebalikannya dari hasil ' + res + ': ' + op.map(function (o) { return NAME[o[0]] + ' ' + o[1] + ' → ' + NAME[INV[o[0]]] + ' ' + o[1]; }).join(', lalu ') + '.',
      explain: 'Use the inverse operation: ' + b.join(', then ') + '.', explainId: 'Pakai operasi kebalikan (inverse): ' + b.join(', lalu ') + '.' };
  }
  function one() {   // satu operasi: [angka rahasia, operasi]
    var k = pick(['+', '−', '×', '÷']), x, n;
    if (k === '+') { x = ri(12, 95); n = ri(11, 60); } else if (k === '−') { x = ri(40, 150); n = ri(11, x - 5); } else if (k === '×') { x = ri(2, 10); n = ri(2, 10); } else { n = ri(2, 10); x = n * ri(2, 10); }
    return [x, [k, n]];
  }
  function near(ans, list) { var out = [ans], g = 0; list.forEach(function (c) { if (out.length < 4 && c >= 0 && c === Math.floor(c) && out.indexOf(c) < 0) out.push(c); }); while (out.length < 4 && g++ < 60) { var f = Math.max(0, ans + ri(1, 9) * pick([1, -1])); if (out.indexOf(f) < 0) out.push(f); } return out.map(String); }
  function base(o, q, qId, ans, res, ops, cap) { return Object.assign({ type: 'short', q: q, qId: qId, answer: [String(ans)], help: aid(res, ops, cap) }, tell(res, ops), o); }

  add('add', 1, function () {   // □ + 27 = 65 · 27 + □ = 65 · 65 = □ − 12
    var plus = Math.random() < 0.5, x = plus ? ri(12, 95) : ri(40, 150), n = plus ? ri(11, 60) : ri(11, x - 5), r = plus ? x + n : x - n, e = plus && Math.random() < 0.4 ? n + ' + □' : '□ ' + (plus ? '+' : '−') + ' ' + n;
    e = Math.random() < 0.35 ? r + ' = ' + e : e + ' = ' + r;
    return base({}, 'What is the missing number? ' + E(e), 'Berapa angka yang hilang? ' + e, x, r, [[plus ? '+' : '−', n]]);
  });
  add('mul', 2, function () {
    var k = pick(['×', '÷']), n = ri(2, 10), y = ri(2, 10), x = k === '×' ? y : n * y, r = k === '×' ? x * n : y, e = k === '×' && Math.random() < 0.4 ? n + ' × □' : '□ ' + k + ' ' + n;
    e = Math.random() < 0.35 ? r + ' = ' + e : e + ' = ' + r;
    return base({}, 'What is the missing number? ' + E(e), 'Berapa angka yang hilang? ' + e, x, r, [[k, n]]);
  });
  add('two', 3, function () {   // dua langkah dengan kurung
    var a = ri(2, 5), x = ri(2, 9), b = ri(1, 9), ops = pick([[['×', a], ['+', b]], [['×', a], ['−', Math.min(b, x * a - 1)]], [['+', b], ['×', a]]]), r = ops.reduce(run, x), e = '(□ ' + ops[0].join(' ') + ') ' + ops[1].join(' ') + ' = ' + r;
    return base({}, 'What is the missing number? ' + E(e), 'Berapa angka yang hilang? ' + e, x, r, ops, 'Mulai dari yang di luar kurung, berjalan mundur.');
  });
  add('story', 2, function () {
    var k = ri(0, 6), x, n, r;
    if (k === 0) { x = ri(12, 80); n = ri(11, 50); r = x + n; return base({}, 'I think of a number. I add ' + B(n) + '. The answer is ' + B(r) + '. What is my number?', 'Aku memikirkan sebuah bilangan. Aku tambah ' + n + '. Hasilnya ' + r + '. Berapa bilanganku?', x, r, [['+', n]]); }
    if (k === 1) { x = ri(40, 120); n = ri(11, x - 5); r = x - n; return base({}, 'I think of a number. I subtract ' + B(n) + '. The answer is ' + B(r) + '. What is my number?', 'Aku memikirkan sebuah bilangan. Aku kurangi ' + n + '. Hasilnya ' + r + '. Berapa bilanganku?', x, r, [['−', n]]); }
    if (k === 2) { x = ri(2, 10); n = ri(2, 10); r = x * n; return base({}, 'I think of a number and multiply it by ' + B(n) + '. The answer is ' + B(r) + '. What is my number?', 'Aku memikirkan sebuah bilangan lalu mengalikannya dengan ' + n + '. Hasilnya ' + r + '. Berapa bilanganku?', x, r, [['×', n]]); }
    if (k === 3) { n = ri(2, 10); r = ri(2, 10); x = n * r; return base({}, 'I think of a number and divide it by ' + B(n) + '. The answer is ' + B(r) + '. What is my number?', 'Aku memikirkan sebuah bilangan lalu membaginya dengan ' + n + '. Hasilnya ' + r + '. Berapa bilanganku?', x, r, [['÷', n]]); }
    if (k === 4) { x = ri(15, 70); n = ri(11, 40); r = x + n; return base({}, 'Ali has some marbles. His friend gives him ' + B(n) + ' more. Now he has ' + B(r) + ' marbles. How many marbles did Ali have at first?', 'Ali punya beberapa kelereng. Temannya memberi ' + n + ' lagi. Sekarang ia punya ' + r + '. Berapa kelereng Ali mula-mula?', x, r, [['+', n]]); }
    if (k === 5) { x = ri(30, 60); n = ri(8, x - 10); r = x - n; return base({}, 'Some children are on a bus. ' + B(n) + ' children get off. Now there are ' + B(r) + ' children on the bus. How many children were on the bus at first?', 'Ada beberapa anak di bus. ' + n + ' anak turun. Sekarang ada ' + r + ' anak. Berapa anak di bus mula-mula?', x, r, [['−', n]]); }
    n = ri(3, 9); x = ri(3, 10); r = n * x; return base({}, 'There are ' + B(n) + ' boxes with the same number of pencils in each box. There are ' + B(r) + ' pencils altogether. How many pencils are in each box?', 'Ada ' + n + ' kotak, masing-masing berisi pensil yang sama banyak. Seluruhnya ada ' + r + ' pensil. Berapa pensil di setiap kotak?', x, r, [['×', n]]);
  });
  add('which', 2, function () {   // hitungan mana yang menemukan angka hilang
    var p = one(), o = p[1], r = run(p[0], o), e = '□ ' + o.join(' ') + ' = ' + r, ans = r + ' ' + INV[o[0]] + ' ' + o[1], t = tell(r, [o]);
    var alt = { '+': ['+', '×'], '−': ['−', '÷'], '×': ['×', '−'], '÷': ['÷', '+'] }[o[0]];
    return { type: 'mcq', q: 'Which calculation finds the missing number in ' + E(e) + '?', qId: 'Hitungan mana yang menemukan angka hilang pada ' + e + '?', options: [ans, r + ' ' + alt[0] + ' ' + o[1], r + ' ' + alt[1] + ' ' + o[1]], answer: ans,
      hint: 'Cari kebalikan dari “' + NAME[o[0]] + '”.', help: aid(r, [o]), explain: 'The inverse of “' + NAMEEN[o[0]] + '” is “' + NAMEEN[INV[o[0]]] + '”: ' + back(r, [o])[0] + '.', explainId: 'Kebalikan dari “' + NAME[o[0]] + '” adalah “' + NAME[INV[o[0]]] + '”: ' + back(r, [o])[0] + '.' };
  });
  add('pick', 1, function () {
    var p = one(), x = p[0], o = p[1], r = run(x, o), e = '□ ' + o.join(' ') + ' = ' + r, opt = near(x, [run(r, o), x + 10, x - 1, x + 1]);
    return Object.assign({ type: 'mcq', q: 'Which number goes in the box? ' + E(e), qId: 'Angka mana yang masuk ke kotak? ' + e, options: opt, answer: opt[0], help: aid(r, [o]) }, tell(r, [o]));
  });
})();
