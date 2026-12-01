/*
 * ENGLISH · LISTENING (EASE 1, 5 soal)
 * Naskah asli untuk aplikasi ini, dibacakan oleh suara browser (en-GB).
 * Tema kisi-kisi: school helper talks about their job · natural events · breakfast · story descriptions
 */
window.LISTEN = {
  helper: "Hello, I'm Mr Brown. I'm the school caretaker. I start work at seven o'clock every morning. First, I open the gates and turn on the lights. In the afternoon, I fix things that are broken, like chairs and doors. My favourite part of the job is looking after the school garden.",
  storm: "Last night there was a big storm. The wind was very strong, and it rained for six hours. In the morning, the river was full of water and some roads were flooded. Luckily, nobody was hurt. Today the sun is shining again, and the children are playing outside.",
  breakfast: "Hi, I'm Lily. For breakfast I usually have cereal with milk and a banana. On Saturdays, my dad makes pancakes with honey. They are my favourite! My brother Sam never eats breakfast at home. He has toast at school with his friends.",
  story: "Once upon a time, a brave girl called Zara found an old map in her grandfather's attic. The map showed a secret cave by the sea. Zara took her torch and her dog, Max, and they walked along the beach. Inside the cave, they found a wooden box full of shiny shells.",
  volcano: "A volcano is a mountain with a hole at the top. Deep under the ground, it is so hot that rock melts. This hot, melted rock is called magma. When a volcano erupts, the magma comes out of the top. When it is outside, we call it lava."
};

(function () {
  var L = window.LISTEN;
  function Q(o, k) { o.listen = L[k]; return o; }
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['english/listening'] = [
    Q({ id: 'li-01', type: 'mcq', level: 1, q: 'Listen. What is Mr Brown\'s job?', qId: 'Dengarkan. Apa pekerjaan Mr Brown?', options: ['caretaker', 'teacher', 'cook', 'gardener'], answer: 'caretaker', hint: 'Dengarkan kalimat kedua.', explain: '"I\'m the school caretaker."' }, 'helper'),
    Q({ id: 'li-02', type: 'mcq', level: 1, q: 'Listen. What time does Mr Brown start work?', qId: 'Dengarkan. Jam berapa Mr Brown mulai bekerja?', options: ['7:00', '8:00', '6:00', '11:00'], answer: '7:00', keepOrder: true, hint: '"seven o\'clock"', explain: 'He starts at seven o\'clock.' }, 'helper'),
    Q({ id: 'li-03', type: 'mcq', level: 2, q: 'Listen. What is Mr Brown\'s favourite part of his job?', qId: 'Dengarkan. Bagian pekerjaan mana yang paling disukai Mr Brown?', options: ['looking after the garden', 'opening the gates', 'fixing chairs', 'turning on the lights'], answer: 'looking after the garden', hint: 'Dengarkan kalimat terakhir.', explain: '"My favourite part of the job is looking after the school garden."' }, 'helper'),
    Q({ id: 'li-04', type: 'mcq', level: 1, q: 'Listen. How long did it rain?', qId: 'Dengarkan. Berapa lama hujan turun?', options: ['six hours', 'two hours', 'all week', 'ten minutes'], answer: 'six hours', hint: 'Dengarkan angka jam.', explain: '"…it rained for six hours."' }, 'storm'),
    Q({ id: 'li-05', type: 'mcq', level: 2, q: 'Listen. What happened to some roads?', qId: 'Dengarkan. Apa yang terjadi pada beberapa jalan?', options: ['They were flooded.', 'They were closed for building.', 'They were covered in snow.', 'They were broken by an earthquake.'], answer: 'They were flooded.', hint: '"…some roads were …"', explain: '"…some roads were flooded."' }, 'storm'),
    Q({ id: 'li-06', type: 'mcq', level: 2, q: 'Listen. How is the weather <b>today</b>?', qId: 'Dengarkan. Bagaimana cuaca HARI INI?', options: ['sunny', 'stormy', 'rainy', 'snowy'], answer: 'sunny', hint: '"Today the sun is …"', explain: '"Today the sun is shining again."' }, 'storm'),
    Q({ id: 'li-07', type: 'mcq', level: 1, q: 'Listen. What does Lily <b>usually</b> have for breakfast?', qId: 'Dengarkan. Apa yang BIASANYA Lily makan saat sarapan?', options: ['cereal with milk and a banana', 'pancakes with honey', 'toast', 'rice and eggs'], answer: 'cereal with milk and a banana', hint: 'Dengarkan kata "usually".', explain: '"…I usually have cereal with milk and a banana."' }, 'breakfast'),
    Q({ id: 'li-08', type: 'mcq', level: 2, q: 'Listen. Who makes pancakes on Saturdays?', qId: 'Dengarkan. Siapa yang membuat pancake setiap Sabtu?', options: ['Lily\'s dad', 'Lily', 'Sam', 'Lily\'s mum'], answer: 'Lily\'s dad', hint: '"On Saturdays, my …"', explain: '"On Saturdays, my dad makes pancakes with honey."' }, 'breakfast'),
    Q({ id: 'li-09', type: 'short', level: 2, q: 'Listen. What does Sam eat at school? (one word)', qId: 'Dengarkan. Apa yang Sam makan di sekolah? (satu kata)', answer: ['toast'], hint: 'Kalimat terakhir.', explain: '"He has toast at school."' }, 'breakfast'),
    Q({ id: 'li-10', type: 'mcq', level: 1, q: 'Listen. Where did Zara find the map?', qId: 'Dengarkan. Di mana Zara menemukan peta?', options: ['in her grandfather\'s attic', 'on the beach', 'in a cave', 'at school'], answer: 'in her grandfather\'s attic', hint: 'Dengarkan kalimat pertama.', explain: '"…found an old map in her grandfather\'s attic."' }, 'story'),
    Q({ id: 'li-11', type: 'mcq', level: 2, q: 'Listen. Who went with Zara?', qId: 'Dengarkan. Siapa yang pergi bersama Zara?', options: ['her dog, Max', 'her grandfather', 'her brother', 'nobody'], answer: 'her dog, Max', hint: '"Zara took her torch and her …"', explain: '"Zara took her torch and her dog, Max."' }, 'story'),
    Q({ id: 'li-12', type: 'short', level: 2, q: 'Listen. What was inside the wooden box? Shiny ________.', qId: 'Dengarkan. Apa isi kotak kayu itu? Shiny ___.', answer: ['shells', 'shell'], hint: 'Kalimat terakhir.', explain: '"…a wooden box full of shiny shells."' }, 'story'),
    Q({ id: 'li-13', type: 'mcq', level: 2, q: 'Listen. What do we call hot, melted rock when it comes <b>out</b> of a volcano?', qId: 'Dengarkan. Batu cair panas yang KELUAR dari gunung berapi disebut apa?', options: ['lava', 'magma', 'ash', 'steam'], answer: 'lava', hint: 'Di dalam tanah = magma. Di luar = …', explain: '"When it is outside, we call it lava."' }, 'volcano'),
    Q({ id: 'li-14', type: 'mcq', level: 3, q: 'Listen. Why does rock melt deep under the ground?', qId: 'Dengarkan. Mengapa batu meleleh jauh di bawah tanah?', options: ['because it is very hot', 'because it is very wet', 'because of the wind', 'because of the rain'], answer: 'because it is very hot', hint: '"…it is so hot that rock melts."', explain: 'Deep under the ground it is so hot that rock melts.' }, 'volcano')
  ];
})();
