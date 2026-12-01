/*
 * MATH · UNIT 14 AREA AND PERIMETER (EASE 1, 3 soal)
 * 14.1 Estimating and measuring area and perimeter · 14.2 Area and perimeter of rectangles
 */
(function () {
  var M = window.TamanMath;
  var L = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]];
  var A = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];
  var B = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]];
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['math/area-perimeter'] = [
    {
      id: 'ap-01', type: 'mcq', level: 1,
      q: 'A rectangle is 5 cm long and 3 cm wide. What is its <b>area</b>?',
      qId: 'Persegi panjang panjangnya 5 cm dan lebarnya 3 cm. Berapa luasnya?',
      options: ['15 cm²', '8 cm²', '16 cm', '15 cm'], answer: '15 cm²',
      hint: 'Area = length × width. Satuannya cm².',
      help: { widget: 'rectangle', params: { l: 5, w: 3 }, caption: 'Hitung kotaknya.' },
      explain: '5 × 3 = 15 cm².'
    },
    {
      id: 'ap-02', type: 'mcq', level: 1,
      q: 'A rectangle is 5 cm long and 3 cm wide. What is its <b>perimeter</b>?',
      qId: 'Persegi panjang panjangnya 5 cm dan lebarnya 3 cm. Berapa kelilingnya?',
      options: ['16 cm', '15 cm', '8 cm', '15 cm²'], answer: '16 cm',
      hint: 'Jumlahkan keempat sisinya: 5 + 3 + 5 + 3.',
      help: { widget: 'rectangle', params: { l: 5, w: 3 }, caption: 'Lihat garis merahnya.' },
      explain: '5 + 3 + 5 + 3 = 16 cm.'
    },
    {
      id: 'ap-03', type: 'short', level: 1,
      q: 'A square has sides of 4 cm. What is its perimeter in cm?',
      qId: 'Sebuah persegi bersisi 4 cm. Berapa kelilingnya (cm)?',
      answer: ['16', '16 cm'],
      hint: 'Persegi punya 4 sisi yang sama: 4 × 4.',
      help: { widget: 'rectangle', params: { l: 4, w: 4 }, caption: 'Jumlahkan semua sisi.' },
      explain: '4 + 4 + 4 + 4 = 16 cm.'
    },
    {
      id: 'ap-04', type: 'short', level: 1,
      q: 'A square has sides of 6 cm. What is its area in cm²?',
      qId: 'Sebuah persegi bersisi 6 cm. Berapa luasnya (cm²)?',
      answer: ['36', '36 cm²', '36 cm2'],
      hint: '6 × 6.',
      help: { widget: 'rectangle', params: { l: 6, w: 6 }, caption: 'Hitung kotaknya.' },
      explain: '6 × 6 = 36 cm².'
    },
    {
      id: 'ap-05', type: 'mcq', level: 1,
      q: 'Which unit is used to measure <b>area</b>?',
      qId: 'Satuan apa yang dipakai untuk mengukur luas?',
      options: ['cm²', 'cm', 'kg', 'ml'], answer: 'cm²', keepOrder: true,
      hint: 'Luas = banyaknya persegi kecil.',
      explain: 'Area is measured in square units, for example cm² (square centimetres).'
    },
    {
      id: 'ap-06', type: 'mcq', level: 1,
      q: 'Each square is 1 cm². What is the <b>area</b> of this shape?',
      qId: 'Setiap kotak = 1 cm². Berapa luas bangun ini?',
      visual: M.gridShapeSVG(L, { size: 28 }),
      options: ['5 cm²', '12 cm²', '9 cm²', '6 cm²'], answer: '5 cm²',
      hint: 'Hitung kotak yang berwarna.',
      help: { widget: 'area-grid', params: {}, caption: 'Coba buat bentuk yang sama.' },
      explain: 'There are 5 squares, so the area is 5 cm².'
    },
    {
      id: 'ap-07', type: 'mcq', level: 2,
      q: 'Each square has sides of 1 cm. What is the <b>perimeter</b> of this shape?',
      qId: 'Setiap kotak bersisi 1 cm. Berapa keliling bangun ini?',
      visual: M.gridShapeSVG(L, { size: 28 }),
      options: ['12 cm', '5 cm', '10 cm', '8 cm'], answer: '12 cm',
      hint: 'Hitung garis merah di sekeliling bangun, satu per satu.',
      help: { widget: 'area-grid', params: {}, caption: 'Buat bentuk L dan lihat perimeternya.' },
      explain: 'Count each 1 cm edge around the outside: 12 cm.'
    },
    {
      id: 'ap-08', type: 'mcq', level: 2,
      q: 'A rectangle has an area of 24 cm². Its length is 6 cm. What is its width?',
      qId: 'Persegi panjang luasnya 24 cm². Panjangnya 6 cm. Berapa lebarnya?',
      options: ['4 cm', '18 cm', '6 cm', '3 cm'], answer: '4 cm',
      hint: '6 × ☐ = 24.',
      help: { widget: 'rectangle', params: { l: 6, w: 4 }, caption: 'Cek: 6 × 4 = ?' },
      explain: '24 ÷ 6 = 4 cm.'
    },
    {
      id: 'ap-09', type: 'mcq', level: 3,
      q: 'Look at shapes A and B. Which sentence is true?',
      qId: 'Lihat bangun A dan B. Kalimat mana yang benar?',
      visual: '<div class="q-nets"><div><b>A</b>' + M.gridShapeSVG(A, { size: 22 }) + '</div><div><b>B</b>' + M.gridShapeSVG(B, { size: 22 }) + '</div></div>',
      options: ['They have the same area but different perimeters.', 'They have the same perimeter but different areas.', 'They have the same area and the same perimeter.', 'B has a bigger area.'],
      answer: 'They have the same area but different perimeters.',
      hint: 'Hitung kotak (area) dan garis luar (perimeter) masing-masing.',
      help: { widget: 'area-grid', params: { target: 6 }, caption: 'Buat 2 × 3 lalu 1 × 6.' },
      explain: 'Both have 6 squares (area 6). A: perimeter 10. B: perimeter 14.'
    },
    {
      id: 'ap-10', type: 'mcq', level: 2,
      q: 'Each square is 1 cm². <b>Estimate</b> the area of the leaf.',
      qId: 'Setiap kotak = 1 cm². Perkirakan luas daun ini.',
      visual: M.estimateSVG(false),
      options: ['about 10 cm²', 'about 4 cm²', 'about 30 cm²', 'about 20 cm²'], answer: 'about 10 cm²',
      hint: 'Hitung kotak penuh, lalu dua kotak setengah = 1 kotak.',
      help: { widget: 'area-estimate', params: {}, caption: 'Tekan Count the squares.' },
      explain: '8 whole squares + 4 half squares (= 2) ≈ 10 cm².'
    },
    {
      id: 'ap-11', type: 'mcq', level: 2,
      q: 'A garden is 10 m long and 4 m wide. How much fence is needed to go all the way around it?',
      qId: 'Kebun panjangnya 10 m dan lebarnya 4 m. Berapa panjang pagar untuk mengelilinginya?',
      options: ['28 m', '40 m', '14 m', '24 m'], answer: '28 m',
      hint: '"around" = keliling.',
      help: { widget: 'rectangle', params: { l: 10, w: 4, unit: 'm' }, caption: 'Lihat perimeternya.' },
      explain: '10 + 4 + 10 + 4 = 28 m.'
    },
    {
      id: 'ap-12', type: 'mcq', level: 1,
      q: 'What is the perimeter of a rectangle 7 cm long and 2 cm wide?',
      qId: 'Berapa keliling persegi panjang dengan panjang 7 cm dan lebar 2 cm?',
      options: ['18 cm', '14 cm', '9 cm', '16 cm'], answer: '18 cm',
      hint: '7 + 2 + 7 + 2.',
      help: { widget: 'rectangle', params: { l: 7, w: 2 }, caption: 'Lihat perimeternya.' },
      explain: '7 + 2 + 7 + 2 = 18 cm.'
    },
    {
      id: 'ap-13', type: 'short', level: 3,
      q: 'A rectangle has a perimeter of 20 cm. Its length is 6 cm. What is its width in cm?',
      qId: 'Keliling persegi panjang 20 cm. Panjangnya 6 cm. Berapa lebarnya (cm)?',
      answer: ['4', '4 cm'],
      hint: '6 + 6 = 12. Sisa 20 − 12 = 8 untuk dua lebar.',
      help: { widget: 'rectangle', params: { l: 6, w: 4 }, caption: 'Cek perimeternya.' },
      explain: '20 − 6 − 6 = 8, and 8 ÷ 2 = 4 cm.'
    },
    {
      id: 'ap-14', type: 'essay', level: 3,
      q: 'Explain the difference between <b>area</b> and <b>perimeter</b>.',
      qId: 'Jelaskan perbedaan luas (area) dan keliling (perimeter).',
      hint: 'Satu di DALAM bangun, satu di SEKELILING bangun.',
      help: { widget: 'rectangle', params: { l: 4, w: 3 }, caption: 'Biru = area, merah = perimeter.' },
      model: 'Area is the amount of space inside a shape. It is measured in square units like cm². Perimeter is the distance all the way around the edge of a shape. It is measured in units of length like cm.',
      modelId: 'Luas adalah besar ruang di DALAM bangun, satuannya cm². Keliling adalah jarak di SEKELILING tepi bangun, satuannya cm.',
      checklist: ['Area = space inside the shape', 'Area is measured in square units (cm²)', 'Perimeter = distance around the edge', 'Perimeter is measured in cm / m'],
      explain: 'inside vs around.'
    },
    {
      id: 'ap-15', type: 'essay', level: 2,
      q: 'Explain how to find the area of a rectangle that is 8 cm long and 5 cm wide.',
      qId: 'Jelaskan cara mencari luas persegi panjang dengan panjang 8 cm dan lebar 5 cm.',
      hint: 'Rumus + hitungan + satuan.',
      help: { widget: 'rectangle', params: { l: 8, w: 5 }, caption: 'Lihat baris Area.' },
      model: 'Area = length × width. 8 × 5 = 40, so the area is 40 cm².',
      modelId: 'Luas = panjang × lebar. 8 × 5 = 40, jadi luasnya 40 cm².',
      checklist: ['Area = length × width', '8 × 5 = 40', 'Uses the unit cm²'],
      explain: 'Jangan lupa satuan cm².'
    }
  ];
})();
