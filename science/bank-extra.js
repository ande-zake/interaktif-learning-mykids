/*
 * SCIENCE · BANK SOAL TAMBAHAN (latihan ekstra, gaya Cambridge Stage 4)
 * Ditambahkan ke bank yang sudah ada. Terjemahan Indonesia ditulis langsung di soal
 * (qId, optionsId, explainId, answerId, modelId, checklistId).
 * Muat sesudah <bahasan>.data.js dan <bahasan>.id.js.
 */
(function () {
  'use strict';
  var QB = window.TOPIC_QUESTIONS;
  if (!QB) return;
  function put(topic, list) { if (QB[topic]) list.forEach(function (q) { QB[topic].push(q); }); }
  function mcq(id, level, q, qId, options, optionsId, hint, explain, explainId, extra) {
    var o = { id: id, type: 'mcq', level: level, q: q, qId: qId, options: options, optionsId: optionsId, answer: options[0], hint: hint, explain: explain, explainId: explainId };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  function tf(id, level, q, qId, isTrue, hint, explain, explainId) {
    return { id: id, type: 'mcq', level: level, q: 'True or false? ' + q, qId: 'Benar atau salah? ' + qId,
      options: isTrue ? ['True', 'False'] : ['False', 'True'], optionsId: isTrue ? ['Benar', 'Salah'] : ['Salah', 'Benar'],
      answer: isTrue ? 'True' : 'False', keepOrder: true, hint: hint, explain: explain, explainId: explainId };
  }
  function short(id, level, q, qId, answer, answerId, hint, explain, explainId) {
    return { id: id, type: 'short', level: level, q: q, qId: qId, answer: answer, answerId: answerId, hint: hint, explain: explain, explainId: explainId };
  }
  function essay(id, q, qId, hint, model, modelId, checklist, checklistId, explain) {
    return { id: id, type: 'essay', level: 3, q: q, qId: qId, hint: hint, model: model, modelId: modelId, checklist: checklist, checklistId: checklistId, explain: explain };
  }

  /* =================================================================
     UNIT 1 · LIVING THINGS (skeletons, muscles, medicines & diseases)
     ================================================================= */
  put('science/living-things', [
    mcq('sx-lt-01', 1, 'Which bone protects your <b>brain</b>?', 'Tulang mana yang melindungi otak?',
      ['skull', 'ribs', 'spine', 'pelvis'], ['tengkorak (skull)', 'tulang rusuk (ribs)', 'tulang belakang (spine)', 'tulang panggul (pelvis)'],
      'Tulang ini ada di kepala.', 'The skull is a hard case around the brain.', 'Tengkorak (skull) adalah pelindung keras di sekeliling otak.'),
    mcq('sx-lt-02', 1, 'Which bones protect your <b>heart and lungs</b>?', 'Tulang mana yang melindungi jantung dan paru-paru?',
      ['ribs', 'skull', 'femur', 'finger bones'], ['tulang rusuk (ribs)', 'tengkorak (skull)', 'tulang paha (femur)', 'tulang jari'],
      'Tulang-tulang ini membentuk "sangkar" di dada.', 'The ribs make a cage that protects the heart and lungs.', 'Tulang rusuk membentuk sangkar yang melindungi jantung dan paru-paru.'),
    mcq('sx-lt-03', 2, 'What are the <b>three</b> jobs of the human skeleton?', 'Apa tiga fungsi kerangka manusia?',
      ['support, protection and movement', 'breathing, eating and sleeping', 'seeing, hearing and smelling', 'growing hair, nails and teeth'],
      ['menopang tubuh, melindungi organ, dan membantu gerak', 'bernapas, makan, dan tidur', 'melihat, mendengar, dan mencium', 'menumbuhkan rambut, kuku, dan gigi'],
      'Ingat 3 kata: support, protect, move.', 'The skeleton supports the body, protects organs and helps us move.', 'Kerangka menopang tubuh, melindungi organ, dan membantu kita bergerak.'),
    mcq('sx-lt-04', 2, 'Muscles move bones by…', 'Otot menggerakkan tulang dengan cara…',
      ['contracting (getting shorter) and pulling', 'pushing the bones away', 'growing longer and longer', 'making the bones bend'],
      ['berkontraksi (memendek) lalu menarik', 'mendorong tulang menjauh', 'terus memanjang', 'membuat tulangnya bengkok'],
      'Otot hanya bisa MENARIK, tidak bisa mendorong.', 'Muscles can only pull. They contract (get shorter) and pull on the bone.', 'Otot hanya bisa menarik. Otot berkontraksi (memendek) dan menarik tulang.'),
    mcq('sx-lt-05', 3, 'When you bend your arm, the biceps muscle…', 'Ketika kamu menekuk lengan, otot bisep…',
      ['contracts and the triceps relaxes', 'relaxes and the triceps contracts', 'and the triceps both relax', 'pushes the bone up'],
      ['berkontraksi dan otot trisep rileks', 'rileks dan otot trisep berkontraksi', 'dan trisep sama-sama rileks', 'mendorong tulang ke atas'],
      'Otot bekerja berpasangan: satu menarik, satu rileks.', 'Muscles work in pairs. To bend the arm, the biceps contracts and the triceps relaxes.', 'Otot bekerja berpasangan. Untuk menekuk lengan, bisep berkontraksi dan trisep rileks.'),
    mcq('sx-lt-06', 2, 'Which animal has an <b>exoskeleton</b> (a skeleton on the outside)?', 'Hewan mana yang punya kerangka luar (exoskeleton)?',
      ['beetle', 'dog', 'fish', 'frog'], ['kumbang', 'anjing', 'ikan', 'katak'],
      'Kerangka luar = cangkang keras di luar tubuh, seperti pada serangga.', 'Insects like beetles have a hard exoskeleton on the outside.', 'Serangga seperti kumbang punya kerangka luar yang keras.'),
    mcq('sx-lt-07', 2, 'Which animal has <b>no skeleton</b> at all?', 'Hewan mana yang tidak punya kerangka sama sekali?',
      ['earthworm', 'snake', 'crab', 'bird'], ['cacing tanah', 'ular', 'kepiting', 'burung'],
      'Hewan ini bertubuh lunak.', 'An earthworm has a soft body with no bones and no hard shell.', 'Cacing tanah bertubuh lunak, tanpa tulang dan tanpa cangkang keras.'),
    mcq('sx-lt-08', 2, 'A crab has an exoskeleton. How does it grow bigger?', 'Kepiting punya kerangka luar. Bagaimana kepiting bisa tumbuh lebih besar?',
      ['It sheds (moults) its old exoskeleton and grows a new one.', 'Its exoskeleton stretches like a balloon.', 'It never grows.', 'It grows bones inside.'],
      ['Ia melepas (berganti) kerangka luarnya lalu menumbuhkan yang baru.', 'Kerangka luarnya melar seperti balon.', 'Ia tidak pernah tumbuh.', 'Ia menumbuhkan tulang di dalam.'],
      'Kerangka luar tidak bisa ikut membesar.', 'An exoskeleton cannot grow, so the animal moults (sheds) it and makes a bigger one.', 'Kerangka luar tidak bisa membesar, jadi hewannya berganti kulit (moulting) dan membuat yang lebih besar.'),
    tf('sx-lt-09', 1, 'Vertebrates have a backbone.', 'Hewan vertebrata punya tulang belakang.', true,
      'Vertebra = ruas tulang belakang.', 'Vertebrates (fish, frogs, snakes, birds, mammals) all have a backbone.', 'Vertebrata (ikan, katak, ular, burung, mamalia) semuanya punya tulang belakang.'),
    tf('sx-lt-10', 2, 'Antibiotics can cure a cold.', 'Antibiotik bisa menyembuhkan pilek.', false,
      'Pilek disebabkan oleh virus.', 'A cold is caused by a virus. Antibiotics only work against bacteria.', 'Pilek disebabkan oleh virus. Antibiotik hanya bekerja melawan bakteri.'),
    mcq('sx-lt-11', 1, 'What is the best way to stop germs spreading?', 'Cara terbaik untuk mencegah kuman menyebar adalah…',
      ['wash your hands with soap', 'share a cup with friends', 'sneeze into your hands', 'eat without washing your hands'],
      ['mencuci tangan dengan sabun', 'berbagi gelas dengan teman', 'bersin ke telapak tangan', 'makan tanpa cuci tangan'],
      'Kuman menempel di tangan.', 'Washing your hands with soap removes germs.', 'Mencuci tangan dengan sabun menghilangkan kuman.'),
    mcq('sx-lt-12', 2, 'Why should you only take medicine that an adult or doctor gives you?', 'Mengapa kamu hanya boleh minum obat yang diberikan orang dewasa atau dokter?',
      ['The wrong medicine or too much can be harmful.', 'Medicine always tastes bad.', 'Medicine makes you taller.', 'Medicine is a kind of food.'],
      ['Obat yang salah atau terlalu banyak bisa berbahaya.', 'Obat selalu terasa tidak enak.', 'Obat membuatmu lebih tinggi.', 'Obat adalah sejenis makanan.'],
      'Obat bisa menolong, tapi juga bisa berbahaya.', 'Medicines can help us, but the wrong medicine or the wrong amount can make us ill.', 'Obat bisa menolong, tapi obat yang salah atau dosis yang salah bisa membuat kita sakit.'),
    mcq('sx-lt-13', 2, 'An <b>infectious</b> disease is a disease that…', 'Penyakit menular (infectious) adalah penyakit yang…',
      ['can pass from one person to another', 'you are born with', 'only animals get', 'is caused by eating too much'],
      ['bisa berpindah dari satu orang ke orang lain', 'dibawa sejak lahir', 'hanya dialami hewan', 'disebabkan terlalu banyak makan'],
      'Infectious = menular.', 'Infectious diseases are caused by germs and can spread from person to person.', 'Penyakit menular disebabkan kuman dan bisa menyebar dari orang ke orang.'),
    short('sx-lt-14', 2, 'The bones in your back are called the ________. (one word)', 'Tulang-tulang di punggungmu disebut ___ (spine/backbone). Tulis dalam bahasa Inggris.',
      ['spine', 'backbone', 'the spine', 'the backbone'], ['tulang belakang'],
      'Kata Inggrisnya: s _ _ _ e.', 'The spine (backbone) is made of many small bones called vertebrae.', 'Tulang belakang (spine) terdiri dari banyak tulang kecil yang disebut vertebra.'),
    short('sx-lt-15', 1, 'How many bones does an adult human have? (Write a number.)', 'Berapa banyak tulang pada orang dewasa? (Tulis angka.)',
      ['206'], [], 'Lebih dari 200.', 'An adult human skeleton has 206 bones.', 'Kerangka orang dewasa punya 206 tulang.'),
    essay('sx-lt-16', 'Explain why an animal with a skeleton inside (an endoskeleton) can grow without moulting, but a beetle cannot.',
      'Jelaskan mengapa hewan dengan kerangka dalam (endoskeleton) bisa tumbuh tanpa berganti kulit, tetapi kumbang tidak bisa.',
      'Bandingkan: tulang bisa tumbuh, cangkang luar tidak.',
      'An endoskeleton is made of bones that are alive and grow with the animal. A beetle has a hard exoskeleton on the outside that cannot grow, so it has to moult and grow a new, bigger one.',
      'Kerangka dalam terdiri dari tulang yang hidup dan tumbuh bersama hewannya. Kumbang punya kerangka luar keras yang tidak bisa tumbuh, jadi ia harus berganti kulit dan membuat yang baru yang lebih besar.',
      ['Bones in an endoskeleton grow with the animal', 'A beetle has an exoskeleton on the outside', 'The exoskeleton cannot grow', 'The beetle moults / makes a new exoskeleton'],
      ['Tulang kerangka dalam ikut tumbuh', 'Kumbang punya kerangka luar', 'Kerangka luar tidak bisa tumbuh', 'Kumbang berganti kulit / membuat kerangka luar baru'],
      'Kata kunci: endoskeleton, exoskeleton, grow, moult.')
  ]);

  /* =================================================================
     UNIT 2 · ENERGY
     ================================================================= */
  put('science/energy', [
    mcq('sx-en-01', 1, 'What is the main source of energy for living things on Earth?', 'Apa sumber energi utama bagi makhluk hidup di Bumi?',
      ['the Sun', 'the Moon', 'batteries', 'the wind'], ['Matahari', 'Bulan', 'baterai', 'angin'],
      'Tumbuhan memakai cahayanya untuk membuat makanan.', 'Plants use sunlight to make food, and animals eat plants. All this energy comes from the Sun.', 'Tumbuhan memakai cahaya matahari untuk membuat makanan, dan hewan memakan tumbuhan. Semua energi ini berasal dari Matahari.'),
    mcq('sx-en-02', 1, 'A torch changes stored energy in the battery into…', 'Senter mengubah energi tersimpan di baterai menjadi…',
      ['light (and some heat)', 'sound only', 'movement only', 'food'], ['cahaya (dan sedikit panas)', 'bunyi saja', 'gerak saja', 'makanan'],
      'Apa yang keluar dari senter?', 'Stored energy → electricity → light (and a little heat).', 'Energi tersimpan → listrik → cahaya (dan sedikit panas).'),
    mcq('sx-en-03', 2, 'A drum is hit. What energy change happens?', 'Sebuah drum dipukul. Perubahan energi apa yang terjadi?',
      ['movement → sound', 'light → heat', 'sound → light', 'heat → electricity'], ['gerak → bunyi', 'cahaya → panas', 'bunyi → cahaya', 'panas → listrik'],
      'Tangan bergerak, lalu terdengar…', 'Your moving hand hits the drum, and the drum makes a sound.', 'Tangan yang bergerak memukul drum, lalu drum mengeluarkan bunyi.'),
    mcq('sx-en-04', 2, 'Which object changes electricity into <b>movement</b>?', 'Benda mana yang mengubah listrik menjadi gerak?',
      ['an electric fan', 'a lamp', 'a radio', 'a heater'], ['kipas angin listrik', 'lampu', 'radio', 'pemanas'],
      'Benda ini punya baling-baling yang berputar.', 'A fan changes electricity into movement (and some sound).', 'Kipas angin mengubah listrik menjadi gerak (dan sedikit bunyi).'),
    mcq('sx-en-05', 2, 'Which object changes electricity mainly into <b>sound</b>?', 'Benda mana yang mengubah listrik terutama menjadi bunyi?',
      ['a loudspeaker', 'a kettle', 'a torch', 'a toaster'], ['pengeras suara', 'ketel listrik', 'senter', 'pemanggang roti'],
      'Benda ini dipakai untuk mendengarkan musik.', 'A loudspeaker changes electricity into sound.', 'Pengeras suara mengubah listrik menjadi bunyi.'),
    tf('sx-en-06', 1, 'Energy can be destroyed.', 'Energi bisa dimusnahkan.', false,
      'Energi hanya berpindah atau berubah bentuk.', 'Energy is never destroyed. It is transferred or changed into other forms.', 'Energi tidak pernah musnah. Energi dipindahkan atau berubah ke bentuk lain.'),
    tf('sx-en-07', 2, 'When you rub your hands together, they get warm.', 'Ketika kamu menggosok kedua tanganmu, tanganmu menjadi hangat.', true,
      'Coba lakukan sekarang!', 'Movement energy is changed into heat when you rub your hands.', 'Energi gerak berubah menjadi panas ketika kamu menggosok tangan.'),
    mcq('sx-en-08', 2, 'Why do we need to eat food?', 'Mengapa kita perlu makan?',
      ['Food gives us stored energy to move, grow and keep warm.', 'Food gives us light energy.', 'Food makes electricity in our body.', 'We do not need energy.'],
      ['Makanan memberi energi tersimpan untuk bergerak, tumbuh, dan menjaga tubuh hangat.', 'Makanan memberi kita energi cahaya.', 'Makanan membuat listrik di tubuh kita.', 'Kita tidak butuh energi.'],
      'Makanan = energi tersimpan.', 'Food contains stored energy that our body uses to move, grow and stay warm.', 'Makanan mengandung energi tersimpan yang dipakai tubuh untuk bergerak, tumbuh, dan tetap hangat.'),
    mcq('sx-en-09', 2, 'In the food chain <b>grass → zebra → lion</b>, which is the <b>producer</b>?', 'Pada rantai makanan rumput → zebra → singa, mana yang merupakan produsen?',
      ['grass', 'zebra', 'lion', 'the Sun'], ['rumput', 'zebra', 'singa', 'Matahari'],
      'Produsen membuat makanannya sendiri dari cahaya matahari.', 'Grass is the producer: it makes its own food using energy from the Sun.', 'Rumput adalah produsen: ia membuat makanannya sendiri memakai energi Matahari.'),
    mcq('sx-en-10', 2, 'In a food chain, what do the arrows show?', 'Pada rantai makanan, apa arti tanda panah?',
      ['the direction the energy goes', 'which animal is biggest', 'where the animals live', 'which animal is fastest'],
      ['arah energi berpindah', 'hewan mana yang paling besar', 'tempat tinggal hewan', 'hewan mana yang paling cepat'],
      'Panah menunjuk ke yang memakan.', 'The arrows show the direction of energy: from the food to the animal that eats it.', 'Panah menunjukkan arah energi: dari makanan ke hewan yang memakannya.'),
    mcq('sx-en-11', 3, 'A lamp gets hot when it is on. What does this tell us?', 'Lampu menjadi panas saat menyala. Apa artinya?',
      ['Some energy is changed into heat, which is not useful for a lamp.', 'The lamp is making more energy.', 'The lamp is broken.', 'Heat is the useful energy of a lamp.'],
      ['Sebagian energi berubah menjadi panas, yang tidak berguna untuk lampu.', 'Lampu sedang membuat energi tambahan.', 'Lampu itu rusak.', 'Panas adalah energi yang berguna dari lampu.'],
      'Lampu dibuat untuk menghasilkan cahaya.', 'A lamp is for light. Some energy is "wasted" as heat that goes to the surroundings.', 'Lampu dibuat untuk cahaya. Sebagian energi "terbuang" sebagai panas ke sekitar.'),
    mcq('sx-en-12', 2, 'A ball is at the top of a slide. What happens to its energy when it rolls down?', 'Sebuah bola ada di puncak perosotan. Apa yang terjadi pada energinya ketika menggelinding turun?',
      ['Stored energy changes into movement energy.', 'Movement energy changes into light.', 'It loses all its energy at the top.', 'It makes electricity.'],
      ['Energi tersimpan berubah menjadi energi gerak.', 'Energi gerak berubah menjadi cahaya.', 'Semua energinya hilang di puncak.', 'Bola itu membuat listrik.'],
      'Di tempat tinggi, benda menyimpan energi.', 'High up, the ball has stored energy. As it rolls down, this changes into movement energy.', 'Di tempat tinggi bola punya energi tersimpan. Saat menggelinding turun, energi itu berubah menjadi energi gerak.'),
    short('sx-en-13', 1, 'Complete: Energy cannot be made or destroyed. It can only be ________ or changed.', 'Lengkapi: Energi tidak bisa dibuat atau dimusnahkan. Energi hanya bisa ___ (transferred) atau diubah.',
      ['transferred', 'moved', 'passed on'], ['dipindahkan', 'berpindah'],
      'Kata kunci Unit 2: t _ _ _ _ _ _ _ _ _ d.', 'Energy can only be transferred or changed.', 'Energi hanya bisa dipindahkan (transferred) atau diubah.'),
    short('sx-en-14', 2, 'Which energy do we feel coming from a fire? (one word)', 'Energi apa yang kita rasakan dari api? (satu kata, bahasa Inggris: heat)',
      ['heat', 'thermal'], ['panas'], 'Bukan dilihat, tapi dirasakan kulit.', 'We feel heat from a fire.', 'Kita merasakan panas dari api.'),
    mcq('sx-en-15', 3, 'Which is the correct food chain?', 'Mana rantai makanan yang benar?',
      ['leaf → caterpillar → bird', 'bird → caterpillar → leaf', 'caterpillar → leaf → bird', 'leaf → bird → caterpillar'],
      ['daun → ulat → burung', 'burung → ulat → daun', 'ulat → daun → burung', 'daun → burung → ulat'],
      'Mulai dari produsen (tumbuhan). Panah menunjuk ke pemakannya.', 'Start with the plant (producer). The caterpillar eats the leaf and the bird eats the caterpillar.', 'Mulai dari tumbuhan (produsen). Ulat memakan daun, lalu burung memakan ulat.'),
    essay('sx-en-16', 'A girl rides her bicycle. Describe the energy changes from the food she ate to the bicycle moving.',
      'Seorang anak naik sepeda. Jelaskan perubahan energi dari makanan yang ia makan sampai sepeda bergerak.',
      'Makanan → tubuh → otot → pedal → roda.',
      'Her food has stored energy. Her body uses this energy in her muscles, which move her legs. Her legs push the pedals, so the energy is transferred to the bicycle as movement. Some energy is also changed to heat and sound.',
      'Makanannya punya energi tersimpan. Tubuhnya memakai energi ini di otot, yang menggerakkan kakinya. Kakinya mengayuh pedal sehingga energi dipindahkan ke sepeda sebagai gerak. Sebagian energi juga berubah menjadi panas dan bunyi.',
      ['Food has stored energy', 'Muscles use the energy to move her legs', 'Energy is transferred to the bicycle as movement', 'Some energy becomes heat / sound'],
      ['Makanan punya energi tersimpan', 'Otot memakai energi untuk menggerakkan kaki', 'Energi berpindah ke sepeda sebagai gerak', 'Sebagian energi menjadi panas / bunyi'],
      'Kata kunci: stored energy, muscles, movement, transferred.')
  ]);

  /* =================================================================
     UNIT 3 · MATERIALS
     ================================================================= */
  put('science/materials', [
    mcq('sx-ma-01', 1, 'Which of these is a <b>liquid</b>?', 'Mana yang merupakan zat cair (liquid)?',
      ['milk', 'ice', 'a stone', 'steam'], ['susu', 'es', 'batu', 'uap air'],
      'Zat cair bisa dituang dan mengikuti bentuk wadahnya.', 'Milk can be poured and takes the shape of its container, so it is a liquid.', 'Susu bisa dituang dan mengikuti bentuk wadahnya, jadi termasuk zat cair.'),
    mcq('sx-ma-02', 1, 'Which of these is a <b>solid</b>?', 'Mana yang merupakan zat padat (solid)?',
      ['a wooden spoon', 'orange juice', 'water', 'air'], ['sendok kayu', 'jus jeruk', 'air', 'udara'],
      'Zat padat punya bentuk tetap.', 'A wooden spoon keeps its own shape, so it is a solid.', 'Sendok kayu punya bentuk tetap, jadi termasuk zat padat.'),
    mcq('sx-ma-03', 2, 'How are the particles arranged in a <b>solid</b>?', 'Bagaimana susunan partikel pada zat padat?',
      ['close together in a regular pattern, only vibrating', 'far apart and moving very fast', 'close together but sliding past each other', 'there are no particles'],
      ['rapat dan teratur, hanya bergetar di tempat', 'berjauhan dan bergerak sangat cepat', 'rapat tetapi bisa bergeser satu sama lain', 'tidak ada partikel'],
      'Zat padat bentuknya tetap karena partikelnya terkunci.', 'In a solid, particles are packed closely in a pattern and can only vibrate.', 'Pada zat padat, partikel tersusun rapat dan teratur, dan hanya bisa bergetar.'),
    mcq('sx-ma-04', 2, 'Why can a liquid be poured?', 'Mengapa zat cair bisa dituang?',
      ['Its particles can slide past each other.', 'Its particles are stuck in one place.', 'It has no particles.', 'Its particles are very big.'],
      ['Partikelnya bisa bergeser satu sama lain.', 'Partikelnya terkunci di satu tempat.', 'Zat cair tidak punya partikel.', 'Partikelnya sangat besar.'],
      'Pikirkan gerak partikelnya.', 'The particles in a liquid are close together but can move and slide past each other, so a liquid flows.', 'Partikel zat cair berdekatan tetapi bisa bergerak dan bergeser, jadi zat cair bisa mengalir.'),
    mcq('sx-ma-05', 2, 'What do we call it when a solid changes into a liquid?', 'Apa nama perubahan dari zat padat menjadi zat cair?',
      ['melting', 'solidifying', 'freezing', 'boiling'], ['mencair (melting)', 'membeku (solidifying)', 'membeku (freezing)', 'mendidih (boiling)'],
      'Es krim di bawah sinar matahari…', 'Solid → liquid is called melting.', 'Padat → cair disebut mencair (melting).'),
    mcq('sx-ma-06', 2, 'What do we call it when a liquid changes into a solid?', 'Apa nama perubahan dari zat cair menjadi zat padat?',
      ['solidifying (freezing)', 'melting', 'dissolving', 'burning'], ['membeku (solidifying / freezing)', 'mencair (melting)', 'melarut (dissolving)', 'terbakar (burning)'],
      'Air di dalam freezer berubah menjadi…', 'Liquid → solid is called solidifying or freezing.', 'Cair → padat disebut membeku (solidifying / freezing).'),
    short('sx-ma-07', 2, 'At what temperature does pure water freeze? (°C)', 'Pada suhu berapa air murni membeku? (°C)',
      ['0', '0 °c', '0°c', 'zero', '0 degrees'], ['nol', '0 derajat'],
      'Titik beku air.', 'Pure water freezes (and ice melts) at 0 °C.', 'Air murni membeku (dan es mencair) pada 0 °C.'),
    short('sx-ma-08', 2, 'At what temperature does pure water boil? (°C)', 'Pada suhu berapa air murni mendidih? (°C)',
      ['100', '100 °c', '100°c', '100 degrees'], ['100 derajat'],
      'Titik didih air.', 'Pure water boils at 100 °C.', 'Air murni mendidih pada 100 °C.'),
    tf('sx-ma-09', 2, 'Melting chocolate is a reversible change.', 'Melelehkan cokelat adalah perubahan yang bisa dibalik (reversible).', true,
      'Apakah cokelat cair bisa menjadi padat lagi?', 'Melted chocolate can be cooled and become solid again, so melting is reversible.', 'Cokelat cair bisa didinginkan dan menjadi padat lagi, jadi mencair bisa dibalik.'),
    tf('sx-ma-10', 2, 'Baking a cake is a reversible change.', 'Memanggang kue adalah perubahan yang bisa dibalik (reversible).', false,
      'Bisakah kue kembali menjadi telur dan tepung?', 'Baking makes new substances. You cannot get the eggs and flour back, so it is not reversible.', 'Memanggang membuat zat baru. Telur dan tepungnya tidak bisa kembali, jadi tidak bisa dibalik.'),
    mcq('sx-ma-11', 3, 'Which is a sign that a <b>chemical reaction</b> has happened?', 'Mana tanda bahwa telah terjadi reaksi kimia?',
      ['bubbles of gas and a new substance are made', 'ice melts into water', 'sand is poured into a bucket', 'paper is folded'],
      ['muncul gelembung gas dan terbentuk zat baru', 'es mencair menjadi air', 'pasir dituang ke ember', 'kertas dilipat'],
      'Reaksi kimia membuat zat baru.', 'In a chemical reaction a new substance is made. Bubbles of gas, a colour change or heat are signs.', 'Pada reaksi kimia terbentuk zat baru. Tanda-tandanya: gelembung gas, perubahan warna, atau panas.'),
    mcq('sx-ma-12', 2, 'Which of these is a chemical reaction?', 'Mana yang merupakan reaksi kimia?',
      ['wood burning', 'ice melting', 'water freezing', 'chocolate melting'], ['kayu terbakar', 'es mencair', 'air membeku', 'cokelat meleleh'],
      'Mana yang menghasilkan zat baru (abu dan asap)?', 'Burning wood makes new substances (ash and smoke). It is a chemical reaction.', 'Kayu yang terbakar menghasilkan zat baru (abu dan asap). Itu reaksi kimia.'),
    mcq('sx-ma-13', 2, 'A metal spoon left in hot soup gets hot. Why?', 'Sendok logam yang dibiarkan di sup panas menjadi panas. Mengapa?',
      ['Metal is a good conductor of heat.', 'Metal is a good insulator.', 'The soup is cold.', 'Metal makes its own heat.'],
      ['Logam adalah penghantar panas yang baik.', 'Logam adalah penyekat panas yang baik.', 'Supnya dingin.', 'Logam menghasilkan panas sendiri.'],
      'Logam mudah dilewati panas.', 'Metals are good conductors: heat moves through them easily.', 'Logam adalah konduktor yang baik: panas mudah mengalir melaluinya.'),
    mcq('sx-ma-14', 2, 'Which material is best for a window?', 'Bahan mana yang paling baik untuk jendela?',
      ['glass, because it is transparent', 'wood, because it is strong', 'cotton, because it is soft', 'rubber, because it is stretchy'],
      ['kaca, karena tembus pandang', 'kayu, karena kuat', 'kapas, karena lembut', 'karet, karena lentur'],
      'Kita harus bisa melihat ke luar.', 'A window must let light through, so glass (transparent) is best.', 'Jendela harus bisa dilewati cahaya, jadi kaca (tembus pandang) paling cocok.'),
    mcq('sx-ma-15', 3, 'A puddle disappears on a sunny day. Where does the water go?', 'Genangan air hilang pada hari yang cerah. Ke mana airnya pergi?',
      ['It evaporates and becomes water vapour in the air.', 'It melts into the ground.', 'It freezes.', 'It turns into sand.'],
      ['Menguap dan menjadi uap air di udara.', 'Mencair ke dalam tanah.', 'Membeku.', 'Berubah menjadi pasir.'],
      'Panas matahari mengubah air menjadi gas.', 'The Sun warms the water and it evaporates into water vapour (a gas).', 'Panas matahari menghangatkan air sehingga menguap menjadi uap air (gas).'),
    essay('sx-ma-16', 'Explain the difference between <b>melting</b> ice and <b>burning</b> paper. Use the words reversible and new substance.',
      'Jelaskan perbedaan antara es yang mencair dan kertas yang terbakar. Gunakan kata reversible dan new substance.',
      'Bisa dikembalikan atau tidak? Ada zat baru atau tidak?',
      'Melting ice is a reversible change: the water can be frozen back into ice and no new substance is made. Burning paper is a chemical reaction: it makes new substances like ash and smoke, and it cannot be changed back.',
      'Es yang mencair adalah perubahan yang bisa dibalik: airnya bisa dibekukan lagi menjadi es dan tidak ada zat baru. Kertas yang terbakar adalah reaksi kimia: terbentuk zat baru seperti abu dan asap, dan tidak bisa dikembalikan.',
      ['Melting is reversible', 'No new substance when ice melts', 'Burning makes new substances (ash, smoke)', 'Burning cannot be reversed'],
      ['Mencair bisa dibalik', 'Tidak ada zat baru saat es mencair', 'Terbakar membuat zat baru (abu, asap)', 'Terbakar tidak bisa dibalik'],
      'Kata kunci: reversible, new substance, chemical reaction.')
  ]);
})();
