/*
 * ENGLISH · UNIT 2 EARTH & BEYOND · Use of English (EASE 1)
 * Comparatives · Superlatives
 */
window.U2_GAPS = {
  comp: [
    { s: 'Jupiter is ___ than Earth.', o: ['bigger', 'biggest', 'more big'], a: 'bigger', why: 'Membandingkan 2 hal: big → bigger (+ than).' },
    { s: 'A mountain is ___ than a hill.', o: ['higher', 'highest', 'more high'], a: 'higher', why: 'high → higher.' },
    { s: 'The desert is ___ than the forest.', o: ['drier', 'dryer', 'more dry'], a: 'drier', why: 'dry → drier (y → ier).' },
    { s: 'A volcano is ___ than a waterfall.', o: ['more dangerous', 'dangerouser', 'most dangerous'], a: 'more dangerous', why: 'Kata panjang: more + adjective.' },
    { s: 'My drawing is ___ than yours.', o: ['better', 'gooder', 'more good'], a: 'better', why: 'good → better (tidak beraturan).' }
  ],
  sup: [
    { s: 'The Sun is the ___ star to Earth.', o: ['closest', 'closer', 'most close'], a: 'closest', why: 'Paling (dari banyak): the + -est.' },
    { s: 'Jupiter is the ___ planet in our solar system.', o: ['biggest', 'bigger', 'most big'], a: 'biggest', why: 'big → biggest.' },
    { s: 'Mercury is the ___ planet. It goes round the Sun the fastest!', o: ['smallest', 'smaller', 'most small'], a: 'smallest', why: 'small → smallest.' },
    { s: 'This is the ___ beautiful sunset I have ever seen.', o: ['most', 'more', 'best'], a: 'most', why: 'Kata panjang: the most + adjective.' },
    { s: 'That was the ___ day of the holiday. It rained all day!', o: ['worst', 'baddest', 'worse'], a: 'worst', why: 'bad → worse → worst.' }
  ]
};

window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['english/u2-grammar'] = [
  {
    id: 'g2-01', type: 'mcq', level: 1,
    q: 'Earth is ___ than Mars.',
    qId: 'Bumi lebih besar daripada Mars.',
    options: ['bigger', 'biggest', 'more bigger', 'big'], answer: 'bigger',
    hint: 'Ada kata "than" → comparative.',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.comp }, caption: 'Latihan comparatives.' },
    explain: 'big → bigger (double the g, add -er).'
  },
  {
    id: 'g2-02', type: 'mcq', level: 1,
    q: 'Mount Everest is the ___ mountain in the world.',
    qId: 'Gunung Everest adalah gunung TERtinggi di dunia.',
    options: ['highest', 'higher', 'most high', 'high'], answer: 'highest',
    hint: '"the … in the world" → superlative (-est).',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.sup }, caption: 'Latihan superlatives.' },
    explain: 'high → higher → highest.'
  },
  {
    id: 'g2-03', type: 'mcq', level: 2,
    q: 'Which is correct?',
    qId: 'Mana yang benar?',
    options: ['A tornado is more dangerous than a storm.', 'A tornado is dangerouser than a storm.', 'A tornado is most dangerous than a storm.', 'A tornado is more dangerouser than a storm.'],
    answer: 'A tornado is more dangerous than a storm.',
    hint: 'Kata sifat panjang (3 suku kata) memakai "more".',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.comp }, caption: 'Latihan comparatives.' },
    explain: 'Long adjectives: more + adjective + than.'
  },
  {
    id: 'g2-04', type: 'mcq', level: 1,
    q: 'The weather today is ___ than yesterday. It is sunny!',
    qId: 'Cuaca hari ini lebih baik daripada kemarin.',
    options: ['better', 'gooder', 'best', 'more good'], answer: 'better',
    hint: 'good → ? (tidak beraturan).',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.comp }, caption: 'Latihan comparatives.' },
    explain: 'good → better → best.'
  },
  {
    id: 'g2-05', type: 'mcq', level: 2,
    q: 'The Pacific is the ___ ocean on Earth.',
    qId: 'Pasifik adalah samudra TERdalam di Bumi.',
    options: ['deepest', 'deeper', 'most deep', 'deep'], answer: 'deepest',
    hint: 'the … on Earth → -est.',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.sup }, caption: 'Latihan superlatives.' },
    explain: 'deep → deeper → deepest.'
  },
  {
    id: 'g2-06', type: 'mcq', level: 2,
    q: 'Which word is spelled correctly?',
    qId: 'Kata mana yang ejaannya benar?',
    options: ['hotter', 'hoter', 'hottest er', 'more hot'], answer: 'hotter',
    hint: 'Kata pendek berakhiran konsonan-vokal-konsonan: hurufnya digandakan.',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.comp }, caption: 'Perhatikan ejaannya.' },
    explain: 'hot → hotter → hottest (double the t).'
  },
  {
    id: 'g2-07', type: 'mcq', level: 2,
    q: 'The desert is the ___ place I have ever visited.',
    qId: 'Gurun adalah tempat TERkering yang pernah kukunjungi.',
    options: ['driest', 'dryest', 'drier', 'most dry'], answer: 'driest',
    hint: 'dry: y → i, lalu -est.',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.sup }, caption: 'Latihan superlatives.' },
    explain: 'dry → drier → driest.'
  },
  {
    id: 'g2-08', type: 'mcq', level: 3,
    q: 'Venus is <b>hotter</b> than Mercury. Mercury is <b>closer</b> to the Sun than Venus. Which sentence is true?',
    qId: 'Venus lebih panas dari Merkurius. Merkurius lebih dekat ke Matahari dari Venus. Kalimat mana yang benar?',
    options: ['Mercury is not as hot as Venus.', 'Venus is closer to the Sun than Mercury.', 'Mercury is hotter than Venus.', 'Venus is the closest planet to the Sun.'],
    answer: 'Mercury is not as hot as Venus.',
    hint: 'Baca lagi kalimat pertama.',
    explain: 'Venus is hotter, so Mercury is not as hot as Venus.'
  },
  {
    id: 'g2-09', type: 'short', level: 2,
    q: 'Write the comparative: <b>small</b> → ________',
    qId: 'Tulis bentuk comparative dari "small".',
    answer: ['smaller'],
    hint: '+ er',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.comp }, caption: 'Latihan comparatives.' },
    explain: 'small → smaller.'
  },
  {
    id: 'g2-10', type: 'short', level: 2,
    q: 'Write the superlative: <b>bad</b> → the ________',
    qId: 'Tulis bentuk superlative dari "bad".',
    answer: ['worst', 'the worst'],
    hint: 'bad → worse → …',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.sup }, caption: 'Latihan superlatives.' },
    explain: 'bad → worse → worst.'
  },
  {
    id: 'g2-11', type: 'mcq', level: 1,
    q: 'Saturn has the ___ rings of all the planets.',
    qId: 'Saturnus punya cincin yang PALING terkenal di antara semua planet.',
    options: ['most famous', 'famouser', 'more famous', 'famousest'], answer: 'most famous',
    hint: 'Kata panjang + "the … of all" → the most.',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.sup }, caption: 'Latihan superlatives.' },
    explain: 'the most + long adjective.'
  },
  {
    id: 'g2-12', type: 'essay', level: 3,
    q: 'Compare two planets. Write one sentence with a <b>comparative</b> and one with a <b>superlative</b>.',
    qId: 'Bandingkan dua planet. Tulis satu kalimat comparative dan satu kalimat superlative.',
    hint: '… is bigger than … / … is the biggest …',
    help: { widget: 'gap-fill', params: { items: window.U2_GAPS.sup }, caption: 'Contoh kalimat.' },
    model: 'Jupiter is bigger than Earth. Jupiter is the biggest planet in the solar system.',
    modelId: 'Jupiter lebih besar dari Bumi. Jupiter adalah planet terbesar di tata surya.',
    checklist: ['A comparative (-er / more) + than', 'A superlative with "the" (-est / most)', 'Correct spelling', 'Capital letters and full stops'],
    explain: 'comparative = 2 benda, superlative = 3 benda atau lebih.'
  }
];
