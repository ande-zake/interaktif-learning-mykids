/*
 * MATH · UNIT 7 FRACTIONS + UNIT 11 FRACTIONS AND PERCENTAGES + 13.2 (EASE 1, 6 soal)
 * 7.1 Understanding fractions · 7.2 Fractions as operators · 11.1 Equivalence, comparing and ordering
 * 11.2 Percentages · 13.2 Adding and subtracting fractions with the same denominator
 */
(function () {
  var M = window.TamanMath;
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['math/fractions'] = [
    // 7.1
    {
      id: 'fr-01', type: 'mcq', level: 1,
      q: 'What fraction of the bar is shaded?',
      qId: 'Berapa bagian batang yang diarsir?',
      visual: M.barSVG(3, 8, { h: 40 }),
      options: ['3/8', '3/5', '5/8', '8/3'], answer: '3/8',
      hint: 'Hitung bagian yang diarsir (atas) dan semua bagian (bawah).',
      help: { widget: 'fraction-bar', params: { den: 8, target: [3, 8] }, caption: 'Arsir 3 dari 8 bagian.' },
      explain: '3 parts out of 8 equal parts are shaded: 3/8.'
    },
    {
      id: 'fr-02', type: 'mcq', level: 1,
      q: 'In the fraction 5/6, what is the <b>denominator</b>?',
      qId: 'Pada pecahan 5/6, mana penyebutnya (denominator)?',
      options: ['6', '5', '11', '1'], answer: '6', keepOrder: true,
      hint: 'Denominator = angka bawah = jumlah bagian yang sama.',
      help: { widget: 'fraction-bar', params: { den: 6, target: [5, 6] }, caption: 'Lihat keterangan di bawah batang.' },
      explain: 'The denominator (bottom number) 6 tells us the whole is split into 6 equal parts.'
    },
    // 7.2 Fractions as operators
    {
      id: 'fr-03', type: 'mcq', level: 1,
      q: 'What is 1/4 of 20?',
      qId: 'Berapa 1/4 dari 20?',
      options: ['5', '4', '80', '24'], answer: '5', keepOrder: true,
      hint: '1/4 of 20 = 20 ÷ 4.',
      help: { widget: 'fraction-of', params: { n: 20, den: 4, num: 1 }, caption: 'Bagi 20 kue menjadi 4 kelompok.' },
      explain: '20 ÷ 4 = 5.'
    },
    {
      id: 'fr-04', type: 'short', level: 1,
      q: 'What is 1/3 of 18?',
      qId: 'Berapa 1/3 dari 18?',
      answer: ['6'],
      hint: '18 ÷ 3.',
      help: { widget: 'fraction-of', params: { n: 18, den: 3, num: 1 }, caption: 'Bagi menjadi 3 kelompok.' },
      explain: '18 ÷ 3 = 6.'
    },
    {
      id: 'fr-05', type: 'mcq', level: 2,
      q: 'What is 3/4 of 12?',
      qId: 'Berapa 3/4 dari 12?',
      options: ['9', '3', '4', '16'], answer: '9', keepOrder: true,
      hint: 'Cari 1/4 dulu (12 ÷ 4), lalu kalikan 3.',
      help: { widget: 'fraction-of', params: { n: 12, den: 4, num: 3 }, caption: 'Satu kelompok = 3. Tiga kelompok = ?' },
      explain: '12 ÷ 4 = 3, then 3 × 3 = 9.'
    },
    {
      id: 'fr-06', type: 'mcq', level: 2,
      q: 'Sam has 24 stickers. He gives <b>2/3</b> of them to his sister. How many stickers does he give away?',
      qId: 'Sam punya 24 stiker. Ia memberikan 2/3 kepada adiknya. Berapa stiker yang diberikan?',
      options: ['16', '8', '12', '22'], answer: '16',
      hint: '24 ÷ 3 = 8. Lalu × 2.',
      help: { widget: 'fraction-of', params: { n: 24, den: 3, num: 2, item: '⭐' }, caption: 'Lihat 2 kelompok yang diwarnai.' },
      explain: '1/3 of 24 = 8, so 2/3 of 24 = 16.'
    },
    // 11.1 Equivalence, comparing, ordering
    {
      id: 'fr-07', type: 'mcq', level: 1,
      q: 'Which fraction is <b>equivalent</b> to 1/2?',
      qId: 'Pecahan mana yang senilai dengan 1/2?',
      options: ['3/6', '2/6', '1/4', '2/3'], answer: '3/6',
      hint: 'Pembilangnya setengah dari penyebut.',
      help: { widget: 'fraction-compare', params: { list: [[1, 2], [3, 6], [2, 6]] }, caption: 'Bandingkan panjang bagian oranye.' },
      explain: '1/2 = 3/6 (multiply top and bottom by 3).'
    },
    {
      id: 'fr-08', type: 'mcq', level: 1,
      q: 'Which is <b>larger</b>: 2/5 or 4/5?',
      qId: 'Mana yang lebih besar: 2/5 atau 4/5?',
      options: ['4/5', '2/5', 'They are equal.'], answer: '4/5', keepOrder: true,
      hint: 'Penyebutnya sama, jadi bandingkan pembilangnya.',
      help: { widget: 'fraction-compare', params: { list: [[2, 5], [4, 5]] }, caption: 'Bandingkan bagian oranye.' },
      explain: 'Same denominator: 4 fifths is more than 2 fifths.'
    },
    {
      id: 'fr-09', type: 'mcq', level: 2,
      q: 'Which is <b>larger</b>: 1/3 or 1/5?',
      qId: 'Mana yang lebih besar: 1/3 atau 1/5?',
      options: ['1/3', '1/5', 'They are equal.'], answer: '1/3', keepOrder: true,
      hint: 'Pizza dibagi 3 atau dibagi 5: potongan mana yang lebih besar?',
      help: { widget: 'fraction-compare', params: { list: [[1, 3], [1, 5]] }, caption: 'Bandingkan bagian oranye.' },
      explain: 'When the numerator is 1, the bigger the denominator, the smaller the part. 1/3 > 1/5.'
    },
    {
      id: 'fr-10', type: 'mcq', level: 2,
      q: 'Which list is ordered from <b>smallest to largest</b>?',
      qId: 'Urutan mana yang dari terkecil ke terbesar?',
      options: ['1/8, 1/4, 1/2', '1/2, 1/4, 1/8', '1/4, 1/8, 1/2', '1/8, 1/2, 1/4'], answer: '1/8, 1/4, 1/2',
      hint: 'Pembilangnya sama (1). Penyebut terbesar = pecahan terkecil.',
      help: { widget: 'fraction-compare', params: { list: [[1, 8], [1, 4], [1, 2]] }, caption: 'Lihat panjang bagian oranye.' },
      explain: '1/8 < 1/4 < 1/2.'
    },
    // 13.2 Add and subtract (same denominator)
    {
      id: 'fr-11', type: 'mcq', level: 1,
      q: '2/7 + 3/7 = ?',
      qId: '2/7 + 3/7 = ?',
      options: ['5/7', '5/14', '6/7', '5/49'], answer: '5/7',
      hint: 'Jumlahkan pembilangnya saja. Penyebutnya tetap.',
      help: { widget: 'fraction-add', params: { a: 2, b: 3, den: 7 }, caption: 'Tekan Add them.' },
      explain: '2 sevenths + 3 sevenths = 5 sevenths = 5/7.'
    },
    {
      id: 'fr-12', type: 'short', level: 1,
      q: '5/9 − 2/9 = ? (write as a fraction, e.g. 1/9)',
      qId: '5/9 − 2/9 = ? (tulis sebagai pecahan, misalnya 1/9)',
      answer: ['3/9', '1/3'],
      hint: '5 − 2 = 3. Penyebutnya tetap 9.',
      help: { widget: 'fraction-add', params: { a: 5, b: 2, den: 9, op: '-' }, caption: 'Tekan Take away.' },
      explain: '5/9 − 2/9 = 3/9.'
    },
    {
      id: 'fr-13', type: 'mcq', level: 1,
      q: '3/10 + 4/10 = ?',
      qId: '3/10 + 4/10 = ?',
      options: ['7/10', '7/20', '12/10', '1/10'], answer: '7/10',
      hint: 'Penyebut sama → jumlahkan pembilang.',
      help: { widget: 'fraction-add', params: { a: 3, b: 4, den: 10 }, caption: 'Tekan Add them.' },
      explain: '3 + 4 = 7, so 7/10.'
    },
    // 11.2 Percentages
    {
      id: 'fr-14', type: 'mcq', level: 1,
      q: 'What percentage of the 100 square is shaded?',
      qId: 'Berapa persen kotak 100 yang diwarnai?',
      visual: M.hundredSVG(37),
      options: ['37%', '63%', '3.7%', '73%'], answer: '37%',
      hint: 'Hitung baris penuh (10 kotak) lalu sisanya.',
      help: { widget: 'percent-grid', params: { k: 37 }, caption: '3 baris penuh + 7.' },
      explain: '37 out of 100 = 37%.'
    },
    {
      id: 'fr-15', type: 'mcq', level: 1,
      q: '50% is the same as…',
      qId: '50% sama dengan…',
      options: ['1/2', '1/5', '5/10 of 50', '1/50'], answer: '1/2',
      hint: '50 dari 100 = setengah.',
      help: { widget: 'percent-grid', params: { k: 50 }, caption: 'Setengah dari kotak.' },
      explain: '50% = 50/100 = 1/2.'
    },
    {
      id: 'fr-16', type: 'mcq', level: 2,
      q: '1/4 is the same as…',
      qId: '1/4 sama dengan…',
      options: ['25%', '4%', '14%', '40%'], answer: '25%',
      hint: '100 ÷ 4.',
      help: { widget: 'percent-grid', params: { k: 25 }, caption: 'Seperempat dari 100 kotak.' },
      explain: '1/4 = 25/100 = 25%.'
    },
    {
      id: 'fr-17', type: 'essay', level: 3,
      q: 'Lily says 2/7 + 3/7 = 5/14. Explain why she is <b>wrong</b>.',
      qId: 'Lily berkata 2/7 + 3/7 = 5/14. Jelaskan mengapa ia salah.',
      hint: 'Apakah ukuran bagiannya berubah ketika dijumlahkan?',
      help: { widget: 'fraction-add', params: { a: 2, b: 3, den: 7 }, caption: 'Lihat batangnya.' },
      model: 'She is wrong because when the denominators are the same, you only add the numerators. The parts are still sevenths, so the denominator stays 7. 2/7 + 3/7 = 5/7.',
      modelId: 'Ia salah karena jika penyebutnya sama, yang dijumlahkan hanya pembilangnya. Bagiannya tetap per tujuh, jadi penyebutnya tetap 7. 2/7 + 3/7 = 5/7.',
      checklist: ['Only the numerators are added (2 + 3 = 5)', 'The denominator stays the same (7)', 'The parts are still sevenths', 'Correct answer is 5/7'],
      explain: 'Penyebut = ukuran bagian, tidak berubah.'
    }
  ];
})();
