/*
 * ENGLISH · BANK SOAL TAMBAHAN (latihan ekstra, gaya Cambridge Stage 4)
 * Soal tetap berbahasa Inggris (seperti ujian); qId = terjemahan perintah, hint = petunjuk Indonesia.
 * Teks bacaan & naskah listening baru di bawah ini ditulis khusus untuk aplikasi ini.
 * Muat sesudah <bahasan>.data.js.
 */
(function () {
  'use strict';
  var QB = window.TOPIC_QUESTIONS;
  if (!QB) return;
  function put(topic, list) { if (QB[topic]) list.forEach(function (q) { QB[topic].push(q); }); }
  // m(id, level, q, qId, options[0 = benar], hint, explain, extra)
  function m(id, level, q, qId, options, hint, explain, extra) {
    var o = { id: id, type: 'mcq', level: level, q: q, qId: qId, options: options, answer: options[0], hint: hint, explain: explain };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  function s(id, level, q, qId, answer, hint, explain, extra) {
    var o = { id: id, type: 'short', level: level, q: q, qId: qId, answer: answer, hint: hint, explain: explain };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }

  /* ---------------- UNIT 1 · imperatives, both/too, frequency, -ing / to ---------------- */
  put('english/u1-grammar', [
    m('ex-g1-01', 1, '___ quiet in the library, please.', 'Lengkapi kalimat perintah: "___ quiet in the library, please."',
      ['Be', 'Is', 'Being', 'To be'], 'Perintah = kata kerja dasar di awal.', 'Imperative: base verb → "Be quiet…"'),
    m('ex-g1-02', 1, '___ touch the oven. It is hot!', 'Lengkapi larangan: "___ touch the oven. It is hot!"',
      ["Don't", "Doesn't", 'Not', 'No'], "Larangan = Don't + kata kerja dasar.", "Negative imperative: Don't + base verb."),
    m('ex-g1-03', 1, 'Which sentence is an <b>instruction</b>?', 'Kalimat mana yang merupakan perintah?',
      ['Turn left at the bank.', 'He turned left at the bank.', 'Is the bank on the left?', 'The bank is on the left.'],
      'Perintah dimulai dengan kata kerja.', 'An instruction (imperative) starts with a verb: "Turn…".'),
    m('ex-g1-04', 2, 'I ___ brush my teeth before bed. I do it every night.', 'Aku ___ menggosok gigi sebelum tidur, setiap malam.',
      ['always', 'never', 'sometimes', 'rarely'], 'Setiap malam = 100%.', 'Every night = always.'),
    m('ex-g1-05', 2, 'Which sentence puts <b>often</b> in the right place?', 'Di mana letak "often"? Pilih kalimat yang benar.',
      ['She is often late.', 'She often is late.', 'Often she late is.', 'She is late often is.'],
      'Adverb of frequency diletakkan SESUDAH "is/am/are".', 'With the verb "be", the frequency adverb goes after it: She is often late.'),
    m('ex-g1-06', 2, 'Which sentence is correct?', 'Kalimat mana yang benar?',
      ['We usually walk to school.', 'We walk usually to school.', 'Usually we to school walk.', 'We walk to school usually always.'],
      'Adverb of frequency diletakkan SEBELUM kata kerja utama.', 'The adverb goes before the main verb: We usually walk…'),
    m('ex-g1-07', 2, 'My brother likes cats. I like cats ___.', 'Kakakku suka kucing. Aku ___ suka kucing.',
      ['too', 'both', 'and', 'so'], '"juga" di akhir kalimat = too.', '"too" goes at the end of the sentence.'),
    m('ex-g1-08', 2, '___ Leo and Sam play in the school band.', 'Leo ___ Sam (keduanya) bermain di band sekolah.',
      ['Both', 'Too', 'Also', 'Either'], 'both … and … = keduanya.', 'Both Leo and Sam = the two of them.'),
    m('ex-g1-09', 2, 'I finished ___ my homework at six o\'clock.', 'Aku selesai ___ PR jam enam.',
      ['doing', 'to do', 'do', 'did'], 'finish + -ing.', 'finish is followed by -ing: finished doing.'),
    m('ex-g1-10', 2, 'Dad decided ___ a new bike for me.', 'Ayah memutuskan ___ sepeda baru untukku.',
      ['to buy', 'buying', 'buy', 'bought'], 'decide + to + kata kerja.', 'decide is followed by to + verb: decided to buy.'),
    m('ex-g1-11', 3, 'Which sentence is correct?', 'Kalimat mana yang benar?',
      ['She hopes to win the race.', 'She hopes winning the race.', 'She hopes win the race.', 'She hope to winning the race.'],
      'hope + to + kata kerja.', 'hope + to + verb: She hopes to win.'),
    s('ex-g1-12', 2, 'Put the words in order: <b>never / Tom / late / is</b>', 'Susun kata-kata menjadi kalimat: never / Tom / late / is',
      ['tom is never late', 'tom is never late.'], 'Subjek + is + never + kata sifat.', 'Tom is never late.')
  ]);

  /* ---------------- UNIT 2 · comparatives & superlatives ---------------- */
  put('english/u2-grammar', [
    m('ex-g2-01', 1, 'The Sun is ___ than the Moon.', 'Matahari lebih ___ daripada Bulan.',
      ['bigger', 'biggest', 'more big', 'big'], 'Membandingkan 2 hal → -er + than. big → bigger (huruf g digandakan).', 'Two things: bigger than.'),
    m('ex-g2-02', 1, 'Jupiter is the ___ planet in our solar system.', 'Jupiter adalah planet ___ di tata surya kita.',
      ['largest', 'larger', 'most large', 'large'], 'the + -est = paling.', 'the largest = number 1 of all.'),
    m('ex-g2-03', 2, 'A cheetah is ___ than a horse.', 'Cheetah lebih ___ daripada kuda.',
      ['faster', 'fastest', 'more fast', 'more faster'], 'fast → faster.', 'Short adjective + -er: faster than.'),
    m('ex-g2-04', 2, 'This book is ___ than that one.', 'Buku ini lebih ___ daripada buku itu.',
      ['more interesting', 'interestinger', 'most interesting', 'more interestinger'], 'Kata sifat panjang → more + kata sifat.', 'Long adjectives use more: more interesting than.'),
    m('ex-g2-05', 2, 'Mercury is the ___ planet to the Sun.', 'Merkurius adalah planet yang paling ___ dengan Matahari.',
      ['closest', 'closer', 'most close', 'close'], 'close → closest (paling dekat).', 'Superlative: the closest.'),
    m('ex-g2-06', 2, 'My handwriting is ___ than my brother\'s.', 'Tulisanku lebih ___ daripada tulisan kakakku.',
      ['better', 'gooder', 'best', 'more good'], 'good → better → best (tidak beraturan).', 'Irregular: good → better → best.'),
    m('ex-g2-07', 2, 'Today is the ___ day of the year!', 'Hari ini adalah hari ___ tahun ini!',
      ['hottest', 'hotter', 'most hot', 'hotest'], 'hot → hottest (huruf t digandakan).', 'hot → hotter → hottest.'),
    m('ex-g2-08', 3, 'This is the ___ film I have ever seen. I hated it!', 'Ini film ___ yang pernah kulihat. Aku tidak suka!',
      ['worst', 'baddest', 'worse', 'most bad'], 'bad → worse → worst.', 'Irregular: bad → worse → worst.'),
    m('ex-g2-09', 2, 'Which sentence is correct?', 'Kalimat mana yang benar?',
      ['Mars is smaller than Earth.', 'Mars is smaller then Earth.', 'Mars is more small than Earth.', 'Mars is smallest than Earth.'],
      'than (bukan then) untuk membandingkan.', 'Comparatives use "than": smaller than.'),
    m('ex-g2-10', 2, 'The desert is ___ than the forest.', 'Gurun lebih ___ daripada hutan.',
      ['drier', 'dryer', 'more dry', 'driest'], 'dry → drier (y menjadi i).', 'Adjectives ending in consonant + y: y → ier (dry → drier).'),
    s('ex-g2-11', 2, 'Write the superlative of <b>happy</b>: the ________', 'Tulis bentuk superlatif dari "happy": the ___',
      ['happiest', 'the happiest'], 'y → iest.', 'happy → happier → happiest.'),
    s('ex-g2-12', 2, 'Write the comparative of <b>beautiful</b>: ________ beautiful', 'Tulis bentuk komparatif "beautiful": ___ beautiful',
      ['more', 'more beautiful'], 'Kata sifat panjang memakai more.', 'more beautiful.')
  ]);

  /* ---------------- UNIT 3 · purpose, yes/no questions, made of/from, might/could ---------------- */
  put('english/u3-grammar', [
    m('ex-g3-01', 1, 'We use a key ___ the door.', 'Kita memakai kunci ___ membuka pintu.',
      ['to open', 'for open', 'opening to', 'open'], 'Untuk tujuan: to + kata kerja.', 'Infinitive of purpose: to open.'),
    m('ex-g3-02', 2, 'I went to the shop ___ some bread.', 'Aku pergi ke toko ___ membeli roti.',
      ['to buy', 'for buying to', 'buy', 'bought'], 'Mengapa pergi? → to + kata kerja.', 'Purpose: to buy.'),
    m('ex-g3-03', 1, 'This table is made ___ wood.', 'Meja ini terbuat ___ kayu.',
      ['of', 'from', 'by', 'with'], 'Bahannya masih terlihat (kayu tetap kayu) → made of.', 'We can still see the wood → made of.'),
    m('ex-g3-04', 2, 'Paper is made ___ trees.', 'Kertas dibuat ___ pohon.',
      ['from', 'of', 'by', 'in'], 'Bahannya sudah berubah (pohon tidak terlihat lagi) → made from.', 'The trees are changed into paper → made from.'),
    m('ex-g3-05', 2, 'Choose the correct question: "___ you live in a flat?"', 'Pilih pertanyaan yang benar: "___ you live in a flat?"',
      ['Do', 'Does', 'Are', 'Is'], 'you + kata kerja biasa → Do.', 'Do you live…?'),
    m('ex-g3-06', 2, '"___ your house have a garden?" "Yes, it does."', 'Lengkapi pertanyaan: "___ your house have a garden?"',
      ['Does', 'Do', 'Is', 'Has'], 'Jawabannya "it does" → pertanyaannya Does.', 'Your house = it → Does…? Yes, it does.'),
    m('ex-g3-07', 2, '"Is there a bathroom upstairs?" Which answer is correct?', 'Jawaban mana yang benar untuk "Is there a bathroom upstairs?"',
      ['Yes, there is.', 'Yes, it is.', 'Yes, there does.', 'Yes, is there.'], 'Is there…? → Yes, there is.', 'Short answer: Yes, there is. / No, there isn\'t.'),
    m('ex-g3-08', 2, 'Take an umbrella. It ___ rain later.', 'Bawa payung. Nanti ___ hujan (mungkin).',
      ['might', 'must', 'is', 'did'], 'Belum pasti → might / may / could.', '"might" shows something is possible, not certain.'),
    m('ex-g3-09', 3, 'Which sentence means the speaker is <b>not sure</b>?', 'Kalimat mana yang berarti pembicara TIDAK YAKIN?',
      ['We could build a treehouse.', 'We built a treehouse.', 'We are building a treehouse.', 'We build treehouses every year.'],
      'could = mungkin (kemungkinan).', '"could" talks about a possibility.'),
    m('ex-g3-10', 2, 'A fridge is used ___ keep food cold.', 'Kulkas dipakai ___ menjaga makanan tetap dingin.',
      ['to', 'for', 'by', 'at'], 'used to + kata kerja (tujuan).', 'Purpose: used to keep.'),
    s('ex-g3-11', 2, 'Complete: Glass is made ________ sand. (one word)', 'Lengkapi: Glass is made ___ sand. (satu kata)',
      ['from'], 'Pasir berubah menjadi kaca, tidak terlihat lagi.', 'The sand is changed → made from.'),
    s('ex-g3-12', 2, 'Make a yes/no question: <b>can / swim / you</b> ?', 'Susun pertanyaan: can / swim / you ?',
      ['can you swim', 'can you swim?'], 'Kata kerja bantu (can) di depan.', 'Can you swim?')
  ]);

  /* ---------------- UNIT 4 · some/any, passive, quantifiers, connectives ---------------- */
  put('english/u4-grammar', [
    m('ex-g4-01', 1, 'Are there ___ apples in the bowl?', 'Apakah ada ___ apel di mangkuk?',
      ['any', 'some', 'a', 'much'], 'Kalimat tanya → biasanya any.', 'Questions usually use any.'),
    m('ex-g4-02', 1, 'There isn\'t ___ bread left.', 'Tidak ada ___ roti yang tersisa.',
      ['any', 'some', 'many', 'a'], 'Kalimat negatif → any.', 'Negative sentences use any.'),
    m('ex-g4-03', 2, 'Can I have ___ water, please?', 'Boleh aku minta ___ air?',
      ['some', 'any', 'many', 'a'], 'Meminta/menawarkan dengan sopan → some.', 'Polite requests and offers use some.'),
    m('ex-g4-04', 2, 'How ___ sugar do you need?', 'Berapa ___ gula yang kamu butuhkan?',
      ['much', 'many', 'lot', 'few'], 'Gula tidak bisa dihitung → much.', 'Uncountable (sugar) → How much?'),
    m('ex-g4-05', 2, 'How ___ eggs are in the box?', 'Berapa ___ telur di dalam kotak?',
      ['many', 'much', 'lot', 'any'], 'Telur bisa dihitung → many.', 'Countable (eggs) → How many?'),
    m('ex-g4-06', 2, 'Rice ___ in many countries in Asia.', 'Padi ___ di banyak negara di Asia.',
      ['is grown', 'grows by', 'is grow', 'are grown'], 'Kalimat pasif: is/are + kata kerja bentuk 3.', 'Present passive: is + past participle → is grown.'),
    m('ex-g4-07', 2, 'Cheese ___ from milk.', 'Keju ___ dari susu.',
      ['is made', 'makes', 'is make', 'made is'], 'Pasif: is made.', 'Present passive: is made.'),
    m('ex-g4-08', 3, 'The vegetables ___ and then they are cooked.', 'Sayurannya ___ lalu dimasak.',
      ['are washed', 'is washed', 'washes', 'are wash'], 'vegetables (jamak) → are + bentuk 3.', 'Plural subject → are washed.'),
    m('ex-g4-09', 2, 'I was hungry, ___ I made a sandwich.', 'Aku lapar, ___ aku membuat roti isi.',
      ['so', 'because', 'but', 'or'], 'Akibat → so (jadi).', '"so" shows the result.'),
    m('ex-g4-10', 2, 'I can\'t eat peanuts ___ I am allergic to them.', 'Aku tidak bisa makan kacang ___ aku alergi.',
      ['because', 'so', 'but', 'and'], 'Alasan → because (karena).', '"because" gives the reason.'),
    m('ex-g4-11', 2, 'I like pizza, ___ I don\'t like burgers.', 'Aku suka pizza, ___ aku tidak suka burger.',
      ['but', 'so', 'because', 'and'], 'Dua hal yang berlawanan → but (tetapi).', '"but" joins two different ideas.'),
    s('ex-g4-12', 2, 'Complete: There are a ________ of oranges on the tree. (one word)', 'Lengkapi: There are a ___ of oranges on the tree. (satu kata)',
      ['lot'], 'a lot of = banyak.', 'a lot of = many.')
  ]);

  /* ---------------- UNIT 5 · instructions & past simple ---------------- */
  put('english/u5-grammar', [
    m('ex-g5-01', 1, 'Yesterday we ___ to the museum.', 'Kemarin kami ___ ke museum.',
      ['went', 'go', 'goed', 'going'], 'go → went (tidak beraturan).', 'Irregular past: go → went.'),
    m('ex-g5-02', 1, 'Last week I ___ a big fish.', 'Minggu lalu aku ___ ikan besar.',
      ['caught', 'catched', 'catch', 'catching'], 'catch → caught.', 'Irregular past: catch → caught.'),
    m('ex-g5-03', 1, 'She ___ the door and went inside.', 'Ia ___ pintu lalu masuk.',
      ['opened', 'open', 'opens', 'openned'], 'Kata kerja beraturan + ed.', 'Regular past: open → opened.'),
    m('ex-g5-04', 2, 'We ___ a sandcastle on the beach.', 'Kami ___ istana pasir di pantai.',
      ['built', 'builded', 'build', 'buildt'], 'build → built.', 'Irregular past: build → built.'),
    m('ex-g5-05', 2, 'The children ___ when they saw the clown.', 'Anak-anak ___ ketika melihat badut.',
      ['laughed', 'laught', 'laughd', 'laughing'], 'laugh + ed.', 'Regular past: laughed.'),
    m('ex-g5-06', 2, 'Which sentence is in the <b>past simple</b>?', 'Kalimat mana yang memakai past simple (lampau)?',
      ['They found a secret door.', 'They find a secret door.', 'They are finding a secret door.', 'They will find a secret door.'],
      'Cari kata kerja bentuk lampau.', 'found = past of find.'),
    m('ex-g5-07', 2, 'Did you ___ the dragon?', 'Apakah kamu ___ naga itu?',
      ['see', 'saw', 'seen', 'sees'], 'Sesudah did → kata kerja dasar.', 'After "did" we use the base verb: Did you see…?'),
    m('ex-g5-08', 2, 'I ___ like the film. It was boring.', 'Aku ___ suka filmnya. Membosankan.',
      ["didn't", "don't", 'wasn\'t', 'not'], "Negatif lampau → didn't + kata kerja dasar.", "Past negative: didn't + base verb."),
    m('ex-g5-09', 2, 'Put the instructions in order. What comes <b>first</b>?', 'Urutkan instruksi membuat sandwich. Mana yang PERTAMA?',
      ['Take two slices of bread.', 'Eat your sandwich.', 'Put the cheese on the bread.', 'Cut the sandwich in half.'],
      'Mulai dari menyiapkan bahan.', 'First, take the bread. Then add the cheese, cut it and finally eat it.'),
    m('ex-g5-10', 2, 'Which word is best to start the <b>last</b> step of instructions?', 'Kata mana yang tepat untuk memulai langkah TERAKHIR?',
      ['Finally,', 'First,', 'Next,', 'Then,'], 'Finally = terakhir.', 'Sequencing words: First → Next → Then → Finally.'),
    s('ex-g5-11', 2, 'Write the past simple of <b>write</b>.', 'Tulis bentuk lampau dari "write".',
      ['wrote'], 'Tidak beraturan: w _ o _ e.', 'write → wrote.'),
    s('ex-g5-12', 2, 'Write the past simple of <b>stop</b>.', 'Tulis bentuk lampau dari "stop".',
      ['stopped'], 'Huruf p digandakan sebelum -ed.', 'stop → stopped (double the p).')
  ]);

  /* ---------------- VOCABULARY (Unit 1–5) ---------------- */
  put('english/vocabulary', [
    m('ex-vo-01', 1, 'A person who flies a plane is a…', 'Orang yang menerbangkan pesawat adalah…', ['pilot', 'chef', 'nurse', 'farmer'], 'Bekerja di kokpit.', 'A pilot flies a plane.'),
    m('ex-vo-02', 1, 'A person who cooks food in a restaurant is a…', 'Orang yang memasak di restoran adalah…', ['chef', 'pilot', 'librarian', 'dentist'], 'Memakai topi putih tinggi.', 'A chef cooks in a restaurant.'),
    m('ex-vo-03', 1, 'Your mother\'s brother is your…', 'Saudara laki-laki ibumu adalah … mu.', ['uncle', 'cousin', 'nephew', 'grandfather'], 'paman', 'Your mother\'s brother = uncle.'),
    m('ex-vo-04', 2, 'Someone who is never scared is…', 'Seseorang yang tidak pernah takut adalah…', ['brave', 'shy', 'lazy', 'bossy'], 'berani', 'brave = not afraid.'),
    m('ex-vo-05', 2, 'A large area of land with very little rain and lots of sand is a…', 'Daerah luas dengan sedikit hujan dan banyak pasir adalah…', ['desert', 'forest', 'river', 'island'], 'gurun', 'A desert is dry and sandy.'),
    m('ex-vo-06', 2, 'Land with water all around it is an…', 'Daratan yang dikelilingi air adalah…', ['island', 'volcano', 'valley', 'orbit'], 'pulau', 'An island has water all around it.'),
    m('ex-vo-07', 1, 'The room where you cook food is the…', 'Ruangan tempat memasak adalah…', ['kitchen', 'bedroom', 'bathroom', 'garage'], 'dapur', 'We cook in the kitchen.'),
    m('ex-vo-08', 2, 'A house with an upstairs and a downstairs, joined to one other house, is a…', 'Rumah bertingkat yang menempel dengan satu rumah lain disebut…',
      ['semi-detached house', 'flat', 'cottage', 'tent'], 'semi = setengah (berbagi satu dinding).', 'A semi-detached house is joined to one other house.'),
    m('ex-vo-09', 2, 'Lemons taste…', 'Rasa lemon…', ['sour', 'sweet', 'salty', 'spicy'], 'asam', 'Lemons are sour.'),
    m('ex-vo-10', 2, 'Chilli peppers taste…', 'Rasa cabai…', ['spicy', 'sour', 'sweet', 'bitter'], 'pedas', 'Chilli is spicy (hot).'),
    m('ex-vo-11', 2, 'The page at the front of a book that shows the title and author is the…', 'Halaman depan buku yang berisi judul dan nama pengarang adalah…',
      ['cover', 'index', 'glossary', 'chapter'], 'sampul', 'The cover shows the title and the author.'),
    m('ex-vo-12', 3, 'The list at the back of a book that explains difficult words is the…', 'Daftar di belakang buku yang menjelaskan kata-kata sulit adalah…',
      ['glossary', 'contents', 'cover', 'blurb'], 'glosarium', 'A glossary explains difficult words.'),
    m('ex-vo-13', 2, 'Which word describes <b>hair</b>?', 'Kata mana yang menggambarkan rambut?', ['curly', 'tall', 'friendly', 'sandy'], 'keriting', 'Hair can be curly, straight or wavy.'),
    m('ex-vo-14', 2, 'Which word is the <b>odd one out</b>?', 'Kata mana yang BERBEDA dari yang lain?', ['bedroom', 'tornado', 'flood', 'earthquake'], 'Tiga kata adalah bencana alam.', 'tornado, flood and earthquake are natural events; bedroom is a room.')
  ]);

  /* ---------------- READING · 2 teks baru ---------------- */
  var OWL = { passageTitle: 'The Night Owl', passage: '<h3>The Night Owl</h3>' +
    '<p>Owls are birds that hunt at night. They have very big eyes, so they can see well in the dark. An owl can also turn its head almost all the way round to look behind it.</p>' +
    '<p>Owls have soft feathers. This means they can fly without making a sound, so the mice and insects they hunt do not hear them coming.</p>' +
    '<p>During the day, most owls sleep in trees, old barns or holes in rocks. A group of owls is called a parliament!</p>' +
    '<p>Owls are important because they eat lots of mice. Farmers are happy when owls live near their fields.</p>' };
  var FAIR = { passageTitle: 'The School Fair', passage: '<h3>The School Fair</h3>' +
    '<p>Last Saturday, Greenhill School had its first summer fair. The children planned it for three weeks. They wanted to collect money for new books for the library.</p>' +
    '<p>Class 4 made lemonade and cakes. Class 5 painted faces. Mr Patel, the head teacher, sat in a water tank, and children paid one dollar to throw a wet sponge at him!</p>' +
    '<p>At first, the weather was cloudy and only a few people came. But at eleven o\'clock the sun came out and the playground was soon full of families.</p>' +
    '<p>At the end of the day, the children counted the money. They had collected 650 dollars. "This is amazing," said the librarian. "Now we can buy 80 new books!"</p>' };
  function R(o, p) { o.passage = p.passage; o.passageTitle = p.passageTitle; return o; }
  put('english/reading', [
    R(m('ex-re-01', 1, 'When do owls hunt?', 'Kapan burung hantu berburu?', ['at night', 'in the morning', 'at lunchtime', 'in the afternoon'], 'Kalimat pertama.', '"Owls are birds that hunt at night."'), OWL),
    R(m('ex-re-02', 2, 'Why can owls see well in the dark?', 'Mengapa burung hantu bisa melihat dengan baik dalam gelap?', ['They have very big eyes.', 'They have soft feathers.', 'They sleep in barns.', 'They eat mice.'], 'Paragraf 1, cari kata "so".', '"They have very big eyes, so they can see well in the dark."'), OWL),
    R(m('ex-re-03', 2, 'Why don\'t mice hear owls coming?', 'Mengapa tikus tidak mendengar burung hantu datang?', ['Owls fly without making a sound.', 'Mice cannot hear.', 'Owls only hunt in the day.', 'Owls are very small.'], 'Paragraf 2.', 'Their soft feathers let them fly silently.'), OWL),
    R(s('ex-re-04', 2, 'What is a group of owls called? A ________.', 'Sekelompok burung hantu disebut apa? A ___.', ['parliament', 'a parliament'], 'Paragraf 3, kalimat terakhir.', '"A group of owls is called a parliament!"'), OWL),
    R(m('ex-re-05', 3, 'Why are farmers happy when owls live near their fields?', 'Mengapa petani senang jika burung hantu tinggal di dekat ladangnya?', ['Owls eat lots of mice.', 'Owls are beautiful.', 'Owls sleep in barns.', 'Owls make noise at night.'], 'Paragraf terakhir.', 'Owls eat mice, which can damage farmers\' crops.'), OWL),
    R(m('ex-re-06', 1, 'Why did the children have a fair?', 'Mengapa anak-anak mengadakan bazar?', ['to collect money for library books', 'to buy a water tank', 'to celebrate a birthday', 'to paint the school'], 'Paragraf 1, kalimat terakhir.', '"They wanted to collect money for new books for the library."'), FAIR),
    R(m('ex-re-07', 2, 'What did Class 5 do?', 'Apa yang dilakukan Kelas 5?', ['They painted faces.', 'They made lemonade.', 'They sat in a water tank.', 'They counted the money.'], 'Paragraf 2.', '"Class 5 painted faces."'), FAIR),
    R(m('ex-re-08', 2, 'What happened at eleven o\'clock?', 'Apa yang terjadi pada jam sebelas?', ['The sun came out and more people came.', 'It started to rain.', 'The fair finished.', 'Mr Patel went home.'], 'Paragraf 3, cari kata "But".', '"…at eleven o\'clock the sun came out and the playground was soon full of families."'), FAIR),
    R(s('ex-re-09', 2, 'How much money did the children collect? (Write a number.)', 'Berapa uang yang dikumpulkan anak-anak? (Tulis angka.)', ['650', '650 dollars', '$650'], 'Paragraf terakhir.', 'They collected 650 dollars.'), FAIR),
    R(m('ex-re-10', 3, 'How did the librarian feel?', 'Bagaimana perasaan pustakawan?', ['very pleased', 'angry', 'worried', 'bored'], '"This is amazing," …', 'She said "This is amazing", so she was very pleased.'), FAIR)
  ]);

  /* ---------------- LISTENING · 2 naskah baru ---------------- */
  var TRIP = "Good morning, Class 4. Tomorrow is our trip to the science museum. Please come to school at eight o'clock, not nine. The bus leaves at half past eight. Bring a packed lunch and a bottle of water, but don't bring any money, because the tickets are already paid. Wear comfortable shoes, because we will walk a lot. We will be back at school at three o'clock.";
  var PET = "My name is Omar and I have a pet rabbit called Snowy. She is white with a small black nose. Every morning I give her fresh carrots and some hay. She lives in a big wooden hutch in our garden. On Sundays, I clean her hutch with my sister, Nadia. Snowy is three years old, and her favourite thing is jumping on the grass.";
  function L(o, t) { o.listen = t; return o; }
  put('english/listening', [
    L(m('ex-li-01', 1, 'Listen. Where is Class 4 going tomorrow?', 'Dengarkan. Ke mana Kelas 4 pergi besok?', ['the science museum', 'the zoo', 'the beach', 'the library'], 'Kalimat kedua.', '"Tomorrow is our trip to the science museum."'), TRIP),
    L(m('ex-li-02', 2, 'Listen. What time must the children arrive at school?', 'Dengarkan. Jam berapa anak-anak harus tiba di sekolah?', ['8:00', '9:00', '8:30', '3:00'], 'Hati-hati: "…not nine".', '"Please come to school at eight o\'clock, not nine."', { keepOrder: true }), TRIP),
    L(m('ex-li-03', 2, 'Listen. What should the children <b>not</b> bring?', 'Dengarkan. Apa yang TIDAK boleh dibawa anak-anak?', ['money', 'a packed lunch', 'a bottle of water', 'comfortable shoes'], '"…but don\'t bring any…"', '"…don\'t bring any money, because the tickets are already paid."'), TRIP),
    L(m('ex-li-04', 3, 'Listen. Why should they wear comfortable shoes?', 'Dengarkan. Mengapa mereka harus memakai sepatu yang nyaman?', ['because they will walk a lot', 'because it will rain', 'because they will play football', 'because the bus is small'], 'Dengarkan kata "because".', '"Wear comfortable shoes, because we will walk a lot."'), TRIP),
    L(m('ex-li-05', 1, 'Listen. What kind of pet does Omar have?', 'Dengarkan. Hewan peliharaan apa yang dimiliki Omar?', ['a rabbit', 'a cat', 'a dog', 'a hamster'], 'Kalimat pertama.', '"I have a pet rabbit called Snowy."'), PET),
    L(m('ex-li-06', 2, 'Listen. What colour is Snowy\'s nose?', 'Dengarkan. Apa warna hidung Snowy?', ['black', 'white', 'pink', 'brown'], '"She is white with a small … nose."', '"She is white with a small black nose."'), PET),
    L(s('ex-li-07', 2, 'Listen. How old is Snowy? (Write a number.)', 'Dengarkan. Berapa umur Snowy? (Tulis angka.)', ['3', 'three', '3 years', 'three years', '3 years old', 'three years old'], 'Dengarkan bagian akhir.', '"Snowy is three years old."'), PET),
    L(m('ex-li-08', 2, 'Listen. Who helps Omar clean the hutch?', 'Dengarkan. Siapa yang membantu Omar membersihkan kandang?', ['his sister, Nadia', 'his mum', 'his friend', 'nobody'], '"On Sundays, I clean her hutch with…"', '"On Sundays, I clean her hutch with my sister, Nadia."'), PET)
  ]);

  /* ---------------- WRITING · tanda baca, fitur teks, tulisan pendek ---------------- */
  put('english/writing', [
    m('ex-wr-01', 1, 'Which sentence is punctuated <b>correctly</b>?', 'Kalimat mana yang tanda bacanya benar?',
      ['"Where is my bag?" asked Mia.', '"Where is my bag"? asked Mia.', 'Where is my bag? asked Mia.', '"Where is my bag." asked Mia?'],
      'Tanda tanya ada di DALAM tanda petik.', 'The question mark goes inside the speech marks.'),
    m('ex-wr-02', 2, 'Which sentence uses <b>capital letters</b> correctly?', 'Kalimat mana yang huruf kapitalnya benar?',
      ['On Monday, Sara visited London.', 'on monday, Sara visited london.', 'On monday, sara visited London.', 'On Monday, sara Visited london.'],
      'Nama hari, nama orang, dan nama kota diawali huruf kapital.', 'Days, names and places start with a capital letter.'),
    m('ex-wr-03', 2, 'Which is the best <b>title</b> for a fact file about tigers?', 'Judul mana yang paling cocok untuk fact file tentang harimau?',
      ['Tigers: Amazing Big Cats', 'I like my cat', 'Once upon a time', 'Come to our party!'],
      'Fact file = berisi fakta. Judulnya jelas tentang topiknya.', 'A fact file title tells the reader the topic.'),
    m('ex-wr-04', 2, 'Which sentence would you find in a <b>leaflet</b> that persuades people?', 'Kalimat mana yang biasanya ada di leaflet yang mengajak orang?',
      ['Don\'t miss our fantastic fun day!', 'The tiger lives in the jungle.', 'Once upon a time there was a king.', 'First, mix the flour and eggs.'],
      'Leaflet persuasif memakai kalimat ajakan dan kata-kata seru.', 'Persuasive leaflets use exciting words and commands like "Don\'t miss…!"'),
    m('ex-wr-05', 2, 'Which line comes from a <b>poem</b> that rhymes?', 'Baris mana yang berasal dari puisi yang berima?',
      ['The cat sat on the mat, / It wore a funny hat.', 'Cats have four legs.', 'Feed the cat twice a day.', '"Sit down," said the cat.'],
      'Rima = bunyi akhir yang sama (mat / hat).', 'mat and hat rhyme.'),
    m('ex-wr-06', 3, 'Which sentence is the best <b>opening</b> for a story?', 'Kalimat mana yang paling bagus untuk membuka cerita?',
      ['As the storm grew louder, Leo heard a knock at the door.', 'This is a story.', 'The end.', 'Leo is a boy.'],
      'Pembuka cerita yang baik membuat pembaca penasaran.', 'A good opening sets the scene and makes the reader want to read on.'),
    m('ex-wr-07', 2, 'Which word is a <b>noun</b>?', 'Kata mana yang merupakan kata benda (noun)?',
      ['castle', 'quickly', 'beautiful', 'run'], 'Kata benda = nama benda, orang, atau tempat.', 'castle is a thing/place → noun.'),
    m('ex-wr-08', 2, 'Which word is an <b>adjective</b>?', 'Kata mana yang merupakan kata sifat (adjective)?',
      ['enormous', 'jump', 'slowly', 'tree'], 'Kata sifat menjelaskan benda.', 'enormous describes a noun → adjective.'),
    {
      id: 'ex-wr-09', type: 'essay', level: 3,
      q: '<b>Famous landmark:</b> Write 3–4 sentences about a famous place in your country. Say where it is, what you can see there and why people visit it.',
      qId: 'Tulis 3–4 kalimat tentang tempat terkenal di negaramu: di mana, apa yang bisa dilihat, dan mengapa orang mengunjunginya.',
      hint: 'Contoh: Borobudur Temple · Monas · Lake Toba. Pakai kata "because".',
      model: 'Borobudur Temple is in Central Java, Indonesia. It is a huge, very old temple made of stone. You can see hundreds of statues and carvings. Many people visit it because it is beautiful and important to our history.',
      modelId: 'Candi Borobudur ada di Jawa Tengah, Indonesia. Candi ini sangat besar dan tua, terbuat dari batu. Kita bisa melihat ratusan arca dan relief. Banyak orang berkunjung karena candinya indah dan penting bagi sejarah kita.',
      checklist: ['Says where the place is', 'Describes what you can see (adjectives)', 'Gives a reason with "because"', 'Capital letters and full stops'],
      checklistId: ['Menyebutkan lokasi tempatnya', 'Menggambarkan apa yang terlihat (kata sifat)', 'Memberi alasan dengan "because"', 'Huruf kapital dan titik'],
      explain: 'Dinilai guru (4 poin): isi, kosakata, tata bahasa, tanda baca.'
    },
    {
      id: 'ex-wr-10', type: 'essay', level: 3,
      q: '<b>Story with dialogue:</b> Write the next 3–4 sentences of this story. Include one line of speech. "Ben opened the old box and gasped…"',
      qId: 'Tulis lanjutan cerita ini (3–4 kalimat) dan masukkan satu kalimat ucapan (dialog). "Ben opened the old box and gasped…"',
      hint: 'Apa isi kotaknya? Apa yang Ben katakan? Pakai tanda petik " ".',
      model: 'Inside the box was a tiny golden key. "What does it open?" Ben whispered to his sister. They searched the house all afternoon. At last, they found a small door behind the bookcase.',
      modelId: 'Di dalam kotak ada kunci emas kecil. "Kunci ini untuk membuka apa?" bisik Ben kepada adiknya. Mereka mencari di seluruh rumah sepanjang sore. Akhirnya, mereka menemukan pintu kecil di balik rak buku.',
      checklist: ['Continues the story clearly', 'One line of speech in speech marks', 'Past simple verbs', 'Capital letters and punctuation'],
      checklistId: ['Melanjutkan cerita dengan jelas', 'Satu kalimat ucapan dalam tanda petik', 'Kata kerja past simple', 'Huruf kapital dan tanda baca'],
      explain: 'Dinilai guru (4 poin): isi, dialog, tata bahasa, tanda baca.'
    }
  ]);
})();
