/*
 * ENGLISH · READING COMPREHENSION (EASE 1, 5 soal)
 * Teks asli (ditulis untuk aplikasi ini) mengikuti tema kisi-kisi:
 * inspirational sports player · planets and orbits · an eco-house · how chocolate is made · how to create a superhero
 */
window.READING = {
  runner: {
    title: 'Running Against the Wind',
    html: '<h3>Running Against the Wind</h3>' +
      '<p>Maya lived in a small village at the bottom of a mountain. Every morning, before the sun came up, she ran along the dusty road to school. The road was long and steep, and the wind was often very strong.</p>' +
      '<p>One day, a coach from the city saw Maya running. "You are very fast," he said. "Would you like to train with my team?" Maya was nervous, but she said yes.</p>' +
      '<p>Training was hard. Some days Maya was tired and her legs hurt, but she never gave up. Two years later, she won the national 800-metre race.</p>' +
      '<p>Today Maya is a famous athlete. She often visits schools to talk to children. "Practise every day and believe in yourself," she tells them.</p>'
  },
  planets: {
    title: 'Our Solar System',
    html: '<h3>Our Solar System</h3>' +
      '<p>The Sun is at the centre of our solar system. Eight planets travel around it. The path that a planet takes around the Sun is called an <b>orbit</b>.</p>' +
      '<p>Mercury is the closest planet to the Sun. It takes only 88 days to orbit the Sun. Earth takes 365 days, which is one year. Neptune is the furthest planet, and it takes about 165 years!</p>' +
      '<p>Jupiter is the biggest planet. It is so big that more than 1,000 Earths could fit inside it. Many planets also have moons. Earth has one moon, but Jupiter has more than 90.</p>'
  },
  ecohouse: {
    title: 'The Eco-House',
    html: '<h3>The Eco-House</h3>' +
      '<p>An eco-house is a home that is kind to the planet. It is designed to use less energy and less water.</p>' +
      '<p>Most eco-houses have solar panels on the roof. The panels use sunlight to make electricity. Rainwater is collected in a big tank, so it can be used to water the garden and flush the toilet.</p>' +
      '<p>Some eco-houses have grass and plants growing on the roof. This green roof keeps the house cool in summer and warm in winter. The walls are often made of recycled materials, like old wood and bricks.</p>' +
      '<p>Living in an eco-house can help to save money too, because the family pays less for electricity and water.</p>'
  },
  chocolate: {
    title: 'From Bean to Bar',
    html: '<h3>From Bean to Bar</h3>' +
      '<p>Chocolate is made from the beans of the cocoa tree. Cocoa trees only grow in hot, wet countries near the equator.</p>' +
      '<p>First, the large pods are cut from the trees. Each pod contains about 40 beans. Next, the beans are taken out and left in the sun to dry for about a week.</p>' +
      '<p>Then the dry beans are sent to a factory. There, they are roasted and crushed into a thick paste. Sugar and milk are added to make it sweet and creamy.</p>' +
      '<p>Finally, the liquid chocolate is poured into moulds. When it cools down, it becomes hard, and the chocolate bars are wrapped and sent to shops.</p>'
  },
  superhero: {
    title: 'How to Create a Superhero',
    html: '<h3>How to Create a Superhero</h3>' +
      '<p><b>You will need:</b> paper, pencils and coloured pens.</p>' +
      '<p><b>1.</b> First, think of a name for your hero. A good name is short and easy to remember.</p>' +
      '<p><b>2.</b> Next, choose a special power. Can your hero fly, become invisible or talk to animals?</p>' +
      '<p><b>3.</b> Then, sketch your hero\'s costume. Use bright colours so that people can see your hero from far away.</p>' +
      '<p><b>4.</b> Finally, write a short story. Remember: a real hero always uses their power to help other people!</p>'
  }
};

(function () {
  var R = window.READING;
  function P(key) { return { passage: R[key].html, passageTitle: R[key].title }; }
  function Q(base, key) { var p = P(key); base.passage = p.passage; base.passageTitle = p.passageTitle; return base; }
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['english/reading'] = [
    // Runner
    Q({ id: 're-01', type: 'mcq', level: 1, q: 'When did Maya run to school?', qId: 'Kapan Maya berlari ke sekolah?', options: ['before the sun came up', 'after school', 'at lunchtime', 'at night'], answer: 'before the sun came up', hint: 'Cari kata "Every morning" di paragraf 1.', explain: '"Every morning, before the sun came up, she ran…"' }, 'runner'),
    Q({ id: 're-02', type: 'mcq', level: 2, q: 'How did Maya feel when the coach asked her to join the team?', qId: 'Bagaimana perasaan Maya ketika pelatih mengajaknya bergabung?', options: ['nervous', 'angry', 'bored', 'sad'], answer: 'nervous', hint: 'Paragraf 2, kalimat terakhir.', explain: '"Maya was nervous, but she said yes."' }, 'runner'),
    Q({ id: 're-03', type: 'mcq', level: 3, q: 'Which word best describes Maya?', qId: 'Kata mana yang paling tepat menggambarkan Maya?', options: ['hard-working', 'lazy', 'unkind', 'scared of running'], answer: 'hard-working', hint: 'Ia berlatih setiap hari dan tidak pernah menyerah.', explain: 'She practised every day and never gave up → hard-working.' }, 'runner'),
    Q({ id: 're-04', type: 'short', level: 2, q: 'Complete Maya\'s advice to children: "Practise every ________ and believe in yourself."', qId: 'Lengkapi nasihat Maya: "Practise every ___ and believe in yourself."', answer: ['day'], hint: 'Paragraf terakhir.', explain: '"Practise every day and believe in yourself."' }, 'runner'),
    // Planets
    Q({ id: 're-05', type: 'mcq', level: 1, q: 'What is at the centre of our solar system?', qId: 'Apa yang berada di pusat tata surya kita?', options: ['the Sun', 'the Earth', 'the Moon', 'Jupiter'], answer: 'the Sun', hint: 'Kalimat pertama.', explain: '"The Sun is at the centre of our solar system."' }, 'planets'),
    Q({ id: 're-06', type: 'mcq', level: 2, q: 'What does the word <b>orbit</b> mean in the text?', qId: 'Apa arti kata "orbit" dalam teks?', options: ['the path a planet takes around the Sun', 'a big planet', 'a type of moon', 'a very hot star'], answer: 'the path a planet takes around the Sun', hint: 'Teks menjelaskan artinya di paragraf 1.', explain: '"The path that a planet takes around the Sun is called an orbit."' }, 'planets'),
    Q({ id: 're-07', type: 'mcq', level: 2, q: 'True or false? "Neptune orbits the Sun faster than Mercury."', qId: 'Benar atau salah? "Neptunus mengelilingi Matahari lebih cepat dari Merkurius."', options: ['False', 'True'], answer: 'False', keepOrder: true, hint: 'Mercury 88 hari, Neptune 165 tahun.', explain: 'Mercury takes 88 days. Neptune takes about 165 years, so Neptune is much slower.' }, 'planets'),
    Q({ id: 're-08', type: 'short', level: 1, q: 'How many moons does Earth have? (Write a number.)', qId: 'Berapa banyak bulan yang dimiliki Bumi?', answer: ['1', 'one'], hint: 'Paragraf terakhir.', explain: '"Earth has one moon."' }, 'planets'),
    // Eco-house
    Q({ id: 're-09', type: 'mcq', level: 1, q: 'What do solar panels use to make electricity?', qId: 'Panel surya memakai apa untuk membuat listrik?', options: ['sunlight', 'rainwater', 'wind', 'grass'], answer: 'sunlight', hint: 'Paragraf 2.', explain: '"The panels use sunlight to make electricity."' }, 'ecohouse'),
    Q({ id: 're-10', type: 'mcq', level: 2, q: 'Why do some eco-houses have plants on the roof?', qId: 'Mengapa beberapa rumah ramah lingkungan punya tanaman di atap?', options: ['to keep the house cool in summer and warm in winter', 'to grow food for the family', 'to make electricity', 'to collect rainwater'], answer: 'to keep the house cool in summer and warm in winter', hint: 'Paragraf 3.', explain: '"This green roof keeps the house cool in summer and warm in winter."' }, 'ecohouse'),
    Q({ id: 're-11', type: 'mcq', level: 3, q: 'How can an eco-house help a family to save money?', qId: 'Bagaimana rumah ramah lingkungan membantu keluarga menghemat uang?', options: ['They pay less for electricity and water.', 'They do not need a garden.', 'They sell their solar panels.', 'They never need to clean the house.'], answer: 'They pay less for electricity and water.', hint: 'Paragraf terakhir.', explain: '"…the family pays less for electricity and water."' }, 'ecohouse'),
    // Chocolate
    Q({ id: 're-12', type: 'mcq', level: 1, q: 'Where do cocoa trees grow?', qId: 'Di mana pohon kakao tumbuh?', options: ['in hot, wet countries near the equator', 'in cold, dry countries', 'in factories', 'on mountains with snow'], answer: 'in hot, wet countries near the equator', hint: 'Paragraf 1.', explain: '"Cocoa trees only grow in hot, wet countries near the equator."' }, 'chocolate'),
    Q({ id: 're-13', type: 'mcq', level: 2, q: 'What happens to the beans <b>after</b> they are dried?', qId: 'Apa yang terjadi pada biji kakao SETELAH dikeringkan?', options: ['They are sent to a factory.', 'They are cut from the trees.', 'They are poured into moulds.', 'They are wrapped.'], answer: 'They are sent to a factory.', hint: 'Cari kata "Then".', explain: '"Then the dry beans are sent to a factory."' }, 'chocolate'),
    Q({ id: 're-14', type: 'short', level: 2, q: 'About how many beans are inside one pod? (Write a number.)', qId: 'Kira-kira ada berapa biji dalam satu buah kakao?', answer: ['40', 'forty', 'about 40'], hint: 'Paragraf 2.', explain: '"Each pod contains about 40 beans."' }, 'chocolate'),
    // Superhero
    Q({ id: 're-15', type: 'mcq', level: 1, q: 'What should you do <b>first</b>?', qId: 'Apa yang harus dilakukan PERTAMA?', options: ['think of a name', 'choose a special power', 'sketch a costume', 'write a story'], answer: 'think of a name', hint: 'Langkah nomor 1.', explain: 'Step 1: First, think of a name.' }, 'superhero'),
    Q({ id: 're-16', type: 'mcq', level: 2, q: 'Why should you use bright colours for the costume?', qId: 'Mengapa sebaiknya memakai warna terang untuk kostum?', options: ['so that people can see the hero from far away', 'because bright colours are cheap', 'so the hero can fly', 'because the hero is invisible'], answer: 'so that people can see the hero from far away', hint: 'Langkah nomor 3.', explain: '"Use bright colours so that people can see your hero from far away."' }, 'superhero'),
    Q({ id: 're-17', type: 'mcq', level: 2, q: 'What type of text is "How to Create a Superhero"?', qId: 'Jenis teks apakah "How to Create a Superhero"?', options: ['instructions', 'a poem', 'a diary', 'a letter'], answer: 'instructions', hint: 'Ada "You will need" dan langkah bernomor.', explain: 'It has a list of things you need and numbered steps → instructions.' }, 'superhero'),
    Q({ id: 're-18', type: 'essay', level: 3, q: 'Do you think Maya is a good role model for children? Give <b>two</b> reasons from the text.', qId: 'Menurutmu apakah Maya contoh yang baik untuk anak-anak? Beri dua alasan dari teks.', hint: 'Cari apa yang Maya lakukan saat latihan dan sekarang.', model: 'Yes, I think Maya is a good role model. She never gave up when training was hard, and now she visits schools to help children believe in themselves.', modelId: 'Ya, Maya contoh yang baik. Ia tidak pernah menyerah saat latihan berat, dan sekarang ia mengunjungi sekolah untuk membantu anak-anak percaya diri.', checklist: ['Gives an opinion (Yes/No, I think…)', 'Reason 1 from the text (never gave up / practised every day)', 'Reason 2 from the text (visits schools / helps children)', 'Uses "because" or "and" to join ideas'], explain: 'Jawaban pendapat tetap harus memakai bukti dari teks.' }, 'runner')
  ];
})();
