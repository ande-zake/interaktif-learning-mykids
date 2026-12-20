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

  /* ================================================================
     JAM ANALOG + DIGITAL (12 jam & 24 jam)
     params: { time: '15:45', mode: 'set'|'show', target: '15:45', targetText, gate }
     ================================================================ */
  function toMin(t) { var a = String(t).split(':'); return (+a[0]) * 60 + (+a[1]); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function t24(m) { m = ((m % 1440) + 1440) % 1440; return pad2(Math.floor(m / 60)) + ':' + pad2(m % 60); }
  function t12(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':' + pad2(mm) + (h < 12 ? ' a.m.' : ' p.m.');
  }
  function words(m) {
    m = ((m % 1440) + 1440) % 1440;
    var N = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
    var h = Math.floor(m / 60) % 12, mm = m % 60, next = (h + 1) % 12;
    if (mm === 0) return N[h] + ' o\'clock';
    if (mm === 15) return 'quarter past ' + N[h];
    if (mm === 30) return 'half past ' + N[h];
    if (mm === 45) return 'quarter to ' + N[next];
    if (mm < 30) return mm + ' minutes past ' + N[h];
    return (60 - mm) + ' minutes to ' + N[next];
  }
  function clockSVG(m, size) {
    var h = (m / 60) % 12, mm = m % 60;
    var out = '<svg viewBox="0 0 200 200" class="ck-svg" style="width:' + (size || 200) + 'px"><circle cx="100" cy="100" r="92" class="ck-face"/>';
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, r1 = i % 5 === 0 ? 78 : 84;
      out += '<line x1="' + (100 + Math.sin(a) * r1) + '" y1="' + (100 - Math.cos(a) * r1) + '" x2="' + (100 + Math.sin(a) * 88) + '" y2="' + (100 - Math.cos(a) * 88) + '" class="ck-tick' + (i % 5 === 0 ? ' big' : '') + '"/>';
    }
    for (var n = 1; n <= 12; n++) {
      var b = n * 30 * Math.PI / 180;
      out += '<text x="' + (100 + Math.sin(b) * 64) + '" y="' + (100 - Math.cos(b) * 64 + 7) + '" class="ck-num">' + n + '</text>';
    }
    out += '<line x1="100" y1="100" x2="100" y2="52" class="ck-hour" transform="rotate(' + (h * 30) + ' 100 100)"/>' +
      '<line x1="100" y1="100" x2="100" y2="24" class="ck-min" transform="rotate(' + (mm * 6) + ' 100 100)"/>' +
      '<circle cx="100" cy="100" r="6" class="ck-pin"/></svg>';
    return out;
  }
  window.TamanMath.clockSVG = function (t, size) { return clockSVG(toMin(t), size); };
  window.TamanMath.t12 = t12;
  window.TamanMath.t24 = t24;

  W.register('clock', function (host, p, api) {
    var m = toMin(p.time || '09:00');
    var target = p.target != null ? toMin(p.target) : null;
    if (target != null) host.appendChild(el('div', 'pv-target', '🎯 Set the clock to <b>' + (p.targetText || words(target)) + '</b>'));
    var wrap = el('div', 'ck-wrap');
    host.appendChild(wrap);
    var face = el('div', 'ck-face-wrap');
    var info = el('div', 'ck-info');
    wrap.appendChild(face); wrap.appendChild(info);
    var btns = el('div', 'ck-btns');
    if (p.mode !== 'show') host.appendChild(btns);
    [['−1 h', -60], ['−5 min', -5], ['+5 min', 5], ['+1 h', 60]].forEach(function (b) {
      var x = el('button', 'btn ' + (b[1] > 0 ? 'primary' : 'ghost'), b[0]);
      x.addEventListener('click', function () { m = (m + b[1] + 1440) % 1440; render(); api.beep('tap'); });
      btns.appendChild(x);
    });
    var done = false;
    function render() {
      face.innerHTML = clockSVG(m, 220);
      info.innerHTML =
        '<div class="ck-row"><span>12-hour</span><b>' + t12(m) + '</b></div>' +
        '<div class="ck-row"><span>24-hour</span><b>' + t24(m) + '</b></div>' +
        '<div class="ck-words">"' + words(m) + (m < 720 ? ' in the morning' : m < 1080 ? ' in the afternoon' : ' in the evening') + '"</div>';
      if (target != null && m === target && !done) {
        done = true;
        info.innerHTML += '<div class="pv-ok">🎉 Correct!</div>';
        api.beep('good');
        if (p.gate) api.done();
      }
    }
    render();
  });

  /* ================================================================
     MENGHITUNG SELANG WAKTU (lompat ke jam bulat)
     params: { from: '09:40', to: '11:15' }
     ================================================================ */
  W.register('time-jumps', function (host, p) {
    var a = toMin(p.from), b = toMin(p.to);
    var stops = [a];
    var nextHour = Math.ceil(a / 60) * 60;
    if (nextHour > a && nextHour <= b) stops.push(nextHour);
    var lastHour = Math.floor(b / 60) * 60;
    if (lastHour > stops[stops.length - 1]) stops.push(lastHour);
    if (b > stops[stops.length - 1]) stops.push(b);
    function dur(x) {
      var h = Math.floor(x / 60), mm = x % 60;
      return (h ? h + ' h' : '') + (h && mm ? ' ' : '') + (mm ? mm + ' min' : '');
    }
    var row = el('div', 'tj-row');
    host.appendChild(row);
    stops.forEach(function (s, i) {
      if (i > 0) row.appendChild(el('div', 'tj-jump', '<span>+' + dur(s - stops[i - 1]) + '</span>➜'));
      row.appendChild(el('div', 'tj-stop', t24(s)));
    });
    host.appendChild(el('div', 'tj-total', 'Total: ' + stops.slice(1).map(function (s, i) { return dur(s - stops[i]); }).join(' + ') +
      ' = <b>' + dur(b - a) + '</b>' + (b - a >= 60 ? ' <small>(' + (b - a) + ' minutes)</small>' : '')));
  });

  /* ================================================================
     PENJUMLAHAN / PENGURANGAN BERSUSUN (langkah demi langkah)
     params: { a, b, op: '+'|'-', gate }
     ================================================================ */
  W.register('column', function (host, p, api) {
    var a = p.a, b = p.b, op = p.op || '+';
    var n = Math.max(String(a).length, String(b).length, String(op === '+' ? a + b : a - b).length);
    var A = String(a).padStart(n, ' ').split('').map(function (c) { return c === ' ' ? null : +c; });
    var B = String(b).padStart(n, ' ').split('').map(function (c) { return c === ' ' ? null : +c; });
    var heads = ['Th', 'H', 'T', 'O'].slice(4 - n);
    var steps = [], carry = 0, work = A.slice(), changed = {}, res = new Array(n).fill(null), carries = new Array(n).fill(null);
    var names = { Th: 'thousands', H: 'hundreds', T: 'tens', O: 'ones' };
    for (var i = n - 1; i >= 0; i--) {
      var da = work[i] || 0, db = B[i] || 0, text;
      if (op === '+') {
        var s = da + db + carry;
        text = '<b>' + names[heads[i]] + '</b>: ' + da + ' + ' + db + (carry ? ' + ' + carry + ' (carried)' : '') + ' = ' + s;
        res[i] = s % 10;
        carry = Math.floor(s / 10);
        if (carry && i > 0) { carries[i - 1] = carry; text += ' → write <b>' + (s % 10) + '</b>, carry <b>1</b> to the ' + names[heads[i - 1]]; }
        else if (carry) { res[i] = s; }
        else text += ' → write <b>' + s + '</b>';
      } else {
        text = '';
        if (da < db) {
          var j = i - 1;
          while (j >= 0 && (work[j] || 0) === 0) j--;
          for (var k = j; k < i; k++) {
            work[k] = (work[k] || 0) - 1; changed[k] = work[k];
            work[k + 1] = (k + 1 === i ? da : work[k + 1]) + 10; changed[k + 1] = work[k + 1];
            if (k + 1 < i) { work[k + 1] -= 0; }
          }
          da = work[i];
          text += '<b>' + names[heads[i]] + '</b>: ' + (da - 10) + ' − ' + db + ' tidak bisa → <b>exchange</b> (tukar) 1 dari kolom kiri: ';
        } else text += '<b>' + names[heads[i]] + '</b>: ';
        res[i] = da - db;
        text += da + ' − ' + db + ' = <b>' + (da - db) + '</b>';
      }
      steps.push({ col: i, text: text, res: res.slice(), carries: carries.slice(), work: work.slice(), changed: JSON.parse(JSON.stringify(changed)) });
    }
    var shown = -1;
    var grid = el('div', 'col-grid');
    grid.style.gridTemplateColumns = '40px repeat(' + n + ', 54px)';
    host.appendChild(grid);
    var msg = el('div', 'col-msg', 'Mulai dari kolom <b>ones</b> (paling kanan) ➡️ tekan <b>Next step</b>.');
    host.appendChild(msg);
    var btn = el('button', 'btn primary', 'Next step ▶');
    host.appendChild(btn);
    function render() {
      var st = steps[shown] || { res: new Array(n).fill(null), carries: new Array(n).fill(null), work: A, changed: {} };
      var h = '<div></div>' + heads.map(function (x) { return '<div class="col-h">' + x + '</div>'; }).join('');
      h += '<div></div>' + A.map(function (d, i) {
        var c = st.carries[i], ch = st.changed[i];
        return '<div class="col-carry">' + (op === '+' && c ? c : (ch != null ? ch : '')) + '</div>';
      }).join('');
      h += '<div></div>' + A.map(function (d, i) { return '<div class="col-d' + (st.changed[i] != null ? ' crossed' : '') + (shown >= 0 && steps[shown].col === i ? ' now' : '') + '">' + (d == null ? '' : d) + '</div>'; }).join('');
      h += '<div class="col-op">' + (op === '+' ? '+' : '−') + '</div>' + B.map(function (d, i) { return '<div class="col-d' + (shown >= 0 && steps[shown].col === i ? ' now' : '') + '">' + (d == null ? '' : d) + '</div>'; }).join('');
      h += '<div></div>' + st.res.map(function (d) { return '<div class="col-r">' + (d == null ? '' : d) + '</div>'; }).join('');
      grid.innerHTML = h;
    }
    btn.addEventListener('click', function () {
      if (shown < steps.length - 1) {
        shown++;
        msg.innerHTML = steps[shown].text;
        api.beep('tap');
        render();
        if (shown === steps.length - 1) {
          btn.innerHTML = '🔄 Lagi';
          msg.innerHTML += '<div class="pv-ok">🎉 ' + fmt(a) + ' ' + (op === '+' ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(op === '+' ? a + b : a - b) + '</div>';
          api.beep('good');
          if (p.gate) api.done();
        }
      } else {
        shown = -1; btn.innerHTML = 'Next step ▶';
        msg.innerHTML = 'Mulai dari kolom <b>ones</b> (paling kanan) ➡️ tekan <b>Next step</b>.';
        render();
      }
    });
    render();
  });

  /* ================================================================
     GANJIL & GENAP (titik berpasangan)
     params: { a, b, gate }
     ================================================================ */
  W.register('odd-even', function (host, p, api) {
    var a = p.a || 3, b = p.b || 5, tried = {};
    var wrap = el('div', 'oe-wrap');
    host.appendChild(wrap);
    var res = el('div', 'oe-res');
    host.appendChild(res);
    function dots(n, cls) {
      var h = '<div class="oe-dots">';
      for (var i = 0; i < n; i += 2) h += '<div class="oe-pair"><i class="' + cls + '"></i>' + (i + 1 < n ? '<i class="' + cls + '"></i>' : '<i class="oe-empty"></i>') + '</div>';
      return h + '</div>';
    }
    function kind(n) { return n % 2 ? 'odd' : 'even'; }
    function render() {
      wrap.innerHTML = '';
      [['a', a, 'x'], ['b', b, 'y']].forEach(function (v) {
        var box = el('div', 'oe-box');
        box.innerHTML = '<div class="oe-n">' + v[1] + ' <small>' + kind(v[1]) + '</small></div>' + dots(v[1], v[2]);
        var ctr = el('div', 'oe-ctr');
        var m = el('button', 'pv-btn', '−'), pl = el('button', 'pv-btn', '+');
        m.addEventListener('click', function () { if (v[0] === 'a' && a > 1) a--; if (v[0] === 'b' && b > 1) b--; render(); api.beep('tap'); });
        pl.addEventListener('click', function () { if (v[0] === 'a' && a < 15) a++; if (v[0] === 'b' && b < 15) b++; render(); api.beep('tap'); });
        ctr.appendChild(m); ctr.appendChild(pl);
        box.appendChild(ctr);
        wrap.appendChild(box);
        if (v[0] === 'a') wrap.appendChild(el('div', 'oe-plus', '+'));
      });
      var sum = a + b;
      var sumBox = el('div', 'oe-box sum');
      var h = '<div class="oe-n">= ' + sum + ' <small>' + kind(sum) + '</small></div><div class="oe-dots">';
      var all = [];
      for (var i = 0; i < a; i++) all.push('x');
      for (var j = 0; j < b; j++) all.push('y');
      // pasangkan sisa a dengan sisa b agar terlihat "dua sisa jadi pasangan"
      if (a % 2 && b % 2) { var last = all.splice(a - 1, 1)[0]; all.push(last); all.push(all.splice(all.length - 2, 1)[0]); }
      for (var k = 0; k < all.length; k += 2) h += '<div class="oe-pair"><i class="' + all[k] + '"></i>' + (k + 1 < all.length ? '<i class="' + all[k + 1] + '"></i>' : '<i class="oe-empty"></i>') + '</div>';
      sumBox.innerHTML = h + '</div>';
      wrap.appendChild(el('div', 'oe-plus', '='));
      wrap.appendChild(sumBox);
      var rule = kind(a) + ' + ' + kind(b) + ' = ' + kind(sum);
      tried[rule] = true;
      res.innerHTML = '<b>' + rule.toUpperCase() + '</b>' +
        (a % 2 && b % 2 ? '<br>Dua titik sisa (yang tidak punya pasangan) bergabung menjadi <b>satu pasangan baru</b>, jadi hasilnya genap!' :
          (a % 2 || b % 2) ? '<br>Masih ada <b>satu titik sisa</b>, jadi hasilnya ganjil.' : '<br>Semua titik sudah berpasangan, jadi hasilnya genap.');
      if (p.gate && tried['odd + odd = even'] && (tried['odd + even = odd'] || tried['even + odd = odd'])) api.done();
    }
    render();
  });

  /* ================================================================
     KOTAK 100 — KELIPATAN
     params: { n: 6, also: 4, pick: true }
     ================================================================ */
  W.register('hundred-square', function (host, p, api) {
    var n = p.n || 3, also = p.also || null;
    var bar = el('div', 'hs-bar');
    if (p.pick !== false) host.appendChild(bar);
    var grid = el('div', 'hs-grid');
    host.appendChild(grid);
    var info = el('div', 'hs-info');
    host.appendChild(info);
    for (var k = 2; k <= 10; k++) (function (k) {
      var b = el('button', 'pm-btn', '×' + k);
      b.addEventListener('click', function () {
        if (k === n) return;
        also = n; n = k; render(); api.beep('tap');
      });
      b.setAttribute('data-k', k);
      bar.appendChild(b);
    })(k);
    function render() {
      var h = '', common = [];
      for (var i = 1; i <= 100; i++) {
        var a = i % n === 0, b = also && i % also === 0;
        if (a && b) common.push(i);
        h += '<div class="hs-c' + (a ? ' a' : '') + (b ? ' b' : '') + '">' + i + '</div>';
      }
      grid.innerHTML = h;
      Array.prototype.forEach.call(bar.children, function (x) { var k = +x.getAttribute('data-k'); x.classList.toggle('on', k === n); x.classList.toggle('on2', k === also); });
      info.innerHTML = '<span class="hs-key a"></span> multiples of <b>' + n + '</b>' +
        (also ? ' &nbsp; <span class="hs-key b"></span> multiples of <b>' + also + '</b><br>⭐ <b>Common multiples</b> (kelipatan persekutuan): ' + common.slice(0, 8).join(', ') + (common.length > 8 ? ', …' : '') : '');
    }
    render();
  });

  /* ================================================================
     SUSUNAN (ARRAY) — FAKTOR
     params: { n: 12, gate }
     ================================================================ */
  W.register('array', function (host, p, api) {
    var n = p.n || 12, rows = 1, found = {};
    var pairs = [];
    for (var i = 1; i * i <= n; i++) if (n % i === 0) pairs.push(i);
    host.appendChild(el('div', 'pv-target', '🎯 Temukan semua cara menyusun <b>' + n + '</b> titik menjadi baris yang sama panjang!'));
    var ctr = el('div', 'ar-ctr');
    var minus = el('button', 'pv-btn', '−'), plus = el('button', 'pv-btn', '+');
    var lab = el('div', 'ar-lab');
    ctr.appendChild(minus); ctr.appendChild(lab); ctr.appendChild(plus);
    host.appendChild(ctr);
    var dots = el('div', 'ar-dots');
    host.appendChild(dots);
    var msg = el('div', 'ar-msg');
    host.appendChild(msg);
    var list = el('div', 'ar-list');
    host.appendChild(list);
    minus.addEventListener('click', function () { if (rows > 1) { rows--; render(); api.beep('tap'); } });
    plus.addEventListener('click', function () { if (rows < n) { rows++; render(); api.beep('tap'); } });
    function render() {
      lab.innerHTML = '<b>' + rows + '</b> row' + (rows > 1 ? 's' : '');
      var per = Math.floor(n / rows), left = n % rows;
      var h = '';
      for (var r = 0; r < rows; r++) { h += '<div class="ar-row">' + new Array(per + 1).join('<i></i>') + '</div>'; }
      if (left) h += '<div class="ar-row left">' + new Array(left + 1).join('<i></i>') + '</div>';
      dots.innerHTML = h;
      if (!left) {
        var a = Math.min(rows, per), b = Math.max(rows, per);
        var isNew = !found[a];
        found[a] = b;
        msg.innerHTML = '✅ ' + rows + ' × ' + per + ' = ' + n + ' → <b>' + rows + '</b> and <b>' + per + '</b> are factors of ' + n + '!';
        if (isNew) api.beep('good');
      } else {
        msg.innerHTML = '❌ ' + n + ' ÷ ' + rows + ' = ' + per + ' sisa <b>' + left + '</b> → ' + rows + ' is <b>not</b> a factor of ' + n + '.';
      }
      var keys = Object.keys(found).map(Number).sort(function (x, y) { return x - y; });
      list.innerHTML = '<b>Factor pairs found:</b> ' + (keys.map(function (k) { return '(' + k + ', ' + found[k] + ')'; }).join(' ') || '–') +
        (keys.length === pairs.length ? '<div class="pv-ok">🎉 Semua! Factors of ' + n + ': ' + pairs.concat(pairs.map(function (x) { return n / x; }).reverse()).filter(function (v, i, arr) { return arr.indexOf(v) === i; }).join(', ') + '</div>' : ' <small>(' + keys.length + ' / ' + pairs.length + ')</small>');
      if (keys.length === pairs.length && p.gate) api.done();
    }
    render();
  });

  /* ================================================================
     METODE KOTAK (grid method) untuk perkalian
     params: { a: 34, b: 6, gate }
     ================================================================ */
  W.register('grid-method', function (host, p, api) {
    var a = p.a || 34, b = p.b || 6;
    var tens = Math.floor(a / 10) * 10, ones = a % 10;
    var step = 0;
    var box = el('div', 'gm2');
    host.appendChild(box);
    var msg = el('div', 'col-msg');
    host.appendChild(msg);
    var btn = el('button', 'btn primary', 'Next step ▶');
    host.appendChild(btn);
    var texts = [
      'Pecah <b>' + a + '</b> menjadi <b>' + tens + '</b> dan <b>' + ones + '</b> (partition).',
      '<b>' + tens + ' × ' + b + '</b> = ' + (tens / 10) + ' × ' + b + ' × 10 = <b>' + tens * b + '</b>',
      '<b>' + ones + ' × ' + b + '</b> = <b>' + ones * b + '</b>',
      'Jumlahkan: ' + tens * b + ' + ' + ones * b + ' = <b>' + a * b + '</b> 🎉'
    ];
    function render() {
      box.innerHTML =
        '<table class="gm2-t"><tr><th>×</th><th>' + (step >= 1 ? tens : '?') + '</th><th>' + (step >= 1 ? ones : '?') + '</th></tr>' +
        '<tr><th>' + b + '</th><td class="' + (step === 2 ? 'now' : '') + '">' + (step >= 2 ? tens * b : '') + '</td><td class="' + (step === 3 ? 'now' : '') + '">' + (step >= 3 ? ones * b : '') + '</td></tr></table>' +
        '<div class="gm2-sum">' + a + ' × ' + b + ' = ' + (step >= 4 ? '<b>' + (a * b) + '</b>' : '?') + '</div>';
    }
    btn.addEventListener('click', function () {
      if (step < 4) {
        step++;
        msg.innerHTML = texts[step - 1];
        render();
        api.beep(step === 4 ? 'good' : 'tap');
        if (step === 4) { btn.innerHTML = '🔄 Lagi'; if (p.gate) api.done(); }
      } else { step = 0; btn.innerHTML = 'Next step ▶'; msg.innerHTML = ''; render(); }
    });
    render();
  });

  /* ================================================================
     BANGUN DATAR (polygon)
     ================================================================ */
  function regPoly(n, r, cx, cy, rot) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var a = (rot || -90) * Math.PI / 180 + i * 2 * Math.PI / n;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
  }
  function ptsStr(pts) { return pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  var SHAPES = {
    triangle: { name: 'triangle', id: 'segitiga', sides: 3, reg: 'regular (equilateral)', pts: regPoly(3, 42, 50, 56) },
    square: { name: 'square', id: 'persegi', sides: 4, reg: 'regular', pts: [[14, 14], [86, 14], [86, 86], [14, 86]] },
    rectangle: { name: 'rectangle', id: 'persegi panjang', sides: 4, reg: 'irregular (quadrilateral)', pts: [[6, 26], [94, 26], [94, 74], [6, 74]] },
    pentagon: { name: 'pentagon', id: 'segi lima', sides: 5, reg: 'regular', pts: regPoly(5, 42, 50, 54) },
    hexagon: { name: 'hexagon', id: 'segi enam', sides: 6, reg: 'regular', pts: regPoly(6, 42, 50, 50, 0) },
    octagon: { name: 'octagon', id: 'segi delapan', sides: 8, reg: 'regular', pts: regPoly(8, 42, 50, 50, 22.5) },
    ipent: { name: 'pentagon', id: 'segi lima', sides: 5, reg: 'irregular', pts: [[10, 40], [50, 8], [92, 30], [80, 90], [22, 84]] },
    kite: { name: 'kite (quadrilateral)', id: 'layang-layang', sides: 4, reg: 'irregular', pts: [[50, 6], [80, 36], [50, 94], [20, 36]] },
    parallelogram: { name: 'parallelogram (quadrilateral)', id: 'jajar genjang', sides: 4, reg: 'irregular', pts: [[24, 22], [94, 22], [76, 78], [6, 78]] },
    circle: { name: 'circle', id: 'lingkaran', sides: 0, reg: 'not a polygon (curved)', circle: true }
  };
  function shapeSVG(key, cls) {
    var s = SHAPES[key];
    return '<svg viewBox="0 0 100 100" class="' + (cls || 'sh-svg') + '">' +
      (s.circle ? '<circle cx="50" cy="50" r="42"/>' : '<polygon points="' + ptsStr(s.pts) + '"/>') + '</svg>';
  }
  window.TamanMath.shapeSVG = shapeSVG;

  W.register('polygons', function (host, p, api) {
    var keys = p.only || ['triangle', 'square', 'rectangle', 'pentagon', 'hexagon', 'octagon', 'ipent', 'kite', 'circle'];
    var seen = {};
    host.appendChild(el('p', 'sort-help', '👆 Ketuk setiap bangun untuk melihat nama dan sifatnya.'));
    var grid = el('div', 'sh-grid');
    host.appendChild(grid);
    var info = el('div', 'sh-info', '&nbsp;');
    host.appendChild(info);
    keys.forEach(function (k) {
      var s = SHAPES[k];
      var b = el('button', 'sh-card' + (p.highlight === k ? ' on' : ''), shapeSVG(k) + '<span>' + (seen[k] ? s.name : '?') + '</span>');
      b.addEventListener('click', function () {
        seen[k] = true;
        b.querySelector('span').textContent = s.name.split(' (')[0];
        Array.prototype.forEach.call(grid.children, function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        info.innerHTML = '<b>' + s.name + '</b> (' + s.id + ') · ' +
          (s.circle ? 'curved side, <b>no</b> straight sides, <b>not a polygon</b>' : '<b>' + s.sides + '</b> straight sides · <b>' + s.sides + '</b> vertices (sudut/titik) · ' + s.reg);
        api.speak(s.name.split(' (')[0]);
        api.beep('tap');
        if (p.gate && Object.keys(seen).length === keys.length) api.done();
      });
      grid.appendChild(b);
    });
  });

  /* ================================================================
     POLA UBIN (TESSELLATION)
     params: { shape: 'hexagon', gate }
     ================================================================ */
  W.register('tessellation', function (host, p, api) {
    var opts = [['square', '⬛ square', true], ['triangle', '🔺 triangle', true], ['hexagon', '⬢ hexagon', true], ['circle', '⚪ circle', false], ['octagon', '🛑 octagon', false], ['pentagon', '⬟ pentagon', false]];
    var cur = p.shape || 'square', seen = {};
    var bar = el('div', 'hs-bar');
    host.appendChild(bar);
    var stage = el('div', 'ts-stage');
    host.appendChild(stage);
    var msg = el('div', 'ts-msg');
    host.appendChild(msg);
    var COL = ['#FCA5A5', '#FDE68A', '#86EFAC', '#93C5FD', '#C4B5FD', '#F9A8D4'];
    function poly(pts, i) { return '<polygon points="' + ptsStr(pts) + '" fill="' + COL[i % COL.length] + '" stroke="#334155" stroke-width="1.5"/>'; }
    function draw(k) {
      var h = '', i = 0, x, y, r;
      if (k === 'square') { for (y = 0; y < 200; y += 40) for (x = 0; x < 320; x += 40) h += poly([[x, y], [x + 40, y], [x + 40, y + 40], [x, y + 40]], i++ + (y / 40)); }
      if (k === 'triangle') {
        var s2 = 48, th = s2 * Math.sqrt(3) / 2;
        for (y = 0, r = 0; y < 220; y += th, r++) for (x = -s2; x < 340; x += s2) {
          var o = (r % 2) * s2 / 2;
          h += poly([[x + o, y + th], [x + o + s2, y + th], [x + o + s2 / 2, y]], i++);
          h += poly([[x + o + s2 / 2, y], [x + o + s2 * 1.5, y], [x + o + s2, y + th]], i++ + 3);
        }
      }
      if (k === 'hexagon') {
        r = 26; var w = Math.sqrt(3) * r;
        for (y = 0, row = 0; y < 240; y += 1.5 * r, row++) for (x = (row % 2) * w / 2 - w; x < 360; x += w) { var row; h += poly(regPoly(6, r, x, y, -90), i++ + row); }
      }
      if (k === 'circle') { for (y = 22; y < 220; y += 44) for (x = 22; x < 340; x += 44) h += '<circle cx="' + x + '" cy="' + y + '" r="22" fill="' + COL[i++ % 6] + '" stroke="#334155" stroke-width="1.5"/>'; }
      if (k === 'octagon') {
        var R = 28 / Math.cos(Math.PI / 8);
        for (y = 28; y < 230; y += 56) for (x = 28; x < 350; x += 56) h += poly(regPoly(8, R, x, y, 22.5), i++);
      }
      if (k === 'pentagon') {
        for (y = 30; y < 230; y += 66) for (x = 30; x < 350; x += 68) { h += poly(regPoly(5, 36, x, y, -90), i++); }
      }
      return '<svg viewBox="0 0 320 200" class="ts-svg"><defs><clipPath id="tsclip"><rect x="0" y="0" width="320" height="200" rx="14"/></clipPath></defs>' +
        '<rect x="0" y="0" width="320" height="200" rx="14" fill="#EF4444" opacity="0.55"/><g clip-path="url(#tsclip)">' + h + '</g></svg>';
    }
    function show(k) {
      cur = k; seen[k] = true;
      var info = opts.filter(function (o) { return o[0] === k; })[0];
      Array.prototype.forEach.call(bar.children, function (b) { b.classList.toggle('on', b.getAttribute('data-k') === k); });
      stage.innerHTML = draw(k);
      msg.innerHTML = info[2]
        ? '✅ <b>' + k + 's tessellate!</b> Bangun ini menutup bidang <b>tanpa celah dan tanpa tumpang tindih</b>.'
        : '❌ <b>' + k + 's do not tessellate.</b> Lihat bagian <b style="color:#DC2626">merah</b>: ada <b>celah (gaps)</b>' + (k === 'octagon' ? ' berbentuk persegi.' : '.');
      api.beep(info[2] ? 'good' : 'bad');
      if (p.gate && Object.keys(seen).length >= 4) api.done();
    }
    opts.forEach(function (o) {
      var b = el('button', 'pm-btn', o[1]);
      b.setAttribute('data-k', o[0]);
      b.addEventListener('click', function () { show(o[0]); });
      bar.appendChild(b);
    });
    show(cur);
  });

  /* ================================================================
     GARIS SIMETRI (dicek dengan pencerminan sungguhan)
     params: { shape: 'rectangle', gate }
     ================================================================ */
  var SYM = {
    square: { label: '⬛ square', key: 'square', angles: [0, 45, 90, 135] },
    rectangle: { label: '▭ rectangle', key: 'rectangle', angles: [0, 45, 90, 135] },
    triangle: { label: '🔺 equilateral triangle', key: 'triangle', angles: [90, 30, 150, 0] },
    kite: { label: '🪁 kite', key: 'kite', angles: [90, 0, 45] },
    parallelogram: { label: '▱ parallelogram', key: 'parallelogram', angles: [0, 90, 45, 135] },
    hexagon: { label: '⬢ regular hexagon', key: 'hexagon', angles: [0, 30, 60, 90, 120, 150] }
  };
  function isSymmetric(pts, cx, cy, deg) {
    var a = deg * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
    return pts.every(function (pt) {
      var vx = pt[0] - cx, vy = pt[1] - cy, d = vx * dx + vy * dy;
      var rx = cx + 2 * d * dx - vx, ry = cy + 2 * d * dy - vy;
      return pts.some(function (q) { return Math.abs(q[0] - rx) < 0.8 && Math.abs(q[1] - ry) < 0.8; });
    });
  }
  W.register('symmetry', function (host, p, api) {
    var cur = p.shape || 'rectangle', found = {};
    var bar = el('div', 'hs-bar');
    if (!p.only) host.appendChild(bar);
    var stage = el('div', 'sy-stage');
    host.appendChild(stage);
    var msg = el('div', 'ts-msg', '👆 Ketuk sebuah <b>garis putus-putus</b>. Apakah kedua bagiannya sama persis jika dilipat?');
    host.appendChild(msg);
    Object.keys(SYM).forEach(function (k) {
      var b = el('button', 'pm-btn', SYM[k].label);
      b.setAttribute('data-k', k);
      b.addEventListener('click', function () { cur = k; render(); api.beep('tap'); });
      bar.appendChild(b);
    });
    function render() {
      var S = SYM[cur], sh = SHAPES[S.key];
      var cx = 0, cy = 0;
      sh.pts.forEach(function (q) { cx += q[0]; cy += q[1]; });
      cx /= sh.pts.length; cy /= sh.pts.length;
      if (S.key === 'triangle') { cx = 50; cy = 56; }
      var total = S.angles.filter(function (a) { return isSymmetric(sh.pts, cx, cy, a); }).length;
      found[cur] = found[cur] || {};
      Array.prototype.forEach.call(bar.children, function (b) { b.classList.toggle('on', b.getAttribute('data-k') === cur); });
      var h = '<svg viewBox="-10 -10 120 120" class="sy-svg"><polygon points="' + ptsStr(sh.pts) + '" class="sy-shape"/>';
      S.angles.forEach(function (deg, i) {
        var a = deg * Math.PI / 180, L = 62;
        var x1 = cx - Math.cos(a) * L, y1 = cy - Math.sin(a) * L, x2 = cx + Math.cos(a) * L, y2 = cy + Math.sin(a) * L;
        var st = found[cur][i];
        h += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="sy-line ' + (st || '') + '"/>' +
          '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="sy-hit" data-i="' + i + '"/>';
      });
      stage.innerHTML = h + '</svg><div class="sy-count">Lines of symmetry found: <b>' +
        Object.keys(found[cur]).filter(function (i) { return found[cur][i] === 'yes'; }).length + '</b></div>';
      Array.prototype.forEach.call(stage.querySelectorAll('.sy-hit'), function (ln) {
        ln.addEventListener('click', function () {
          var i = +ln.getAttribute('data-i'), ok = isSymmetric(sh.pts, cx, cy, S.angles[i]);
          found[cur][i] = ok ? 'yes' : 'no';
          var yes = Object.keys(found[cur]).filter(function (j) { return found[cur][j] === 'yes'; }).length;
          render();
          msg.innerHTML = ok ? '✅ Ya! Ini <b>line of symmetry</b>: kedua bagian sama persis seperti bayangan cermin.' : '❌ Bukan. Kalau dilipat di garis ini, kedua bagian <b>tidak</b> sama persis.';
          if (yes === total && (total > 0 || Object.keys(found[cur]).length === S.angles.length)) {
            msg.innerHTML += '<br>🎉 A ' + sh.name.split(' (')[0] + ' has <b>' + total + '</b> line' + (total === 1 ? '' : 's') + ' of symmetry' + (total === 0 ? ' — tidak ada sama sekali!' : '.');
            if (p.gate) api.done();
          }
          api.beep(ok ? 'good' : 'bad');
        });
      });
    }
    render();
  });

  /* ================================================================
     BANGUN RUANG 3D (CSS 3D, berputar)
     params: { shape: 'cube', only: [...], gate }
     ================================================================ */
  var SOLIDS = {
    cube: { name: 'cube', id: 'kubus', f: 6, e: 12, v: 8, faces: '6 squares' },
    cuboid: { name: 'cuboid', id: 'balok', f: 6, e: 12, v: 8, faces: '6 rectangles (some may be squares)' },
    prism: { name: 'triangular prism', id: 'prisma segitiga', f: 5, e: 9, v: 6, faces: '2 triangles + 3 rectangles' },
    pyramid: { name: 'square-based pyramid', id: 'limas segi empat', f: 5, e: 8, v: 5, faces: '1 square + 4 triangles' },
    tetra: { name: 'triangular pyramid (tetrahedron)', id: 'limas segitiga', f: 4, e: 6, v: 4, faces: '4 triangles' },
    cylinder: { name: 'cylinder', id: 'tabung', f: '2 flat + 1 curved', e: 2, v: 0, faces: '2 circles + 1 curved surface', curved: true },
    cone: { name: 'cone', id: 'kerucut', f: '1 flat + 1 curved', e: 1, v: 1, faces: '1 circle + 1 curved surface', curved: true },
    sphere: { name: 'sphere', id: 'bola', f: '1 curved', e: 0, v: 0, faces: '1 curved surface', curved: true }
  };
  window.TamanMath.SOLIDS = SOLIDS;
  function face(cls, w, h, tf, extra) {
    return '<div class="s3-face ' + (cls || '') + '" style="width:' + w + 'px;height:' + h + 'px;margin:' + (-h / 2) + 'px 0 0 ' + (-w / 2) + 'px;transform:' + tf + ';' + (extra || '') + '"></div>';
  }
  function solidHTML(k) {
    var h = '';
    if (k === 'cube' || k === 'cuboid') {
      var W2 = k === 'cube' ? 110 : 160, H2 = k === 'cube' ? 110 : 80, D2 = k === 'cube' ? 110 : 80;
      h += face('a', W2, H2, 'translateZ(' + D2 / 2 + 'px)') + face('a', W2, H2, 'rotateY(180deg) translateZ(' + D2 / 2 + 'px)') +
        face('b', D2, H2, 'rotateY(90deg) translateZ(' + W2 / 2 + 'px)') + face('b', D2, H2, 'rotateY(-90deg) translateZ(' + W2 / 2 + 'px)') +
        face('c', W2, D2, 'rotateX(90deg) translateZ(' + H2 / 2 + 'px)') + face('c', W2, D2, 'rotateX(-90deg) translateZ(' + H2 / 2 + 'px)');
    } else if (k === 'prism') {
      var L = 170, S2 = 110, r = S2 / (2 * Math.sqrt(3)), th = S2 * Math.sqrt(3) / 2;
      [-90, 30, 150].forEach(function (a) { h += face('a', L, S2, 'rotateX(' + a + 'deg) translateZ(' + r + 'px)'); });
      h += face('b tri', S2, th, 'rotateY(90deg) translateZ(' + L / 2 + 'px) translateY(' + (-(th / 2 - r)) + 'px)');
      h += face('b tri', S2, th, 'rotateY(-90deg) translateZ(' + L / 2 + 'px) translateY(' + (-(th / 2 - r)) + 'px)');
    } else if (k === 'pyramid') {
      var B = 120, Hh = 100, sl = Math.sqrt(Hh * Hh + (B / 2) * (B / 2)), al = Math.atan((B / 2) / Hh) * 180 / Math.PI;
      h += face('c', B, B, 'rotateX(-90deg) translateZ(' + Hh / 2 + 'px)');
      [0, 90, 180, 270].forEach(function (a, i) {
        h += '<div class="s3-face tri ' + (i % 2 ? 'a' : 'b') + '" style="width:' + B + 'px;height:' + sl + 'px;margin:' + (-sl) + 'px 0 0 ' + (-B / 2) + 'px;transform-origin:50% 100%;transform:rotateY(' + a + 'deg) translate3d(0,' + Hh / 2 + 'px,' + B / 2 + 'px) rotateX(' + al + 'deg)"></div>';
      });
    }
    return h;
  }
  function curvedSVG(k) {
    if (k === 'cylinder') return '<svg viewBox="0 0 120 140" class="s3-svg"><ellipse cx="60" cy="120" rx="44" ry="12" class="cv-b"/><rect x="16" y="22" width="88" height="98" class="cv-s"/><ellipse cx="60" cy="120" rx="44" ry="12" class="cv-line" stroke-dasharray="4 4"/><ellipse cx="60" cy="22" rx="44" ry="12" class="cv-t"/></svg>';
    if (k === 'cone') return '<svg viewBox="0 0 120 140" class="s3-svg"><path d="M60,10 L104,116 A44,12 0 0 1 16,116 Z" class="cv-s"/><ellipse cx="60" cy="116" rx="44" ry="12" class="cv-line" stroke-dasharray="4 4"/><circle cx="60" cy="10" r="4" class="cv-v"/></svg>';
    if (k === 'sphere') return '<svg viewBox="0 0 120 140" class="s3-svg"><circle cx="60" cy="70" r="50" class="cv-sp"/><ellipse cx="60" cy="70" rx="50" ry="14" class="cv-line" stroke-dasharray="4 4"/></svg>';
    if (k === 'tetra') return '<svg viewBox="0 0 120 140" class="s3-svg"><polygon points="60,12 14,112 84,128" class="cv-f1"/><polygon points="60,12 84,128 108,96" class="cv-f2"/><line x1="14" y1="112" x2="108" y2="96" class="cv-line" stroke-dasharray="4 4"/></svg>';
    return '';
  }
  window.TamanMath.solidPicture = function (k) {
    return SOLIDS[k].curved || k === 'tetra' ? curvedSVG(k) : '<div class="s3-scene small"><div class="s3-obj">' + solidHTML(k) + '</div></div>';
  };

  W.register('solid-3d', function (host, p, api) {
    var keys = p.only || ['cube', 'cuboid', 'prism', 'pyramid', 'tetra', 'cylinder', 'cone', 'sphere'];
    var cur = p.shape || keys[0], seen = {};
    var bar = el('div', 'hs-bar');
    if (keys.length > 1) host.appendChild(bar);
    var wrap = el('div', 's3-wrap');
    host.appendChild(wrap);
    var stage = el('div', 's3-stage');
    var info = el('div', 's3-info');
    wrap.appendChild(stage); wrap.appendChild(info);
    keys.forEach(function (k) {
      var b = el('button', 'pm-btn', SOLIDS[k].name.split(' (')[0]);
      b.setAttribute('data-k', k);
      b.addEventListener('click', function () { show(k); api.beep('tap'); });
      bar.appendChild(b);
    });
    function show(k) {
      cur = k; seen[k] = true;
      var S = SOLIDS[k];
      Array.prototype.forEach.call(bar.children, function (b) { b.classList.toggle('on', b.getAttribute('data-k') === k); });
      stage.innerHTML = S.curved || k === 'tetra' ? curvedSVG(k) : '<div class="s3-scene"><div class="s3-obj spin">' + solidHTML(k) + '</div></div>';
      info.innerHTML = '<div class="s3-name">' + S.name + ' <small>(' + S.id + ')</small></div>' +
        '<table class="s3-t"><tr><th>faces</th><td>' + S.f + '</td></tr><tr><th>edges</th><td>' + S.e + '</td></tr><tr><th>vertices</th><td>' + S.v + '</td></tr></table>' +
        '<div class="s3-faces">🟦 ' + S.faces + '</div>';
      api.speak(S.name);
      if (p.gate && Object.keys(seen).length >= Math.min(5, keys.length)) api.done();
    }
    show(cur);
    seen = {}; seen[cur] = true;
  });

  /* ================================================================
     JARING-JARING KUBUS MELIPAT (animasi)
     params: { gate }
     ================================================================ */
  W.register('net-fold', function (host, p, api) {
    var sc = el('div', 'nf-scene');
    sc.innerHTML =
      '<div class="nf-rot"><div class="nf-f base">1' +
        '<div class="nf-f nf-l">2</div>' +
        '<div class="nf-f nf-r">3</div>' +
        '<div class="nf-f nf-b">4</div>' +
        '<div class="nf-f nf-t">5<div class="nf-f nf-lid">6</div></div>' +
      '</div></div>';
    host.appendChild(sc);
    var ctr = el('div', 'nf-ctr');
    var slider = el('input', 'pm-slider');
    slider.type = 'range'; slider.min = 0; slider.max = 100; slider.value = 0;
    var btn = el('button', 'btn primary', '📦 Fold it!');
    ctr.appendChild(el('span', '', 'Net (jaring-jaring)'));
    ctr.appendChild(slider);
    ctr.appendChild(el('span', '', 'Cube'));
    host.appendChild(ctr);
    host.appendChild(btn);
    var msg = el('p', 'ts-msg', 'Geser slider atau tekan tombol untuk melipat jaring-jaringnya.');
    host.appendChild(msg);
    function set(v) {
      var a = 90 * v / 100;
      sc.style.setProperty('--fa', a + 'deg');
      sc.classList.toggle('tilted', v > 0);
      if (v >= 100) {
        msg.innerHTML = '🎉 6 squares → <b>1 cube</b>! Jaring-jaring yang benar menutup tanpa ada sisi yang bertumpuk.';
        if (p.gate) api.done();
      }
    }
    slider.addEventListener('input', function () { set(+slider.value); });
    btn.addEventListener('click', function () {
      var v = +slider.value >= 100 ? 0 : +slider.value, target = v === 0 ? 100 : 0;
      if (+slider.value >= 100) target = 0;
      var start = null, from = +slider.value;
      function step(ts) {
        if (!start) start = ts;
        var t = Math.min(1, (ts - start) / 1400);
        var val = from + (target - from) * t;
        slider.value = val; set(val);
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      api.beep('tap');
    });
    set(0);
  });

  /* ================================================================
     MANA YANG JARING-JARING KUBUS? (galeri)
     ================================================================ */
  var NETS = [
    { cells: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], ok: true },
    { cells: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], ok: true },
    { cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], ok: true },
    { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], ok: false, why: '2 × 3 block: sisi-sisinya bertumpuk.' },
    { cells: [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], ok: false, why: 'Dua persegi di sisi yang sama bertumpuk saat dilipat.' },
    { cells: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [2, 0]], ok: false, why: '5 persegi berjajar: ujungnya bertumpuk.' }
  ];
  function netSVG(cells, s) {
    s = s || 22;
    var mx = 0, my = 0;
    cells.forEach(function (c) { mx = Math.max(mx, c[0]); my = Math.max(my, c[1]); });
    return '<svg viewBox="-2 -2 ' + ((mx + 1) * s + 4) + ' ' + ((my + 1) * s + 4) + '" class="net-svg">' +
      cells.map(function (c) { return '<rect x="' + c[0] * s + '" y="' + c[1] * s + '" width="' + s + '" height="' + s + '"/>'; }).join('') + '</svg>';
  }
  window.TamanMath.netSVG = netSVG;
  window.TamanMath.NETS = NETS;
  W.register('net-check', function (host, p, api) {
    var done = 0;
    host.appendChild(el('p', 'sort-help', '👆 Ketuk setiap jaring-jaring: bisakah dilipat menjadi kubus?'));
    var grid = el('div', 'nc-grid');
    host.appendChild(grid);
    NETS.forEach(function (n) {
      var b = el('button', 'nc-card', netSVG(n.cells) + '<span>?</span>');
      b.addEventListener('click', function () {
        if (b.classList.contains('open')) return;
        b.classList.add('open', n.ok ? 'yes' : 'no');
        b.querySelector('span').innerHTML = n.ok ? '✅ Cube net' : '❌ ' + n.why;
        api.beep(n.ok ? 'good' : 'bad');
        done++;
        if (p.gate && done === NETS.length) api.done();
      });
      grid.appendChild(b);
    });
  });

  /* gambar jaring-jaring bangun lain (untuk soal) */
  window.TamanMath.otherNet = function (k) {
    if (k === 'pyramid') return '<svg viewBox="0 0 140 140" class="net-svg big"><rect x="45" y="45" width="50" height="50"/><polygon points="45,45 95,45 70,5"/><polygon points="95,45 95,95 135,70"/><polygon points="45,95 95,95 70,135"/><polygon points="45,45 45,95 5,70"/></svg>';
    if (k === 'prism') return '<svg viewBox="0 0 170 120" class="net-svg big"><rect x="40" y="10" width="90" height="34"/><rect x="40" y="44" width="90" height="34"/><rect x="40" y="78" width="90" height="34"/><polygon points="40,44 40,78 10,61"/><polygon points="130,44 130,78 160,61"/></svg>';
    if (k === 'cylinder') return '<svg viewBox="0 0 160 150" class="net-svg big"><rect x="20" y="40" width="120" height="70"/><circle cx="80" cy="22" r="18"/><circle cx="80" cy="128" r="18"/></svg>';
    if (k === 'cuboid') return '<svg viewBox="0 0 180 120" class="net-svg big"><rect x="30" y="35" width="25" height="45"/><rect x="55" y="35" width="50" height="45"/><rect x="105" y="35" width="25" height="45"/><rect x="130" y="35" width="50" height="45"/><rect x="55" y="10" width="50" height="25"/><rect x="55" y="80" width="50" height="25"/></svg>';
    return '';
  };

  /* ================================================================
     PERSEGI PANJANG: LUAS & KELILING
     params: { l, w, target: [l, w], unit: 'cm', gate }
     ================================================================ */
  function gridShapeSVG(cells, opt) {
    opt = opt || {};
    var s = opt.size || 26, mx = opt.cols || 0, my = opt.rows || 0;
    var set = {};
    cells.forEach(function (c) { set[c[0] + ',' + c[1]] = 1; mx = Math.max(mx, c[0] + 1); my = Math.max(my, c[1] + 1); });
    var h = '<svg viewBox="-4 -4 ' + (mx * s + 8) + ' ' + (my * s + 8) + '" class="ag-svg" style="max-width:' + (mx * s + 8) + 'px">';
    for (var y = 0; y < my; y++) for (var x = 0; x < mx; x++) h += '<rect x="' + x * s + '" y="' + y * s + '" width="' + s + '" height="' + s + '" class="ag-cell' + (set[x + ',' + y] ? ' on' : '') + '"/>';
    cells.forEach(function (c) {
      var x = c[0] * s, y = c[1] * s;
      if (!set[c[0] + ',' + (c[1] - 1)]) h += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + s) + '" y2="' + y + '" class="ag-edge"/>';
      if (!set[c[0] + ',' + (c[1] + 1)]) h += '<line x1="' + x + '" y1="' + (y + s) + '" x2="' + (x + s) + '" y2="' + (y + s) + '" class="ag-edge"/>';
      if (!set[(c[0] - 1) + ',' + c[1]]) h += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + s) + '" class="ag-edge"/>';
      if (!set[(c[0] + 1) + ',' + c[1]]) h += '<line x1="' + (x + s) + '" y1="' + y + '" x2="' + (x + s) + '" y2="' + (y + s) + '" class="ag-edge"/>';
    });
    return h + '</svg>';
  }
  function perim(cells) {
    var set = {}, p = 0;
    cells.forEach(function (c) { set[c[0] + ',' + c[1]] = 1; });
    cells.forEach(function (c) {
      [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (d) { if (!set[(c[0] + d[0]) + ',' + (c[1] + d[1])]) p++; });
    });
    return p;
  }
  window.TamanMath.gridShapeSVG = gridShapeSVG;
  window.TamanMath.perim = perim;

  W.register('rectangle', function (host, p, api) {
    var l = p.l || 5, w = p.w || 3, u = p.unit || 'cm', done = false;
    if (p.target) host.appendChild(el('div', 'pv-target', '🎯 Buat persegi panjang <b>' + p.target[0] + ' ' + u + ' × ' + p.target[1] + ' ' + u + '</b>'));
    var stage = el('div', 're-stage');
    host.appendChild(stage);
    var ctr = el('div', 're-ctr');
    host.appendChild(ctr);
    [['length', -1, 0], ['length', 1, 0], ['width', -1, 1], ['width', 1, 1]].forEach(function (b, i) {
      if (i % 2 === 0) ctr.appendChild(el('span', 're-lab', b[0] === 'length' ? '↔ length' : '↕ width'));
      var x = el('button', 'pv-btn', b[1] > 0 ? '+' : '−');
      x.addEventListener('click', function () {
        if (b[2] === 0) l = Math.max(1, Math.min(10, l + b[1])); else w = Math.max(1, Math.min(7, w + b[1]));
        render(); api.beep('tap');
      });
      ctr.appendChild(x);
    });
    var info = el('div', 're-info');
    host.appendChild(info);
    function render() {
      var cells = [];
      for (var y = 0; y < w; y++) for (var x = 0; x < l; x++) cells.push([x, y]);
      stage.innerHTML = '<div class="re-top">' + l + ' ' + u + '</div><div class="re-mid"><div class="re-side">' + w + ' ' + u + '</div>' +
        gridShapeSVG(cells, { size: 30 }) + '<div class="re-side">' + w + ' ' + u + '</div></div><div class="re-top">' + l + ' ' + u + '</div>';
      info.innerHTML =
        '<div class="re-row per">🟥 <b>Perimeter</b> (keliling) = ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = <b>' + (2 * (l + w)) + ' ' + u + '</b></div>' +
        '<div class="re-row area">🟦 <b>Area</b> (luas) = ' + l + ' × ' + w + ' = <b>' + (l * w) + ' ' + u + '²</b> <small>(' + (l * w) + ' kotak)</small></div>';
      if (p.target && l === p.target[0] && w === p.target[1] && !done) {
        done = true;
        info.innerHTML += '<div class="pv-ok">🎉 Tepat!</div>';
        api.beep('good');
        if (p.gate) api.done();
      }
    }
    render();
  });

  /* ================================================================
     GAMBAR BANGUN DI KERTAS BERPETAK (ketuk kotak)
     params: { target: 8, gate }
     ================================================================ */
  W.register('area-grid', function (host, p, api) {
    var cols = 9, rows = 6, on = {}, done = false;
    if (p.target) host.appendChild(el('div', 'pv-target', '🎯 Warnai kotak untuk membuat bangun dengan <b>area = ' + p.target + ' squares</b>'));
    var grid = el('div', 'ag-grid');
    grid.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
    host.appendChild(grid);
    var info = el('div', 're-info');
    host.appendChild(info);
    var clear = el('button', 'btn ghost', '🧽 Hapus');
    host.appendChild(clear);
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) (function (x, y) {
      var c = el('button', 'ag-btn');
      c.addEventListener('click', function () {
        var k = x + ',' + y;
        if (on[k]) delete on[k]; else on[k] = [x, y];
        c.classList.toggle('on', !!on[k]);
        render(); api.beep('tap');
      });
      grid.appendChild(c);
    })(x, y);
    clear.addEventListener('click', function () { on = {}; Array.prototype.forEach.call(grid.children, function (c) { c.classList.remove('on'); }); render(); });
    function render() {
      var cells = Object.keys(on).map(function (k) { return on[k]; });
      var a = cells.length, pr = perim(cells);
      info.innerHTML = '<div class="re-row area">🟦 Area = <b>' + a + '</b> squares</div><div class="re-row per">🟥 Perimeter = <b>' + pr + '</b> units <small>(hitung sisi luar kotak)</small></div>';
      if (p.target && a === p.target && !done) {
        done = true;
        info.innerHTML += '<div class="pv-ok">🎉 Area ' + a + '! Coba ubah bentuknya: area tetap ' + a + ', tapi perimeternya bisa berubah!</div>';
        api.beep('good');
        if (p.gate) api.done();
      }
    }
    render();
  });

  /* ================================================================
     MEMPERKIRAKAN LUAS (kotak penuh & setengah)
     ================================================================ */
  var LEAF = { full: [[2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [4, 2], [2, 3], [3, 3]], half: [[1, 1], [4, 1], [1, 3], [4, 3]], cols: 6, rows: 5 };
  function estimateSVG(show) {
    var s = 30, h = '<svg viewBox="-2 -2 ' + (LEAF.cols * s + 4) + ' ' + (LEAF.rows * s + 4) + '" class="ag-svg" style="max-width:260px">';
    for (var y = 0; y < LEAF.rows; y++) for (var x = 0; x < LEAF.cols; x++) h += '<rect x="' + x * s + '" y="' + y * s + '" width="' + s + '" height="' + s + '" class="ag-cell"/>';
    h += '<path d="M30,75 C30,24 90,21 150,36 C156,72 153,114 90,120 C60,123 30,108 30,75 Z" class="es-leaf"/>';
    if (show) {
      LEAF.full.forEach(function (c) { h += '<rect x="' + c[0] * s + '" y="' + c[1] * s + '" width="' + s + '" height="' + s + '" class="es-full"/><text x="' + (c[0] * s + s / 2) + '" y="' + (c[1] * s + s / 2 + 5) + '" class="es-t">1</text>'; });
      LEAF.half.forEach(function (c) { h += '<rect x="' + c[0] * s + '" y="' + c[1] * s + '" width="' + s + '" height="' + s + '" class="es-half"/><text x="' + (c[0] * s + s / 2) + '" y="' + (c[1] * s + s / 2 + 5) + '" class="es-t">&#189;</text>'; });
    }
    return h + '</svg>';
  }
  window.TamanMath.estimateSVG = estimateSVG;
  W.register('area-estimate', function (host, p, api) {
    var stage = el('div', 're-stage');
    host.appendChild(stage);
    stage.innerHTML = estimateSVG(false);
    var btn = el('button', 'btn primary', '🔍 Count the squares');
    host.appendChild(btn);
    var info = el('div', 're-info');
    host.appendChild(info);
    btn.addEventListener('click', function () {
      stage.innerHTML = estimateSVG(true);
      info.innerHTML = '<div class="re-row area">🟩 Kotak penuh (atau lebih dari setengah) = <b>' + LEAF.full.length + '</b></div>' +
        '<div class="re-row">🟨 Kira-kira setengah = <b>' + LEAF.half.length + '</b> → ' + LEAF.half.length + ' ÷ 2 = <b>' + LEAF.half.length / 2 + '</b></div>' +
        '<div class="re-row per">Area ≈ ' + LEAF.full.length + ' + ' + LEAF.half.length / 2 + ' = <b>' + (LEAF.full.length + LEAF.half.length / 2) + ' squares</b> (perkiraan)</div>';
      api.beep('good');
      if (p.gate) api.done();
    });
  });

  /* ================================================================
     PECAHAN: batang pecahan, pecahan dari jumlah, menjumlah pecahan
     ================================================================ */
  function frac(n, d) { return '<span class="fr"><sup>' + n + '</sup><sub>' + d + '</sub></span>'; }
  window.TamanMath.frac = frac;
  function barSVG(n, d, opt) {
    opt = opt || {};
    var W2 = opt.w || 300, H2 = opt.h || 40, h = '<svg viewBox="-2 -2 ' + (W2 + 4) + ' ' + (H2 + 4) + '" class="fb-svg">';
    for (var i = 0; i < d; i++) {
      var cls = i < n ? 'on' : '';
      if (opt.second && i >= n && i < n + opt.second) cls = 'on2';
      h += '<rect x="' + (i * W2 / d) + '" y="0" width="' + (W2 / d) + '" height="' + H2 + '" class="fb-seg ' + cls + '" data-i="' + i + '"/>';
    }
    return h + '</svg>';
  }
  window.TamanMath.barSVG = barSVG;
  function hundredSVG(k) {
    var s = 14, h = '<svg viewBox="-1 -1 ' + (10 * s + 2) + ' ' + (10 * s + 2) + '" class="hg-svg">';
    for (var i = 0; i < 100; i++) h += '<rect x="' + (i % 10) * s + '" y="' + Math.floor(i / 10) * s + '" width="' + s + '" height="' + s + '" class="' + (i < k ? 'hg-on' : 'hg-off') + '"/>';
    return h + '</svg>';
  }
  window.TamanMath.hundredSVG = hundredSVG;

  W.register('fraction-bar', function (host, p, api) {
    var d = p.den || 8, shaded = {}, done = false;
    if (p.target) host.appendChild(el('div', 'pv-target', '🎯 Warnai ' + frac(p.target[0], p.target[1]) + ' dari batang ini'));
    var stage = el('div', 'fb-stage');
    host.appendChild(stage);
    var info = el('div', 'fb-info');
    host.appendChild(info);
    var ctr = el('div', 're-ctr');
    host.appendChild(ctr);
    var minus = el('button', 'pv-btn', '−'), plus = el('button', 'pv-btn', '+');
    ctr.appendChild(el('span', 're-lab', 'parts:'));
    ctr.appendChild(minus); ctr.appendChild(plus);
    minus.addEventListener('click', function () { if (d > 2) { d--; shaded = {}; render(); } });
    plus.addEventListener('click', function () { if (d < 12) { d++; shaded = {}; render(); } });
    function render() {
      var n = Object.keys(shaded).length;
      stage.innerHTML = barSVG(0, d).replace(/data-i="(\d+)"/g, function (m, i) { return m; });
      Array.prototype.forEach.call(stage.querySelectorAll('.fb-seg'), function (r) {
        var i = r.getAttribute('data-i');
        if (shaded[i]) r.classList.add('on');
        r.addEventListener('click', function () { if (shaded[i]) delete shaded[i]; else shaded[i] = 1; api.beep('tap'); render(); });
      });
      info.innerHTML = '<div class="fb-big">' + frac(n, d) + '</div><div><b>' + n + '</b> of <b>' + d + '</b> equal parts are shaded.<br><small>numerator (pembilang) = ' + n + ' · denominator (penyebut) = ' + d + '</small></div>';
      if (p.target && n === p.target[0] && d === p.target[1] && !done) {
        done = true; info.innerHTML += '<div class="pv-ok">🎉 Tepat!</div>'; api.beep('good');
        if (p.gate) api.done();
      }
    }
    render();
  });

  W.register('fraction-compare', function (host, p) {
    var list = p.list || [[1, 2], [2, 4], [4, 8]];
    var h = '<div class="fc2">';
    list.forEach(function (f) { h += '<div class="fc2-row"><div class="fc2-lab">' + frac(f[0], f[1]) + '</div>' + barSVG(f[0], f[1], { h: 30 }) + '</div>'; });
    host.innerHTML = h + '</div>' + (p.caption ? '<p class="nl-cap">' + p.caption + '</p>' : '');
  });

  W.register('fraction-of', function (host, p, api) {
    var n = p.n || 12, d = p.den || 3, k = p.num || 1, item = p.item || '🍪', seen = {};
    var stage = el('div', 'fo-stage');
    host.appendChild(stage);
    var info = el('div', 'fb-info');
    host.appendChild(info);
    var ctr = el('div', 're-ctr');
    host.appendChild(ctr);
    var minus = el('button', 'pv-btn', '−'), plus = el('button', 'pv-btn', '+');
    ctr.appendChild(el('span', 're-lab', 'numerator:'));
    ctr.appendChild(minus); ctr.appendChild(plus);
    minus.addEventListener('click', function () { if (k > 1) { k--; render(); api.beep('tap'); } });
    plus.addEventListener('click', function () { if (k < d) { k++; render(); api.beep('tap'); } });
    function render() {
      var per = n / d, h = '';
      for (var g = 0; g < d; g++) {
        h += '<div class="fo-group' + (g < k ? ' on' : '') + '">';
        for (var i = 0; i < per; i++) h += '<span>' + item + '</span>';
        h += '</div>';
      }
      stage.innerHTML = h;
      info.innerHTML = '<div class="fb-big">' + frac(k, d) + ' of ' + n + '</div><div>' +
        n + ' ÷ ' + d + ' = <b>' + per + '</b> (satu bagian)' + (k > 1 ? '<br>' + per + ' × ' + k + ' = <b>' + per * k + '</b>' : '') +
        '<br>So ' + frac(k, d) + ' of ' + n + ' = <b>' + per * k + '</b></div>';
      seen[k] = 1;
      if (p.gate && Object.keys(seen).length >= 2) api.done();
    }
    render();
  });

  W.register('fraction-add', function (host, p, api) {
    var a = p.a || 2, b = p.b || 3, d = p.den || 7, op = p.op || '+', step = 0;
    var stage = el('div', 'fb-stage');
    host.appendChild(stage);
    var info = el('div', 'fb-info');
    host.appendChild(info);
    var btn = el('button', 'btn primary', op === '+' ? '➕ Add them' : '➖ Take away');
    host.appendChild(btn);
    function render() {
      var res = op === '+' ? a + b : a - b;
      if (step === 0) {
        stage.innerHTML = '<div class="fc2-row"><div class="fc2-lab">' + frac(a, d) + '</div>' + barSVG(a, d, { h: 34 }) + '</div>' +
          '<div class="fc2-row"><div class="fc2-lab">' + frac(b, d) + '</div>' + barSVG(0, d, { h: 34, second: 0 }).replace(/class="fb-seg "/g, 'class="fb-seg "') + '</div>';
        var segs = stage.querySelectorAll('.fc2-row')[1].querySelectorAll('.fb-seg');
        for (var i = 0; i < b; i++) segs[i].classList.add('on2');
        info.innerHTML = frac(a, d) + ' ' + (op === '+' ? '+' : '−') + ' ' + frac(b, d) + ' = ?';
      } else {
        stage.innerHTML = op === '+'
          ? '<div class="fc2-row"><div class="fc2-lab">' + frac(res, d) + '</div>' + barSVG(a, d, { h: 34, second: b }) + '</div>'
          : '<div class="fc2-row"><div class="fc2-lab">' + frac(res, d) + '</div>' + barSVG(res, d, { h: 34 }) + '</div>';
        info.innerHTML = '<div class="fb-big">' + frac(a, d) + ' ' + (op === '+' ? '+' : '−') + ' ' + frac(b, d) + ' = ' + frac(res, d) + '</div>' +
          '<div>' + a + ' ' + (op === '+' ? '+' : '−') + ' ' + b + ' = ' + res + ' parts. Ukuran bagiannya tetap <b>per ' + d + '</b> → <b>penyebut tidak berubah!</b></div>';
      }
    }
    btn.addEventListener('click', function () {
      step = step ? 0 : 1;
      btn.innerHTML = step ? '🔄 Again' : (op === '+' ? '➕ Add them' : '➖ Take away');
      render();
      api.beep(step ? 'good' : 'tap');
      if (step && p.gate) api.done();
    });
    render();
  });

  W.register('percent-grid', function (host, p, api) {
    var k = p.k != null ? p.k : 50, done = false;
    if (p.target != null) host.appendChild(el('div', 'pv-target', '🎯 Warnai <b>' + p.target + '%</b>'));
    var wrap = el('div', 'pg-wrap');
    host.appendChild(wrap);
    var stage = el('div', 'pg-stage');
    var info = el('div', 'fb-info');
    wrap.appendChild(stage); wrap.appendChild(info);
    var ctr = el('div', 're-ctr');
    host.appendChild(ctr);
    [['−10', -10], ['−1', -1], ['+1', 1], ['+10', 10]].forEach(function (b) {
      var x = el('button', 'btn ' + (b[1] > 0 ? 'primary' : 'ghost'), b[0]);
      x.addEventListener('click', function () { k = Math.max(0, Math.min(100, k + b[1])); render(); api.beep('tap'); });
      ctr.appendChild(x);
    });
    var EQ = { 50: frac(1, 2), 25: frac(1, 4), 75: frac(3, 4), 10: frac(1, 10), 100: '1 whole' };
    function render() {
      stage.innerHTML = hundredSVG(k);
      info.innerHTML = '<div class="fb-big">' + k + '%</div><div>' + k + ' out of 100 = ' + frac(k, 100) + (EQ[k] ? ' = <b>' + EQ[k] + '</b>' : '') + '</div>';
      if (p.target != null && k === p.target && !done) { done = true; info.innerHTML += '<div class="pv-ok">🎉 Tepat!</div>'; api.beep('good'); if (p.gate) api.done(); }
    }
    render();
  });

  /* ================================================================
     BERJALAN MUNDUR (operasi kebalikan) untuk mencari angka yang hilang
     params: { res: hasil, ops: [['×', 3], ['+', 4]] }  dibaca: □ × 3, lalu + 4, hasilnya res
     Setiap ketukan berjalan satu langkah mundur.
     ================================================================ */
  W.register('inverse', function (host, p, api) {
    var ops = p.ops || [['+', 5]], INV = { '+': '−', '−': '+', '×': '÷', '÷': '×' }, at = ops.length, vals = [], v = p.res;
    vals[ops.length] = v;
    for (var i = ops.length - 1; i >= 0; i--) { var o = ops[i][0], n = ops[i][1]; v = o === '+' ? v - n : o === '−' ? v + n : o === '×' ? v / n : v * n; vals[i] = v; }
    var stage = el('div', 'iv'), info = el('div', 'fb-info'), btn = el('button', 'btn primary');
    host.appendChild(stage); host.appendChild(info); host.appendChild(btn);
    function row(cls, sign) {
      var h = '<div class="iv-row ' + cls + '">';
      for (var k = 0; k <= ops.length; k++) {
        if (cls === 'go') h += '<span class="iv-box' + (k === at ? ' on' : '') + '">' + (k >= at ? fmt(vals[k]) : k ? '…' : '□') + '</span>';
        else h += '<span class="iv-gap"></span>';
        if (k < ops.length) h += '<span class="iv-op' + (cls === 'back' && k < at ? ' off' : '') + '">' + sign(ops[k]) + '</span>';
      }
      return h + '</div>';
    }
    function render() {
      stage.innerHTML = row('go', function (o) { return o[0] + ' ' + o[1] + ' ➡️'; }) + row('back', function (o) { return '⬅️ ' + INV[o[0]] + ' ' + o[1]; });
      var o = ops[at];
      info.innerHTML = o ? '<div class="fb-big">' + fmt(vals[at + 1]) + ' ' + INV[o[0]] + ' ' + o[1] + ' = <b>' + fmt(vals[at]) + '</b></div>' + (at ? '' : '<div>Angka di kotak □ adalah <b>' + fmt(vals[0]) + '</b>. 🎉</div>') : '<div>Kita tahu hasilnya <b>' + fmt(p.res) + '</b>. Berjalan mundur, pakai operasi kebalikan.</div>';
      btn.innerHTML = at ? '⬅️ Mundur satu langkah' : '🔄 Ulangi';
    }
    btn.addEventListener('click', function () { at = at ? at - 1 : ops.length; api.beep(at ? 'tap' : 'good'); if (!at && p.gate) api.done(); render(); });
    render();
  });
})();
