/*
 * PENJAGA WAKTU · FIGUR BALOK 3D
 * Semua tokoh di sini desain asli untuk game ini, disusun dari balok CSS 3D (tanpa gambar / library).
 *   PWFigur.hero({sex: 'l'|'p', skin, hair, hairC, cloak, needle, hat, back, weapon, suit, aura})
 *   PWFigur.lite(fig, sisi): buang sisi balok yang tak pernah terlihat (2 = simpan sisi kanan, 3 = kiri) supaya ringan
 *   PWFigur.master(1..7) · PWFigur.monster(bab, bos; bab 8 = Raja Kabut) · PWFigur.cloud() · PWFigur.owl()
 *   PWFigur.monster({c: [warna, warna muda], s: ['½', ...]}, bos): Kabut untuk pulau mana pun · PWFigur.make = {cub, group, fig, human}: bahan tokoh baru
 * Setiap fungsi mengembalikan elemen .fig (titik tengah = tengah badan).
 */
(function () {
  'use strict';

  function div(cls) { var e = document.createElement('div'); if (cls) e.className = cls; return e; }
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16), t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    var r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function m(c) { return Math.round(c + (t - c) * p); }
    return 'rgb(' + m(r) + ',' + m(g) + ',' + m(b) + ')';
  }

  // satu balok: lebar, tinggi, tebal, warna, {x,y,z,rx,ry,rz,front}
  function cub(w, h, d, c, o) {
    o = o || {};
    var e = div('cub');
    if (o.mat) { e.classList.add('m-' + o.mat); e.style.color = c; }   // bahan khusus: neon, gal (galaksi), ice, gold
    e.style.cssText += 'width:' + w + 'px;height:' + h + 'px;left:' + (-w / 2) + 'px;top:' + (-h / 2) + 'px;transform:translate3d(' +
      (o.x || 0) + 'px,' + (o.y || 0) + 'px,' + (o.z || 0) + 'px) rotateX(' + (o.rx || 0) + 'deg) rotateY(' + (o.ry || 0) + 'deg) rotateZ(' + (o.rz || 0) + 'deg)';
    [
      [w, h, 'translateZ(' + d / 2 + 'px)', 0],
      [w, h, 'rotateY(180deg) translateZ(' + d / 2 + 'px)', -0.25],
      [d, h, 'rotateY(90deg) translateZ(' + w / 2 + 'px)', -0.18],
      [d, h, 'rotateY(-90deg) translateZ(' + w / 2 + 'px)', -0.12],
      [w, d, 'rotateX(90deg) translateZ(' + h / 2 + 'px)', 0.25],
      [w, d, 'rotateX(-90deg) translateZ(' + h / 2 + 'px)', -0.35]
    ].forEach(function (f, i) {
      var s = document.createElement('i');
      s.style.cssText = 'width:' + f[0] + 'px;height:' + f[1] + 'px;left:' + (w - f[0]) / 2 + 'px;top:' + (h - f[1]) / 2 + 'px;transform:' + f[2] + ';background:' + (f[3] ? shade(c, f[3]) : c);
      if (i === 0 && o.front) s.innerHTML = o.front;
      e.appendChild(s);
    });
    return e;
  }
  // kelompok dengan titik putar; isi dimasukkan ke .joint supaya bisa dianimasikan
  function group(x, y, z, cls, kids, tf) {
    var g = div('grp'), j = div('joint ' + (cls || ''));
    g.style.transform = 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px) ' + (tf || '');
    kids.forEach(function (k) { if (k) j.appendChild(k); });
    g.appendChild(j);
    return g;
  }
  function fig(cls, kids) {
    var f = div('fig ' + cls), r = div('rot'), b = div('bod');   // .bod = badan yang melompat, condong, dan memutar
    kids.forEach(function (k) { if (k) b.appendChild(k); });
    r.appendChild(b);
    f.appendChild(div('shadow'));
    f.appendChild(r);
    return f;
  }

  /* ---------------- wajah ---------------- */
  function face(kind) {
    var eyes = {
      normal: '<ellipse cx="18" cy="28" rx="5" ry="7" fill="#1E293B"/><ellipse cx="42" cy="28" rx="5" ry="7" fill="#1E293B"/><circle cx="20" cy="25" r="2" fill="#fff"/><circle cx="44" cy="25" r="2" fill="#fff"/>',
      girl: '<ellipse cx="18" cy="29" rx="5.5" ry="7.5" fill="#1E293B"/><ellipse cx="42" cy="29" rx="5.5" ry="7.5" fill="#1E293B"/><circle cx="20" cy="26" r="2.3" fill="#fff"/><circle cx="44" cy="26" r="2.3" fill="#fff"/><path d="M13 24l-6-4M12 29l-6-1M47 24l6-4M48 29l6-1" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>',
      happy: '<path d="M11 30q7-9 14 0M35 30q7-9 14 0" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>',
      brave: '<path d="M10 18l14 3M50 18l-14 3" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/><circle cx="18" cy="30" r="5" fill="#1E293B"/><circle cx="42" cy="30" r="5" fill="#1E293B"/>'
    }[kind] || '';
    return '<svg viewBox="0 0 60 54">' + eyes + '<ellipse cx="10" cy="38" rx="5" ry="3" fill="#FB7185" opacity=".5"/><ellipse cx="50" cy="38" rx="5" ry="3" fill="#FB7185" opacity=".5"/><path d="M23 41q7 6 14 0" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/></svg>';
  }
  var EMBLEM = '<svg viewBox="0 0 40 40"><circle cx="20" cy="17" r="9" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><path d="M20 17V11M20 17h4" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/></svg>';

  /* ---------------- rambut ---------------- */
  function hairParts(style, c, y, flat) {   // flat: rambut atas diratakan karena tertutup topi
    var top = y - 29, p = [
      cub(64, 12, 58, c, { y: top }),
      cub(64, 34, 8, c, { y: y - 8, z: -29 }),
      cub(7, 24, 46, c, { x: -31, y: y - 14, z: -6 }),
      cub(7, 24, 46, c, { x: 31, y: y - 14, z: -6 }),
      cub(40, 9, 5, c, { x: -10, y: y - 21, z: 29 })
    ];
    if (style === 'panjang') p.push(cub(64, 44, 9, c, { y: y + 22, z: -29 }), cub(8, 40, 14, c, { x: -32, y: y + 10, z: -12 }), cub(8, 40, 14, c, { x: 32, y: y + 10, z: -12 }));
    if (style === 'jabrik' && !flat) [[-20, 12, -18], [0, -4, 6], [20, 8, 22], [-10, -18, 30], [12, -20, -28]].forEach(function (k) { p.push(cub(17, 17, 17, c, { x: k[0], y: top - 9, z: k[1], rz: k[2] })); });
    if (style === 'bob') p.push(cub(66, 22, 10, c, { y: y + 14, z: -27 }), cub(9, 46, 34, c, { x: -32, y: y + 2, z: -8 }), cub(9, 46, 34, c, { x: 32, y: y + 2, z: -8 }), cub(54, 9, 5, c, { y: y - 21, z: 29 }));
    if (style === 'dua') [-1, 1].forEach(function (k) { p.push(cub(9, 9, 12, '#FDE047', { x: k * 37, y: y - 14, z: -10 }), cub(15, 18, 17, c, { x: k * 46, y: y - 8, z: -10, rz: k * -10 }), cub(12, 32, 13, c, { x: k * 49, y: y + 14, z: -10 })); });
    if (style === 'kepang') [-1, 1].forEach(function (k) { [0, 1, 2].forEach(function (i) { p.push(cub(14 - i, 13, 14 - i, i % 2 ? shade3(c) : c, { x: k * 33, y: y + 10 + i * 13, z: 12, rz: i % 2 ? 8 : -8 })); }); p.push(cub(12, 5, 12, '#FDE047', { x: k * 33, y: y + 46, z: 12 }), cub(9, 9, 9, c, { x: k * 33, y: y + 53, z: 12 })); });
    if (style === 'kuncir') { p.push(cub(13, 34, 13, c, { y: top - 2 + (flat ? 14 : 0), z: -38, rx: -24 })); if (!flat) p.push(cub(18, 14, 14, c, { y: top - 11, z: -10 }), cub(20, 6, 16, '#F59E0B', { y: top - 5, z: -10 })); }
    return p;
  }

  function shade3(c) { return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(parseInt(c.substr(i, 2), 16) * 0.86).toString(16)).slice(-2); }).join(''); }

  /* ---------------- senjata / alat ---------------- */
  var DIAL = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#FEF3C7"/><path d="M20 20V9M20 20h7" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/></svg>';
  function needle(c, kind) {   // jarum jam raksasa dan bentuk lain dari toko
    var grip = [cub(9, 14, 8, shade2(c), { y: 20 }), cub(16, 5, 9, '#F8FAFC', { y: 4 })];
    var head = {
      palu: [cub(7, 78, 7, '#92400E', { y: -26 }), cub(34, 34, 46, c, { y: -76, front: DIAL }), cub(38, 8, 50, shade3(c), { y: -94 })],
      tombak: [cub(6, 88, 6, c, { y: -28 }), cub(38, 6, 7, c, { y: -68 }), cub(6, 30, 6, c, { x: -16, y: -84 }), cub(6, 30, 6, c, { x: 16, y: -84 }), cub(6, 42, 6, '#F8FAFC', { y: -90 })],
      kristal: [cub(12, 74, 9, c, { y: -34 }), cub(5, 80, 11, '#ECFEFF', { y: -36 }), cub(24, 24, 10, c, { y: -80, rz: 45 }), cub(11, 11, 12, '#ECFEFF', { y: -80, rz: 45 }), cub(12, 12, 8, c, { x: -13, y: -10, rz: 45 }), cub(12, 12, 8, c, { x: 13, y: -10, rz: 45 })],
      katana: [cub(5, 44, 10, '#E2E8F0', { y: -22 }), cub(5, 38, 10, '#F1F5F9', { y: -62, z: 2, rx: -5 }), cub(4, 24, 8, '#FFFFFF', { y: -91, z: 6, rx: -12 }), cub(6, 80, 3, c, { y: -42, z: -5, mat: 'neon' }), cub(24, 5, 24, '#F59E0B', { y: 2 })],
      kapak: [cub(8, 100, 8, '#78350F', { y: -30 }), cub(6, 40, 26, '#94A3B8', { y: -66, z: 18 }), cub(6, 40, 26, '#94A3B8', { y: -66, z: -18 }), cub(5, 54, 8, c, { y: -66, z: 34, mat: 'neon' }), cub(5, 54, 8, c, { y: -66, z: -34, mat: 'neon' }), cub(11, 16, 14, '#F59E0B', { y: -66 }), cub(8, 18, 8, '#E2E8F0', { y: -90 })],
      titan: [cub(9, 92, 32, '#64748B', { y: -46 }), cub(11, 78, 12, c, { y: -44, mat: 'neon' }), cub(9, 22, 22, '#94A3B8', { y: -96, rx: 45 }), cub(14, 10, 52, '#F59E0B', { y: 2 }), cub(16, 14, 14, '#DC2626', { y: 2, mat: 'neon' })],
      sabit: [cub(7, 118, 7, '#1E1B4B', { y: -34 }), cub(6, 16, 36, '#334155', { y: -88, z: 18 }), cub(6, 14, 32, c, { y: -82, z: 46, rx: -28, mat: 'neon' }), cub(6, 11, 26, c, { y: -66, z: 66, rx: -56, mat: 'neon' }), cub(12, 12, 12, '#E9D5FF', { y: -90, rz: 45, mat: 'neon' })],
      saber: [cub(7, 100, 7, '#FFFFFF', { y: -54, mat: 'neon' }), cub(12, 104, 12, c, { y: -54, mat: 'beam' }), cub(12, 22, 12, '#475569', { y: 10 }), cub(15, 6, 15, '#CBD5E1', { y: -2 })],
      galaksi: [cub(8, 92, 8, '#4C1D95', { y: -26, mat: 'gal' }), cub(26, 26, 26, '#7C3AED', { y: -88, rz: 45, mat: 'gal' }), cub(12, 12, 30, '#FFFFFF', { y: -88, rz: 45, mat: 'neon' }), group(0, -88, 0, 'orbit', [cub(10, 10, 10, '#67E8F9', { x: 30, mat: 'neon' }), cub(10, 10, 10, '#F472B6', { x: -30, mat: 'neon' }), cub(9, 9, 9, '#FDE047', { z: 30, mat: 'neon' })]), cub(20, 8, 20, '#FDE047', { y: -62, mat: 'gold' })]
    }[kind] || [cub(6, 92, 6, c, { y: -30 }), cub(20, 20, 7, c, { y: -82, rz: 45 })];
    return group(0, 38, 6, 'needle', head.concat(grip), 'rotateX(-28deg) rotateZ(14deg)');
  }

  /* ---------------- topi & punggung dari toko ---------------- */
  var STAR = '<svg viewBox="0 0 40 20"><path d="M20 1l3 6 7 1-5 5 1 6-6-3-6 3 1-6-5-5 7-1z" fill="#FDE047"/></svg>';
  function hat(k, c) {
    if (k === 'ikat') return [cub(68, 9, 64, '#DC2626', { y: -17 }), cub(18, 15, 5, '#F59E0B', { y: -17, z: 33, front: DIAL }), cub(9, 26, 4, '#DC2626', { x: -10, y: -4, z: -36, rz: 14 }), cub(9, 22, 4, '#B91C1C', { x: 6, y: -6, z: -36, rz: -12 })];
    if (k === 'kucing') return [-1, 1].reduce(function (a, s) { return a.concat([cub(17, 20, 10, c, { x: s * 21, y: -43, rz: s * 12 }), cub(9, 11, 3, '#FDA4AF', { x: s * 21, y: -42, z: 6, rz: s * 12 })]); }, []);
    if (k === 'sihir') return [cub(92, 6, 84, '#4338CA', { y: -37 }), cub(58, 18, 54, '#4F46E5', { y: -48, front: STAR }), cub(40, 15, 38, '#4F46E5', { y: -64 }), cub(24, 13, 24, '#6366F1', { x: 4, y: -77 }), cub(12, 11, 12, '#FDE047', { x: 9, y: -88 }), cub(60, 5, 56, '#FDE047', { y: -42 })];
    if (k === 'robot') return [cub(70, 24, 64, '#94A3B8', { y: -30 }), cub(54, 9, 5, '#22D3EE', { y: -27, z: 33 }), cub(10, 18, 20, '#64748B', { x: -38, y: -20 }), cub(10, 18, 20, '#64748B', { x: 38, y: -20 }), cub(5, 16, 5, '#475569', { y: -50 }), cub(12, 12, 12, '#F43F5E', { y: -62 })];
    if (k === 'mahkota') return [cub(62, 12, 58, '#F59E0B', { y: -41 })].concat([[-26, 25], [0, 25], [26, 25], [-26, -25], [26, -25]].map(function (p, i) { return cub(12, i === 1 ? 24 : 16, 8, '#FBBF24', { x: p[0], y: i === 1 ? -56 : -52, z: p[1] }); }), [cub(10, 10, 5, '#E11D48', { y: -41, z: 30 }), cub(7, 7, 5, '#2563EB', { x: -20, y: -41, z: 30 }), cub(7, 7, 5, '#2563EB', { x: 20, y: -41, z: 30 })]);
    function two(f) { return f(-1).concat(f(1)); }
    if (k === 'ninja') return [cub(66, 20, 62, '#1E293B', { y: -24 }), cub(62, 16, 5, '#1E293B', { y: 17, z: 26 }), cub(68, 8, 64, '#334155', { y: -16 }), cub(30, 11, 4, '#CBD5E1', { y: -17, z: 33, front: '<svg viewBox="0 0 30 11"><path d="M9 2l6 7 6-7" fill="none" stroke="#1E293B" stroke-width="2"/></svg>' }), cub(8, 34, 4, '#DC2626', { x: 14, y: -2, z: -36, rz: -16 }), cub(8, 28, 4, '#B91C1C', { x: 25, y: -6, z: -37, rz: -32 })];
    if (k === 'viking') return [cub(68, 22, 62, '#94A3B8', { y: -33 }), cub(54, 10, 50, '#CBD5E1', { y: -48 }), cub(70, 7, 64, '#F59E0B', { y: -22 }), cub(8, 30, 5, '#F59E0B', { y: -35, z: 32 }), cub(12, 12, 6, '#38BDF8', { y: -36, z: 35, rz: 45, mat: 'neon' })].concat(two(function (s) { return [cub(18, 15, 15, '#FEF3C7', { x: s * 41, y: -34 }), cub(13, 20, 12, '#FEF9C3', { x: s * 52, y: -47, rz: s * 12 }), cub(8, 16, 8, '#FFFFFF', { x: s * 56, y: -63, rz: s * -6 })]; }));
    if (k === 'oni') return [cub(68, 9, 64, '#7F1D1D', { y: -19 }), cub(14, 14, 5, '#FDE047', { y: -20, z: 33, rz: 45, mat: 'neon' })].concat(two(function (s) { return [cub(15, 16, 15, '#991B1B', { x: s * 19, y: -35, z: 14, rz: s * 10 }), cub(11, 16, 11, '#DC2626', { x: s * 23, y: -49, z: 14, rz: s * 18 }), cub(7, 15, 7, '#FB923C', { x: s * 29, y: -62, z: 14, rz: s * 28, mat: 'neon' })]; }));
    if (k === 'halo') return [group(0, -58, 0, 'orbit', [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4; return cub(22, 6, 8, '#FDE047', { x: Math.sin(a) * 27, z: Math.cos(a) * 27, ry: i * 45, mat: 'neon' }); }))];
    if (k === 'naga') return [cub(70, 22, 62, '#166534', { y: -32 }), cub(48, 15, 26, '#15803D', { y: -28, z: 40 }), cub(10, 6, 5, '#14532D', { x: -11, y: -31, z: 54 }), cub(10, 6, 5, '#14532D', { x: 11, y: -31, z: 54 }), cub(8, 11, 5, '#FFFFFF', { x: -17, y: -17, z: 50 }), cub(8, 11, 5, '#FFFFFF', { x: 17, y: -17, z: 50 }), cub(12, 18, 12, '#FDE047', { y: -50, z: 18, rx: 20 }), cub(12, 18, 12, '#F59E0B', { y: -52, z: -2 }), cub(12, 16, 12, '#FDE047', { y: -48, z: -22, rx: -20 })].concat(two(function (s) { return [cub(14, 11, 6, '#FDE047', { x: s * 19, y: -39, z: 33, mat: 'neon' }), cub(10, 30, 10, '#FEF3C7', { x: s * 30, y: -54, z: -18, rx: -42, rz: s * 14 })]; }));
    if (k === 'phoenix') return [cub(66, 8, 62, '#B45309', { y: -22 }), cub(16, 16, 5, '#FDE047', { y: -24, z: 33, rz: 45, mat: 'neon' }), group(0, -30, 0, 'flick', [[0, 26, 22, '#EF4444', 44], [0, 12, 16, '#FB923C', 56], [0, -4, 20, '#F97316', 62], [0, -20, 16, '#FB923C', 48], [0, -32, 14, '#EF4444', 34], [-12, 8, 12, '#FDE047', 30], [12, 8, 12, '#FDE047', 30], [-12, -14, 12, '#FBBF24', 32], [12, -14, 12, '#FBBF24', 32]].map(function (p) { return cub(p[2] * 0.8, p[4], p[2], p[3], { x: p[0], y: -p[4] / 2 + 6, z: p[1], rx: -12, mat: 'neon' }); }))];
    if (k === 'galaksi') return [cub(66, 14, 62, '#4C1D95', { y: -38, mat: 'gal' })].concat([[-26, 26, 18], [-13, 28, 26], [0, 29, 38], [13, 28, 26], [26, 26, 18], [-26, -24, 18], [0, -26, 26], [26, -24, 18]].map(function (p) { return cub(11, p[2], 9, '#7C3AED', { x: p[0], y: -44 - p[2] / 2, z: p[1], mat: 'gal' }); }), [cub(14, 14, 6, '#67E8F9', { y: -40, z: 33, rz: 45, mat: 'neon' }), group(0, -74, 0, 'orbit', [cub(13, 13, 13, '#F472B6', { x: 46, rz: 45, mat: 'neon' }), cub(10, 10, 10, '#67E8F9', { x: -46, rz: 45, mat: 'neon' }), cub(8, 8, 8, '#FDE047', { z: 46, rz: 45, mat: 'neon' })])]);
    return [];
  }
  function wings(w, y, cls, list) { return [-1, 1].map(function (s) { return group(s * w / 2, y - 12, -20, 'wing ' + (s < 0 ? 'l' : 'r') + (cls ? ' ' + cls : ''), list.map(function (f) { return cub(f[0], f[1], f[6] || 4, f[2], { x: s * f[3], y: f[4], rz: s * f[5], mat: f[7] }); })); }); }
  function back(k, y, w) {
    if (k === 'katana') return [-1, 1].reduce(function (a, s) { return a.concat([cub(8, 78, 7, s < 0 ? '#1E293B' : '#7F1D1D', { x: s * 4, y: y + 2, z: -24 - (s + 1) * 4, rz: s * 42 }), cub(20, 6, 12, '#F59E0B', { x: s * 33, y: y - 28, z: -24 - (s + 1) * 4, rz: s * 42 }), cub(8, 26, 8, s < 0 ? '#DC2626' : '#1E293B', { x: s * 43, y: y - 40, z: -24 - (s + 1) * 4, rz: s * 42 })]); }, []);
    if (k === 'gir') return [group(0, y - 10, -30, 'cog', [cub(74, 74, 7, '#B45309', {}), cub(74, 74, 6, '#D97706', { rz: 45 }), cub(52, 52, 10, '#FBBF24', { rz: 22, mat: 'gold' })].concat([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4; return cub(17, 17, 9, '#F59E0B', { x: Math.sin(a) * 51, y: -Math.cos(a) * 51, rz: i * 45 }); })))];
    if (k === 'kristal') return wings(w, y, '', [[66, 15, '#67E8F9', 36, -30, -40, 5, 'ice'], [60, 14, '#A5F3FC', 35, -10, -20, 5, 'ice'], [48, 13, '#7DD3FC', 29, 8, -2, 5, 'ice'], [34, 12, '#BAE6FD', 21, 23, 16, 5, 'ice'], [13, 13, '#FFFFFF', 64, -52, 45, 6, 'neon']]);
    if (k === 'iblis') return wings(w, y, 'big', [[74, 9, '#1E1B4B', 38, -34, -38, 8], [9, 58, '#312E81', 64, -30, 20], [10, 62, '#3B0764', 48, -14, 14], [10, 54, '#4C1D95', 33, -2, 8], [52, 40, '#581C87', 36, -18, -26, 3], [34, 30, '#6B21A8', 24, 4, -16, 3], [10, 16, '#F0ABFC', 68, -68, -10, 8, 'neon']]);
    if (k === 'phoenix') return wings(w, y, 'big', [[76, 16, '#DC2626', 40, -34, -42, 5, 'neon'], [70, 15, '#F97316', 39, -14, -24, 5, 'neon'], [58, 14, '#FB923C', 33, 5, -8, 5, 'neon'], [44, 13, '#FBBF24', 26, 21, 10, 5, 'neon'], [30, 12, '#FDE047', 18, 35, 28, 5, 'neon'], [14, 22, '#FDE047', 68, -62, 30, 6, 'neon']]);
    if (k === 'galaksi') return [group(0, y - 22, -20, 'cape', [cub(w + 34, 76, 5, '#4C1D95', { y: 38, z: -4, mat: 'gal' }), cub(w + 40, 8, 10, '#FDE047', { y: 2, z: -2, mat: 'gold' })]), group(0, y - 8, -34, 'orbit', [cub(12, 12, 12, '#67E8F9', { x: 60, y: -18, rz: 45, mat: 'neon' }), cub(10, 10, 10, '#F472B6', { x: -60, y: 10, rz: 45, mat: 'neon' })])];
    if (k === 'sayap') return [-1, 1].map(function (s) {
      return group(s * w / 2, y - 12, -20, 'wing ' + (s < 0 ? 'l' : 'r'), [cub(58, 15, 4, '#FFFFFF', { x: s * 30, y: -16, rz: s * -28 }), cub(48, 14, 4, '#E0F2FE', { x: s * 27, y: 1, rz: s * -12 }), cub(34, 13, 4, '#BAE6FD', { x: s * 20, y: 16, rz: s * 6 })]);
    });
    if (k === 'roket') return [group(0, y - 4, -28, 'pack', [cub(20, 34, 16, '#E2E8F0', { x: -13 }), cub(20, 34, 16, '#E2E8F0', { x: 13 }), cub(14, 10, 12, '#EF4444', { x: -13, y: -21 }), cub(14, 10, 12, '#EF4444', { x: 13, y: -21 }), cub(48, 6, 5, '#475569', { z: 9 })]),
      group(0, y + 14, -28, 'flame', [cub(12, 16, 10, '#FB923C', { x: -13, y: 8 }), cub(12, 16, 10, '#FB923C', { x: 13, y: 8 }), cub(7, 10, 6, '#FDE047', { x: -13, y: 18 }), cub(7, 10, 6, '#FDE047', { x: 13, y: 18 })])];
    if (k === 'balon') return [group(-w / 2 - 6, y + 4, -22, 'balloon', [cub(2, 92, 2, '#64748B', { y: -46 }), cub(38, 40, 34, '#F43F5E', { y: -108, front: DIAL }), cub(24, 8, 22, '#FB7185', { y: -131 }), cub(12, 8, 12, '#BE123C', { y: -85 })])];
    return [];
  }
  function shade2(c) { return c === '#1E293B' ? '#475569' : '#1E293B'; }
  function lantern() { return group(0, 38, 4, '', [cub(4, 40, 4, '#92400E', { y: -6 }), cub(24, 26, 24, '#FDE047', { y: 26 }), cub(28, 5, 28, '#B45309', { y: 12 }), cub(28, 5, 28, '#B45309', { y: 40 })]); }
  function ladle() { return group(0, 38, 4, '', [cub(6, 66, 6, '#B45309', { y: -22 }), cub(24, 14, 22, '#CBD5E1', { y: -60 }), cub(16, 5, 14, '#F9A8D4', { y: -68 })], 'rotateX(-20deg) rotateZ(16deg)'); }
  function sandglass() { return group(0, 38, 4, '', [cub(34, 6, 30, '#92400E', { y: -34 }), cub(34, 6, 30, '#92400E', { y: 20 }), cub(24, 18, 20, '#E0F2FE', { y: -22 }), cub(10, 8, 10, '#FBBF24', { y: -8 }), cub(24, 18, 20, '#FBBF24', { y: 6 }), cub(4, 50, 4, '#B45309', { x: -15, y: -7, z: 12 }), cub(4, 50, 4, '#B45309', { x: 15, y: -7, z: 12 })]); }
  function signal() { return group(0, 38, 4, '', [cub(6, 66, 6, '#E2E8F0', { y: -18 }), cub(36, 36, 8, '#16A34A', { y: -66, front: DIAL }), cub(42, 5, 10, '#F8FAFC', { y: -66, z: -3 })], 'rotateX(-18deg) rotateZ(14deg)'); }
  function mallet() { return group(0, 38, 4, '', [cub(6, 70, 6, '#92400E', { y: -20 }), cub(24, 24, 44, '#CA8A04', { y: -58 })], 'rotateX(-20deg) rotateZ(16deg)'); }

  /* ---------------- manusia balok ---------------- */
  function human(s) {
    var L = s.legs || 24, w = s.width || 42, k = [];
    var footY = 80, legY = footY - L / 2, bodyY = footY - L - 22, headY = bodyY - 22 - 26;
    k.push(group(-w / 4, footY - L, 0, 'leg l', [cub(w / 2 - 3, L, 18, s.pants || '#334155', { y: L / 2 })]));
    k.push(group(w / 4, footY - L, 0, 'leg r', [cub(w / 2 - 3, L, 18, s.pants || '#334155', { y: L / 2 })]));
    k.push(cub(w, 44, 26, s.cloak, { y: bodyY, front: EMBLEM }));
    k.push(cub(w + 4, 6, 30, s.trim || '#F8FAFC', { y: bodyY + 12 }));
    if (s.skirt) k.push(cub(w + 6, 7, 32, s.cloak, { y: bodyY + 19 }), cub(w + 13, 7, 39, s.cloak, { y: bodyY + 26 }), cub(w + 14, 3, 40, s.trim || '#F8FAFC', { y: bodyY + 31 }));
    k.push(group(0, bodyY - 20, -15, 'cape', [cub(w + 8, 50, 5, s.cloak, { y: 26, z: -3 })]));
    var head = [cub(58, 52, 50, s.skin, { y: 0, front: face(s.face || 'normal') })].concat(s.hair === 'topi' ? [] : hairParts(s.hair, s.hairC, 0, s.flat));
    (s.hat || []).forEach(function (h) { head.push(h); });
    k.push(group(0, headY, 0, 'head', head));
    function arm(side, tool) {
      return group(side * (w / 2 + 8), bodyY - 18, 0, 'arm ' + (side < 0 ? 'l' : 'r'), [cub(14, 32, 17, s.cloak, { y: 15 }), cub(13, 10, 15, s.skin, { y: 36 })].concat(s.pad ? s.pad(side) : [], [tool]));
    }
    k = k.concat(back(s.back, bodyY, w));
    if (s.extra) k = k.concat(s.extra(bodyY, w));
    k.push(arm(-1), arm(1, s.tool));
    return k;
  }

  /* ---------------- outfit dari toko: warna + baju zirah ---------------- */
  var SUIT = {
    ninja: { cloak: '#1E293B', trim: '#DC2626', pants: '#0F172A', extra: function (y, w) { return [cub(w + 5, 8, 31, '#DC2626', { y: y + 12 }), cub(10, 24, 5, '#B91C1C', { x: -12, y: y + 25, z: 15, rz: 8 }), cub(8, 50, 4, '#475569', { x: -4, y: y, z: 14, rz: -38 })]; }, pad: function () { return [cub(16, 7, 19, '#DC2626', { y: 27 })]; } },
    samurai: { cloak: '#991B1B', trim: '#F59E0B', pants: '#450A0A', extra: function (y, w) { return [cub(w + 5, 8, 30, '#1E293B', { y: y - 9 }), cub(w + 5, 8, 30, '#1E293B', { y: y + 3 }), cub(16, 16, 5, '#FBBF24', { y: y - 5, z: 16, rz: 45, mat: 'gold' })].concat([-1, 0, 1].map(function (i) { return cub(16, 24, 6, i ? '#991B1B' : '#1E293B', { x: i * 17, y: y + 28, z: 15 }); })); }, pad: function (s) { return [cub(26, 8, 26, '#991B1B', { x: s * 4, y: -2 }), cub(28, 8, 27, '#1E293B', { x: s * 5, y: 7 }), cub(28, 5, 27, '#F59E0B', { x: s * 5, y: 14 })]; } },
    knight: { cloak: '#2563EB', trim: '#FBBF24', pants: '#64748B', extra: function (y, w) { return [cub(w + 5, 32, 30, '#CBD5E1', { y: y - 4 }), cub(10, 26, 5, '#FBBF24', { y: y - 4, z: 16, mat: 'gold' }), cub(26, 9, 5, '#FBBF24', { y: y - 8, z: 16, mat: 'gold' })]; }, pad: function (s) { return [cub(26, 16, 27, '#E2E8F0', { x: s * 4, y: 0 }), cub(28, 5, 29, '#FBBF24', { x: s * 4, y: 9 }), cub(17, 14, 19, '#CBD5E1', { y: 26 })]; } },
    mecha: { cloak: '#334155', trim: '#22D3EE', pants: '#1E293B', extra: function (y, w) { return [cub(w + 7, 24, 32, '#E2E8F0', { y: y - 9 }), cub(18, 18, 6, '#22D3EE', { y: y - 8, z: 17, rz: 45, mat: 'neon' }), cub(10, 4, 5, '#F43F5E', { x: -18, y: y - 14, z: 17, mat: 'neon' }), cub(10, 4, 5, '#F43F5E', { x: 18, y: y - 14, z: 17, mat: 'neon' }), cub(w - 6, 10, 30, '#64748B', { y: y + 18 })]; }, pad: function (s) { return [cub(26, 20, 28, '#E2E8F0', { x: s * 5, y: 0 }), cub(7, 10, 22, '#22D3EE', { x: s * 19, y: 0, mat: 'neon' }), cub(18, 16, 20, '#94A3B8', { y: 26 })]; } },
    inferno: { cloak: '#7F1D1D', trim: '#FDE047', pants: '#1C1917', extra: function (y, w) { return [cub(w + 5, 34, 30, '#292524', { y: y - 4 }), cub(6, 32, 5, '#FB923C', { x: -9, y: y - 3, z: 16, rz: 22, mat: 'neon' }), cub(6, 30, 5, '#FDE047', { x: 8, y: y - 3, z: 16, rz: -26, mat: 'neon' }), cub(w + 2, 4, 31, '#EF4444', { y: y + 20, mat: 'neon' })]; }, pad: function (s) { return [cub(24, 14, 26, '#292524', { x: s * 4, y: 0 }), cub(9, 20, 9, '#EF4444', { x: s * 12, y: -14, rz: s * 24, mat: 'neon' }), cub(6, 13, 6, '#FDE047', { x: s * 17, y: -27, rz: s * 30, mat: 'neon' }), cub(17, 6, 19, '#FB923C', { y: 27, mat: 'neon' })]; } },
    galaksi: { cloak: '#312E81', trim: '#F0ABFC', pants: '#1E1B4B', extra: function (y, w) { return [cub(w + 5, 43, 30, '#4C1D95', { y: y - 1, mat: 'gal' }), cub(16, 16, 6, '#67E8F9', { y: y - 6, z: 17, rz: 45, mat: 'neon' }), cub(w + 8, 5, 34, '#FDE047', { y: y + 14, mat: 'gold' })]; }, pad: function (s) { return [cub(26, 14, 27, '#7C3AED', { x: s * 4, y: 0, mat: 'gal' }), cub(10, 10, 10, '#67E8F9', { x: s * 13, y: -13, rz: 45, mat: 'neon' }), cub(17, 8, 19, '#F472B6', { y: 26, mat: 'neon' })]; } }
  };
  // aura: lapisan datar di belakang dan di depan badan, digerakkan CSS (hanya transform dan opacity)
  function aura(f, id) {
    ['b', 'f'].forEach(function (z) {
      var a = div('aura a-' + id + ' ' + z), n = z === 'b' ? 11 : 5, i, e;
      for (i = 0; i < n; i++) { e = document.createElement('i'); e.style.cssText = '--i:' + i + ';--x:' + Math.round(Math.sin(i * 2.4 + (z === 'f' ? 1 : 0)) * 62) + 'px;--d:' + (-(i * 0.37) % 2.4).toFixed(2) + 's;--z:' + (0.7 + (i * 7 % 5) * 0.16).toFixed(2); if (id === 'petir') e.innerHTML = '<svg viewBox="0 0 20 60"><path d="M12 0L3 27h7L5 60 18 22h-7L17 0z" fill="#FEF08A" stroke="#F59E0B" stroke-width="1.5"/></svg>'; a.appendChild(e); }
      if (z === 'b') f.insertBefore(a, f.querySelector('.rot')); else f.appendChild(a);
    });
    return f;
  }

  function hero(h) {
    var s = SUIT[h.suit] || {}, f = fig('hero', human({ skin: h.skin, hair: h.hair, hairC: h.hairC, cloak: s.cloak || h.cloak, trim: s.trim, pants: s.pants, extra: s.extra, pad: s.pad, hat: hat(h.hat, h.hairC), flat: /sihir|robot|mahkota|viking|naga|galaksi|ninja/.test(h.hat || ''), back: h.back, tool: needle(h.needle, h.weapon), face: h.sex === 'p' ? 'girl' : 'normal', skirt: h.sex === 'p' && !h.suit }));
    return h.aura ? aura(f, h.aura) : f;
  }

  function master(n) {
    if (n === 1) return fig('master', human({   // Arun, penjaga fajar: topi lebar + lentera
      skin: '#D9A066', hair: 'pendek', hairC: '#E2E8F0', cloak: '#F97316', trim: '#FDE047', pants: '#7C2D12', face: 'happy', tool: lantern(),
      hat: [cub(94, 6, 88, '#FCD34D', { y: -34 }), cub(50, 14, 46, '#FBBF24', { y: -44 }), cub(24, 12, 24, '#FB923C', { y: -56 })]
    }));
    if (n === 2) return fig('master', human({   // Gentala, penabuh genta: topi genta + palu
      skin: '#8D5524', hair: 'topi', cloak: '#16A34A', trim: '#CA8A04', pants: '#14532D', face: 'brave', width: 54, tool: mallet(),
      hat: [cub(74, 8, 66, '#CA8A04', { y: -28 }), cub(60, 18, 54, '#EAB308', { y: -40 }), cub(40, 12, 36, '#FACC15', { y: -54 }), cub(12, 12, 12, '#CA8A04', { y: -65 })]
    }));
    if (n === 4) return fig('master', human({   // Koki Mochi: topi koki + sendok adonan
      skin: '#F5CBA7', hair: 'bob', hairC: '#5B3A29', flat: true, cloak: '#F472B6', trim: '#FFFFFF', pants: '#7C2D12', face: 'happy', width: 48, tool: ladle(),
      hat: [cub(66, 14, 60, '#FFFFFF', { y: -40 }), cub(74, 20, 68, '#FFFFFF', { y: -57 }), cub(46, 10, 42, '#F8FAFC', { y: -71 })]
    }));
    if (n === 5) return fig('master twins', [   // Surya (siang) dan Candra (malam)
      group(-40, 10, 0, '', human({ skin: '#E0AC69', hair: 'jabrik', hairC: '#F59E0B', cloak: '#FB923C', trim: '#FDE047', pants: '#9A3412', face: 'happy', hat: [cub(20, 20, 6, '#FDE047', { y: -20, z: 31, rz: 45 })] }), 'scale3d(.78,.78,.78)'),
      group(40, 10, 0, '', human({ skin: '#A86B3C', hair: 'panjang', hairC: '#312E81', cloak: '#4338CA', trim: '#C7D2FE', pants: '#1E1B4B', face: 'normal', hat: [cub(18, 6, 6, '#E0E7FF', { x: 2, y: -11, z: 32 }), cub(6, 18, 6, '#E0E7FF', { x: -9, y: -20, z: 32 }), cub(18, 6, 6, '#E0E7FF', { x: 2, y: -29, z: 32 })] }), 'scale3d(.78,.78,.78)')
    ]);
    if (n === 6) return fig('master', human({   // Sagara, penjaga jam pasir: sorban + jam pasir
      skin: '#B97A4B', hair: 'pendek', hairC: '#3F2A1D', flat: true, cloak: '#D97706', trim: '#FEF3C7', pants: '#78350F', face: 'happy', tool: sandglass(),
      hat: [cub(70, 14, 64, '#FFF7ED', { y: -28 }), cub(62, 12, 56, '#FED7AA', { y: -40 }), cub(44, 10, 40, '#FFF7ED', { y: -50 }), cub(14, 14, 6, '#0EA5E9', { y: -32, z: 34, rz: 45 }), cub(12, 46, 6, '#FED7AA', { x: 18, y: -6, z: -36 })]
    }));
    if (n === 7) return fig('master', human({   // Tala, kepala stasiun: topi masinis + papan sinyal
      skin: '#F1C27D', hair: 'bob', hairC: '#1E293B', flat: true, cloak: '#0F766E', trim: '#FBBF24', pants: '#134E4A', face: 'normal', tool: signal(),
      hat: [cub(66, 16, 60, '#134E4A', { y: -38 }), cub(74, 10, 68, '#0F766E', { y: -50 }), cub(60, 5, 22, '#1E293B', { y: -29, z: 38 }), cub(16, 12, 5, '#FBBF24', { y: -40, z: 32 })]
    }));
    // Si Kembar Jarum: Pendek (biru, gempal) dan Panjang (merah, jangkung)
    var a = group(-40, 18, 0, '', human({ skin: '#F1C27D', hair: 'kuncir', hairC: '#1E3A8A', cloak: '#2563EB', pants: '#1E3A8A', legs: 14, width: 54, face: 'happy' }), 'scale3d(.78,.78,.78)');
    var b = group(40, 6, 0, '', human({ skin: '#F1C27D', hair: 'jabrik', hairC: '#7F1D1D', cloak: '#E11D48', pants: '#881337', legs: 52, width: 34, face: 'normal' }), 'scale3d(.78,.78,.78)');
    return fig('master twins', [a, b]);
  }

  /* ---------------- Kabut pengacau jam ---------------- */
  var FOG = { 1: ['#8B7BD8', '#C4B5FD'], 2: ['#3FA7A0', '#99F6E4'], 3: ['#D06A9C', '#FBCFE8'], 4: ['#D08A2E', '#FDE68A'], 5: ['#5865A8', '#C7D2FE'], 6: ['#C2703D', '#FED7AA'], 7: ['#4B8A86', '#CCFBF1'], 8: ['#4A3D73', '#A78BFA'] };
  var KING = [[0, -96, 12], [58, -78, 1], [86, -36, 3], [80, 8, 4], [66, 52, 6], [-66, 52, 7], [-86, -2, 9], [-70, -66, 10]];   // delapan angka curian, sesuai urutan direbut
  function fogFace(boss) {
    return '<svg viewBox="0 0 80 64"><circle cx="24" cy="28" r="12" fill="#fff"/><circle cx="56" cy="28" r="12" fill="#fff"/><circle cx="27" cy="30" r="5" fill="#1E293B"/><circle cx="53" cy="30" r="5" fill="#1E293B"/>' +
      (boss ? '<path d="M10 12l20 6M70 12l-20 6" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/><path d="M24 52h32" stroke="#1E293B" stroke-width="4"/><path d="M30 52l4-6 4 6M42 52l4-6 4 6" fill="#fff"/>'
        : '<path d="M30 50q10-8 20 0" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>') + '</svg>';
  }
  function num(t) { return '<svg viewBox="0 0 30 30"><text x="15" y="22" font-size="' + (String(t).length > 2 ? 13 : 19) + '" font-weight="bold" text-anchor="middle" fill="#334155" font-family="sans-serif">' + t + '</text></svg>'; }
  function monster(ch, boss) {
    var X = typeof ch === 'object' ? ch : null, c = (X ? X.c : FOG[ch])[0], l = (X ? X.c : FOG[ch])[1], k = [];
    k.push(group(0, 22, 0, 'fogbody', [
      cub(88, 70, 66, c, { front: fogFace(boss) }),
      cub(54, 22, 48, l, { y: -44, x: -8 }), cub(26, 18, 26, c, { y: -60, x: 10 }),
      cub(28, 28, 30, l, { x: -54, y: 18 }), cub(28, 28, 30, l, { x: 54, y: 10 }),
      cub(24, 14, 24, l, { x: -24, y: 42 }), cub(30, 16, 24, c, { x: 20, y: 43 })
    ]));
    // angka jam yang dicuri melayang di sekitarnya
    (ch === 8 ? KING : boss ? [[-66, -34, 12], [62, -44, 7], [-70, 30, 3], [74, 34, 5]] : [[58, -34, X ? X.s[0] : [3, 6, 9, 12, 8, 10, 4][ch - 1]]]).forEach(function (n, i) {
      if (X && boss) n[2] = X.s[i % X.s.length];
      k.push(group(n[0], n[1], 10, 'float f' + i, [cub(24, 24, 12, '#FEF3C7', { front: num(n[2]) })]));
    });
    if (ch === 8) {   // mahkota tinggi dan jubah raja
      k.push(group(0, -44, 0, '', [cub(78, 12, 60, '#F59E0B', { y: 4 })].concat([-32, -16, 0, 16, 32].map(function (x, i) { return cub(12, i % 2 ? 20 : i === 2 ? 40 : 30, 10, '#FBBF24', { x: x, y: i === 2 ? -20 : i % 2 ? -8 : -14, z: 18 }); }), [cub(12, 12, 6, '#E11D48', { y: -14, z: 26, rz: 45 }), cub(9, 9, 5, '#22D3EE', { x: -32, y: -8, z: 25, rz: 45 }), cub(9, 9, 5, '#22D3EE', { x: 32, y: -8, z: 25, rz: 45 })])));
      k.push(group(0, 20, -38, 'cape', [cub(122, 78, 6, '#7F1D1D', { y: 10 }), cub(126, 10, 10, '#FEF3C7', { y: -30 })]));
    } else if (boss) k.push(group(0, -42, 0, '', [cub(16, 24, 12, '#F59E0B', { x: -26, y: -4, rz: -14 }), cub(16, 30, 12, '#F59E0B', { x: 0, y: -24 }), cub(16, 24, 12, '#F59E0B', { x: 26, y: 0, rz: 14 })]));
    return fig('monster' + (boss ? ' boss' : '') + (ch === 8 ? ' king' : ''), k);
  }
  function cloud(crown) {  // kabut yang sudah jernih kembali
    return fig('cloud', [group(0, 24, 0, 'fogbody', [cub(70, 44, 46, '#FFFFFF', { front: '<svg viewBox="0 0 70 44"><path d="M16 20q6-8 12 0M42 20q6-8 12 0M28 30q7 7 14 0" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/></svg>' }), cub(36, 20, 34, '#F0F9FF', { y: -30, x: 6 }), cub(24, 22, 26, '#E0F2FE', { x: -44, y: 8 }), cub(24, 22, 26, '#E0F2FE', { x: 44, y: 6 })].concat(crown ? [cub(34, 8, 30, '#F59E0B', { x: 6, y: -44 }), cub(8, 14, 7, '#FBBF24', { x: -6, y: -54, z: 10 }), cub(8, 20, 7, '#FBBF24', { x: 6, y: -57, z: 10 }), cub(8, 14, 7, '#FBBF24', { x: 18, y: -54, z: 10 })] : []))]);
  }
  function owl() {   // Tiko
    var f = '<svg viewBox="0 0 50 46"><circle cx="15" cy="18" r="11" fill="#fff"/><circle cx="35" cy="18" r="11" fill="#fff"/><circle cx="16" cy="18" r="5" fill="#1E293B"/><circle cx="34" cy="18" r="5" fill="#1E293B"/><path d="M21 27h8l-4 8z" fill="#F59E0B"/></svg>';
    return fig('owl', [group(0, 34, 0, 'fogbody', [
      cub(56, 50, 40, '#A16207', { front: f }), cub(12, 14, 12, '#854D0E', { x: -20, y: -30 }), cub(12, 14, 12, '#854D0E', { x: 20, y: -30 }),
      cub(38, 20, 30, '#FDE68A', { y: 18, z: 7 }), cub(8, 32, 28, '#854D0E', { x: -32, y: 6 }), cub(8, 32, 28, '#854D0E', { x: 32, y: 6 }),
      cub(14, 8, 18, '#F59E0B', { x: -12, y: 30, z: 6 }), cub(14, 8, 18, '#F59E0B', { x: 12, y: 30, z: 6 })
    ])]);
  }

  function lite(f, side) {
    [].forEach.call(f.querySelectorAll('.cub'), function (c) {
      if (c.closest('.arm,.leg,.cape,.wing,.flame,.orbit,.cog')) return;   // yang berputar perlu semua sisinya
      var i = [].slice.call(c.children), gone = [1, side === 2 ? 3 : 2];
      if (side !== 2) gone.push(5);
      gone.forEach(function (n) { if (i[n]) i[n].remove(); });
    });
    return f;
  }

  window.PWFigur = { FOG: FOG, lite: lite, hero: hero, master: master, monster: monster, cloud: cloud, owl: owl, make: { cub: cub, group: group, fig: fig, human: human } };
})();
