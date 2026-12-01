/*
 * ENGLISH · UNIT 4 FOOD · Use of English (EASE 1)
 * Some & any · Present passive · Quantifiers · Connectives
 */
window.U4_GAPS = {
  someany: [
    { s: 'There is ___ milk in the fridge.', o: ['some', 'any'], a: 'some', why: 'Kalimat positif → some.' },
    { s: 'There aren\'t ___ eggs left.', o: ['any', 'some'], a: 'any', why: 'Kalimat negatif → any.' },
    { s: 'Are there ___ apples in the bowl?', o: ['any', 'some'], a: 'any', why: 'Pertanyaan → any.' },
    { s: 'Would you like ___ cake?', o: ['some', 'any'], a: 'some', why: 'Menawarkan sesuatu (Would you like …?) → some.' }
  ],
  passive: [
    { s: 'Chocolate ___ made from cocoa beans.', o: ['is', 'are', 'does'], a: 'is', why: 'Satu benda: is + made.' },
    { s: 'Rice ___ grown in wet fields.', o: ['is', 'are', 'grow'], a: 'is', why: 'is + grown (V3).' },
    { s: 'The cocoa beans are ___ in the sun.', o: ['dried', 'dry', 'drying'], a: 'dried', why: 'Passive: is/are + V3 (dried).' },
    { s: 'Bananas ___ picked when they are green.', o: ['are', 'is', 'were be'], a: 'are', why: 'Banyak benda: are + picked.' }
  ],
  quant: [
    { s: 'How ___ sugar do you need?', o: ['much', 'many'], a: 'much', why: 'Tidak bisa dihitung (sugar) → much.' },
    { s: 'How ___ oranges are there?', o: ['many', 'much'], a: 'many', why: 'Bisa dihitung (oranges) → many.' },
    { s: 'Add ___ salt. Not too much!', o: ['a little', 'a few'], a: 'a little', why: 'Tidak bisa dihitung → a little.' },
    { s: 'I only have ___ grapes left.', o: ['a few', 'a little'], a: 'a few', why: 'Bisa dihitung → a few.' },
    { s: 'There are ___ people at the market. It is very busy!', o: ['a lot of', 'a little'], a: 'a lot of', why: 'a lot of = banyak (untuk keduanya).' }
  ],
  conn: [
    { s: 'I was hungry, ___ I made a sandwich.', o: ['so', 'because', 'but'], a: 'so', why: 'so = jadi (akibat).' },
    { s: 'I like apples, ___ I don\'t like pears.', o: ['but', 'so', 'because'], a: 'but', why: 'but = tetapi (berlawanan).' },
    { s: 'She drank water ___ she was thirsty.', o: ['because', 'so', 'then'], a: 'because', why: 'because = karena (alasan).' },
    { s: '___, wash the vegetables. Then cut them.', o: ['First', 'Finally', 'Because'], a: 'First', why: 'Urutan: First → Then/Next → Finally.' }
  ]
};

window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['english/u4-grammar'] = [
  {
    id: 'g4-01', type: 'mcq', level: 1,
    q: 'We don\'t have ___ bread. Can you buy some?',
    qId: 'Kita tidak punya roti. Bisakah kamu membeli?',
    options: ['any', 'some', 'a few', 'many'], answer: 'any',
    hint: 'Kalimat negatif (don\'t) → any.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.someany }, caption: 'Latihan some & any.' },
    explain: 'Negative sentences and questions use "any".'
  },
  {
    id: 'g4-02', type: 'mcq', level: 1,
    q: 'There are ___ strawberries on the table.',
    qId: 'Ada beberapa stroberi di meja.',
    options: ['some', 'any', 'much', 'a little'], answer: 'some',
    hint: 'Kalimat positif dengan benda yang bisa dihitung.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.someany }, caption: 'Latihan some & any.' },
    explain: 'Positive sentences use "some".'
  },
  {
    id: 'g4-03', type: 'mcq', level: 1,
    q: 'Cheese ___ made from milk.',
    qId: 'Keju dibuat dari susu.',
    options: ['is', 'are', 'does', 'make'], answer: 'is',
    hint: 'Present passive: is/are + made.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.passive }, caption: 'Latihan present passive.' },
    explain: 'Cheese (one thing) is made from milk.'
  },
  {
    id: 'g4-04', type: 'mcq', level: 2,
    q: 'Which sentence is in the <b>present passive</b>?',
    qId: 'Kalimat mana yang berbentuk present passive?',
    options: ['The cocoa beans are roasted in big ovens.', 'Workers roast the cocoa beans.', 'The cocoa beans were nice.', 'I am roasting cocoa beans.'],
    answer: 'The cocoa beans are roasted in big ovens.',
    hint: 'Pola: is/are + kata kerja bentuk ketiga (V3).',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.passive }, caption: 'Latihan present passive.' },
    explain: 'are + roasted = present passive. We do not say who does it.'
  },
  {
    id: 'g4-05', type: 'mcq', level: 2,
    q: 'Rice ___ in many countries in Asia.',
    qId: 'Padi ditanam di banyak negara di Asia.',
    options: ['is grown', 'grows by', 'are grow', 'is grow'], answer: 'is grown',
    hint: 'is + V3 (grow → grown).',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.passive }, caption: 'Latihan present passive.' },
    explain: 'Rice is grown … (passive).'
  },
  {
    id: 'g4-06', type: 'mcq', level: 1,
    q: 'How ___ water do you drink every day?',
    qId: 'Berapa banyak air yang kamu minum setiap hari?',
    options: ['much', 'many', 'few', 'lot'], answer: 'much',
    hint: 'Air tidak bisa dihitung satu-satu.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.quant }, caption: 'Latihan quantifiers.' },
    explain: 'much + uncountable (water, sugar, milk).'
  },
  {
    id: 'g4-07', type: 'mcq', level: 2,
    q: 'There are only ___ biscuits left. Let\'s share them.',
    qId: 'Hanya tersisa sedikit biskuit. Ayo kita bagi.',
    options: ['a few', 'a little', 'much', 'any'], answer: 'a few',
    hint: 'Biskuit bisa dihitung.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.quant }, caption: 'Latihan quantifiers.' },
    explain: 'a few + countable nouns. a little + uncountable nouns.'
  },
  {
    id: 'g4-08', type: 'mcq', level: 1,
    q: 'I love pizza ___ it is cheesy and delicious.',
    qId: 'Aku suka pizza KARENA kejunya banyak dan lezat.',
    options: ['because', 'so', 'but', 'first'], answer: 'because',
    hint: 'Memberi alasan.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.conn }, caption: 'Latihan connectives.' },
    explain: 'because = karena (reason).'
  },
  {
    id: 'g4-09', type: 'mcq', level: 2,
    q: 'Which connective shows the <b>last</b> step in a recipe?',
    qId: 'Kata penghubung mana yang menunjukkan langkah TERAKHIR dalam resep?',
    options: ['Finally', 'First', 'Next', 'Because'], answer: 'Finally',
    hint: 'First → Next → Then → …',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.conn }, caption: 'Latihan connectives.' },
    explain: 'Finally = akhirnya (the last step).'
  },
  {
    id: 'g4-10', type: 'mcq', level: 2,
    q: 'The soup was too hot, ___ I waited for it to cool down.',
    qId: 'Supnya terlalu panas, JADI aku menunggu sampai dingin.',
    options: ['so', 'because', 'but', 'or'], answer: 'so',
    hint: 'Akibat dari kalimat pertama.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.conn }, caption: 'Latihan connectives.' },
    explain: 'so = jadi (result).'
  },
  {
    id: 'g4-11', type: 'short', level: 2,
    q: 'Complete with <b>some</b> or <b>any</b>: "Is there ________ juice in the jug?"',
    qId: 'Lengkapi dengan some atau any: "Is there ___ juice in the jug?"',
    answer: ['any'],
    hint: 'Kalimat tanya.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.someany }, caption: 'Latihan some & any.' },
    explain: 'Questions use "any".'
  },
  {
    id: 'g4-12', type: 'short', level: 3,
    q: 'Make it passive: "People make bread from flour." → "Bread ________ made from flour."',
    qId: 'Ubah menjadi pasif: "Bread ___ made from flour."',
    answer: ['is'],
    hint: 'Bread = satu benda → is.',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.passive }, caption: 'Latihan present passive.' },
    explain: 'Bread is made from flour.'
  },
  {
    id: 'g4-13', type: 'essay', level: 3,
    q: 'Write <b>three</b> steps to make a fruit salad. Use <b>First</b>, <b>Then</b> and <b>Finally</b>.',
    qId: 'Tulis tiga langkah membuat salad buah. Gunakan First, Then, dan Finally.',
    hint: 'First, wash… Then, cut… Finally, mix…',
    help: { widget: 'gap-fill', params: { items: window.U4_GAPS.conn }, caption: 'Contoh connectives.' },
    model: 'First, wash the fruit. Then, cut it into small pieces. Finally, mix the pieces in a bowl and add some yoghurt.',
    modelId: 'Pertama, cuci buahnya. Lalu, potong kecil-kecil. Terakhir, campur dalam mangkuk dan tambahkan yoghurt.',
    checklist: ['Uses First, Then and Finally', 'Each step starts with a verb (wash, cut, mix)', 'Steps are in a sensible order', 'Commas after the connectives'],
    explain: 'Sequencing connectives + imperatives.'
  }
];
