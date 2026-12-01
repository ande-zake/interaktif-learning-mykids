/*
 * ENGLISH · UNIT 5 ADVENTURES · Use of English (EASE 1)
 * Instructions · Past simple (regular & irregular verbs)
 */
window.U5_VERBS = [['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['come', 'came'], ['find', 'found'], ['run', 'ran'], ['fly', 'flew'], ['make', 'made'], ['take', 'took'], ['swim', 'swam'], ['have', 'had'], ['write', 'wrote']];
window.U5_GAPS = {
  regular: [
    { s: 'Yesterday we ___ to the museum. (walk)', o: ['walked', 'walk', 'walkt'], a: 'walked', why: 'Regular: + ed.' },
    { s: 'The children ___ in the park. (play)', o: ['played', 'plaied', 'plays'], a: 'played', why: 'play → played.' },
    { s: 'She ___ at the funny story. (smile)', o: ['smiled', 'smileed', 'smiles'], a: 'smiled', why: 'Berakhiran e → + d.' },
    { s: 'The boy ___ over the puddle. (hop)', o: ['hopped', 'hoped', 'hopping'], a: 'hopped', why: 'hop → hopped (huruf p digandakan).' },
    { s: 'We ___ our grandparents last week. (visit)', o: ['visited', 'visit', 'visitted'], a: 'visited', why: 'visit → visited.' }
  ],
  irregular: [
    { s: 'Last summer we ___ to the mountains. (go)', o: ['went', 'goed', 'gone'], a: 'went', why: 'go → went (irregular).' },
    { s: 'I ___ a big spider in the cave! (see)', o: ['saw', 'seed', 'seen'], a: 'saw', why: 'see → saw.' },
    { s: 'The explorers ___ a secret map. (find)', o: ['found', 'finded', 'find'], a: 'found', why: 'find → found.' },
    { s: 'We ___ sandwiches for lunch. (eat)', o: ['ate', 'eated', 'eat'], a: 'ate', why: 'eat → ate.' },
    { s: 'The bird ___ over the river. (fly)', o: ['flew', 'flied', 'flown'], a: 'flew', why: 'fly → flew.' }
  ]
};
window.U5_BUILD = [
  { words: ['Fold', 'the', 'paper', 'in', 'half.'], a: 'Fold the paper in half.', tip: 'instruction' },
  { words: ['First,', 'draw', 'your', 'superhero.'], a: 'First, draw your superhero.', tip: 'First, …' },
  { words: ['Then,', 'give', 'him', 'a', 'special', 'power.'], a: ['Then, give him a special power.'], tip: 'Then, …' }
];

window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['english/u5-grammar'] = [
  {
    id: 'g5-01', type: 'mcq', level: 1,
    q: 'Yesterday Tom ___ his grandmother.',
    qId: 'Kemarin Tom mengunjungi neneknya.',
    options: ['visited', 'visits', 'visit', 'visiting'], answer: 'visited',
    hint: '"Yesterday" → past simple.',
    help: { widget: 'gap-fill', params: { items: window.U5_GAPS.regular }, caption: 'Latihan regular verbs.' },
    explain: 'Regular verbs: + ed → visited.'
  },
  {
    id: 'g5-02', type: 'mcq', level: 1,
    q: 'Last weekend we ___ to the beach.',
    qId: 'Akhir pekan lalu kami pergi ke pantai.',
    options: ['went', 'goed', 'go', 'gone'], answer: 'went',
    hint: 'go adalah irregular verb.',
    help: { widget: 'verb-cards', params: { verbs: window.U5_VERBS }, caption: 'Balik kartu kata kerja.' },
    explain: 'go → went.'
  },
  {
    id: 'g5-03', type: 'mcq', level: 2,
    q: 'Which past simple verb is spelled correctly?',
    qId: 'Kata kerja lampau mana yang ejaannya benar?',
    options: ['stopped', 'stoped', 'stopt', 'stopping'], answer: 'stopped',
    hint: 'stop: vokal pendek + konsonan → gandakan.',
    help: { widget: 'gap-fill', params: { items: window.U5_GAPS.regular }, caption: 'Perhatikan ejaannya.' },
    explain: 'stop → stopped (double the p).'
  },
  {
    id: 'g5-04', type: 'mcq', level: 1,
    q: 'The children ___ a rainbow after the storm.',
    qId: 'Anak-anak melihat pelangi setelah badai.',
    options: ['saw', 'seed', 'see', 'seen'], answer: 'saw',
    hint: 'see → ? (irregular).',
    help: { widget: 'verb-cards', params: { verbs: window.U5_VERBS }, caption: 'Balik kartu kata kerja.' },
    explain: 'see → saw.'
  },
  {
    id: 'g5-05', type: 'mcq', level: 2,
    q: 'Which sentence is in the <b>past simple</b>?',
    qId: 'Kalimat mana yang berbentuk past simple?',
    options: ['The pirates found a treasure chest.', 'The pirates find a treasure chest.', 'The pirates are finding a treasure chest.', 'The pirates will find a treasure chest.'],
    answer: 'The pirates found a treasure chest.',
    hint: 'find → found.',
    help: { widget: 'gap-fill', params: { items: window.U5_GAPS.irregular }, caption: 'Latihan irregular verbs.' },
    explain: '"found" is the past simple of "find".'
  },
  {
    id: 'g5-06', type: 'mcq', level: 2,
    q: 'Which verb is <b>irregular</b>?',
    qId: 'Kata kerja mana yang tidak beraturan (irregular)?',
    options: ['eat → ate', 'jump → jumped', 'play → played', 'climb → climbed'], answer: 'eat → ate',
    hint: 'Irregular = tidak memakai -ed.',
    help: { widget: 'verb-cards', params: { verbs: window.U5_VERBS }, caption: 'Kartu irregular verbs.' },
    explain: 'eat → ate does not use -ed, so it is irregular.'
  },
  {
    id: 'g5-07', type: 'short', level: 1,
    q: 'Write the past simple of <b>run</b>.',
    qId: 'Tulis bentuk lampau dari "run".',
    answer: ['ran'],
    hint: 'r _ n',
    help: { widget: 'verb-cards', params: { verbs: window.U5_VERBS }, caption: 'Cari kartu run.' },
    explain: 'run → ran.'
  },
  {
    id: 'g5-08', type: 'short', level: 2,
    q: 'Write the past simple of <b>carry</b>.',
    qId: 'Tulis bentuk lampau dari "carry".',
    answer: ['carried'],
    hint: 'Konsonan + y → ied.',
    help: { widget: 'gap-fill', params: { items: window.U5_GAPS.regular }, caption: 'Latihan regular verbs.' },
    explain: 'carry → carried (y → ied).'
  },
  {
    id: 'g5-09', type: 'mcq', level: 1,
    q: 'Which sentence is an <b>instruction</b>?',
    qId: 'Kalimat mana yang merupakan instruksi?',
    options: ['Cut out the mask carefully.', 'I cut out the mask.', 'She is cutting the mask.', 'The mask was cut.'],
    answer: 'Cut out the mask carefully.',
    hint: 'Instruksi dimulai dengan kata kerja dasar.',
    help: { widget: 'build-sentence', params: { items: window.U5_BUILD }, caption: 'Susun kalimat instruksi.' },
    explain: 'Instructions start with a base verb (imperative).'
  },
  {
    id: 'g5-10', type: 'mcq', level: 2,
    q: 'Put the instructions in order: (a) Then, colour it in. (b) Finally, cut it out. (c) First, draw a hero.',
    qId: 'Urutkan instruksinya.',
    options: ['c, a, b', 'a, b, c', 'b, c, a', 'c, b, a'], answer: 'c, a, b',
    hint: 'First → Then → Finally.',
    help: { widget: 'build-sentence', params: { items: window.U5_BUILD }, caption: 'Contoh instruksi.' },
    explain: 'First (c), Then (a), Finally (b).'
  },
  {
    id: 'g5-11', type: 'mcq', level: 3,
    q: 'Choose the correct sentence.',
    qId: 'Pilih kalimat yang benar.',
    options: ['We swam in the lake and then we had a picnic.', 'We swimmed in the lake and then we haved a picnic.', 'We swim in the lake yesterday.', 'We swam in the lake and then we have a picnic yesterday.'],
    answer: 'We swam in the lake and then we had a picnic.',
    hint: 'swim → swam, have → had.',
    help: { widget: 'verb-cards', params: { verbs: window.U5_VERBS }, caption: 'Cek kartu swim dan have.' },
    explain: 'swim → swam, have → had. Both verbs must be in the past.'
  },
  {
    id: 'g5-12', type: 'essay', level: 3,
    q: 'Write <b>three</b> sentences about an adventure you had. Use the past simple. Use at least <b>two irregular</b> verbs.',
    qId: 'Tulis tiga kalimat tentang petualanganmu. Gunakan past simple dan minimal dua irregular verbs.',
    hint: 'Last holiday I went… I saw… We ate…',
    help: { widget: 'verb-cards', params: { verbs: window.U5_VERBS }, caption: 'Pilih kata kerja dari kartu.' },
    model: 'Last holiday I went to the forest with my family. We saw a big waterfall and we swam in the river. Then we climbed a hill and had a picnic.',
    modelId: 'Liburan lalu aku pergi ke hutan bersama keluarga. Kami melihat air terjun besar dan berenang di sungai. Lalu kami mendaki bukit dan piknik.',
    checklist: ['Three sentences in the past simple', 'At least two irregular verbs (went, saw, swam…)', 'Regular verbs end in -ed', 'Time words (Last…, Then…)'],
    explain: 'Past simple: regular -ed, irregular dihafal.'
  }
];
