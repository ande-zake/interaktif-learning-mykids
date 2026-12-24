/*
 * DREAM BUILDERS · PENGHUBUNG SOAL (Math + Science + English)
 * Math dibaca lewat PASoal (semua bank Math, termasuk soal acak). Science dan English dibaca dari daftar BANK di bawah.
 * Soal bertema ditulis di file goal masing-masing: goal.stages[k].soal = [soal tetap | fungsi yang membuat soal baru].
 *   DBSoal.load(selesai)                    memuat semua bank
 *   DBSoal.round(save, goal, tahap, n)      n soal untuk satu Job: tiga pelajaran seimbang, sebagian bertema, yang pernah salah lebih sering
 *   DBSoal.m(sub, q, qId, [benar, salah...], hint, explain, lain)   pembuat soal pilihan ganda
 *   DBSoal.n(sub, q, qId, jawaban, hint, explain, lain)             pembuat soal isian
 *   DBSoal.note(q, benar)                   mencatat soal yang sering salah (daftar yang sama dengan halaman Latihan)
 */
(function () {
  'use strict';
  var P = window.TamanProgress, VER = (document.currentScript.src.match(/\?.*$/) || [''])[0], SRC = { math: [], science: [], english: [] }, bad = [], ID = 'dream/dream-builders';
  // Science dan English: tambahkan file bank baru di sini kalau ada bahasan baru. Soal acak (tpl) dicatat per jenisnya.
  var BANK = ['science/living-things.data.js', 'science/living-things.id.js', 'science/energy.data.js', 'science/energy.id.js', 'science/materials.data.js', 'science/materials.id.js', 'science/worksheet-2.js', 'science/bank-extra.js',
    'shared/english-widgets.js', 'english/u1-grammar.data.js', 'english/u2-grammar.data.js', 'english/u3-grammar.data.js', 'english/u4-grammar.data.js', 'english/u5-grammar.data.js', 'english/vocabulary.data.js', 'english/reading.data.js', 'english/listening.data.js', 'english/writing.data.js', 'english/bank-extra.js', 'shared/grammar-widgets.js', 'english/basic.gen.js'];

  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[ri(0, a.length - 1)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = ri(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function load(done) {
    PASoal.load(function () {
      PASoal.list.forEach(function (isl) { isl.src.forEach(function (s) { SRC.math.push({ key: s.key, topic: s.topic, lv: s.q ? s.q.level : 2, q: s.q, src: s }); }); });
      (function step(i) {
        if (i >= BANK.length) { build(); return done(); }
        var s = document.createElement('script'); s.src = '../' + BANK[i] + VER; s.onload = function () { step(i + 1); }; s.onerror = function () { bad.push({ id: BANK[i], why: 'file tidak ditemukan' }); step(i + 1); }; document.head.appendChild(s);
      })(0);
    });
  }
  function build() {
    var QB = window.TOPIC_QUESTIONS || {};
    Object.keys(QB).forEach(function (t) {
      var sub = t.split('/')[0]; if (sub === 'math' || !SRC[sub]) return;
      QB[t].forEach(function (q) { var why = PASoal.check(q); if (why) { if (why !== 'essay') bad.push({ id: q.id, why: why }); return; } SRC[sub].push({ key: q.tpl || q.id, topic: t, lv: q.level || 2, q: q }); });
    });
  }

  /* ---------- pembuat soal bertema ---------- */
  function m(sub, q, qId, o, hint, explain, more) { return Object.assign({ sub: sub, type: 'mcq', q: q, qId: qId, options: o.map(String), answer: String(o[0]), hint: hint, explain: explain }, more || {}); }
  function n(sub, q, qId, a, hint, explain, more) { return Object.assign({ sub: sub, type: 'short', q: q, qId: qId, answer: Array.isArray(a) ? a.map(String) : String(a), hint: hint, explain: explain }, more || {}); }
  // pilihan angka: benar + pengecoh yang berbeda semua
  function near(a, list) { var o = [a]; list.concat([a + 10, a + 2, a - 1, a + 5, a + 1, a * 2, a + 20]).forEach(function (x) { if (o.length < 4 && x > 0 && o.indexOf(x) < 0) o.push(x); }); return o; }
  function themed(goal, k, i) { var s = goal.stages[k].soal[i], q = Object.assign({}, typeof s === 'function' ? s() : s); q._themed = 1; q._sub = { m: 'math', s: 'science', e: 'english' }[q.sub] || q.sub; q._key = goal.id + '-' + k + '-' + i; q._topic = ID; q._goal = goal.id; return q; }
  function task(goal, k) { var q = Object.assign({}, goal.stages[k].task()); q._themed = 1; q._sub = { m: 'math', s: 'science', e: 'english' }[q.sub] || q.sub; q._key = goal.id + '-' + k + '-task'; q._topic = ID; q._goal = goal.id; return q; }

  /* ---------- satu putaran Job ---------- */
  function wrongOf(t) { return P.getData(t).wrong || []; }
  function bank(save, sub, goal, used) {
    var seen = save.seen[sub] = save.seen[sub] || [], miss = {}, done = {}, sum = 0, w;
    w = SRC[sub].map(function (s) {
      if (used[s.key]) return 0; if (!done[s.topic]) { done[s.topic] = 1; wrongOf(s.topic).forEach(function (k) { miss[s.topic + k] = 1; }); }
      var x = s.q ? 1 : 2; if (miss[s.topic + s.key]) x *= 6; if (seen.indexOf(s.key) >= 0) x *= .15; if ((goal.topics || []).indexOf(s.topic) >= 0) x *= 3; if (s.lv === 3) x *= .6; if (s.q && s.q.passage) x *= .6; sum += x; return x;
    });
    if (!sum) return null; var r = Math.random() * sum, i = 0; while (i < w.length - 1 && (r -= w[i]) > 0) i++; while (!w[i]) i = (i + 1) % w.length;
    var s = SRC[sub][i], q = s.src ? PASoal.sample(s.src) : Object.assign({}, s.q); q._sub = sub; q._key = s.key; q._topic = s.topic; q._old = !!miss[s.topic + s.key]; used[s.key] = 1; seen.push(s.key); if (seen.length > 40) seen.shift(); return q;
  }
  function round(save, goal, k, n) {
    var used = {}, res = [], seen = save.seen.tema = save.seen.tema || [], subs = [], order = ['math', 'science', 'english'], i;
    // pelajaran yang paling sedikit dikerjakan didahulukan, jadi ketiganya tetap seimbang
    var cnt = { math: 0, science: 0, english: 0 }; (save.hist || []).slice(-60).forEach(function (h) { cnt[h[0]]++; }); order.sort(function (a, b) { return cnt[a] - cnt[b] || Math.random() - .5; });
    for (i = 0; i < n; i++) subs.push(order[i % 3]);
    subs.forEach(function (sub, i) {
      var q = null, pool = goal.stages[k].soal.map(function (s, j) { return j; }).filter(function (j) { return !used['t' + j]; });
      if (i < 3) { pool = pool.filter(function (j) { return themed(goal, k, j)._sub === sub; }); pool.sort(function (a, b) { return seen.lastIndexOf(goal.id + k + '-' + a) - seen.lastIndexOf(goal.id + k + '-' + b) || Math.random() - .5; }); if (pool.length) { used['t' + pool[0]] = 1; seen.push(goal.id + k + '-' + pool[0]); if (seen.length > 60) seen.shift(); q = themed(goal, k, pool[0]); } }
      res.push(q || bank(save, sub, goal, used) || themed(goal, k, 0));
    });
    return shuffle(res);
  }
  // soal pilihan ganda pendek dari bank; yang pernah salah didahulukan (dipakai Oops, Discovery Book, dan warga)
  function short(sub, n) {
    var miss = {}, done = {}, a = [], b = []; SRC[sub].forEach(function (s) { if (!done[s.topic]) { done[s.topic] = 1; wrongOf(s.topic).forEach(function (k) { miss[s.topic + k] = 1; }); } });
    SRC[sub].forEach(function (s) { var q = s.q; if (!q || q.type !== 'mcq' || q.passage || q.listen || q.visual || q.options.length < 3 || /<svg|<img|above|picture|diagram|table/i.test(q.q + q.options.join('')) || q.q.replace(/<[^>]*>/g, '').length > 120 || q.options.some(function (o) { return o.replace(/<[^>]*>/g, '').length > 34; })) return; (miss[s.topic + s.key] ? a : b).push(s); });
    return shuffle(a).slice(0, n).concat(shuffle(b)).slice(0, n).map(function (s) { var q = Object.assign({}, s.q); q._sub = sub; q._key = s.key; q._topic = s.topic; q._old = !!miss[s.topic + s.key]; return q; });
  }
  function note(q, ok) { if (!q._themed) PASoal.note(q, ok); }

  window.DBSoal = { load: load, round: round, task: task, themed: themed, note: note, short: short, m: m, n: n, near: near, ri: ri, pick: pick, shuffle: shuffle, src: SRC, bad: bad, ID: ID };
})();
