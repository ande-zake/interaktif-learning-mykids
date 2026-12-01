/*
 * ENGLISH · UNIT 3 HOMES · Use of English (EASE 1)
 * Infinitive of purpose · Yes/No questions · Made of / made from · Modals of possibility
 */
window.U3_GAPS = {
  purpose: [
    { s: 'We use a fridge ___ food cold.', o: ['to keep', 'for keep', 'keeping to'], a: 'to keep', why: 'Untuk tujuan: to + kata kerja.' },
    { s: 'I went to the shop ___ some bread.', o: ['to buy', 'for buy', 'buying'], a: 'to buy', why: 'to + kata kerja = untuk …' },
    { s: 'They put solar panels on the roof ___ electricity.', o: ['to make', 'for making to', 'make'], a: 'to make', why: 'to + kata kerja.' }
  ],
  madeof: [
    { s: 'This table is made ___ wood. (you can still see the wood)', o: ['of', 'from', 'by'], a: 'of', why: 'made of: bahannya masih terlihat.' },
    { s: 'Paper is made ___ trees.', o: ['from', 'of', 'with'], a: 'from', why: 'made from: bahannya sudah berubah.' },
    { s: 'The window is made ___ glass.', o: ['of', 'from', 'in'], a: 'of', why: 'Kaca masih terlihat sebagai kaca → of.' },
    { s: 'Glass is made ___ sand.', o: ['from', 'of', 'at'], a: 'from', why: 'Pasir berubah menjadi kaca → from.' }
  ],
  modal: [
    { s: 'Take an umbrella. It ___ rain later.', o: ['might', 'must', 'is'], a: 'might', why: 'Belum pasti (mungkin) → might.' },
    { s: 'The house on the hill ___ be very old. Nobody knows.', o: ['could', 'is', 'will'], a: 'could', why: 'could = mungkin.' },
    { s: 'We ___ go to the beach tomorrow if it is sunny.', o: ['may', 'are', 'did'], a: 'may', why: 'may = mungkin.' }
  ],
  yesno: [
    { s: '___ your house have a garden? — Yes, it does.', o: ['Does', 'Is', 'Do'], a: 'Does', why: 'Jawabannya "it does" → Does …?' },
    { s: '___ you live in a flat? — No, I don\'t.', o: ['Do', 'Are', 'Does'], a: 'Do', why: 'Jawabannya "I don\'t" → Do …?' },
    { s: '___ the kitchen big? — Yes, it is.', o: ['Is', 'Does', 'Do'], a: 'Is', why: 'Jawabannya "it is" → Is …?' },
    { s: '___ you see the sea from your window? — Yes, I can.', o: ['Can', 'Do', 'Are'], a: 'Can', why: 'Jawabannya "I can" → Can …?' }
  ]
};

window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['english/u3-grammar'] = [
  {
    id: 'g3-01', type: 'mcq', level: 1,
    q: 'We open the windows ___ fresh air in.',
    qId: 'Kita membuka jendela UNTUK membiarkan udara segar masuk.',
    options: ['to let', 'for let', 'letting to', 'let'], answer: 'to let',
    hint: 'Tujuan = to + kata kerja.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.purpose }, caption: 'Latihan infinitive of purpose.' },
    explain: 'Infinitive of purpose: to + verb (to let).'
  },
  {
    id: 'g3-02', type: 'mcq', level: 2,
    q: 'Why did Ali go to the library? — He went there ___.',
    qId: 'Mengapa Ali pergi ke perpustakaan?',
    options: ['to borrow a book', 'for borrow a book', 'borrowing to a book', 'borrows a book'], answer: 'to borrow a book',
    hint: 'Jawab "why" dengan to + kata kerja.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.purpose }, caption: 'Latihan infinitive of purpose.' },
    explain: 'He went there to borrow a book.'
  },
  {
    id: 'g3-03', type: 'mcq', level: 1,
    q: 'The chair is made ___ plastic.',
    qId: 'Kursi itu terbuat dari plastik.',
    options: ['of', 'from', 'by', 'at'], answer: 'of', keepOrder: true,
    hint: 'Plastiknya masih terlihat sebagai plastik.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.madeof }, caption: 'Latihan made of / from.' },
    explain: 'made of = the material is still the same (you can see the plastic).'
  },
  {
    id: 'g3-04', type: 'mcq', level: 2,
    q: 'Bricks are made ___ clay.',
    qId: 'Batu bata dibuat dari tanah liat.',
    options: ['from', 'of', 'by', 'with'], answer: 'from', keepOrder: true,
    hint: 'Tanah liatnya sudah berubah (dibakar) menjadi bata.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.madeof }, caption: 'Latihan made of / from.' },
    explain: 'made from = the material has changed into something new.'
  },
  {
    id: 'g3-05', type: 'mcq', level: 1,
    q: '___ your bedroom have a big window? — Yes, it does.',
    qId: 'Apakah kamarmu punya jendela besar? — Ya.',
    options: ['Does', 'Is', 'Do', 'Has'], answer: 'Does',
    hint: 'Jawabannya memakai "does".',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.yesno }, caption: 'Latihan yes/no questions.' },
    explain: 'Does + it/he/she + verb …? — Yes, it does.'
  },
  {
    id: 'g3-06', type: 'mcq', level: 2,
    q: 'Which is a correct yes/no question?',
    qId: 'Mana pertanyaan ya/tidak yang benar?',
    options: ['Is your house near the school?', 'Your house is near the school?', 'Does your house near the school?', 'Is near your house the school?'],
    answer: 'Is your house near the school?',
    hint: 'Pindahkan "is" ke depan.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.yesno }, caption: 'Latihan yes/no questions.' },
    explain: 'Your house is near … → Is your house near …?'
  },
  {
    id: 'g3-07', type: 'mcq', level: 1,
    q: 'Look at the dark clouds. It ___ rain this afternoon.',
    qId: 'Lihat awan gelap itu. MUNGKIN akan hujan sore ini.',
    options: ['might', 'did', 'was', 'has'], answer: 'might',
    hint: 'Belum pasti → kata "mungkin".',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.modal }, caption: 'Latihan might / could / may.' },
    explain: 'might / could / may = something is possible.'
  },
  {
    id: 'g3-08', type: 'mcq', level: 2,
    q: 'Which sentence shows that something is <b>possible</b> but not certain?',
    qId: 'Kalimat mana yang menunjukkan sesuatu MUNGKIN terjadi (belum pasti)?',
    options: ['We could build a treehouse in the garden.', 'We built a treehouse in the garden.', 'We are building a treehouse.', 'We build treehouses every year.'],
    answer: 'We could build a treehouse in the garden.',
    hint: 'Cari kata might / could / may.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.modal }, caption: 'Latihan might / could / may.' },
    explain: '"could" shows possibility.'
  },
  {
    id: 'g3-09', type: 'short', level: 2,
    q: 'Complete: "An igloo is made ________ snow and ice." (of / from)',
    qId: 'Lengkapi: "Igloo terbuat ___ salju dan es." (of / from)',
    answer: ['of'],
    hint: 'Saljunya masih salju.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.madeof }, caption: 'Latihan made of / from.' },
    explain: 'The snow is still snow → made of.'
  },
  {
    id: 'g3-10', type: 'short', level: 2,
    q: 'Make a yes/no question: "You can swim." → "________ you swim?"',
    qId: 'Buat pertanyaan ya/tidak: "You can swim." → "___ you swim?"',
    answer: ['can'],
    hint: 'Pindahkan kata bantunya ke depan.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.yesno }, caption: 'Latihan yes/no questions.' },
    explain: 'Can you swim?'
  },
  {
    id: 'g3-11', type: 'mcq', level: 3,
    q: 'Choose the best answer: "Why do we need a roof?" — "We need a roof ___."',
    qId: 'Pilih jawaban terbaik: "Mengapa kita butuh atap?"',
    options: ['to keep the rain out', 'for keeping out to rain', 'because to keep rain', 'keeps the rain out'], answer: 'to keep the rain out',
    hint: 'to + kata kerja untuk menjelaskan tujuan.',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.purpose }, caption: 'Latihan infinitive of purpose.' },
    explain: 'We need a roof to keep the rain out.'
  },
  {
    id: 'g3-12', type: 'essay', level: 3,
    q: 'Describe your dream house in <b>three</b> sentences. Use <b>made of</b>, <b>to + verb</b> (purpose) and <b>might/could</b>.',
    qId: 'Gambarkan rumah impianmu dalam tiga kalimat. Gunakan made of, to + kata kerja, dan might/could.',
    hint: 'My house is made of… It has a … to … I might …',
    help: { widget: 'gap-fill', params: { items: window.U3_GAPS.modal }, caption: 'Contoh kalimat.' },
    model: 'My dream house is made of wood and glass. It has solar panels to make electricity. I might have a swimming pool in the garden.',
    modelId: 'Rumah impianku terbuat dari kayu dan kaca. Rumah itu punya panel surya untuk membuat listrik. Mungkin aku akan punya kolam renang di taman.',
    checklist: ['Uses "made of" correctly', 'Uses to + verb for a purpose', 'Uses might or could', 'Three sentences with capital letters and full stops'],
    explain: 'Gabungkan tiga pola grammar Unit 3.'
  }
];
