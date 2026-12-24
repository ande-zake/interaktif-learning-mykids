/*
 * ENGLISH · BASIC GRAMMAR · isi kegiatan di halaman Penjelasan
 * Soal latihan dan drill ada di basic.gen.js. Bentuk data: lihat shared/grammar-widgets.js
 */
(function () {
  'use strict';
  var he = 'Bisa diganti <b>he</b>, <b>she</b>, atau <b>it</b>?';
  function be(t, a, why, id) { return { t: t, o: ['am', 'is', 'are'], keep: true, a: a, why: why, id: id, hint: 'Ganti dulu subjeknya: I, he/she/it, atau you/we/they?' }; }
  function s(subj, v, vs, rest, a, why, id) { return { t: [subj, '_', rest, '.'], o: [v, vs], keep: true, a: a, why: why, id: id, hint: he + ' Kalau bisa, pakai S. Kalau tidak, tanpa S.' }; }

  window.BASIC = {
    /* ---------- 1. subjek dan am, is, are ---------- */
    pron: [
      { t: ['My mother', '=', '_'], o: ['he', 'she', 'it', 'they'], a: 'she', why: 'Ibu itu satu orang perempuan: <b>she</b>.', id: 'Ibuku', hint: 'Satu orang perempuan. Kata ganti yang mana?' },
      { t: ['Mr Lee', '=', '_'], o: ['he', 'she', 'it', 'they'], a: 'he', why: 'Mr dipakai untuk laki-laki. Satu orang: <b>he</b>.', id: 'Pak Lee', hint: 'Mr = bapak. Satu orang laki-laki.' },
      { t: ['The cat', '=', '_'], o: ['he', 'they', 'it', 'we'], a: 'it', why: 'Satu hewan atau satu benda: <b>it</b>.', id: 'Kucing itu', hint: 'Satu hewan, bukan orang.' },
      { t: ['The cats', '=', '_'], o: ['she', 'they', 'it', 'we'], a: 'they', why: '<b>Cats</b>, lebih dari satu: <b>they</b>.', id: 'Kucing-kucing itu', hint: 'Ada berapa kucing? Lihat ujung kata cats.' },
      { t: ['Tom and Ana', '=', '_'], o: ['he', 'she', 'they', 'it'], a: 'they', why: 'Dua orang, dan aku tidak ikut: <b>they</b>.', id: 'Tom dan Ana', hint: 'Dua orang. Bukan he, bukan she.' },
      { t: ['My brother and I', '=', '_'], o: ['he', 'they', 'we', 'I'], a: 'we', why: 'Ada <b>aku</b> di dalamnya: <b>we</b> (kami).', id: 'Aku dan kakakku', hint: 'Dua orang, dan aku ikut di dalamnya.' }
    ],
    be: [
      be(['I', '_', 'happy', '.'], 'am', '<b>am</b> hanya untuk <b>I</b>.', 'Aku senang.'),
      be(['She', '_', 'tired', '.'], 'is', '<b>She</b> itu satu orang: <b>is</b>.', 'Dia lelah.'),
      be(['We', '_', 'at school', '.'], 'are', '<b>We</b> lebih dari satu: <b>are</b>.', 'Kami di sekolah.'),
      be(['My father', '_', 'tall', '.'], 'is', '<b>My father</b> = <b>he</b>, jadi <b>is</b>.', 'Ayahku tinggi.'),
      be(['The cats', '_', 'hungry', '.'], 'are', '<b>The cats</b> = <b>they</b>, jadi <b>are</b>.', 'Kucing-kucing itu lapar.'),
      be(['You', '_', 'my friend', '.'], 'are', '<b>You</b> selalu memakai <b>are</b>, walaupun hanya satu orang.', 'Kamu temanku.')
    ],
    beMove: [['She', 'is', 'happy', 'Dia senang.'], ['They', 'is', 'at home', 'Mereka di rumah.']],
    beAct: [
      { t: ['My sister', '_', 'tall', '.'], o: ['is', 'has', 'does'], a: 'is', why: '<b>tall</b> itu sifat, bukan perbuatan. Kalimatnya butuh <b>is</b>.', id: 'Kakakku tinggi.', hint: 'Tall = tinggi (sifat). Tidak ada perbuatan di sini.' },
      { t: ['My sister', '_', 'a bike', '.'], o: ['is', 'has', 'are'], a: 'has', why: 'Kakakku <b>punya</b> sepeda. Punya = <b>has</b>. Kalau pakai is, artinya kakakku adalah sepeda!', id: 'Kakakku punya sepeda.', hint: 'Kalau pakai is, artinya kakakku ADALAH sepeda. Lucu, kan?' },
      { t: ['They', '_', 'in the garden', '.'], o: ['are', 'have', 'do'], a: 'are', why: '<b>in the garden</b> itu tempat. Tidak ada perbuatan, jadi pakai <b>are</b>.', id: 'Mereka di kebun.', hint: 'Kalimat ini memberi tahu tempat, bukan perbuatan.' },
      { t: ['Tom', '_', 'fruit', '.'], o: ['is', 'is eat', 'eats'], a: 'eats', why: '<b>Eat</b> sudah kata kerja, jadi tidak perlu ditemani is: Tom <b>eats</b> fruit.', id: 'Tom makan buah.', hint: 'Makan = eat. Kata kerja biasa tidak ditemani is.' }
    ],

    /* ---------- 2. huruf S ---------- */
    team: { items: [['👩', 'My mother', 'she'], ['👦', 'Tom', 'he'], ['🐱', 'The cat', 'it'], ['👨‍🏫', 'Mr Lee', 'he'], ['🙋', 'I', 'I'], ['👧👦', 'Tom and Ana', 'they'], ['🐶🐶', 'My dogs', 'they'], ['👫', 'My brother and I', 'we'], ['🫵', 'You', 'you']] },
    s: [
      s('I', 'play', 'plays', 'football', 'play', '<b>I</b> tidak memakai S.', 'Aku bermain sepak bola.'),
      s('She', 'play', 'plays', 'football', 'plays', '<b>She</b> memakai S.', 'Dia bermain sepak bola.'),
      s('My father', 'read', 'reads', 'books', 'reads', '<b>My father</b> = <b>he</b>, jadi memakai S.', 'Ayahku membaca buku.'),
      s('Tom and Ana', 'like', 'likes', 'milk', 'like', '<b>Tom and Ana</b> = <b>they</b>. Dua orang, tanpa S.', 'Tom dan Ana suka susu.'),
      s('The bird', 'sing', 'sings', 'every day', 'sings', '<b>The bird</b> = <b>it</b>, jadi memakai S.', 'Burung itu bernyanyi setiap hari.')
    ],
    has: [
      { t: ['She', '_', 'money', '.'], o: ['have', 'haves', 'has'], a: 'has', show: 'ha<i class="g-s">s</i>', why: '<b>has</b> itu <b>have</b> yang memakai S. Bukan haves, karena dipendekkan menjadi <b>has</b>.', id: 'Dia punya uang.', hint: 'She memakai S. Have + S dipendekkan menjadi…' },
      { t: ['We', '_', 'two cats', '.'], o: ['have', 'has'], a: 'have', why: '<b>We</b> tidak memakai S, jadi <b>have</b>.', id: 'Kami punya dua kucing.', hint: 'We = kami. Ada S atau tidak?' },
      { t: ['The rabbit', '_', 'long ears', '.'], o: ['have', 'has'], a: 'has', show: 'ha<i class="g-s">s</i>', why: '<b>The rabbit</b> = <b>it</b>, jadi <b>has</b>.', id: 'Kelinci itu punya telinga panjang.', hint: 'The rabbit = it. Memakai S?' }
    ],
    spell: { items: [['⚽', 'play', 's', 'play → <b>plays</b>. Sebelum y ada huruf vokal (a), jadi cukup + s.'], ['🥛', 'drink', 's', 'drink → <b>drinks</b>'], ['📺', 'watch', 'es', 'watch → <b>watches</b>. "Watchs" sulit diucapkan, jadi butuh e.'], ['🚶', 'go', 'es', 'go → <b>goes</b>'], ['🔧', 'do', 'es', 'do → <b>does</b>. Ingat kata ini, nanti jadi penting!'], ['📚', 'study', 'ies', 'study → <b>studies</b>'], ['🪁', 'fly', 'ies', 'fly → <b>flies</b>'], ['🧼', 'wash', 'es', 'wash → <b>washes</b>']] },
    one: [
      { t: ['The cat', '_', '.'], o: ['sleep', 'sleeps'], keep: true, a: 'sleeps', why: 'Satu kucing. S ada di <b>kata kerja</b>: The cat sleep<b>s</b>.', id: 'Kucing itu tidur. (satu kucing)', hint: 'The cat = it. Belum ada S di mana pun.' },
      { t: ['The cats', '_', '.'], o: ['sleep', 'sleeps'], keep: true, a: 'sleep', why: 'Banyak kucing. S sudah dipakai di <b>cats</b>, jadi kata kerjanya tanpa S.', id: 'Kucing-kucing itu tidur. (banyak kucing)', hint: 'S sudah dipakai di cats. Jangan dipakai dua kali.' },
      { t: ['_', 'barks', '.'], o: ['My dog', 'My dogs'], keep: true, a: 'My dog', why: '<b>barks</b> sudah memakai S, jadi anjingnya satu: <b>My dog</b>.', id: 'Anjing menggonggong.', hint: 'Bark sudah memakai S. Jadi anjingnya satu atau banyak?' },
      { t: ['The children', '_', 'milk', '.'], o: ['drink', 'drinks'], keep: true, a: 'drink', why: 'Hati-hati: <b>children</b> sudah berarti banyak anak walaupun tanpa huruf s. Children = <b>they</b>.', id: 'Anak-anak itu minum susu.', hint: 'Children = banyak anak = they.' }
    ],

    /* ---------- 3. S pindah ke DO ---------- */
    hidden: [['I', 'play', 'football'], ['She', 'play', 'football'], ['They', 'have', 'money'], ['She', 'have', 'money']],
    neg: [['She', 'have', 'money', 'Dia punya uang. → Dia tidak punya uang.'], ['They', 'have', 'money', 'Mereka punya uang. → Mereka tidak punya uang.'], ['Tom', 'play', 'football', 'Tom bermain sepak bola. → Tom tidak bermain sepak bola.'], ['My mother', 'watch', 'TV', 'Ibuku menonton TV. → Ibuku tidak menonton TV.']],
    ask: [['She', 'have', 'money', 'Dia punya uang. → Apakah dia punya uang?'], ['You', 'like', 'milk', 'Kamu suka susu. → Apakah kamu suka susu?'], ['The cat', 'eat', 'fish', 'Kucing itu makan ikan. → Apakah kucing itu makan ikan?']],
    count: [
      ['She ha{s} money.', '', 'She'], ['She do{es} not ha{s} money.', 'She does not have money.', 'She'], ['She do not have money.', 'She does not have money.', 'She'],
      ['She do{es} not have money.', '', 'She'], ['They do not play football.', '', 'They'], ['Do{es} he like{s} milk?', 'Does he like milk?', 'He']
    ],
    reply: [
      { t: ['Does she like milk?', 'Yes, she', '_', '.'], o: ['like', 'does', 'do', 'is'], a: 'does', why: 'Tanyanya <b>Does</b>, jawabnya juga <b>does</b>.', id: 'Apakah dia suka susu? Ya.', hint: 'Lihat kata pertama pada pertanyaannya.' },
      { t: ['Do they have a car?', 'No, they', '_', '.'], o: ['doesn’t', 'don’t', 'aren’t', 'haven’t'], a: 'don’t', why: 'Tanyanya <b>Do</b>, jawabnya <b>do</b> + not = <b>don’t</b>.', id: 'Apakah mereka punya mobil? Tidak.', hint: 'Tanyanya memakai Do. Do + not = ?' },
      { t: ['Is he tired?', 'Yes, he', '_', '.'], o: ['does', 'do', 'is', 'has'], a: 'is', why: 'Tanyanya <b>Is</b>, jawabnya juga <b>is</b>.', id: 'Apakah dia lelah? Ya.', hint: 'Pertanyaannya dimulai dengan Is.' }
    ],
    choose: [
      { t: ['_', 'she hungry', '?'], o: ['Is', 'Does', 'Do'], a: 'Is', why: '<b>hungry</b> itu sifat. Tidak ada kata kerja lain, jadi <b>Is</b>.', id: 'Apakah dia lapar?', hint: 'Hungry = lapar (sifat). Ada kata kerja lain?' },
      { t: ['_', 'she like rice', '?'], o: ['Is', 'Does', 'Do'], a: 'Does', why: 'Ada kata kerja <b>like</b>, jadi butuh pembantu. She membawa S: <b>Does</b>.', id: 'Apakah dia suka nasi?', hint: 'Ada kata kerja like, jadi butuh pembantu DO. Lalu lihat she.' },
      { t: ['He', '_', 'have a bike', '.'], o: ['is not', 'does not', 'do not'], a: 'does not', why: 'Ada kata kerja <b>have</b>. He membawa S ke DO: <b>does not</b>.', id: 'Dia tidak punya sepeda.', hint: 'Ada kata kerja have. Siapa pembantunya?' },
      { t: ['We', '_', 'tired', '.'], o: ['are not', 'do not', 'does not'], a: 'are not', why: '<b>tired</b> itu sifat, jadi pasangannya <b>are</b>: are not.', id: 'Kami tidak lelah.', hint: 'Tired = lelah (sifat). Tidak ada kata kerja lain.' }
    ]
  };

  /* dua kegiatan mengelompokkan */
  window.TamanWidgets.register('basic-team', function (host, p, api) {
    window.TamanWidgets.sort(host, {
      bins: [{ key: 's', label: 'He, She, It<br><small>memakai S</small>' }, { key: 'n', label: 'I, You, We, They<br><small>tanpa S</small>' }],
      items: window.BASIC.team.items.map(function (x) { var t = /^(he|she|it)$/.test(x[2]); return { e: x[0], label: x[1], bin: t ? 's' : 'n', why: x[1].toLowerCase() === x[2].toLowerCase() ? '<b>' + x[1] + '</b> ' + (t ? 'memakai S.' : 'tanpa S.') : '<b>' + x[1] + '</b> = <b>' + x[2] + '</b>, ' + (t ? 'jadi memakai S.' : 'jadi tanpa S.'), hint: 'Coba ganti dulu <b>' + x[1] + '</b> dengan kata ganti. Satu orang/hewan, atau lebih dari satu?' }; }),
      doneText: 'Dua tim sudah lengkap!'
    }, api);
  });
  window.TamanWidgets.register('basic-spell', function (host, p, api) {
    window.TamanWidgets.sort(host, {
      bins: [{ key: 's', label: '+ s' }, { key: 'es', label: '+ es' }, { key: 'ies', label: 'y → ies' }],
      items: window.BASIC.spell.items.map(function (x) { return { e: x[0], label: x[1], bin: x[2], why: x[3], hint: 'Lihat huruf terakhir <b>' + x[1] + '</b>. Berdesis (sh, ch, s, x), berakhir o, atau berakhir y?' }; }),
      doneText: 'Ejaanmu rapi semua!'
    }, api);
  });
})();
