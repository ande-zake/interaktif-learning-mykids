/*
 * MATH · UNIT 1 NUMBERS AND THE NUMBER SYSTEM (EASE 1, 3 soal)
 * 1.1 Counting and sequences · 1.2 More on negative numbers · 1.3 Understanding place value
 */
window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['math/numbers'] = [
  // 1.3 Place value
  {
    id: 'nu-01', type: 'mcq', level: 1,
    q: 'What is the value of the digit <b>7</b> in 4 725?',
    qId: 'Berapa nilai angka 7 pada 4 725?',
    options: ['7', '70', '700', '7 000'], answer: '700', keepOrder: true,
    hint: 'Angka 7 ada di kolom ratusan (hundreds).',
    help: { widget: 'place-value', params: { start: 4725 }, caption: 'Lihat kolom tempat angka 7 berada.' },
    explain: '4 725 = 4 000 + 700 + 20 + 5. The 7 is in the hundreds column, so its value is 700.'
  },
  {
    id: 'nu-02', type: 'mcq', level: 1,
    q: 'Which number is 3 000 + 400 + 6?',
    qId: 'Bilangan mana yang sama dengan 3 000 + 400 + 6?',
    options: ['3 406', '3 460', '346', '30 406'], answer: '3 406',
    hint: 'Tidak ada puluhan, jadi kolom tens diisi 0.',
    help: { widget: 'place-value', params: { target: 3406 }, caption: 'Buat bilangannya di tabel.' },
    explain: '3 thousands, 4 hundreds, 0 tens, 6 ones = 3 406.'
  },
  {
    id: 'nu-03', type: 'short', level: 1,
    q: 'Write the number: 5 thousands, 2 hundreds, 0 tens and 9 ones.',
    qId: 'Tulis bilangannya: 5 ribuan, 2 ratusan, 0 puluhan, dan 9 satuan.',
    answer: ['5209', '5 209'],
    hint: 'Tulis angka per kolom: Th H T O.',
    help: { widget: 'place-value', params: { target: 5209 }, caption: 'Buat bilangannya di tabel.' },
    explain: '5 209'
  },
  {
    id: 'nu-04', type: 'mcq', level: 2,
    q: '4 507 can also be made from…',
    qId: '4 507 juga bisa disusun dari…',
    options: ['45 hundreds and 7 ones', '4 hundreds and 57 ones', '450 tens and 70 ones', '4 thousands and 57 tens'],
    answer: '45 hundreds and 7 ones',
    hint: '4 thousands = 40 hundreds. Tambah 5 hundreds = …',
    help: { widget: 'place-value', params: { start: 4507 }, caption: '4 ribuan = 40 ratusan.' },
    explain: '4 thousands and 5 hundreds = 45 hundreds. 4 500 + 7 = 4 507. This is called regrouping.'
  },
  {
    id: 'nu-05', type: 'short', level: 1,
    q: '36 × 10 = ?',
    qId: '36 × 10 = ?',
    answer: ['360'],
    hint: 'Setiap angka bergeser 1 tempat ke kiri.',
    help: { widget: 'times-ten', params: { start: 36 }, caption: 'Tekan × 10.' },
    explain: 'When you multiply by 10, the digits move one place to the left: 36 → 360.'
  },
  {
    id: 'nu-06', type: 'short', level: 2,
    q: '4 800 ÷ 100 = ?',
    qId: '4 800 ÷ 100 = ?',
    answer: ['48'],
    hint: 'Bagi 100 → angka bergeser 2 tempat ke kanan.',
    help: { widget: 'times-ten', params: { start: 4800 }, caption: 'Tekan ÷ 100.' },
    explain: 'Dividing by 100 moves the digits two places to the right: 4 800 → 48.'
  },
  {
    id: 'nu-07', type: 'mcq', level: 1,
    q: 'Which number is <b>100 times</b> bigger than 52?',
    qId: 'Bilangan mana yang 100 kali lebih besar dari 52?',
    options: ['520', '5 200', '52 000', '152'], answer: '5 200',
    hint: '× 100 → bergeser 2 tempat ke kiri.',
    help: { widget: 'times-ten', params: { start: 52 }, caption: 'Tekan × 100.' },
    explain: '52 × 100 = 5 200.'
  },
  {
    id: 'nu-08', type: 'mcq', level: 2,
    q: 'Round 3 476 to the nearest <b>100</b>.',
    qId: 'Bulatkan 3 476 ke ratusan terdekat.',
    options: ['3 400', '3 500', '3 480', '4 000'], answer: '3 500',
    hint: 'Lihat angka puluhan: 7. Apakah 5 atau lebih?',
    help: { widget: 'number-line', params: { min: 3400, max: 3500, step: 50, minor: 10, marks: [3476], highlight: 3500, caption: '3 476 lebih dekat ke 3 500.' }, caption: 'Lihat garis bilangan.' },
    explain: '3 476 is between 3 400 and 3 500. It is closer to 3 500 (the tens digit 7 is 5 or more, so round up).'
  },
  {
    id: 'nu-09', type: 'mcq', level: 1,
    q: 'Round 645 to the nearest <b>10</b>.',
    qId: 'Bulatkan 645 ke puluhan terdekat.',
    options: ['640', '650', '600', '700'], answer: '650',
    hint: 'Kalau angka satuannya 5, bulatkan ke ATAS.',
    help: { widget: 'number-line', params: { min: 640, max: 650, step: 5, minor: 1, marks: [645], highlight: 650, caption: '5 → bulatkan ke atas.' }, caption: 'Lihat garis bilangan.' },
    explain: '645 is exactly halfway, and we round 5 up, so 645 → 650.'
  },
  {
    id: 'nu-10', type: 'mcq', level: 1,
    q: 'Which is the <b>largest</b> number?',
    qId: 'Manakah bilangan terbesar?',
    options: ['4 099', '4 909', '4 990', '4 009'], answer: '4 990',
    hint: 'Ribuannya sama (4). Bandingkan ratusannya, lalu puluhannya.',
    help: { widget: 'place-value', params: { start: 4990 }, caption: 'Bandingkan kolom demi kolom dari kiri.' },
    explain: 'All have 4 thousands. 4 909 and 4 990 have 9 hundreds. Then compare tens: 9 tens > 0 tens, so 4 990 is the largest.'
  },
  // 1.2 Negative numbers
  {
    id: 'nu-11', type: 'mcq', level: 1,
    q: 'The temperature is 3 °C. It falls by 5 degrees. What is the new temperature?',
    qId: 'Suhu 3 °C. Suhu turun 5 derajat. Berapa suhu sekarang?',
    options: ['−2 °C', '2 °C', '−8 °C', '8 °C'], answer: '−2 °C',
    hint: 'Turun 3 derajat sampai 0, lalu turun 2 lagi.',
    help: { widget: 'thermometer', params: { start: 3, target: -2 }, caption: 'Tekan "colder" 5 kali.' },
    explain: '3 → 0 is 3 degrees, then 2 more degrees below zero → −2 °C.'
  },
  {
    id: 'nu-12', type: 'mcq', level: 1,
    q: 'Which temperature is the <b>coldest</b>?',
    qId: 'Suhu mana yang paling dingin?',
    options: ['−8 °C', '−3 °C', '0 °C', '4 °C'], answer: '−8 °C', keepOrder: true,
    hint: 'Makin jauh di bawah 0, makin dingin.',
    help: { widget: 'thermometer', params: { start: -8 }, caption: 'Lihat posisi −8 °C.' },
    explain: '−8 is the furthest below zero, so it is the coldest.'
  },
  {
    id: 'nu-13', type: 'short', level: 2,
    q: 'What number is 4 less than 1?',
    qId: 'Bilangan berapa yang 4 lebih kecil dari 1?',
    answer: ['-3', '−3', 'minus 3', 'negative 3'],
    hint: 'Mundur 4 langkah dari 1 di garis bilangan.',
    help: { widget: 'number-line', params: { min: -5, max: 5, step: 1, jumps: [[1, 0, '−1'], [0, -1, '−1'], [-1, -2, '−1'], [-2, -3, '−1']], highlight: -3 }, caption: 'Hitung mundur melewati 0.' },
    explain: '1 → 0 → −1 → −2 → −3.'
  },
  {
    id: 'nu-14', type: 'mcq', level: 2,
    q: 'Which list is in order from <b>smallest to largest</b>?',
    qId: 'Urutan mana yang dari terkecil ke terbesar?',
    options: ['−5, −1, 0, 3', '−1, −5, 0, 3', '0, −1, −5, 3', '3, 0, −1, −5'], answer: '−5, −1, 0, 3',
    hint: 'Bilangan negatif yang angkanya paling besar justru paling kecil.',
    help: { widget: 'number-line', params: { min: -6, max: 4, step: 1, marks: [-5, -1, 0, 3] }, caption: 'Dari kiri ke kanan = dari kecil ke besar.' },
    explain: 'On a number line, numbers get bigger to the right: −5, −1, 0, 3.'
  },
  // 1.1 Counting and sequences
  {
    id: 'nu-15', type: 'mcq', level: 1,
    q: 'What is the missing number? 125, 150, 175, ___, 225',
    qId: 'Berapa bilangan yang hilang? 125, 150, 175, ___, 225',
    options: ['180', '195', '200', '250'], answer: '200', keepOrder: true,
    hint: 'Selisih tiap bilangan sama: +25.',
    help: { widget: 'number-line', params: { min: 100, max: 250, step: 25, jumps: [[125, 150], [150, 175], [175, 200], [200, 225]], highlight: 200 }, caption: 'Lompat +25 setiap kali.' },
    explain: 'The rule is +25: 175 + 25 = 200.'
  },
  {
    id: 'nu-16', type: 'mcq', level: 2,
    q: 'What is the <b>term-to-term rule</b>? 7 500, 7 000, 6 500, 6 000',
    qId: 'Apa aturan dari suku ke suku berikutnya? 7 500, 7 000, 6 500, 6 000',
    options: ['subtract 500', 'add 500', 'subtract 50', 'subtract 1 000'], answer: 'subtract 500',
    hint: 'Bilangannya makin kecil. Berapa selisihnya?',
    help: { widget: 'number-line', params: { min: 5500, max: 8000, step: 500, jumps: [[7500, 7000], [7000, 6500], [6500, 6000]] }, caption: 'Lihat lompatannya.' },
    explain: 'Each term is 500 less than the one before: the rule is "subtract 500".'
  },
  {
    id: 'nu-17', type: 'short', level: 3,
    q: 'Count back in 3s: 11, 8, 5, 2, ___',
    qId: 'Hitung mundur 3-3: 11, 8, 5, 2, ___',
    answer: ['-1', '−1', 'minus 1', 'negative 1'],
    hint: '2 dikurangi 3 melewati angka 0.',
    help: { widget: 'number-line', params: { min: -3, max: 12, step: 1, jumps: [[11, 8], [8, 5], [5, 2], [2, -1]], highlight: -1 }, caption: 'Lompat mundur −3.' },
    explain: '2 − 3 = −1. The sequence goes below zero.'
  },
  {
    id: 'nu-18', type: 'essay', level: 3,
    q: 'Explain how you know that 6 304 is greater than 6 043.',
    qId: 'Jelaskan bagaimana kamu tahu bahwa 6 304 lebih besar dari 6 043.',
    hint: 'Bandingkan kolom demi kolom dari kiri.',
    help: { widget: 'place-value', params: { start: 6304 }, caption: 'Bandingkan angka ratusannya.' },
    model: 'Both numbers have 6 thousands. Then I compare the hundreds: 6 304 has 3 hundreds but 6 043 has 0 hundreds. So 6 304 is greater.',
    modelId: 'Kedua bilangan punya 6 ribuan. Lalu bandingkan ratusannya: 6 304 punya 3 ratusan, sedangkan 6 043 punya 0 ratusan. Jadi 6 304 lebih besar.',
    checklist: ['Both have 6 thousands', 'Compares the hundreds digits', '3 hundreds is more than 0 hundreds', 'So 6 304 is greater'],
    explain: 'Bandingkan dari nilai tempat terbesar.'
  }
];
