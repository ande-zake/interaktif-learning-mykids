/*
 * DREAM BUILDERS · KOTA YANG HIDUP
 *   today()       1 sampai 3 warga hari ini (sama sepanjang hari, berganti besok; tidak ada hukuman kalau tidak dibantu)
 *   oops(goal)    Bantu Oops: tiga pekerjaan dengan satu kesalahan, anak menemukan lalu memperbaikinya
 *   book()        Discovery Book: terbuka kalau anak menjawab teka-tekinya (bukan hadiah acak)
 *   creation(g)   My Creation: nama bangunan, warna, dan kartu pos yang bisa disimpan
 * Simpanan di save: kota {day, list, done, n, help}, oops (jumlah kesalahan ditemukan), book {goal-i: 1}, goals[id].name/col
 */
(function () {
  'use strict';
  var A = window.DBAlat, P = window.DBPanggung, S = window.DBSuara, Q = window.DBSoal, H = window.DBTangan, D = window.DBKotaIsi, G = A.G, K, save, el, btn, row;
  // warna bangunan: [nama, garis dan pinggiran, papan nama]
  var COL = { merah: ['Red', '#ff3b5c', '#9f1239'], jingga: ['Orange', '#ff9f1c', '#9a3412'], kuning: ['Yellow', '#ffd23f', '#a16207'], hijau: ['Green', '#22c55e', '#166534'], biru: ['Blue', '#38bdf8', '#1d4ed8'], ungu: ['Purple', '#a855f7', '#6b21a8'], pink: ['Pink', '#ff7ac8', '#9d174d'], putih: ['White', '#ffffff', '#334155'] };
  function init(k) { K = k; save = K.save; el = K.el; btn = K.btn; row = K.row; }
  // meja di depan bangunan yang terakhir dibuka (dari kota, dunianya berpindah dulu ke sana)
  function stageView(draw) { if (P.st.town) { K.scene(K.GOALS.filter(function (g) { return g.id === save.last; })[0] || K.GOALS[0]); P.cut(); } P.hero(-2.15, 8.9, .3, 'idle'); P.view('meja', { draw: function (L, g, P0, S0, t) { draw(L, P0, S0, t, g); } }); }
  function back(name, fn) { K.screen.back = [name, fn]; }

  /* ================= warga ================= */
  function day() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); }   // hari menurut jam perangkat
  function today() {
    var c = save.kota = save.kota || { day: 0, list: [], done: [], n: 0, help: [] }, d = day();
    if (c.day !== d) { var old = c.list, l = D.WARGA.map(function (w, i) { return [A.rnd(d * 7.31 + i * 3.7), i]; }).filter(function (x) { return old.indexOf(x[1]) < 0; }).sort(function (a, b) { return a[0] - b[0]; }); c.day = d; c.list = l.slice(0, [2, 3, 1, 3, 2][d % 5]).map(function (x) { return x[1]; }); c.done = []; K.store(); }
    return c.list.map(function (i) { return { i: i, w: D.WARGA[i], done: c.done.indexOf(i) >= 0 }; });
  }
  // yang menunggu berdiri di depan bangunan; yang pernah dibantu berjalan-jalan, jadi kota makin ramai
  function folk() { var l = today().filter(function (v) { return !v.done; }).map(function (v) { return { o: v.w.o, ask: true, v: v }; }); save.kota.help.slice(-6).forEach(function (i) { if (D.WARGA[i]) l.push({ o: D.WARGA[i].o, ask: false }); }); return l; }
  function visitors() {
    var l = today(), c = save.kota, wait = l.filter(function (v) { return !v.done; }), p; back('Kota', function () { K.town(); }); p = K.open('sisi'); p.appendChild(el('h1', '', wait.length ? 'Mereka butuh kamu' : 'Semua sudah terbantu!')); stageView(function (L, P0, S0, t) { l.forEach(function (v, i) { var x = (i - (l.length - 1) / 2) * 1.7; L.box(P0, x, .3, .4, 1.4, .5, 1.4, S0.frame); A.human(L, G(P0, x, .55 + (v.done ? Math.abs(Math.sin(t * 5 + i)) * .3 : 0), .4, 0, 0, 0, 1.15), v.w.o, v.done ? { l: 2.7, r: 2.7, o: .3, joy: 1, t: t } : { r: 2.6 + Math.sin(t * 6 + i) * .4, l: 0, joy: 1, t: t }); }); });
    l.forEach(function (v) { var b = btn('<span>' + v.w.e + ' <b>' + v.w.n + '</b><small>' + (v.done ? v.w.ty : v.w.en) + '</small></span><b>' + (v.done ? '💛' : '+20 BP') + '</b>', function () { visit(v); }, 'barang warga'); b.disabled = v.done; p.appendChild(b); });
    p.appendChild(el('p', 'kecilan', wait.length ? 'Kalau belum sempat, tidak apa-apa.' : 'Besok ada warga lain yang mampir.')); p.appendChild(el('p', '', 'Warga yang sudah kamu bantu: <b>' + c.n + '</b>. Mereka berjalan-jalan di kotamu.')); if (!wait.length) p.appendChild(row([btn('Kembali ke kota', function () { K.town(); }, 'utama')], 'baris bawah'));
  }
  function visit(v) {
    var w = v.w, p; if (v.done) return visitors(); back('Kembali', visitors); p = K.open('sisi'); p.appendChild(el('h1', '', w.e + ' ' + w.n));
    stageView(function (L, P0, S0, t) { L.box(P0, 0, .3, .4, 2.4, .5, 1.8, S0.frame); L.box(P0, 0, .56, .4, 2.5, .08, 1.9, S0.trim, S0.glow); A.human(L, G(P0, -.35, .6, .4, .15, 0, 0, 1.5), w.o, { r: 2.4 + Math.sin(t * 6) * .4, l: .1, joy: 1, t: t }); H.vox(L, P0, w.e, 1.45, 1.6 + Math.sin(t * 2) * .12, .5, 1.05, 1, Math.sin(t) * .5); });
    p.appendChild(K.en(w.en, '', 'pesan besar-t')); var tr = el('p', 'arti', w.id); tr.hidden = true; p.appendChild(tr); p.appendChild(row([btn('Arti', function () { tr.hidden = !tr.hidden; }, 'kecil')])); K.say(w.en);
    p.appendChild(row([btn('Yes, I can help!', function () { var q = K.open('sisi', .4); K.panel.classList.add('p-tangan'); var a = H.EXTRA[w.act](); a.goalId = ''; H.play(q, a, K, function (t, out) { thanks(v, t, out); }); K.place(); }, 'utama')], 'baris bawah'));
  }
  function thanks(v, t, out) {
    var c = save.kota, w = v.w; if (c.done.indexOf(v.i) < 0) { c.done.push(v.i); c.n++; c.help = c.help.filter(function (x) { return x !== v.i; }).concat(v.i).slice(-12); } K.store(); K.earn(t ? 20 : 10, w.n + ' senang!'); S.fx('fanfare'); P.C.confetti(40, { x: 0, z: 4 }); out.appendChild(K.en(w.ty, '', 'pesan')); K.say(w.ty);
    var left = today().some(function (x) { return !x.done; }), b = btn(left ? 'Bantu yang lain' : 'Lihat kota', function () { if (left) visitors(); else K.town(); }, 'utama'); out.appendChild(b); b.focus({ preventScroll: true }); K.place();
  }

  /* ================= Bantu Oops ================= */
  // soal bank menjadi "catatan Oops": tiga jawaban, satu di antaranya salah
  function fromBank(sub) {
    var l = Q.short(sub, 3); if (l.length < 3) return null; var k = Q.ri(0, 2), old = l.findIndex(function (q) { return q._old; }); if (old >= 0) k = old;
    return { t: 'Oops answered three questions.', id: 'Oops menjawab tiga pertanyaan. Satu jawabannya salah.', b: k, f: l[k], tr: l.map(function (q) { return q.qId || ''; }), l: l.map(function (q, i) { var r = window.PASoal.right(q), o = q.options.filter(function (_, j) { return j !== r; }); return q.q + '<br><b>→ ' + (i === k ? Q.pick(o) : q.options[r]) + '</b>'; }) };
  }
  function science() { var f = Q.pick(D.FALSE), l = Q.shuffle(D.TRUE.slice()).slice(0, 3), k = Q.ri(0, 3), q = Object.assign(Q.m('s', f[1], f[2], f[3], f[4], f[5]), { _sub: 'science', _themed: 1, _topic: Q.ID, _key: 'oops-science' }); l.splice(k, 0, f[0]); return { t: 'Oops made a science poster.', id: 'Oops membuat poster sains. Satu kalimatnya salah.', l: l, b: k, f: q }; }
  function english() { var e = Q.pick(D.ENGLISH), w = e[0].split(' '), g = w.slice(); g[e[1]] = '______'; return { t: 'Oops wrote a sentence. One word is wrong.', id: 'Oops menulis kalimat. Satu katanya salah. Artinya: “' + e[5] + '”.', words: true, l: w, b: e[1], f: Object.assign(Q.m('e', g.join(' ') + '.', 'Pilih kata yang benar. Artinya: “' + e[5] + '”.', [e[2], w[e[1]]].concat(e[3]), e[4], e[4]), { _sub: 'english', _themed: 1, _topic: Q.ID, _key: 'oops-english' }) }; }
  function cases() {   // selalu tiga pelajaran; kalau ada soal yang pernah salah, itu yang dipakai
    var m = Q.pick(D.MATH)(), hasMiss = function (s) { var l = Q.short(s, 1); return l[0] && l[0]._old; }; m.sub = 'math'; var s = hasMiss('science') || Math.random() < .4 ? fromBank('science') || science() : science(), e = hasMiss('english') || Math.random() < .3 ? fromBank('english') || english() : english(); if (hasMiss('math') && Math.random() < .6) m = fromBank('math') || m; m.sub = 'math'; s.sub = 'science'; e.sub = 'english'; return Q.shuffle([m, s, e]);
  }
  function oops(g) {
    var list = cases(), i = 0, got = 0, lean = 1, to = 1, at = -99; K.scene(g); K.cur(g); back('Berhenti', function () { K.hub(g); }); S.fx('whoosh', 0, .5);
    function show() {
      stageView(function (L, P0, S0, t) { lean += (to - lean) * .06; var n = 7, k = 0, x = .75, y = .3, c = ['#ff5d73', '#ffd23f', '#4cc9f0', '#22a55a', '#ff9f43', '#c86bfa', '#ffffff']; L.box(P0, 0, .1, .2, 5, .2, 3, S0.frame); for (var j = 0; j < n; j++) { x += lean * .1 * j * .5; L.box(P0, x + Math.sin(t * 2.2 + j * .3) * lean * .03 * j, y + j * .5, .2, .95 - j * .05, .46, .95 - j * .05, c[j], .06, lean * j * .16, 0, -lean * j * .035); } H.vox(L, P0, to < .1 ? '🏆' : '❗', to < .1 ? .75 : x + .2, y + n * .5 + .1 + Math.sin(t * 3) * .08, .2, .6); A.human(L, G(P0, -1.15, .2 + (t - at < 1.6 ? Math.abs(Math.sin(t * 8)) * .35 : 0), .6, .3, 0, 0, 1.25), D.OOPS, t - at < 1.6 ? { l: 2.7, r: 2.7, o: .3, joy: 1, t: t } : { r: 2.4 + Math.sin(t * 9) * .15, l: 2.3, o: -.35, hx: .1 + Math.sin(t * 2) * .08, joy: 0, t: t }); });
    }
    function next() {
      if (i >= list.length) return end(); var c = list[i], p = K.open('sisi', .4), tries = 0, box = el('div', 'soal kertas ' + c.sub), out = el('div', 'umpan'), all = [], w, tr = el('div', 'arti', c.id); show();
      p.appendChild(el('div', 'langkah', list.map(function (_, j) { return '<i class="' + (j < i ? 'sudah' : j === i ? 'kini' : '') + '"></i>'; }).join('') + '<span>Kesalahan ' + (i + 1) + ' dari 3</span>')); box.appendChild(el('span', 'mapel', '🔎 Find the mistake · ' + { math: 'Math', science: 'Science', english: 'English' }[c.sub])); box.appendChild(el('div', 'tanya', c.t + ' <b>' + (c.words ? 'Tap the wrong word.' : 'Tap the wrong one.') + '</b>')); tr.hidden = true; box.appendChild(tr); box.appendChild(row([btn('Arti', function () { tr.hidden = !tr.hidden; }, 'kecil'), btn('🔊', function () { K.say(c.t + ' ' + c.l.join(c.words ? ' ' : '. ')); }, 'kecil')], 'bantu'));
      w = el('div', c.words ? 'kalimat besar-k' : 'pilihan panjang'); c.l.forEach(function (x, j) { var b = btn('<span>' + x + '</span>', function () { tap(j, b); }, c.words ? 'kata' : 'opsi'); all.push(b); w.appendChild(b); }); box.appendChild(w); box.appendChild(out); p.appendChild(box); K.place();
      function tap(j, b) {
        if (j !== c.b) { tries++; b.disabled = true; b.classList.add('hijau'); S.fx('wrong'); out.innerHTML = ''; out.appendChild(el('div', 'catatan', '<b>“That one is right!”</b> kata Oops lega. Yang ini sudah benar, cari yang lain.')); if (tries > 1 && !c.words) out.appendChild(el('div', 'catatan', '💡 ' + (c.f.hint || 'Hitung atau baca lagi pelan-pelan satu per satu.'))); return; }
        all.forEach(function (z) { z.disabled = true; }); b.classList.add('merah'); at = P.st.t; to = Math.max(0, 1 - (i + .5) / 3); S.fx('glint'); out.innerHTML = ''; out.appendChild(el('div', 'catatan benar', '<b>You found it!</b> Sekarang bantu Oops memperbaikinya.')); out.appendChild(btn('🔧 Fix it!', repair, 'utama')); K.place();
      }
      function repair() { var p2 = K.open('sisi', .4); p2.appendChild(el('h1', '', 'Fix it!')); show(); K.ask(p2, c.f, function (t, o) { show(); if (t) { var n = (tries ? 5 : 8) + (t === 1 ? 7 : 3); got += n; save.oops = (save.oops || 0) + 1; to = Math.max(0, 1 - (i + 1) / 3); if (i === 2) to = 0; at = P.st.t; S.fx('right', 0, i); S.fx('hammer', .3); K.earn(n, 'Oops berterima kasih!'); P.C.burst(30, .8, 2.4, 11, 4, '#ffd34d', { g: 5, s: .24, l: .8, k: 3 }); } i++; K.store(); var b = btn(i < 3 ? 'Kesalahan berikutnya' : 'Selesai', next, 'utama'); o.appendChild(b); b.focus({ preventScroll: true }); K.place(); }); K.place(); }
    }
    function end() { to = 0; at = P.st.t + 2; back('Kota', function () { K.town(); }); var p = K.open('sisi'); show(); S.fx('fanfare'); p.appendChild(el('h1', '', 'The tower is straight!')); p.appendChild(el('p', 'besar', '+' + got + ' BP')); p.appendChild(K.en('Thank you! I will check my work next time.', 'Terima kasih! Lain kali aku akan memeriksa pekerjaanku.', 'pesan')); p.appendChild(el('p', '', 'Kesalahan yang sudah kamu temukan: <b>' + (save.oops || 0) + '</b>')); p.appendChild(row([btn('🔧 Bantu lagi', function () { oops(g); }, 'utama'), btn('Lihat bangunan', function () { K.hub(g); }, '')], 'baris bawah')); }
    next();
  }

  /* ================= Discovery Book ================= */
  var TOTAL = Object.keys(D.BUKU).reduce(function (n, k) { return n + D.BUKU[k][1].length; }, 0);
  function open(id) { return Math.min(8, K.G(K.GOALS.filter(function (g) { return g.id === id; })[0]).n + 2); }   // jumlah teka-teki yang boleh dibuka
  function book(id) {
    var B = save.book = save.book || {}, ids = K.GOALS.map(function (g) { return g.id; }), n = Object.keys(B).length; id = id || save.last || ids[0]; var c = D.BUKU[id], can = open(id), p; back('Kota', function () { K.town(); }); p = K.open('sisi'); p.appendChild(el('h1', '', 'Discovery Book')); p.appendChild(K.meter(n, TOTAL, n + ' dari ' + TOTAL + ' penemuan'));
    var l = c[1].filter(function (_, i) { return B[id + i]; }); stageView(function (L, P0, S0, t) { L.box(P0, 0, .3, 0, 5, .5, 3, S0.wood); var m = l.length ? l : [['❓']]; m.forEach(function (x, i) { var a = i / m.length * 6.283 + t * .35, r = m.length > 1 ? 1.75 : 0; H.vox(L, P0, x[0], Math.sin(a) * r, .7 + Math.sin(t * 2 + i) * .1, Math.cos(a) * r * .8, m.length > 1 ? 1.05 : 2.2, 1, Math.sin(t + i) * .4); }); });
    var ch = el('div', 'chips'); K.GOALS.forEach(function (g) { var b = btn(g.icon + ' ' + D.BUKU[g.id][0], function () { book(g.id); }, 'chip'); b.setAttribute('aria-pressed', g.id === id); ch.appendChild(b); }); p.appendChild(ch);
    var w = el('div', 'buku'); c[1].forEach(function (x, i) { var has = B[id + i], ok = i < can, b = btn('<span>' + (has ? x[0] : ok ? '❓' : '🔒') + '</span>' + (has ? x[1] : ok ? 'Riddle' : 'Tahap ' + (i - 1)), function () { if (has) entry(id, i); else if (ok) riddle(id, i); else K.toast('Teka-teki ini terbuka setelah tahap ' + (i - 1) + ' ' + K.GOALS.filter(function (g) { return g.id === id; })[0].name + ' selesai dibangun.'); }, 'temuan' + (has ? ' punya' : ok ? ' siap' : '')); w.appendChild(b); }); p.appendChild(w); p.appendChild(el('p', 'kecilan', 'Jawab teka-tekinya untuk membuka halaman. Teka-teki baru muncul setiap satu tahap bangunan selesai.'));
  }
  function pedestal(e, hide) { stageView(function (L, P0, S0, t) { L.box(P0, 0, .3, 0, 3, .5, 2.4, S0.frame); L.box(P0, 0, .58, 0, 2.7, .1, 2.1, S0.trim, S0.glow); H.vox(L, P0, hide ? '❓' : e, 0, .85 + Math.sin(t * 2) * .1, 0, 2.5, 1, hide ? Math.sin(t) * .5 : Math.sin(t * .8) * .8); }); }
  function riddle(id, i) {
    var x = D.BUKU[id][1][i], wrong = Q.shuffle(D.BUKU[id][1].filter(function (y) { return y !== x; })).slice(0, 3).map(function (y) { return y[1]; }), p; K.cur(null); back('Buku', function () { book(id); }); p = K.open('sisi', .5); pedestal(x[0], true); p.appendChild(el('h1', '', 'Who am I?'));
    var q = Object.assign(Q.m('e', x[2], x[3] + ' Siapakah aku?', [x[1]].concat(wrong), 'Kata ini diawali huruf <b>' + x[1][0] + '</b> dan panjangnya ' + x[1].replace(/ /g, '').length + ' huruf.', x[5]), { _sub: 'english', _themed: 1, _topic: Q.ID, _key: 'buku-' + id + i }); K.say(x[2]);
    K.ask(p, q, function (t, out) { if (t) { save.book[id + i] = 1; K.store(); K.earn(t === 1 ? 10 : 5, 'penemuan baru!'); S.fx('epic'); P.C.burst(70, 0, 2.2, 11, 5, '#ffd34d', { s: .3, l: 1, k: 3, g: 3 }); pedestal(x[0]); out.appendChild(btn('📖 Buka halamannya', function () { entry(id, i); }, 'utama')); } else { pedestal(x[0], true); out.appendChild(btn('Coba teka-teki lain', function () { book(id); }, 'utama')); } K.place(); }); pedestal(x[0], true); K.place();
  }
  function entry(id, i) {
    var x = D.BUKU[id][1][i], c = D.BUKU[id][1], all = c.every(function (_, j) { return save.book[id + j]; }), p; back('Buku', function () { book(id); }); p = K.open('sisi', .6); pedestal(x[0]); p.appendChild(el('h1', '', x[0] + ' ' + x[1])); p.appendChild(K.en(x[4], x[5], 'pesan besar-t')); K.say(x[1] + '. ' + x[4]);
    save.book_ok = save.book_ok || {}; if (all && !save.book_ok[id]) { save.book_ok[id] = 1; K.store(); setTimeout(function () { K.earn(50, 'bab ' + D.BUKU[id][0] + ' lengkap!'); S.fx('fanfare'); }, 700); p.appendChild(el('p', 'catatan benar', '🏅 Bab <b>' + D.BUKU[id][0] + '</b> lengkap! Bonus 50 BP.')); }
    p.appendChild(row([btn('Kembali ke buku', function () { book(id); }, 'utama')], 'baris bawah'));
  }

  /* ================= My Creation ================= */
  function clean(s) { return s.toUpperCase().replace(/[^A-Z0-9! ]/g, '').replace(/\s+/g, ' ').replace(/^ /, '').slice(0, 14); }
  function creation(g) {
    var o = K.G(g), p; back('Kembali', function () { K.hub(g); }); K.scene(g); p = K.open('sisi'); p.appendChild(el('h1', '', 'My Creation')); p.appendChild(el('p', '', 'Ini milikmu. Beri nama dalam bahasa Inggris dan pilih warnanya.'));
    var f = el('label', 'isian', 'Nama bangunan (paling banyak 14 huruf)'), inp = el('input'); inp.value = o.name || ''; inp.maxLength = 14; inp.placeholder = g.tag; inp.autocomplete = 'off'; inp.spellcheck = false; inp.addEventListener('input', function () { var v = clean(inp.value); if (inp.value !== v) inp.value = v; o.name = v.trim(); K.mine(); K.store(); }); f.appendChild(inp); p.appendChild(f);
    var ide = el('div', 'chips'); ({ aquarium: ['OCEAN WORLD', 'HAPPY FISH', 'BLUE WONDER'], clinic: ['HAPPY PETS', 'KIND CLINIC', 'PAWS AND CARE'], space: ['STAR BASE', 'MOON HOTEL', 'GALAXY HOME'], cafe: ['SWEET DREAMS', 'CHOCO PALACE', 'YUMMY PLACE'], eco: ['GREEN HOME', 'EARTH HOUSE', 'SUNNY GARDEN'] }[g.id] || []).forEach(function (t) { ide.appendChild(btn(t, function () { inp.value = t; o.name = t; K.mine(); K.store(); S.fx('slam', 0, 3); }, 'chip')); }); p.appendChild(ide);
    var fs = el('fieldset', '', '<legend>Warna papan dan pinggiran</legend>'), w = el('div', 'warna'); ['', 'merah', 'jingga', 'kuning', 'hijau', 'biru', 'ungu', 'pink', 'putih'].forEach(function (c) { var b = el('button', 'bulat' + (c ? '' : ' hapus'), c ? '' : '↺'); b.type = 'button'; if (c) b.style.background = COL[c][1]; b.setAttribute('aria-label', c ? COL[c][0] : 'Warna asli'); b.setAttribute('aria-pressed', (o.col || '') === c); b.addEventListener('click', function () { o.col = c; K.mine(); K.store(); S.fx('brick', 0, 4); [].forEach.call(w.children, function (z) { z.setAttribute('aria-pressed', z === b); }); }); w.appendChild(b); }); fs.appendChild(w); p.appendChild(fs);
    if (o.n < 6) p.appendChild(el('p', 'kecilan', 'Papan nama muncul saat Grand Opening.')); p.appendChild(row([btn('💌 Buat kartu pos', function () { postcard(g); }, 'utama'), btn('Selesai', function () { K.hub(g); }, '')], 'baris bawah'));
  }
  var MSG = function (n) { return ['I built ' + n + ' with maths, science and English!', 'Come and visit ' + n + ' with me!', 'This is my favourite place in Dream Town.', 'Mum and Dad, look what I can build!']; };
  function postcard(g) {
    var o = K.G(g), n = title(o.name || g.name), msg = MSG(n), sel = 0, own = '', shot = null, p; back('Kembali', function () { creation(g); }); K.scene(g); P.hero(P.st.hero.x, P.st.hero.z, P.st.hero.ry, 'cheer'); snap();
    p = K.open('sisi'); p.appendChild(el('h1', '', 'Kartu pos')); var cv = el('canvas', 'kartupos'); cv.width = 1200; cv.height = 800; p.appendChild(cv); p.appendChild(row([btn('📸 Foto ulang', function () { snap(); P.C.flash(.4); S.fx('snip'); draw(); }, 'kecil')], 'baris')); p.appendChild(el('p', 'kecilan', 'Geser dunia 3D untuk mencari sudut yang bagus, lalu foto ulang.'));
    p.appendChild(el('h2', '', 'Pesanmu')); var w = el('div', 'pesan-p'); msg.concat('✍️ Tulis sendiri').forEach(function (m, i) { var b = btn(m, function () { sel = i; inp.hidden = i !== 4; if (i === 4) inp.focus(); else K.say(m); mark(); draw(); }, 'barang'); w.appendChild(b); }); p.appendChild(w); var inp = el('input'); inp.maxLength = 70; inp.placeholder = 'Write in English…'; inp.hidden = true; inp.setAttribute('aria-label', 'Pesan sendiri'); inp.addEventListener('input', function () { own = inp.value; draw(); }); p.appendChild(inp);
    function mark() { [].forEach.call(w.children, function (b, i) { b.setAttribute('aria-pressed', i === sel); }); }
    p.appendChild(row([btn('💾 Simpan gambar', function () { out(false); }, 'utama'), window.File && navigator.canShare && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] }) ? btn('📤 Bagikan', function () { out(true); }, '') : null], 'baris bawah')); mark(); draw();
    function snap() { var c = P.photo(), W = c.width, H1 = c.height, r = 1200 / 610, cw = Math.min(W, H1 * r), ch = cw / r; shot = shot || document.createElement('canvas'); shot.width = 1200; shot.height = 610; shot.getContext('2d').drawImage(c, (W - cw) / 2, (H1 - ch) * .42, cw, ch, 0, 0, 1200, 610); }
    function draw() {
      var k = cv.getContext('2d'), c = COL[o.col] || ['', '#ffc629', '#0b2447'], t = sel < 4 ? msg[sel] : own || '…', who = (K.hero().name || 'Builder').trim(), F = '"Arial Black","Segoe UI Black",sans-serif', s = 74; k.fillStyle = '#fffdf7'; k.fillRect(0, 0, 1200, 800); k.save(); round(k, 28, 28, 1144, 560, 22); k.clip(); k.drawImage(shot, 28, 14, 1144, 582); var g1 = k.createLinearGradient(0, 380, 0, 588); g1.addColorStop(0, 'rgba(6,19,41,0)'); g1.addColorStop(1, 'rgba(6,19,41,.82)'); k.fillStyle = g1; k.fillRect(28, 380, 1144, 208); k.restore();
      k.fillStyle = '#fff'; k.textBaseline = 'alphabetic'; k.font = '900 ' + s + 'px ' + F; while (k.measureText(n.toUpperCase()).width > 1070 && s > 30) { s -= 4; k.font = '900 ' + s + 'px ' + F; } k.fillText(n.toUpperCase(), 62, 556);
      k.save(); k.translate(1066, 116); k.rotate(.06); k.fillStyle = '#fff'; k.fillRect(-72, -74, 144, 148); k.fillStyle = c[2]; k.fillRect(-60, -62, 120, 124); k.font = '74px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(g.icon, 0, 4); k.restore(); k.textAlign = 'left'; k.textBaseline = 'alphabetic';
      k.fillStyle = '#0b2447'; k.font = '600 40px "Segoe UI",system-ui,sans-serif'; var ln = wrap(k, t, 1100); ln.slice(0, 2).forEach(function (x, i) { k.fillText(x, 50, (ln.length > 1 ? 640 : 662) + i * 48); }); k.fillStyle = '#46597a'; k.font = '600 27px "Segoe UI",system-ui,sans-serif'; k.fillText('Built by ' + who + '  ·  ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 50, 758); k.textAlign = 'right'; k.fillText('Dream Builders', 1150, 758); k.textAlign = 'left'; k.fillStyle = c[1]; k.fillRect(28, 594, 1144, 8);
    }
    function out(share) { cv.toBlob(function (b) { var name = n.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png'; save.cards = (save.cards || 0) + 1; if (save.cards === 1) K.earn(20, 'kartu pos pertama!'); else K.store(); if (share) { navigator.share({ files: [new File([b], name, { type: 'image/png' })] }).catch(function () { /* dibatalkan */ }); return; } var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 9000); S.fx('fanfare'); K.toast('Kartu pos disimpan ke perangkat ini.'); }, 'image/png'); }
  }
  function title(s) { return s === s.toUpperCase() ? s.toLowerCase().replace(/(^|\s)\S/g, function (c) { return c.toUpperCase(); }) : s; }
  function round(k, x, y, w, h, r) { k.beginPath(); k.moveTo(x + r, y); k.arcTo(x + w, y, x + w, y + h, r); k.arcTo(x + w, y + h, x, y + h, r); k.arcTo(x, y + h, x, y, r); k.arcTo(x, y, x + w, y, r); k.closePath(); }
  function wrap(k, t, w) { var l = [], c = ''; t.split(' ').forEach(function (x) { if (c && k.measureText(c + ' ' + x).width > w) { l.push(c); c = x; } else c = c ? c + ' ' + x : x; }); l.push(c); return l; }

  window.DBKota = { init: init, COL: COL, today: today, folk: folk, visitors: visitors, visit: visit, oops: oops, cases: cases, book: book, riddle: riddle, entry: entry, creation: creation, postcard: postcard, total: TOTAL };
})();
