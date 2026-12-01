/*
 * ENGLISH · VOCABULARY UNIT 1–5 (EASE 1, 5 soal)
 * U1 adjectives, families, sports & hobbies, jobs · U2 landscape, solar system, natural events
 * U3 rooms, types of house · U4 food & food adjectives · U5 parts of a book, describing people, drawing
 */
(function () {
  var W = window.TamanWidgets;
  var SORTS = {
    'vocab-u1': {
      bins: [{ key: 'job', label: '👷 Jobs<br><small>pekerjaan</small>' }, { key: 'fam', label: '👨‍👩‍👧 Family<br><small>keluarga</small>' }, { key: 'hob', label: '🏸 Sports & hobbies' }],
      items: [
        { e: '📚', label: 'librarian', bin: 'job', why: 'A librarian works in a library.' },
        { e: '🧹', label: 'caretaker', bin: 'job', why: 'A caretaker looks after a building.' },
        { e: '🚒', label: 'firefighter', bin: 'job', why: 'A firefighter puts out fires.' },
        { e: '👩‍🍳', label: 'cook', bin: 'job', why: 'A cook makes food.' },
        { e: '👵', label: 'grandmother', bin: 'fam', why: 'Your mum\'s or dad\'s mother.' },
        { e: '🧑', label: 'cousin', bin: 'fam', why: 'Your aunt\'s or uncle\'s child.' },
        { e: '👨', label: 'uncle', bin: 'fam', why: 'Your mum\'s or dad\'s brother.' },
        { e: '♟️', label: 'chess', bin: 'hob', why: 'Chess is a board game.' },
        { e: '🏸', label: 'badminton', bin: 'hob', why: 'Badminton is a sport.' },
        { e: '🎨', label: 'painting', bin: 'hob', why: 'Painting is a hobby.' }
      ]
    },
    'vocab-u2': {
      bins: [{ key: 'space', label: '🪐 Solar system' }, { key: 'event', label: '🌋 Natural events' }, { key: 'land', label: '🏞️ Landscape adjectives' }],
      items: [
        { e: '🪐', label: 'planet', bin: 'space', why: 'A planet orbits the Sun.' },
        { e: '🌙', label: 'moon', bin: 'space', why: 'A moon orbits a planet.' },
        { e: '🔄', label: 'orbit', bin: 'space', why: 'To orbit = to travel around something.' },
        { e: '🔭', label: 'telescope', bin: 'space', why: 'We look at stars with a telescope.' },
        { e: '🌋', label: 'volcano', bin: 'event', why: 'A volcano can erupt.' },
        { e: '🌊', label: 'flood', bin: 'event', why: 'A flood = a lot of water covers the land.' },
        { e: '🌪️', label: 'tornado', bin: 'event', why: 'A tornado is a spinning wind.' },
        { e: '🪨', label: 'rocky', bin: 'land', why: 'rocky = full of rocks.' },
        { e: '🏖️', label: 'sandy', bin: 'land', why: 'sandy = covered with sand.' },
        { e: '⛰️', label: 'steep', bin: 'land', why: 'steep = going up very quickly.' }
      ]
    },
    'vocab-u3': {
      bins: [{ key: 'room', label: '🚪 Rooms<br><small>ruangan</small>' }, { key: 'house', label: '🏡 Types of house' }],
      items: [
        { e: '🍳', label: 'kitchen', bin: 'room', why: 'We cook in the kitchen.' },
        { e: '🛁', label: 'bathroom', bin: 'room', why: 'We wash in the bathroom.' },
        { e: '🛋️', label: 'living room', bin: 'room', why: 'We relax in the living room.' },
        { e: '📦', label: 'attic', bin: 'room', why: 'An attic is a room under the roof.' },
        { e: '🚗', label: 'garage', bin: 'room', why: 'We keep the car in the garage.' },
        { e: '🏢', label: 'flat', bin: 'house', why: 'A flat is a home in a big building.' },
        { e: '🏠', label: 'bungalow', bin: 'house', why: 'A bungalow has only one floor.' },
        { e: '🛖', label: 'cottage', bin: 'house', why: 'A cottage is a small house in the country.' },
        { e: '🧊', label: 'igloo', bin: 'house', why: 'An igloo is made of snow.' },
        { e: '🚤', label: 'houseboat', bin: 'house', why: 'A houseboat is a home on water.' }
      ]
    },
    'vocab-u4': {
      bins: [{ key: 'taste', label: '👅 Taste<br><small>rasa</small>' }, { key: 'texture', label: '🦷 Texture<br><small>tekstur</small>' }],
      items: [
        { e: '🍋', label: 'sour', bin: 'taste', why: 'Lemons taste sour.' },
        { e: '🍬', label: 'sweet', bin: 'taste', why: 'Sweets taste sweet.' },
        { e: '🌶️', label: 'spicy', bin: 'taste', why: 'Chillies are spicy.' },
        { e: '🧂', label: 'salty', bin: 'taste', why: 'Crisps can be salty.' },
        { e: '🥕', label: 'crunchy', bin: 'texture', why: 'Carrots are crunchy.' },
        { e: '🍉', label: 'juicy', bin: 'texture', why: 'Watermelon is juicy.' },
        { e: '🍦', label: 'creamy', bin: 'texture', why: 'Ice cream is creamy.' },
        { e: '🥩', label: 'chewy', bin: 'texture', why: 'Chewy food needs a lot of chewing.' }
      ]
    },
    'vocab-u5': {
      bins: [{ key: 'book', label: '📖 Parts of a book' }, { key: 'person', label: '🧑 Describing people' }, { key: 'draw', label: '✏️ Drawing words' }],
      items: [
        { e: '🔤', label: 'title', bin: 'book', why: 'The title is the name of the book.' },
        { e: '✍️', label: 'author', bin: 'book', why: 'The author writes the book.' },
        { e: '🖌️', label: 'illustrator', bin: 'book', why: 'The illustrator draws the pictures.' },
        { e: '📑', label: 'contents page', bin: 'book', why: 'The contents page lists the chapters.' },
        { e: '📘', label: 'glossary', bin: 'book', why: 'A glossary explains difficult words.' },
        { e: '🦱', label: 'curly hair', bin: 'person', why: 'curly = keriting.' },
        { e: '🦸', label: 'brave', bin: 'person', why: 'brave = berani.' },
        { e: '🧠', label: 'clever', bin: 'person', why: 'clever = pintar.' },
        { e: '✏️', label: 'sketch', bin: 'draw', why: 'A sketch is a quick drawing.' },
        { e: '🖍️', label: 'shade', bin: 'draw', why: 'To shade = to make parts darker.' }
      ]
    }
  };
  Object.keys(SORTS).forEach(function (k) {
    W.register(k, function (host, p, api) {
      var cfg = SORTS[k];
      W.sort(host, { bins: cfg.bins, items: p.count ? cfg.items.slice().sort(function () { return Math.random() - 0.5; }).slice(0, p.count) : cfg.items, doneText: 'Semua kata sudah di tempat yang benar!' }, api);
    });
  });

  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['english/vocabulary'] = [
    // U1
    { id: 'vo-01', type: 'mcq', level: 1, q: 'A person who works in a library is a…', qId: 'Orang yang bekerja di perpustakaan adalah…', options: ['librarian', 'caretaker', 'chef', 'pilot'], answer: 'librarian', hint: 'library → librar…', help: { widget: 'vocab-u1', params: { count: 6 }, caption: 'Sortir kata Unit 1.' }, explain: 'A librarian works in a library.' },
    { id: 'vo-02', type: 'mcq', level: 1, q: 'Your aunt\'s son is your…', qId: 'Anak laki-laki bibimu adalah … mu.', options: ['cousin', 'uncle', 'brother', 'grandfather'], answer: 'cousin', hint: 'sepupu', help: { widget: 'vocab-u1', params: {}, caption: 'Lihat kotak Family.' }, explain: 'Your aunt\'s or uncle\'s children are your cousins.' },
    { id: 'vo-03', type: 'mcq', level: 2, q: 'Which word is the <b>odd one out</b>?', qId: 'Kata mana yang BERBEDA dari yang lain?', options: ['chess', 'nurse', 'firefighter', 'caretaker'], answer: 'chess', hint: 'Tiga kata adalah pekerjaan.', help: { widget: 'vocab-u1', params: {}, caption: 'Sortir kata-katanya.' }, explain: 'nurse, firefighter, caretaker are jobs. Chess is a game.' },
    { id: 'vo-04', type: 'mcq', level: 1, q: 'Someone who always helps other people is…', qId: 'Seseorang yang selalu menolong orang lain adalah…', options: ['helpful', 'lazy', 'noisy', 'rude'], answer: 'helpful', hint: 'help + ful', explain: 'helpful = suka menolong.' },
    // U2
    { id: 'vo-05', type: 'mcq', level: 1, q: 'The Earth travels around the Sun. This path is called an…', qId: 'Bumi bergerak mengelilingi Matahari. Lintasannya disebut…', options: ['orbit', 'island', 'eruption', 'equator'], answer: 'orbit', hint: 'lintasan = o…', help: { widget: 'vocab-u2', params: {}, caption: 'Lihat kotak Solar system.' }, explain: 'An orbit is the path of a planet around the Sun.' },
    { id: 'vo-06', type: 'mcq', level: 1, q: 'A mountain that can explode with hot lava is a…', qId: 'Gunung yang bisa meletus dengan lava panas adalah…', options: ['volcano', 'tornado', 'flood', 'desert'], answer: 'volcano', hint: '🌋', help: { widget: 'vocab-u2', params: {}, caption: 'Lihat kotak Natural events.' }, explain: 'A volcano erupts lava and ash.' },
    { id: 'vo-07', type: 'mcq', level: 2, q: 'The path up the hill was very ___. It was hard to climb.', qId: 'Jalan ke bukit sangat ___. Sulit didaki.', options: ['steep', 'sandy', 'flat', 'wet'], answer: 'steep', hint: 'Naik dengan tajam = curam.', help: { widget: 'vocab-u2', params: {}, caption: 'Landscape adjectives.' }, explain: 'steep = curam.' },
    { id: 'vo-08', type: 'mcq', level: 1, q: 'We use a ___ to look at stars and planets.', qId: 'Kita memakai ___ untuk melihat bintang dan planet.', options: ['telescope', 'microscope', 'thermometer', 'magnet'], answer: 'telescope', hint: '🔭', help: { widget: 'vocab-u2', params: {}, caption: 'Lihat kotak Solar system.' }, explain: 'A telescope makes far things look closer.' },
    // U3
    { id: 'vo-09', type: 'mcq', level: 1, q: 'A house with only <b>one floor</b> (no stairs) is a…', qId: 'Rumah dengan satu lantai saja (tanpa tangga) disebut…', options: ['bungalow', 'flat', 'attic', 'garage'], answer: 'bungalow', hint: 'Lihat kotak Types of house.', help: { widget: 'vocab-u3', params: {}, caption: 'Sortir kata Unit 3.' }, explain: 'A bungalow has only one floor.' },
    { id: 'vo-10', type: 'mcq', level: 1, q: 'The room at the top of a house, under the roof, is the…', qId: 'Ruangan di bagian paling atas rumah, di bawah atap, disebut…', options: ['attic', 'kitchen', 'hall', 'cellar'], answer: 'attic', hint: 'loteng', help: { widget: 'vocab-u3', params: {}, caption: 'Lihat kotak Rooms.' }, explain: 'attic = loteng.' },
    { id: 'vo-11', type: 'mcq', level: 2, q: 'Which home <b>floats on water</b>?', qId: 'Rumah mana yang mengapung di air?', options: ['houseboat', 'igloo', 'cottage', 'flat'], answer: 'houseboat', hint: 'house + boat', help: { widget: 'vocab-u3', params: {}, caption: 'Types of house.' }, explain: 'A houseboat is a boat that people live on.' },
    // U4
    { id: 'vo-12', type: 'mcq', level: 1, q: 'Lemons taste…', qId: 'Lemon rasanya…', options: ['sour', 'sweet', 'salty', 'creamy'], answer: 'sour', hint: '🍋 asam', help: { widget: 'vocab-u4', params: {}, caption: 'Sortir kata rasa & tekstur.' }, explain: 'sour = asam.' },
    { id: 'vo-13', type: 'mcq', level: 1, q: 'A fresh carrot is…', qId: 'Wortel segar itu…', options: ['crunchy', 'creamy', 'juicy', 'sour'], answer: 'crunchy', hint: 'Bunyinya kriuk saat digigit.', help: { widget: 'vocab-u4', params: {}, caption: 'Kotak Texture.' }, explain: 'crunchy = renyah.' },
    { id: 'vo-14', type: 'mcq', level: 2, q: 'Which word describes a <b>taste</b>, not a texture?', qId: 'Kata mana yang menggambarkan RASA, bukan tekstur?', options: ['spicy', 'chewy', 'crunchy', 'creamy'], answer: 'spicy', hint: 'Taste = rasa di lidah.', help: { widget: 'vocab-u4', params: {}, caption: 'Sortir taste dan texture.' }, explain: 'spicy is a taste. chewy, crunchy and creamy are textures.' },
    // U5
    { id: 'vo-15', type: 'mcq', level: 1, q: 'The person who draws the pictures in a book is the…', qId: 'Orang yang menggambar ilustrasi di buku disebut…', options: ['illustrator', 'author', 'reader', 'librarian'], answer: 'illustrator', hint: 'illustration = gambar.', help: { widget: 'vocab-u5', params: {}, caption: 'Parts of a book.' }, explain: 'The author writes the words. The illustrator draws the pictures.' },
    { id: 'vo-16', type: 'mcq', level: 2, q: 'Which part of a book explains the meaning of difficult words?', qId: 'Bagian buku mana yang menjelaskan arti kata-kata sulit?', options: ['glossary', 'contents page', 'title', 'cover'], answer: 'glossary', hint: 'Biasanya di belakang buku.', help: { widget: 'vocab-u5', params: {}, caption: 'Parts of a book.' }, explain: 'A glossary is a list of words with their meanings.' },
    { id: 'vo-17', type: 'mcq', level: 1, q: 'The superhero was not afraid of anything. He was very…', qId: 'Superhero itu tidak takut apa pun. Ia sangat…', options: ['brave', 'shy', 'sleepy', 'curly'], answer: 'brave', hint: 'berani', help: { widget: 'vocab-u5', params: {}, caption: 'Describing people.' }, explain: 'brave = berani.' },
    { id: 'vo-18', type: 'short', level: 2, q: 'Write the word: a quick, simple drawing is a s________.', qId: 'Tulis katanya: gambar cepat dan sederhana disebut s________.', answer: ['sketch'], hint: 's _ _ _ _ h', help: { widget: 'vocab-u5', params: {}, caption: 'Drawing words.' }, explain: 'sketch = sketsa.' }
  ];
})();
