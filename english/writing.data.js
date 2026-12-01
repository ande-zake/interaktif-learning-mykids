/*
 * ENGLISH · SHORT WRITING (EASE 1, 5 soal · dinilai guru)
 * Leaflet · Fact file · Famous landmark · Poem · Story with dialogue punctuation
 */
window.W_GAPS = {
  dialogue: [
    { s: '___Can I come too?" asked Sam.', o: ['"', '(', '-'], a: '"', why: 'Kata-kata yang diucapkan diapit tanda petik " ".' },
    { s: '"Let\'s go to the beach___" said Mum.', o: [',"', '".', '.'], a: ',"', why: 'Sebelum "said", pakai koma di DALAM tanda petik: ,"' },
    { s: '"Where is my torch___" asked Zara.', o: ['?"', '"?', '.'], a: '?"', why: 'Tanda tanya diletakkan di DALAM tanda petik.' },
    { s: 'Max barked. "___ is something in the cave!"', o: ['There', 'there', 'THERE'], a: 'There', why: 'Ucapan baru dimulai dengan huruf besar.' }
  ]
};

window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
window.TOPIC_QUESTIONS['english/writing'] = [
  // Punctuation in dialogue
  {
    id: 'wr-01', type: 'mcq', level: 1,
    q: 'Which sentence is punctuated <b>correctly</b>?',
    qId: 'Kalimat mana yang tanda bacanya benar?',
    options: ['"I am hungry," said Tom.', 'I am hungry, said Tom.', '"I am hungry", said Tom', '"I am hungry said Tom."'],
    answer: '"I am hungry," said Tom.',
    hint: 'Ucapan di dalam " ", dan koma di DALAM tanda petik.',
    help: { widget: 'gap-fill', params: { items: window.W_GAPS.dialogue }, caption: 'Latihan tanda baca dialog.' },
    explain: 'Speech marks go around the words spoken. The comma goes inside: "I am hungry," said Tom.'
  },
  {
    id: 'wr-02', type: 'mcq', level: 2,
    q: 'Which sentence is punctuated <b>correctly</b>?',
    qId: 'Kalimat mana yang tanda bacanya benar?',
    options: ['"Can you help me?" asked Lily.', '"Can you help me"? asked Lily.', '"Can you help me." asked Lily?', 'Can you help me? "asked Lily."'],
    answer: '"Can you help me?" asked Lily.',
    hint: 'Tanda tanya di dalam tanda petik.',
    help: { widget: 'gap-fill', params: { items: window.W_GAPS.dialogue }, caption: 'Latihan tanda baca dialog.' },
    explain: 'The question mark goes inside the speech marks.'
  },
  {
    id: 'wr-03', type: 'mcq', level: 2,
    q: 'In a story, when a <b>new person</b> starts speaking, you should…',
    qId: 'Dalam cerita, ketika ORANG BARU mulai berbicara, kamu harus…',
    options: ['start a new line', 'use a full stop only', 'write in capital letters', 'stop using speech marks'],
    answer: 'start a new line',
    hint: 'Supaya pembaca tahu siapa yang berbicara.',
    explain: 'New speaker = new line.'
  },
  // Text features
  {
    id: 'wr-04', type: 'mcq', level: 1,
    q: 'A <b>leaflet</b> usually has…',
    qId: 'Leaflet (brosur) biasanya memiliki…',
    options: ['a catchy title, headings, pictures and bullet points', 'rhyming lines and verses', 'a "Once upon a time" beginning', 'a date and "Dear diary"'],
    answer: 'a catchy title, headings, pictures and bullet points',
    hint: 'Leaflet dibuat untuk memberi informasi dengan cepat dan menarik.',
    explain: 'Leaflets give information quickly: title, headings, pictures, bullet points, persuasive language.'
  },
  {
    id: 'wr-05', type: 'mcq', level: 1,
    q: 'A <b>fact file</b> about a planet should contain…',
    qId: 'Fact file tentang planet sebaiknya berisi…',
    options: ['true facts with headings like Size and Moons', 'a story about an alien', 'a poem about stars', 'the writer\'s feelings only'],
    answer: 'true facts with headings like Size and Moons',
    hint: 'fact = fakta.',
    explain: 'A fact file gives true information under clear headings.'
  },
  {
    id: 'wr-06', type: 'mcq', level: 2,
    q: 'Which line could come from a <b>poem</b>?',
    qId: 'Baris mana yang bisa berasal dari sebuah puisi?',
    options: ['Chocolate, chocolate, sweet and brown, / The tastiest treat in all the town!', 'Chocolate is made from cocoa beans.', 'First, cut the pods from the tree.', 'Size: 15 cm long.'],
    answer: 'Chocolate, chocolate, sweet and brown, / The tastiest treat in all the town!',
    hint: 'Puisi sering punya rima (brown / town).',
    explain: 'Poems often have rhyme, rhythm and describing words.'
  },
  {
    id: 'wr-07', type: 'mcq', level: 2,
    q: 'A good description of a famous landmark should include…',
    qId: 'Deskripsi tempat terkenal yang baik sebaiknya berisi…',
    options: ['where it is, what it looks like and why it is special', 'only the name of the landmark', 'a list of food', 'instructions for a game'],
    answer: 'where it is, what it looks like and why it is special',
    hint: 'Pikirkan: di mana, seperti apa, mengapa istimewa.',
    explain: 'Where? What does it look like (adjectives)? Why is it special or famous?'
  },
  {
    id: 'wr-08', type: 'mcq', level: 2,
    q: 'Which is the best <b>opening</b> for an adventure story?',
    qId: 'Mana pembuka terbaik untuk cerita petualangan?',
    options: ['The old door creaked open, and a cold wind rushed into the dark room.', 'This is a story.', 'I went. It was good.', 'Fact: doors are made of wood.'],
    answer: 'The old door creaked open, and a cold wind rushed into the dark room.',
    hint: 'Pembuka yang baik membuat pembaca penasaran.',
    explain: 'Good openings use interesting verbs and adjectives to build excitement.'
  },
  // Writing tasks (dinilai guru)
  {
    id: 'wr-09', type: 'essay', level: 3,
    q: '<b>Leaflet:</b> Write a short leaflet to tell people about your school\'s new library. Include a title, two facts and one sentence to persuade people to visit.',
    qId: 'Tulis leaflet singkat tentang perpustakaan baru di sekolahmu: judul, dua fakta, dan satu kalimat ajakan.',
    hint: 'Judul menarik → fakta (jam buka, buku) → ajakan (Come and…!).',
    model: 'Visit Our Amazing New Library! • It is open every day from 7:30 to 3:00. • There are more than 2,000 books and ten computers. Come and find your next favourite story today!',
    modelId: 'Kunjungi Perpustakaan Baru Kami! • Buka setiap hari 7:30–3:00. • Ada lebih dari 2.000 buku dan sepuluh komputer. Ayo temukan cerita favoritmu hari ini!',
    checklist: ['A catchy title', 'Two facts (bullet points)', 'A persuasive sentence (Come and…! / Don\'t miss…!)', 'Correct capital letters and punctuation'],
    explain: 'Dinilai guru (4 poin): isi, fitur teks, tata bahasa, tanda baca.'
  },
  {
    id: 'wr-10', type: 'essay', level: 3,
    q: '<b>Fact file:</b> Write a fact file about an animal you know. Use at least three headings.',
    qId: 'Tulis fact file tentang seekor hewan. Gunakan minimal tiga judul bagian.',
    hint: 'Contoh judul: Habitat · Food · Amazing fact',
    model: 'Orangutan. Habitat: rainforests in Borneo and Sumatra. Food: fruit, leaves and insects. Size: up to 1.5 metres tall. Amazing fact: orangutans make a new bed in the trees every night!',
    modelId: 'Orangutan. Habitat: hutan hujan di Kalimantan dan Sumatra. Makanan: buah, daun, serangga. Ukuran: hingga 1,5 meter. Fakta menarik: orangutan membuat sarang tidur baru setiap malam!',
    checklist: ['A title (the animal\'s name)', 'At least three headings', 'True facts under each heading', 'Short, clear sentences'],
    explain: 'Fact file = fakta + judul bagian.'
  },
  {
    id: 'wr-11', type: 'essay', level: 3,
    q: '<b>Famous landmark:</b> Describe a famous place in Indonesia or in the world. Say where it is, what it looks like and why people visit it.',
    qId: 'Gambarkan tempat terkenal di Indonesia atau dunia: di mana, seperti apa, dan mengapa orang mengunjunginya.',
    hint: 'Borobudur, Monas, the Eiffel Tower…',
    model: 'Borobudur is a huge, ancient temple in Central Java, Indonesia. It is made of grey stone and it has hundreds of carvings and stupas. Many people visit it to watch the beautiful sunrise and learn about history.',
    modelId: 'Borobudur adalah candi kuno yang sangat besar di Jawa Tengah. Terbuat dari batu abu-abu dan punya ratusan relief serta stupa. Banyak orang berkunjung untuk melihat matahari terbit dan belajar sejarah.',
    checklist: ['Where the landmark is', 'What it looks like (at least two adjectives)', 'Why people visit / why it is special', 'Capital letters for names of places'],
    explain: 'Where · what · why.'
  },
  {
    id: 'wr-12', type: 'essay', level: 3,
    q: '<b>Poem:</b> Write a short poem (4 lines) about your favourite food. Try to make lines 2 and 4 rhyme.',
    qId: 'Tulis puisi pendek (4 baris) tentang makanan favoritmu. Usahakan baris 2 dan 4 berima.',
    hint: 'Gunakan kata sifat makanan: crunchy, juicy, sweet…',
    model: 'Fried rice in my favourite bowl, / Spicy, hot and yummy too, / I eat it slowly, spoon by spoon, / It\'s the best dish, yes it\'s true!',
    modelId: 'Puisi tentang nasi goreng dengan rima too / true.',
    checklist: ['Four lines', 'Lines 2 and 4 rhyme (or try to)', 'Uses food adjectives (spicy, crunchy…)', 'Starts each line with a capital letter'],
    explain: 'Rima + kata sifat.'
  },
  {
    id: 'wr-13', type: 'essay', level: 3,
    q: '<b>Story with dialogue:</b> Continue the story in 3–4 sentences. Include at least one line of speech with correct punctuation. "Zara opened the wooden box…"',
    qId: 'Lanjutkan cerita (3–4 kalimat). Sertakan minimal satu kalimat ucapan dengan tanda baca yang benar.',
    hint: '"Look at this!" shouted Zara.',
    help: { widget: 'gap-fill', params: { items: window.W_GAPS.dialogue }, caption: 'Latihan tanda baca dialog.' },
    model: 'Zara opened the wooden box slowly. Inside, there was a shiny golden key. "Look at this, Max!" she whispered. Max wagged his tail, and together they went to find the door that the key could open.',
    modelId: 'Zara membuka kotak kayu perlahan. Di dalamnya ada kunci emas berkilau. "Lihat ini, Max!" bisiknya. Max mengibaskan ekornya, dan mereka pergi mencari pintu yang bisa dibuka kunci itu.',
    checklist: ['3–4 sentences that continue the story', 'Speech marks around the spoken words', 'Punctuation inside the speech marks (! ? ,)', 'A saying verb (said, shouted, whispered)'],
    explain: 'Dialogue punctuation: "Words," said X.'
  }
];
