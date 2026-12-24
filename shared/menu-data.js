/*
 * DAFTAR MENU TAMAN BELAJAR PETUALANG
 * ------------------------------------
 * Satu-satunya tempat untuk menambah / membuka modul.
 * Disusun mengikuti kisi-kisi EASE 1 (Semester 1) Grade 4, 2026/2027.
 *
 * Chapter:
 * - unit          : nomor unit di buku (opsional, tampil di lingkaran nomor).
 * - examQuestions : jumlah soal di ujian (tampil sebagai chip "📝 n soal").
 * Module:
 * - href     : path dari root repo (tanpa "../").
 * - status   : 'ready' = bisa dimainkan, 'soon' = tampil terkunci "Segera Hadir".
 * - maxStars : jumlah bintang maksimal modul (dipakai untuk progres).
 * - quiz     : (Math) file bank soal modul ini. Modul 'ready' yang punya quiz OTOMATIS menjadi pulau baru di game
 *              Penjaga Angka (math/penjaga-angka.html): soal, misi, bintang, dan laporannya ikut. WAJIB diisi untuk materi Math baru.
 * - island   : (opsional) id modul lain; soalnya digabung ke pulau modul itu, tidak membuat pulau sendiri.
 * Nama, guru, dan latar khusus pulau (boleh menyusul): math/penjaga-angka.dunia.js.
 */
window.TAMAN_MENU = {
  subjects: [
    {
      id: 'math',
      name: 'Math',
      nickname: 'Math Ajaib',
      emoji: '🔢',
      folder: 'math',
      theme: 'math',
      tagline: 'Numbers, fractions, shapes, area & perimeter!',
      exam: 'EASE 1 · 25 soal',
      quizExtras: ['math/generators.js', 'math/ease-2025.js', 'math/ease-2024.js'],   // soal tambahan untuk semua bank Math, dimuat sesudah semua quiz
      chapters: [
        {
          unit: '🗺️', title: 'Petualangan Math', emoji: '🏝️',
          modules: [
            { id: 'math/story-machine', title: '⭐ Story Machine (3D)', icon: '⚙️', desc: 'Ubah soal cerita menjadi balok, lalu menjadi rumus + − × ÷. Ceritanya hidup di dunia 3D!', href: 'math/story-machine.html', status: 'ready', maxStars: 3 },
            { id: 'math/penjaga-angka', title: 'Game: Penjaga Angka', icon: '🏝️', desc: 'Petualangan pendekar balok 3D di Kepulauan Angka. Satu pulau untuk setiap materi Math: kemah guru, duel, peti terkunci, jembatan, lalu Kabut Besar!', href: 'math/penjaga-angka.html', status: 'ready', maxStars: 0 }
          ]
        },
        {
          unit: 1, title: 'Numbers and the Number System', emoji: '🧮', examQuestions: 3,
          modules: [
            { id: 'math/numbers', title: 'Counting, Negative Numbers & Place Value', icon: '🔢', desc: 'Pola bilangan, bilangan negatif, dan nilai tempat.', href: 'math/numbers.html', status: 'ready', maxStars: 3, quiz: ['math/numbers.data.js', 'math/numbers.id.js'] }
          ]
        },
        {
          unit: 2, title: 'Time and Timetables', emoji: '⏰', examQuestions: 2,
          modules: [
            { id: 'math/time', title: 'Time & Timetables', icon: '⏰', desc: 'Membaca jam, jadwal, dan menghitung selang waktu.', href: 'math/time.html', status: 'ready', maxStars: 3, quiz: ['math/time.data.js', 'math/time.id.js'] },
            { id: 'math/am-pm', title: 'a.m. & p.m. (12-hour ↔ 24-hour)', icon: '🌅', desc: 'Apakah 07:15 sama dengan 18:15? Pagi atau malam, jam 12 siang & tengah malam, permainan pasangkan.', href: 'math/am-pm.html', status: 'ready', maxStars: 3, quiz: ['math/am-pm.js'], island: 'math/time' },
            { id: 'math/penjaga-waktu', title: 'Game: Penjaga Waktu', icon: '🗡️', desc: 'Petualangan pendekar balok 3D: belajar jam dari nol. 7 bab: jarum pendek, jarum panjang, dua jarum, quarter & half, a.m./p.m., lama waktu, jadwal. Lalu lawan Raja Kabut!', href: 'math/penjaga-waktu.html', status: 'ready', maxStars: 24 }
          ]
        },
        {
          unit: 3, title: 'Addition and Subtraction of Whole Numbers', emoji: '⚖️', examQuestions: 4,
          modules: [
            { id: 'math/persamaan', title: 'Missing Number Mystery', icon: '🎁', desc: 'Cari angka yang hilang dengan inverse operation (+ − × ÷) dan soal cerita "I think of a number…".', href: 'math/persamaan-simple.html', status: 'ready', maxStars: 15, quiz: ['math/persamaan.data.js'], island: 'math/add-subtract' },
            { id: 'math/add-subtract', title: 'Odd & Even, Smart Adding', icon: '➕', desc: 'Ganjil-genap dan cara cepat menjumlah & mengurang (termasuk unit 13.1).', href: 'math/add-subtract.html', status: 'ready', maxStars: 3, quiz: ['math/add-subtract.data.js', 'math/add-subtract.id.js'] }
          ]
        },
        {
          unit: 5, title: 'Multiplication, Multiples and Factors', emoji: '✖️', examQuestions: 2,
          modules: [
            { id: 'math/multiplication', title: 'Tables, Multiples & Factors', icon: '✖️', desc: 'Perkalian, kelipatan, dan faktor.', href: 'math/multiplication.html', status: 'ready', maxStars: 3, quiz: ['math/multiplication.data.js', 'math/multiplication.id.js'] }
          ]
        },
        {
          unit: 6, title: '2D Shapes', emoji: '🔷', examQuestions: 2,
          modules: [
            { id: 'math/2d-shapes', title: '2D Shapes, Tessellation & Symmetry', icon: '🔷', desc: 'Bangun datar, pola ubin, dan garis simetri.', href: 'math/2d-shapes.html', status: 'ready', maxStars: 3, quiz: ['math/2d-shapes.data.js', 'math/2d-shapes.id.js'] }
          ]
        },
        {
          unit: '7·11', title: 'Fractions and Percentages', emoji: '🍕', examQuestions: 5,
          modules: [
            { id: 'math/fractions', title: 'Fractions, Amounts, Adding & Percentages', icon: '🧁', desc: '1/4 of 20, mengurutkan pecahan, 2/7 + 3/7, dan persen (sesuai kisi-kisi).', href: 'math/fractions.html', status: 'ready', maxStars: 3, quiz: ['math/fractions.data.js', 'math/fractions.id.js'] },
            { id: 'math/pecahan', title: 'Jago Pecahan & Persen', icon: '🍕', desc: 'Fractions, equivalent fractions, fractions of amounts & percentages (juga 13.2).', href: 'math/pecahan.html', status: 'ready', maxStars: 15, quiz: ['math/pecahan.data.js'], island: 'math/fractions' }
          ]
        },
        {
          unit: 12, title: '3D Shapes and Nets', emoji: '🧊', examQuestions: 4,
          modules: [
            { id: 'math/3d-shapes', title: '3D Shapes & Nets', icon: '🧊', desc: 'Faces, edges, vertices, dan jaring-jaring bangun ruang.', href: 'math/3d-shapes.html', status: 'ready', maxStars: 3, quiz: ['math/3d-shapes.data.js', 'math/3d-shapes.id.js'] }
          ]
        },
        {
          unit: 14, title: 'Area and Perimeter', emoji: '📐', examQuestions: 3,
          modules: [
            { id: 'math/area-perimeter', title: 'Area & Perimeter', icon: '📐', desc: 'Keliling dan luas persegi panjang.', href: 'math/area-perimeter.html', status: 'ready', maxStars: 3, quiz: ['math/area-perimeter.data.js', 'math/area-perimeter.id.js'] }
          ]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      nickname: 'Science Explorer',
      emoji: '🔬',
      folder: 'science',
      theme: 'science',
      tagline: 'Living things, energy, and materials!',
      exam: 'EASE 1 · 25 soal',
      chapters: [
        {
          unit: 1, title: 'Living Things', emoji: '🦴', examQuestions: 9,
          modules: [
            { id: 'science/living-things', title: 'Skeletons, Muscles & Medicines', icon: '🦴', desc: 'Tulang & kerangka, otot berpasangan, vertebrata, dan obat.', href: 'science/living-things.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          unit: 2, title: 'Energy', emoji: '⚡', examQuestions: 8,
          modules: [
            { id: 'science/energy', title: 'Energy Around Us', icon: '⚡', desc: 'Bentuk energi, perpindahan energi, dan energi makhluk hidup.', href: 'science/energy.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          unit: 3, title: 'Materials', emoji: '🧊', examQuestions: 8,
          modules: [
            { id: 'science/materials', title: 'Solids, Liquids, Gases & Particles', icon: '🧊', desc: 'Model partikel, mencair & membeku, dan reaksi kimia.', href: 'science/materials.html', status: 'ready', maxStars: 3 }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      nickname: 'English Adventure',
      emoji: '🌍',
      folder: 'english',
      theme: 'english',
      tagline: 'Global English 4 · Units 1–5',
      exam: 'EASE 1 · 30 soal',
      chapters: [
        {
          title: 'Basic Grammar', emoji: '🔑',
          modules: [
            { id: 'english/basic-be', title: '1 · Siapa Subjeknya?', icon: '🧑‍🤝‍🧑', desc: 'He, she, it, we, they, lalu pasangannya: am, is, are.', href: 'english/basic-be.html', status: 'ready', maxStars: 3 },
            { id: 'english/basic-s', title: '2 · Rahasia Huruf S', icon: '🔎', desc: 'She plays, he goes, it has. Kapan kata kerja memakai S?', href: 'english/basic-s.html', status: 'ready', maxStars: 3 },
            { id: 'english/basic-does', title: '3 · S Pindah Rumah', icon: '🏠', desc: 'She has money → She does not have money. Ke mana S pergi?', href: 'english/basic-does.html', status: 'ready', maxStars: 3 },
            { id: 'english/sneaky-s', title: '⭐ Sneaky S (3D)', icon: '🐉', desc: 'Lempar huruf S, dan dunia 3D menuruti kalimatmu.', href: 'english/sneaky.html', status: 'ready', maxStars: 3 },
            { id: 'english/basic-drill', title: 'Drill 12 Gembok', icon: '🔐', desc: 'Satu gembok, satu aturan. Soalnya selalu berganti.', href: 'english/basic-drill.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          title: 'Use of English (Grammar)', emoji: '✍️', examQuestions: 10,
          modules: [
            { id: 'english/u1-grammar', title: 'Unit 1 · Our Community', icon: '🏘️', desc: 'Imperatives, both & too, adverbs of frequency, -ing / to.', href: 'english/u1-grammar.html', status: 'ready', maxStars: 3 },
            { id: 'english/u2-grammar', title: 'Unit 2 · Earth & Beyond', icon: '🪐', desc: 'Comparatives & superlatives.', href: 'english/u2-grammar.html', status: 'ready', maxStars: 3 },
            { id: 'english/u3-grammar', title: 'Unit 3 · Homes', icon: '🏠', desc: 'Infinitive of purpose, yes/no questions, made of/from, might/could.', href: 'english/u3-grammar.html', status: 'ready', maxStars: 3 },
            { id: 'english/u4-grammar', title: 'Unit 4 · Food', icon: '🍫', desc: 'Some & any, present passive, quantifiers, connectives.', href: 'english/u4-grammar.html', status: 'ready', maxStars: 3 },
            { id: 'english/u5-grammar', title: 'Unit 5 · Adventures', icon: '🦸', desc: 'Instructions, past simple (regular & irregular verbs).', href: 'english/u5-grammar.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          title: 'Listening', emoji: '🎧', examQuestions: 5,
          modules: [
            { id: 'english/listening', title: 'Listen & Answer', icon: '🎧', desc: 'Dengarkan cerita pendek Unit 1–5, lalu jawab.', href: 'english/listening.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          title: 'Vocabulary', emoji: '📚', examQuestions: 5,
          modules: [
            { id: 'english/vocabulary', title: 'Word Power Unit 1–5', icon: '📚', desc: 'Jobs, landscape, rooms, food adjectives, parts of a book.', href: 'english/vocabulary.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          title: 'Reading Comprehension', emoji: '📖', examQuestions: 5,
          modules: [
            { id: 'english/reading', title: 'Read & Understand', icon: '📖', desc: 'Sports star, planets, eco-house, chocolate, superhero.', href: 'english/reading.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          title: 'Short Writing', emoji: '📝', examQuestions: 5,
          modules: [
            { id: 'english/writing', title: 'Write It!', icon: '📝', desc: 'Leaflet, fact file, landmark, poem, story & dialogue punctuation.', href: 'english/writing.html', status: 'ready', maxStars: 3 }
          ]
        }
      ]
    }
,
    {
      id: 'japanese',
      name: 'Japanese',
      nickname: 'Nihongo Fun',
      emoji: '🎌',
      folder: 'japanese',
      theme: 'japanese',
      tagline: 'Aisatsu, numbers, family, colours & food!',
      exam: 'Lesson 1–7',
      chapters: [
        {
          unit: '1·2', title: 'Greetings & Self-Introduction', emoji: '👋',
          modules: [
            { id: 'japanese/greetings', title: 'Aisatsu & Jikoshoukai', icon: '👋', desc: 'Salam pagi–malam, kata sopan, dan memperkenalkan diri.', href: 'japanese/greetings.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          unit: 3, title: 'Numbers (Bangou)', emoji: '🔢',
          modules: [
            { id: 'japanese/numbers', title: 'Numbers 1–12 & Counting (-tsu)', icon: '🔢', desc: 'Ichi, ni, san… dan menghitung benda: hitotsu, futatsu…', href: 'japanese/numbers.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          unit: 5, title: 'Age & Family (Kazoku)', emoji: '👨‍👩‍👧',
          modules: [
            { id: 'japanese/family', title: 'Age, Family & Counting People', icon: '👨‍👩‍👧', desc: '-sai (umur), anggota keluarga, dan hitori, futari, -nin.', href: 'japanese/family.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          unit: 6, title: 'Colours (Iro)', emoji: '🎨',
          modules: [
            { id: 'japanese/colors', title: 'Colours & Likes', icon: '🎨', desc: 'Kuro, shiro, aka… dan "suki desu / suki janai desu".', href: 'japanese/colors.html', status: 'ready', maxStars: 3 }
          ]
        },
        {
          unit: 7, title: 'Food & Drinks (Inshoku)', emoji: '🍙',
          modules: [
            { id: 'japanese/food', title: 'Food, Drinks & Self-Introduction', icon: '🍙', desc: 'Tabemono, nomimono, dan jikoshoukai lengkap.', href: 'japanese/food.html', status: 'ready', maxStars: 3 }
          ]
        }
      ]
    }
  ],

  // Tombol khusus di dashboard
  specials: [
    { id: 'dream-builders', title: 'Dream Builders', icon: '🏗️', desc: 'Game membangun impianmu. Kerjakan Job Math, Science, dan English, lalu bangun dan buka untuk semua orang!', href: 'dream/dream-builders.html', status: 'ready' },
    { id: 'misi-ujian', title: 'Mock Ujian', icon: '🎯', desc: 'Simulasi EASE 1 + soal asli EASE tahun lalu (Math & Science).', href: 'misi-ujian.html', status: 'ready' },
    { id: 'progres', title: 'Progres Bintangku', icon: '⭐', desc: 'Lihat bab mana yang sudah jago dan mana yang perlu diulang.', href: 'progres.html', status: 'ready' }
  ]
};

/* Pulau Penjaga Angka = modul Math 'ready' yang punya quiz dan tidak menumpang pulau lain. 3 bintang per pulau, ditambah 3 untuk Naga Kabut. */
(function (M) {
  var math = M.subjects.filter(function (s) { return s.id === 'math'; })[0], all = [], out = [];
  math.chapters.forEach(function (ch) { ch.modules.forEach(function (m) { all.push({ m: m, ch: ch }); }); });
  var on = all.filter(function (x) { return x.m.status === 'ready' && x.m.quiz; });
  on.forEach(function (x) {
    if (x.m.island) return;
    var join = on.filter(function (y) { return y.m.island === x.m.id; });
    out.push({ id: x.m.id, title: x.ch.title, emoji: x.ch.emoji, unit: x.ch.unit, desc: x.m.desc, icon: x.m.icon, pages: [x.m].concat(join.map(function (y) { return y.m; })),
      files: [x].concat(join).reduce(function (a, y) { return a.concat(y.m.quiz); }, []) });
  });
  M.mathIslands = out;
  all.forEach(function (x) { if (x.m.id === 'math/penjaga-angka') x.m.maxStars = out.length * 3 + 3; });   // + 3 bintang Naga Kabut
})(window.TAMAN_MENU);
