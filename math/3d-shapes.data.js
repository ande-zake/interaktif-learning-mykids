/*
 * MATH · UNIT 12 INVESTIGATING 3D SHAPES AND NETS (EASE 1, 4 soal)
 * 12.1 The properties of 3D shapes · 12.2 Nets of 3D shapes
 */
(function () {
  var M = window.TamanMath;
  var N = M.NETS;
  function four(list) {
    return '<div class="q-nets">' + list.map(function (n, i) {
      return '<div><b>' + 'ABCD'[i] + '</b>' + M.netSVG(n.cells, 18) + '</div>';
    }).join('') + '</div>';
  }
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['math/3d-shapes'] = [
    // 12.1 Properties
    {
      id: '3d-01', type: 'mcq', level: 1,
      q: 'How many <b>faces</b> does a cube have?',
      qId: 'Berapa banyak sisi (faces) pada kubus?',
      options: ['4', '6', '8', '12'], answer: '6', keepOrder: true,
      hint: 'Atas, bawah, depan, belakang, kiri, kanan.',
      help: { widget: 'solid-3d', params: { only: ['cube'] }, caption: 'Hitung permukaan datarnya.' },
      explain: 'A cube has 6 square faces.'
    },
    {
      id: '3d-02', type: 'mcq', level: 1,
      q: 'How many <b>edges</b> does a cube have?',
      qId: 'Berapa banyak rusuk (edges) pada kubus?',
      options: ['6', '8', '12', '24'], answer: '12', keepOrder: true,
      hint: '4 rusuk di atas + 4 di bawah + 4 tegak.',
      help: { widget: 'solid-3d', params: { only: ['cube'] }, caption: 'Edges = garis tempat dua sisi bertemu.' },
      explain: '4 + 4 + 4 = 12 edges.'
    },
    {
      id: '3d-03', type: 'mcq', level: 1,
      q: 'How many <b>vertices</b> does a square-based pyramid have?',
      qId: 'Berapa banyak titik sudut (vertices) pada limas segi empat?',
      visual: M.solidPicture('pyramid'),
      options: ['4', '5', '6', '8'], answer: '5', keepOrder: true,
      hint: '4 di alas + 1 di puncak.',
      help: { widget: 'solid-3d', params: { only: ['pyramid'] }, caption: 'Hitung pojoknya.' },
      explain: '4 vertices around the square base + 1 at the top = 5.'
    },
    {
      id: '3d-04', type: 'mcq', level: 2,
      q: 'Which 3D shape has <b>2 triangular faces</b> and <b>3 rectangular faces</b>?',
      qId: 'Bangun ruang mana yang punya 2 sisi segitiga dan 3 sisi persegi panjang?',
      options: ['triangular prism', 'square-based pyramid', 'cuboid', 'triangular pyramid'], answer: 'triangular prism',
      hint: 'Seperti tenda ⛺ atau cokelat Toblerone.',
      help: { widget: 'solid-3d', params: { only: ['prism', 'pyramid', 'tetra'] }, caption: 'Bandingkan bangun-bangunnya.' },
      explain: 'A triangular prism has 2 triangles (the ends) and 3 rectangles.'
    },
    {
      id: '3d-05', type: 'mcq', level: 1,
      q: 'What is the name of this 3D shape?',
      qId: 'Apa nama bangun ruang ini?',
      visual: M.solidPicture('cuboid'),
      options: ['cube', 'cuboid', 'square', 'rectangle'], answer: 'cuboid',
      hint: 'Sisinya persegi panjang, bukan semua persegi. (Square & rectangle adalah bangun DATAR.)',
      help: { widget: 'solid-3d', params: { only: ['cube', 'cuboid'] }, caption: 'Bandingkan cube dan cuboid.' },
      explain: 'A cuboid is like a box. Its faces are rectangles.'
    },
    {
      id: '3d-06', type: 'short', level: 2,
      q: 'How many <b>edges</b> does a triangular prism have?',
      qId: 'Berapa banyak rusuk pada prisma segitiga?',
      answer: ['9', 'nine'],
      hint: '3 di segitiga depan + 3 di segitiga belakang + 3 yang panjang.',
      help: { widget: 'solid-3d', params: { only: ['prism'] }, caption: 'Hitung rusuknya.' },
      explain: '3 + 3 + 3 = 9 edges.'
    },
    {
      id: '3d-07', type: 'mcq', level: 1,
      q: 'Which shape has <b>no</b> edges and <b>no</b> vertices?',
      qId: 'Bangun mana yang TIDAK punya rusuk dan TIDAK punya titik sudut?',
      options: ['sphere', 'cone', 'cylinder', 'cube'], answer: 'sphere',
      hint: 'Seperti bola ⚽.',
      help: { widget: 'solid-3d', params: { only: ['sphere', 'cone', 'cylinder'] }, caption: 'Bandingkan bangun lengkung.' },
      explain: 'A sphere has only 1 curved surface. No edges, no vertices.'
    },
    {
      id: '3d-08', type: 'mcq', level: 2,
      q: 'Which shape has 1 curved surface, 1 flat circular face and 1 vertex?',
      qId: 'Bangun mana yang punya 1 permukaan lengkung, 1 sisi lingkaran datar, dan 1 titik puncak?',
      options: ['cone', 'cylinder', 'sphere', 'pyramid'], answer: 'cone',
      hint: 'Seperti topi ulang tahun 🥳 atau cone es krim.',
      help: { widget: 'solid-3d', params: { only: ['cone', 'cylinder', 'sphere'] }, caption: 'Lihat titik merahnya.' },
      explain: 'A cone has a circular base, a curved surface and 1 vertex at the top.'
    },
    {
      id: '3d-09', type: 'mcq', level: 1,
      q: 'A <b>cylinder</b> has…',
      qId: 'Tabung (cylinder) memiliki…',
      options: ['2 flat faces and 1 curved surface', '3 flat faces', '1 flat face and 1 curved surface', '6 faces'],
      answer: '2 flat faces and 1 curved surface',
      hint: 'Seperti kaleng minuman 🥫.',
      help: { widget: 'solid-3d', params: { only: ['cylinder'] }, caption: 'Atas & bawah datar, sampingnya lengkung.' },
      explain: 'A cylinder has 2 circular flat faces and 1 curved surface.'
    },
    // 12.2 Nets
    {
      id: '3d-10', type: 'mcq', level: 1,
      q: 'What is a <b>net</b> of a 3D shape?',
      qId: 'Apa yang dimaksud jaring-jaring (net) bangun ruang?',
      options: ['a flat shape that can be folded to make the 3D shape', 'the edges of the shape', 'a shape with curved sides', 'the inside of a shape'],
      answer: 'a flat shape that can be folded to make the 3D shape',
      hint: 'Kalau kotak dibuka dan dibentangkan…',
      help: { widget: 'net-fold', params: {}, caption: 'Lipat jaring-jaringnya.' },
      explain: 'A net is a 2D (flat) pattern that folds up to make a 3D shape.'
    },
    {
      id: '3d-11', type: 'mcq', level: 3,
      q: 'Which net will fold to make a <b>cube</b>?',
      qId: 'Jaring-jaring mana yang bisa dilipat menjadi kubus?',
      visual: four([N[3], N[0], N[5], N[4]]),
      options: ['A', 'B', 'C', 'D'], answer: 'B', keepOrder: true,
      hint: 'Kubus butuh 1 persegi di setiap sisi, dan tidak boleh ada yang bertumpuk.',
      help: { widget: 'net-check', params: {}, caption: 'Pelajari jaring-jaring yang benar dan salah.' },
      explain: 'B is the cross shape: it folds into a cube. A (2 × 3 block), C (5 in a row) and D (2 squares on the same side) have overlapping faces.'
    },
    {
      id: '3d-12', type: 'mcq', level: 2,
      q: 'Which 3D shape does this net make?',
      qId: 'Jaring-jaring ini membentuk bangun ruang apa?',
      visual: M.otherNet('pyramid'),
      options: ['square-based pyramid', 'cube', 'triangular prism', 'cone'], answer: 'square-based pyramid',
      hint: '1 persegi di tengah + 4 segitiga yang bertemu di puncak.',
      help: { widget: 'solid-3d', params: { only: ['pyramid'] }, caption: 'Bandingkan dengan bangunnya.' },
      explain: '1 square base and 4 triangles = square-based pyramid.'
    },
    {
      id: '3d-13', type: 'mcq', level: 2,
      q: 'Which 3D shape does this net make?',
      qId: 'Jaring-jaring ini membentuk bangun ruang apa?',
      visual: M.otherNet('prism'),
      options: ['triangular prism', 'square-based pyramid', 'cuboid', 'cylinder'], answer: 'triangular prism',
      hint: 'Ada 3 persegi panjang dan 2 segitiga.',
      help: { widget: 'solid-3d', params: { only: ['prism'] }, caption: 'Bandingkan dengan bangunnya.' },
      explain: '3 rectangles + 2 triangles = triangular prism.'
    },
    {
      id: '3d-14', type: 'mcq', level: 2,
      q: 'Which 3D shape does this net make?',
      qId: 'Jaring-jaring ini membentuk bangun ruang apa?',
      visual: M.otherNet('cylinder'),
      options: ['cylinder', 'cone', 'sphere', 'cuboid'], answer: 'cylinder',
      hint: 'Persegi panjang digulung + 2 lingkaran.',
      help: { widget: 'solid-3d', params: { only: ['cylinder'] }, caption: 'Bandingkan dengan bangunnya.' },
      explain: 'The rectangle rolls up to make the curved surface. The 2 circles are the top and bottom.'
    },
    {
      id: '3d-15', type: 'mcq', level: 1,
      q: 'How many squares are in the net of a cube?',
      qId: 'Ada berapa persegi pada jaring-jaring kubus?',
      options: ['4', '5', '6', '8'], answer: '6', keepOrder: true,
      hint: 'Sama dengan banyaknya sisi kubus.',
      help: { widget: 'net-fold', params: {}, caption: 'Hitung perseginya.' },
      explain: 'A cube has 6 faces, so its net has 6 squares.'
    },
    {
      id: '3d-16', type: 'mcq', level: 2,
      q: 'A triangular pyramid (tetrahedron) has how many faces?',
      qId: 'Limas segitiga (tetrahedron) punya berapa sisi?',
      options: ['3', '4', '5', '6'], answer: '4', keepOrder: true,
      hint: '1 alas segitiga + 3 segitiga di samping.',
      help: { widget: 'solid-3d', params: { only: ['tetra'] }, caption: 'Lihat tabelnya.' },
      explain: 'A tetrahedron has 4 triangular faces, 6 edges and 4 vertices.'
    },
    {
      id: '3d-17', type: 'essay', level: 3,
      q: 'Compare a <b>cube</b> and a <b>square-based pyramid</b>. Write about their faces, edges and vertices.',
      qId: 'Bandingkan kubus dan limas segi empat: sisi, rusuk, dan titik sudutnya.',
      hint: 'Buat dua kolom: cube | pyramid.',
      help: { widget: 'solid-3d', params: { only: ['cube', 'pyramid'] }, caption: 'Lihat tabel masing-masing.' },
      model: 'A cube has 6 faces, 12 edges and 8 vertices. All its faces are squares. A square-based pyramid has 5 faces, 8 edges and 5 vertices. It has 1 square face and 4 triangular faces.',
      modelId: 'Kubus: 6 sisi, 12 rusuk, 8 titik sudut, semua sisinya persegi. Limas segi empat: 5 sisi, 8 rusuk, 5 titik sudut, 1 sisi persegi dan 4 sisi segitiga.',
      checklist: ['Faces: cube 6, pyramid 5', 'Edges: cube 12, pyramid 8', 'Vertices: cube 8, pyramid 5', 'Face shapes: squares vs 1 square + 4 triangles'],
      explain: 'Gunakan tabel faces / edges / vertices.'
    },
    {
      id: '3d-18', type: 'essay', level: 3,
      q: 'Explain why a net made of 6 squares in a 2 × 3 rectangle <b>cannot</b> fold into a cube.',
      qId: 'Jelaskan mengapa jaring-jaring 6 persegi berbentuk persegi panjang 2 × 3 TIDAK bisa dilipat menjadi kubus.',
      visual: M.netSVG(N[3].cells, 26),
      hint: 'Coba bayangkan melipatnya. Sisi mana yang bertumpuk?',
      help: { widget: 'net-check', params: {}, caption: 'Lihat jaring-jaring yang salah.' },
      model: 'When you fold it, some squares overlap (go on top of each other), so one side of the cube is left open. A cube needs exactly one square on each of its 6 sides.',
      modelId: 'Saat dilipat, beberapa persegi bertumpuk sehingga ada sisi kubus yang terbuka. Kubus butuh tepat satu persegi di setiap 6 sisinya.',
      checklist: ['Some squares overlap', 'One side of the cube is left open / missing', 'A cube needs one square on each of its 6 sides'],
      explain: 'overlap = bertumpuk.'
    }
  ];
})();
