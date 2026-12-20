/*
 * PENJAGA ANGKA · TEMA PULAU (nama, guru, Kabut, latar)
 * Kunci TEMA = id modul di shared/menu-data.js. Pulau yang belum punya tema memakai tampilan bawaan, jadi materi baru langsung bisa dimainkan.
 * Semua isi tema boleh kosong. Yang bisa diisi:
 *   name   nama pulau                       who    nama guru                say   ucapan guru (pengingat inti materi)
 *   hi     sambutan guru di kemah           s      simbol yang dicuri Kabut  c     [warna Kabut, warna muda]
 *   needle [warna, nama] senjata hadiah     move   teriakan serangan        sky   [malam atas, malam bawah, fajar atas, fajar bawah]
 *   art()  latar SVG 600 × 130 (tanah di y = 130)     moving  HTML bagian yang bergerak    still  pengganti bagian bergerak di peta    teacher()  figur guru
 *   Tempat khusus (bukan pulau): 'gua' (Gua Campuran), 'menara' (Menara EASE), 'akhir' (Naga Kabut). PADunia.dragon(ikon, jinak) → figur naga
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
      s: ['−5', '100', '0', '×10'], c: ['#5B7A99', '#CBD5E1'], needle: ['#0891B2', 'Summit Blade'], move: ['Summit Jump!', 'Avalanche!'], sky: ['#0F1E3D', '#3B5B8C', '#7DD3FC', '#E0F2FE'],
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
      s: ['12', '3', '6', '9'], c: ['#D06A9C', '#FBCFE8'], needle: ['#DB2777', 'Twin Star Blade'], move: ['Twin Spin!', 'Double Strike!'], sky: ['#2A1745', '#8B3B7A', '#7DD3FC', '#FBCFE8'],
      art: function () { return D.art(3); }, moving: '<div class="deco cart" style="left:282px;top:80px"></div>',
      teacher: function () { return F.master(3); },
      door: ['penjaga-waktu.html', '🕰️ Pintu ke Penjaga Waktu', 'Game khusus jam: 7 bab dan Raja Kabut. Pendekar dan koinmu sama.']
    },
    'math/fractions': {
      name: 'Pulau Kue', who: 'Lapis, pembagi kue', say: 'Bagi rata dulu, baru hitung potongannya.', hi: 'Semua di sini terbuat dari kue! Syaratnya satu: setiap potongan harus sama besar.',
      s: ['½', '¼', '%', '⅔'], c: ['#C2703D', '#FED7AA'], needle: ['#BE185D', 'Strawberry Blade'], move: ['Perfect Slice!', 'Cake Cannon!'], sky: ['#3B1D2E', '#B4536A', '#FBCFE8', '#FEF9C3'], ground: ['#E9A8C4', '#FBCFE8'],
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
    'math/add-subtract': {
      name: 'Pelabuhan Hitung', icon: '⚓', who: 'Kapten Dela, penghitung muatan', say: 'Cek lagi dengan kebalikannya.', hi: 'Kapal datang membawa peti, kapal pergi membawa peti. Tugas kita: hitung semuanya dengan tepat!',
      s: ['+', '−', '=', '?'], c: ['#3B6EA5', '#BAE6FD'], needle: ['#1D4ED8', 'Anchor Blade'], move: ['Wave Crash!', 'Anchor Drop!'], sky: ['#0B2447', '#2F6690', '#7DD3FC', '#FDE68A'], ground: ['#B58352', '#D6A871'],
      art: function () {   // mercusuar, derek, kapal peti + dan −
        function box(x, y, t, c) { return R(x, y, 28, 20, c) + R(x, y, 28, 4, 'rgba(255,255,255,.35)') + T(x + 14, y + 16.5, t, 15, '#fff'); }
        return R(340, 118, 130, 12, '#0EA5E9') + R(340, 118, 130, 3, '#BAE6FD') +
          R(168, 40, 34, 90, '#F8FAFC') + R(168, 58, 34, 16, '#DC2626') + R(168, 92, 34, 16, '#DC2626') + R(160, 34, 50, 7, '#1E293B') + R(172, 16, 26, 18, '#FDE047') + R(166, 8, 38, 9, '#B91C1C') + R(178, 112, 14, 18, '#44403C') +
          R(232, 14, 9, 116, '#F59E0B') + R(206, 14, 118, 8, '#F59E0B') + R(208, 22, 18, 14, '#64748B') + R(241, 30, 8, 8, '#B45309') + R(249, 22, 8, 8, '#B45309') + R(224, 120, 26, 10, '#B45309') +
          R(262, 110, 28, 20, '#2563EB') + T(276, 126.5, '8', 15, '#fff') + R(292, 110, 28, 20, '#16A34A') + T(306, 126.5, '5', 15, '#fff') + box(277, 90, '+', '#DC2626') +
          R(352, 102, 104, 10, '#1E3A8A') + R(360, 112, 88, 10, '#1E40AF') + R(352, 99, 104, 4, '#F8FAFC') + box(362, 79, '−', '#7C3AED') + box(392, 79, '=', '#EA580C') + R(428, 72, 20, 27, '#F8FAFC') + R(432, 77, 12, 8, '#7DD3FC') + R(432, 56, 10, 16, '#DC2626');
      },
      still: R(300, 22, 3, 28, '#1E293B') + R(291, 50, 21, 16, '#EA580C') + R(291, 50, 21, 4, '#FDBA74'),
      moving: '<div class="deco hook" style="left:300px;top:32px"></div><div class="deco puff" style="left:430px;top:42px"></div><div class="deco puff p2" style="left:430px;top:42px"></div>',
      teacher: function () {   // topi kapten + jangkar
        return K.fig('master', K.human({ skin: '#8D5524', hair: 'bob', hairC: '#1E293B', flat: true, cloak: '#1E3A8A', trim: '#FBBF24', pants: '#F8FAFC', face: 'happy',
          hat: [cub(66, 12, 60, '#1E293B', { y: -34 }), cub(78, 14, 72, '#F8FAFC', { y: -47 }), cub(58, 5, 22, '#0F172A', { y: -27, z: 38 }), cub(16, 14, 5, '#FBBF24', { y: -36, z: 32, front: sign('⚓', 22) })],
          tool: group(0, 38, 4, '', [cub(8, 70, 8, '#94A3B8', { y: -26 }), cub(30, 7, 8, '#CBD5E1', { y: -44 }), cub(18, 18, 6, '#CBD5E1', { y: -66, rz: 45 }), cub(52, 9, 9, '#94A3B8', { y: 8 }), cub(9, 18, 9, '#CBD5E1', { x: -25, y: -2, rz: -20 }), cub(9, 18, 9, '#CBD5E1', { x: 25, y: -2, rz: 20 })], 'rotateX(-14deg) rotateZ(10deg)') }));
      }
    },
    'math/multiplication': {
      name: 'Hutan Kelipatan', icon: '🌳', who: 'Rimba, penjaga pohon kali', say: 'Kelipatan itu lompatan yang sama besar.', hi: 'Di hutan ini, setiap dahan punya jumlah buah yang sama. Jadi tidak perlu dihitung satu-satu!',
      s: ['×', '7', '÷', '8'], c: ['#3F8F5B', '#BBF7D0'], needle: ['#15803D', 'Jungle Blade'], move: ['Root Rumble!', 'Leaf Storm!'], sky: ['#052E2B', '#1F6F54', '#A7F3D0', '#FEF9C3'], ground: ['#3F8F4F', '#6BBF6F'],
      art: function () {   // rumah pohon 3 × 4 buah, batu lompat 3 6 9 12
        var s = '', r, c;
        s += R(286, 60, 28, 70, '#7C4A21') + R(286, 60, 8, 70, '#653A18') + R(272, 118, 56, 12, '#653A18');
        s += R(222, 6, 156, 58, '#15803D') + R(238, -6, 124, 14, '#22A355') + R(210, 24, 180, 28, '#15803D') + R(222, 60, 156, 6, '#166534');
        for (r = 0; r < 3; r++) for (c = 0; c < 4; c++) s += R(240 + c * 34, 2 + r * 20, 13, 13, '#EF4444') + R(245 + c * 34, -1 + r * 20, 3, 4, '#FDE047');
        s += R(252, 78, 34, 5, '#92400E') + R(256, 66, 4, 12, '#92400E') + R(314, 88, 10, 5, '#92400E') + R(322, 72, 46, 22, '#92400E') + T(345, 88, '3 × 4', 14, '#FEF3C7') + R(293, 96, 14, 22, '#FDE68A');
        s += [3, 6, 9, 12].map(function (n, i) { var h = 14 + i * 5; return R(368 + i * 28, 130 - h, 24, h, '#78716C') + R(368 + i * 28, 130 - h, 24, 5, '#A8A29E') + T(380 + i * 28, 130 - h + 16, n, 11, '#fff'); }).join('');
        return D.tree(134, 1.25, '#166534', '#22A355') + D.tree(176, 0.9, '#2F855A', '#48A56E') + s + R(206, 120, 5, 10, '#FEF3C7') + R(200, 113, 17, 8, '#DC2626') + R(226, 122, 4, 8, '#FEF3C7') + R(221, 116, 14, 7, '#DC2626');
      },
      moving: '<div class="deco leaf" style="left:232px;top:56px"></div><div class="deco leaf l2" style="left:352px;top:50px"></div>',
      teacher: function () {   // mahkota daun + tongkat bercabang
        return K.fig('master', K.human({ skin: '#6F4424', hair: 'kepang', hairC: '#3F2A1D', flat: true, cloak: '#15803D', trim: '#BBF7D0', pants: '#713F12', face: 'normal', width: 46,
          hat: [cub(68, 10, 62, '#22A355', { y: -30 }), cub(26, 12, 24, '#4ADE80', { x: -18, y: -42, rz: -16 }), cub(26, 12, 24, '#16A34A', { x: 16, y: -42, rz: 14 }), cub(18, 22, 16, '#4ADE80', { y: -50 }), cub(10, 10, 10, '#EF4444', { x: -24, y: -32, z: 30 }), cub(10, 10, 10, '#EF4444', { x: 24, y: -32, z: 30 })],
          tool: group(0, 38, 4, '', [cub(8, 96, 8, '#92400E', { y: -26 }), cub(7, 30, 7, '#92400E', { x: -12, y: -80, rz: -38 }), cub(7, 30, 7, '#92400E', { x: 12, y: -80, rz: 38 }), cub(20, 16, 18, '#22A355', { x: -22, y: -96 }), cub(20, 16, 18, '#4ADE80', { x: 22, y: -96 }), cub(16, 14, 14, '#16A34A', { y: -80 })], 'rotateX(-12deg) rotateZ(10deg)') }));
      }
    },
    'math/2d-shapes': {
      name: 'Kota Bentuk', icon: '🔷', who: 'Lintang, arsitek cermin', say: 'Hitung sisinya, cari cerminnya.', hi: 'Semua gedung di kota ini dibangun dari bangun datar. Coba cari garis simetrinya!',
      s: ['▲', '■', '⬟', '⬢'], c: ['#6D5BD0', '#DDD6FE'], needle: ['#7C3AED', 'Mirror Blade'], move: ['Sharp Angle!', 'Mirror Strike!'], sky: ['#1E1B4B', '#6D5BD0', '#A5B4FC', '#FCE7F3'], ground: ['#8B83B8', '#C4B5FD'],
      art: function () {   // istana simetris, gedung bangun datar, garis cermin
        function P(pts, c) { return '<polygon points="' + pts + '" fill="' + c + '"/>'; }
        function half(m) { function X(x) { return m ? 600 - x : x; } function B(x, y, w, h, c) { return R(m ? 600 - x - w : x, y, w, h, c); }
          return B(236, 58, 34, 72, '#818CF8') + P([X(230), 58, X(276), 58, X(253), 30].join(' '), '#4F46E5') + B(246, 74, 14, 14, '#FDE047') + B(270, 76, 30, 54, '#A5B4FC') + B(278, 92, 12, 12, '#FDE047'); }
        var hex = [], oct = [], i; for (i = 0; i < 6; i++) hex.push((190 + 25 * Math.sin(i * Math.PI / 3)).toFixed(1) + ',' + (78 - 25 * Math.cos(i * Math.PI / 3)).toFixed(1));
        for (i = 0; i < 5; i++) oct.push((412 + 27 * Math.sin(i * Math.PI * 0.4)).toFixed(1) + ',' + (80 - 27 * Math.cos(i * Math.PI * 0.4)).toFixed(1));
        var tile = ''; for (i = 0; i < 12; i++) tile += P([232 + i * 11.4, 130, 243.4 + i * 11.4, 130, 237.7 + i * 11.4, 121].join(' '), i % 2 ? '#F472B6' : '#FDE047');
        return half(0) + half(1) + P('262 76 338 76 300 40', '#7C3AED') + R(288, 100, 24, 30, '#4338CA') + '<circle cx="300" cy="62" r="8" fill="#FDE047"/>' +
          '<path d="M300 -6V130" stroke="#DB2777" stroke-width="2.5" stroke-dasharray="7 5"/>' + tile +
          R(186, 100, 8, 30, '#64748B') + P(hex.join(' '), '#F59E0B') + T(190, 84, '6', 17, '#fff') + R(408, 100, 8, 30, '#64748B') + P(oct.join(' '), '#10B981') + T(412, 88, '5', 17, '#fff') + D.tree(134, 0.8, '#2F855A', '#48A56E') + D.tree(444, 0.8, '#2F855A', '#48A56E');
      },
      moving: '<div class="deco star" style="left:214px;top:8px"></div><div class="deco star b2" style="left:378px;top:8px"></div>',
      teacher: function () {   // topi segitiga + penggaris siku
        return K.fig('master', K.human({ skin: '#F1C27D', hair: 'panjang', hairC: '#312E81', flat: true, cloak: '#7C3AED', trim: '#FDE047', pants: '#4338CA', face: 'brave', width: 40,
          hat: [cub(66, 8, 60, '#FDE047', { y: -30 }), cub(54, 14, 48, '#4F46E5', { y: -41 }), cub(38, 13, 34, '#6366F1', { y: -54 }), cub(22, 12, 20, '#818CF8', { y: -66 }), cub(10, 10, 10, '#FDE047', { y: -77, rz: 45 })],
          tool: group(0, 38, 4, '', [cub(9, 92, 6, '#FBBF24', { y: -30, front: '<svg viewBox="0 0 9 92"><path d="M0 8h5M0 18h3M0 28h5M0 38h3M0 48h5M0 58h3M0 68h5M0 78h3" stroke="#78350F" stroke-width="1.6"/></svg>' }), cub(50, 9, 6, '#FBBF24', { x: 21, y: -72 }), cub(9, 46, 5, '#FCD34D', { x: 22, y: -52, rz: 45 })], 'rotateX(-12deg) rotateZ(8deg)') }));
      }
    },
    'math/3d-shapes': {
      name: 'Tambang Kristal', icon: '💎', who: 'Garnet, penambang kubus', say: 'Sisi, rusuk, titik sudut: hitung satu per satu.', hi: 'Kristal di sini berbentuk kubus, prisma, dan limas. Putar di kepalamu, lalu hitung sisinya!',
      s: ['6', '12', '8', '5'], c: ['#4B7F8C', '#A5F3FC'], needle: ['#0D9488', 'Sapphire Blade'], move: ['Crystal Blast!', 'Cube Drop!'], sky: ['#0B1120', '#155E75', '#67E8F9', '#E0E7FF'], ground: ['#64748B', '#94A3B8'],
      art: function () {   // mulut tambang, kristal kubus, limas, prisma
        function P(pts, c) { return '<polygon points="' + pts + '" fill="' + c + '"/>'; }
        function cube(x, y, a, c) { var d = a * 0.4; return P([x, y, x + a, y, x + a, y + a, x, y + a].join(' '), c[0]) + P([x, y, x + d, y - d, x + a + d, y - d, x + a, y].join(' '), c[1]) + P([x + a, y, x + a + d, y - d, x + a + d, y + a - d, x + a, y + a].join(' '), c[2]); }
        var C = ['#22D3EE', '#A5F3FC', '#0891B2'], V = ['#A78BFA', '#DDD6FE', '#7C3AED'];
        return R(214, 70, 172, 60, '#475569') + R(232, 42, 136, 30, '#556274') + R(258, 18, 84, 26, '#64748B') + R(214, 70, 14, 60, '#334155') + R(232, 42, 12, 28, '#3F4C5E') +
          R(266, 72, 68, 58, '#1E293B') + R(258, 64, 84, 10, '#92400E') + R(260, 72, 10, 58, '#A16207') + R(330, 72, 10, 58, '#A16207') + R(292, 76, 16, 14, '#FDE047') + R(296, 70, 8, 7, '#78350F') +
          cube(276, 34, 18, V) + R(248, 126, 104, 4, '#94A3B8') + cube(160, 96, 34, C) + cube(176, 72, 18, V) +
          P('396 130 436 130 416 78', '#F472B6') + P('436 130 450 120 416 78', '#BE185D') + P('140 130 156 130 148 100', '#FBCFE8') + P('352 130 380 130 366 92', '#34D399') + P('380 130 390 122 366 92', '#047857') + cube(438, 108, 22, C);
      },
      moving: '<div class="deco cart" style="left:282px;top:118px"></div><div class="deco star" style="left:186px;top:62px"></div><div class="deco star b3" style="left:414px;top:70px"></div>',
      teacher: function () {   // helm lampu + beliung
        return K.fig('master', K.human({ skin: '#D9A066', hair: 'pendek', hairC: '#B45309', flat: true, cloak: '#0F766E', trim: '#F59E0B', pants: '#334155', face: 'happy', width: 54,
          hat: [cub(76, 7, 70, '#F59E0B', { y: -28 }), cub(64, 20, 58, '#FBBF24', { y: -40 }), cub(44, 8, 40, '#FCD34D', { y: -53 }), cub(18, 16, 10, '#E2E8F0', { y: -38, z: 32 }), cub(11, 10, 5, '#FEF9C3', { y: -38, z: 39 }), cub(62, 14, 6, '#B45309', { y: 20, z: 27 })],
          tool: group(0, 38, 4, '', [cub(8, 88, 8, '#92400E', { y: -26 }), cub(12, 12, 34, '#94A3B8', { y: -68 }), cub(9, 12, 22, '#CBD5E1', { y: -63, z: 26, rx: -22 }), cub(9, 12, 22, '#CBD5E1', { y: -63, z: -26, rx: 22 })], 'rotateX(-20deg) rotateZ(16deg) rotateY(60deg)') }));
      }
    },
    'math/area-perimeter': {
      name: 'Ladang Petak', icon: '🌾', who: 'Pak Galuh, petani petak', say: 'Luas isinya, keliling tepinya.', hi: 'Ladang ini dibagi menjadi petak persegi. Isinya dihitung dengan luas, pagarnya dengan keliling.',
      s: ['cm²', 'cm', 'm²', 'm'], c: ['#A3812B', '#FDE68A'], needle: ['#CA8A04', 'Harvest Blade'], move: ['Field Breaker!', 'Harvest Slash!'], sky: ['#3B2307', '#A16207', '#7DD3FC', '#FEF3C7'], ground: ['#8A6A2F', '#C9A24A'],
      art: function () {   // papan ladang 5 × 3 petak berpagar, lumbung, kincir
        var s = '', i, j, col = ['#FACC15', '#84CC16', '#EAB308'];
        s += R(230, 34, 118, 74, '#78350F');
        for (j = 0; j < 3; j++) for (i = 0; i < 5; i++) s += R(235 + i * 22, 39 + j * 22, 20, 20, col[j]) + R(238 + i * 22, 45 + j * 22, 14, 3, 'rgba(120,53,15,.28)') + R(238 + i * 22, 52 + j * 22, 14, 3, 'rgba(120,53,15,.28)');
        s += R(238, 108, 8, 22, '#78350F') + R(332, 108, 8, 22, '#78350F') + R(271, 13, 36, 18, '#FEF3C7') + T(289, 27, '5 m', 14, '#78350F') + R(350, 62, 34, 18, '#FEF3C7') + T(367, 76, '3 m', 14, '#78350F');
        for (i = 0; i < 7; i++) s += R(228 + i * 19.4, 112, 5, 18, '#FEF3C7'); s += R(226, 117, 124, 4, '#FEF3C7');
        s += R(150, 84, 62, 46, '#DC2626') + '<polygon points="142 86 220 86 204 60 158 60" fill="#7F1D1D"/>' + R(168, 100, 26, 30, '#FEF3C7') + '<path d="M168 100L194 130M194 100L168 130" stroke="#DC2626" stroke-width="3"/>' + R(174, 68, 14, 12, '#FDE68A');
        s += '<polygon points="400 130 428 130 420 62 408 62" fill="#E2E8F0"/>' + R(406, 54, 16, 9, '#B45309') + R(409, 112, 10, 18, '#92400E');
        return s + [382, 392, 438, 448].map(function (x, k) { return R(x, 108 - k % 2 * 6, 3, 22 + k % 2 * 6, '#A16207') + R(x - 2, 98 - k % 2 * 6, 7, 12, '#FACC15'); }).join('');
      },
      still: R(409, 28, 10, 60, '#FEF3C7') + R(384, 53, 60, 10, '#FEF3C7') + R(408, 52, 12, 12, '#B45309'),
      moving: '<div class="deco mill" style="left:384px;top:28px"><i></i><i></i></div>',
      teacher: function () {   // caping + garpu jerami
        return K.fig('master', K.human({ skin: '#B97A4B', hair: 'pendek', hairC: '#E2E8F0', flat: true, cloak: '#CA8A04', trim: '#FEF3C7', pants: '#1D4ED8', face: 'happy', width: 50,
          hat: [cub(104, 6, 96, '#E7C892', { y: -29 }), cub(82, 8, 76, '#D6B27A', { y: -36 }), cub(58, 9, 54, '#E7C892', { y: -44 }), cub(34, 9, 32, '#D6B27A', { y: -52 }), cub(14, 8, 14, '#B45309', { y: -60 })],
          tool: group(0, 38, 4, '', [cub(7, 92, 7, '#92400E', { y: -26 }), cub(36, 7, 7, '#94A3B8', { y: -70 }), cub(5, 26, 5, '#CBD5E1', { x: -15, y: -84 }), cub(5, 30, 5, '#CBD5E1', { y: -86 }), cub(5, 26, 5, '#CBD5E1', { x: 15, y: -84 })], 'rotateX(-14deg) rotateZ(12deg)') }));
      }
    }
  };

  /* ---------- tempat khusus ---------- */
  function gem(x, y, h, c) { return '<polygon points="' + (x - h / 3) + ' ' + y + ' ' + (x - h / 3) + ' ' + (y - h * 0.65) + ' ' + x + ' ' + (y - h) + ' ' + (x + h / 3) + ' ' + (y - h * 0.65) + ' ' + (x + h / 3) + ' ' + y + '" fill="' + c + '"/><polygon points="' + (x - h / 3) + ' ' + y + ' ' + (x - h / 3) + ' ' + (y - h * 0.65) + ' ' + x + ' ' + (y - h) + ' ' + x + ' ' + y + '" fill="#fff" opacity=".35"/>'; }
  TEMA.gua = {
    name: 'Gua Campuran', icon: '💎', who: 'Tiko', say: 'Soal yang dulu salah, hari ini kita taklukkan!', hi: 'Setiap hari ada 10 soal baru dari semua pulau. Yang dulu pernah salah muncul lebih dulu.', c: ['#7C6BC4', '#C4B5FD'],
    move: ['Crystal Crash!', 'Cave Breaker!', 'Echo Strike!'], sky: ['#0B0A1F', '#312E81', '#4C1D95', '#A78BFA'], ground: ['#3F3A63', '#5B5490'],
    art: function () {
      return R(168, 74, 264, 56, '#3B3A55') + R(190, 46, 220, 30, '#4B4A6B') + R(222, 22, 150, 26, '#5C5B80') + R(256, 4, 84, 20, '#4B4A6B') + R(250, 62, 100, 68, '#0F0B24') + R(264, 50, 72, 14, '#0F0B24') + R(282, 92, 36, 38, '#1E1B4B') + R(290, 100, 20, 30, '#4338CA') +
        gem(206, 130, 46, '#22D3EE') + gem(230, 130, 28, '#F472B6') + gem(372, 130, 40, '#FACC15') + gem(398, 130, 54, '#A78BFA') + gem(186, 74, 20, '#F472B6') + gem(414, 74, 22, '#34D399') + gem(300, 4, 18, '#22D3EE') + R(240, 78, 5, 18, '#92400E') + R(237, 68, 11, 12, '#FDE047') + R(355, 78, 5, 18, '#92400E') + R(352, 68, 11, 12, '#FDE047');
    },
    moving: '<div class="deco star" style="left:228px;top:34px"></div><div class="deco star b2" style="left:366px;top:20px"></div><div class="deco star b3" style="left:300px;top:66px"></div>',
    teacher: function () { return F.owl(); }
  };
  TEMA.menara = {
    name: 'Menara EASE', icon: '🗼', who: 'Tiko', say: 'Kamu sudah mencoba soal ujian yang asli. Hebat!', hi: 'Setiap lantai berisi soal EASE yang asli. Tanpa bantuan, seperti ujian sungguhan, tetapi tanpa batas waktu.', c: ['#0E7490', '#A5F3FC'],
    needle: ['#0EA5E9', 'Sky Tower Blade'], move: ['Tower Break!', 'Sky Strike!', 'Exam Crusher!'], sky: ['#0C1A3A', '#1D4E89', '#7DD3FC', '#E0F2FE'], ground: ['#4F8A6B', '#7CC47F'],
    art: function () {
      var s = R(226, 104, 148, 26, '#94A3B8') + R(226, 104, 148, 6, '#E2E8F0'), i;
      [[240, 74, 120], [250, 46, 100], [260, 18, 80], [270, -6, 60]].forEach(function (f, k) { s += R(f[0], f[1], f[2], 31, k % 2 ? '#CBD5E1' : '#E2E8F0') + R(f[0] - 6, f[1], f[2] + 12, 6, '#0E7490'); for (i = 0; i < 3 - (k > 1 ? 1 : 0); i++) s += R(f[0] + f[2] * (i + 0.5) / (3 - (k > 1 ? 1 : 0)) - 5, f[1] + 11, 10, 14, '#FDE047'); });
      return s + R(287, 106, 26, 24, '#7C2D12') + R(298, -18, 4, 14, '#334155') + R(302, -18, 22, 10, '#DC2626') + D.tree(176, 0.9, '#2F855A', '#48A56E') + D.tree(424, 0.8, '#2F855A', '#48A56E') + R(384, 96, 5, 34, '#7C4A21') + R(364, 74, 46, 24, '#FEF3C7') + T(387, 91, 'EASE', 14);
    },
    teacher: function () { return F.owl(); }
  };
  TEMA.akhir = {
    name: 'Naga Kabut', icon: '🐉', who: 'Naga Awan', say: 'Terima kasih sudah mengusir kabutku. Ayo terbang bersama!', hi: 'Kabut terakhir berkumpul menjadi seekor naga. Satu soal dari setiap pulau untuk menjinakkannya.', c: ['#4C3A86', '#8B7BD8'],
    needle: ['#A855F7', 'Dragon Blade'], move: ['Dragon Breaker!', 'Island Force!', 'Number Master!'], sky: ['#0B0715', '#4A1D5E', '#7DD3FC', '#FBCFE8'], ground: ['#4A3D73', '#6D5BA3'],
    art: function () {
      return '<polygon points="130 130 204 34 262 130" fill="#2E2450"/><polygon points="340 130 412 20 474 130" fill="#2E2450"/><polygon points="188 55 204 34 219 59 204 66" fill="#A78BFA"/><polygon points="396 45 412 20 428 47 412 56" fill="#A78BFA"/>' +
        R(226, 58, 18, 72, '#6D5BA3') + R(356, 58, 18, 72, '#6D5BA3') + R(220, 48, 30, 11, '#8B7BD8') + R(350, 48, 30, 11, '#8B7BD8') + R(214, 34, 172, 14, '#5B4B8A') + R(234, 22, 132, 12, '#8B7BD8') + gem(300, 22, 26, '#F0ABFC') + R(229, 76, 12, 12, '#FDE047') + R(359, 76, 12, 12, '#FDE047');
    },
    moving: '<div class="deco mist" style="left:190px;top:96px"></div><div class="deco mist m2" style="left:330px;top:78px"></div>',
    teacher: function () { return dragon([], true); }
  };
  // naga balok dari kabut. Ikon pulau melayang di sekitarnya (.f0, .f1, …) dan direbut satu per satu. jinak = naga awan yang ramah
  function dragon(icons, tame) {
    var c = tame ? '#E0F2FE' : '#5B4692', l = tame ? '#FFFFFF' : '#8B7BD8', d = tame ? '#7DD3FC' : '#3B2A6B', h = tame ? '#FDE68A' : '#FEF3C7', e = tame ? '#1E293B' : '#FDE047';
    var eyes = '<svg viewBox="0 0 76 46">' + (tame ? '<path d="M12 20q7-9 14 0M50 20q7-9 14 0" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/><rect x="4" y="26" width="10" height="6" fill="#FBCFE8"/><rect x="62" y="26" width="10" height="6" fill="#FBCFE8"/>' : '<path d="M8 8l22 9v9H8zM68 8l-22 9v9h22z" fill="' + e + '"/><rect x="18" y="16" width="6" height="10" fill="#1E1B4B"/><rect x="52" y="16" width="6" height="10" fill="#1E1B4B"/>') + '</svg>';
    var nose = '<svg viewBox="0 0 60 26"><rect x="13" y="5" width="7" height="6" fill="' + d + '"/><rect x="40" y="5" width="7" height="6" fill="' + d + '"/>' + (tame ? '<path d="M20 17q10 8 20 0" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>' : '<path d="M6 26l5-9 5 9zM44 26l5-9 5 9z" fill="#fff"/>') + '</svg>';
    var k = [cub(88, 48, 60, c, { y: 50, z: -8 }), cub(52, 44, 6, l, { y: 50, z: 24 }), cub(52, 30, 46, c, { y: 16, z: -6 }), cub(76, 46, 58, c, { y: -20, front: eyes }), cub(60, 26, 30, l, { y: -2, z: 42, front: nose }), cub(52, 9, 24, d, { y: 15, z: 38 }), cub(26, 14, 20, l, { x: -28, y: 72, z: 14 }), cub(26, 14, 20, l, { x: 28, y: 72, z: 14 }),
      cub(12, 14, 12, d, { y: -50, z: 8 }), cub(12, 18, 12, d, { y: -50, z: -12 }), cub(12, 16, 12, d, { y: 14, z: -34 }), cub(34, 26, 30, c, { x: 56, y: 58, z: -30 }), cub(26, 20, 24, l, { x: 80, y: 46, z: -38 }), cub(18, 16, 18, d, { x: 96, y: 30, z: -42, rz: 45 })];
    [-1, 1].forEach(function (s) {
      k.push(cub(12, 26, 12, h, { x: s * 28, y: -54, z: -8, rz: s * 14 }), cub(9, 20, 9, h, { x: s * 36, y: -74, z: -8, rz: s * 26 }), cub(16, 12, 10, d, { x: s * 46, y: -14, z: -4 }), cub(26, 4, 4, h, { x: s * 42, y: 4, z: 48, rz: s * 14 }));
      k.push(group(s * 40, 24, -26, 'wing big ' + (s < 0 ? 'l' : 'r'), [cub(84, 10, 9, d, { x: s * 40, y: -28, rz: s * -34 }), cub(60, 44, 4, l, { x: s * 38, y: -6, rz: s * -22 }), cub(36, 36, 4, c, { x: s * 24, y: 16, rz: s * -12 }), cub(9, 46, 8, d, { x: s * 72, y: -30, rz: s * 18 })]));
    });
    var g = [group(0, 6, 0, 'fogbody', k)], P = [[-58, -92], [-88, -70], [-106, -40], [-116, -8], [-114, 26], [-104, 60], [106, -34], [114, 0], [-140, -58], [-148, -22], [-148, 14], [-138, 48], [-120, -92]];
    icons.forEach(function (t, i) { var p = P[i % P.length]; g.push(group(p[0], p[1], 26, 'float f' + i, [cub(28, 28, 12, '#FEF3C7', { front: sign(t, 24) })])); });
    return K.fig('monster boss king naga' + (tame ? ' tame' : ''), g);
  }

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
      fog: { c: c, s: t.s || ['?', '1', '2', '3'] }, needle: t.needle || [c[0], isl.title + ' Blade'], move: t.move || ['Perfect Hit!', 'Number Slash!'],
      sky: t.sky || ['#172554', c[0], '#7DD3FC', c[1]], ground: t.ground, door: t.door, custom: !!t.teacher,
      art: t.art ? t.art() : hut(icon, color), still: t.still || '', moving: t.moving || '<div class="deco bird" style="left:214px;top:14px"></div><div class="deco bird b2" style="left:332px;top:28px"></div>',
      teacher: t.teacher || function () { return guide(icon, color, n); } };
  }

  function isle(t) {   // gambar pulau untuk peta
    var g = (t.ground || ['#5AA469', '#7CC47F']);
    return '<svg viewBox="116 -18 368 206" aria-hidden="true">' + R(128, 172, 344, 8, '#fff', 0.45) + R(150, 182, 300, 5, '#fff', 0.3) +
      R(136, 130, 328, 14, g[0]) + R(136, 130, 328, 5, g[1]) + R(150, 144, 300, 13, '#E9C98F') + R(168, 157, 264, 11, '#C99A5B') + R(196, 168, 208, 8, '#A87B43') + t.art + t.still + '</svg>';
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

  window.PADunia = { theme: theme, isle: isle, chest: chest, bridge: bridge, dragon: dragon, scene: function (t) { return D.scene(0, { art: t.art, move: t.moving }); } };
})();
