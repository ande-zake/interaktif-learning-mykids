/*
 * WIDGET MATEMATIKA BERSAMA
 * Dipakai oleh halaman bahasan Math (math/*.html) dan Mock Ujian.
 * Butuh shared/topic.js (TamanWidgets) dimuat lebih dulu. Gaya: shared/math.css
 */
(function () {
  'use strict';
  var W = window.TamanWidgets;
  var SVGNS = 'http://www.w3.org/2000/svg';

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function svg(tag, attrs, parent) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function fmt(n) {
    var s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (n < 0 ? '−' : '') + s;
  }
  window.TamanMath = { el: el, svg: svg, fmt: fmt };

  /* ================================================================
     GARIS BILANGAN dengan lompatan
     params: { min, max, step (jarak label), marks: [n], jumps: [[dari, ke, 'label']], highlight: n }
     ================================================================ */
  W.register('number-line', function (host, p) {
    var min = p.min != null ? p.min : 0, max = p.max != null ? p.max : 10, step = p.step || 1;
    var Wd = 640, H = 150, pad = 30, y = 105;
    var s = svg('svg', { viewBox: '0 0 ' + Wd + ' ' + H, class: 'nl-svg' }, host);
    function X(v) { return pad + (v - min) / (max - min) * (Wd - 2 * pad); }
    svg('line', { x1: pad - 10, y1: y, x2: Wd - pad + 10, y2: y, class: 'nl-axis' }, s);
    var minor = p.minor || step;
    for (var v = min; v <= max + 1e-9; v += minor) {
      var big = Math.abs((v - min) % step) < 1e-9 || Math.abs((v - min) % step - step) < 1e-9;
      svg('line', { x1: X(v), y1: y - (big ? 9 : 5), x2: X(v), y2: y + (big ? 9 : 5), class: 'nl-tick' }, s);
      if (big) {
        var t = svg('text', { x: X(v), y: y + 28, class: 'nl-num' + (v === 0 ? ' zero' : '') }, s);
        t.textContent = fmt(Math.round(v * 100) / 100);
      }
    }
    (p.marks || []).forEach(function (m) {
      svg('circle', { cx: X(m), cy: y, r: 8, class: 'nl-mark' }, s);
      var t = svg('text', { x: X(m), y: y - 16, class: 'nl-mark-t' }, s);
      t.textContent = fmt(m);
    });
    (p.jumps || []).forEach(function (j, i) {
      var x1 = X(j[0]), x2 = X(j[1]), mid = (x1 + x2) / 2, hgt = 40 + (i % 2) * 6;
      svg('path', { d: 'M' + x1 + ',' + (y - 4) + ' Q' + mid + ',' + (y - hgt * 1.6) + ' ' + x2 + ',' + (y - 4), class: 'nl-jump', style: 'animation-delay:' + (i * 0.35) + 's' }, s);
      var t = svg('text', { x: mid, y: y - hgt - 6, class: 'nl-jump-t', style: 'animation-delay:' + (i * 0.35) + 's' }, s);
      t.textContent = j[2] || ((j[1] - j[0] > 0 ? '+' : '') + (j[1] - j[0]));
    });
    if (p.highlight != null) {
      svg('circle', { cx: X(p.highlight), cy: y, r: 11, class: 'nl-hl' }, s);
    }
    if (p.caption) host.appendChild(el('p', 'nl-cap', p.caption));
  });

  /* ================================================================
     NILAI TEMPAT 4 DIGIT (tombol + / −)
     params: { target, start, gate }
     ================================================================ */
  W.register('place-value', function (host, p, api) {
    var COLS = [['Th', 'thousands', 'ribuan', 1000], ['H', 'hundreds', 'ratusan', 100], ['T', 'tens', 'puluhan', 10], ['O', 'ones', 'satuan', 1]];
    var digits = (p.start != null ? String(p.start).padStart(4, '0') : '0000').split('').map(Number);
    if (p.target != null) host.appendChild(el('div', 'pv-target', '🎯 Buat bilangan <b>' + fmt(p.target) + '</b> dengan tombol ▲ ▼'));
    var chart = el('div', 'pv-chart');
    host.appendChild(chart);
    var info = el('div', 'pv-info');
    host.appendChild(info);
    var cells = [];
    COLS.forEach(function (c, i) {
      var col = el('div', 'pv-col pv-' + c[0]);
      col.innerHTML = '<div class="pv-head">' + c[0] + '<small>' + c[1] + '<br>' + c[2] + '</small></div>';
      var up = el('button', 'pv-btn', '▲');
      var dig = el('div', 'pv-digit', '0');
      var down = el('button', 'pv-btn', '▼');
      var dots = el('div', 'pv-dots');
      up.addEventListener('click', function () { if (digits[i] < 9) { digits[i]++; render(); api.beep('tap'); } });
      down.addEventListener('click', function () { if (digits[i] > 0) { digits[i]--; render(); api.beep('tap'); } });
      col.appendChild(up); col.appendChild(dig); col.appendChild(down); col.appendChild(dots);
      chart.appendChild(col);
      cells.push({ dig: dig, dots: dots, val: c[3], name: c[1] });
    });
    var done = false;
    function render() {
      var n = 0, parts = [];
      digits.forEach(function (d, i) {
        cells[i].dig.textContent = d;
        cells[i].dots.innerHTML = new Array(d + 1).join('<i></i>');
        n += d * cells[i].val;
        if (d) parts.push(fmt(d * cells[i].val));
      });
      info.innerHTML = '<div class="pv-num">' + fmt(n) + '</div><div class="pv-exp">= ' + (parts.join(' + ') || '0') + '</div>';
      if (p.target != null && n === p.target && !done) {
        done = true;
        info.innerHTML += '<div class="pv-ok">🎉 Tepat! Nilai tiap angka bergantung pada <b>posisinya</b>.</div>';
        api.beep('good');
        if (p.gate) api.done();
      }
    }
    render();
  });

  /* ================================================================
     ×10 ×100 ÷10 ÷100 (angka bergeser di tabel nilai tempat)
     params: { start, gate }
     ================================================================ */
  W.register('times-ten', function (host, p, api) {
    var n = p.start || 35, used = {};
    var heads = ['Th', 'H', 'T', 'O'];
    var table = el('div', 'tt-table');
    host.appendChild(table);
    var eq = el('div', 'tt-eq');
    host.appendChild(eq);
    var btns = el('div', 'tt-btns');
    host.appendChild(btns);
    var msg = el('p', 'tt-msg');
    host.appendChild(msg);
    function render(shift) {
      var s = String(n).padStart(4, ' ');
      table.innerHTML = heads.map(function (h) { return '<div class="tt-h">' + h + '</div>'; }).join('') +
        s.split('').map(function (c) { return '<div class="tt-d' + (shift ? ' ' + shift : '') + '">' + (c === ' ' ? '' : c) + '</div>'; }).join('');
    }
    [['× 10', 10, 1], ['× 100', 100, 1], ['÷ 10', 10, -1], ['÷ 100', 100, -1]].forEach(function (b) {
      var bt = el('button', 'btn ' + (b[2] > 0 ? 'primary' : 'ghost'), b[0]);
      bt.addEventListener('click', function () {
        var before = n;
        var next = b[2] > 0 ? n * b[1] : n / b[1];
        if (next > 9999 || next !== Math.floor(next)) {
          msg.innerHTML = '🙅 Hasilnya tidak muat di tabel ini. Coba tombol lain, atau tekan 🔄 untuk mulai lagi.';
          api.beep('bad');
          return;
        }
        n = next;
        used[b[0]] = true;
        var places = String(b[1]).length - 1;
        render(b[2] > 0 ? 'left' + places : 'right' + places);
        eq.innerHTML = fmt(before) + ' ' + b[0] + ' = <b>' + fmt(n) + '</b>';
        msg.innerHTML = b[2] > 0
          ? '⬅️ Setiap angka bergeser <b>' + places + ' tempat ke kiri</b>' + (places === 1 ? '. Tempat satuan diisi 0.' : '. Ditambah dua angka 0.')
          : '➡️ Setiap angka bergeser <b>' + places + ' tempat ke kanan</b>.';
        api.beep('good');
        if (p.gate && used['× 10'] && used['× 100']) api.done();
      });
      btns.appendChild(bt);
    });
    var reset = el('button', 'btn ghost', '🔄');
    reset.addEventListener('click', function () { n = p.start || 35; render(); eq.innerHTML = ''; msg.innerHTML = ''; });
    btns.appendChild(reset);
    render();
    eq.innerHTML = 'Mulai dari <b>' + fmt(n) + '</b>';
  });

  /* ================================================================
     TERMOMETER (bilangan negatif)
     params: { start, target, gate }
     ================================================================ */
  W.register('thermometer', function (host, p, api) {
    var t = p.start != null ? p.start : 3;
    var wrap = el('div', 'th-wrap');
    host.appendChild(wrap);
    var s = svg('svg', { viewBox: '0 0 130 330', class: 'th-svg' }, wrap);
    var MIN = -10, MAX = 10, top = 20, bot = 270;
    function Y(v) { return bot - (v - MIN) / (MAX - MIN) * (bot - top); }
    svg('rect', { x: 45, y: top - 10, width: 24, height: bot - top + 20, rx: 12, class: 'th-tube' }, s);
    svg('circle', { cx: 57, cy: bot + 26, r: 22, class: 'th-bulb' }, s);
    var merc = svg('rect', { x: 51, width: 12, rx: 6, class: 'th-merc' }, s);
    for (var v = MIN; v <= MAX; v++) {
      svg('line', { x1: 69, x2: v % 5 === 0 ? 84 : 77, y1: Y(v), y2: Y(v), class: 'th-tick' }, s);
      if (v % 2 === 0) { var tx = svg('text', { x: 90, y: Y(v) + 5, class: 'th-num' + (v === 0 ? ' zero' : v < 0 ? ' neg' : '') }, s); tx.textContent = fmt(v); }
    }
    var side = el('div', 'th-side');
    wrap.appendChild(side);
    var read = el('div', 'th-read');
    side.appendChild(read);
    if (p.target != null) side.appendChild(el('div', 'pv-target', '🎯 Ubah suhunya menjadi <b>' + fmt(p.target) + ' °C</b>'));
    var b1 = el('button', 'btn primary', '🔥 warmer +1 °C');
    var b2 = el('button', 'btn ghost', '❄️ colder −1 °C');
    side.appendChild(b1); side.appendChild(b2);
    var msg = el('div', 'th-msg');
    side.appendChild(msg);
    var done = false;
    function render() {
      merc.setAttribute('y', Y(t));
      merc.setAttribute('height', bot + 20 - Y(t));
      read.innerHTML = '🌡️ <b>' + fmt(t) + ' °C</b>' + (t < 0 ? '<small> = ' + Math.abs(t) + ' derajat di bawah nol</small>' : '');
      if (p.target != null && t === p.target && !done) {
        done = true;
        msg.innerHTML = '🎉 Tepat! Saat melewati 0, bilangan menjadi <b>negatif</b>. Makin jauh di bawah 0, makin dingin.';
        api.beep('good');
        if (p.gate) api.done();
      }
    }
    b1.addEventListener('click', function () { if (t < MAX) { t++; render(); api.beep('tap'); } });
    b2.addEventListener('click', function () { if (t > MIN) { t--; render(); api.beep('tap'); } });
    render();
  });
})();
