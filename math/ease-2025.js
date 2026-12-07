/*
 * MATH · SOAL EASE 1 GRADE 4 TAHUN 2025/2026 (25 soal asli)
 * - Setiap soal masuk ke bank latihan bahasannya.
 * - window.EASE_PAPERS['math-2526'] = urutan asli, dipakai Mock Ujian "EASE asli".
 * Gambar di kertas ujian digambar ulang dengan SVG sederhana.
 * Muat sesudah shared/math-widgets.js dan math/*.data.js.
 */
(function () {
  'use strict';
  var QB = window.TOPIC_QUESTIONS;
  if (!QB) return;
  var M = window.TamanMath || {};
  var paper = [];

  function q(no, topic, level, o) {
    o.id = 'ease25-ma-' + (no < 10 ? '0' : '') + no;
    o.type = 'mcq'; o.level = level; o.answer = o.options[0]; o.ease = '2025/2026';
    o.explain += ' (EASE 2025/2026 no. ' + no + ')';
    o.explainId += ' (EASE 2025/2026 no. ' + no + ')';
    if (QB[topic]) QB[topic].push(o);
    paper.push({ q: o, topic: topic });
  }

  /* ---------------- gambar SVG ---------------- */
  var ST = ' fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"';
  function svg(w, h, body, max) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + (max || w) + 'px;width:100%;display:block;margin:auto">' + body + '</svg>'; }
  function poly(pts, extra) { return '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"' + (extra || ST) + '/>'; }
  function line(a, b) { return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#334155" stroke-width="2"/>'; }
  function grid(cols, rows, c, x0, y0, dash) {
    var s = '';
    for (var i = 0; i <= cols; i++) s += '<line x1="' + (x0 + i * c) + '" y1="' + y0 + '" x2="' + (x0 + i * c) + '" y2="' + (y0 + rows * c) + '" stroke="#94A3B8" stroke-width="1"' + (dash ? ' stroke-dasharray="3 3"' : '') + '/>';
    for (var j = 0; j <= rows; j++) s += '<line x1="' + x0 + '" y1="' + (y0 + j * c) + '" x2="' + (x0 + cols * c) + '" y2="' + (y0 + j * c) + '" stroke="#94A3B8" stroke-width="1"' + (dash ? ' stroke-dasharray="3 3"' : '') + '/>';
    return s;
  }
  // segi enam beraturan (sisi atas datar) + persegi di setiap sisi
  function hexPts(cx, cy, s) { var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 3 * i; p.push([cx + s * Math.cos(a), cy + s * Math.sin(a)]); } return p; }
  function outward(a, b, cx, cy, s) {
    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - cx, dy = my - cy, L = Math.sqrt(dx * dx + dy * dy);
    return [dx / L * s, dy / L * s];
  }
  function hexWithSquares(cx, cy, s, withTriangles) {
    var h = hexPts(cx, cy, s), out = poly(h), sq = [];
    for (var i = 0; i < 6; i++) {
      var a = h[i], b = h[(i + 1) % 6], n = outward(a, b, cx, cy, s);
      var A2 = [a[0] + n[0], a[1] + n[1]], B2 = [b[0] + n[0], b[1] + n[1]];
      sq.push([a, b, B2, A2]); out += poly([a, b, B2, A2]);
    }
    if (withTriangles) for (var k = 0; k < 6; k++) { var prev = sq[(k + 5) % 6], cur = sq[k]; out += poly([h[k], prev[2], cur[3]], ' fill="#E0E7FF" stroke="#334155" stroke-width="2"'); }
    return { svg: out, squares: sq };
  }

  // no. 2 · empat bangun
  var S_SQUARE = svg(80, 80, poly([[10, 10], [70, 10], [70, 70], [10, 70]]), 70);
  var S_RECT = svg(110, 70, poly([[8, 15], [102, 15], [102, 55], [8, 55]]), 95);
  var S_HEX = svg(90, 80, poly(hexPts(45, 40, 32)), 75);
  var S_TRAP = svg(100, 70, poly([[8, 12], [92, 12], [72, 60], [28, 60]]), 85);

  // no. 7 · cokelat di kertas petak (6 × 4 petak, sudut kanan bawah tergigit)
  var CHOC = svg(270, 210, grid(8, 6, 30, 15, 15, true) +
    '<path d="M45 45 H225 V75 A26 26 0 0 0 185 108 A26 26 0 0 0 140 128 A28 28 0 0 0 105 165 H45 Z" fill="#9CA3AF" stroke="#334155" stroke-width="2.5"/>' +
    grid(6, 4, 30, 45, 45).replace(/#94A3B8/g, 'rgba(255,255,255,.55)').replace(/stroke-width="1"/g, 'stroke-width="2"') +
    '<path d="M225 75 A26 26 0 0 0 185 108 A26 26 0 0 0 140 128 A28 28 0 0 0 105 165 H225 Z" fill="#fff"/>' +
    '<path d="M225 75 A26 26 0 0 0 185 108 A26 26 0 0 0 140 128 A28 28 0 0 0 105 165" fill="none" stroke="#334155" stroke-width="2.5"/>' +
    grid(8, 6, 30, 15, 15, true).replace(/#94A3B8/g, 'rgba(148,163,184,.6)'), 280);

  // no. 8 · 100 kotak, 36 diarsir
  var SHADE = { '0-7': 1, '0-8': 1, '0-9': 1, '1-7': 1, '1-8': 1, '1-9': 1, '2-7': 1, '2-8': 1, '2-9': 1,
    '3-4': 1, '3-5': 1, '3-6': 1, '3-7': 1, '3-8': 1, '3-9': 1, '4-4': 1, '4-5': 1, '4-6': 1, '5-4': 1, '5-5': 1, '5-6': 1,
    '6-1': 1, '6-2': 1, '6-3': 1, '6-4': 1, '6-5': 1, '6-6': 1, '7-1': 1, '7-2': 1, '7-3': 1, '8-1': 1, '8-2': 1, '8-3': 1, '9-1': 1, '9-2': 1, '9-3': 1 };
  var PCT = (function () {
    var b = '';
    for (var r = 0; r < 10; r++) for (var c = 0; c < 10; c++) b += '<rect x="' + (5 + c * 20) + '" y="' + (5 + r * 20) + '" width="20" height="20" fill="' + (SHADE[r + '-' + c] ? '#9CA3AF' : '#fff') + '" stroke="#334155" stroke-width="1.5"/>';
    return svg(210, 210, b, 230);
  })();

  // no. 13 · persegi panjang 8 × 2 di kertas petak
  var RECT13 = svg(330, 170, grid(12, 6, 26, 9, 9) + '<rect x="' + (9 + 2 * 26) + '" y="' + (9 + 2 * 26) + '" width="' + (8 * 26) + '" height="' + (2 * 26) + '" fill="none" stroke="#0F172A" stroke-width="3.5"/>', 340);

  // no. 15 · jaring-jaring prisma segi enam
  var NET15 = (function () {
    var s = 26, cx = 120, cy = 150, base = hexWithSquares(cx, cy, s), top = base.squares[4]; // sisi atas
    var n = outward(top[0], top[1], cx, cy, 1), mx = (top[2][0] + top[3][0]) / 2, my = (top[2][1] + top[3][1]) / 2, hh = s * Math.sqrt(3) / 2;
    return svg(240, 260, base.svg + poly(hexPts(mx + n[0] * hh, my + n[1] * hh, s)), 220);
  })();

  // no. 16 · prisma segitiga
  var PRISM = svg(150, 120, poly([[45, 12], [12, 88], [75, 108]]) + line([45, 12], [110, 40]) + line([75, 108], [138, 98]) + line([110, 40], [138, 98]) +
    '<line x1="12" y1="88" x2="78" y2="80" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/><line x1="45" y1="12" x2="78" y2="80" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/><line x1="78" y1="80" x2="138" y2="98" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/>', 150);

  // no. 18 · bangun yang dibagi
  var Q18A = svg(80, 80, poly([[10, 10], [70, 10], [70, 70], [10, 70]]) + line([10, 10], [70, 70]) + line([70, 10], [10, 70]), 70);
  var Q18B = svg(90, 85, poly([[45, 6], [84, 34], [70, 80], [20, 80], [6, 34]]) + line([45, 6], [45, 80]) + line([6, 34], [84, 34]), 78);
  var Q18C = svg(80, 90, poly([[10, 6], [70, 6], [70, 84], [10, 84]]) + line([10, 22], [70, 22]) + line([10, 38], [70, 38]) + line([10, 52], [70, 52]), 70);
  var Q18D = svg(84, 84, '<circle cx="42" cy="42" r="36"' + ST + '/>' + poly([[11, 24], [73, 24], [42, 78]]), 74);

  // no. 20 · jaring-jaring limas
  var Q20B = svg(190, 140, poly([[50, 40], [90, 40], [90, 80], [50, 80]]) + poly([[90, 40], [130, 40], [130, 80], [90, 80]]) +
    poly([[50, 40], [10, 60], [50, 80]]) + poly([[10, 60], [50, 80], [12, 118]]) + poly([[130, 40], [170, 60], [130, 80]]) + poly([[130, 40], [170, 8], [170, 60]]), 170);
  var Q20A = svg(190, 80, poly([[10, 70], [40, 15], [70, 70]]) + poly([[40, 15], [100, 15], [70, 70]]) + poly([[70, 70], [100, 15], [130, 70]]) + poly([[100, 15], [160, 15], [130, 70]]), 170);
  var Q20C = svg(150, 150, poly([[50, 50], [100, 50], [100, 100], [50, 100]]) + poly([[50, 50], [75, 8], [100, 50]]) + poly([[100, 50], [142, 75], [100, 100]]) +
    poly([[50, 100], [75, 142], [100, 100]]) + poly([[50, 50], [8, 75], [50, 100]]), 130);
  var Q20D = (function () {
    var cx = 80, cy = 80, s = 28, h = hexPts(cx, cy, s), b = poly(h);
    for (var i = 0; i < 6; i++) { var a = h[i], c = h[(i + 1) % 6], n = outward(a, c, cx, cy, 44); b += poly([a, c, [(a[0] + c[0]) / 2 + n[0], (a[1] + c[1]) / 2 + n[1]]]); }
    return svg(160, 160, b, 140);
  })();

  // no. 22 · pola ubin (segi enam, persegi, segitiga)
  var TESS = (function () {
    var b = '', s = 22;
    [[110, 95]].forEach(function (c) { b += hexWithSquares(c[0], c[1], s, true).svg; });
    return svg(220, 190, b, 230);
  })();

  // no. 24 · jadwal kereta
  var TIMETABLE = '<table class="res-table" style="max-width:320px;margin:6px auto;text-align:center">' +
    '<tr><th>Station</th><th>Train A</th><th>Train B</th></tr>' +
    '<tr><td><b>North Point</b></td><td>08:10</td><td>09:15</td></tr>' +
    '<tr><td><b>East Village</b></td><td>08:40</td><td>09:45</td></tr>' +
    '<tr><td><b>South Bridge</b></td><td>09:20</td><td>10:25</td></tr>' +
    '<tr><td><b>West End</b></td><td>09:55</td><td>10:50</td></tr></table>';

  // no. 25 · dua persegi panjang 6 cm × 2 cm
  var JOIN = svg(320, 160, '<text x="60" y="20" font-size="12" text-anchor="middle">6 cm</text><text x="4" y="48" font-size="12">2 cm</text>' +
    poly([[30, 28], [90, 28], [90, 58], [30, 58]]) + '<text x="60" y="80" font-size="11" text-anchor="middle" font-weight="bold">not to scale</text>' +
    poly([[170, 10], [260, 10], [260, 40], [170, 40]]) + poly([[170, 40], [200, 40], [200, 150], [170, 150]]) +
    '<text x="275" y="90" font-size="11" font-weight="bold">not to scale</text>', 330);

  /* ---------------- 25 soal, urutan asli ---------------- */
  q(1, 'math/time', 1, {
    q: 'Which digital time shows "quarter to eight in the morning"?', qId: 'Jam digital mana yang menunjukkan "pukul delapan kurang seperempat pagi"?',
    options: ['07:45', '08:15', '19:45', '20:15'], keepOrder: true,
    hint: 'Quarter to eight = 15 menit SEBELUM jam 8. Pagi = jam 12 jam pertama.',
    explain: 'Quarter to eight is 15 minutes before 8:00, which is 7:45. In the morning, so 07:45.',
    explainId: 'Delapan kurang seperempat = 15 menit sebelum 8:00, yaitu 7:45. Pagi hari, jadi 07:45.'
  });
  q(2, 'math/2d-shapes', 2, {
    q: 'Which shape has <b>one</b> line of symmetry?', qId: 'Bangun mana yang punya SATU garis simetri?',
    options: [S_TRAP, S_SQUARE, S_RECT, S_HEX],
    hint: 'Hitung garis lipatnya: persegi 4, persegi panjang 2, segi enam beraturan 6.',
    explain: 'The trapezium has only one line of symmetry (down the middle). The square has 4, the rectangle 2 and the regular hexagon 6.',
    explainId: 'Trapesium sama kaki hanya punya satu garis simetri (tegak di tengah). Persegi punya 4, persegi panjang 2, dan segi enam beraturan 6.'
  });
  q(3, 'math/add-subtract', 1, {
    q: 'A farmer collects 456 eggs in the morning. He collects another 85 eggs in the afternoon. How many eggs does he have in total?',
    qId: 'Seorang petani mengumpulkan 456 telur di pagi hari dan 85 telur lagi di sore hari. Berapa jumlah telurnya?',
    options: ['541', '371', '531', '631'],
    hint: 'Jumlahkan bersusun: 456 + 85. Jangan lupa menyimpan.',
    help: { widget: 'column', params: { a: 456, b: 85, op: '+' }, caption: 'Jumlahkan bersusun.' },
    explain: '456 + 85 = 541.', explainId: '456 + 85 = 541.'
  });
  q(4, 'math/fractions', 1, {
    q: 'Complete the calculation: 3/7 + 2/7 = …', qId: 'Lengkapi: 3/7 + 2/7 = …',
    options: ['5/7', '1/7', '3/7', '5/14'],
    hint: 'Penyebutnya sama → jumlahkan pembilangnya saja.',
    help: { widget: 'fraction-add', params: { a: 3, b: 2, den: 7 }, caption: 'Gabungkan bagiannya.' },
    explain: 'Same denominator: 3 + 2 = 5, so 5/7. The denominator stays 7.', explainId: 'Penyebut sama: 3 + 2 = 5, jadi 5/7. Penyebut tetap 7.'
  });
  q(5, 'math/add-subtract', 1, {
    q: 'What is the missing number? <b>100 − □ = 63</b>', qId: 'Berapa angka yang hilang? 100 − □ = 63',
    options: ['37', '27', '47', '163'],
    hint: 'Pakai kebalikannya: 100 − 63 = ?',
    explain: '100 − 63 = 37, so 100 − 37 = 63.', explainId: '100 − 63 = 37, jadi 100 − 37 = 63.'
  });
  q(6, 'math/fractions', 1, {
    q: 'Which fraction is larger than 1/2?', qId: 'Pecahan mana yang lebih besar dari 1/2?',
    options: ['3/4', '1/3', '1/4', '2/5'],
    hint: 'Bandingkan dengan setengah: pembilang lebih dari setengah penyebut?',
    help: { widget: 'fraction-compare', params: { list: [[1, 2], [3, 4]] }, caption: 'Bandingkan panjang batangnya.' },
    explain: '3/4 is more than half (2/4). 1/3, 1/4 and 2/5 are all less than 1/2.', explainId: '3/4 lebih dari setengah (2/4). 1/3, 1/4, dan 2/5 semuanya kurang dari 1/2.'
  });
  q(7, 'math/area-perimeter', 3, {
    q: 'Ali eats some of a chocolate bar. The rest of the chocolate bar is shown on a grid of centimetre squares. The best estimate for the area of the rest of the chocolate bar is ____ cm².',
    qId: 'Ali memakan sebagian cokelat. Sisa cokelat digambar di kertas petak sentimeter. Perkiraan terbaik luas sisa cokelat adalah ____ cm².',
    visual: CHOC, options: ['16', '13', '14', '19'], keepOrder: true,
    hint: 'Hitung petak penuh dulu. Petak yang setengah atau lebih dihitung 1, kurang dari setengah tidak dihitung.',
    help: { widget: 'area-estimate', params: {}, caption: 'Cara memperkirakan luas.' },
    explain: 'There are 15 whole squares, and the part squares make about 1 more square, so about 16 cm².',
    explainId: 'Ada 15 petak penuh, dan petak-petak sebagian kira-kira menjadi 1 petak lagi, jadi sekitar 16 cm².'
  });
  q(8, 'math/fractions', 2, {
    q: 'What percentage of the diagram is shaded grey?', qId: 'Berapa persen diagram yang diarsir abu-abu?',
    visual: PCT, options: ['36%', '30%', '39%', '42%'], keepOrder: true,
    hint: 'Ada 100 kotak. Hitung kotak abu-abu: itulah persennya.',
    help: { widget: 'percent-grid', params: { k: 36 }, caption: '36 dari 100 kotak.' },
    explain: '36 of the 100 squares are grey, so 36/100 = 36%.', explainId: '36 dari 100 kotak berwarna abu-abu, jadi 36/100 = 36%.'
  });
  q(9, 'math/multiplication', 2, {
    q: 'A baker bakes 85 loaves of bread every day. How many loaves of bread does he bake in 7 days?',
    qId: 'Seorang tukang roti membuat 85 roti setiap hari. Berapa roti yang ia buat dalam 7 hari?',
    options: ['595', '585', '605', '695'],
    hint: '85 × 7 → (80 × 7) + (5 × 7).',
    help: { widget: 'grid-method', params: { a: 85, b: 7 }, caption: 'Metode kotak.' },
    explain: '80 × 7 = 560 and 5 × 7 = 35. 560 + 35 = 595.', explainId: '80 × 7 = 560 dan 5 × 7 = 35. 560 + 35 = 595.'
  });
  q(10, 'math/add-subtract', 1, {
    q: 'Which statement about odd and even numbers is TRUE?', qId: 'Pernyataan mana tentang bilangan ganjil dan genap yang BENAR?',
    options: ['even + odd = odd', 'odd + odd = odd', 'even + odd = even', 'even + even = odd'],
    optionsId: ['genap + ganjil = ganjil', 'ganjil + ganjil = ganjil', 'genap + ganjil = genap', 'genap + genap = ganjil'],
    hint: 'Coba dengan angka kecil: 2 + 3 = ?',
    help: { widget: 'odd-even', params: { a: 2, b: 3 }, caption: 'Pasangkan titik-titiknya.' },
    explain: 'For example 2 + 3 = 5, which is odd. So even + odd = odd.', explainId: 'Misalnya 2 + 3 = 5, hasilnya ganjil. Jadi genap + ganjil = ganjil.'
  });
  q(11, 'math/fractions', 1, {
    q: 'Here is a bag containing 36 sweets. Calculate 1/4 of the number of sweets in the bag.', qId: 'Ada kantong berisi 36 permen. Hitung 1/4 dari jumlah permen di kantong.',
    visual: '<div style="text-align:center;font-size:46px">🛍️🍬</div>', options: ['9', '6', '7', '8'], keepOrder: true,
    hint: '1/4 = dibagi 4.',
    help: { widget: 'fraction-of', params: { n: 36, den: 4, num: 1 }, caption: 'Bagi menjadi 4 kelompok.' },
    explain: '36 ÷ 4 = 9.', explainId: '36 ÷ 4 = 9.'
  });
  q(12, 'math/multiplication', 1, {
    q: 'Which of these numbers is a factor of 24?', qId: 'Bilangan mana yang merupakan faktor dari 24?',
    options: ['8', '5', '7', '10'],
    hint: 'Faktor membagi 24 habis tanpa sisa.',
    explain: '24 ÷ 8 = 3 with no remainder, so 8 is a factor of 24.', explainId: '24 ÷ 8 = 3 tanpa sisa, jadi 8 adalah faktor 24.'
  });
  q(13, 'math/area-perimeter', 1, {
    q: 'Here is a rectangle drawn on a grid of centimetre squares (each square side is 1 cm). What is the perimeter of the rectangle?',
    qId: 'Ada persegi panjang di kertas petak sentimeter (setiap sisi kotak 1 cm). Berapa keliling persegi panjang itu?',
    visual: RECT13, options: ['20 cm', '16 cm', '24 cm', '36 cm'], keepOrder: true,
    hint: 'Hitung panjang dan lebarnya dalam kotak, lalu jumlahkan semua sisi.',
    help: { widget: 'rectangle', params: { l: 8, w: 2 }, caption: 'Jalan mengelilingi tepinya.' },
    explain: 'The rectangle is 8 cm long and 2 cm wide. 8 + 2 + 8 + 2 = 20 cm.', explainId: 'Panjangnya 8 cm dan lebarnya 2 cm. 8 + 2 + 8 + 2 = 20 cm.'
  });
  q(14, 'math/numbers', 2, {
    q: 'The term-to-term rule for this sequence is <b>add four</b> each time: <b>252, 256, 260, 264, 268, …</b> Which of these numbers does NOT belong to the sequence?',
    qId: 'Aturan barisan ini adalah tambah 4: 252, 256, 260, 264, 268, … Bilangan mana yang TIDAK termasuk barisan ini?',
    options: ['278', '272', '276', '280'],
    hint: 'Lanjutkan barisannya: 272, 276, 280, …',
    explain: 'The sequence continues 272, 276, 280… 278 is not in it.', explainId: 'Barisan berlanjut 272, 276, 280… 278 tidak termasuk.'
  });
  q(15, 'math/3d-shapes', 2, {
    q: 'Which 3D shape can be made with this net?', qId: 'Bangun ruang apa yang bisa dibuat dari jaring-jaring ini?',
    visual: NET15, options: ['Hexagonal prism', 'Cuboid', 'Square-based pyramid', 'Hexagon-based pyramid'],
    optionsId: ['Prisma segi enam', 'Balok', 'Limas segi empat', 'Limas segi enam'],
    hint: 'Ada 2 segi enam (atas dan bawah) dan 6 persegi panjang di sisi.',
    explain: 'Two hexagons and six rectangles fold into a hexagonal prism.', explainId: 'Dua segi enam dan enam persegi panjang bisa dilipat menjadi prisma segi enam.'
  });
  q(16, 'math/3d-shapes', 1, {
    q: 'How many faces does a triangular prism have?', qId: 'Berapa banyak sisi (faces) prisma segitiga?',
    visual: PRISM, options: ['5', '3', '4', '6'], keepOrder: true,
    hint: '2 segitiga + 3 persegi panjang.',
    help: { widget: 'solid-3d', params: { only: ['prism'] }, caption: 'Putar prismanya.' },
    explain: '2 triangles + 3 rectangles = 5 faces.', explainId: '2 segitiga + 3 persegi panjang = 5 sisi.'
  });
  q(17, 'math/numbers', 1, {
    q: 'Which number has the digit 8 in the <b>hundreds</b> place?', qId: 'Bilangan mana yang angka 8-nya berada di tempat RATUSAN?',
    options: ['25 845', '38 245', '23 485', '21 458'],
    hint: 'Dari kanan: satuan, puluhan, ratusan.',
    help: { widget: 'place-value', params: { start: 5845 }, caption: 'Lihat kolom ratusan.' },
    explain: 'In 25 845 the 8 is in the hundreds column (800).', explainId: 'Pada 25 845, angka 8 ada di kolom ratusan (800).'
  });
  q(18, 'math/fractions', 1, {
    q: 'Which shape has been divided into <b>quarters</b>?', qId: 'Bangun mana yang dibagi menjadi empat bagian SAMA BESAR (perempat)?',
    options: [Q18A, Q18B, Q18C, Q18D],
    hint: 'Perempat = 4 bagian yang SAMA besar.',
    explain: 'The square cut by both diagonals has 4 equal parts, so each part is a quarter.', explainId: 'Persegi yang dipotong kedua diagonalnya punya 4 bagian sama besar, jadi setiap bagian adalah seperempat.'
  });
  q(19, 'math/numbers', 2, {
    q: 'The temperature in a freezer is <b>−4 °C</b>. The temperature drops by <b>3 °C</b>. What is the new temperature?',
    qId: 'Suhu di dalam freezer −4 °C. Suhunya turun 3 °C. Berapa suhu sekarang?',
    options: ['−7 °C', '−1 °C', '1 °C', '7 °C'], keepOrder: true,
    hint: 'Turun = makin dingin = makin jauh di bawah 0.',
    help: { widget: 'thermometer', params: { start: -4, target: -7 }, caption: 'Turunkan 3 derajat.' },
    explain: '−4 − 3 = −7 °C.', explainId: '−4 turun 3 = −7 °C.'
  });
  q(20, 'math/3d-shapes', 3, {
    q: 'Which is NOT a net of a pyramid?', qId: 'Mana yang BUKAN jaring-jaring limas?',
    options: [Q20B, Q20A, Q20C, Q20D],
    hint: 'Limas punya SATU alas, dan semua sisi tegaknya segitiga yang bertemu di satu titik.',
    explain: 'A pyramid has only one base. The net with two squares (and triangles on both ends) cannot fold into a pyramid.',
    explainId: 'Limas hanya punya satu alas. Jaring-jaring dengan dua persegi (dan segitiga di kedua ujung) tidak bisa dilipat menjadi limas.'
  });
  q(21, 'math/add-subtract', 1, {
    q: 'A large water tank holds 850 litres of water. A gardener uses 375 litres to water the plants. How much water is left in the tank?',
    qId: 'Tangki air berisi 850 liter. Tukang kebun memakai 375 liter untuk menyiram tanaman. Berapa liter air yang tersisa?',
    options: ['475 litres', '425 litres', '485 litres', '525 litres'], optionsId: ['475 liter', '425 liter', '485 liter', '525 liter'],
    hint: '850 − 375. Pinjam dari kolom sebelah kiri jika perlu.',
    help: { widget: 'column', params: { a: 850, b: 375, op: '-' }, caption: 'Kurangkan bersusun.' },
    explain: '850 − 375 = 475 litres.', explainId: '850 − 375 = 475 liter.'
  });
  q(22, 'math/2d-shapes', 2, {
    q: 'Look at the tessellation pattern. Which 2D shape is NOT used to create this pattern?', qId: 'Perhatikan pola ubin. Bangun datar mana yang TIDAK dipakai pada pola ini?',
    visual: TESS, options: ['Pentagon', 'Triangle', 'Square', 'Hexagon'], optionsId: ['Segi lima', 'Segitiga', 'Persegi', 'Segi enam'],
    hint: 'Hitung sisi setiap bangun pada pola.',
    explain: 'The pattern uses hexagons, squares and triangles. There are no pentagons.', explainId: 'Pola memakai segi enam, persegi, dan segitiga. Tidak ada segi lima.'
  });
  q(23, 'math/3d-shapes', 2, {
    q: 'I have 5 faces in total. Two faces are triangles and three faces are rectangles. I have 6 vertices. What am I?',
    qId: 'Aku punya 5 sisi: dua segitiga dan tiga persegi panjang. Aku punya 6 titik sudut. Siapa aku?',
    options: ['Triangular prism', 'Triangle-based pyramid', 'Square-based pyramid', 'Pentagonal prism'],
    optionsId: ['Prisma segitiga', 'Limas segitiga', 'Limas segi empat', 'Prisma segi lima'],
    hint: '2 segitiga di ujung + 3 persegi panjang di samping.',
    explain: 'A triangular prism has 2 triangular faces, 3 rectangular faces and 6 vertices.', explainId: 'Prisma segitiga punya 2 sisi segitiga, 3 sisi persegi panjang, dan 6 titik sudut.'
  });
  q(24, 'math/time', 2, {
    q: 'Here is a train timetable. How long does the journey take from North Point to West End on Train B?',
    qId: 'Ini jadwal kereta. Berapa lama perjalanan dari North Point ke West End dengan Kereta B?',
    visual: TIMETABLE, options: ['1 hour 35 minutes', '1 hour 25 minutes', '1 hour 45 minutes', '1 hour 55 minutes'],
    optionsId: ['1 jam 35 menit', '1 jam 25 menit', '1 jam 45 menit', '1 jam 55 menit'], keepOrder: false,
    hint: 'Kereta B: 09:15 → 10:50. Lompat ke 10:15 dulu (1 jam), lalu ke 10:50.',
    help: { widget: 'time-jumps', params: { from: '09:15', to: '10:50' }, caption: 'Lompat dari 09:15 ke 10:50.' },
    explain: '09:15 → 10:15 is 1 hour, 10:15 → 10:50 is 35 minutes. Total 1 hour 35 minutes.', explainId: '09:15 → 10:15 = 1 jam, 10:15 → 10:50 = 35 menit. Total 1 jam 35 menit.'
  });
  q(25, 'math/area-perimeter', 2, {
    q: 'Here is a rectangle, 6 cm by 2 cm. Two of these rectangles are joined to make a new shape. Calculate the area of the new shape.',
    qId: 'Ada persegi panjang 6 cm × 2 cm. Dua persegi panjang ini digabung menjadi bangun baru. Hitung luas bangun baru itu.',
    visual: JOIN, options: ['24 cm²', '12 cm²', '18 cm²', '36 cm²'], keepOrder: true,
    hint: 'Luas satu persegi panjang = 6 × 2. Ada dua.',
    help: { widget: 'rectangle', params: { l: 6, w: 2 }, caption: 'Luas satu persegi panjang.' },
    explain: 'One rectangle: 6 × 2 = 12 cm². Two rectangles: 12 + 12 = 24 cm².', explainId: 'Satu persegi panjang: 6 × 2 = 12 cm². Dua: 12 + 12 = 24 cm².'
  });

  window.EASE_PAPERS = window.EASE_PAPERS || {};
  window.EASE_PAPERS['math-2526'] = paper;
})();
