/*
 * SCIENCE · WORKSHEET "Materials, Changes and Energy" (50 soal + tantangan)
 * Bagian A–D → bahasan Materials, bagian E → bahasan Energy.
 * Pilihan ganda & benar/salah tetap; isian singkat menerima beberapa jawaban;
 * soal "jelaskan" menjadi uraian dengan contoh jawaban + checklist.
 * Muat sesudah science/*.data.js.
 */
(function () {
  'use strict';
  var QB = window.TOPIC_QUESTIONS;
  if (!QB) return;
  var MA = 'science/materials', EN = 'science/energy';
  function id(n) { return 'ws2-sc-' + (n < 10 ? '0' : '') + n; }
  function put(t, o) { o.worksheet = 'Materials, Changes and Energy'; if (QB[t]) QB[t].push(o); }
  function mcq(n, t, lv, q, qId, opts, optsId, hint, ex, exId) {
    put(t, { id: id(n), type: 'mcq', level: lv, q: q, qId: qId, options: opts, optionsId: optsId, answer: opts[0], hint: hint, explain: ex, explainId: exId });
  }
  function tf(n, t, lv, q, qId, yes, hint, ex, exId) {
    put(t, { id: id(n), type: 'mcq', level: lv, q: 'True or false? ' + q, qId: 'Benar atau salah? ' + qId, keepOrder: true,
      options: yes ? ['True', 'False'] : ['False', 'True'], optionsId: yes ? ['Benar', 'Salah'] : ['Salah', 'Benar'], answer: yes ? 'True' : 'False',
      hint: hint, explain: ex, explainId: exId });
  }
  function sa(n, t, lv, q, qId, ans, ansId, hint, ex, exId) {
    put(t, { id: id(n), type: 'short', level: lv, q: q, qId: qId, answer: ans, answerId: ansId, hint: hint, explain: ex, explainId: exId });
  }
  function es(n, t, q, qId, hint, model, modelId, cl, clId) {
    put(t, { id: id(n), type: 'essay', level: 3, q: q, qId: qId, hint: hint, model: model, modelId: modelId, checklist: cl, checklistId: clId, explain: 'Cek jawabanmu dengan contoh dan checklist.' });
  }

  /* ---------- A. Materials and Substances ---------- */
  mcq(1, MA, 1, 'Which of these is a <b>material</b>?', 'Mana yang merupakan bahan (material)?', ['Wood', 'Chair', 'Table', 'Spoon'], ['Kayu', 'Kursi', 'Meja', 'Sendok'],
    'Bahan = sesuatu untuk MEMBUAT benda.', 'Wood is a material. A chair, table and spoon are objects made from materials.', 'Kayu adalah bahan. Kursi, meja, dan sendok adalah benda yang dibuat dari bahan.');
  mcq(2, MA, 1, 'A substance is best described as…', 'Zat (substance) paling tepat dijelaskan sebagai…',
    ['the material that something is made from', 'something that has a name only', 'a type of energy', 'a tool'], ['bahan penyusun sesuatu', 'sesuatu yang hanya punya nama', 'sejenis energi', 'alat'],
    'Zat = "isi" penyusun suatu benda.', 'A substance is the material that something is made from, e.g. water, iron, salt.', 'Zat adalah bahan penyusun sesuatu, misalnya air, besi, garam.');
  mcq(3, MA, 1, 'Which object is usually made from glass?', 'Benda mana yang biasanya terbuat dari kaca?', ['Window', 'T-shirt', 'Rubber ball', 'Wooden ruler'], ['Jendela', 'Kaos', 'Bola karet', 'Penggaris kayu'],
    'Tembus pandang.', 'Windows are usually made of glass because it is transparent.', 'Jendela biasanya dari kaca karena kaca tembus pandang.');
  sa(4, MA, 1, 'Write one material that is <b>waterproof</b>.', 'Tulis satu bahan yang tahan air (waterproof).',
    ['plastic', 'rubber', 'glass', 'metal', 'steel', 'iron', 'aluminium', 'aluminum', 'wax', 'vinyl', 'nylon', 'ceramic', 'porcelain', 'stone', 'gold', 'silver', 'copper'],
    ['plastik', 'karet', 'kaca', 'logam', 'besi', 'baja', 'lilin', 'keramik', 'batu'],
    'Bahan yang tidak menyerap air, misalnya bahan jas hujan atau sepatu bot.', 'Plastic, rubber, glass and metal are waterproof: water cannot soak through them.', 'Plastik, karet, kaca, dan logam tahan air: air tidak bisa meresap.');
  mcq(5, MA, 2, 'Which material is a good <b>electrical conductor</b>?', 'Bahan mana yang merupakan penghantar listrik yang baik?', ['Copper', 'Plastic', 'Rubber', 'Wood'], ['Tembaga', 'Plastik', 'Karet', 'Kayu'],
    'Kabel listrik bagian dalamnya terbuat dari logam ini.', 'Copper is a metal. Metals let electricity flow through them.', 'Tembaga adalah logam. Logam bisa dilewati arus listrik.');
  es(6, MA, 'Name one object that can be made from more than one material. Say which materials.', 'Sebutkan satu benda yang terbuat dari lebih dari satu bahan. Sebutkan bahan-bahannya.',
    'Contoh: pensil, sepeda, sepatu, gunting.', 'A pencil is made of wood, graphite and sometimes rubber and metal at the end.', 'Pensil terbuat dari kayu, grafit, dan kadang karet serta logam di ujungnya.',
    ['Names one object', 'Names at least two materials it is made from'], ['Menyebut satu benda', 'Menyebut minimal dua bahan penyusunnya']);
  tf(7, MA, 1, 'All materials have exactly the same properties.', 'Semua bahan punya sifat yang persis sama.', false,
    'Bandingkan kaca dan karet.', 'Materials have different properties, e.g. glass is transparent, rubber is stretchy.', 'Setiap bahan punya sifat berbeda, misalnya kaca tembus pandang, karet lentur.');
  es(8, MA, 'Why is glass often used to make windows?', 'Mengapa kaca sering dipakai untuk membuat jendela?',
    'Pikirkan sifat kaca: bisa dilihat tembus?', 'Glass is transparent, so light comes in and we can see through it. It is also waterproof and keeps out wind and rain.',
    'Kaca tembus pandang, jadi cahaya bisa masuk dan kita bisa melihat ke luar. Kaca juga tahan air dan menahan angin serta hujan.',
    ['Glass is transparent / lets light through', 'We can see through it', 'It is waterproof / keeps out rain'], ['Kaca tembus pandang / cahaya bisa masuk', 'Kita bisa melihat ke luar', 'Tahan air / menahan hujan']);

  /* ---------- B. Physical Processes ---------- */
  tf(9, MA, 1, 'A physical process changes a material\'s shape or state but does not make a new substance.', 'Proses fisika mengubah bentuk atau wujud bahan tetapi tidak membuat zat baru.', true,
    'Contoh: es mencair masih tetap air.', 'Physical changes (cutting, melting, freezing) do not make new substances.', 'Perubahan fisika (memotong, mencair, membeku) tidak membuat zat baru.');
  mcq(10, MA, 1, 'Which is an example of a <b>physical</b> change?', 'Mana contoh perubahan FISIKA?', ['Melting ice', 'Burning paper', 'Rusting iron', 'Cooking an egg'],
    ['Es mencair', 'Kertas terbakar', 'Besi berkarat', 'Memasak telur'], 'Mana yang bisa dikembalikan dan tidak membuat zat baru?',
    'Melting ice is physical: it is still water and can be frozen again.', 'Es mencair adalah perubahan fisika: tetap air dan bisa dibekukan lagi.');
  sa(11, MA, 1, 'What happens to ice when it melts? It turns into ________.', 'Apa yang terjadi pada es ketika mencair? Es berubah menjadi ___.',
    ['water', 'liquid water', 'liquid', 'a liquid'], ['air', 'air cair', 'cair', 'zat cair'], 'Padat → …', 'Ice (solid) melts and turns into liquid water.', 'Es (padat) mencair menjadi air (cair).');
  mcq(12, MA, 1, 'Cutting a piece of paper is a…', 'Memotong kertas adalah…', ['physical process', 'chemical process', 'rusting process', 'burning process'],
    ['proses fisika', 'proses kimia', 'proses berkarat', 'proses terbakar'], 'Potongan kertas tetap kertas.', 'Only the shape changes. The pieces are still paper, so it is a physical process.', 'Hanya bentuknya yang berubah. Potongannya tetap kertas, jadi proses fisika.');
  es(13, MA, 'Give one example of a physical process that happens in your home.', 'Berikan satu contoh proses fisika yang terjadi di rumahmu.',
    'Contoh: es batu mencair, air membeku di freezer, mentega meleleh, melipat baju.', 'Ice cubes melting in a drink. The ice becomes water but no new substance is made.', 'Es batu mencair di minuman. Es menjadi air tetapi tidak ada zat baru.',
    ['Gives a real example (melting, freezing, cutting, folding, dissolving…)', 'No new substance is made'], ['Memberi contoh nyata (mencair, membeku, memotong, melipat, melarut…)', 'Tidak ada zat baru yang terbentuk']);
  mcq(14, MA, 2, 'Is dissolving sugar in water usually a physical change or a chemical change?', 'Melarutkan gula dalam air biasanya perubahan fisika atau kimia?',
    ['a physical change', 'a chemical change'], ['perubahan fisika', 'perubahan kimia'], 'Jika airnya diuapkan, gulanya kembali.', 'It is physical: if the water evaporates, the sugar is left behind again.', 'Perubahan fisika: jika airnya menguap, gulanya tertinggal lagi.');
  tf(15, MA, 1, 'A physical change always creates a new substance.', 'Perubahan fisika selalu membuat zat baru.', false,
    'Ingat soal nomor 9.', 'Physical changes do NOT create new substances. Chemical changes do.', 'Perubahan fisika TIDAK membuat zat baru. Perubahan kimia yang membuat zat baru.');
  es(16, MA, 'Explain why melting chocolate is a physical change.', 'Jelaskan mengapa cokelat meleleh adalah perubahan fisika.',
    'Apakah masih cokelat? Bisa padat lagi?', 'Melting chocolate only changes it from solid to liquid. It is still chocolate, and it becomes solid again when it cools, so no new substance is made.',
    'Cokelat meleleh hanya berubah dari padat ke cair. Tetap cokelat, dan menjadi padat lagi saat dingin, jadi tidak ada zat baru.',
    ['It changes from solid to liquid (change of state)', 'It is still chocolate / no new substance', 'It can become solid again (reversible)'], ['Berubah dari padat ke cair (perubahan wujud)', 'Tetap cokelat / tidak ada zat baru', 'Bisa padat lagi (bisa dibalik)']);

  /* ---------- C. Chemical Processes and Rusting ---------- */
  mcq(17, MA, 1, 'A chemical process produces…', 'Proses kimia menghasilkan…', ['a new substance', 'only a new shape', 'a smaller object', 'no change'],
    ['zat baru', 'hanya bentuk baru', 'benda yang lebih kecil', 'tidak ada perubahan'], 'Kimia = ada yang BARU.', 'A chemical process makes a new substance.', 'Proses kimia membuat zat baru.');
  mcq(18, MA, 1, 'Which is an example of a <b>chemical</b> process?', 'Mana contoh proses KIMIA?', ['Burning wood', 'Tearing cloth', 'Freezing water', 'Crushing a can'],
    ['Kayu terbakar', 'Merobek kain', 'Air membeku', 'Meremukkan kaleng'], 'Mana yang menghasilkan abu dan asap?', 'Burning wood makes new substances: ash, smoke and gases.', 'Kayu terbakar menghasilkan zat baru: abu, asap, dan gas.');
  sa(19, MA, 2, 'Name one sign that a chemical process may have happened.', 'Sebutkan satu tanda bahwa proses kimia mungkin terjadi.',
    ['bubbles', 'gas', 'gas bubbles', 'bubbles of gas', 'colour change', 'color change', 'a colour change', 'a color change', 'change of colour', 'change in colour', 'heat', 'light', 'smell', 'a smell', 'new smell', 'smoke', 'fizzing', 'new substance', 'a new substance', 'temperature change', 'flame', 'fire'],
    ['gelembung', 'gelembung gas', 'gas', 'perubahan warna', 'warna berubah', 'panas', 'cahaya', 'bau', 'asap', 'zat baru', 'api'],
    'Contoh: gelembung, perubahan warna, bau, panas, cahaya.', 'Signs include bubbles of gas, a colour change, a new smell, heat or light.', 'Tandanya antara lain gelembung gas, perubahan warna, bau baru, panas, atau cahaya.');
  sa(20, MA, 1, 'When iron reacts with oxygen and water, it can form ________.', 'Ketika besi bereaksi dengan oksigen dan air, terbentuk ___.',
    ['rust', 'iron oxide'], ['karat'], 'Warnanya cokelat kemerahan.', 'Iron + oxygen + water → rust.', 'Besi + oksigen + air → karat.');
  mcq(21, MA, 2, 'Is cooking an egg a physical or a chemical process?', 'Memasak telur adalah proses fisika atau kimia?', ['chemical', 'physical'], ['kimia', 'fisika'],
    'Bisakah telur matang menjadi mentah lagi?', 'Cooking changes the egg into a new substance and cannot be reversed, so it is chemical.', 'Memasak mengubah telur menjadi zat baru dan tidak bisa dibalik, jadi proses kimia.');
  tf(22, MA, 3, 'Burning a candle involves both physical and chemical changes.', 'Lilin yang menyala melibatkan perubahan fisika DAN kimia.', true,
    'Lilinnya meleleh (fisika) dan sumbunya terbakar (kimia).', 'The wax melts (physical) and the wax burns in the flame (chemical).', 'Lilin meleleh (fisika) dan lilin terbakar di api (kimia).');
  es(23, MA, 'Why is burning paper difficult to reverse?', 'Mengapa kertas yang terbakar sulit dikembalikan?',
    'Apa yang tersisa setelah kertas terbakar?', 'Burning is a chemical change. The paper turns into new substances such as ash, smoke and gases, so we cannot get the paper back.',
    'Terbakar adalah perubahan kimia. Kertas berubah menjadi zat baru seperti abu, asap, dan gas, jadi kertasnya tidak bisa kembali.',
    ['It is a chemical change', 'New substances are made (ash, smoke, gas)', 'The paper cannot come back'], ['Perubahan kimia', 'Terbentuk zat baru (abu, asap, gas)', 'Kertasnya tidak bisa kembali']);
  es(24, MA, 'Write one difference between a physical process and a chemical process.', 'Tulis satu perbedaan antara proses fisika dan proses kimia.',
    'Kata kunci: new substance, reversible.', 'A physical process does not make a new substance and is often reversible. A chemical process makes a new substance and is usually not reversible.',
    'Proses fisika tidak membuat zat baru dan sering bisa dibalik. Proses kimia membuat zat baru dan biasanya tidak bisa dibalik.',
    ['Physical: no new substance', 'Chemical: makes a new substance', '(Bonus) physical is often reversible, chemical usually not'], ['Fisika: tidak ada zat baru', 'Kimia: membuat zat baru', '(Bonus) fisika sering bisa dibalik, kimia biasanya tidak']);

  /* ---------- D. Rusting, Melting and Solidifying ---------- */
  mcq(25, MA, 1, 'Rust commonly forms on objects made of…', 'Karat biasanya terbentuk pada benda dari…', ['iron or steel', 'plastic', 'glass', 'paper'], ['besi atau baja', 'plastik', 'kaca', 'kertas'],
    'Karat = reaksi pada besi.', 'Only iron (and steel, which contains iron) rusts.', 'Hanya besi (dan baja yang mengandung besi) yang berkarat.');
  sa(26, MA, 2, 'What <b>two</b> things are needed for iron to rust? (Write: ___ and ___)', 'Apa DUA hal yang dibutuhkan besi untuk berkarat? (Tulis: ___ dan ___)',
    ['water and air', 'air and water', 'water and oxygen', 'oxygen and water', 'moisture and air', 'air and moisture', 'water, air', 'air, water', 'water, oxygen', 'oxygen, water'],
    ['air dan udara', 'udara dan air', 'air dan oksigen', 'oksigen dan air'], 'Ingat percobaan toples karat.', 'Iron needs water and air (oxygen) to rust.', 'Besi butuh air dan udara (oksigen) untuk berkarat.');
  mcq(27, MA, 1, 'Which item is most likely to rust?', 'Benda mana yang paling mungkin berkarat?', ['Iron nail', 'Plastic spoon', 'Glass cup', 'Wooden block'], ['Paku besi', 'Sendok plastik', 'Gelas kaca', 'Balok kayu'],
    'Cari yang terbuat dari besi.', 'An iron nail can rust. Plastic, glass and wood do not rust.', 'Paku besi bisa berkarat. Plastik, kaca, dan kayu tidak berkarat.');
  es(28, MA, 'Give one way to help prevent an iron object from rusting.', 'Berikan satu cara mencegah benda besi berkarat.',
    'Jauhkan dari air atau udara.', 'Paint it, cover it with oil or grease, or keep it dry and indoors, so water and air cannot reach the iron.',
    'Cat, beri minyak/oli, atau simpan di tempat kering, agar air dan udara tidak menyentuh besinya.',
    ['Gives a way: paint / oil / grease / keep dry / plastic coating', 'Explains it keeps water or air away'], ['Menyebut cara: cat / minyak / oli / simpan kering / lapisan plastik', 'Menjelaskan agar air atau udara tidak menyentuh']);
  es(29, MA, 'Why might a bicycle left outside in the rain develop rust?', 'Mengapa sepeda yang dibiarkan di luar saat hujan bisa berkarat?',
    'Ada besi, air, dan udara…', 'The bicycle has parts made of iron or steel. Outside, the rain (water) and the air (oxygen) react with the iron and form rust.',
    'Sepeda punya bagian dari besi atau baja. Di luar, air hujan dan udara (oksigen) bereaksi dengan besi dan membentuk karat.',
    ['Bicycle parts are iron/steel', 'Rain gives water', 'Air gives oxygen', 'They react to form rust'], ['Bagian sepeda dari besi/baja', 'Hujan memberi air', 'Udara memberi oksigen', 'Bereaksi membentuk karat']);
  mcq(30, MA, 1, 'Melting happens when a solid changes into a…', 'Mencair terjadi ketika zat padat berubah menjadi…', ['liquid', 'gas', 'new solid', 'powder'], ['zat cair', 'gas', 'zat padat baru', 'serbuk'],
    'Es → air.', 'Melting: solid → liquid.', 'Mencair: padat → cair.');
  sa(31, MA, 1, 'What is the name of the process when a liquid changes into a solid?', 'Apa nama proses ketika zat cair berubah menjadi zat padat?',
    ['solidifying', 'freezing', 'solidification', 'solidify', 'freeze'], ['membeku', 'pembekuan'], 'Air → es.', 'Liquid → solid is called solidifying (freezing).', 'Cair → padat disebut membeku (solidifying / freezing).');
  sa(32, MA, 1, 'Water becomes ice when it ________.', 'Air menjadi es ketika ___.',
    ['freezes', 'solidifies', 'gets cold', 'is cooled', 'cools', 'cools down', 'is frozen', 'gets colder', 'reaches 0 °c', 'goes below 0 °c'], ['membeku', 'didinginkan', 'menjadi dingin'],
    'Di dalam freezer…', 'Water becomes ice when it freezes (cools to 0 °C).', 'Air menjadi es ketika membeku (didinginkan sampai 0 °C).');
  mcq(33, MA, 2, 'What happens to melted candle wax when it cools?', 'Apa yang terjadi pada lilin cair ketika dingin?', ['It becomes solid again.', 'It turns into a gas.', 'It becomes a new substance.', 'It disappears.'],
    ['Menjadi padat lagi.', 'Berubah menjadi gas.', 'Menjadi zat baru.', 'Menghilang.'], 'Kebalikan dari mencair.', 'When it cools, the liquid wax solidifies (becomes solid) again.', 'Saat dingin, lilin cair membeku (menjadi padat) lagi.');
  tf(34, MA, 1, 'Melting and solidifying are changes of state.', 'Mencair dan membeku adalah perubahan wujud.', true,
    'Wujud: padat, cair, gas.', 'They change a material between solid and liquid, so they are changes of state.', 'Keduanya mengubah wujud bahan antara padat dan cair, jadi perubahan wujud.');

  /* ---------- E. Energy Transfers and Energy Changes ---------- */
  sa(35, EN, 1, 'Energy is needed to make many things ________. (one word)', 'Energi dibutuhkan agar banyak hal bisa ___ (bergerak / terjadi). Tulis dalam bahasa Inggris.',
    ['move', 'work', 'happen', 'change', 'grow', 'go'], ['bergerak', 'bekerja', 'terjadi'], 'm _ _ e / w _ _ k / h _ _ _ _ n', 'Energy is needed to make things move, work, happen or change.', 'Energi dibutuhkan agar benda bergerak, bekerja, atau terjadi perubahan.');
  mcq(36, EN, 2, 'When an ice cube melts in a warm room, thermal energy moves from the…', 'Ketika es batu mencair di ruangan hangat, energi panas berpindah dari…',
    ['room to the ice', 'ice to the room', 'floor to the ceiling', 'cup to the table'], ['ruangan ke es', 'es ke ruangan', 'lantai ke langit-langit', 'gelas ke meja'],
    'Panas berpindah dari yang hangat ke yang dingin.', 'Heat always moves from the warmer thing (the room) to the colder thing (the ice).', 'Panas selalu berpindah dari yang lebih hangat (ruangan) ke yang lebih dingin (es).');
  sa(37, EN, 1, 'Name the main type of energy we receive from the Sun.', 'Sebutkan jenis energi utama yang kita terima dari Matahari.',
    ['light', 'light energy', 'heat', 'heat and light', 'light and heat', 'solar energy', 'solar', 'thermal', 'sunlight'], ['cahaya', 'panas', 'cahaya dan panas', 'energi cahaya'],
    'Kita bisa melihat dan merasakannya.', 'The Sun gives us light (and heat) energy.', 'Matahari memberi kita energi cahaya (dan panas).');
  sa(38, EN, 2, 'A battery in a torch transfers stored chemical energy mainly into ________ energy and ________ energy. (Write: ___ and ___)', 'Baterai senter mengubah energi kimia tersimpan terutama menjadi energi ___ dan ___.',
    ['light and heat', 'heat and light', 'electrical and light', 'light and electrical', 'electricity and light', 'light and electricity', 'light, heat', 'heat, light'],
    ['cahaya dan panas', 'panas dan cahaya', 'listrik dan cahaya'], 'Senter menyala terang dan sedikit hangat.', 'The battery\'s stored energy is changed (through electricity) into light and some heat.', 'Energi tersimpan di baterai diubah (lewat listrik) menjadi cahaya dan sedikit panas.');
  sa(39, EN, 1, 'When you switch on a lamp, electrical energy changes mainly into ________ energy and some ________ energy. (Write: ___ and ___)', 'Saat lampu dinyalakan, energi listrik terutama berubah menjadi energi ___ dan sedikit energi ___.',
    ['light and heat', 'light and thermal', 'light, heat'], ['cahaya dan panas'], 'Yang berguna dulu, lalu yang "terbuang".', 'Mainly light (useful) and some heat (wasted).', 'Terutama cahaya (berguna) dan sedikit panas (terbuang).');
  sa(40, EN, 2, 'What energy change happens when a speaker plays music? electrical → ________', 'Perubahan energi apa yang terjadi saat speaker memainkan musik? listrik → ___',
    ['sound', 'sound energy', 'electrical to sound', 'electrical energy to sound energy', 'electricity to sound'], ['bunyi', 'suara', 'energi bunyi'],
    'Kita mendengarnya.', 'A speaker changes electrical energy into sound energy.', 'Speaker mengubah energi listrik menjadi energi bunyi.');
  sa(41, EN, 1, 'A moving bicycle has ________ energy.', 'Sepeda yang bergerak punya energi ___.',
    ['movement', 'kinetic', 'motion', 'moving', 'movement energy', 'kinetic energy'], ['gerak', 'kinetik'], 'Sedang bergerak…', 'Anything that moves has movement (kinetic) energy.', 'Semua yang bergerak punya energi gerak (kinetik).');
  tf(42, EN, 1, 'Energy can be transferred from one object to another.', 'Energi bisa dipindahkan dari satu benda ke benda lain.', true,
    'Contoh: kaki menendang bola.', 'Yes. For example, a foot transfers energy to a ball when it kicks it.', 'Ya. Misalnya kaki memindahkan energi ke bola saat menendang.');
  es(43, EN, 'Give one example of energy being transferred by heating.', 'Berikan satu contoh energi yang berpindah melalui pemanasan.',
    'Contoh: memasak air di panci, tangan dihangatkan di dekat api, sendok di sup panas.', 'A pan on the stove: heat moves from the flame to the pan and then to the water, so the water gets hot.',
    'Panci di atas kompor: panas berpindah dari api ke panci lalu ke air, sehingga air menjadi panas.',
    ['Gives a real example', 'Says heat moves from the hotter thing to the colder thing'], ['Memberi contoh nyata', 'Menyebut panas berpindah dari yang panas ke yang lebih dingin']);
  sa(44, EN, 2, 'In a battery-powered toy car, what is the original stored form of energy in the battery?', 'Pada mobil mainan bertenaga baterai, apa bentuk energi tersimpan awal di dalam baterai?',
    ['chemical', 'chemical energy', 'stored chemical energy', 'stored energy', 'chemical potential energy'], ['kimia', 'energi kimia', 'energi tersimpan'],
    'Baterai menyimpan energi dalam bentuk zat kimia.', 'A battery stores chemical energy.', 'Baterai menyimpan energi kimia.');
  mcq(45, EN, 3, 'What happens to the temperature of ice as it gains thermal energy and begins to melt?', 'Apa yang terjadi pada suhu es saat menerima panas dan mulai mencair?',
    ['It rises to 0 °C and stays at 0 °C while it melts.', 'It goes down.', 'It goes up to 100 °C.', 'It changes to −10 °C.'],
    ['Naik sampai 0 °C dan tetap 0 °C selama mencair.', 'Turun.', 'Naik sampai 100 °C.', 'Berubah menjadi −10 °C.'],
    'Es mencair pada 0 °C.', 'The ice warms up to 0 °C. While it is melting, the temperature stays at 0 °C.', 'Es menghangat sampai 0 °C. Selama mencair, suhunya tetap 0 °C.');
  sa(46, EN, 1, 'Name one device that changes electrical energy into movement.', 'Sebutkan satu alat yang mengubah energi listrik menjadi gerak.',
    ['fan', 'electric fan', 'a fan', 'motor', 'electric motor', 'blender', 'washing machine', 'toy car', 'drill', 'mixer', 'hair dryer', 'vacuum cleaner', 'train', 'electric car', 'lift', 'elevator', 'escalator'],
    ['kipas', 'kipas angin', 'motor', 'blender', 'mesin cuci', 'mobil mainan', 'bor', 'mixer', 'pengering rambut', 'penyedot debu', 'kereta listrik', 'lift'],
    'Alat yang berputar atau bergerak saat dicolokkan.', 'For example, an electric fan or a motor.', 'Misalnya kipas angin atau motor listrik.');
  sa(47, EN, 1, 'When you rub your hands together, movement energy is transferred into ________ energy.', 'Saat menggosok kedua tangan, energi gerak berubah menjadi energi ___.',
    ['heat', 'thermal', 'heat energy', 'thermal energy'], ['panas'], 'Tanganmu terasa hangat.', 'Movement energy changes into heat energy.', 'Energi gerak berubah menjadi energi panas.');
  es(48, EN, 'Give one example of energy changing from light energy into another form.', 'Berikan satu contoh energi cahaya yang berubah menjadi bentuk lain.',
    'Contoh: panel surya, tumbuhan, sinar matahari menghangatkan kulit.', 'A solar panel changes light energy into electrical energy. (Or: plants change light into stored energy in food.)',
    'Panel surya mengubah energi cahaya menjadi listrik. (Atau: tumbuhan mengubah cahaya menjadi energi tersimpan di makanan.)',
    ['Names a real example (solar panel, plant, sunlight warming things…)', 'Says what light changes into (electricity / stored energy / heat)'], ['Menyebut contoh nyata (panel surya, tumbuhan, sinar matahari menghangatkan…)', 'Menyebut cahaya berubah menjadi apa (listrik / energi tersimpan / panas)']);
  es(49, EN, 'Why does a warm drink become cooler when left on a table?', 'Mengapa minuman hangat menjadi lebih dingin jika dibiarkan di meja?',
    'Panas berpindah ke mana?', 'Heat energy moves from the warm drink to the cooler surroundings (the air, the cup and the table), so the drink loses heat and cools down.',
    'Energi panas berpindah dari minuman hangat ke lingkungan sekitar yang lebih dingin (udara, gelas, meja), jadi minuman kehilangan panas dan mendingin.',
    ['Heat moves from the drink to the surroundings', 'From warmer to cooler', 'The drink loses energy and cools'], ['Panas berpindah dari minuman ke sekitar', 'Dari yang hangat ke yang dingin', 'Minuman kehilangan energi dan mendingin']);
  es(50, EN, 'Describe one energy transfer or energy change that happens when you ride a bicycle.', 'Jelaskan satu perpindahan atau perubahan energi saat kamu naik sepeda.',
    'Makanan → otot → pedal → roda.', 'Stored energy from my food is used by my muscles to push the pedals, and it changes into movement energy of the bicycle. Some energy becomes heat and sound.',
    'Energi tersimpan dari makanan dipakai otot untuk mengayuh pedal dan berubah menjadi energi gerak sepeda. Sebagian energi menjadi panas dan bunyi.',
    ['Stored energy from food', 'Muscles push the pedals', 'Changes into movement energy', '(Bonus) some heat / sound'], ['Energi tersimpan dari makanan', 'Otot mengayuh pedal', 'Berubah menjadi energi gerak', '(Bonus) sebagian panas / bunyi']);
  es(51, MA, '<b>Challenge:</b> Choose one everyday object. Describe the material it is made from, one change it might undergo, and an energy transfer or change involved in using it.',
    'Tantangan: Pilih satu benda sehari-hari. Jelaskan bahannya, satu perubahan yang bisa dialaminya, dan perpindahan atau perubahan energi saat dipakai.',
    'Contoh: lilin, sepeda, panci, senter.', 'A candle is made of wax. When it is lit, the wax melts (physical change) and burns (chemical change). The stored energy in the wax changes into light and heat.',
    'Lilin terbuat dari lilin (wax). Saat dinyalakan, lilin meleleh (perubahan fisika) dan terbakar (perubahan kimia). Energi tersimpan di lilin berubah menjadi cahaya dan panas.',
    ['Names the material', 'Describes one change (physical or chemical)', 'Describes an energy transfer or change'], ['Menyebut bahannya', 'Menjelaskan satu perubahan (fisika atau kimia)', 'Menjelaskan perpindahan atau perubahan energi']);
})();
