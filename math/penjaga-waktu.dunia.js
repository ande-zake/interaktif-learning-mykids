/*
 * PENJAGA WAKTU · SUASANA DUNIA TIAP BAB
 * Latar dari balok 2D (SVG diam) + satu-dua bagian kecil yang bergerak dengan transform, supaya ringan.
 *   PWDunia.scene(bab) → elemen .scene (kanvas 600 × 130, menempel di tanah, mengecil sendiri di HP)
 */
(function () {
  'use strict';
  function R(x, y, w, h, c, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function tree(x, s, c1, c2) { return R(x + 11 * s, 130 - 22 * s, 8 * s, 22 * s, '#7C4A21') + R(x, 130 - 50 * s, 30 * s, 30 * s, c1) + R(x + 6 * s, 130 - 62 * s, 18 * s, 14 * s, c2); }
  function pine(x, s) { return R(x + 12 * s, 130 - 12 * s, 6 * s, 12 * s, '#6B3F1D') + R(x, 130 - 28 * s, 30 * s, 16 * s, '#166534') + R(x + 5 * s, 130 - 44 * s, 20 * s, 16 * s, '#15803D') + R(x + 10 * s, 130 - 58 * s, 10 * s, 14 * s, '#22A355'); }
  function flower(x, h, c) { return R(x + 4, 130 - h, 3, h, '#15803D') + R(x, 130 - h - 8, 11, 11, c) + R(x + 3, 130 - h - 5, 5, 5, '#92400E'); }
  function dial(x, y, r, h, m) {
    function hand(a, l, w, c) { a = a * Math.PI / 180; return '<line x1="' + x + '" y1="' + y + '" x2="' + (x + l * Math.sin(a)).toFixed(1) + '" y2="' + (y - l * Math.cos(a)).toFixed(1) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FEF3C7" stroke="#B45309" stroke-width="2.5"/>' + hand((h + m / 60) * 30, r * 0.5, 2.6, '#2563EB') + hand(m * 6, r * 0.75, 1.8, '#E11D48');
  }
  var ART = {
    1: function () {   // ladang fajar: rumah kecil, bunga matahari
      return tree(212, 1, '#2F855A', '#48A56E') + tree(368, 1.25, '#2F855A', '#48A56E') + tree(140, 0.8, '#276749', '#2F855A') +
        R(268, 84, 66, 46, '#FDE9C8') + R(260, 74, 82, 12, '#C2410C') + R(272, 63, 58, 12, '#EA580C') + R(286, 53, 30, 11, '#F97316') + R(293, 104, 16, 26, '#92400E') + R(276, 96, 12, 12, '#FDE047') + R(315, 96, 12, 12, '#FDE047') +
        [248, 347, 410, 428, 190].map(function (x, i) { return flower(x, 16 + (i % 3) * 6, '#FACC15'); }).join('');
    },
    2: function () {   // lembah genta: menara lonceng
      return pine(222, 1) + pine(250, 0.75) + pine(345, 0.8) + pine(368, 1.1) + pine(150, 0.9) + pine(420, 0.9) +
        R(276, 48, 48, 82, '#A8A29E') + R(276, 48, 10, 82, '#8C857F') + R(270, 122, 60, 8, '#78716C') + R(284, 24, 6, 26, '#57534E') + R(310, 24, 6, 26, '#57534E') + R(268, 14, 64, 11, '#166534') + R(280, 5, 40, 10, '#15803D') + R(292, -2, 16, 8, '#22A355') +
        dial(300, 72, 14, 10, 10) + R(292, 100, 16, 22, '#44403C');
    },
    3: function () {   // kota kembar: menara pendek biru dan menara panjang merah
      return R(236, 62, 44, 68, '#3B82F6') + R(236, 62, 9, 68, '#2563EB') + R(230, 54, 56, 9, '#1E3A8A') + R(242, 45, 32, 10, '#1D4ED8') + dial(260, 82, 13, 7, 0) +
        R(326, 18, 34, 112, '#F43F5E') + R(326, 18, 8, 112, '#E11D48') + R(320, 10, 46, 9, '#881337') + R(332, 2, 22, 9, '#BE123C') + dial(345, 40, 12, 12, 45) +
        R(280, 92, 46, 7, '#E7E5E4') + R(284, 84, 4, 8, '#A8A29E') + R(301, 84, 4, 8, '#A8A29E') + R(318, 84, 4, 8, '#A8A29E') + R(252, 108, 14, 22, '#1E3A8A') + R(338, 106, 13, 24, '#881337') +
        [72, 88].map(function (y) { return R(339, y, 10, 9, '#FDE047'); }).join('') + tree(170, 0.8, '#2F855A', '#48A56E') + tree(395, 0.9, '#2F855A', '#48A56E');
    },
    4: function () {   // dapur Mochi: toko kue dan kue jam raksasa
      var aw = ''; for (var i = 0; i < 8; i++) aw += R(228 + i * 11, 70, 11, 15, i % 2 ? '#fff' : '#F472B6');
      return R(232, 72, 80, 58, '#FFE4C7') + R(226, 60, 92, 11, '#B45309') + R(238, 50, 68, 11, '#D97706') + R(290, 28, 13, 26, '#9A3412') + aw + R(244, 94, 24, 22, '#BAE6FD') + R(284, 92, 18, 38, '#92400E') +
        R(334, 104, 62, 26, '#FBCFE8') + R(334, 104, 62, 7, '#fff') + R(344, 82, 42, 22, '#FDE68A') + R(344, 82, 42, 6, '#fff') + dial(365, 64, 17, 7, 30) + tree(165, 0.8, '#2F855A', '#48A56E') + flower(414, 18, '#F472B6') + flower(430, 24, '#FB7185') + flower(205, 18, '#F472B6');
    },
    5: function () {   // bukit siang dan malam: teropong bintang di tengah
      return R(262, 78, 76, 52, '#CBD5E1') + R(262, 78, 38, 52, '#FDE68A') + R(268, 62, 64, 17, '#94A3B8') + R(268, 62, 32, 17, '#FBBF24') + R(280, 50, 40, 13, '#64748B') + R(280, 50, 20, 13, '#F59E0B') + R(318, 36, 34, 9, '#475569') + R(310, 43, 14, 10, '#334155') + R(292, 104, 16, 26, '#78350F') + dial(300, 86, 12, 6, 0) +
        flower(236, 24, '#FACC15') + flower(218, 16, '#FB923C') + flower(196, 22, '#FACC15') + tree(150, 0.8, '#2F855A', '#48A56E') +
        R(372, 84, 5, 46, '#334155') + R(366, 72, 17, 14, '#FDE047') + pine(394, 0.9) + pine(424, 0.7);
    }
  };
  // bagian yang bergerak (kiri, atas dalam kanvas 600 × 130)
  var MOVE = {
    1: '<div class="deco bird" style="left:232px;top:18px"></div><div class="deco bird b2" style="left:352px;top:34px"></div>',
    2: '<div class="deco bell" style="left:290px;top:25px"></div>',
    3: '<div class="deco cart" style="left:282px;top:80px"></div>',
    4: '<div class="deco puff" style="left:289px;top:14px"></div><div class="deco puff p2" style="left:289px;top:14px"></div>',
    5: '<div class="deco star" style="left:360px;top:14px"></div><div class="deco star b2" style="left:404px;top:30px"></div><div class="deco star b3" style="left:436px;top:8px"></div>'
  };
  function scene(c) {
    var d = document.createElement('div'); d.className = 'scene';
    d.innerHTML = '<svg viewBox="0 -10 600 140" width="600" height="140" aria-hidden="true">' + (ART[c] ? ART[c]() : '') + '</svg>' + (MOVE[c] || '');
    return d;
  }
  window.PWDunia = { scene: scene };
})();
