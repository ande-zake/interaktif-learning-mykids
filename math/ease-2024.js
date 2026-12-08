/*
 * MATH · SOAL EASE 1 GRADE 4 TAHUN 2024/2025 (25 soal asli, dari foto kertas ujian)
 * - Setiap soal masuk ke bank latihan bahasannya + window.EASE_PAPERS['math-2425'].
 * - Setiap soal punya "hint" (cara mengerjakan langkah demi langkah) dan
 *   "help" (ilustrasi interaktif). Widget baru di file ini berawalan "ea-".
 * Muat sesudah shared/math-widgets.js dan math/*.data.js.
 */
(function () {
  'use strict';
  var QB = window.TOPIC_QUESTIONS;
  var W = window.TamanWidgets;
  var paper = [];

  function q(no, topic, level, o) {
    o.id = 'ease24-ma-' + (no < 10 ? '0' : '') + no;
    o.type = 'mcq'; o.level = level; o.answer = o.options[0]; o.ease = '2024/2025';
    o.explain += ' (EASE 2024/2025 no. ' + no + ')';
    o.explainId += ' (EASE 2024/2025 no. ' + no + ')';
    if (QB && QB[topic]) QB[topic].push(o);
    paper.push({ q: o, topic: topic });
  }

  /* ================= gaya kecil untuk widget ea-* ================= */
  if (!document.getElementById('ea-style')) {
    var st = document.createElement('style');
    st.id = 'ea-style';
    st.textContent =
      '.ea-box{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}' +
      '.ea-msg{background:#FFFBEB;border:3px solid #FCD34D;border-radius:14px;padding:8px 12px;font-size:16px;line-height:1.45;max-width:560px}' +
      '.ea-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}' +
      '.ea-btn{border:3px solid var(--line,#E2E8F0);background:#fff;border-radius:12px;padding:8px 14px;font:inherit;font-size:16px;cursor:pointer;touch-action:manipulation}' +
      '.ea-btn.on{background:var(--accent,#F97316);border-color:var(--accent-dark,#C2410C);color:#fff}' +
      '.ea-range{width:min(420px,90%);accent-color:var(--accent,#F97316)}' +
      '.ea-big{font-size:28px;font-weight:bold}' +
      '.ea-tag{display:inline-block;border-radius:999px;padding:4px 12px;font-weight:bold;color:#fff}' +
      '.ea-pv{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}' +
      '.ea-pv button{width:64px;border:3px solid #CBD5E1;background:#fff;border-radius:12px;padding:6px 2px;cursor:pointer;font:inherit}' +
      '.ea-pv button b{display:block;font-size:30px}' +
      '.ea-pv button small{font-size:10px;color:#64748B;display:block;line-height:1.1}' +
      '.ea-pv button.on{background:#FEF3C7;border-color:#F59E0B}' +
      '.ea-frames{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:600px}' +
      '.ea-frame{border:4px solid #334155;border-radius:6px;padding:3px;display:grid;grid-template-columns:repeat(4,18px);gap:2px;background:#F8FAFC}' +
      '.ea-frame span{width:18px;height:18px;border-radius:3px;background:#E2E8F0;font-size:12px;line-height:18px}' +
      '.ea-frame span.f{background:#FDE68A}' +
      '.ea-pile{font-size:20px;letter-spacing:2px;max-width:560px;word-break:break-all}' +
      '.ea-mult{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;max-width:420px}' +
      '.ea-mult span{border-radius:10px;background:#F1F5F9;padding:6px 2px;font-size:18px}' +
      '.ea-mult span i{font-style:normal;background:#FDE68A;border-radius:4px;padding:0 2px}';
    document.head.appendChild(st);
  }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function beep(api, k) { if (api && api.beep) api.beep(k); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  /* ================= gambar SVG ================= */
  var INK = '#334155';
  function svg(w, h, body, max) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + (max || w) + 'px;width:100%;display:block;margin:auto">' + body + '</svg>'; }

  // sudut: titik sudut di (x0,y0), lengan dasar ke kanan, lengan kedua membuka "deg" derajat
  function angleBody(deg, x0, y0, L, label) {
    var r = deg * Math.PI / 180, x2 = x0 + L * Math.cos(r), y2 = y0 - L * Math.sin(r);
    var s = '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + L) + '" y2="' + y0 + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    if (deg === 90) s += '<path d="M' + (x0 + 14) + ' ' + y0 + ' V' + (y0 - 14) + ' H' + x0 + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    else {
      var a = 18, ax = x0 + a * Math.cos(r), ay = y0 - a * Math.sin(r);
      s += '<path d="M' + (x0 + a) + ' ' + y0 + ' A' + a + ' ' + a + ' 0 0 0 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    }
    if (label) s += '<text x="' + (x0 + L * 0.55) + '" y="' + (y0 + 20) + '" font-size="16" font-weight="bold" fill="' + INK + '">' + label + '</text>';
    return s;
  }
  function angleSVG(deg, max) {
    var x0 = deg > 90 ? 70 : 12, w = deg > 90 ? 160 : 130;
    return svg(w, 95, angleBody(deg, x0, 82, 80), max || 130);
  }

  // jam analog
  function clockSVG(h, m, size) {
    var s = '<circle cx="60" cy="60" r="54" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    for (var i = 1; i <= 12; i++) {
      var a = i * Math.PI / 6;
      s += '<text x="' + (60 + 42 * Math.sin(a)).toFixed(1) + '" y="' + (60 - 42 * Math.cos(a) + 5).toFixed(1) + '" font-size="12" text-anchor="middle" fill="' + INK + '">' + i + '</text>';
    }
    var ma = m * 6 * Math.PI / 180, ha = ((h % 12) * 30 + m * 0.5) * Math.PI / 180;
    s += '<line x1="60" y1="60" x2="' + (60 + 24 * Math.sin(ha)).toFixed(1) + '" y2="' + (60 - 24 * Math.cos(ha)).toFixed(1) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<line x1="60" y1="60" x2="' + (60 + 38 * Math.sin(ma)).toFixed(1) + '" y2="' + (60 - 38 * Math.cos(ma)).toFixed(1) + '" stroke="#E11D48" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="60" cy="60" r="4" fill="' + INK + '"/>';
    return svg(120, 120, s, size || 110);
  }

  // dot plot no. 4
  var DOTS = { 1: 4, 2: 2, 3: 1, 4: 2, 6: 1 };
  function dotPlotSVG(sel) {
    var s = '<text x="160" y="16" font-size="13" text-anchor="middle" fill="' + INK + '">Number of pieces of fruit eaten by Safia\'s friends</text>';
    s += '<line x1="20" y1="130" x2="300" y2="130" stroke="' + INK + '" stroke-width="2"/>';
    for (var v = 0; v <= 6; v++) {
      var x = 30 + v * 42;
      s += '<text x="' + x + '" y="150" font-size="15" text-anchor="middle" fill="' + INK + '">' + v + '</text>';
      for (var k = 0; k < (DOTS[v] || 0); k++) s += '<circle cx="' + x + '" cy="' + (118 - k * 20) + '" r="7" fill="' + (sel && sel[v] ? '#F59E0B' : INK) + '"/>';
    }
    s += '<text x="160" y="172" font-size="13" text-anchor="middle" fill="' + INK + '">Pieces of fruit eaten</text>';
    return svg(320, 180, s, 360);
  }

  // dinding pecahan no. 7 (D = 1/9, C = 1/7, B = 1/4, A = 1/3)
  var WALL = [['D', 9], ['C', 7], ['B', 4], ['A', 3]];
  function wallSVG(hl) {
    var s = '', X = 10, Wd = 300;
    WALL.forEach(function (r, i) {
      var w = Wd / r[1];
      for (var k = 0; k < r[1]; k++) {
        var on = hl === r[0] && k === 0;
        s += '<rect x="' + (X + k * w).toFixed(1) + '" y="' + (8 + i * 34) + '" width="' + w.toFixed(1) + '" height="30" fill="' + (on ? '#FDE68A' : '#fff') + '" stroke="' + INK + '" stroke-width="2"/>' +
          '<text x="' + (X + k * w + w / 2).toFixed(1) + '" y="' + (29 + i * 34) + '" font-size="14" text-anchor="middle" fill="' + INK + '">' + r[0] + '</text>';
      }
    });
    return svg(320, 148, s, 380);
  }

  // bangun X no. 18
  var CROSS_PTS = [[50, 20], [80, 50], [110, 20], [140, 50], [110, 80], [140, 110], [110, 140], [80, 110], [50, 140], [20, 110], [50, 80], [20, 50]];
  function crossSVG(lines) {
    var p = CROSS_PTS.map(function (a) { return a.join(','); }).join(' ');
    var s = '<polygon points="' + p + '" fill="#CBD5E1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    (lines || []).forEach(function (L) {
      s += '<line x1="' + L[0] + '" y1="' + L[1] + '" x2="' + L[2] + '" y2="' + L[3] + '" stroke="#E11D48" stroke-width="3" stroke-dasharray="7 5"/>';
    });
    return svg(160, 160, s, 170);
  }
  var CROSS_LINES = [[5, 5, 155, 155, 'diagonal ↘'], [155, 5, 5, 155, 'diagonal ↙'], [80, 2, 80, 158, 'tegak |'], [2, 80, 158, 80, 'mendatar —']];

  // kantong bola no. 20
  var BALLS = [1, 1, 2, 3, 3];
  function bagSVG(hl) {
    var s = '<path d="M30 150 Q10 150 20 110 L55 30 Q80 15 105 30 L140 110 Q150 150 130 150 Z" fill="#F8FAFC" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M60 28 Q80 10 100 28" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    var pos = [[62, 60], [94, 60], [45, 100], [80, 112], [115, 100]];
    BALLS.forEach(function (b, i) {
      var on = hl != null && (hl === 'odd' ? b % 2 === 1 : b === hl);
      s += '<circle cx="' + pos[i][0] + '" cy="' + pos[i][1] + '" r="14" fill="' + (on ? '#FDE68A' : '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<text x="' + pos[i][0] + '" y="' + (pos[i][1] + 6) + '" font-size="17" font-weight="bold" text-anchor="middle" fill="' + INK + '">' + b + '</text>';
    });
    return svg(160, 160, s, 170);
  }

  var TRI = svg(120, 100, '<polygon points="10,92 110,92 60,5.4" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', 120);

  var FRAME_PIC = '<div style="display:inline-block;border:6px solid #334155;border-radius:6px;padding:6px;background:#fff">' +
    '<div style="display:grid;grid-template-columns:repeat(4,34px);gap:4px;font-size:24px;line-height:34px;text-align:center">' +
    '<span>👨‍👩‍👧</span><span>🏙️</span><span>🧒</span><span>🐶</span><span>👫</span><span>🌳</span><span>🏠</span><span>👧</span></div></div>' +
    '<div style="font-size:13px;color:#64748B">1 photo frame = 8 photos</div>';

  var TV = '<table style="border-collapse:collapse;margin:auto;font-size:17px">' +
    '<tr><th style="border:2px solid #334155;padding:4px 14px">Time</th><th style="border:2px solid #334155;padding:4px 14px">Programme</th></tr>' +
    [['18:00', 'News'], ['18:15', 'Animals and Nature'], ['19:10', 'Cartoon Time'], ['19:25', 'Weather'], ['19:30', 'Film']].map(function (r) {
      return '<tr><td style="border:2px solid #334155;padding:4px 14px">' + r[0] + '</td><td style="border:2px solid #334155;padding:4px 14px;text-align:left">' + r[1] + '</td></tr>';
    }).join('') + '</table>';

  var ANG3 = svg(560, 110,
    '<g>' + angleBody(15, 10, 80, 100, 'A') + '</g>' +
    '<g>' + angleBody(45, 150, 80, 90, 'B') + '</g>' +
    '<g>' + angleBody(97, 300, 80, 80, 'C') + '</g>' +
    '<g>' + angleBody(145, 480, 80, 70, 'D') + '</g>', 520);

  /* ================= widget interaktif baru ================= */
  if (W && W.register) {
    // SUDUT: geser untuk membuka sudut, lihat jenisnya
    W.register('ea-angle', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var pic = el('div'); var info = el('div', 'ea-msg');
      var rg = el('input', 'ea-range'); rg.type = 'range'; rg.min = 5; rg.max = 180; rg.value = p.start || 40;
      var btns = el('div', 'ea-btns');
      box.appendChild(pic); box.appendChild(rg); box.appendChild(info); box.appendChild(btns);
      (p.marks || [['lancip', 40], ['siku-siku', 90], ['tumpul', 135], ['lurus', 180]]).forEach(function (m) {
        var b = el('button', 'ea-btn', m[0]);
        b.addEventListener('click', function () { rg.value = m[1]; draw(); beep(api, 'tap'); });
        btns.appendChild(b);
      });
      function kind(d) {
        if (d < 90) return ['#16A34A', 'ACUTE · lancip', 'lebih kecil dari siku-siku (kurang dari 90°)'];
        if (d === 90) return ['#2563EB', 'RIGHT ANGLE · siku-siku', 'tepat 90° = seperempat putaran (quarter turn), seperti pojok buku'];
        if (d < 180) return ['#DC2626', 'OBTUSE · tumpul', 'lebih besar dari siku-siku tapi kurang dari garis lurus (90°–180°)'];
        return ['#7C3AED', 'STRAIGHT · lurus', '180° = setengah putaran (half turn)'];
      }
      function draw() {
        var d = +rg.value; if (Math.abs(d - 90) <= 2) d = 90;
        pic.innerHTML = svg(240, 130, angleBody(d, 120, 110, 100) +
          '<path d="M134 110 V96 H120" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>', 300);
        var k = kind(d);
        info.innerHTML = '<span class="ea-big">' + d + '°</span> <span class="ea-tag" style="background:' + k[0] + '">' + k[1] + '</span><br>' + k[2] +
          (p.note ? '<br><small>' + p.note + '</small>' : '');
      }
      rg.addEventListener('input', draw);
      draw();
    });

    // DOT PLOT: ketuk kolom untuk memilih, titiknya dijumlah
    W.register('ea-dotplot', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var sel = {}, pic = el('div'), btns = el('div', 'ea-btns'), info = el('div', 'ea-msg');
      box.appendChild(pic); box.appendChild(el('div', '', '👆 Ketuk angka di bawah garis untuk memilih kolomnya:')); box.appendChild(btns); box.appendChild(info);
      [0, 1, 2, 3, 4, 5, 6].forEach(function (v) {
        var b = el('button', 'ea-btn', String(v));
        b.addEventListener('click', function () { sel[v] = !sel[v]; b.classList.toggle('on', !!sel[v]); draw(); beep(api, 'tap'); });
        btns.appendChild(b);
      });
      function draw() {
        pic.innerHTML = dotPlotSVG(sel);
        var n = 0, parts = [];
        Object.keys(sel).forEach(function (v) { if (sel[v]) { n += DOTS[v] || 0; parts.push((DOTS[v] || 0) + ' (makan ' + v + ')'); } });
        info.innerHTML = parts.length ? 'Titik terpilih: ' + parts.join(' + ') + ' = <b>' + n + ' teman</b>' + (sel[4] && sel[5] && sel[6] && !sel[3] && !sel[0] && !sel[1] && !sel[2] ? ' 🎉 Itulah yang makan LEBIH DARI 3!' : '')
          : 'Setiap titik = 1 teman. "More than 3" artinya 4, 5, 6 (angka 3 tidak ikut).';
      }
      draw();
    });

    // KELIPATAN: lihat angka terakhirnya
    W.register('ea-multiples', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var btns = el('div', 'ea-btns'), grid = el('div', 'ea-mult'), info = el('div', 'ea-msg');
      box.appendChild(btns); box.appendChild(grid); box.appendChild(info);
      var NOTE = {
        2: 'Kelipatan 2 selalu berakhiran 0, 2, 4, 6, 8 (genap) → tidak pernah ganjil ✅',
        5: 'Kelipatan 5 berakhiran 5 ATAU 0 (10, 20, 30…) → "selalu berakhiran 5" itu SALAH ❌',
        10: 'Kelipatan 10 selalu berakhiran 0 ✅',
        25: 'Kelipatan 25 berakhiran 25, 50, 75, 00 → kadang berakhiran 5 ✅'
      };
      [2, 5, 10, 25].forEach(function (n, i) {
        var b = el('button', 'ea-btn', 'Kelipatan ' + n);
        b.addEventListener('click', function () { show(n); beep(api, 'tap'); });
        btns.appendChild(b);
        if (i === 0) setTimeout(function () { show(p.start || 5); }, 0);
      });
      function show(n) {
        [].forEach.call(btns.children, function (b) { b.classList.toggle('on', b.textContent === 'Kelipatan ' + n); });
        grid.innerHTML = '';
        for (var k = 1; k <= 12; k++) { var v = String(n * k); grid.appendChild(el('span', '', v.slice(0, -1) + '<i>' + v.slice(-1) + '</i>')); }
        info.innerHTML = NOTE[n];
      }
    });

    // DINDING PECAHAN: ketuk baris, lihat besar 1 bagian
    W.register('ea-fwall', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var pic = el('div'), btns = el('div', 'ea-btns'), info = el('div', 'ea-msg');
      box.appendChild(pic); box.appendChild(btns); box.appendChild(info);
      WALL.slice().reverse().forEach(function (r) {
        var b = el('button', 'ea-btn', 'Baris ' + r[0]);
        b.addEventListener('click', function () {
          [].forEach.call(btns.children, function (x) { x.classList.remove('on'); }); b.classList.add('on');
          pic.innerHTML = wallSVG(r[0]);
          info.innerHTML = 'Baris <b>' + r[0] + '</b> dipotong menjadi <b>' + r[1] + '</b> bagian → 1 bagian = <b>1/' + r[1] + '</b>' +
            (r[0] === 'D' ? '<br>🎉 Potongan paling banyak = potongan paling KECIL!' : '<br>Bandingkan lebar kotak kuningnya dengan baris lain.');
          beep(api, 'tap');
        });
        btns.appendChild(b);
      });
      pic.innerHTML = wallSVG(null);
      info.innerHTML = 'Semakin banyak potongan dalam satu baris, semakin <b>kecil</b> setiap potongannya.';
    });

    // NILAI TEMPAT 5–6 DIGIT
    W.register('ea-pv', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var NAMES = [['HTh', 'hundred thousands', 'ratus ribuan', 100000], ['TTh', 'ten thousands', 'puluh ribuan', 10000], ['Th', 'thousands', 'ribuan', 1000], ['H', 'hundreds', 'ratusan', 100], ['T', 'tens', 'puluhan', 10], ['O', 'ones', 'satuan', 1]];
      var ds = String(p.n).split(''), cols = NAMES.slice(6 - ds.length);
      var row = el('div', 'ea-pv'), info = el('div', 'ea-msg');
      box.appendChild(el('div', 'ea-big', fmt(p.n))); box.appendChild(row); box.appendChild(info);
      ds.forEach(function (d, i) {
        var c = cols[i], b = el('button', '', '<small>' + c[0] + '</small><b>' + d + '</b><small>' + c[1] + '<br>' + c[2] + '</small>');
        b.addEventListener('click', function () {
          [].forEach.call(row.children, function (x) { x.classList.remove('on'); }); b.classList.add('on');
          info.innerHTML = 'Angka <b>' + d + '</b> ada di kolom <b>' + c[1] + '</b> (' + c[2] + ')<br>nilainya = ' + d + ' × ' + fmt(c[3]) + ' = <b>' + fmt(d * c[3]) + '</b>';
          beep(api, 'tap');
        });
        row.appendChild(b);
      });
      info.innerHTML = p.tip || '👆 Ketuk setiap angka untuk melihat nilainya.';
    });

    // BINGKAI FOTO: isi bingkai 8 foto sampai habis
    W.register('ea-frames', function (host, p, api) {
      var total = p.n || 70, size = p.size || 8, left = total, frames = 0;
      var box = el('div', 'ea-box'); host.appendChild(box);
      var pile = el('div', 'ea-pile'), wrap = el('div', 'ea-frames'), info = el('div', 'ea-msg'), btn = el('button', 'btn primary', '🖼️ Isi 1 bingkai (8 foto)');
      var reset = el('button', 'btn ghost', '↺ Ulang');
      var bb = el('div', 'ea-btns'); bb.appendChild(btn); bb.appendChild(reset);
      box.appendChild(pile); box.appendChild(bb); box.appendChild(wrap); box.appendChild(info);
      function draw() {
        pile.textContent = left ? Array(left + 1).join('📷') : '';
        info.innerHTML = 'Bingkai penuh: <b>' + frames + '</b> · foto tersisa: <b>' + left + '</b>' +
          (left < size ? '<br>' + (left ? 'Sisa ' + left + ' foto tidak cukup untuk 1 bingkai penuh (perlu 8). ' : '') + '🎉 Jadi bingkai yang terisi penuh = <b>' + frames + '</b>. (70 ÷ 8 = 8 sisa 6)' : '');
        btn.disabled = left < size;
      }
      btn.addEventListener('click', function () {
        if (left < size) return;
        left -= size; frames++;
        var f = el('div', 'ea-frame'); for (var i = 0; i < size; i++) f.appendChild(el('span', 'f', '📷'));
        wrap.appendChild(f); draw(); beep(api, left < size ? 'good' : 'tap');
      });
      reset.addEventListener('click', function () { left = total; frames = 0; wrap.innerHTML = ''; draw(); });
      draw();
    });

    // SIMETRI BANGUN X
    W.register('ea-cross', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var pic = el('div'), btns = el('div', 'ea-btns'), info = el('div', 'ea-msg'), on = [];
      box.appendChild(pic); box.appendChild(btns); box.appendChild(info);
      CROSS_LINES.forEach(function (L, i) {
        var b = el('button', 'ea-btn', 'Garis ' + L[4]);
        b.addEventListener('click', function () {
          if (on.indexOf(i) < 0) on.push(i); b.classList.add('on'); draw(); beep(api, on.length === 4 ? 'good' : 'tap');
        });
        btns.appendChild(b);
      });
      function draw() {
        pic.innerHTML = crossSVG(on.map(function (i) { return CROSS_LINES[i]; }));
        info.innerHTML = on.length ? 'Garis simetri ditemukan: <b>' + on.length + '</b>' + (on.length === 4 ? ' 🎉 Bangun X ini punya <b>4</b> garis simetri: 2 lewat lengan-lengannya, 1 tegak, 1 mendatar.' : '<br>Kalau dilipat di garis merah, kedua bagiannya sama persis. Cari yang lain!')
          : 'Bayangkan melipat bangun ini. Ketuk tombol untuk mencoba setiap garis lipat.';
      }
      draw();
    });

    // KANTONG BOLA: peluang
    W.register('ea-bag', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var pic = el('div'), btns = el('div', 'ea-btns'), info = el('div', 'ea-msg');
      box.appendChild(pic); box.appendChild(btns); box.appendChild(info);
      function word(k) { return k === 0 ? ['no chance', 'tidak mungkin'] : k === 5 ? ['certain', 'pasti'] : k === 2.5 ? ['even chance', 'peluang sama/separuh'] : k < 2.5 ? ['poor chance', 'peluang kecil'] : ['good chance', 'peluang besar']; }
      [[1, 'bola 1'], [2, 'bola 2'], [3, 'bola 3'], [4, 'bola 4'], ['odd', 'bola ganjil']].forEach(function (o) {
        var b = el('button', 'ea-btn', o[1]);
        b.addEventListener('click', function () {
          [].forEach.call(btns.children, function (x) { x.classList.remove('on'); }); b.classList.add('on');
          var k = BALLS.filter(function (v) { return o[0] === 'odd' ? v % 2 === 1 : v === o[0]; }).length, w = word(k);
          pic.innerHTML = bagSVG(o[0]);
          info.innerHTML = 'Ada <b>' + k + '</b> dari <b>5</b> bola → <b>' + w[0] + '</b> (' + w[1] + ')' +
            (o[0] === 1 ? '<br>Even chance = separuh-separuh. Separuh dari 5 bola itu 2½, padahal bola 1 hanya 2 → bukan even chance!' : '');
          beep(api, 'tap');
        });
        btns.appendChild(b);
      });
      pic.innerHTML = bagSVG(null);
      info.innerHTML = 'Ada 5 bola: 1, 1, 2, 3, 3. Ketuk tombol untuk menghitung peluangnya.';
    });

    // GABUNG 2 SEGITIGA SAMA SISI → BELAH KETUPAT
    W.register('ea-rhombus', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var pic = el('div'), info = el('div', 'ea-msg'), btn = el('button', 'btn primary', '🧲 Gabungkan!'), joined = false;
      box.appendChild(pic); box.appendChild(btn); box.appendChild(info);
      function draw() {
        var dx = joined ? 50 : 120, dy = joined ? 0 : 0;
        var t1 = '<polygon points="20,96 120,96 70,9.4" fill="#BFDBFE" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
        var t2 = '<g style="transition:transform .8s" transform="translate(' + dx + ',' + dy + ')"><polygon points="20,9.4 120,9.4 70,96" fill="#FBCFE8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/></g>';
        var lab = joined ? '<text x="40" y="50" font-size="13" fill="' + INK + '">sama</text><text x="140" y="50" font-size="13" fill="' + INK + '">sama</text><text x="55" y="114" font-size="13" fill="' + INK + '">sama</text><text x="105" y="8" font-size="13" fill="' + INK + '">sama</text>' : '';
        pic.innerHTML = svg(260, 120, t1 + t2 + lab, 320);
        info.innerHTML = joined ? '🎉 4 sisi sama panjang, tapi sudutnya <b>tidak</b> siku-siku → <b>Rhombus</b> (belah ketupat).<br>Bukan square, karena square harus punya sudut siku-siku.'
          : 'Segitiga sama sisi: ketiga sisinya sama panjang. Ayo gabungkan dua segitiga!';
      }
      btn.addEventListener('click', function () { joined = !joined; btn.textContent = joined ? '↺ Pisahkan' : '🧲 Gabungkan!'; draw(); beep(api, joined ? 'good' : 'tap'); });
      draw();
    });

    // PEMBULATAN ke puluh ribuan terdekat
    W.register('ea-round', function (host, p, api) {
      var box = el('div', 'ea-box'); host.appendChild(box);
      var n = p.n || 876543, lo = Math.floor(n / 10000) * 10000, hi = lo + 10000, mid = lo + 5000;
      var X = function (v) { return 30 + (v - lo) / 10000 * 400; };
      var pic = el('div'), info = el('div', 'ea-msg'), btn = el('button', 'btn primary', '🧭 Ke mana lebih dekat?');
      box.appendChild(el('div', 'ea-big', fmt(n))); box.appendChild(pic); box.appendChild(btn); box.appendChild(info);
      function draw(show) {
        var s = '<line x1="30" y1="60" x2="430" y2="60" stroke="' + INK + '" stroke-width="3"/>';
        for (var v = lo; v <= hi; v += 1000) s += '<line x1="' + X(v) + '" y1="' + (v === mid ? 48 : 54) + '" x2="' + X(v) + '" y2="66" stroke="' + INK + '" stroke-width="' + (v === mid ? 3 : 1.5) + '"/>';
        s += '<text x="30" y="88" font-size="14" text-anchor="middle" fill="' + INK + '">' + fmt(lo) + '</text><text x="430" y="88" font-size="14" text-anchor="middle" fill="' + INK + '">' + fmt(hi) + '</text>' +
          '<text x="' + X(mid) + '" y="40" font-size="12" text-anchor="middle" fill="#64748B">tengah ' + fmt(mid) + '</text>';
        s += '<circle cx="' + X(n) + '" cy="60" r="8" fill="#E11D48"/><text x="' + X(n) + '" y="106" font-size="13" text-anchor="middle" fill="#E11D48">' + fmt(n) + '</text>';
        if (show) s += '<path d="M' + X(n) + ' 52 Q' + ((X(n) + 430) / 2) + ' 10 426 52" fill="none" stroke="#16A34A" stroke-width="3" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#16A34A"/></marker></defs>';
        pic.innerHTML = svg(460, 115, s, 480);
        info.innerHTML = show ? 'Lihat angka puluh ribuan (<b>7</b>) lalu angka di kanannya (<b>6</b>). 6 ≥ 5 → bulatkan ke ATAS → <b>' + fmt(hi) + '</b> 🎉'
          : fmt(n) + ' ada di antara ' + fmt(lo) + ' dan ' + fmt(hi) + '. Melewati titik tengah atau belum?';
      }
      btn.addEventListener('click', function () { draw(true); beep(api, 'good'); });
      draw(false);
    });
  }

  /* ================= 25 soal ================= */
  q(1, 'math/2d-shapes', 1, {
    q: 'Which statement about angles is CORRECT?', qId: 'Pernyataan mana tentang sudut yang BENAR?',
    options: ['An acute angle is less than an obtuse angle.', 'A right angle is less than an acute angle.', 'A quarter turn is greater than an obtuse angle.', 'A right angle is greater than a half-turn.'],
    optionsId: ['Sudut lancip lebih kecil dari sudut tumpul.', 'Sudut siku-siku lebih kecil dari sudut lancip.', 'Seperempat putaran lebih besar dari sudut tumpul.', 'Sudut siku-siku lebih besar dari setengah putaran.'],
    hint: 'Urutkan dulu dari yang terkecil:<br>🟢 <b>acute</b> (lancip, &lt; 90°) → 🔵 <b>right angle</b> = quarter turn (90°) → 🔴 <b>obtuse</b> (tumpul, 90°–180°) → 🟣 <b>half turn</b> (180°).<br>Lalu cek setiap pilihan dengan urutan itu. Geser sudutnya di tombol 🎬!',
    help: { widget: 'ea-angle', params: { start: 40 }, caption: 'Geser untuk membuka sudut dan lihat namanya.' },
    explain: 'Acute (less than 90°) < right angle (90°, a quarter turn) < obtuse (between 90° and 180°) < half turn (180°). So an acute angle is less than an obtuse angle.',
    explainId: 'Lancip (< 90°) < siku-siku (90°, seperempat putaran) < tumpul (90°–180°) < setengah putaran (180°). Jadi lancip lebih kecil dari tumpul.'
  });
  q(2, 'math/add-subtract', 1, {
    q: 'Subtract 247 from 653.', qId: 'Kurangkan 247 dari 653 (653 − 247).',
    options: ['406', '404', '396', '394'],
    hint: '"Subtract 247 <b>from</b> 653" artinya <b>653 − 247</b> (angka sesudah "from" ditulis di depan).<br>1️⃣ Satuan: 3 − 7 tidak cukup → pinjam 1 puluhan → 13 − 7 = 6<br>2️⃣ Puluhan: tinggal 4 − 4 = 0<br>3️⃣ Ratusan: 6 − 2 = 4',
    help: { widget: 'column', params: { a: 653, b: 247, op: '-' }, caption: 'Kurangkan bersusun, perhatikan peminjaman.' },
    explain: '653 − 247: 13 − 7 = 6 (exchange a ten), 4 − 4 = 0, 6 − 2 = 4. Answer 406.',
    explainId: '653 − 247: 13 − 7 = 6 (pinjam 1 puluhan), 4 − 4 = 0, 6 − 2 = 4. Hasilnya 406.'
  });
  q(3, 'math/2d-shapes', 2, {
    q: 'Here are some angles labelled A, B, C and D. Which option shows the correct order of the angle sizes from the SMALLEST?',
    qId: 'Ada sudut A, B, C, dan D. Pilihan mana yang mengurutkan besar sudut mulai dari yang TERKECIL?',
    visual: ANG3, options: ['Angles A, B, C, D', 'Angles A, B, D, C', 'Angles A, C, B, D', 'Angles D, C, B, A'],
    optionsId: ['Sudut A, B, C, D', 'Sudut A, B, D, C', 'Sudut A, C, B, D', 'Sudut D, C, B, A'],
    hint: 'Yang dilihat adalah <b>seberapa lebar bukaan</b> kedua garis, BUKAN panjang garisnya.<br>A sangat sempit → B lancip → C hampir siku-siku → D terbuka lebar (tumpul).<br>Coba bentuk setiap sudut dengan penggeser di 🎬.',
    help: { widget: 'ea-angle', params: { start: 15, marks: [['A ≈ 15°', 15], ['B ≈ 45°', 45], ['C ≈ 97°', 97], ['D ≈ 145°', 145]] }, caption: 'Ketuk A, B, C, D dan bandingkan bukaannya.' },
    explain: 'A is a very small acute angle, B is a bigger acute angle, C is about a right angle and D is obtuse. Smallest to largest: A, B, C, D.',
    explainId: 'A lancip sangat kecil, B lancip lebih besar, C sekitar siku-siku, dan D tumpul. Dari terkecil: A, B, C, D.'
  });
  q(4, 'math/numbers', 2, {
    q: 'Safia asks her friends how many pieces of fruit they eat in one day. She records her data in a dot plot. How many of Safia\'s friends eat <b>more than 3</b> pieces of fruit?',
    qId: 'Safia bertanya kepada teman-temannya berapa buah yang mereka makan dalam sehari dan mencatatnya di dot plot. Berapa teman yang makan LEBIH DARI 3 buah?',
    visual: dotPlotSVG(null), options: ['3 friends', '1 friend', '4 friends', '10 friends'],
    optionsId: ['3 teman', '1 teman', '4 teman', '10 teman'],
    hint: '1 titik = 1 teman.<br>"More than 3" = <b>lebih dari 3</b> → kolom <b>4, 5, 6</b> saja (kolom 3 TIDAK ikut!).<br>Hitung titiknya: kolom 4 = 2, kolom 5 = 0, kolom 6 = 1 → 2 + 0 + 1 = ?',
    help: { widget: 'ea-dotplot', params: {}, caption: 'Pilih kolom 4, 5, dan 6, lalu lihat jumlah titiknya.' },
    explain: 'More than 3 means 4, 5 or 6 pieces. Column 4 has 2 dots, column 5 has 0 and column 6 has 1: 2 + 0 + 1 = 3 friends.',
    explainId: 'Lebih dari 3 berarti 4, 5, atau 6 buah. Kolom 4 ada 2 titik, kolom 5 ada 0, kolom 6 ada 1: 2 + 0 + 1 = 3 teman.'
  });
  q(5, 'math/multiplication', 2, {
    q: 'Which of these sentences about multiples is FALSE?', qId: 'Kalimat mana tentang kelipatan yang SALAH?',
    options: ['A multiple of 5 always ends in a 5.', 'A multiple of 2 never ends in an odd number.', 'A multiple of 10 always ends in a 0.', 'A multiple of 25 sometimes ends in a 5.'],
    optionsId: ['Kelipatan 5 selalu berakhiran 5.', 'Kelipatan 2 tidak pernah berakhiran angka ganjil.', 'Kelipatan 10 selalu berakhiran 0.', 'Kelipatan 25 kadang-kadang berakhiran 5.'],
    hint: 'Cari yang <b>SALAH</b>! Tulis beberapa kelipatan, lalu lihat angka terakhirnya:<br>5 → 5, <b>10</b>, 15, <b>20</b>… Apakah selalu berakhiran 5? 🤔<br>Kata "always" (selalu) cukup dibantah dengan SATU contoh saja.',
    help: { widget: 'ea-multiples', params: { start: 5 }, caption: 'Lihat angka terakhir setiap kelipatan.' },
    explain: 'Multiples of 5 end in 5 OR 0 (for example 10, 20). So "always ends in a 5" is false. The other sentences are true.',
    explainId: 'Kelipatan 5 berakhiran 5 ATAU 0 (misalnya 10, 20). Jadi "selalu berakhiran 5" itu salah. Kalimat lainnya benar.'
  });
  q(6, 'math/2d-shapes', 2, {
    q: 'What is the best estimate for this angle?', qId: 'Berapa perkiraan terbaik untuk sudut ini?',
    visual: angleSVG(97, 140), options: ['95°', '60°', '75°', '120°'],
    hint: 'Bandingkan dengan pojok buku (siku-siku = 90°).<br>Garis tegaknya sedikit <b>miring keluar</b> → sudutnya sedikit <b>lebih dari</b> 90°.<br>60° dan 75° lebih kecil dari 90°; 120° terlalu lebar. Jadi yang paling dekat?',
    help: { widget: 'ea-angle', params: { start: 97, marks: [['60°', 60], ['75°', 75], ['95°', 95], ['120°', 120]] }, caption: 'Bandingkan setiap ukuran dengan gambar soal.' },
    explain: 'The angle is just a little bigger than a right angle (90°), so the best estimate is 95°.',
    explainId: 'Sudutnya sedikit lebih besar dari siku-siku (90°), jadi perkiraan terbaik 95°.'
  });
  q(7, 'math/fractions', 2, {
    q: 'Here is part of a fraction wall. What is the letter that represents the smallest fraction?',
    qId: 'Ini sebagian dinding pecahan. Huruf mana yang menunjukkan pecahan terkecil?',
    visual: wallSVG(null), options: ['D', 'A', 'B', 'C'],
    hint: 'Hitung ada berapa potongan di setiap baris: A = 3, B = 4, C = 7, D = 9.<br>Kue yang dibagi ke <b>lebih banyak</b> orang → setiap potongan makin <b>kecil</b>! 🍰<br>Jadi 1/9 &lt; 1/7 &lt; 1/4 &lt; 1/3.',
    help: { widget: 'ea-fwall', params: {}, caption: 'Ketuk setiap baris dan bandingkan 1 potongannya.' },
    explain: 'D is split into 9 equal parts, the most parts, so each part (1/9) is the smallest.',
    explainId: 'Baris D dibagi menjadi 9 bagian, paling banyak, sehingga setiap bagian (1/9) paling kecil.'
  });
  q(8, 'math/numbers', 1, {
    q: 'Which temperature is the coldest?', qId: 'Suhu mana yang paling dingin?',
    options: ['−5 °C', '1 °C', '0 °C', '−3 °C'],
    hint: 'Suhu di bawah nol (minus) lebih dingin dari 0.<br>Di antara angka minus, <b>angka minus yang lebih besar</b> = lebih dingin: −5 lebih jauh di bawah nol daripada −3. 🥶',
    help: { widget: 'thermometer', params: { start: 1, target: -5 }, caption: 'Turunkan termometer sampai −5 °C.' },
    explain: '−5 °C is the furthest below zero, so it is the coldest: −5 < −3 < 0 < 1.',
    explainId: '−5 °C paling jauh di bawah nol, jadi paling dingin: −5 < −3 < 0 < 1.'
  });
  q(9, 'math/numbers', 1, {
    q: 'The sequence 8, 14, 20, 26, … continues in the same way. What are the next two numbers in the sequence?',
    qId: 'Barisan 8, 14, 20, 26, … berlanjut dengan aturan yang sama. Dua bilangan berikutnya adalah?',
    options: ['32, 38', '30, 34', '30, 36', '32, 36'],
    hint: 'Cari aturannya dulu: 8 → 14 → 20 → 26, setiap kali <b>+6</b>.<br>Lanjutkan: 26 + 6 = ?, lalu + 6 lagi = ?',
    help: { widget: 'number-line', params: { min: 8, max: 38, step: 6, jumps: [[8, 14, '+6'], [14, 20, '+6'], [20, 26, '+6'], [26, 32, '+6'], [32, 38, '+6']] }, caption: 'Lompat +6 setiap kali.' },
    explain: 'The rule is add 6. 26 + 6 = 32 and 32 + 6 = 38.',
    explainId: 'Aturannya tambah 6. 26 + 6 = 32 dan 32 + 6 = 38.'
  });
  q(10, 'math/numbers', 2, {
    q: '<b>857 023</b><br>What is the value of the digit 5?', qId: '857 023 — Berapa nilai angka 5?',
    options: ['fifty thousands', 'five hundreds', 'five thousands', 'five hundred thousands'],
    optionsId: ['lima puluh ribu', 'lima ratus', 'lima ribu', 'lima ratus ribu'],
    hint: 'Tulis di tabel nilai tempat dari kanan: O (satuan) 3, T (puluhan) 2, H (ratusan) 0, Th (ribuan) 7, <b>TTh (puluh ribuan) 5</b>, HTh (ratus ribuan) 8.<br>Jadi 5 bernilai 5 × 10 000 = 50 000 = <i>fifty thousand</i>.',
    help: { widget: 'ea-pv', params: { n: 857023, tip: '👆 Ketuk angka 5 untuk melihat nilainya.' }, caption: 'Ketuk setiap angka.' },
    explain: 'In 857 023 the 5 is in the ten thousands place, so its value is 50 000 (fifty thousand).',
    explainId: 'Pada 857 023 angka 5 ada di tempat puluh ribuan, jadi nilainya 50 000 (lima puluh ribu).'
  });
  q(11, 'math/fractions', 2, {
    q: 'Which of these calculations has an answer less than 10?', qId: 'Perhitungan mana yang hasilnya kurang dari 10?',
    options: ['1/3 of 24', '1/2 of 20', '1/4 of 48', '1/6 of 76'],
    optionsId: ['1/3 dari 24', '1/2 dari 20', '1/4 dari 48', '1/6 dari 76'],
    hint: '"1/3 of 24" = 24 dibagi 3. Hitung semuanya:<br>½ of 20 = 20 ÷ 2 = 10 (sama dengan 10, BUKAN kurang!)<br>⅓ of 24 = 24 ÷ 3 = ?<br>¼ of 48 = 48 ÷ 4 = 12<br>⅙ of 76 = 76 ÷ 6 = lebih dari 12',
    help: { widget: 'fraction-of', params: { n: 24, den: 3, num: 1 }, caption: 'Bagi 24 menjadi 3 kelompok sama banyak.' },
    explain: '1/3 of 24 = 8, which is less than 10. 1/2 of 20 = 10 (not less), 1/4 of 48 = 12 and 1/6 of 76 is more than 12.',
    explainId: '1/3 dari 24 = 8, kurang dari 10. 1/2 dari 20 = 10 (tidak kurang), 1/4 dari 48 = 12, dan 1/6 dari 76 lebih dari 12.'
  });
  q(12, 'math/time', 1, {
    q: 'Anna went home at 02:15 p.m. from school. Which clock shows the time Anna went home?',
    qId: 'Anna pulang sekolah pukul 02:15 p.m. (siang). Jam mana yang menunjukkan waktu itu?',
    options: [clockSVG(2, 15), clockSVG(3, 15), clockSVG(4, 10), clockSVG(2, 30)],
    hint: '02:15 = jam 2 lewat <b>15 menit</b> (quarter past two).<br>🔴 Jarum panjang (menit) → menunjuk angka <b>3</b> (3 × 5 = 15 menit).<br>⚫ Jarum pendek (jam) → sedikit <b>lewat angka 2</b>.<br>Coba atur jamnya di 🎬!',
    help: { widget: 'clock', params: { time: '12:00', target: '14:15', targetText: 'quarter past two (02:15 p.m.)' }, caption: 'Atur jam ke 02:15 p.m.' },
    explain: 'At 2:15 the minute hand points to 3 (15 minutes) and the hour hand is just past 2.',
    explainId: 'Pukul 2:15 jarum menit menunjuk angka 3 (15 menit) dan jarum jam sedikit lewat angka 2.'
  });
  q(13, 'math/2d-shapes', 1, {
    q: 'Which of these angles is OBTUSE?', qId: 'Sudut mana yang TUMPUL (obtuse)?',
    options: [angleSVG(140), angleSVG(15), angleSVG(45), angleSVG(90)],
    hint: '<b>Obtuse</b> (tumpul) = bukaannya <b>lebih lebar</b> dari pojok buku (siku-siku 90°) tapi belum lurus.<br>Kotak kecil ⦜ di pojok = tepat siku-siku, jadi itu BUKAN tumpul.<br>Cari sudut yang paling terbuka lebar!',
    help: { widget: 'ea-angle', params: { start: 140 }, caption: 'Geser dan lihat kapan sudut menjadi tumpul.' },
    explain: 'An obtuse angle is bigger than a right angle but smaller than a straight line. Only the wide-open angle is obtuse.',
    explainId: 'Sudut tumpul lebih besar dari siku-siku tetapi lebih kecil dari garis lurus. Hanya sudut yang terbuka lebar itu yang tumpul.'
  });
  q(14, 'math/multiplication', 1, {
    q: 'What is the product of 89 and 4?', qId: 'Berapa hasil kali 89 dan 4?',
    options: ['356', '346', '354', '364'],
    hint: '"Product" = hasil <b>kali</b>.<br>Pecah 89 = 80 + 9:<br>80 × 4 = 320<br>9 × 4 = 36<br>320 + 36 = ?<br>💡 Cara cepat: 90 × 4 = 360, lalu kurangi 4.',
    help: { widget: 'grid-method', params: { a: 89, b: 4 }, caption: 'Metode kotak: 80 × 4 dan 9 × 4.' },
    explain: '89 × 4 = 80 × 4 + 9 × 4 = 320 + 36 = 356.',
    explainId: '89 × 4 = 80 × 4 + 9 × 4 = 320 + 36 = 356.'
  });
  q(15, 'math/add-subtract', 2, {
    q: 'Which statement is CORRECT about odd and even numbers?', qId: 'Pernyataan mana yang BENAR tentang bilangan ganjil dan genap?',
    options: ['The sum of three odd numbers is odd.', 'The sum of two odd numbers is odd.', 'The sum of two even numbers is odd.', 'The sum of three odd numbers is even.'],
    optionsId: ['Jumlah tiga bilangan ganjil hasilnya ganjil.', 'Jumlah dua bilangan ganjil hasilnya ganjil.', 'Jumlah dua bilangan genap hasilnya ganjil.', 'Jumlah tiga bilangan ganjil hasilnya genap.'],
    hint: 'Coba dengan angka kecil!<br>Dua ganjil: 1 + 3 = 4 → <b>genap</b><br>Dua genap: 2 + 4 = 6 → <b>genap</b><br>Tiga ganjil: 1 + 3 + 5 = 9 → ?<br>💡 Ganjil + ganjil = genap, lalu genap + ganjil = ganjil.',
    help: { widget: 'odd-even', params: { a: 3, b: 5 }, caption: 'Dua ganjil jadi genap. Tambah satu ganjil lagi → ada sisa 1.' },
    explain: 'Odd + odd = even, and even + odd = odd. For example 1 + 3 + 5 = 9, which is odd.',
    explainId: 'Ganjil + ganjil = genap, lalu genap + ganjil = ganjil. Contoh 1 + 3 + 5 = 9, ganjil.'
  });
  q(16, 'math/multiplication', 2, {
    q: 'Safia puts 70 photos in photo frames. Each photo frame holds 8 photos. How many photo frames could she <b>completely fill</b>?',
    qId: 'Safia memasukkan 70 foto ke bingkai foto. Setiap bingkai muat 8 foto. Berapa bingkai yang bisa terisi PENUH?',
    visual: FRAME_PIC, options: ['8', '7', '9', '10'],
    hint: 'Hitung 70 ÷ 8. Pakai tabel 8: 8 × 8 = 64 ✅, 8 × 9 = 72 ❌ (lebih dari 70).<br>Jadi 70 ÷ 8 = 8 <b>sisa 6</b>.<br>Sisa 6 foto tidak cukup untuk 1 bingkai penuh, jadi jangan dibulatkan ke atas!',
    help: { widget: 'ea-frames', params: { n: 70, size: 8 }, caption: 'Isi bingkai satu per satu sampai fotonya kurang dari 8.' },
    explain: '70 ÷ 8 = 8 remainder 6. 8 frames are full; the 6 photos left cannot fill another frame.',
    explainId: '70 ÷ 8 = 8 sisa 6. 8 bingkai penuh; 6 foto sisanya tidak cukup untuk satu bingkai lagi.'
  });
  q(17, 'math/add-subtract', 1, {
    q: 'What is the missing number? <b>67 + □ = 120</b>', qId: 'Berapa angka yang hilang? 67 + □ = 120',
    options: ['53', '43', '63', '73'],
    hint: 'Pakai kebalikannya (inverse): □ = 120 − 67.<br>Atau hitung lompat dari 67: +3 → 70, +50 → 120. Jadi 3 + 50 = ?',
    help: { widget: 'number-line', params: { min: 60, max: 120, step: 10, marks: [67, 120], jumps: [[67, 70, '+3'], [70, 120, '+50']] }, caption: 'Lompat dari 67 ke 120.' },
    explain: '120 − 67 = 53. Check: 67 + 53 = 120.',
    explainId: '120 − 67 = 53. Cek: 67 + 53 = 120.'
  });
  q(18, 'math/2d-shapes', 2, {
    q: 'Here is a 2D shape. How many line(s) of symmetry does this shape have?', qId: 'Ini bangun datar. Berapa garis simetrinya?',
    visual: crossSVG(), options: ['4', '1', '2', '8'],
    hint: 'Garis simetri = garis lipat yang membuat kedua bagian <b>sama persis</b>.<br>Coba lipat:<br>• di sepanjang lengan miring ↘ dan ↙ (2 garis)<br>• tegak | dan mendatar — di tengah (2 garis)<br>Total berapa?',
    help: { widget: 'ea-cross', params: {}, caption: 'Coba setiap garis lipat.' },
    explain: 'The X shape folds exactly along both arms (2 lines) and also vertically and horizontally (2 lines): 4 lines of symmetry.',
    explainId: 'Bangun X bisa dilipat tepat di kedua lengannya (2 garis) serta tegak dan mendatar (2 garis): 4 garis simetri.'
  });
  q(19, 'math/numbers', 2, {
    q: 'Ali\'s password is a 5-digit number.<br>• 1 is in the thousands place<br>• 2 is in the tens place<br>• 3 is in the hundreds place<br>• 4 is in the ten thousands place<br>• 5 is in the ones place<br>What is Ali\'s password?',
    qId: 'Kata sandi Ali adalah bilangan 5 angka: 1 di ribuan, 2 di puluhan, 3 di ratusan, 4 di puluh ribuan, 5 di satuan. Berapa kata sandinya?',
    options: ['41 325', '14 325', '31 425', '41 523'],
    hint: 'Gambar 5 kotak: <b>TTh · Th · H · T · O</b>, lalu isi satu per satu:<br>TTh = 4, Th = 1, H = 3, T = 2, O = 5<br>Baca dari kiri: 4 1 3 2 5.',
    help: { widget: 'ea-pv', params: { n: 41325, tip: '👆 Ketuk setiap angka untuk mengecek tempatnya.' }, caption: 'Cek setiap kolom.' },
    explain: 'Ten thousands 4, thousands 1, hundreds 3, tens 2, ones 5 → 41 325.',
    explainId: 'Puluh ribuan 4, ribuan 1, ratusan 3, puluhan 2, satuan 5 → 41 325.'
  });
  q(20, 'math/fractions', 3, {
    q: 'Lily has a bag containing some numbered balls: 1, 1, 2, 3, 3. Lily picks a ball from the bag without looking. Which statement of likelihood below is FALSE?',
    qId: 'Lily punya kantong berisi bola bernomor 1, 1, 2, 3, 3. Ia mengambil satu bola tanpa melihat. Pernyataan peluang mana yang SALAH?',
    visual: bagSVG(null),
    options: ['There is an even chance that Lily will take a ball numbered 1.', 'There is no chance that Lily will take a ball numbered 4.', 'There is a poor chance that Lily will take a ball numbered 2.', 'There is a good chance that Lily will take an odd-numbered ball.'],
    optionsId: ['Peluang Lily mengambil bola nomor 1 adalah sama besar (separuh).', 'Lily tidak mungkin mengambil bola nomor 4.', 'Peluang Lily mengambil bola nomor 2 kecil.', 'Peluang Lily mengambil bola bernomor ganjil besar.'],
    hint: 'Hitung bolanya: total <b>5</b>. Bola 1 = 2, bola 2 = 1, bola 3 = 2, bola 4 = 0, ganjil (1 dan 3) = 4.<br><b>Even chance</b> = tepat separuh. Separuh dari 5 = 2½. Apakah 2 bola = separuh? 🤔<br>Cari yang SALAH!',
    help: { widget: 'ea-bag', params: {}, caption: 'Ketuk setiap tombol dan hitung bolanya.' },
    explain: 'Only 2 of the 5 balls are numbered 1, which is less than half, so "even chance" is false. No ball is 4 (no chance), 1 ball is 2 (poor chance), 4 balls are odd (good chance).',
    explainId: 'Hanya 2 dari 5 bola bernomor 1, kurang dari separuh, jadi "even chance" salah. Tidak ada bola 4 (tidak mungkin), 1 bola nomor 2 (peluang kecil), 4 bola ganjil (peluang besar).'
  });
  q(21, 'math/2d-shapes', 2, {
    q: 'Two equilateral triangles are joined to make a quadrilateral. What is the name of the quadrilateral?',
    qId: 'Dua segitiga sama sisi digabung menjadi segi empat. Apa nama segi empat itu?',
    visual: TRI, options: ['Rhombus', 'Square', 'Rectangle', 'Kite'],
    optionsId: ['Belah ketupat', 'Persegi', 'Persegi panjang', 'Layang-layang'],
    hint: 'Segitiga sama sisi: semua sisinya <b>sama panjang</b> dan sudutnya 60° (tidak siku-siku).<br>Setelah digabung: 4 sisi sama panjang, tapi tidak ada sudut siku-siku.<br>Bangun 4 sisi sama, miring = ?',
    help: { widget: 'ea-rhombus', params: {}, caption: 'Tekan tombol untuk menggabungkan dua segitiga.' },
    explain: 'All 4 sides are equal but there are no right angles, so it is a rhombus (not a square).',
    explainId: 'Keempat sisinya sama panjang tetapi tidak ada sudut siku-siku, jadi belah ketupat (bukan persegi).'
  });
  q(22, 'math/fractions', 2, {
    q: 'Rajiv has 45 toy cars. He gives 1/5 of the toy cars to his friend. What is the number of toy cars Rajiv has left?',
    qId: 'Rajiv punya 45 mobil mainan. Ia memberikan 1/5 dari mobilnya kepada temannya. Berapa mobil yang tersisa?',
    options: ['36 toy cars', '5 toy cars', '9 toy cars', '15 toy cars'],
    optionsId: ['36 mobil', '5 mobil', '9 mobil', '15 mobil'],
    hint: 'Ada <b>2 langkah</b>! ⚠️<br>1️⃣ 1/5 dari 45 = 45 ÷ 5 = 9 mobil (yang <b>diberikan</b>)<br>2️⃣ Yang <b>tersisa</b> = 45 − 9 = ?<br>Hati-hati: jangan berhenti di jawaban 9!',
    help: { widget: 'fraction-of', params: { n: 45, den: 5, num: 1, item: '🚗' }, caption: 'Bagi 45 mobil menjadi 5 kelompok. Satu kelompok diberikan.' },
    explain: '1/5 of 45 = 9 cars given away. 45 − 9 = 36 cars left.',
    explainId: '1/5 dari 45 = 9 mobil diberikan. 45 − 9 = 36 mobil tersisa.'
  });
  q(23, 'math/numbers', 2, {
    q: 'Round this number to the nearest 10 000: <b>876 543 = ______</b>', qId: 'Bulatkan ke puluh ribuan terdekat: 876 543 = ______',
    options: ['880 000', '870 000', '877 000', '900 000'],
    hint: '1️⃣ Garis bawahi angka di tempat puluh ribuan: 8<b><u>7</u></b>6 543<br>2️⃣ Lihat angka tepat di kanannya: <b>6</b><br>3️⃣ 5 atau lebih → bulatkan ke <b>atas</b> (7 jadi 8), angka di belakangnya jadi 0.<br>Jadi 876 543 → ?',
    help: { widget: 'ea-round', params: { n: 876543 }, caption: 'Lebih dekat ke 870 000 atau 880 000?' },
    explain: 'Look at the thousands digit: 6. It is 5 or more, so round up: 876 543 → 880 000.',
    explainId: 'Lihat angka ribuan: 6. Angka itu 5 atau lebih, jadi bulatkan ke atas: 876 543 → 880 000.'
  });
  q(24, 'math/add-subtract', 2, {
    q: 'Andhin writes two different addition calculations using the same digits:<br>• 234 + 567<br>• 567 + 234<br>Both calculations have the same answer. Which addition calculation has the same answer as Andhin\'s calculations?',
    qId: 'Andhin menulis 234 + 567 dan 567 + 234. Keduanya sama hasilnya. Penjumlahan mana yang hasilnya sama dengan milik Andhin?',
    options: ['564 + 237', '247 + 563', '327 + 564', '324 + 567'],
    hint: 'Hitung dulu: 234 + 567 = <b>801</b>.<br>💡 Cara cepat: lihat <b>satuannya</b>! 4 + 7 = 11 → hasilnya berakhiran 1.<br>Cek satuan setiap pilihan: 7+3=10, 7+4=11, 4+7=11, 4+7=11 → lalu hitung yang tersisa sampai ketemu 801.',
    help: { widget: 'column', params: { a: 564, b: 237, op: '+' }, caption: 'Hitung 564 + 237 dan bandingkan dengan 801.' },
    explain: '234 + 567 = 801. 564 + 237 = 801 as well. (247 + 563 = 810, 327 + 564 = 891, 324 + 567 = 891.)',
    explainId: '234 + 567 = 801. 564 + 237 juga 801. (247 + 563 = 810, 327 + 564 = 891, 324 + 567 = 891.)'
  });
  q(25, 'math/time', 2, {
    q: 'Here is part of a television timetable. Mike turns the television on at 6:30 p.m. How long does he have to wait to watch the Cartoon?',
    qId: 'Ini sebagian jadwal TV. Mike menyalakan TV pukul 6:30 p.m. Berapa lama ia harus menunggu untuk menonton Cartoon?',
    visual: TV, options: ['40 minutes', '20 minutes', '50 minutes', '100 minutes'],
    optionsId: ['40 menit', '20 menit', '50 menit', '100 menit'],
    hint: '1️⃣ Ubah ke 24 jam: 6:30 p.m. = <b>18:30</b><br>2️⃣ Cartoon Time mulai <b>19:10</b><br>3️⃣ Lompat: 18:30 → 19:00 = 30 menit, 19:00 → 19:10 = 10 menit<br>30 + 10 = ?',
    help: { widget: 'time-jumps', params: { from: '18:30', to: '19:10' }, caption: 'Lompat dari 18:30 ke 19:10.' },
    explain: '6:30 p.m. is 18:30. From 18:30 to 19:00 is 30 minutes, then to 19:10 is 10 more: 40 minutes.',
    explainId: '6:30 p.m. = 18:30. Dari 18:30 ke 19:00 = 30 menit, lalu ke 19:10 = 10 menit lagi: 40 menit.'
  });

  window.EASE_PAPERS = window.EASE_PAPERS || {};
  window.EASE_PAPERS['math-2425'] = paper;
})();
