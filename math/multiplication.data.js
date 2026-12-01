/*
 * MATH · UNIT 5 MULTIPLICATION, MULTIPLES AND FACTORS (EASE 1, 2 soal)
 * 5.1 Tables, multiples and factors · 5.2 Multiplication
 */
window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['math/multiplication'] = [
  {
    id: 'mu-01', type: 'mcq', level: 1,
    q: '7 × 8 = ?',
    qId: '7 × 8 = ?',
    options: ['54', '56', '63', '48'], answer: '56',
    hint: '7 × 8 = 8 × 7. Ingat: 5, 6, 7, 8 → 56 = 7 × 8.',
    help: { widget: 'hundred-square', params: { n: 7, pick: false }, caption: 'Hitung kelipatan 7 sampai yang ke-8.' },
    explain: '7 × 8 = 56.'
  },
  {
    id: 'mu-02', type: 'short', level: 1,
    q: '9 × 6 = ?',
    qId: '9 × 6 = ?',
    answer: ['54'],
    hint: '10 × 6 = 60, lalu kurangi 6.',
    help: { widget: 'hundred-square', params: { n: 9, pick: false }, caption: 'Kelipatan 9 yang ke-6.' },
    explain: '10 × 6 − 6 = 54.'
  },
  {
    id: 'mu-03', type: 'short', level: 1,
    q: '4 × ☐ = 36',
    qId: '4 × ☐ = 36',
    answer: ['9'],
    hint: '36 ÷ 4 = …',
    explain: '36 ÷ 4 = 9, so 4 × 9 = 36.'
  },
  {
    id: 'mu-04', type: 'mcq', level: 1,
    q: 'Which number is a <b>multiple of 6</b>?',
    qId: 'Bilangan mana yang merupakan kelipatan 6?',
    options: ['16', '26', '42', '52'], answer: '42',
    hint: 'Kelipatan 6: 6, 12, 18, 24, 30, 36, 42, …',
    help: { widget: 'hundred-square', params: { n: 6, pick: false }, caption: 'Kotak berwarna = kelipatan 6.' },
    explain: '6 × 7 = 42.'
  },
  {
    id: 'mu-05', type: 'mcq', level: 2,
    q: 'Which number is a multiple of <b>both 3 and 4</b>?',
    qId: 'Bilangan mana yang merupakan kelipatan 3 sekaligus kelipatan 4?',
    options: ['16', '18', '24', '30'], answer: '24',
    hint: 'Cek setiap pilihan: apakah bisa dibagi 3? Apakah bisa dibagi 4?',
    help: { widget: 'hundred-square', params: { n: 3, also: 4 }, caption: 'Kotak bergaris tebal = kelipatan keduanya.' },
    explain: '24 = 3 × 8 and 24 = 4 × 6. It is a common multiple of 3 and 4.'
  },
  {
    id: 'mu-06', type: 'mcq', level: 1,
    q: 'Multiples of 5 always end in…',
    qId: 'Kelipatan 5 selalu berakhiran…',
    options: ['0 or 5', '5 only', '0 only', 'an even number'], answer: '0 or 5',
    hint: '5, 10, 15, 20, 25, …',
    help: { widget: 'hundred-square', params: { n: 5, pick: false }, caption: 'Lihat angka terakhirnya.' },
    explain: '5, 10, 15, 20 … always end in 0 or 5.'
  },
  {
    id: 'mu-07', type: 'mcq', level: 1,
    q: 'What are <b>all</b> the factors of 12?',
    qId: 'Apa saja SEMUA faktor dari 12?',
    options: ['1, 2, 3, 4, 6, 12', '2, 3, 4, 6', '1, 2, 4, 6, 12', '12, 24, 36, 48'], answer: '1, 2, 3, 4, 6, 12',
    hint: 'Cari pasangan: 1 × 12, 2 × 6, 3 × 4.',
    help: { widget: 'array', params: { n: 12 }, caption: 'Susun 12 titik dalam baris yang sama.' },
    explain: 'Factor pairs of 12: (1, 12), (2, 6), (3, 4). Factors: 1, 2, 3, 4, 6, 12. (12, 24, 36 are multiples, not factors.)'
  },
  {
    id: 'mu-08', type: 'mcq', level: 1,
    q: 'Which is a <b>factor pair</b> of 18?',
    qId: 'Manakah pasangan faktor dari 18?',
    options: ['3 and 6', '4 and 5', '2 and 8', '3 and 5'], answer: '3 and 6',
    hint: 'Dua bilangan yang jika dikalikan = 18.',
    help: { widget: 'array', params: { n: 18 }, caption: 'Coba 3 baris.' },
    explain: '3 × 6 = 18.'
  },
  {
    id: 'mu-09', type: 'mcq', level: 2,
    q: 'Which number is <b>not</b> a factor of 24?',
    qId: 'Bilangan mana yang BUKAN faktor dari 24?',
    options: ['3', '5', '6', '8'], answer: '5', keepOrder: true,
    hint: 'Apakah 24 bisa dibagi rata dengan 5?',
    help: { widget: 'array', params: { n: 24 }, caption: 'Coba 5 baris: ada sisa?' },
    explain: '24 ÷ 5 = 4 remainder 4. So 5 is not a factor of 24.'
  },
  {
    id: 'mu-10', type: 'mcq', level: 1,
    q: '6 × 40 = ?',
    qId: '6 × 40 = ?',
    options: ['24', '240', '2 400', '46'], answer: '240',
    hint: '6 × 4 = 24, lalu × 10.',
    help: { widget: 'times-ten', params: { start: 24 }, caption: '24 × 10 = ?' },
    explain: '6 × 4 = 24, 24 × 10 = 240.'
  },
  {
    id: 'mu-11', type: 'mcq', level: 2,
    q: 'Work out 34 × 6.',
    qId: 'Hitung 34 × 6.',
    options: ['204', '184', '194', '214'], answer: '204',
    hint: '30 × 6 = 180, 4 × 6 = 24.',
    help: { widget: 'grid-method', params: { a: 34, b: 6 }, caption: 'Tekan Next step.' },
    explain: '180 + 24 = 204.'
  },
  {
    id: 'mu-12', type: 'short', level: 2,
    q: 'Work out 53 × 4.',
    qId: 'Hitung 53 × 4.',
    answer: ['212'],
    hint: '50 × 4 = 200, 3 × 4 = 12.',
    help: { widget: 'grid-method', params: { a: 53, b: 4 }, caption: 'Tekan Next step.' },
    explain: '200 + 12 = 212.'
  },
  {
    id: 'mu-13', type: 'mcq', level: 1,
    q: 'Which shows the grid method for <b>27 × 5</b>?',
    qId: 'Mana yang menunjukkan metode kotak untuk 27 × 5?',
    options: ['20 × 5 + 7 × 5', '27 + 5', '2 × 5 + 7 × 5', '20 × 7 + 5'], answer: '20 × 5 + 7 × 5',
    hint: 'Pecah 27 menjadi puluhan dan satuan.',
    help: { widget: 'grid-method', params: { a: 27, b: 5 }, caption: 'Tekan Next step.' },
    explain: '27 = 20 + 7, so 27 × 5 = 20 × 5 + 7 × 5 = 100 + 35 = 135.'
  },
  {
    id: 'mu-14', type: 'mcq', level: 2,
    q: 'There are 25 pencils in a box. How many pencils are there in <b>8</b> boxes?',
    qId: 'Ada 25 pensil dalam satu kotak. Berapa pensil dalam 8 kotak?',
    options: ['200', '33', '175', '225'], answer: '200',
    hint: '8 × 25. Ingat 4 × 25 = 100.',
    help: { widget: 'grid-method', params: { a: 25, b: 8 }, caption: 'Tekan Next step.' },
    explain: '8 × 25 = 160 + 40 = 200.'
  },
  {
    id: 'mu-15', type: 'essay', level: 3,
    q: 'Explain how to work out <b>46 × 3</b> using the grid method.',
    qId: 'Jelaskan cara menghitung 46 × 3 dengan metode kotak.',
    hint: 'Pecah, kalikan masing-masing, lalu jumlahkan.',
    help: { widget: 'grid-method', params: { a: 46, b: 3 }, caption: 'Tekan Next step.' },
    model: 'I split 46 into 40 and 6. 40 × 3 = 120 and 6 × 3 = 18. Then I add them: 120 + 18 = 138.',
    modelId: 'Pecah 46 menjadi 40 dan 6. 40 × 3 = 120 dan 6 × 3 = 18. Lalu jumlahkan: 120 + 18 = 138.',
    checklist: ['Splits 46 into 40 and 6', '40 × 3 = 120', '6 × 3 = 18', '120 + 18 = 138'],
    explain: 'partition → multiply → add.'
  }
];
