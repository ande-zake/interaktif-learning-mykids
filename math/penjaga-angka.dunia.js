/*
 * PENJAGA ANGKA · TEMA PULAU (nama, guru, Kabut, latar)
 * Kunci TEMA = id modul di shared/menu-data.js. Pulau yang belum punya tema memakai tampilan bawaan, jadi materi baru langsung bisa dimainkan.
 * Semua isi tema boleh kosong. Yang bisa diisi:
 *   name   nama pulau                       who    nama guru                say   ucapan guru (pengingat inti materi)
 *   hi     sambutan guru di kemah           s      simbol yang dicuri Kabut  c     [warna Kabut, warna muda]
 *   needle [warna, nama] senjata hadiah     move   teriakan serangan        sky   [malam atas, malam bawah, fajar atas, fajar bawah]
 *   art()  latar SVG 600 × 130 (tanah di y = 130)     moving  HTML bagian yang bergerak    teacher()  figur guru
 *   PADunia.theme(pulau, urutan) → tema lengkap · isle(tema) → gambar pulau untuk peta · chest(n) → peti · bridge() → arena jembatan
 */
(function () {
  'use strict';
  var D = window.PWDunia, R = D.R, F = window.PWFigur, K = F.make, cub = K.cub, group = K.group;

  function T(x, y, t, s, c) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" font-weight="bold" text-anchor="middle" fill="' + (c || '#1E293B') + '" font-family="sans-serif">' + t + '</text>'; }
  function palm(x, h) { return R(x, 130 - h, 7, h, '#92400E') + R(x - 18, 124 - h, 43, 7, '#15803D') + R(x - 24, 130 - h, 10, 10, '#166534') + R(x + 21, 130 - h, 10, 10, '#166534') + R(x - 8, 117 - h, 23, 8, '#22A355'); }
  function sign(t, s) { return '<svg viewBox="0 0 40 40">' + T(20, 29, t, s || 24) + '</svg>'; }

  var TEMA = {
    'math/numbers': {
      name: 'Gunung Bilangan', who: 'Bima, pendaki angka', say: 'Lihat dulu posisinya, baru nilainya.', hi: 'Di gunung ini, setiap langkah ada angkanya. Di bawah permukaan laut, angkanya negatif!',
      s: ['−5', '100', '0', '×10'], c: ['#5B7A99', '#CBD5E1'], needle: ['#0891B2', 'Jarum Puncak'], move: ['Lompatan Puncak!', 'Longsoran Angka!'], sky: ['#0F1E3D', '#3B5B8C', '#7DD3FC', '#E0F2FE'],
      art: function () {
        var s = '', i, col = ['#57534E', '#64605B', '#78716C', '#8C857F', '#A8A29E', '#F1F5F9', '#FFFFFF'];
        for (i = 0; i < 7; i++) s += R(196 + i * 15, 130 - (i + 1) * 17, 208 - i * 30, 17, col[i]) + R(196 + i * 15, 130 - (i + 1) * 17, 12, 17, 'rgba(15,23,42,.14)');
        function flag(x, y, t, c) { return R(x, y - 24, 3, 24, '#78350F') + R(x + 3, y - 24, 30, 15, c) + T(x + 18, y - 12.5, t, 11, '#fff'); }
        return D.pine(150, 0.9) + D.pine(420, 1) + D.pine(446, 0.7) + s + flag(204, 113, '10', '#2563EB') + flag(370, 79, '100', '#16A34A') + flag(296, 11, '1 000', '#DC2626') + R(288, 104, 26, 26, '#292524') + R(284, 100, 34, 5, '#44403C');
      },
      moving: '<div class="deco bird" style="left:232px;top:18px"></div><div class="deco bird b2" style="left:372px;top:30px"></div>',
      teacher: function () {   // topi kupluk + kapak es
        return K.fig('master', K.human({ skin: '#D9A066', hair: 'pendek', hairC: '#3F2A1D', flat: true, cloak: '#0E7490', trim: '#FDE047', pants: '#334155', face: 'brave', width: 48,
          hat: [cub(68, 12, 62, '#FDE047', { y: -26 }), cub(62, 16, 56, '#DC2626', { y: -39 }), cub(40, 9, 36, '#B91C1C', { y: -51 }), cub(16, 14, 16, '#FFFFFF', { y: -61 })],
          tool: group(0, 38, 4, '', [cub(6, 82, 6, '#92400E', { y: -24 }), cub(10, 9, 50, '#CBD5E1', { y: -66, z: 4 }), cub(8, 16, 8, '#94A3B8', { y: -60, z: 28 })], 'rotateX(-20deg) rotateZ(14deg)') }));
      }
    },
    'math/time': {
      name: 'Pulau Waktu', who: 'Si Kembar Jarum', say: 'Biru dulu, lalu merah.', hi: 'Di pulau ini semua kapal berangkat tepat waktu. Yuk, baca jam dan jadwalnya!',
      s: ['12', '3', '6', '9'], c: ['#D06A9C', '#FBCFE8'], needle: ['#DB2777', 'Jarum Kembar'], move: ['Putaran Kembar!', 'Serangan Dua Jarum!'], sky: ['#2A1745', '#8B3B7A', '#7DD3FC', '#FBCFE8'],
      art: function () { return D.art(3); }, moving: '<div class="deco cart" style="left:282px;top:80px"></div>',
      teacher: function () { return F.master(3); },
      door: ['penjaga-waktu.html', '🕰️ Pintu ke Penjaga Waktu', 'Game khusus jam: 7 bab dan Raja Kabut. Pendekar dan koinmu sama.']
    },
    'math/fractions': {
      name: 'Pulau Kue', who: 'Lapis, pembagi kue', say: 'Bagi rata dulu, baru hitung potongannya.', hi: 'Semua di sini terbuat dari kue! Syaratnya satu: setiap potongan harus sama besar.',
      s: ['½', '¼', '%', '⅔'], c: ['#C2703D', '#FED7AA'], needle: ['#BE185D', 'Jarum Stroberi'], move: ['Potongan Rata!', 'Lemparan Kue!'], sky: ['#3B1D2E', '#B4536A', '#FBCFE8', '#FEF9C3'], ground: ['#E9A8C4', '#FBCFE8'],
      art: function () {
        var s = '', i;
        function drip(x, y, w, c) { var d = ''; for (var j = 0; j * 14 < w; j++) d += R(x + j * 14, y, 10, 8 + (j % 3) * 4, c); return R(x, y - 6, w, 8, c) + d; }
        s += R(236, 92, 128, 38, '#FDE68A') + drip(236, 96, 128, '#F472B6') + R(254, 58, 92, 34, '#FFF7ED') + drip(254, 62, 92, '#A16207') + R(272, 28, 56, 30, '#FDE68A') + drip(272, 32, 56, '#F472B6');
        for (i = 0; i < 4; i++) s += R(278 + i * 13, 8, 5, 18, ['#60A5FA', '#34D399', '#FBBF24', '#A78BFA'][i]) + R(278 + i * 13, 2, 5, 6, '#FB923C');
        s += R(290, 104, 20, 26, '#92400E') + R(250, 108, 14, 12, '#FEF3C7') + R(336, 108, 14, 12, '#FEF3C7');
        s += '<path d="M410 78L410 46A32 32 0 1 1 378 78Z" fill="#FDBA74" stroke="#B45309" stroke-width="4"/><path d="M410 78V110M410 78H442" stroke="#B45309" stroke-width="3"/>' + R(407, 110, 6, 20, '#92400E') +
          [[424, 58], [396, 92], [424, 94], [391, 84], [432, 70]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#DC2626"/>'; }).join('') + T(392, 66, '¾', 20, '#831843');   // pizza ¾: seperempat sudah dimakan
        function cup(x, c) { return R(x + 4, 112, 22, 18, '#B45309') + R(x, 98, 30, 15, c) + R(x + 6, 88, 18, 11, c) + R(x + 11, 80, 8, 9, '#DC2626'); }
        return cup(150, '#F9A8D4') + cup(192, '#A7F3D0') + s;
      },
      moving: '<div class="deco puff" style="left:282px;top:-8px"></div><div class="deco puff p2" style="left:310px;top:-8px"></div>',
      teacher: function () {   // topi stroberi + sendok kue
        return K.fig('master', K.human({ skin: '#F1C27D', hair: 'kepang', hairC: '#7C2D12', flat: true, cloak: '#DB2777', trim: '#FFFFFF', pants: '#831843', face: 'happy', skirt: true,
          hat: [cub(68, 18, 62, '#E11D48', { y: -38, front: '<svg viewBox="0 0 68 18"><g fill="#FEF3C7"><rect x="10" y="6" width="4" height="5"/><rect x="30" y="10" width="4" height="5"/><rect x="50" y="5" width="4" height="5"/></g></svg>' }), cub(50, 12, 46, '#E11D48', { y: -52 }), cub(34, 6, 32, '#16A34A', { y: -60 }), cub(7, 12, 7, '#15803D', { y: -68 })],
          tool: group(0, 38, 4, '', [cub(6, 60, 6, '#94A3B8', { y: -18 }), cub(44, 5, 34, '#CBD5E1', { y: -50 }), cub(32, 16, 24, '#FDE68A', { y: -60 }), cub(34, 6, 26, '#F472B6', { y: -70 }), cub(8, 8, 8, '#DC2626', { y: -76 })], 'rotateX(-10deg) rotateZ(8deg)') }));
      }
    },
    // enam pulau di bawah ini memakai guru dan latar bawaan (tahap berikutnya)
    'math/add-subtract': { name: 'Pelabuhan Hitung', icon: '⚓', say: 'Cek lagi dengan kebalikannya.', s: ['+', '−', '=', '?'], c: ['#3B6EA5', '#BAE6FD'], needle: ['#1D4ED8', 'Jarum Jangkar'], move: ['Ombak Tambah!', 'Tarikan Jangkar!'] },
    'math/multiplication': { name: 'Hutan Kelipatan', icon: '🌳', say: 'Kelipatan itu lompatan yang sama besar.', s: ['×', '7', '÷', '8'], c: ['#3F8F5B', '#BBF7D0'], needle: ['#15803D', 'Jarum Rimba'], move: ['Akar Berganda!', 'Badai Daun!'] },
    'math/2d-shapes': { name: 'Kota Bentuk', icon: '🔷', say: 'Hitung sisinya, cari cerminnya.', s: ['▲', '■', '⬟', '⬢'], c: ['#6D5BD0', '#DDD6FE'], needle: ['#7C3AED', 'Jarum Cermin'], move: ['Sudut Tajam!', 'Pantulan Simetri!'] },
    'math/3d-shapes': { name: 'Tambang Kristal', icon: '💎', say: 'Sisi, rusuk, titik sudut: hitung satu per satu.', s: ['6', '12', '8', '5'], c: ['#4B7F8C', '#A5F3FC'], needle: ['#0D9488', 'Jarum Kristal Biru'], move: ['Ledakan Kristal!', 'Kubus Jatuh!'] },
    'math/area-perimeter': { name: 'Ladang Petak', icon: '🌾', say: 'Luas isinya, keliling tepinya.', s: ['cm²', 'cm', 'm²', 'm'], c: ['#A3812B', '#FDE68A'], needle: ['#CA8A04', 'Jarum Panen'], move: ['Bajak Petak!', 'Pagar Keliling!'] }
  };

  /* ---------- tampilan bawaan ---------- */
  var FOGS = [['#8B7BD8', '#C4B5FD'], ['#3FA7A0', '#99F6E4'], ['#D08A2E', '#FDE68A'], ['#5865A8', '#C7D2FE'], ['#B45C7A', '#FBCFE8']];
  var LOOK = [['#FFDBAC', 'jabrik', '#1E293B'], ['#A86B3C', 'bob', '#3F2A1D'], ['#F1C27D', 'kuncir', '#7C2D12'], ['#6F4424', 'pendek', '#1E293B'], ['#D9A066', 'panjang', '#B45309']];
  function hut(icon, c) {
    return D.tree(176, 0.9, '#2F855A', '#48A56E') + palm(226, 66) + R(262, 80, 76, 50, '#FDE9C8') + R(262, 80, 14, 50, '#F0D3A4') + R(254, 70, 92, 12, c) + R(266, 59, 68, 12, c) + R(282, 49, 36, 11, c) + R(292, 102, 18, 28, '#7C2D12') +
      R(372, 92, 6, 38, '#7C4A21') + R(352, 58, 46, 36, '#FEF3C7') + R(352, 58, 46, 5, c) + T(375, 87, icon, 22) + palm(424, 52) + D.flower(246, 16, '#FB7185') + D.flower(412, 14, '#FACC15');
  }
  function guide(icon, c, n) {   // penjelajah: topi lebar + bendera pulau
    var k = LOOK[n % LOOK.length];
    return K.fig('master', K.human({ skin: k[0], hair: k[1], hairC: k[2], flat: true, cloak: c, trim: '#FEF3C7', pants: '#44403C', face: n % 2 ? 'happy' : 'normal',
      hat: [cub(88, 6, 80, '#D6B27A', { y: -32 }), cub(60, 18, 54, '#E7C892', { y: -43 }), cub(62, 6, 56, c, { y: -36 }), cub(40, 7, 36, '#E7C892', { y: -55 })],
      tool: group(0, 38, 4, '', [cub(6, 96, 6, '#92400E', { y: -32 }), cub(40, 32, 5, '#FEF3C7', { x: 22, y: -64, front: sign(icon) })], 'rotateX(-12deg) rotateZ(10deg)') }));
  }
  function theme(isl, n) {
    var t = TEMA[isl.id] || {}, icon = t.icon || isl.icon || isl.emoji || '🏝️', c = t.c || FOGS[n % FOGS.length], name = t.name || 'Pulau ' + isl.title, color = (t.needle || [c[0]])[0];
    return { name: name, t: name, icon: icon, who: t.who || 'Penjaga ' + name, m: t.who || 'Penjaga ' + name, say: t.say || 'Baca soalnya pelan-pelan, lalu bayangkan gambarnya.', hi: t.hi || 'Selamat datang di ' + name + '! Di sini kamu belajar: ' + isl.desc,
      fog: { c: c, s: t.s || ['?', '1', '2', '3'] }, needle: t.needle || [c[0], 'Jarum ' + isl.title], move: t.move || ['Serangan Tepat!', 'Tebasan Angka!'],
      sky: t.sky || ['#172554', c[0], '#7DD3FC', c[1]], ground: t.ground, door: t.door, custom: !!t.teacher,
      art: t.art ? t.art() : hut(icon, color), moving: t.moving || '<div class="deco bird" style="left:214px;top:14px"></div><div class="deco bird b2" style="left:332px;top:28px"></div>',
      teacher: t.teacher || function () { return guide(icon, color, n); } };
  }

  function isle(t) {   // gambar pulau untuk peta
    var g = (t.ground || ['#5AA469', '#7CC47F']);
    return '<svg viewBox="116 -18 368 206" aria-hidden="true">' + R(128, 172, 344, 8, '#fff', 0.45) + R(150, 182, 300, 5, '#fff', 0.3) +
      R(136, 130, 328, 14, g[0]) + R(136, 130, 328, 5, g[1]) + R(150, 144, 300, 13, '#E9C98F') + R(168, 157, 264, 11, '#C99A5B') + R(196, 168, 208, 8, '#A87B43') + t.art + '</svg>';
  }

  /* ---------- peti terkunci ---------- */
  function chest(n) {
    var k = [cub(116, 54, 74, '#92400E', { y: 48 }), cub(120, 8, 78, '#F59E0B', { y: 24 }), cub(120, 8, 78, '#B45309', { y: 72 }), cub(100, 12, 58, '#FBBF24', { y: 16 }), cub(16, 16, 16, '#FDE047', { x: -24, y: 6, rz: 20 }), cub(14, 14, 14, '#22D3EE', { x: 20, y: 6, rz: 45 })];
    k.push(group(0, 20, -37, 'lid', [cub(118, 30, 76, '#A8551B', { y: -15, z: 37 }), cub(122, 8, 80, '#F59E0B', { y: -4, z: 37 }), cub(14, 34, 80, '#F59E0B', { x: -38, y: -15, z: 37 }), cub(14, 34, 80, '#F59E0B', { x: 38, y: -15, z: 37 })]));
    for (var i = 0; i < n; i++) k.push(group((i - (n - 1) / 2) * 27, 50, 40, 'lock k' + i, [cub(14, 5, 6, '#94A3B8', { y: -14 }), cub(4, 10, 6, '#94A3B8', { x: -6, y: -9 }), cub(4, 10, 6, '#94A3B8', { x: 6, y: -9 }), cub(22, 20, 10, '#E2E8F0', { y: 4, front: '<svg viewBox="0 0 22 20"><circle cx="11" cy="8" r="3.5" fill="#1E293B"/><path d="M9.5 9h3l1 7h-5z" fill="#1E293B"/></svg>' })]));
    return K.fig('chest', k);
  }

  /* ---------- jembatan ---------- */
  function bridge(t, n) {
    var b = document.createElement('section'); b.className = 'arena pa br';
    var h = '<div class="dawn"></div><div class="orb moon"></div><div class="orb sun"></div><div class="cl"></div><div class="cl c2"></div><div class="river"><i></i><i></i><i></i></div><div class="bank l"></div><div class="bank r"></div>';
    for (var i = 0; i < n; i++) h += '<div class="slot" style="left:' + (24 + i * 52 / n) + '%;width:' + 52 / n + '%"></div>';
    b.innerHTML = h;
    b.insertBefore(D.scene(0, { art: t.art, move: t.moving }), b.querySelector('.river'));
    return b;
  }

  window.PADunia = { theme: theme, isle: isle, chest: chest, bridge: bridge, scene: function (t) { return D.scene(0, { art: t.art, move: t.moving }); } };
})();
