/*
 * MATH · UNIT 3 ADDITION AND SUBTRACTION OF WHOLE NUMBERS (+ 13.1 Adding and subtracting efficiently)
 * EASE 1: 3.1 missing number/operation · 3.2 add & subtract · 3.3 odd and even · 13.1 efficient methods
 */
window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['math/add-subtract'] = [
  // 3.1 Missing number / operation
  {
    id: 'as-01', type: 'mcq', level: 1,
    q: 'What is the missing number? 245 + ☐ = 500',
    qId: 'Berapa bilangan yang hilang? 245 + ☐ = 500',
    options: ['255', '355', '745', '265'], answer: '255',
    hint: 'Gunakan operasi kebalikan: 500 − 245.',
    help: { widget: 'number-line', params: { min: 200, max: 500, step: 50, minor: 5, jumps: [[245, 250, '+5'], [250, 300, '+50'], [300, 500, '+200']] }, caption: 'Hitung maju dari 245 ke 500.' },
    explain: '500 − 245 = 255. Check: 245 + 255 = 500.'
  },
  {
    id: 'as-02', type: 'mcq', level: 1,
    q: 'Which sign goes in the box? 36 ☐ 4 = 9',
    qId: 'Tanda apa yang tepat di kotak? 36 ☐ 4 = 9',
    options: ['+', '−', '×', '÷'], answer: '÷', keepOrder: true,
    hint: 'Hasilnya lebih kecil dari 36. 36 dibagi berapa sama dengan 9?',
    explain: '36 ÷ 4 = 9.'
  },
  {
    id: 'as-03', type: 'short', level: 2,
    q: 'What is the missing number? ☐ − 125 = 300',
    qId: 'Berapa bilangan yang hilang? ☐ − 125 = 300',
    answer: ['425'],
    hint: 'Kebalikan dari dikurangi adalah ditambah: 300 + 125.',
    explain: '300 + 125 = 425. Check: 425 − 125 = 300.'
  },
  // 3.2 Add and subtract
  {
    id: 'as-04', type: 'mcq', level: 1,
    q: 'Work out 2 467 + 1 385.',
    qId: 'Hitung 2 467 + 1 385.',
    options: ['3 852', '3 742', '3 842', '4 852'], answer: '3 852',
    hint: 'Mulai dari ones: 7 + 5 = 12, tulis 2 simpan 1.',
    help: { widget: 'column', params: { a: 2467, b: 1385, op: '+' }, caption: 'Tekan Next step.' },
    explain: '2 467 + 1 385 = 3 852.'
  },
  {
    id: 'as-05', type: 'short', level: 2,
    q: 'Work out 5 003 − 1 248.',
    qId: 'Hitung 5 003 − 1 248.',
    answer: ['3755', '3 755'],
    hint: 'Kolom ones: 3 − 8 tidak bisa. Tukar dari kolom kiri (yang 0 juga harus ditukar dulu).',
    help: { widget: 'column', params: { a: 5003, b: 1248, op: '-' }, caption: 'Tekan Next step.' },
    explain: '5 003 − 1 248 = 3 755. Check: 3 755 + 1 248 = 5 003.'
  },
  {
    id: 'as-06', type: 'mcq', level: 1,
    q: 'Estimate: 3 985 + 2 017 is about…',
    qId: 'Perkirakan: 3 985 + 2 017 kira-kira…',
    options: ['6 000', '5 000', '600', '60 000'], answer: '6 000', keepOrder: true,
    hint: 'Bulatkan: 3 985 ≈ 4 000, 2 017 ≈ 2 000.',
    explain: '4 000 + 2 000 = 6 000.'
  },
  {
    id: 'as-07', type: 'mcq', level: 2,
    q: 'A school has 1 245 books. It buys 368 more. How many books does it have now?',
    qId: 'Sekolah punya 1 245 buku. Sekolah membeli 368 lagi. Berapa buku sekarang?',
    options: ['1 613', '1 513', '877', '1 603'], answer: '1 613',
    hint: '"more" → tambah.',
    help: { widget: 'column', params: { a: 1245, b: 368, op: '+' }, caption: 'Tekan Next step.' },
    explain: '1 245 + 368 = 1 613.'
  },
  {
    id: 'as-08', type: 'mcq', level: 2,
    q: 'Which calculation can you use to <b>check</b> that 742 − 358 = 384?',
    qId: 'Perhitungan mana yang bisa dipakai untuk MENGECEK bahwa 742 − 358 = 384?',
    options: ['384 + 358', '742 + 358', '384 − 358', '742 + 384'], answer: '384 + 358',
    hint: 'Kebalikan dari pengurangan adalah penjumlahan. Jawaban + yang dikurangkan = …',
    explain: '384 + 358 = 742, so the answer is correct. Addition is the inverse of subtraction.'
  },
  // 3.3 Odd and even
  {
    id: 'as-09', type: 'mcq', level: 1,
    q: 'odd + odd = ?',
    qId: 'ganjil + ganjil = ?',
    options: ['always even', 'always odd', 'sometimes odd, sometimes even'], answer: 'always even', keepOrder: true,
    hint: 'Coba 3 + 5, 7 + 1, 9 + 11.',
    help: { widget: 'odd-even', params: { a: 3, b: 5 }, caption: 'Lihat titik sisanya.' },
    explain: 'The two leftover ones make a pair, so odd + odd is always even.'
  },
  {
    id: 'as-10', type: 'mcq', level: 1,
    q: 'Which sum has an <b>odd</b> answer?',
    qId: 'Penjumlahan mana yang hasilnya ganjil?',
    options: ['23 + 14', '15 + 17', '22 + 16', '31 + 19'], answer: '23 + 14',
    hint: 'ganjil + genap = ganjil.',
    help: { widget: 'odd-even', params: { a: 3, b: 4 }, caption: 'Coba odd + even.' },
    explain: '23 is odd and 14 is even. odd + even = odd (37).'
  },
  {
    id: 'as-11', type: 'mcq', level: 3,
    q: 'Ben says: "If I add three odd numbers, the answer is even." Is he correct?',
    qId: 'Ben berkata: "Kalau aku menjumlahkan tiga bilangan ganjil, hasilnya genap." Apakah Ben benar?',
    options: ['No, the answer is always odd.', 'Yes, it is always even.', 'Sometimes odd and sometimes even.'], answer: 'No, the answer is always odd.', keepOrder: true,
    hint: 'odd + odd = even. Lalu even + odd = …',
    help: { widget: 'odd-even', params: { a: 6, b: 3 }, caption: 'Hasil dua ganjil (genap) + satu ganjil lagi.' },
    explain: 'odd + odd = even, then even + odd = odd. Example: 1 + 3 + 5 = 9.'
  },
  {
    id: 'as-12', type: 'mcq', level: 2,
    q: 'even − odd = ?',
    qId: 'genap − ganjil = ?',
    options: ['always odd', 'always even', 'always zero'], answer: 'always odd', keepOrder: true,
    hint: 'Coba 10 − 3, 8 − 5.',
    explain: '10 − 3 = 7, 8 − 5 = 3. even − odd is always odd.'
  },
  // 13.1 Efficient methods
  {
    id: 'as-13', type: 'mcq', level: 1,
    q: 'What is a quick way to work out <b>456 + 99</b>?',
    qId: 'Apa cara cepat menghitung 456 + 99?',
    options: ['456 + 100 − 1', '456 + 100 + 1', '456 − 100 + 1', '456 + 90 + 1'], answer: '456 + 100 − 1',
    hint: '99 = 100 − 1.',
    help: { widget: 'number-line', params: { min: 440, max: 570, step: 10, minor: 5, jumps: [[456, 556, '+100'], [556, 555, '−1']], highlight: 555 }, caption: 'Tambah 100, lalu kurangi 1.' },
    explain: '456 + 100 = 556, then − 1 = 555. This is called compensation.'
  },
  {
    id: 'as-14', type: 'short', level: 2,
    q: 'Work out 634 − 198 using a quick method.',
    qId: 'Hitung 634 − 198 dengan cara cepat.',
    answer: ['436'],
    hint: '198 = 200 − 2. Kurangi 200, lalu tambah 2.',
    help: { widget: 'number-line', params: { min: 420, max: 650, step: 50, minor: 10, jumps: [[634, 434, '−200'], [434, 436, '+2']], highlight: 436 }, caption: 'Kurangi 200, lalu tambah 2.' },
    explain: '634 − 200 = 434, then + 2 = 436.'
  },
  {
    id: 'as-15', type: 'mcq', level: 2,
    q: 'Work out 1 000 − 375.',
    qId: 'Hitung 1 000 − 375.',
    options: ['625', '725', '635', '675'], answer: '625',
    hint: 'Hitung maju dari 375 ke 1 000: +25 → 400, +600 → 1 000.',
    help: { widget: 'number-line', params: { min: 300, max: 1000, step: 100, minor: 25, jumps: [[375, 400, '+25'], [400, 1000, '+600']] }, caption: 'Hitung maju (counting on).' },
    explain: '25 + 600 = 625.'
  },
  {
    id: 'as-16', type: 'essay', level: 3,
    q: 'Explain why odd + odd is <b>always</b> even. Use an example.',
    qId: 'Jelaskan mengapa ganjil + ganjil SELALU genap. Gunakan contoh.',
    hint: 'Pikirkan benda yang dipasang-pasangkan.',
    help: { widget: 'odd-even', params: { a: 5, b: 7 }, caption: 'Lihat dua titik sisa.' },
    model: 'An odd number has one left over when you put it into pairs. When you add two odd numbers, the two left-over ones make a new pair, so everything is in pairs and the answer is even. For example 5 + 7 = 12.',
    modelId: 'Bilangan ganjil punya satu sisa saat dipasangkan. Saat dua bilangan ganjil dijumlahkan, dua sisa itu membentuk pasangan baru, sehingga semua berpasangan dan hasilnya genap. Contoh 5 + 7 = 12.',
    checklist: ['An odd number has one left over in pairs', 'The two left-over ones make a pair', 'So the answer is even', 'Gives an example (e.g. 5 + 7 = 12)'],
    explain: 'Kata kunci: pairs, left over.'
  }
];
