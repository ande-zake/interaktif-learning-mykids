/*
 * ENGLISH · DRILL 12 GEMBOK
 * Satu gembok = satu jenis soal dari basic.gen.js (window.BASIC_KINDS). 5 jawaban benar membuka gembok.
 * Salah tidak mengurangi apa pun: anak melihat peragaan kalimat itu, lalu mendapat soal kembar.
 * Simpanan 'english/basic-drill': { lock: {jenis: 1 perak | 2 emas}, stat: {jenis: [benar pada percobaan pertama, semua]}, last: {jenis: [1,0,…]} }
 * Bintang: 4 gembok = 1, 8 = 2, 12 = 3.
 */
(function () {
  'use strict';
  var ID = 'english/basic-drill', NEED = 5, P = window.TamanProgress, T = window.TamanTopic, W = window.TamanWidgets, KINDS = window.BASIC_KINDS, host = document.getElementById('drill');
  var PART = { bb: ['Bagian 1 · Siapa subjeknya', 'basic-be.html'], bs: ['Bagian 2 · Rahasia huruf S', 'basic-s.html'], bd: ['Bagian 3 · S pindah rumah', 'basic-does.html'] };
  var save = P.getData(ID); ['lock', 'stat', 'last'].forEach(function (k) { save[k] = save[k] || {}; });
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function btn(html, cls, fn) { var b = el('button', cls, html); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function opened() { return KINDS.filter(function (k) { return save.lock[k[0]]; }).length; }
  function store() { P.setData(ID, save); P.setStars(ID, Math.min(3, Math.floor(opened() / 4)), 3); stars(); }
  function stars() { document.getElementById('topic-stars').textContent = P.getStars(ID) + ' / 3'; }
  function kind(id) { return KINDS.filter(function (k) { return k[0] === id; })[0]; }
  function top() { window.scrollTo(0, 0); }
  function rate(id) { var l = save.last[id] || []; return l.length ? l.reduce(function (a, b) { return a + b; }, 0) / l.length : null; }

  /* ---------- peta gembok ---------- */
  function map() {
    host.innerHTML = ''; top(); var n = opened(), next = KINDS.filter(function (k) { return !save.lock[k[0]]; })[0], card = el('div', 'quiz-card');
    card.appendChild(el('p', 'tengah', '<b>' + n + ' dari 12</b> gembok terbuka. 🔓 terbuka · 🏅 kunci emas: dibuka tanpa salah.'));
    if (n >= 3) { var mix = el('p', 'tengah'); mix.appendChild(btn('🎲 Drill Campuran (12 soal)', 'btn primary big', function () { mixed(); })); card.appendChild(mix); }
    ['bb', 'bs', 'bd'].forEach(function (part) {
      card.appendChild(el('h2', 'kelompok', PART[part][0] + ' <a href="' + PART[part][1] + '">Baca penjelasannya</a>')); var g = el('div', 'gembok');
      KINDS.forEach(function (k, i) {
        if (k[0].indexOf(part) !== 0) return; var L = save.lock[k[0]];
        g.appendChild(btn('<span class="i">' + (L === 2 ? '🏅' : L ? '🔓' : '🔒') + '</span><span><b>' + (i + 1) + '. ' + k[1] + '</b><small>' + k[2] + '</small></span>', 'lok' + (L === 2 ? ' emas' : L ? ' perak' : next === k ? ' next' : ''), function () { T.beep('tap'); lock(k); }));
      }); card.appendChild(g);
    });
    host.appendChild(card); parent();
  }

  /* ---------- satu soal. done(benar pada percobaan pertama) ---------- */
  function ask(card, q, done) {
    var over = false; card.appendChild(el('div', 'soal-d', q.q)); card.appendChild(el('div', 'arti-d', q.qId)); var area = el('div', 'answer-area'), out = el('div', 'umpan-d'); out.setAttribute('aria-live', 'polite'); card.appendChild(area); card.appendChild(out);
    function answer(ok) {
      if (over) return; over = true; var s = save.stat[q.tpl] = save.stat[q.tpl] || [0, 0], l = save.last[q.tpl] = save.last[q.tpl] || []; s[1]++; if (ok) s[0]++; l.push(ok ? 1 : 0); if (l.length > 10) l.shift(); store(); T.beep(ok ? 'good' : 'bad');
      if (ok) { out.appendChild(el('div', 'feedback good', '<b>✅ Benar!</b> ' + q.explain)); }
      else {
        out.appendChild(el('div', 'feedback bad', '<b>Jawabannya: ' + [].concat(q.answer)[0] + '</b><div class="explain">' + q.explain + '</div>'));
        if (q.help) { out.appendChild(el('p', 'illus-caption', '🎬 ' + q.help.caption)); var w = el('div'); out.appendChild(w); W.mount(w, q.help.widget, q.help.params); }
      }
      var go = el('p', 'tengah'), b = btn(ok ? 'Lanjut ▶' : 'Coba soal kembar ▶', 'btn primary big', function () { done(ok); }); go.appendChild(b); out.appendChild(go); if (ok) b.focus({ preventScroll: true }); else out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (q.type === 'mcq') {
      var grid = el('div', 'mcq-grid'); shuffle(q.options).forEach(function (o) { grid.appendChild(btn(o, 'mcq-opt', function (e) { if (over) return; var ok = o === q.answer; Array.prototype.forEach.call(grid.children, function (x) { x.disabled = true; if (x._o === q.answer) x.classList.add('right'); }); if (!ok) e.currentTarget.classList.add('wrong'); answer(ok); })); grid.lastChild._o = o; }); area.appendChild(grid);
    } else {
      var row = el('div', 'short-row'), inp = el('input', 'short-input'); inp.type = 'text'; inp.placeholder = 'Ketik jawabanmu…'; inp.setAttribute('aria-label', 'Jawaban'); ['autocapitalize', 'autocomplete', 'autocorrect'].forEach(function (a) { inp.setAttribute(a, 'off'); }); inp.setAttribute('spellcheck', 'false');
      var send = function () { var v = T.norm(inp.value); if (over) return; if (!v) { inp.focus(); return; } var ok = [].concat(q.answer).map(T.norm).indexOf(v) >= 0; inp.disabled = cek.disabled = true; inp.classList.add(ok ? 'right' : 'wrong'); answer(ok); };
      var cek = btn('Cek ✓', 'btn primary', send); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } }); row.appendChild(inp); row.appendChild(cek); area.appendChild(row);
    }
  }
  function fresh(id, used) { var q, n = 0; do { q = window.basicMake(id); } while (used[q.q] && n++ < 30); used[q.q] = 1; return q; }

  /* ---------- membuka satu gembok ---------- */
  function lock(k) {
    var got = 0, miss = 0, used = {};
    (function next() {
      host.innerHTML = ''; top(); if (got >= NEED) return finish();
      var card = el('div', 'quiz-card'), h = el('div', 'kepala-d'); h.appendChild(el('b', '', '🔒 ' + k[1])); h.appendChild(btn('Keluar', 'btn ghost', map)); card.appendChild(h);
      var g = el('div', 'gigi', '<span class="kep"></span>'); for (var i = 0; i < NEED; i++) g.appendChild(el('i', i < got ? 'on' : '')); g.setAttribute('role', 'img'); g.setAttribute('aria-label', got + ' dari ' + NEED + ' gigi kunci'); card.appendChild(g); host.appendChild(card);
      ask(card, fresh(k[0], used), function (ok) { if (ok) got++; else miss++; next(); });
    })();
    function finish() {
      var gold = miss === 0, first = !save.lock[k[0]]; save.lock[k[0]] = Math.max(save.lock[k[0]] || 0, gold ? 2 : 1); store(); T.beep('good');
      var c = el('div', 'quiz-card tengah', '<div class="buka">' + (gold ? '🏅' : '🔓') + '</div><h2>' + (gold ? 'Kunci emas!' : 'Gembok terbuka!') + '</h2><p>' + (gold ? 'Lima kali benar tanpa salah sekali pun.' : 'Mau kunci emas? Buka lagi tanpa salah.') + '</p>'), r = el('div', 'result-actions'), nx = KINDS.filter(function (x) { return !save.lock[x[0]]; })[0];
      if (nx) r.appendChild(btn('Gembok berikutnya ▶', 'btn primary big', function () { lock(nx); })); if (!gold) r.appendChild(btn('Coba kunci emas', 'btn ghost big', function () { lock(k); })); r.appendChild(btn('Lihat semua gembok', 'btn ghost big', map));
      if (first && opened() === 12) c.appendChild(el('p', '', '<b>Semua 12 gembok terbuka. Kamu ahli huruf S!</b>')); c.appendChild(r); host.appendChild(c);
    }
  }

  /* ---------- campuran: yang masih sering salah lebih sering keluar ---------- */
  function mixed() {
    var list = [], used = {}, res = [], i = 0, open = KINDS.filter(function (k) { return save.lock[k[0]]; }), prev = '';
    while (list.length < 12) { var w = open.map(function (k) { var r = rate(k[0]); return k[0] === prev && open.length > 1 ? 0 : 1 + 4 * (1 - (r == null ? .5 : r)); }), s = w.reduce(function (a, b) { return a + b; }, 0) * Math.random(), j = 0; while (j < w.length - 1 && (s -= w[j]) > 0) j++; prev = open[j][0]; list.push(prev); }
    (function next() {
      host.innerHTML = ''; top(); if (i >= list.length) return finish();
      var card = el('div', 'quiz-card'), h = el('div', 'kepala-d'); h.appendChild(el('b', '', '🎲 Soal ' + (i + 1) + ' dari ' + list.length)); h.appendChild(btn('Keluar', 'btn ghost', map)); card.appendChild(h); host.appendChild(card);
      ask(card, fresh(list[i], used), function (ok) { res.push([list[i], ok]); i++; next(); });
    })();
    function finish() {
      var ok = res.filter(function (x) { return x[1]; }).length, bad = {}; res.forEach(function (x) { if (!x[1]) bad[x[0]] = 1; }); var c = el('div', 'quiz-card tengah', '<div class="buka">' + (ok >= 10 ? '🏆' : '🎉') + '</div><h2>' + ok + ' dari ' + res.length + ' benar</h2>'), ids = Object.keys(bad);
      if (ids.length) { c.appendChild(el('p', '', 'Latih lagi:')); var r0 = el('div', 'result-actions'); ids.forEach(function (id) { r0.appendChild(btn(kind(id)[1], 'btn ghost', function () { lock(kind(id)); })); }); c.appendChild(r0); }
      var r = el('div', 'result-actions'); r.appendChild(btn('Main lagi', 'btn primary big', mixed)); r.appendChild(btn('Lihat semua gembok', 'btn ghost big', map)); c.appendChild(r); host.appendChild(c);
    }
  }

  /* ---------- catatan orang tua ---------- */
  function parent() {
    var l = KINDS.filter(function (k) { return save.stat[k[0]]; }); if (!l.length) return; l.sort(function (a, b) { return rate(a[0]) - rate(b[0]); });
    var d = el('details', 'quiz-card'); d.innerHTML = '<summary><b>📋 Catatan untuk orang tua</b></summary><p>Yang paling perlu dilatih ada di atas. Dihitung dari 10 jawaban terakhir setiap aturan.</p><table class="tabel-d"><tr><th>Aturan</th><th>Benar</th><th>Semua soal</th></tr>' +
      l.map(function (k) { return '<tr><td>' + k[1] + '<br><small>' + k[2] + '</small></td><td>' + Math.round(rate(k[0]) * 100) + '%</td><td>' + save.stat[k[0]][1] + '</td></tr>'; }).join('') + '</table>';
    host.appendChild(d);
  }
  stars(); map();
})();
