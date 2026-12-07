/*
 * JAPANESE · GRADE 4 (Lesson 1–3, 5–7 dari Japanese Study Guide sekolah)
 * -----------------------------------------------------------------------
 * - KOSAKATA: [kana, romaji, English, Indonesia, emoji/warna]
 * - Widget 'jp-cards': kartu yang bisa diketuk untuk mendengar pengucapan (suara ja-JP).
 * - JP.renderLesson(topicId): mengisi <div class="steps"> halaman bahasan.
 * - TOPIC_QUESTIONS['japanese/...']: soal tetap + soal acak dari kosakata (tanpa batas).
 * Romaji mengikuti buku sekolah; jawaban isian menerima beberapa cara menulis
 * (spasi/tanpa spasi, ou/o, jy/j, juga huruf kana).
 */
(function () {
  'use strict';

  /* ================= KOSAKATA ================= */
  var V = {
    greet: [
      ['おはようございます', 'Ohayou gozaimasu', 'Good morning', 'Selamat pagi', '🌅'],
      ['こんにちは', 'Konnichiwa', 'Good afternoon / Hello', 'Selamat siang / Halo', '☀️'],
      ['こんばんは', 'Konbanwa', 'Good evening', 'Selamat malam', '🌆'],
      ['おやすみなさい', 'Oyasuminasai', 'Good night', 'Selamat tidur', '🌙']
    ],
    polite: [
      ['ありがとうございます', 'Arigatou gozaimasu', 'Thank you', 'Terima kasih', '🙏'],
      ['すみません', 'Sumimasen', 'Sorry / Excuse me', 'Maaf / Permisi', '🙇'],
      ['さようなら', 'Sayounara', 'Goodbye', 'Selamat tinggal', '👋'],
      ['おひさしぶりですね', 'Ohisashiburi desu ne', 'Long time no see', 'Lama tidak bertemu', '🤗'],
      ['げんきですか', 'Genki desu ka?', 'How are you?', 'Apa kabar?', '🙂'],
      ['はい、げんきです', 'Hai, genki desu', 'I\'m doing good', 'Ya, saya baik', '😄'],
      ['じゃあ、また', 'Jyaa, mata!', 'See you, then!', 'Sampai jumpa!', '✌️']
    ],
    times: [
      ['あさ', 'Asa', 'Morning', 'Pagi', '🌄'],
      ['ひる', 'Hiru', 'Afternoon (daytime)', 'Siang', '🌞'],
      ['よる', 'Yoru', 'Night', 'Malam', '🌃']
    ],
    intro: [
      ['こんにちは', 'Konnichiwa', 'Hello', 'Halo', '👋'],
      ['はじめまして', 'Hajimemashite', 'How do you do? (meeting for the first time)', 'Salam kenal (saat pertama bertemu)', '🤝'],
      ['よろしくおねがいします', 'Yoroshiku onegaishimasu', 'Nice to meet you', 'Senang berkenalan', '😊'],
      ['おなまえは？', 'Onamae wa?', 'What\'s your name?', 'Siapa namamu?', '❓'],
      ['わたしは アベ です', 'Watashi wa Abe desu', 'I\'m Abe', 'Saya Abe', '🙋']
    ],
    numbers: [
      ['いち', 'Ichi', '1', '1', '1'], ['に', 'Ni', '2', '2', '2'], ['さん', 'San', '3', '3', '3'], ['よん / し', 'Yon / Shi', '4', '4', '4'],
      ['ご', 'Go', '5', '5', '5'], ['ろく', 'Roku', '6', '6', '6'], ['しち / なな', 'Shichi / Nana', '7', '7', '7'], ['はち', 'Hachi', '8', '8', '8'],
      ['きゅう', 'Kyuu', '9', '9', '9'], ['じゅう', 'Jyuu', '10', '10', '10'], ['じゅういち', 'Jyuu ichi', '11', '11', '11'], ['じゅうに', 'Jyuu ni', '12', '12', '12']
    ],
    tsu: [
      ['ひとつ', 'Hitotsu', 'one thing', '1 buah', '🍎'], ['ふたつ', 'Futatsu', 'two things', '2 buah', '🍎🍎'], ['みっつ', 'Mittsu', 'three things', '3 buah', '🍎🍎🍎'],
      ['よっつ', 'Yottsu', 'four things', '4 buah', '🍎🍎🍎🍎'], ['いつつ', 'Itsutsu', 'five things', '5 buah', '🍎🍎🍎🍎🍎'], ['むっつ', 'Muttsu', 'six things', '6 buah', '🍎🍎🍎🍎🍎🍎'],
      ['ななつ', 'Nanatsu', 'seven things', '7 buah', '🍎🍎🍎🍎🍎🍎🍎'], ['やっつ', 'Yattsu', 'eight things', '8 buah', '🍎🍎🍎🍎🍎🍎🍎🍎'], ['ここのつ', 'Kokonotsu', 'nine things', '9 buah', '🍎🍎🍎🍎🍎🍎🍎🍎🍎'],
      ['とお', 'Tou', 'ten things', '10 buah', '🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎']
    ],
    numq: [
      ['なんばんですか', 'Nanban desu ka?', 'What number?', 'Nomor berapa?', '🔢'],
      ['ごばんです', 'Go-ban desu', 'Number 5', 'Nomor 5', '5️⃣'],
      ['いくつありますか', 'Ikutsu arimasu ka?', 'How many are there?', 'Ada berapa?', '❓'],
      ['いつつあります', 'Itsutsu arimasu', 'There are 5', 'Ada 5 (buah)', '🖐️']
    ],
    ages: [
      ['ごさい', 'Go-sai', '5 years old', '5 tahun', '5'], ['ろくさい', 'Roku-sai', '6 years old', '6 tahun', '6'], ['ななさい', 'Nana-sai', '7 years old', '7 tahun', '7'],
      ['はっさい', 'Hassai', '8 years old', '8 tahun', '8'], ['きゅうさい', 'Kyuu-sai', '9 years old', '9 tahun', '9'], ['じゅっさい', 'Jussai', '10 years old', '10 tahun', '10'],
      ['なんさいですか', 'Nan-sai desu ka?', 'How old are you?', 'Umurmu berapa?', '🎂']
    ],
    family: [
      ['ちち', 'Chichi', 'Father', 'Ayah', '👨'], ['はは', 'Haha', 'Mother', 'Ibu', '👩'], ['あに', 'Ani', 'Older brother', 'Kakak laki-laki', '👦'],
      ['あね', 'Ane', 'Older sister', 'Kakak perempuan', '👧'], ['おとうと', 'Otouto', 'Younger brother', 'Adik laki-laki', '🧒'], ['いもうと', 'Imouto', 'Younger sister', 'Adik perempuan', '👶'],
      ['そふ', 'Sofu', 'Grandfather', 'Kakek', '👴'], ['そぼ', 'Sobo', 'Grandmother', 'Nenek', '👵']
    ],
    people: [
      ['ひとり', 'Hitori', 'one person', '1 orang', '🧍'], ['ふたり', 'Futari', 'two people', '2 orang', '🧍🧍'], ['さんにん', 'San-nin', 'three people', '3 orang', '🧍🧍🧍'],
      ['よにん', 'Yonin', 'four people', '4 orang', '🧍🧍🧍🧍'], ['ごにん', 'Go-nin', 'five people', '5 orang', '🧍🧍🧍🧍🧍'], ['ろくにん', 'Roku-nin', 'six people', '6 orang', '🧍🧍🧍🧍🧍🧍']
    ],
    famq: [
      ['かぞくは なんにん ですか', 'Kazoku wa nan-nin desu ka?', 'How many people are in your family?', 'Keluargamu ada berapa orang?', '❓'],
      ['かぞくには だれが いますか', 'Kazoku ni wa dare ga imasu ka?', 'Who is in your family?', 'Siapa saja di keluargamu?', '❓'],
      ['わたしの かぞくは さんにん です', 'Watashi no kazoku wa san-nin desu.', 'There are three people in my family.', 'Keluargaku ada tiga orang.', '👨‍👩‍👧'],
      ['ちちと ははと わたし です', 'Chichi to haha to watashi desu.', 'My father, my mother and me.', 'Ayah, ibu, dan saya.', '👨👩🙋']
    ],
    colors: [
      ['くろ', 'Kuro', 'Black', 'Hitam', '#111827'], ['しろ', 'Shiro', 'White', 'Putih', '#FFFFFF'], ['あか', 'Aka', 'Red', 'Merah', '#EF4444'],
      ['きいろ', 'Kiiro', 'Yellow', 'Kuning', '#FACC15'], ['あお', 'Ao', 'Blue', 'Biru', '#3B82F6'], ['みどり', 'Midori', 'Green', 'Hijau', '#22C55E'],
      ['ちゃいろ', 'Chairo', 'Brown', 'Cokelat', '#92400E'], ['オレンジ', 'Orenji', 'Orange', 'Oranye', '#F97316'], ['むらさき', 'Murasaki', 'Purple', 'Ungu', '#8B5CF6'],
      ['ピンク', 'Pinku', 'Pink', 'Merah muda', '#F472B6'], ['はいいろ', 'Haiiro', 'Grey', 'Abu-abu', '#9CA3AF']
    ],
    colq: [
      ['なにいろ ですか', 'Nani iro desu ka?', 'What colour is it?', 'Warnanya apa?', '🎨'],
      ['すきな いろは なん ですか', 'Suki na iro wa nan desu ka?', 'What colour do you like?', 'Warna apa yang kamu suka?', '💖'],
      ['すきじゃない いろは なん ですか', 'Suki janai iro wa nan desu ka?', 'What colour don\'t you like?', 'Warna apa yang tidak kamu suka?', '🙅'],
      ['これは あか ですか', 'Kore wa aka desu ka?', 'Is this red?', 'Apakah ini merah?', '❓'],
      ['はい、これは あか です', 'Hai, kore wa aka desu', 'Yes, it\'s red', 'Ya, ini merah', '✅'],
      ['むらさき です', 'Murasaki desu', 'It\'s purple', 'Ungu', '🟣'],
      ['あおが すき です', 'Ao ga suki desu', 'I like blue', 'Saya suka biru', '💙'],
      ['はいいろは すきじゃない です', 'Haiiro wa suki janai desu', 'I don\'t like grey', 'Saya tidak suka abu-abu', '🩶']
    ],
    food: [
      ['にく', 'Niku', 'Meat', 'Daging', '🍖'], ['さかな', 'Sakana', 'Fish', 'Ikan', '🐟'], ['たまご', 'Tamago', 'Egg', 'Telur', '🥚'],
      ['やさい', 'Yasai', 'Vegetable', 'Sayur', '🥦'], ['くだもの', 'Kudamono', 'Fruit', 'Buah', '🍎'], ['ごはん', 'Gohan', 'Rice', 'Nasi', '🍚'],
      ['パン', 'Pan', 'Bread', 'Roti', '🍞'], ['ケーキ', 'Keeki', 'Cake', 'Kue', '🍰']
    ],
    drinks: [
      ['コーヒー', 'Koohii', 'Coffee', 'Kopi', '☕'], ['こうちゃ', 'Koucha', 'Black tea', 'Teh (hitam)', '🫖'], ['ジュース', 'Juusu', 'Juice', 'Jus', '🧃'],
      ['ぎゅうにゅう', 'Gyuunyuu', 'Milk', 'Susu', '🥛'], ['みず', 'Mizu', 'Water', 'Air', '💧'], ['おちゃ', 'Ocha', 'Green tea', 'Teh hijau', '🍵'],
      ['コーラ', 'Koora', 'Cola', 'Kola', '🥤'], ['ミルクシェーキ', 'Mirukuseeki', 'Milkshake', 'Milkshake', '🍨']
    ],
    foodq: [
      ['たべものは なにが すき ですか', 'Tabemono wa nani ga suki desu ka?', 'What food do you like?', 'Makanan apa yang kamu suka?', '🍽️'],
      ['のみものは なにが すき ですか', 'Nomimono wa nani ga suki desu ka?', 'What drink do you like?', 'Minuman apa yang kamu suka?', '🥤'],
      ['ケーキが すき です', 'Keeki ga suki desu', 'I like cake', 'Saya suka kue', '🍰']
    ],
    selfintro: [
      ['わたしの なまえは ～ です', 'Watashi no namae wa ___ desu.', 'My name is ___.', 'Nama saya ___.', '📛'],
      ['わたしは ～さい です', 'Watashi wa ___-sai desu.', 'I am ___ years old.', 'Saya berumur ___ tahun.', '🎂'],
      ['わたしの かぞくは ～にん です', 'Watashi no kazoku wa ___-nin desu.', 'There are ___ people in my family.', 'Keluarga saya ada ___ orang.', '👨‍👩‍👧'],
      ['～と ～と わたし です', '___ to ___ to watashi desu.', '___, ___ and me.', '___, ___, dan saya.', '🙋']
    ]
  };

  /* ================= util ================= */
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
  function speakable(kana) { return kana.replace(/～/g, '').replace(/\s*\/\s*/g, '、'); }
  function isColor(x) { return /^#/.test(x); }
  function swatch(c, size) { return '<span style="display:inline-block;width:' + size + 'px;height:' + size + 'px;border-radius:12px;background:' + c + ';border:2px solid #CBD5E1;vertical-align:middle"></span>'; }
  function face(item, size) { return isColor(item[4]) ? swatch(item[4], size || 44) : '<span style="font-size:' + (size || 44) + 'px">' + item[4] + '</span>'; }

  // semua cara menulis romaji yang diterima
  function variants(item) {
    var out = {}, base = [item[1]];
    item[1].split(/\s*\/\s*/).forEach(function (p) { base.push(p); });
    var kana = item[0];
    [kana, kana.replace(/\s+/g, ''), kana.replace(/[、。？！]/g, ''), kana.replace(/[\s、。？！]/g, '')].concat(kana.split(/\s*\/\s*/)).forEach(function (k) { out[k.trim()] = 1; });
    base.forEach(function (b) {
      var s = b.toLowerCase().replace(/[?!.,]/g, '').trim(), set = [s];
      function addAll(f) { set.slice().forEach(function (x) { var y = f(x); if (set.indexOf(y) < 0) set.push(y); }); }
      addAll(function (x) { return x.replace(/-/g, ' '); });
      addAll(function (x) { return x.replace(/-/g, ''); });
      addAll(function (x) { return x.replace(/jy/g, 'j'); });
      addAll(function (x) { return x.replace(/ou/g, 'o'); });
      addAll(function (x) { return x.replace(/ou/g, 'oo'); });
      addAll(function (x) { return x.replace(/uu/g, 'u'); });
      addAll(function (x) { return x.replace(/ee/g, 'e').replace(/oo/g, 'o').replace(/ii(?!r)/g, 'i'); });
      addAll(function (x) { return x.replace(/\s+/g, ''); });
      set.forEach(function (x) { out[x.replace(/\s+/g, ' ').trim()] = 1; });
      var withComma = b.toLowerCase().replace(/[?!.]/g, '').replace(/\s+/g, ' ').trim();
      out[withComma] = 1; out[withComma.replace(/jy/g, 'j')] = 1;
    });
    return Object.keys(out);
  }

  /* ================= widget kartu ================= */
  function cardsWidget(host, p, api) {
    var list = [];
    (p.sets || [p.set]).forEach(function (k) { list = list.concat(V[k] || []); });
    host.appendChild(el('p', 'sort-help', '👆 Ketuk kartu untuk mendengar cara membacanya.'));
    var grid = el('div', 'jp-grid' + (p.wide ? ' wide' : ''));
    list.forEach(function (it) {
      var b = el('button', 'jp-card',
        '<div class="jp-face">' + face(it, p.wide ? 30 : 40) + '</div>' +
        '<div class="jp-kana">' + it[0] + '</div><div class="jp-romaji">' + it[1] + '</div>' +
        '<div class="jp-mean">' + it[2] + (it[3] !== it[2] ? ' · <i>' + it[3] + '</i>' : '') + '</div>');
      b.addEventListener('click', function () {
        b.classList.add('heard');
        if (api && api.speak) api.speak(speakable(it[0]), 0.75, 'ja');
      });
      grid.appendChild(b);
    });
    host.appendChild(grid);
  }
  if (window.TamanWidgets) window.TamanWidgets.register('jp-cards', cardsWidget);

  /* ================= isi halaman penjelasan ================= */
  var LESSONS = {
    'japanese/greetings': [
      { t: 'Salam harian', h: '1. Daily Greetings (Aisatsu) 🌅', p: 'Orang Jepang memberi salam sesuai <b>waktu</b>. Ketuk kartunya dan tirukan ucapannya!', w: { sets: ['greet'] },
        k: '🕖 Pagi → <b>Ohayou gozaimasu</b> · siang → <b>Konnichiwa</b> · malam → <b>Konbanwa</b> · mau tidur → <b>Oyasuminasai</b>' },
      { t: 'Waktu', h: '2. Times of the Day ⏰', p: 'Tiga kata waktu: pagi, siang, malam.', w: { sets: ['times'] } },
      { t: 'Kata sopan', h: '3. Polite Phrases & Conversations 🙏', p: 'Kalimat sopan yang sering dipakai setiap hari.', w: { sets: ['polite'], wide: true },
        k: '💬 Percakapan: A: <b>Genki desu ka?</b> (Apa kabar?) → B: <b>Hai, genki desu!</b> (Ya, baik!)' },
      { t: 'Perkenalan', h: '4. Self-Introduction (Jikoshoukai) 🤝', p: 'Saat bertemu teman baru, urutannya: <b>Hajimemashite</b> → <b>Watashi wa … desu</b> → <b>Yoroshiku onegaishimasu</b>.', w: { sets: ['intro'], wide: true },
        k: '🙋 Contoh: <b>Hajimemashite. Watashi wa Rara desu. Yoroshiku onegaishimasu.</b>' }
    ],
    'japanese/numbers': [
      { t: 'Angka 1–12', h: '1. Numbers 1 to 12 (Bangou) 🔢', p: 'Angka 4 dan 7 punya dua cara baca: <b>yon / shi</b> dan <b>nana / shichi</b>.', w: { sets: ['numbers'] },
        k: '➕ 11 = <b>jyuu</b> (10) + <b>ichi</b> (1) → <b>Jyuu ichi</b>. 12 = <b>Jyuu ni</b>.' },
      { t: 'Menghitung benda', h: '2. Counting Things (-tsu) 🍎', p: 'Untuk menghitung <b>benda</b>, orang Jepang memakai akhiran khusus <b>-tsu</b>. Perhatikan: 10 = <b>tou</b> (tanpa -tsu).', w: { sets: ['tsu'], wide: true } },
      { t: 'Tanya jawab', h: '3. Questions & Answers ❓', p: 'Bertanya nomor dan jumlah:', w: { sets: ['numq'], wide: true },
        k: '🔢 <b>Nanban desu ka?</b> → <b>Go-ban desu.</b> · 🍎 <b>Ikutsu arimasu ka?</b> → <b>Itsutsu arimasu.</b>' }
    ],
    'japanese/family': [
      { t: 'Umur', h: '1. Stating Age (-sai) 🎂', p: 'Umur = angka + <b>-sai</b>. Hati-hati: 8 = <b>hassai</b>, 10 = <b>jussai</b>.', w: { sets: ['ages'] },
        k: '🎂 A: <b>Nan-sai desu ka?</b> → B: <b>Kyuu-sai desu.</b> (Saya 9 tahun.)' },
      { t: 'Anggota keluarga', h: '2. Family Members (Kazoku) 👨‍👩‍👧', p: 'Kata-kata ini dipakai untuk menyebut <b>keluarga sendiri</b>.', w: { sets: ['family'] } },
      { t: 'Menghitung orang', h: '3. Counting People (-nin) 🧍', p: '1 orang = <b>hitori</b>, 2 orang = <b>futari</b>. Mulai 3: angka + <b>-nin</b> (san-nin, yonin, go-nin, roku-nin…).', w: { sets: ['people'], wide: true } },
      { t: 'Kalimat keluarga', h: '4. Family Questions & Sentences 💬', p: 'Tanya jawab tentang keluarga:', w: { sets: ['famq'], wide: true },
        k: '🧩 <b>to</b> = "dan". <b>Chichi to haha to watashi desu</b> = Ayah, ibu, dan saya.' }
    ],
    'japanese/colors': [
      { t: 'Warna', h: '1. Colours (Iro) 🎨', p: 'Ketuk setiap warna untuk mendengar namanya.', w: { sets: ['colors'] },
        k: '💡 <b>Orenji</b> dan <b>Pinku</b> berasal dari bahasa Inggris (orange, pink).' },
      { t: 'Suka & tidak suka', h: '2. Colour Questions & Likes 💖', p: '<b>… ga suki desu</b> = saya suka … · <b>… wa suki janai desu</b> = saya tidak suka …', w: { sets: ['colq'], wide: true },
        k: '📘 Di buku tertulis <b>"Aoi ga suki desu"</b>. Bentuk yang biasa dipakai: <b>Ao ga suki desu</b> (keduanya diterima di latihan).' }
    ],
    'japanese/food': [
      { t: 'Makanan', h: '1. Food (Tabemono) 🍙', p: 'Ketuk makanan untuk mendengar namanya.', w: { sets: ['food'] } },
      { t: 'Minuman', h: '2. Beverages (Nomimono) 🥤', p: 'Banyak nama minuman berasal dari bahasa Inggris: koohii, juusu, koora…', w: { sets: ['drinks'] } },
      { t: 'Kesukaan', h: '3. What do you like? 💬', p: 'Bertanya makanan dan minuman kesukaan:', w: { sets: ['foodq'], wide: true },
        k: '🍰 A: <b>Tabemono wa nani ga suki desu ka?</b> → B: <b>Keeki ga suki desu!</b>' },
      { t: 'Perkenalan lengkap', h: '4. Self-Introduction (Jikoshoukai) 🙋', p: 'Gabungkan semua yang sudah dipelajari: nama, umur, dan keluarga.', w: { sets: ['selfintro'], wide: true },
        k: '📝 Contoh: <b>Watashi no namae wa Rara desu. Watashi wa kyuu-sai desu. Watashi no kazoku wa yonin desu. Chichi to haha to imouto to watashi desu.</b>' }
    ]
  };

  window.JP = {
    V: V,
    renderLesson: function (topic) {
      var wrap = document.querySelector('.steps');
      if (!wrap) return;
      (LESSONS[topic] || []).forEach(function (s) {
        var a = el('article', 'step');
        a.setAttribute('data-title', s.t);
        a.innerHTML = '<h2>' + s.h + '</h2><p>' + s.p + '</p>' +
          '<div data-widget="jp-cards" data-params=\'' + JSON.stringify(s.w) + '\'></div>' + (s.k ? '<div class="key-box">' + s.k + '</div>' : '');
        wrap.appendChild(a);
      });
      var last = el('article', 'step');
      last.setAttribute('data-title', 'Siap latihan');
      last.innerHTML = '<h2>✏️ Ayo Latihan!</h2><p>Di latihan ada soal arti kata, cara mengucapkan, <b>dengarkan 🔊</b>, dan isian romaji. Soalnya acak, jadi bisa diulang terus.</p>' +
        '<div class="key-box">⌨️ Isian boleh ditulis dengan romaji (huruf biasa) atau huruf Jepang. Contoh: <b>ohayou gozaimasu</b> / <b>ohayogozaimasu</b>.</div>';
      wrap.appendChild(last);
    }
  };

  /* ================= SOAL ================= */
  var QB = window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  var PER = 6;   // soal acak per jenis setiap kali halaman dibuka

  function others(set, it, n, k) {
    return shuffle(set.filter(function (x) { return x !== it && x[k] !== it[k]; })).slice(0, n);
  }
  function gen(list, tpl, n, make) {
    for (var i = 0; i < n; i++) { var q = make(i); if (!q) continue; q.id = 'g-' + tpl + '-' + i; q.tpl = 'g-' + tpl; q.level = q.level || 1; list.push(q); }
  }
  // jenis soal umum dari satu set kosakata
  function meaningQ(set) {
    return function () {
      var it = pick(set), o = others(set, it, 3, 2);
      return { type: 'mcq', q: 'What does <b>' + it[1] + '</b> (' + it[0] + ') mean?', qId: 'Apa arti <b>' + it[1] + '</b> (' + it[0] + ')?',
        options: [it[2]].concat(o.map(function (x) { return x[2]; })), optionsId: [it[3]].concat(o.map(function (x) { return x[3]; })), answer: it[2],
        hint: 'Ingat kartu di halaman Penjelasan.', explain: it[1] + ' = ' + it[2] + '.', explainId: it[1] + ' = ' + it[3] + '.' };
    };
  }
  function sayQ(set) {
    return function () {
      var it = pick(set), o = others(set, it, 3, 1);
      return { type: 'mcq', q: 'How do you say <b>"' + it[2] + '"</b> in Japanese?', qId: 'Bahasa Jepangnya <b>"' + it[3] + '"</b> adalah…',
        options: [it[1]].concat(o.map(function (x) { return x[1]; })), answer: it[1],
        hint: 'Ucapkan dalam hati, lalu pilih.', explain: '"' + it[2] + '" = ' + it[1] + ' (' + it[0] + ').', explainId: '"' + it[3] + '" = ' + it[1] + ' (' + it[0] + ').' };
    };
  }
  function listenQ(set) {
    return function () {
      var it = pick(set), o = others(set, it, 3, 2);
      return { type: 'mcq', q: 'Listen. What does it mean?', qId: 'Dengarkan. Apa artinya?', listen: speakable(it[0]), listenLang: 'ja',
        options: [it[2]].concat(o.map(function (x) { return x[2]; })), optionsId: [it[3]].concat(o.map(function (x) { return x[3]; })), answer: it[2],
        hint: 'Tekan 🔊 Listen, boleh diulang.', explain: 'You heard "' + it[1] + '" = ' + it[2] + '.', explainId: 'Yang terdengar "' + it[1] + '" = ' + it[3] + '.' };
    };
  }
  function pictureQ(set) {
    return function () {
      var it = pick(set), o = others(set, it, 3, 1);
      return { type: 'mcq', q: 'What is this in Japanese?', qId: 'Apa bahasa Jepangnya?', visual: '<div style="text-align:center">' + face(it, 64) + '</div>',
        options: [it[1]].concat(o.map(function (x) { return x[1]; })), answer: it[1],
        hint: it[3] + ' dalam bahasa Jepang…', explain: it[2] + ' = ' + it[1] + ' (' + it[0] + ').', explainId: it[3] + ' = ' + it[1] + ' (' + it[0] + ').' };
    };
  }
  function typeQ(set) {
    return function () {
      var it = pick(set);
      return { type: 'short', level: 2, q: 'Type the Japanese word (romaji) for <b>' + it[2] + '</b>.', qId: 'Ketik kata Jepang (romaji) untuk <b>' + it[3] + '</b>.',
        visual: isColor(it[4]) || it[4].length <= 4 ? '<div style="text-align:center">' + face(it, 52) + '</div>' : '',
        answer: variants(it), hint: 'Huruf pertamanya: ' + it[1].charAt(0) + '…', explain: it[2] + ' = ' + it[1] + ' (' + it[0] + ').', explainId: it[3] + ' = ' + it[1] + ' (' + it[0] + ').' };
    };
  }
  function fixed(list, arr) { arr.forEach(function (q, i) { q.id = q.id || ('f-' + i); q.level = q.level || 2; list.push(q); }); }
  function F(id, q, qId, options, optionsId, hint, ex, exId, extra) {
    var o = { id: id, type: 'mcq', q: q, qId: qId, options: options, optionsId: optionsId, answer: options[0], hint: hint, explain: ex, explainId: exId };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }

  /* ----- Lesson 1–2 · greetings ----- */
  var G = QB['japanese/greetings'] = [];
  var GALL = V.greet.concat(V.polite);
  fixed(G, [
    F('jp-gr-01', 'It is 7 o\'clock in the morning. You meet your teacher at school. What do you say?', 'Jam 7 pagi kamu bertemu guru di sekolah. Apa yang kamu ucapkan?',
      ['Ohayou gozaimasu', 'Konbanwa', 'Oyasuminasai', 'Sayounara'], null, 'Salam pagi.', 'In the morning we say "Ohayou gozaimasu".', 'Pagi hari kita mengucapkan "Ohayou gozaimasu".'),
    F('jp-gr-02', 'You are going to bed. What do you say to your family?', 'Kamu mau tidur. Apa yang kamu ucapkan kepada keluarga?',
      ['Oyasuminasai', 'Konnichiwa', 'Ohayou gozaimasu', 'Hajimemashite'], null, 'Selamat tidur.', '"Oyasuminasai" = Good night.', '"Oyasuminasai" = Selamat tidur.'),
    F('jp-gr-03', 'Your friend gives you a present. What do you say?', 'Temanmu memberimu hadiah. Apa yang kamu ucapkan?',
      ['Arigatou gozaimasu', 'Sumimasen', 'Sayounara', 'Konbanwa'], null, 'Terima kasih.', '"Arigatou gozaimasu" = Thank you.', '"Arigatou gozaimasu" = Terima kasih.'),
    F('jp-gr-04', 'You meet a new friend for the first time. What do you say first?', 'Kamu bertemu teman baru untuk pertama kali. Apa yang kamu ucapkan pertama?',
      ['Hajimemashite', 'Ohisashiburi desu ne', 'Oyasuminasai', 'Jyaa, mata!'], null, 'Diucapkan saat PERTAMA bertemu.', '"Hajimemashite" is said when you meet someone for the first time.', '"Hajimemashite" diucapkan saat pertama kali bertemu seseorang.'),
    F('jp-gr-05', 'Your friend asks: <b>"Genki desu ka?"</b> What is a good answer?', 'Temanmu bertanya: "Genki desu ka?" Jawaban yang tepat?',
      ['Hai, genki desu', 'Onamae wa?', 'Konbanwa', 'Sumimasen'], null, '"Genki desu ka?" = Apa kabar?', '"Genki desu ka?" (How are you?) → "Hai, genki desu" (I\'m doing good).', '"Genki desu ka?" (Apa kabar?) → "Hai, genki desu" (Ya, saya baik).'),
    F('jp-gr-06', 'You see your cousin after a long time. What do you say?', 'Kamu bertemu sepupu setelah lama tidak bertemu. Apa yang kamu ucapkan?',
      ['Ohisashiburi desu ne', 'Hajimemashite', 'Oyasuminasai', 'Arigatou gozaimasu'], null, 'Lama tidak bertemu.', '"Ohisashiburi desu ne" = Long time no see.', '"Ohisashiburi desu ne" = Lama tidak bertemu.'),
    F('jp-gr-07', 'Put the self-introduction in the right order.', 'Urutkan perkenalan diri dengan benar.',
      ['Hajimemashite → Watashi wa Abe desu → Yoroshiku onegaishimasu', 'Yoroshiku onegaishimasu → Hajimemashite → Watashi wa Abe desu', 'Watashi wa Abe desu → Oyasuminasai → Hajimemashite', 'Sayounara → Watashi wa Abe desu → Hajimemashite'],
      null, 'Mulai dengan salam pertama bertemu, akhiri dengan "senang berkenalan".', 'First "Hajimemashite", then your name, then "Yoroshiku onegaishimasu".', 'Pertama "Hajimemashite", lalu nama, lalu "Yoroshiku onegaishimasu".'),
    F('jp-gr-08', 'Someone asks you <b>"Onamae wa?"</b>. What are they asking?', 'Seseorang bertanya "Onamae wa?". Apa yang ditanyakan?',
      ['your name', 'your age', 'the time', 'your family'], ['namamu', 'umurmu', 'jam berapa', 'keluargamu'], 'namae = nama.', '"Onamae wa?" = What\'s your name?', '"Onamae wa?" = Siapa namamu?'),
    F('jp-gr-09', 'Which word means <b>night</b>?', 'Kata mana yang berarti MALAM?', ['Yoru', 'Asa', 'Hiru', 'Konbanwa'], null, 'Asa = pagi, hiru = siang.', 'Yoru = night.', 'Yoru = malam.'),
    { id: 'jp-gr-10', type: 'short', q: 'Complete: Watashi ___ Abe desu. (I\'m Abe)', qId: 'Lengkapi: Watashi ___ Abe desu. (Saya Abe)', answer: ['wa', 'ha', 'は'], hint: 'Partikel kecil setelah "watashi".', explain: 'Watashi wa Abe desu.', explainId: 'Watashi wa Abe desu.' }
  ]);
  gen(G, 'jp-gr-mean', PER, meaningQ(GALL.concat(V.intro.slice(1, 4))));
  gen(G, 'jp-gr-say', PER, sayQ(GALL));
  gen(G, 'jp-gr-listen', PER, listenQ(V.greet.concat(V.polite).concat(V.times)));
  gen(G, 'jp-gr-time', 3, meaningQ(V.times));
  gen(G, 'jp-gr-type', 3, typeQ(V.greet.concat(V.times)));

  /* ----- Lesson 3 · numbers ----- */
  var N = QB['japanese/numbers'] = [];
  fixed(N, [
    F('jp-nu-01', 'Which number has <b>two</b> ways to read it: <b>yon</b> and <b>shi</b>?', 'Angka mana yang punya dua cara baca: yon dan shi?', ['4', '7', '9', '1'], null, 'Yon / shi.', '4 = yon / shi.', '4 = yon / shi.', { keepOrder: true }),
    F('jp-nu-02', 'Which number is <b>nana</b> (or shichi)?', 'Angka berapa "nana" (atau shichi)?', ['7', '4', '8', '2'], null, 'Nana / shichi.', '7 = nana / shichi.', '7 = nana / shichi.'),
    F('jp-nu-03', 'How do you say <b>11</b>?', 'Bagaimana mengucapkan 11?', ['Jyuu ichi', 'Ichi jyuu', 'Jyuu ni', 'Ni jyuu'], null, '10 + 1.', '11 = jyuu (10) + ichi (1) = Jyuu ichi.', '11 = jyuu (10) + ichi (1) = Jyuu ichi.'),
    F('jp-nu-04', 'Which counting word ends without <b>-tsu</b>?', 'Kata hitung benda mana yang TIDAK berakhiran -tsu?', ['Tou (10)', 'Mittsu (3)', 'Itsutsu (5)', 'Yattsu (8)'], null, 'Angka 10.', 'Ten things = Tou. It has no -tsu.', '10 buah = Tou, tanpa -tsu.'),
    F('jp-nu-05', 'What does <b>"Ikutsu arimasu ka?"</b> mean?', 'Apa arti "Ikutsu arimasu ka?"', ['How many are there?', 'What number?', 'How old are you?', 'What colour is it?'],
      ['Ada berapa?', 'Nomor berapa?', 'Umurmu berapa?', 'Warnanya apa?'], 'Ikutsu = berapa banyak.', '"Ikutsu arimasu ka?" = How many are there?', '"Ikutsu arimasu ka?" = Ada berapa?'),
    F('jp-nu-06', '"Nanban desu ka?" — Answer for <b>number 5</b>:', '"Nanban desu ka?" — jawab untuk NOMOR 5:', ['Go-ban desu', 'Itsutsu arimasu', 'Go-sai desu', 'Go-nin desu'], null, 'Nomor = -ban.', 'Number 5 = Go-ban desu.', 'Nomor 5 = Go-ban desu.')
  ]);
  var NUMS = V.numbers;
  gen(N, 'jp-nu-say', PER, function () {
    var it = pick(NUMS), o = others(NUMS, it, 3, 1);
    return { type: 'mcq', q: 'How do you say <b>' + it[2] + '</b> in Japanese?', qId: 'Bahasa Jepangnya angka <b>' + it[2] + '</b>?', options: [it[1]].concat(o.map(function (x) { return x[1]; })), answer: it[1],
      hint: 'Hitung dari ichi, ni, san…', explain: it[2] + ' = ' + it[1] + ' (' + it[0] + ').', explainId: it[2] + ' = ' + it[1] + ' (' + it[0] + ').' };
  });
  gen(N, 'jp-nu-mean', PER, function () {
    var it = pick(NUMS), o = others(NUMS, it, 3, 2);
    return { type: 'mcq', q: 'Which number is <b>' + it[1] + '</b>?', qId: 'Angka berapa <b>' + it[1] + '</b>?', options: [it[2]].concat(o.map(function (x) { return x[2]; })), answer: it[2],
      hint: 'Ingat urutannya.', explain: it[1] + ' = ' + it[2] + '.', explainId: it[1] + ' = ' + it[2] + '.' };
  });
  gen(N, 'jp-nu-listen', PER, function () {
    var it = pick(NUMS), o = others(NUMS, it, 3, 2);
    return { type: 'mcq', q: 'Listen. Which number do you hear?', qId: 'Dengarkan. Angka berapa yang terdengar?', listen: speakable(it[0]).split('、')[0], listenLang: 'ja',
      options: [it[2]].concat(o.map(function (x) { return x[2]; })), answer: it[2], hint: 'Tekan 🔊 Listen.', explain: 'You heard "' + it[1] + '" = ' + it[2] + '.', explainId: 'Yang terdengar "' + it[1] + '" = ' + it[2] + '.' };
  });
  gen(N, 'jp-nu-count', PER, function () {
    var it = pick(V.tsu), o = others(V.tsu, it, 3, 1), thing = pick(['🍎', '⭐', '🎈', '🍬', '⚽', '🐟']);
    return { type: 'mcq', q: '<b>Ikutsu arimasu ka?</b> (How many are there?)', qId: 'Ikutsu arimasu ka? (Ada berapa?)', visual: '<div style="text-align:center;font-size:34px;letter-spacing:4px">' + it[4].replace(/🍎/g, thing) + '</div>',
      options: [it[1] + ' arimasu'].concat(o.map(function (x) { return x[1] + ' arimasu'; })), answer: it[1] + ' arimasu',
      hint: 'Hitung bendanya, lalu pakai kata hitung -tsu.', explain: 'There are ' + it[2] + ': ' + it[1] + ' arimasu.', explainId: 'Ada ' + it[3] + ': ' + it[1] + ' arimasu.' };
  });
  gen(N, 'jp-nu-type', 4, function () {
    var it = pick(NUMS.slice(0, 10));
    return { type: 'short', level: 2, q: 'Type the number <b>' + it[2] + '</b> in Japanese (romaji).', qId: 'Ketik angka <b>' + it[2] + '</b> dalam bahasa Jepang (romaji).', answer: variants(it),
      hint: 'Huruf pertamanya: ' + it[1].charAt(0) + '…', explain: it[2] + ' = ' + it[1] + '.', explainId: it[2] + ' = ' + it[1] + '.' };
  });

  /* ----- Lesson 5 · age & family ----- */
  var FA = QB['japanese/family'] = [];
  fixed(FA, [
    F('jp-fa-01', 'What does <b>"Nan-sai desu ka?"</b> mean?', 'Apa arti "Nan-sai desu ka?"', ['How old are you?', 'How many people?', 'What is your name?', 'Who is in your family?'],
      ['Umurmu berapa?', 'Berapa orang?', 'Siapa namamu?', 'Siapa saja di keluargamu?'], '-sai = umur.', '"Nan-sai desu ka?" = How old are you?', '"Nan-sai desu ka?" = Umurmu berapa?'),
    F('jp-fa-02', 'How do you say <b>8 years old</b>?', 'Bagaimana mengucapkan UMUR 8 TAHUN?', ['Hassai', 'Hachi-sai', 'Hachi-nin', 'Yattsu'], null, 'Bunyinya berubah sedikit!', '8 years old = Hassai (not "hachi-sai").', '8 tahun = Hassai (bukan "hachi-sai").'),
    F('jp-fa-03', 'How do you say <b>10 years old</b>?', 'Bagaimana mengucapkan UMUR 10 TAHUN?', ['Jussai', 'Jyuu-nin', 'Tou', 'Jyuu-ban'], null, 'Bunyinya berubah sedikit!', '10 years old = Jussai.', '10 tahun = Jussai.'),
    F('jp-fa-04', 'There are <b>two</b> people. How do you say it?', 'Ada DUA orang. Bagaimana mengucapkannya?', ['Futari', 'Ni-nin', 'Futatsu', 'Ni-sai'], null, '1 dan 2 orang punya kata khusus.', 'Two people = Futari (special word).', '2 orang = Futari (kata khusus).'),
    F('jp-fa-05', '<b>"Watashi no kazoku wa yonin desu."</b> How many people are in the family?', '"Watashi no kazoku wa yonin desu." Ada berapa orang di keluarganya?', ['4', '3', '5', '8'], null, 'yo-nin.', 'Yonin = 4 people.', 'Yonin = 4 orang.', { keepOrder: true }),
    F('jp-fa-06', 'Which word means <b>younger sister</b>?', 'Kata mana yang berarti ADIK PEREMPUAN?', ['Imouto', 'Otouto', 'Ane', 'Haha'], null, 'Otouto = adik laki-laki.', 'Imouto = younger sister.', 'Imouto = adik perempuan.'),
    F('jp-fa-07', 'What does <b>"to"</b> mean in "Chichi <b>to</b> haha <b>to</b> watashi desu"?', 'Apa arti "to" pada "Chichi to haha to watashi desu"?', ['and', 'is', 'my', 'who'], ['dan', 'adalah', 'milikku', 'siapa'], 'Menyambung kata.', '"to" = and.', '"to" = dan.'),
    F('jp-fa-08', 'Kazoku ni wa dare ga imasu ka? — <b>"Chichi to haha to ani to watashi desu."</b> How many people are in the family?', 'Chichi to haha to ani to watashi desu. Ada berapa orang di keluarganya?', ['Yonin', 'San-nin', 'Go-nin', 'Futari'], null, 'Hitung: ayah, ibu, kakak, saya.', 'Father, mother, older brother and me = 4 people = Yonin.', 'Ayah, ibu, kakak laki-laki, dan saya = 4 orang = Yonin.')
  ]);
  gen(FA, 'jp-fa-mean', PER, meaningQ(V.family));
  gen(FA, 'jp-fa-pic', PER, pictureQ(V.family));
  gen(FA, 'jp-fa-age', PER, function () {
    var ages = V.ages.slice(0, 6), it = pick(ages), o = others(ages, it, 3, 1);
    return { type: 'mcq', q: '🎂 Nan-sai desu ka? — I am <b>' + it[4] + '</b> years old.', qId: '🎂 Nan-sai desu ka? — Umurku <b>' + it[4] + '</b> tahun.',
      options: [it[1] + ' desu'].concat(o.map(function (x) { return x[1] + ' desu'; })), answer: it[1] + ' desu',
      hint: 'Angka + -sai. Ingat: hassai (8), jussai (10).', explain: it[2] + ' = ' + it[1] + '.', explainId: it[3] + ' = ' + it[1] + '.' };
  });
  gen(FA, 'jp-fa-people', PER, function () {
    var it = pick(V.people), o = others(V.people, it, 3, 1);
    return { type: 'mcq', q: 'How many people? (Nan-nin?)', qId: 'Ada berapa orang? (Nan-nin?)', visual: '<div style="text-align:center;font-size:34px">' + it[4] + '</div>',
      options: [it[1]].concat(o.map(function (x) { return x[1]; })), answer: it[1],
      hint: '1 = hitori, 2 = futari, 3+ = angka + -nin.', explain: it[2] + ' = ' + it[1] + '.', explainId: it[3] + ' = ' + it[1] + '.' };
  });
  gen(FA, 'jp-fa-listen', 4, listenQ(V.family));
  gen(FA, 'jp-fa-type', 4, typeQ(V.family));

  /* ----- Lesson 6 · colours ----- */
  var CO = QB['japanese/colors'] = [];
  fixed(CO, [
    F('jp-co-01', 'What does <b>"Suki na iro wa nan desu ka?"</b> mean?', 'Apa arti "Suki na iro wa nan desu ka?"', ['What colour do you like?', 'What colour is it?', 'Is this red?', 'What colour don\'t you like?'],
      ['Warna apa yang kamu suka?', 'Warnanya apa?', 'Apakah ini merah?', 'Warna apa yang tidak kamu suka?'], 'suki = suka.', '"Suki na iro wa nan desu ka?" = What colour do you like?', '"Suki na iro wa nan desu ka?" = Warna apa yang kamu suka?'),
    F('jp-co-02', 'How do you say <b>"I don\'t like grey"</b>?', 'Bagaimana mengucapkan "Saya tidak suka abu-abu"?', ['Haiiro wa suki janai desu', 'Haiiro ga suki desu', 'Haiiro desu ka?', 'Kore wa haiiro desu'], null, 'suki janai = tidak suka.', '"Haiiro wa suki janai desu" = I don\'t like grey.', '"Haiiro wa suki janai desu" = Saya tidak suka abu-abu.'),
    F('jp-co-03', 'How do you say <b>"I like blue"</b>?', 'Bagaimana mengucapkan "Saya suka biru"?', ['Ao ga suki desu', 'Ao wa suki janai desu', 'Ao desu ka?', 'Nani iro desu ka?'], null, '… ga suki desu = saya suka …', '"Ao ga suki desu" = I like blue. (Buku: "Aoi ga suki desu".)', '"Ao ga suki desu" = Saya suka biru.'),
    F('jp-co-04', 'Look at the colour. <b>"Kore wa aka desu ka?"</b> What is the right answer?', 'Lihat warnanya. "Kore wa aka desu ka?" Jawaban yang benar?', ['Hai, kore wa aka desu', 'Iie, kore wa ao desu', 'Hai, kore wa midori desu', 'Aka ga suki janai desu'], null, 'aka = merah.', 'It is red, so "Hai, kore wa aka desu" (Yes, it\'s red).', 'Warnanya merah, jadi "Hai, kore wa aka desu" (Ya, ini merah).', { visual: '<div style="text-align:center">' + swatch('#EF4444', 70) + '</div>' }),
    F('jp-co-05', 'Which two colour words come from English?', 'Dua nama warna mana yang berasal dari bahasa Inggris?', ['Orenji & Pinku', 'Kuro & Shiro', 'Aka & Ao', 'Midori & Chairo'], null, 'Bunyinya mirip bahasa Inggris.', 'Orenji (orange) and Pinku (pink) come from English.', 'Orenji (orange) dan Pinku (pink) berasal dari bahasa Inggris.')
  ]);
  gen(CO, 'jp-co-pic', PER + 2, pictureQ(V.colors));
  gen(CO, 'jp-co-mean', PER, function () {
    var it = pick(V.colors), o = others(V.colors, it, 3, 4);
    return { type: 'mcq', q: 'Which colour is <b>' + it[1] + '</b>?', qId: 'Warna mana yang <b>' + it[1] + '</b>?',
      options: [swatch(it[4], 54) + '<span style="display:none">' + it[2] + '</span>'].concat(o.map(function (x) { return swatch(x[4], 54) + '<span style="display:none">' + x[2] + '</span>'; })),
      answer: swatch(it[4], 54) + '<span style="display:none">' + it[2] + '</span>', hint: 'Ingat kartu warna.', explain: it[1] + ' = ' + it[2] + '.', explainId: it[1] + ' = ' + it[3] + '.' };
  });
  gen(CO, 'jp-co-listen', 4, listenQ(V.colors));
  gen(CO, 'jp-co-type', 4, typeQ(V.colors));
  gen(CO, 'jp-co-phrase', 3, meaningQ(V.colq));

  /* ----- Lesson 7 · food & drinks ----- */
  var FO = QB['japanese/food'] = [];
  fixed(FO, [
    F('jp-fo-01', 'What does <b>"Tabemono wa nani ga suki desu ka?"</b> mean?', 'Apa arti "Tabemono wa nani ga suki desu ka?"', ['What food do you like?', 'What drink do you like?', 'How many are there?', 'What colour do you like?'],
      ['Makanan apa yang kamu suka?', 'Minuman apa yang kamu suka?', 'Ada berapa?', 'Warna apa yang kamu suka?'], 'tabemono = makanan.', 'tabemono = food → What food do you like?', 'tabemono = makanan → Makanan apa yang kamu suka?'),
    F('jp-fo-02', 'Which one is a <b>drink</b> (nomimono)?', 'Mana yang termasuk MINUMAN (nomimono)?', ['Gyuunyuu', 'Tamago', 'Gohan', 'Sakana'], null, 'Ada yang berupa susu…', 'Gyuunyuu = milk, a drink.', 'Gyuunyuu = susu, minuman.'),
    F('jp-fo-03', 'Which one is <b>food</b> (tabemono)?', 'Mana yang termasuk MAKANAN (tabemono)?', ['Yasai', 'Ocha', 'Mizu', 'Koucha'], null, 'Ocha, mizu, koucha adalah minuman.', 'Yasai = vegetable, a food.', 'Yasai = sayur, makanan.'),
    F('jp-fo-04', 'Complete the self-introduction: <b>"Watashi ___ kyuu-sai desu."</b>', 'Lengkapi: "Watashi ___ kyuu-sai desu."', ['wa', 'no', 'to', 'ga'], null, 'Sama seperti "Watashi wa Abe desu".', 'Watashi wa kyuu-sai desu = I am 9 years old.', 'Watashi wa kyuu-sai desu = Saya 9 tahun.'),
    F('jp-fo-05', '<b>"Watashi no namae wa Rara desu. Watashi wa jussai desu."</b> How old is Rara?', '"Watashi no namae wa Rara desu. Watashi wa jussai desu." Berapa umur Rara?', ['10', '8', '9', '7'], null, 'jussai…', 'Jussai = 10 years old.', 'Jussai = 10 tahun.', { keepOrder: true }),
    { id: 'jp-fo-06', type: 'essay', level: 3, q: '<b>Jikoshoukai:</b> Write your own self-introduction in Japanese (romaji): your name, your age and your family.',
      qId: 'Tulis perkenalan dirimu dalam bahasa Jepang (romaji): nama, umur, dan keluarga.', hint: 'Watashi no namae wa … desu. Watashi wa …-sai desu. Watashi no kazoku wa …-nin desu.',
      model: 'Hajimemashite. Watashi no namae wa Rara desu. Watashi wa kyuu-sai desu. Watashi no kazoku wa yonin desu. Chichi to haha to imouto to watashi desu. Yoroshiku onegaishimasu.',
      modelId: 'Salam kenal. Nama saya Rara. Saya 9 tahun. Keluarga saya 4 orang: ayah, ibu, adik perempuan, dan saya. Senang berkenalan.',
      checklist: ['Watashi no namae wa … desu', 'Watashi wa …-sai desu (hassai / jussai!)', 'Watashi no kazoku wa …-nin desu', '… to … to watashi desu', '(Bonus) Hajimemashite & Yoroshiku onegaishimasu'],
      explain: 'Ucapkan keras-keras dengan tombol 🔊 di contoh jawaban.' }
  ]);
  gen(FO, 'jp-fo-pic', PER + 2, pictureQ(V.food.concat(V.drinks)));
  gen(FO, 'jp-fo-mean', PER, meaningQ(V.food.concat(V.drinks)));
  gen(FO, 'jp-fo-listen', 4, listenQ(V.food.concat(V.drinks)));
  gen(FO, 'jp-fo-type', 4, typeQ(V.food));
  gen(FO, 'jp-fo-phrase', 3, meaningQ(V.foodq.concat(V.selfintro)));
})();
