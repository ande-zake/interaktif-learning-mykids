/*
 * SCIENCE · SOAL EASE 1 GRADE 4 TAHUN 2024/2025 (25 soal asli)
 * - Setiap soal masuk ke bank latihan bahasannya (Living things / Energy / Materials).
 * - window.EASE_PAPERS['science-2425'] = urutan asli, dipakai Mock Ujian "EASE asli".
 * Gambar di kertas ujian diganti ilustrasi sederhana (emoji / SVG).
 * Perbaikan kecil: ejaan "Dear" → "Deer"; soal 22 punya dua pilihan yang sama, satu diganti.
 * Muat sesudah science/*.data.js (dan bank-extra.js).
 */
(function () {
  'use strict';
  var QB = window.TOPIC_QUESTIONS;
  if (!QB) return;
  var LT = 'science/living-things', EN = 'science/energy', MA = 'science/materials';
  var paper = [];

  function q(no, topic, level, text, textId, options, optionsId, hint, explain, explainId, extra) {
    var o = {
      id: 'ease24-sc-' + (no < 10 ? '0' : '') + no, type: 'mcq', level: level,
      q: text, qId: textId, options: options, optionsId: optionsId, answer: options[0],
      hint: hint, explain: explain + ' (EASE 2024/2025 no. ' + no + ')', explainId: explainId + ' (EASE 2024/2025 no. ' + no + ')',
      ease: '2024/2025'
    };
    if (extra) for (var k in extra) o[k] = extra[k];
    if (QB[topic]) QB[topic].push(o);
    paper.push({ q: o, topic: topic });
  }

  /* ---------- ilustrasi pengganti gambar ---------- */
  function pic(html) { return '<div style="text-align:center;font-size:44px;line-height:1.3">' + html + '</div>'; }
  var FEET = '<table class="res-table" style="max-width:420px;margin:6px auto;text-align:center">' +
    '<tr><th></th><th>Baby brother</th><th>Sister</th><th>Gita</th></tr>' +
    '<tr><td><b>Foot length in cm</b></td><td>8</td><td>20</td><td>15</td></tr></table>';
  var ARM = '<svg viewBox="0 0 260 170" style="max-width:300px;display:block;margin:auto" font-family="sans-serif" font-size="13">' +
    '<rect x="0" y="0" width="260" height="170" fill="#fff"/>' +
    '<line x1="70" y1="20" x2="70" y2="110" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>' +
    '<line x1="70" y1="110" x2="180" y2="150" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/>' +
    '<ellipse cx="86" cy="62" rx="11" ry="34" fill="#F87171" stroke="#B91C1C"/>' +
    '<ellipse cx="54" cy="62" rx="10" ry="32" fill="#FCA5A5" stroke="#B91C1C"/>' +
    '<line x1="97" y1="50" x2="150" y2="30" stroke="#334155"/><rect x="150" y="16" width="40" height="26" rx="4" fill="#fff" stroke="#334155"/><text x="170" y="34" text-anchor="middle" font-weight="bold">A</text>' +
    '<line x1="44" y1="80" x2="20" y2="130" stroke="#334155"/><rect x="2" y="130" width="40" height="26" rx="4" fill="#fff" stroke="#334155"/><text x="22" y="148" text-anchor="middle" font-weight="bold">B</text>' +
    '<text x="205" y="95" text-anchor="middle">arm drops</text><path d="M205 102 v30" stroke="#334155" stroke-width="2" marker-end="url(#ar)"/>' +
    '<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#334155"/></marker></defs>' +
    '<text x="86" y="104" text-anchor="middle" font-size="10" fill="#7F1D1D">front</text><text x="40" y="18" font-size="10" fill="#7F1D1D">back</text></svg>';
  var JARS = '<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;font-size:13px;text-align:center">' +
    '<div style="border:2px solid #94A3B8;border-radius:10px;padding:8px;width:110px"><b>Jar 1</b><div style="font-size:30px">🫙</div>no lid (air)<br>a little water<br>wire wool</div>' +
    '<div style="border:2px solid #94A3B8;border-radius:10px;padding:8px;width:110px"><b>Jar 2</b><div style="font-size:30px">🫙🔒</div>lid on<br>wire wool<br>covered by water</div>' +
    '<div style="border:2px solid #94A3B8;border-radius:10px;padding:8px;width:110px"><b>Jar 3</b><div style="font-size:30px">🫙</div>air<br>no water<br>wire wool</div></div>';

  /* ---------- 25 soal, urutan asli ---------- */
  q(1, MA, 2, 'When substances react and produce a new substance, we call this a _____.', 'Ketika zat-zat bereaksi dan menghasilkan zat baru, ini disebut _____.',
    ['chemical reaction', 'new mix', 'physical change', 'mixing substance'], ['reaksi kimia (chemical reaction)', 'campuran baru', 'perubahan fisika', 'mencampur zat'],
    'Ada zat BARU yang terbentuk.', 'A new substance is made, so it is a chemical reaction.', 'Terbentuk zat baru, jadi itu reaksi kimia.');
  q(2, LT, 1, 'The bones of the chest are called the ___', 'Tulang-tulang di dada disebut ___',
    ['rib cage', 'hip', 'skull', 'spine'], ['tulang rusuk (rib cage)', 'panggul (hip)', 'tengkorak (skull)', 'tulang belakang (spine)'],
    'Bentuknya seperti sangkar yang melindungi jantung dan paru-paru.', 'The rib cage is in the chest and protects the heart and lungs.', 'Tulang rusuk ada di dada dan melindungi jantung serta paru-paru.');
  q(3, MA, 1, 'Ice melts at _____ in normal conditions.', 'Es mencair pada suhu _____ dalam kondisi normal.',
    ['0°C', '-10°C', '50°C', '100°C'], ['0°C', '-10°C', '50°C', '100°C'],
    'Titik leleh es = titik beku air.', 'Ice melts at 0°C (water freezes at the same temperature).', 'Es mencair pada 0°C (air juga membeku pada suhu ini).', { keepOrder: false });
  q(4, LT, 1, 'A type of skeleton found on the outside of an animal\'s body is called ____', 'Jenis kerangka yang berada di luar tubuh hewan disebut ____',
    ['exoskeleton', 'skeleton', 'vertebrates', 'invertebrates'], ['kerangka luar (exoskeleton)', 'kerangka (skeleton)', 'vertebrata', 'invertebrata'],
    'exo = luar.', 'An exoskeleton is a hard skeleton on the outside, like on insects and crabs.', 'Exoskeleton adalah kerangka keras di luar tubuh, seperti pada serangga dan kepiting.');
  q(5, MA, 2, 'Some solids, such as flour, sand, salt and sugar, are similar to liquids. We can pour them and they take the shape of the container they are in. These solids are sometimes called ____', 'Beberapa zat padat seperti tepung, pasir, garam, dan gula mirip zat cair: bisa dituang dan mengikuti bentuk wadahnya. Zat padat ini kadang disebut ____',
    ['powders', 'liquid', 'dust', 'gas'], ['serbuk (powders)', 'zat cair', 'debu', 'gas'],
    'Butirannya sangat kecil-kecil.', 'They are solids made of tiny pieces, called powders. Each grain keeps its own shape.', 'Zat padat dari butiran sangat kecil disebut serbuk (powder). Setiap butirnya tetap punya bentuk sendiri.');
  q(6, LT, 1, 'Muscles work in _____ to make us move.', 'Otot bekerja secara _____ agar kita bisa bergerak.',
    ['pairs', 'individual', 'shorter', 'longer'], ['berpasangan (pairs)', 'sendiri-sendiri', 'lebih pendek', 'lebih panjang'],
    'Contoh: bisep dan trisep.', 'Muscles work in pairs: when one contracts, the other relaxes.', 'Otot bekerja berpasangan: saat satu berkontraksi, pasangannya rileks.');
  q(7, EN, 2, 'These are examples of forms of energy <b>except</b> ___', 'Berikut adalah contoh bentuk energi, KECUALI ___',
    ['Fire', 'Heat', 'Light', 'Sound'], ['Api (fire)', 'Panas (heat)', 'Cahaya (light)', 'Bunyi (sound)'],
    'Api adalah sumber energi, bukan bentuk energinya.', 'Heat, light and sound are forms of energy. Fire is a source that gives out heat and light.', 'Panas, cahaya, dan bunyi adalah bentuk energi. Api adalah sumber yang mengeluarkan panas dan cahaya.');
  q(8, EN, 1, 'Study the picture. The picture shows ____ energy.', 'Perhatikan gambar. Gambar menunjukkan energi ____.',
    ['sound', 'heat', 'wind', 'light'], ['bunyi (sound)', 'panas (heat)', 'angin (wind)', 'cahaya (light)'],
    'Anak itu memakai headphone dan ada radio.', 'The boy is listening to music from the radio, so it shows sound energy.', 'Anak itu mendengarkan musik dari radio, jadi gambarnya menunjukkan energi bunyi.',
    { visual: pic('🧒🎧 📻🎶') });
  q(9, EN, 1, 'An example of a living thing that has the role of a <b>producer</b> is _____.', 'Contoh makhluk hidup yang berperan sebagai produsen adalah _____.',
    ['Grass', 'Chicken', 'Deer', 'Bear'], ['Rumput', 'Ayam', 'Rusa', 'Beruang'],
    'Produsen membuat makanannya sendiri dari cahaya matahari.', 'Plants such as grass are producers: they make their own food using sunlight.', 'Tumbuhan seperti rumput adalah produsen: membuat makanan sendiri dengan cahaya matahari.');
  q(10, LT, 1, 'Gita measured the length of her baby brother\'s foot, her 14-year-old sister\'s foot and her own foot. These are her measurements. The one who has the longest foot is ____', 'Gita mengukur panjang kaki adik bayinya, kakaknya (14 tahun), dan kakinya sendiri. Siapa yang kakinya paling panjang?',
    ['Sister', 'Baby brother', 'Gita', 'Nita'], ['Kakak (sister)', 'Adik bayi', 'Gita', 'Nita'],
    'Cari angka paling besar di tabel.', 'Sister 20 cm is the biggest number (Gita 15 cm, baby brother 8 cm).', 'Kakak 20 cm adalah angka terbesar (Gita 15 cm, adik bayi 8 cm).',
    { visual: FEET });
  q(11, EN, 2, 'Study the picture. The form of energy in the picture that can make it move is ______.', 'Perhatikan gambar. Bentuk energi yang membuat balon-balon itu bergerak adalah ______.',
    ['Air', 'Heat', 'Food', 'Electricity'], ['Udara / angin (air)', 'Panas', 'Makanan', 'Listrik'],
    'Balon terbang terbawa…', 'The balloons are moved by moving air (wind).', 'Balon-balon itu digerakkan oleh udara yang bergerak (angin).',
    { visual: pic('☁️🎈🎈🎈☁️<br><span style="font-size:15px">balloons floating in the sky</span>') });
  q(12, MA, 1, 'A very small part or a bit of something is called a ___', 'Bagian yang sangat kecil dari sesuatu disebut ___',
    ['particle', 'matter', 'material', 'substance'], ['partikel (particle)', 'materi (matter)', 'bahan (material)', 'zat (substance)'],
    'Semua zat tersusun dari bagian-bagian sangat kecil ini.', 'Everything is made of tiny particles.', 'Semua benda tersusun dari partikel yang sangat kecil.');
  q(13, LT, 1, 'Medicine that is used for asthma or breathing problems is ____', 'Obat yang dipakai untuk asma atau gangguan pernapasan adalah ____',
    ['inhalers', 'drip', 'creams', 'ointment'], ['inhaler (obat hirup)', 'infus (drip)', 'krim', 'salep'],
    'Obatnya dihirup lewat mulut.', 'An inhaler sends medicine straight into the lungs when you breathe in.', 'Inhaler mengirim obat langsung ke paru-paru saat kita menghirup.');
  q(14, LT, 1, 'The type of injection that stops us from getting some diseases is ___', 'Jenis suntikan yang mencegah kita terkena beberapa penyakit adalah ___',
    ['Vaccinations', 'Medicines', 'Vitamins', 'Germs'], ['Vaksinasi / imunisasi', 'Obat', 'Vitamin', 'Kuman'],
    'Diberikan sebelum sakit, untuk mencegah.', 'Vaccinations protect us from some infectious diseases before we get ill.', 'Vaksinasi melindungi kita dari beberapa penyakit menular sebelum kita sakit.');
  q(15, LT, 2, 'Study the table. Gita\'s result tells you about one of the skeleton\'s functions: skeletons ____', 'Perhatikan tabel. Hasil Gita menunjukkan salah satu fungsi kerangka, yaitu kerangka ____',
    ['help us grow', 'protect our organs', 'allow us to move', 'give us shape'], ['membantu kita tumbuh', 'melindungi organ', 'membuat kita bisa bergerak', 'memberi bentuk tubuh'],
    'Makin tua, kakinya makin panjang. Artinya tulang…', 'Older children have longer feet, so the table shows that bones grow as we grow.', 'Anak yang lebih tua kakinya lebih panjang, jadi tabel menunjukkan tulang ikut tumbuh.',
    { visual: FEET });
  q(16, MA, 2, 'Liquids take the shape of their container because ____', 'Zat cair mengikuti bentuk wadahnya karena ____',
    ['liquid particles can move past each other', 'liquid particles are tightly packed', 'liquids are lighter than solids', 'liquid particles expand'],
    ['partikel zat cair bisa bergeser melewati satu sama lain', 'partikel zat cair tersusun sangat rapat', 'zat cair lebih ringan dari zat padat', 'partikel zat cair memuai'],
    'Pikirkan gerak partikelnya.', 'Liquid particles are close together but can slide past each other, so a liquid flows into any shape.', 'Partikel zat cair berdekatan tapi bisa bergeser, jadi zat cair mengalir mengikuti bentuk wadah.');
  q(17, EN, 2, 'Which is an example of energy that can make an object move?', 'Mana contoh energi yang bisa membuat benda bergerak?',
    ['The ball can break the window when someone kicks it.', 'The coffee gets cold when you leave it on the table for one hour.', 'You hear music from the radio.', 'The lamp shines brightly.'],
    ['Bola bisa memecahkan jendela ketika ditendang.', 'Kopi menjadi dingin setelah ditaruh di meja satu jam.', 'Kamu mendengar musik dari radio.', 'Lampu menyala terang.'],
    'Cari yang ada benda BERGERAK.', 'The kick gives the ball movement energy, and the moving ball can break the window.', 'Tendangan memberi bola energi gerak, dan bola yang bergerak bisa memecahkan jendela.');
  q(18, LT, 1, 'Which animal in the pictures is a <b>vertebrate</b>?', 'Hewan mana pada gambar yang termasuk vertebrata (bertulang belakang)?',
    ['🐟 fish', '🪱 earthworm', '🦗 grasshopper', '🐌 slug'], ['🐟 ikan', '🪱 cacing tanah', '🦗 belalang', '🐌 siput tanpa cangkang (slug)'],
    'Vertebrata punya tulang belakang.', 'A fish has a backbone, so it is a vertebrate. Worms, insects and slugs are invertebrates.', 'Ikan punya tulang belakang, jadi vertebrata. Cacing, serangga, dan siput adalah invertebrata.');
  q(19, MA, 1, 'An example of a liquid turning into a solid is ______.', 'Contoh zat cair yang berubah menjadi zat padat adalah ______.',
    ['water freezing into ice', 'ice cream melting', 'chocolate melting in the sun', 'steam rising from boiling water'],
    ['air membeku menjadi es', 'es krim meleleh', 'cokelat meleleh di bawah matahari', 'uap naik dari air mendidih'],
    'Cair → padat = membeku.', 'Freezing (solidifying) turns a liquid into a solid.', 'Membeku mengubah zat cair menjadi zat padat.');
  q(20, LT, 3, 'Study the picture. When we drop our arm, muscle A _____ and muscle B _____.', 'Perhatikan gambar. Ketika lengan diturunkan, otot A _____ dan otot B _____.',
    ['A relaxes; B contracts', 'A contracts; B relaxes', 'A drops; B lifts', 'A gets shorter; B drops'],
    ['A rileks; B berkontraksi', 'A berkontraksi; B rileks', 'A turun; B mengangkat', 'A memendek; B turun'],
    'A = otot depan (bisep), B = otot belakang (trisep). Lengan turun ditarik oleh otot belakang.', 'To straighten (drop) the arm, the back muscle B (triceps) contracts and the front muscle A (biceps) relaxes.', 'Untuk meluruskan (menurunkan) lengan, otot belakang B (trisep) berkontraksi dan otot depan A (bisep) rileks.',
    { visual: ARM });
  q(21, MA, 3, 'Grade 4 investigates which substances react to form rust. Their investigation is shown in the picture. Rust only formed in Jar 1. This happened because ____', 'Kelas 4 menyelidiki zat apa saja yang bereaksi membentuk karat. Karat hanya terbentuk di Toples 1. Mengapa?',
    ['water, air and wire wool react to form rust', 'air contains a mixture of gases', 'the wire wool was already rusting', 'the water mixed with rust'],
    ['air, udara, dan sabut besi bereaksi membentuk karat', 'udara berisi campuran gas', 'sabut besinya sudah berkarat', 'airnya tercampur karat'],
    'Hanya toples 1 yang punya air DAN udara.', 'Only Jar 1 has water and air together with the wire wool. Iron needs both water and air to rust.', 'Hanya toples 1 yang berisi air dan udara bersama sabut besi. Besi butuh air dan udara untuk berkarat.',
    { visual: JARS });
  q(22, EN, 2, 'Study the picture. Add a tiger to the food chain. The correct order of this food chain is ___', 'Perhatikan gambar. Tambahkan harimau ke rantai makanan. Urutan yang benar adalah ___',
    ['Grass → Deer → Bear → Tiger', 'Grass → Bear → Deer → Tiger', 'Tiger → Bear → Grass → Deer', 'Deer → Grass → Bear → Tiger'],
    ['Rumput → Rusa → Beruang → Harimau', 'Rumput → Beruang → Rusa → Harimau', 'Harimau → Beruang → Rumput → Rusa', 'Rusa → Rumput → Beruang → Harimau'],
    'Mulai dari produsen (rumput). Rusa makan rumput.', 'The chain starts with the producer: grass → deer (eats grass) → bear → tiger at the top.', 'Rantai dimulai dari produsen: rumput → rusa (makan rumput) → beruang → harimau di puncak.',
    { visual: pic('🌿 &nbsp; 🦌 &nbsp; 🐻<br><span style="font-size:15px">Grass &nbsp;·&nbsp; Deer &nbsp;·&nbsp; Bear</span>') });
  q(23, EN, 2, 'These are correct statements about energy <b>except</b> ____', 'Berikut pernyataan yang benar tentang energi, KECUALI ____',
    ['Energy can be created.', 'Everything has energy.', 'Living things need energy.', 'Energy cannot be destroyed.'],
    ['Energi bisa diciptakan.', 'Semua benda punya energi.', 'Makhluk hidup butuh energi.', 'Energi tidak bisa dimusnahkan.'],
    'Energi tidak bisa dibuat dan tidak bisa dimusnahkan.', 'Energy cannot be created or destroyed. It can only be transferred or changed.', 'Energi tidak bisa diciptakan atau dimusnahkan, hanya bisa dipindahkan atau diubah.');
  q(24, MA, 3, 'Read the conversation.<br>Marry: We can change the shape of solid materials easily!<br>Jamie: We cannot change the shape of a liquid.<br>Eugene: We can change the shape of a solid with a big pressure (force).<br>Kenzo: We cannot change the shape of a liquid by changing the container shape.<br>The student who gives the correct opinion is _____', 'Baca percakapannya. Siapa yang pendapatnya BENAR?',
    ['Eugene', 'Marry', 'Kenzo', 'Jamie'], ['Eugene', 'Marry', 'Kenzo', 'Jamie'],
    'Zat padat bentuknya tetap, kecuali diberi gaya besar. Zat cair mengikuti wadahnya.', 'A solid keeps its shape unless a big force is used, so Eugene is right. A liquid changes shape when you change the container.', 'Zat padat bentuknya tetap kecuali diberi gaya besar, jadi Eugene benar. Zat cair berubah bentuk jika wadahnya diganti.');
  q(25, LT, 2, 'The bones of your skeleton are different sizes and shapes because ____', 'Tulang-tulang kerangka punya ukuran dan bentuk yang berbeda karena ____',
    ['they do different jobs', 'they support our bodies', 'they allow us to move', 'they help us grow'],
    ['tugasnya berbeda-beda', 'menopang tubuh kita', 'membuat kita bisa bergerak', 'membantu kita tumbuh'],
    'Tengkorak, tulang rusuk, dan tulang paha bentuknya berbeda karena tugasnya…', 'Each bone has its own job (the skull protects, the femur supports), so they have different sizes and shapes.', 'Setiap tulang punya tugas sendiri (tengkorak melindungi, tulang paha menopang), jadi ukuran dan bentuknya berbeda.');

  window.EASE_PAPERS = window.EASE_PAPERS || {};
  window.EASE_PAPERS['science-2425'] = paper;
})();
