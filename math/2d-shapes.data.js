/*
 * MATH · UNIT 6 2D SHAPES (EASE 1, 2 soal)
 * 6.1 2D shapes and tessellation · 6.2 Symmetry
 */
(function () {
  var S = window.TamanMath.shapeSVG;
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['math/2d-shapes'] = [
    {
      id: 'sh-01', type: 'mcq', level: 1,
      q: 'A shape with <b>6 straight sides</b> is called a…',
      qId: 'Bangun dengan 6 sisi lurus disebut…',
      options: ['pentagon', 'hexagon', 'octagon', 'quadrilateral'], answer: 'hexagon',
      hint: 'hex = 6.',
      help: { widget: 'polygons', params: { highlight: 'hexagon' }, caption: 'Ketuk bangun-bangunnya.' },
      explain: 'hexagon = 6 sides. pentagon = 5, octagon = 8, quadrilateral = 4.'
    },
    {
      id: 'sh-02', type: 'mcq', level: 1,
      q: 'How many <b>vertices</b> does a pentagon have?',
      qId: 'Berapa banyak titik sudut (vertices) pada segi lima?',
      visual: S('pentagon'),
      options: ['4', '5', '6', '10'], answer: '5', keepOrder: true,
      hint: 'Vertices = titik pojok tempat dua sisi bertemu.',
      help: { widget: 'polygons', params: { only: ['pentagon', 'ipent'] }, caption: 'Hitung titik pojoknya.' },
      explain: 'A pentagon has 5 sides and 5 vertices.'
    },
    {
      id: 'sh-03', type: 'mcq', level: 1,
      q: 'Which shape is a <b>quadrilateral</b>?',
      qId: 'Bangun mana yang merupakan segi empat (quadrilateral)?',
      options: ['triangle', 'rectangle', 'pentagon', 'circle'], answer: 'rectangle',
      hint: 'quad = 4.',
      help: { widget: 'polygons', params: { only: ['square', 'rectangle', 'kite', 'triangle'] }, caption: 'Mana yang punya 4 sisi?' },
      explain: 'A quadrilateral has 4 sides. Squares, rectangles and kites are quadrilaterals.'
    },
    {
      id: 'sh-04', type: 'mcq', level: 2,
      q: 'A <b>regular</b> polygon has…',
      qId: 'Poligon BERATURAN (regular) memiliki…',
      options: ['all sides equal and all angles equal', 'curved sides', 'exactly 4 sides', 'one side longer than the others'],
      answer: 'all sides equal and all angles equal',
      hint: 'Bandingkan segi lima beraturan dan tidak beraturan.',
      help: { widget: 'polygons', params: { only: ['pentagon', 'ipent', 'square', 'rectangle'] }, caption: 'Bandingkan regular dan irregular.' },
      explain: 'Regular = all sides the same length and all angles the same size.'
    },
    {
      id: 'sh-05', type: 'mcq', level: 1,
      q: 'Which shape is <b>not</b> a polygon?',
      qId: 'Bangun mana yang BUKAN poligon?',
      options: ['circle', 'triangle', 'hexagon', 'square'], answer: 'circle',
      hint: 'Poligon hanya punya sisi lurus.',
      help: { widget: 'polygons', params: { only: ['circle', 'triangle', 'hexagon'] }, caption: 'Ketuk lingkaran.' },
      explain: 'A polygon has only straight sides. A circle has a curved side.'
    },
    {
      id: 'sh-06', type: 'mcq', level: 1,
      q: 'What does <b>tessellate</b> mean?',
      qId: 'Apa arti tessellate (pola ubin)?',
      options: ['Shapes fit together with no gaps and no overlaps.', 'A shape has 4 sides.', 'A shape can be folded in half.', 'Shapes have curved sides.'],
      answer: 'Shapes fit together with no gaps and no overlaps.',
      hint: 'Seperti ubin lantai.',
      help: { widget: 'tessellation', params: { shape: 'square' }, caption: 'Coba beberapa bangun.' },
      explain: 'Tessellation = covering a surface with shapes, with no gaps and no overlaps.'
    },
    {
      id: 'sh-07', type: 'mcq', level: 2,
      q: 'Which shape <b>tessellates</b> on its own?',
      qId: 'Bangun mana yang bisa membentuk pola ubin sendiri tanpa celah?',
      options: ['regular hexagon', 'circle', 'regular pentagon', 'regular octagon'], answer: 'regular hexagon',
      hint: 'Seperti sarang lebah 🐝.',
      help: { widget: 'tessellation', params: { shape: 'hexagon' }, caption: 'Bandingkan dengan circle dan pentagon.' },
      explain: 'Regular hexagons fit together with no gaps (like a honeycomb).'
    },
    {
      id: 'sh-08', type: 'mcq', level: 2,
      q: 'Which shape does <b>not</b> tessellate on its own?',
      qId: 'Bangun mana yang TIDAK bisa membentuk pola ubin sendiri?',
      options: ['square', 'equilateral triangle', 'rectangle', 'regular octagon'], answer: 'regular octagon',
      hint: 'Mana yang meninggalkan celah?',
      help: { widget: 'tessellation', params: { shape: 'octagon' }, caption: 'Lihat celah merahnya.' },
      explain: 'Regular octagons leave square gaps.'
    },
    {
      id: 'sh-09', type: 'mcq', level: 1,
      q: 'How many lines of symmetry does a <b>square</b> have?',
      qId: 'Berapa banyak garis simetri pada persegi?',
      options: ['1', '2', '4', '0'], answer: '4',
      hint: 'Jangan lupa garis diagonal!',
      help: { widget: 'symmetry', params: { shape: 'square' }, caption: 'Ketuk semua garis putus-putus.' },
      explain: 'A square has 4 lines of symmetry: 1 vertical, 1 horizontal and 2 diagonals.'
    },
    {
      id: 'sh-10', type: 'mcq', level: 2,
      q: 'How many lines of symmetry does a <b>rectangle</b> (not a square) have?',
      qId: 'Berapa banyak garis simetri pada persegi panjang (bukan persegi)?',
      options: ['1', '2', '4', '0'], answer: '2', keepOrder: true,
      hint: 'Coba lipat diagonal: apakah sama persis?',
      help: { widget: 'symmetry', params: { shape: 'rectangle' }, caption: 'Ketuk garis diagonal juga.' },
      explain: 'A rectangle has 2 lines of symmetry. The diagonals are NOT lines of symmetry.'
    },
    {
      id: 'sh-11', type: 'mcq', level: 1,
      q: 'Which letter has a <b>vertical</b> line of symmetry?',
      qId: 'Huruf mana yang punya garis simetri tegak (vertikal)?',
      visual: '<span style="font-family:Arial,sans-serif;font-weight:bold;letter-spacing:18px">A F J R</span>',
      options: ['A', 'F', 'J', 'R'], answer: 'A', keepOrder: true,
      hint: 'Bayangkan cermin di tengah huruf.',
      explain: 'The left half of A is a mirror image of the right half.'
    },
    {
      id: 'sh-12', type: 'short', level: 2,
      q: 'How many lines of symmetry does an <b>equilateral triangle</b> have?',
      qId: 'Berapa banyak garis simetri pada segitiga sama sisi?',
      answer: ['3', 'three'],
      hint: 'Satu garis dari setiap titik sudut.',
      help: { widget: 'symmetry', params: { shape: 'triangle' }, caption: 'Ketuk semua garis.' },
      explain: 'An equilateral triangle has 3 lines of symmetry.'
    },
    {
      id: 'sh-13', type: 'mcq', level: 3,
      q: 'How many lines of symmetry does this <b>parallelogram</b> have?',
      qId: 'Berapa banyak garis simetri pada jajar genjang ini?',
      visual: S('parallelogram'),
      options: ['0', '1', '2', '4'], answer: '0', keepOrder: true,
      hint: 'Coba semua garis. Hati-hati!',
      help: { widget: 'symmetry', params: { shape: 'parallelogram' }, caption: 'Ketuk semua garis.' },
      explain: 'A parallelogram has no lines of symmetry. When you fold it, the halves do not match.'
    },
    {
      id: 'sh-14', type: 'essay', level: 3,
      q: 'Explain why circles <b>cannot</b> tessellate.',
      qId: 'Jelaskan mengapa lingkaran TIDAK bisa membentuk pola ubin.',
      hint: 'Apa yang terjadi di antara lingkaran-lingkaran?',
      help: { widget: 'tessellation', params: { shape: 'circle' }, caption: 'Lihat bagian merah.' },
      model: 'Circles have curved sides, so when you put them together there are always gaps between them. A tessellation must have no gaps, so circles cannot tessellate.',
      modelId: 'Lingkaran punya sisi melengkung, jadi selalu ada celah di antaranya. Pola ubin tidak boleh ada celah, jadi lingkaran tidak bisa tessellate.',
      checklist: ['Circles have curved sides', 'There are gaps between them', 'A tessellation must have no gaps'],
      explain: 'Kata kunci: curved, gaps.'
    }
  ];
})();
