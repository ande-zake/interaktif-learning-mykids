/*
 * PEMERIKSA SOAL MATH (untuk orang tua)
 * Membaca bank yang sama dengan Penjaga Angka (PASoal), jadi materi baru otomatis ikut tampil dan ikut diperiksa.
 * Pemeriksaan: PASoal.check (soal bisa dimainkan) + lint di bawah (catatan kecil) + hitung ulang soal hitungan sederhana.
 * Tanda disimpan di perangkat ini saja: TamanProgress data 'math/periksa-soal' → {flags: {kunci: catatan}}
 */
(function () {
  'use strict';
  var Q = window.PASoal, P = window.TamanProgress, ID = 'math/periksa-soal', flags = P.getData(ID).flags || {}, ROWS = [];
  function $(id) { return document.getElementById(id); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function strip(h) { return String(h || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function store() { P.setData(ID, { flags: flags }); }

  /* ---------- pemeriksaan ---------- */
  var OP = { '+': function (a, b) { return a + b; }, '−': function (a, b) { return a - b; }, '-': function (a, b) { return a - b; }, '×': function (a, b) { return a * b; }, '÷': function (a, b) { return a / b; } };
  function num(s) { return parseFloat(String(s).replace(/[\s,\u00a0]/g, '').replace('−', '-')); }
  function recount(q) {   // soal "Work out a + b" dihitung ulang, terpisah dari pembuat soalnya
    var m = strip(q.q).match(/^(?:Work out|Calculate|What is|Find)\s+(−?[\d\s,]+)\s*([+−\-×÷])\s*(−?[\d\s,]+?)\s*[.?=]*$/); if (!m) return null;
    var r = OP[m[2]](num(m[1]), num(m[3])), a = [].concat(q.answer).map(function (x) { return num(strip(x)); });
    if (!/^[−\-\d\s,.]+$/.test(strip([].concat(q.answer)[0]))) return null;   // misalnya jawaban bersisa: "12 r 3"
    return a.some(function (x) { return Math.abs(x - r) < 1e-9; }) ? '' : 'hitungan: seharusnya ' + r;
  }
  function wrong(q) {   // kesalahan: soal tidak boleh dipakai
    var w = Q.check(q), all = JSON.stringify([q.q, q.qId, q.options, q.answer, q.hint, q.hintId, q.explain, q.explainId]);
    if (w) return w;
    if (/undefined|NaN|\[object|Infinity/.test(all)) return 'ada teks rusak';
    return recount(q) || '';
  }
  function notes(q) {   // catatan: soal tetap bisa dipakai
    var n = []; if (!q.hint && !q.hintId) n.push('tanpa petunjuk'); if (!q.explain && !q.explainId) n.push('tanpa penjelasan'); if (!q.help) n.push('tanpa ilustrasi'); return n;
  }

  /* ---------- satu soal ---------- */
  function card(r) {
    var q = r.q, s = r.s, c = el('article', 'box it'), tg = '', yes = q.type === 'mcq' ? Q.right(q) : -1;
    [r.isl.title, q.type === 'mcq' ? 'Pilihan ganda' : 'Isian', 'Tingkat ' + (q.level || 2)].concat(s.q ? [] : ['Angka acak'], q.ease ? ['EASE ' + q.ease] : []).forEach(function (t) { tg += '<span>' + t + '</span>'; });
    tg += '<span>' + esc(s.key) + '</span>'; r.notes.forEach(function (t) { tg += '<span class="warn">' + t + '</span>'; }); var w = wrong(q); if (w) tg += '<span class="warn">❌ ' + esc(w) + '</span>';
    c.appendChild(el('div', 'tags', tg)); c.appendChild(el('div', 'tq', q.q)); if (q.qId && strip(q.qId) !== strip(q.q)) c.appendChild(el('div', 'tid', '🇮🇩 ' + q.qId));
    if (q.visual) c.appendChild(el('div', 'pic', q.visual));
    if (q.options) c.appendChild(el('ol', '', q.options.map(function (o, i) { return '<li' + (i === yes ? ' class="yes"' : '') + '>' + o + (q.optionsId && strip(q.optionsId[i]) !== strip(o) ? ' <small>(' + q.optionsId[i] + ')</small>' : '') + '</li>'; }).join('')));
    var d = '', u = q.unit ? ' ' + q.unit : '';
    if (!q.options) d += '<dt>Jawaban</dt><dd><b>' + [].concat(q.answer).map(esc).join('</b> atau <b>') + '</b>' + esc(u) + '</dd>';
    if (q.hintId || q.hint) d += '<dt>Petunjuk</dt><dd>' + (q.hintId || q.hint) + '</dd>';
    if (q.explainId || q.explain) d += '<dt>Penjelasan</dt><dd>' + (q.explainId || q.explain) + '</dd>';
    c.appendChild(el('dl', '', d));
    var row = el('div', 'row'), wid = null, ta = null;
    function btn(t, cls, fn) { var b = el('button', 'b' + (cls || ''), t); b.addEventListener('click', function () { fn(b); }); row.appendChild(b); return b; }
    if (q.help) btn('🎬 Lihat ilustrasi', '', function (b) {
      if (wid) { wid.remove(); wid = null; b.innerHTML = '🎬 Lihat ilustrasi'; return; }
      wid = el('div', 'wid', q.help.caption ? '<p>' + q.help.caption + '</p>' : ''); var h = el('div'); wid.appendChild(h); c.insertBefore(wid, row); window.TamanWidgets.mount(h, q.help.widget, q.help.params); b.innerHTML = 'Tutup ilustrasi';
    });
    if (!s.q) btn('🎲 Contoh lain', '', function () { r.q = Q.sample(s); r.notes = notes(r.q); c.replaceWith(card(r)); });
    function note() { ta = el('textarea'); ta.placeholder = 'Apa yang janggal? (boleh kosong)'; ta.setAttribute('aria-label', 'Catatan'); ta.value = flags[s.key].n || ''; ta.addEventListener('input', function () { flags[s.key].n = ta.value; store(); }); c.appendChild(ta); }
    var f = btn(flags[s.key] ? '🚩 Ditandai' : '🏳️ Tandai', flags[s.key] ? ' on' : '', function () {
      if (flags[s.key]) { delete flags[s.key]; ta.remove(); } else { flags[s.key] = { q: strip(r.q.q), a: strip([].concat(r.q.answer)[0]), n: '' }; note(); }
      f.classList.toggle('on', !!flags[s.key]); f.innerHTML = flags[s.key] ? '🚩 Ditandai' : '🏳️ Tandai'; store(); summary();
    });
    c.appendChild(row); if (flags[s.key]) note(); return c;
  }

  /* ---------- daftar + saringan, 30 soal sekali tampil ---------- */
  function draw() {
    var isl = $('f-isl').value, k = $('f-kind').value, t = $('f-text').value.trim().toLowerCase(), host = $('list'), shown = 0;
    var L = ROWS.filter(function (r) {
      if (isl && r.isl.id !== isl) return false;
      if (k === 'acak' ? r.s.q : k === 'ease' ? !r.q.ease : k === 'warn' ? !r.notes.length : k === 'flag' ? !flags[r.s.key] : k && r.q.type !== k) return false;
      return !t || (strip(r.q.q) + ' ' + strip(r.q.qId) + ' ' + r.s.key).toLowerCase().indexOf(t) >= 0;
    });
    host.innerHTML = ''; host.appendChild(el('p', '', '<b>' + L.length + '</b> soal cocok'));
    var more = el('button', 'b main', ''); more.style.marginTop = '14px';
    function page() { more.remove(); L.slice(shown, shown + 30).forEach(function (r) { host.appendChild(card(r)); }); shown += 30; if (shown < L.length) { more.textContent = 'Tampilkan 30 soal lagi (sisa ' + (L.length - shown) + ')'; host.appendChild(more); } }
    more.addEventListener('click', page); page();
  }

  /* ---------- ringkasan, uji massal, daftar tanda ---------- */
  var mass = null;
  function summary() {
    var box = $('sum'), errs = Q.bad.map(function (b) { return b.id + ': ' + b.why; }).concat(ROWS.filter(function (r) { return wrong(r.q); }).map(function (r) { return r.s.key + ': ' + wrong(r.q); })), rnd = ROWS.filter(function (r) { return !r.s.q; }), nf = Object.keys(flags).length;
    box.innerHTML = '<div class="facts2"><div><b>' + Q.list.length + '</b>pulau</div><div><b>' + (ROWS.length - rnd.length) + '</b>soal tetap</div><div><b>' + rnd.length + '</b>jenis soal angka acak</div><div class="' + (errs.length ? 'bad' : 'ok') + '"><b>' + errs.length + '</b>soal bermasalah</div></div>' +
      (errs.length ? '<ul>' + errs.slice(0, 20).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>' : '<p>Semua soal lolos pemeriksaan otomatis: jawaban ada di pilihan, tidak ada pilihan kembar, dan ' + ROWS.filter(function (r) { return recount(r.q) === ''; }).length + ' soal hitungan langsung sudah dihitung ulang. Soal cerita dan gambar tetap perlu dibaca manusia.</p>') + (mass ? '<p>' + mass + '</p>' : '');
    var row = el('div', 'row'), b = el('button', 'b main', '🧪 Uji 200 contoh tiap soal acak'); row.appendChild(b); box.appendChild(row);
    b.addEventListener('click', function () { b.disabled = true; test(rnd.map(function (r) { return r.s; }), 200, function (t) { b.textContent = 'Menguji… ' + t; }, function (n, bad) { mass = '🧪 <b>' + n.toLocaleString('id-ID') + '</b> contoh diuji, <b>' + bad.length + '</b> bermasalah.' + bad.slice(0, 10).map(function (x) { return '<br>• ' + esc(x); }).join(''); summary(); }); });
    if (nf) {
      var c = el('button', 'b', '📋 Salin ' + nf + ' soal yang ditandai'); row.appendChild(c);
      c.addEventListener('click', function () {
        var t = 'Soal yang perlu diperiksa:\n' + Object.keys(flags).map(function (k) { var f = flags[k]; return '- [' + k + '] ' + f.q + ' | jawaban: ' + f.a + (f.n ? ' | catatan: ' + f.n : ''); }).join('\n');
        function shown() { var a = el('textarea'); a.value = t; a.rows = 8; a.style.cssText = 'width:100%;margin-top:10px;font:inherit;box-sizing:border-box'; box.appendChild(a); a.select(); }
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { c.textContent = '✔️ Tersalin'; }, shown); else shown();
      });
    }
  }
  function test(src, per, tick, done) {   // dicicil supaya halaman tetap bisa dipakai
    var i = 0, n = 0, bad = [];
    (function step() {
      var t0 = performance.now();
      while (i < src.length && performance.now() - t0 < 40) {
        var s = src[i++], miss = 0;
        for (var k = 0; k < per; k++) {
          var q = s.make ? s.make(k % 6) : null; if (!q) break; if (q.type !== s.type) { miss++; continue; }
          n++; var w = wrong(q); if (w) { bad.push(s.key + ': ' + w + ' → ' + strip(q.q)); if (bad.length > 200) break; }
        }
      }
      tick(i + '/' + src.length); if (i < src.length) setTimeout(step, 0); else done(n, bad);
    })();
  }

  window.PSTest = { test: test, wrong: wrong, recount: recount, get rows() { return ROWS; } };
  Q.load(function () {
    Q.list.forEach(function (isl) { isl.src.forEach(function (s) { var q = s.q || s.stock[0]; ROWS.push({ isl: isl, s: s, q: q, notes: notes(q) }); }); });
    var sel = $('f-isl'); sel.appendChild(new Option('Semua pulau (' + ROWS.length + ')', ''));
    Q.list.forEach(function (isl) { sel.appendChild(new Option(isl.title + ' (' + isl.src.length + ')', isl.id)); });
    ['f-isl', 'f-kind'].forEach(function (i) { $(i).addEventListener('change', draw); }); var tm; $('f-text').addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(draw, 200); });
    $('bar').hidden = false; summary(); draw();
  });
})();
