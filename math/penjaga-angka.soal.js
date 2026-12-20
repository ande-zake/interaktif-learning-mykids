/*
 * PENJAGA ANGKA · PENGHUBUNG SOAL
 * Membaca semua bank soal Math yang terdaftar di shared/menu-data.js (TAMAN_MENU.mathIslands) dan memilihkan soal untuk game.
 * Materi baru tidak perlu menyentuh file ini: cukup isi `quiz` di menu-data.js.
 *
 *   PASoal.load(selesai)              memuat semua file bank secara berurutan
 *   PASoal.check(q)                   '' kalau soal sehat, selain itu alasan soal tidak dipakai
 *   PASoal.run(save, pulau, lama)     pemilih soal untuk satu permainan:
 *       .next({type, boss, from})     soal baru · .like(q, type) soal serupa · .kind(type) jenis untuk soal sejenis
 *   PASoal.note(q, benar)             mencatat soal yang sering salah (daftar yang sama dengan halaman Latihan dan Mock Ujian)
 *   PASoal.mix(save, n)              soal Gua: yang pernah salah dulu (paling banyak 6 dari 10), sisanya tersebar di semua pulau
 *   PASoal.each()                     satu soal dari setiap pulau (Naga Kabut)
 *   PASoal.papers()                   [{id, name, floors: [[soal, ...], ...]}] dari EASE_PAPERS (Menara EASE)
 *   PASoal.sample(sumber)             soal contoh baru dari satu sumber (halaman pemeriksa)
 *   PASoal.find(kunci)                contoh soal dari kuncinya, untuk laporan orang tua
 * Setiap soal yang keluar punya: _isl (pulau), _topic (bank), _key (jenis soal acak, atau id soal tetap)
 */
(function () {
  'use strict';
  var MENU = window.TAMAN_MENU, P = window.TamanProgress, LIST = MENU.mathIslands, BY = {}, serial = 0, bad = [], VER = (document.currentScript.src.match(/\?.*$/) || [''])[0];   // penanda versi ikut dari halaman, supaya bank soal lama di cache tidak terpakai

  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function norm(s) { return window.TamanTopic.norm(s); }

  /* ---------- memuat bank ---------- */
  function load(done) {
    var math = MENU.subjects.filter(function (s) { return s.id === 'math'; })[0], files = LIST.reduce(function (a, x) { return a.concat(x.files); }, []).concat(math.quizExtras || []);
    (function step(i) {
      if (i >= files.length) { build(); return done(); }
      var s = document.createElement('script'); s.src = '../' + files[i] + VER;
      s.onload = function () { step(i + 1); };
      s.onerror = function () { bad.push({ id: files[i], why: 'file tidak ditemukan' }); step(i + 1); };   // satu file rusak tidak menghentikan game
      document.head.appendChild(s);
    })(0);
  }

  /* ---------- pemeriksa soal ---------- */
  function right(q) { for (var i = 0; i < q.options.length; i++) if (norm(q.options[i]) === norm(q.answer)) return i; return -1; }
  function accepted(q) { return (Array.isArray(q.answer) ? q.answer : [q.answer]).concat(q.answerId || []).map(norm); }
  function isNum(a) { return /^[\d\s.,:\/\-%]+( ?[ap]\.?m\.?)?$/.test(a); }
  function check(q) {
    if (!q.q) return 'teks soal kosong';
    if (q.type === 'mcq') {
      if (!Array.isArray(q.options) || q.options.length < 2) return 'pilihan kurang dari 2';
      var seen = {}; for (var i = 0; i < q.options.length; i++) { var k = norm(q.options[i]) || q.options[i]; if (/<svg|<img/.test(q.options[i])) k = q.options[i]; if (seen[k]) return 'ada pilihan kembar'; seen[k] = 1; }
      if (right(q) < 0) return 'jawaban tidak ada di pilihan';
      if (q.optionsId && q.optionsId.length !== q.options.length) return 'jumlah terjemahan pilihan tidak sama';
    } else if (q.type === 'short') {
      if (!accepted(q)[0]) return 'jawaban isian kosong';
    } else return q.type === 'essay' ? 'essay' : 'jenis soal tidak dikenal';
    if (q.help && !window.TamanWidgets.has(q.help.widget)) return 'ilustrasi "' + q.help.widget + '" tidak ada';
    return '';
  }

  /* ---------- sumber soal: soal tetap satu per satu, soal acak satu per jenis ---------- */
  function build() {
    var QB = window.TOPIC_QUESTIONS || {}, MK = window.TOPIC_MAKERS || {};
    LIST.forEach(function (isl) {
      var src = [], chars = {};
      isl.pages.forEach(function (m) {
        var seenTpl = {};
        (QB[m.id] || []).forEach(function (q) {
          var why = check(q);
          if (why) { if (why !== 'essay') bad.push({ id: q.id, why: why }); return; }
          if (q.type === 'short') accepted(q).forEach(function (a) { if (isNum(a)) a.replace(/[^\d\s]/g, function (c) { chars[c] = 1; return c; }); });
          if (!q.tpl) { src.push({ key: q.id, topic: m.id, type: q.type, q: q }); return; }
          var s = seenTpl[q.tpl + q.type];
          if (!s) { s = seenTpl[q.tpl + q.type] = { key: q.tpl, topic: m.id, type: q.type, stock: [], make: (MK[m.id] || {})[q.tpl] }; src.push(s); }
          s.stock.push(q);
        });
      });
      src.forEach(function (s) { s.isl = isl.id; });
      isl.src = src; isl.chars = chars; BY[isl.id] = isl;
    });
    MENU.mathIslands = LIST = LIST.filter(function (isl) {   // pulau tanpa soal tidak ditampilkan
      if (isl.src.length) return true; bad.push({ id: isl.id, why: 'tidak ada soal yang bisa dipakai' }); return false;
    });
  }

  function fresh(s) {   // satu soal dari sebuah sumber; soal acak dibuat baru supaya angkanya tidak habis
    if (s.q) return s.q;
    for (var t = 0; s.make && t < 14; t++) {
      var q = s.make(ri(0, 5)); if (!q || q.type !== s.type) continue;
      q.id = s.key + '-pa' + (++serial); q.tpl = s.key; q.level = q.level || 2;
      if (!check(q)) return q;
    }
    return s.stock[ri(0, s.stock.length - 1)];
  }
  function out(s, isl) { var q = Object.assign({}, fresh(s)); q._isl = isl.id; q._topic = s.topic; q._key = s.key; return q; }
  function wrongOf(topic) { return P.getData(topic).wrong || []; }

  /* ---------- pemilih soal untuk satu permainan ---------- */
  function run(save, isl, older) {
    var used = {}, count = {}, seen = save.seen = save.seen || {};
    function text(q) { return q.q + (q.visual || '') + (q.options ? q.options.slice().sort().join() : ''); }
    function take(list, where, o) {
      var last = seen[where.id] || [], miss = {}, sum = 0, w;
      where.pages.forEach(function (m) { wrongOf(m.id).forEach(function (k) { miss[k] = 1; }); });
      w = list.map(function (s) {
        var x = s.q ? 1 : 2.2, lv = s.q ? s.q.level : 2;
        if (s.q && used[text(s.q)]) return 0;
        if (miss[s.key]) x *= 6;                              // pernah salah: lebih sering muncul
        if (last.indexOf(s.key) >= 0) x *= 0.25;              // baru saja keluar
        if (count[s.key]) x *= s.q ? 0 : 0.12;
        if (o.boss ? lv === 1 : lv === 3) x *= 0.4;
        return x;
      });
      w.forEach(function (x) { sum += x; });
      if (!sum) return null;
      var r = Math.random() * sum, i = 0; while (i < w.length - 1 && (r -= w[i]) > 0) i++;
      while (!w[i]) i = (i + 1) % w.length;
      for (var t = 0; t < 12; t++) { var q = out(list[i], where); if (!used[text(q)]) return q; if (q.id && list[i].q) break; }
      return q;
    }
    function use(q) {
      used[text(q)] = 1; count[q._key] = (count[q._key] || 0) + 1;
      var s = seen[q._isl] = (seen[q._isl] || []).filter(function (k) { return k !== q._key; }); s.push(q._key); if (s.length > 14) s.shift();
      return q;
    }
    function of(where, type) { return where.src.filter(function (s) { return !type || s.type === type; }); }
    return {
      next: function (o) {   // o = {type, boss, mix}: mix = ambil dari pulau yang sudah pernah dimainkan
        var where = o.mix && older.length ? older[ri(0, older.length - 1)] : isl, q = take(of(where, o.type), where, o) || take(of(isl, o.type), isl, o) || take(isl.src, isl, o);
        if (!q) { used = {}; count = {}; q = take(isl.src, isl, o); }
        return use(q);
      },
      like: function (q, type) {   // serupa: jenis yang sama → ilustrasi yang sama → materi yang sama
        var where = BY[q._isl] || isl, all = of(where, type), same = all.filter(function (s) { return s.key === q._key && !s.q; });
        if (!same.length && q.help) same = all.filter(function (s) { return s.q && s.topic === q._topic && s.q.help && s.q.help.widget === q.help.widget && !used[text(s.q)]; });
        if (!same.length) same = all.filter(function (s) { return s.topic === q._topic; });
        return use(take(same, where, {}) || take(all, where, {}) || Object.assign({}, q));
      },
      kind: function () {   // Jembatan: satu jenis untuk tiga soal, utamakan yang pernah salah
        var list = isl.src.filter(function (s) { return !s.q; }); if (!list.length) return null;
        var q = take(list, isl, {}); return list.filter(function (s) { return s.key === q._key; })[0];
      },
      from: function (s) { for (var t = 0, q; t < 12; t++) { q = out(s, isl); if (!used[text(q)]) break; } return use(q); }
    };
  }

  /* ---------- tempat khusus ---------- */
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = ri(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function weak(save, isl) { var h = (save.hist || []).filter(function (x) { return x[0] === isl.id; }).slice(-16); return h.length < 4 ? 0.3 : h.filter(function (x) { return !x[1]; }).length / h.length; }
  function one(isl, taken, min) {   // satu sumber acak dari sebuah pulau, hindari yang sudah dipakai dan yang terlalu mudah
    var l = isl.src.filter(function (s) { return !taken[s.key]; }), m = l.filter(function (s) { return !s.q || s.q.level >= (min || 1); }); l = m.length ? m : l.length ? l : isl.src;
    var s = l[ri(0, l.length - 1)]; taken[s.key] = 1; return out(s, isl);
  }
  function mix(save, n) {
    var taken = {}, res = [], old = [];
    LIST.forEach(function (isl) { isl.pages.forEach(function (m) { var w = wrongOf(m.id); isl.src.forEach(function (s) { if (s.topic === m.id && w.indexOf(s.key) >= 0) old.push(s); }); }); });
    shuffle(old).sort(function (a, b) { return (save.errs[b.key] || 0) - (save.errs[a.key] || 0); });
    old.slice(0, Math.round(n * 0.6)).forEach(function (s) { taken[s.key] = 1; var q = out(s, BY[s.isl]); q._old = true; res.push(q); });
    var order = shuffle(LIST.slice()).sort(function (a, b) { return weak(save, b) - weak(save, a); });   // pulau yang lemah dulu
    for (var i = 0; res.length < n; i++) res.push(one(order[i % order.length], taken, 2));
    return shuffle(res);
  }
  function each() { var t = {}; return LIST.map(function (isl) { return one(isl, t, 2); }); }
  function islOf(topic) { return LIST.filter(function (x) { return x.pages.some(function (m) { return m.id === topic; }); })[0]; }
  function papers() {   // ujian asli dibagi per lantai 5 soal; ujian baru di EASE_PAPERS ikut otomatis
    var E = window.EASE_PAPERS || {};
    return Object.keys(E).filter(function (k) { return /^math-/.test(k); }).sort().map(function (k) {
      var y = k.match(/(\d\d)(\d\d)$/), l = E[k].filter(function (it) { return islOf(it.topic) && !check(it.q); }).map(function (it) { return Object.assign({}, it.q, { _isl: islOf(it.topic).id, _topic: it.topic, _key: it.q.id }); }), f = [];
      for (var i = 0; i < l.length; i += 5) f.push(l.slice(i, i + 5));
      if (f.length > 1 && f[f.length - 1].length < 3) f[f.length - 2] = f[f.length - 2].concat(f.pop());
      return { id: k, name: y ? 'EASE 20' + y[1] + '/20' + y[2] : k, floors: f };
    }).filter(function (p) { return p.floors.length; });
  }

  function note(q, ok) {
    var d = P.getData(q._topic), w = (d.wrong || []).slice(), at = w.indexOf(q._key);
    if (ok === (at < 0)) return;   // tidak ada yang berubah
    if (ok) w.splice(at, 1); else w.push(q._key);
    P.setData(q._topic, Object.assign({}, d, { wrong: w }));
  }
  function find(key) {
    var r = null;
    LIST.some(function (isl) { return isl.src.some(function (s) { if (s.key === key) r = { isl: isl, q: s.q || s.stock[0] }; return r; }); });
    return r;
  }
  function wrongCount(isl) { return isl.pages.reduce(function (n, m) { return n + wrongOf(m.id).length; }, 0); }

  window.PASoal = { load: load, check: check, run: run, note: note, find: find, right: right, accepted: accepted, isNum: isNum, wrongCount: wrongCount, mix: mix, each: each, papers: papers, sample: function (s) { return out(s, BY[s.isl]); }, bad: bad, get list() { return LIST; }, by: BY };
})();
