/*
 * PENJAGA WAKTU · FIGUR BALOK 3D
 * Semua tokoh di sini desain asli untuk game ini, disusun dari balok CSS 3D (tanpa gambar / library).
 *   PWFigur.hero({sex: 'l'|'p', skin, hair, hairC, cloak, needle, hat, back, weapon})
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
    e.style.cssText = 'width:' + w + 'px;height:' + h + 'px;left:' + (-w / 2) + 'px;top:' + (-h / 2) + 'px;transform:translate3d(' +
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
      kristal: [cub(12, 74, 9, c, { y: -34 }), cub(5, 80, 11, '#ECFEFF', { y: -36 }), cub(24, 24, 10, c, { y: -80, rz: 45 }), cub(11, 11, 12, '#ECFEFF', { y: -80, rz: 45 }), cub(12, 12, 8, c, { x: -13, y: -10, rz: 45 }), cub(12, 12, 8, c, { x: 13, y: -10, rz: 45 })]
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
    return [];
  }
  function back(k, y, w) {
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
      return group(side * (w / 2 + 8), bodyY - 18, 0, 'arm ' + (side < 0 ? 'l' : 'r'), [cub(14, 32, 17, s.cloak, { y: 15 }), cub(13, 10, 15, s.skin, { y: 36 }), tool]);
    }
    k = k.concat(back(s.back, bodyY, w));
    k.push(arm(-1), arm(1, s.tool));
    return k;
  }

  function hero(h) { return fig('hero', human({ skin: h.skin, hair: h.hair, hairC: h.hairC, cloak: h.cloak, hat: hat(h.hat, h.hairC), flat: /sihir|robot|mahkota/.test(h.hat || ''), back: h.back, tool: needle(h.needle, h.weapon), face: h.sex === 'p' ? 'girl' : 'normal', skirt: h.sex === 'p' })); }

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
      if (c.closest('.arm,.leg,.cape,.wing,.flame')) return;
      var i = [].slice.call(c.children), gone = [1, side === 2 ? 3 : 2];
      if (side !== 2) gone.push(5);
      gone.forEach(function (n) { if (i[n]) i[n].remove(); });
    });
    return f;
  }

  window.PWFigur = { FOG: FOG, lite: lite, hero: hero, master: master, monster: monster, cloud: cloud, owl: owl, make: { cub: cub, group: group, fig: fig, human: human } };
})();
