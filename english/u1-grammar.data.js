/*
 * ENGLISH · UNIT 1 OUR COMMUNITY · Use of English (EASE 1)
 * Imperatives · Both and Too · Adverbs of frequency · Verb + -ing / to + infinitive
 */
window.U1_GAPS = {
  imperative: [
    { s: '___ the door, please. It is cold.', o: ['Close', 'Closes', 'Closing'], a: 'Close', why: 'Imperative = kata kerja dasar di awal kalimat.' },
    { s: "___ run in the corridor!", o: ["Don't", "Doesn't", 'No'], a: "Don't", why: 'Larangan: Don\'t + kata kerja dasar.' },
    { s: '___ your hands before lunch.', o: ['Wash', 'Washed', 'To wash'], a: 'Wash', why: 'Perintah dimulai dengan kata kerja dasar.' }
  ],
  freq: [
    { s: 'The sun ___ rises in the east. (100%)', o: ['always', 'never', 'sometimes'], a: 'always', why: '100% = always.' },
    { s: 'I ___ eat vegetables. I don\'t like them! (0%)', o: ['never', 'often', 'usually'], a: 'never', why: '0% = never.' },
    { s: 'She is ___ late for school. (about 50%)', o: ['sometimes', 'always', 'never'], a: 'sometimes', why: 'Kadang-kadang = sometimes.' }
  ],
  ingto: [
    { s: 'I enjoy ___ football with my friends.', o: ['playing', 'to play', 'play'], a: 'playing', why: 'enjoy + -ing.' },
    { s: 'She wants ___ a doctor when she grows up.', o: ['to be', 'being', 'be'], a: 'to be', why: 'want + to + kata kerja.' },
    { s: 'We love ___ to the beach.', o: ['going', 'go', 'goes'], a: 'going', why: 'love + -ing.' },
    { s: 'Would you like ___ some juice?', o: ['to have', 'having', 'have'], a: 'to have', why: 'would like + to + kata kerja.' }
  ]
};
window.U1_BUILD = [
  { words: ['Both', 'Tom', 'and', 'Mia', 'like', 'swimming.'], a: 'Both Tom and Mia like swimming.', tip: 'both … and …' },
  { words: ['Sara', 'plays', 'the', 'piano', 'too.'], a: 'Sara plays the piano too.', tip: '… too (di akhir)' },
  { words: ['We', 'both', 'help', 'at', 'the', 'library.'], a: 'We both help at the library.', tip: 'both sebelum kata kerja' }
];

window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['english/u1-grammar'] = [
  {
    id: 'g1-01', type: 'mcq', level: 1,
    q: 'Which sentence is an <b>imperative</b> (an instruction)?',
    qId: 'Kalimat mana yang merupakan kalimat perintah (imperative)?',
    options: ['Put your books on the table.', 'She puts her books on the table.', 'Are your books on the table?', 'My books were on the table.'],
    answer: 'Put your books on the table.',
    hint: 'Kalimat perintah dimulai dengan kata kerja dasar.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.imperative }, caption: 'Latihan kalimat perintah.' },
    explain: 'An imperative starts with the base verb: "Put …".'
  },
  {
    id: 'g1-02', type: 'mcq', level: 1,
    q: 'The school helper says: "___ litter on the playground!"',
    qId: 'Petugas sekolah berkata: "___ buang sampah di taman bermain!" (larangan)',
    options: ["Don't drop", "Doesn't drop", 'No dropping to', 'Not drops'], answer: "Don't drop",
    hint: 'Larangan = Don\'t + kata kerja dasar.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.imperative }, caption: 'Latihan kalimat perintah.' },
    explain: 'Negative imperative: Don\'t + base verb.'
  },
  {
    id: 'g1-03', type: 'mcq', level: 1,
    q: 'Ana likes reading. Ben likes reading ___.',
    qId: 'Ana suka membaca. Ben juga suka membaca.',
    options: ['too', 'both', 'and', 'also both'], answer: 'too',
    hint: 'Kata "juga" yang diletakkan di AKHIR kalimat.',
    help: { widget: 'build-sentence', params: { items: window.U1_BUILD }, caption: 'Susun kalimat dengan both dan too.' },
    explain: '"too" goes at the end: Ben likes reading too.'
  },
  {
    id: 'g1-04', type: 'mcq', level: 2,
    q: 'Choose the correct sentence.',
    qId: 'Pilih kalimat yang benar.',
    options: ['Both Leo and Sam play chess.', 'Both Leo or Sam play chess.', 'Leo both Sam play chess.', 'Both Leo and Sam plays chess too both.'],
    answer: 'Both Leo and Sam play chess.',
    hint: 'Polanya: Both … and …',
    help: { widget: 'build-sentence', params: { items: window.U1_BUILD }, caption: 'Susun kalimatnya.' },
    explain: 'We say "Both + person + and + person".'
  },
  {
    id: 'g1-05', type: 'mcq', level: 1,
    q: 'Which word means <b>100% of the time</b>?',
    qId: 'Kata mana yang berarti 100% (selalu)?',
    options: ['always', 'sometimes', 'often', 'never'], answer: 'always', keepOrder: true,
    hint: 'always = selalu.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.freq }, caption: 'Latihan adverbs of frequency.' },
    explain: 'always (100%) → usually → often → sometimes → never (0%).'
  },
  {
    id: 'g1-06', type: 'mcq', level: 2,
    q: 'Where does <b>usually</b> go? "I ___ walk ___ to school ___."',
    qId: 'Di mana posisi kata "usually"?',
    options: ['I usually walk to school.', 'I walk usually to school.', 'I walk to school usually always.', 'Usually I walks to school.'],
    answer: 'I usually walk to school.',
    hint: 'Adverb of frequency diletakkan SEBELUM kata kerja utama.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.freq }, caption: 'Latihan posisi kata.' },
    explain: 'Adverbs of frequency go before the main verb: I usually walk.'
  },
  {
    id: 'g1-07', type: 'mcq', level: 2,
    q: 'Choose the correct sentence.',
    qId: 'Pilih kalimat yang benar.',
    options: ['She is always kind.', 'She always is kind.', 'Always she kind is.', 'She is kind always never.'],
    answer: 'She is always kind.',
    hint: 'Dengan kata "is/are/am", adverb diletakkan SETELAHNYA.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.freq }, caption: 'Latihan posisi kata.' },
    explain: 'With the verb "be", the adverb goes after it: She is always kind.'
  },
  {
    id: 'g1-08', type: 'mcq', level: 1,
    q: 'My brother enjoys ___ his bike.',
    qId: 'Kakakku senang ___ sepedanya.',
    options: ['riding', 'to ride', 'ride', 'rides'], answer: 'riding',
    hint: 'enjoy + -ing.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.ingto }, caption: 'Latihan -ing atau to.' },
    explain: 'enjoy, like, love, hate + verb-ing.'
  },
  {
    id: 'g1-09', type: 'mcq', level: 1,
    q: 'I want ___ a firefighter one day.',
    qId: 'Aku ingin ___ pemadam kebakaran suatu hari nanti.',
    options: ['to be', 'being', 'be', 'am'], answer: 'to be',
    hint: 'want + to + kata kerja.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.ingto }, caption: 'Latihan -ing atau to.' },
    explain: 'want, would like, need, hope + to + verb.'
  },
  {
    id: 'g1-10', type: 'mcq', level: 2,
    q: 'Which sentence is <b>correct</b>?',
    qId: 'Kalimat mana yang benar?',
    options: ['We love dancing at the festival.', 'We love dance at the festival.', 'We want dancing at the festival.', 'We enjoy to dance at the festival.'],
    answer: 'We love dancing at the festival.',
    hint: 'love + -ing. want + to. enjoy + -ing.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.ingto }, caption: 'Latihan -ing atau to.' },
    explain: 'love + dancing ✓. "want dancing" and "enjoy to dance" are wrong.'
  },
  {
    id: 'g1-11', type: 'short', level: 2,
    q: 'Complete with the correct form of the verb in brackets: "Would you like ________ (join) our club?"',
    qId: 'Lengkapi dengan bentuk kata kerja yang benar: "Would you like ___ (join) our club?"',
    answer: ['to join'],
    hint: 'would like + to + …',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.ingto }, caption: 'Latihan -ing atau to.' },
    explain: 'Would you like to join our club?'
  },
  {
    id: 'g1-12', type: 'short', level: 2,
    q: 'Complete with an adverb of frequency that means 0%: "Our teacher is ________ angry. She is very calm."',
    qId: 'Lengkapi dengan kata yang berarti 0% (tidak pernah).',
    answer: ['never'],
    hint: 'Kebalikan dari always.',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.freq }, caption: 'Latihan adverbs of frequency.' },
    explain: 'never = 0%.'
  },
  {
    id: 'g1-13', type: 'essay', level: 3,
    q: 'Write <b>three</b> instructions (imperatives) for new pupils at your school. Use at least one "Don\'t".',
    qId: 'Tulis tiga kalimat perintah untuk murid baru di sekolahmu. Gunakan minimal satu "Don\'t".',
    hint: 'Mulai setiap kalimat dengan kata kerja: Listen…, Put…, Don\'t…',
    help: { widget: 'gap-fill', params: { items: window.U1_GAPS.imperative }, caption: 'Contoh kalimat perintah.' },
    model: 'Listen to your teacher. Put your bag on the hook. Don\'t run in the corridors.',
    modelId: 'Dengarkan gurumu. Taruh tasmu di gantungan. Jangan berlari di lorong.',
    checklist: ['Three sentences', 'Each starts with a base verb', 'At least one "Don\'t + verb"', 'Capital letters and full stops'],
    explain: 'Imperative = base verb first.'
  },
  {
    id: 'g1-14', type: 'essay', level: 3,
    q: 'Write <b>two</b> sentences about what you and a friend do. Use <b>both</b> in one sentence and <b>too</b> in the other.',
    qId: 'Tulis dua kalimat tentang kamu dan temanmu. Gunakan "both" di satu kalimat dan "too" di kalimat lainnya.',
    hint: 'Both … and … like … / … likes … too.',
    help: { widget: 'build-sentence', params: { items: window.U1_BUILD }, caption: 'Contoh kalimat.' },
    model: 'Both Dina and I like drawing. I play badminton, and Dina plays badminton too.',
    modelId: 'Dina dan aku sama-sama suka menggambar. Aku bermain bulu tangkis, dan Dina juga.',
    checklist: ['A sentence with "Both … and …"', 'A sentence with "too" at the end', 'Correct verbs (like / likes)', 'Capital letters and full stops'],
    explain: 'both = keduanya, too = juga (di akhir).'
  }
];
