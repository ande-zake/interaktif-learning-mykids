/*
 * DREAM BUILDERS · HANDS-ON BUILD (kegiatan tangan)
 * Anak mengerjakan sesuatu dengan jarinya, dan benda 3D di sampingnya ikut bergerak. Salah = akibat yang lucu, lalu boleh mencoba lagi. Tidak ada poin yang hilang.
 *   DBTangan.play(tempat, kegiatan, kit, selesai)   selesai(percobaan ke-, kotak umpan); 0 = dibantu "Lihat caranya"
 *   DBTangan.make(goalId, tahap 0..5)               kegiatan untuk satu tahap (angkanya berganti setiap kali)
 *   DBTangan.any(sub, goalId, ingatan)              kegiatan acak untuk Job, dari pelajaran yang diminta
 *   DBTangan.vox(L, P, emoji, x, y, z, ukuran)      emoji menjadi patung balok
 * Satu kegiatan: {type, sub, q, id (terjemahan), hint, why, ...}. Jenisnya: pour, sort, chain, cut, plot, sentence, clock, lab, weigh, mirror, route, bars.
 * Isi kegiatan ada di dream/tangan.isi.js. Setiap jenis mengembalikan {draw(L, Q, P, S0, t), check(cb(benar, pesan)), solve()}.
 */
(function () {
  'use strict';
  var A = window.DBAlat, P = window.DBPanggung, S = window.DBSuara, Q = window.DBSoal, G = A.G, cl = A.cl, ri = Q.ri, shuffle = Q.shuffle, TYPE = {}, NAMES = { math: 'Math', science: 'Science', english: 'English' };

  /* ---------- emoji menjadi balok ---------- */
  var VX = {}, N = 14;
  function voxOf(ch) {
    if (VX[ch]) return VX[ch]; var c = document.createElement('canvas'), s = document.createElement('canvas'), x, y, i, r = [], k; c.width = c.height = 84; s.width = s.height = N; k = c.getContext('2d', { willReadFrequently: true }); k.font = '64px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(ch, 42, 46);
    var im = k.getImageData(0, 0, 84, 84).data, x0 = 84, x1 = 0, y0 = 84, y1 = 0; for (y = 0; y < 84; y++) for (x = 0; x < 84; x++) if (im[(y * 84 + x) * 4 + 3] > 60) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 <= x0) return (VX[ch] = []); var z = Math.max(x1 - x0, y1 - y0) + 2, q = s.getContext('2d', { willReadFrequently: true }); q.imageSmoothingQuality = 'high'; q.drawImage(c, (x0 + x1 - z) / 2, y1 + 1 - z, z, z, 0, 0, N, N); im = q.getImageData(0, 0, N, N).data;
    function hex(i) { return '#' + [0, 1, 2].map(function (n) { return ('0' + Math.min(255, Math.round(im[i + n] / 17) * 17).toString(16)).slice(-2); }).join(''); }
    for (y = 0; y < N; y++) for (x = 0; x < N;) { i = (y * N + x) * 4; if (im[i + 3] < 110) { x++; continue; } var a = x, h = hex(i), b = [im[i], im[i + 1], im[i + 2]]; x++; while (x < N) { i = (y * N + x) * 4; if (im[i + 3] < 110 || Math.abs(im[i] - b[0]) + Math.abs(im[i + 1] - b[1]) + Math.abs(im[i + 2] - b[2]) > 42) break; x++; } r.push([(a + x) / 2 - N / 2, N - y - .5, x - a, h]); }
    return (VX[ch] = r);
  }
  // berdiri di atas y; sy = gepeng, ry = putar, e = nyala
  function vox(L, P0, ch, x, y, z, size, sy, ry, e) { var u = size / N, g = G(P0, x, y, z, ry || 0); sy = sy == null ? 1 : sy; voxOf(ch).forEach(function (b) { L.box(g, b[0] * u, b[1] * u * sy, 0, b[2] * u, u * sy, u * 3, b[3], e == null ? .12 : e); }); }

  /* ---------- alat gambar ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function svg(w, h, cls) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('class', cls || ''); s.style.maxWidth = w * 1.25 + 'px'; return s; }
  function grab(s, w, fn) {   // sentuhan pada gambar: fn(x, y, 'd' | 'm' | 'u')
    var on = false; function at(e, k) { var r = s.getBoundingClientRect(); fn((e.clientX - r.left) / r.width * w, (e.clientY - r.top) / r.width * w, k); }
    s.addEventListener('pointerdown', function (e) { if (s.classList.contains('mati')) return; on = true; try { s.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } at(e, 'd'); }); s.addEventListener('pointermove', function (e) { if (on) at(e, 'm'); }); ['pointerup', 'pointercancel'].forEach(function (n) { s.addEventListener(n, function (e) { if (on) { on = false; at(e, 'u'); } }); });
  }
  function T(x, y, t, a) { return '<text x="' + x + '" y="' + y + '" ' + (a || 'text-anchor="middle"') + '>' + t + '</text>'; }
  function fr(a, b) { return '<span class="pecah"><i>' + a + '</i><u>/</u><i>' + b + '</i></span>'; }
  function table(L, P0, S0) { L.box(P0, 0, .32, 0, 5, .6, 3.4, S0.base2); L.box(P0, 0, .66, 0, 5.2, .12, 3.6, S0.wood); L.box(P0, 0, .56, 0, 5.3, .08, 3.7, S0.trim, S0.glow); }
  var TOP = .73;

  /* ================= satu kegiatan ================= */
  function play(host, a, K, done) {
    var el = K.el, btn = K.btn, tries = 0, over = false, busy = false, box = el('div', 'soal kertas ' + a.sub), tools = el('div', 'bantu'), zone = el('div', 'tangan t-' + a.type), out = el('div', 'umpan'), tr = el('div', 'arti', a.id), M; out.setAttribute('aria-live', 'polite');
    box.appendChild(el('span', 'mapel', '🛠️ Hands-on · ' + NAMES[a.sub])); box.appendChild(el('div', 'tanya', a.q)); tr.hidden = true; box.appendChild(tr);
    tools.appendChild(btn('Arti', function (b) { tr.hidden = !tr.hidden; b.setAttribute('aria-pressed', !tr.hidden); }, 'kecil')); tools.appendChild(btn('🔊', function () { K.say(a.say || a.q); }, 'kecil')); tools.lastChild.setAttribute('aria-label', 'Bacakan soal');
    tools.appendChild(btn('💡 Petunjuk', function (b) { b.disabled = true; out.appendChild(el('div', 'catatan', a.hint)); K.place(); }, 'kecil'));
    var api = { a: a, el: el, btn: btn, say: K.say, badAt: -99, okAt: -99, now: function () { return P.st.t; }, tap: function (n) { S.fx('tap', 0, n || 1); }, live: function () { return !over && box.isConnected; },
      oops: function (t) { if (over) return; out.innerHTML = ''; out.appendChild(el('div', 'catatan', t)); act('sad'); }, burst: function (n, x, y, z, c, o) { P.C.burst(n, x, y, 11 + z, 3, c, Object.assign({ g: 6, s: .2, l: .8 }, o || {})); }, C: P.C };
    M = TYPE[a.type](a, zone, api); box.appendChild(tools); box.appendChild(zone); var ok = btn(a.go || 'Cek', send, 'utama penuh'); box.appendChild(ok); box.appendChild(out); host.appendChild(box); if (/sort|chain|sentence/.test(a.type)) requestAnimationFrame(function () { var b = zone.querySelector('.baki'); if (b) b.style.minHeight = b.offsetHeight + 'px'; });   // letak kotak tidak bergeser saat kartu berkurang
    function act(n) { P.hero(-2.15, 8.9, .3, n); }
    act('work'); P.view('meja', { draw: function (L, g, P0, S0, t) { table(L, P0, S0); M.draw(L, g, P0, S0, t); } }); T0 = { M: M, api: api, ok: ok, a: a };
    function send() {
      if (busy || over) return; busy = true; ok.disabled = true; out.innerHTML = ''; zone.classList.add('jalan');
      M.check(function (good, msg) {
        if (over) return; busy = false; ok.disabled = false; zone.classList.remove('jalan'); if (msg === null) { S.fx('tap', 0, 0); out.appendChild(el('div', 'catatan', good || 'Selesaikan dulu, ya.')); return; }
        tries++; if (good) { api.okAt = P.st.t; S.fx('grow'); P.C.burst(60, 0, 2.2, 11, 5, '#ffd34d', { g: 4, s: .28, l: 1, k: 3 }); act('cheer'); return fin(tries); }
        api.badAt = P.st.t; S.fx('wrong'); act('sad'); out.appendChild(el('div', 'catatan', '<b>' + Q.pick(['Oops!', 'Uh-oh!', 'Whoops!']) + '</b> ' + msg + (tries > 1 ? '<br>💡 ' + a.hint : ' Coba perbaiki, ya!')));
        if (tries > 1) out.appendChild(btn('🎬 Lihat caranya', function () { M.solve(); api.badAt = -99; S.fx('grow'); fin(0); }, 'kecil')); out.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); K.place();
      });
    }
    function fin(t) { over = true; zone.classList.add('selesai'); tools.remove(); ok.remove(); out.innerHTML = ''; out.appendChild(el('div', 'catatan ' + (t ? 'benar' : ''), '<b>' + (t ? Q.pick(['Great building!', 'You did it!', 'Awesome work!', 'Perfect!']) : 'Begini caranya:') + '</b> ' + a.why)); K.log({ _sub: a.sub, _key: 'tangan-' + a.type + '-' + a.sub, _goal: a.goalId || '', q: a.q, qId: a.id, hint: a.hint }, t === 1); done(t, out); setTimeout(function () { if (out.lastChild) out.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60); }
  }
  var T0 = null;

  /* ================= 1. menuang ================= */
  // {marks, goal, lab: [teks per garis], unit, col, pet, max}
  TYPE.pour = function (a, z, api) {
    var n = a.marks, lv = 0, W = 250, top = 34, bot = 236, step = (bot - top) / n, s = svg(W, 250, 'geser'), hold = 0, tm = null, spill = -99, col = a.col || '#22b4ee';
    function set(v) { lv = Math.max(0, v); if (lv > n + .3) { lv = n; stop(); spill = api.now(); S.fx('splash'); api.oops('<b>Splash!</b> ' + (a.over || 'Airnya meluap sampai ke lantai! Buang sedikit, lalu coba lagi.')); api.burst(50, 0, 3.4, .8, col); } paint(); }
    function snap() { var r = Math.round(lv); if (Math.abs(lv - r) < .3) lv = r; paint(); }
    function paint() {
      var y = bot - lv * step, h = '<path d="M50 14V240Q50 246 56 246H184Q190 246 190 240V14" fill="#f4f9ff" stroke="#46597a" stroke-width="5" stroke-linecap="round"/><path d="M53 ' + y + 'Q88 ' + (y - 5) + ' 120 ' + y + 'T187 ' + y + 'V243H53Z" fill="' + col + '" opacity=".85"/>', i;
      for (i = 0; i <= n; i++) { var yy = bot - i * step, big = !a.lab || a.lab[i]; h += '<path d="M' + (big ? 146 : 164) + ' ' + yy + 'H190" stroke="#0b2447" stroke-width="' + (big ? 3 : 2) + '"/>'; if (a.lab && a.lab[i]) h += T(198, yy + 6, a.lab[i], 'class="kiri"'); }
      s.innerHTML = h + '<circle cx="120" cy="' + y + '" r="13" fill="#fff" stroke="#0b2447" stroke-width="3"/><path d="M115 ' + (y - 3) + 'l5 -5 5 5M115 ' + (y + 3) + 'l5 5 5 -5" fill="none" stroke="#0b2447" stroke-width="2.4"/>';
    }
    grab(s, W, function (x, y, k) { if (k === 'u') return snap(); if (k === 'd') S.fx('pour', 0, .5); set(Math.min(n, (bot - y) / step)); });
    function stop() { hold = 0; clearInterval(tm); } function go(d) { return function (e) { e.preventDefault(); if (!api.live()) return; stop(); hold = d; S.fx('pour', 0, 1); set(lv + d * .08); tm = setInterval(function () { if (!api.live()) return stop(); set(lv + hold * .055); }, 40); }; }
    var b1 = api.btn('💧 Tuang', function () {}, ''), b2 = api.btn('↩️ Buang', function () {}, ''); [[b1, 1], [b2, -1]].forEach(function (x) { x[0].addEventListener('pointerdown', go(x[1])); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (e) { x[0].addEventListener(e, function () { if (hold) { stop(); snap(); } }); }); x[0].addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(lv + x[1] * .5); } }); });
    var r = api.el('div', 'samping'), c = api.el('div', 'kolom'); c.appendChild(api.el('p', 'kecilan', 'Tahan tombolnya, atau geser permukaannya.')); c.appendChild(b1); c.appendChild(b2); r.appendChild(s); r.appendChild(c); z.appendChild(r); paint();
    return {
      draw: function (L, g, P0, S0, t) {
        var h = 2.5, w = 2.6, d = 1.7, y = TOP + .1, f = h / n * lv, i, bad = t - api.badAt; if (hold > 0) { L.box(P0, 0, TOP + 3.6 - (3.4 - f) / 2, 0, .2, 3.4 - f, .2, col, .3); L.box(P0, .5, TOP + 3.7, 0, 1.3, .3, .4, S0.trim, S0.glow); }
        L.box(P0, 0, y, 0, w + .2, .14, d + .2, S0.frame); if (a.pet) L.box(P0, 0, y + .08, 0, w - .08, .08, d - .08, S0.sand); if (f > .02) L.box(P0, 0, y + f / 2 + .05, a.pet ? -.34 : 0, w - .06, f, a.pet ? d - .74 : d - .06, col, .15); if (g)   // ikan berenang di depan airnya supaya terlihat g.box(P0, 0, y + h / 2 + .1, 0, w, h + .25, d, S0.glass);
        for (i = 1; i <= n; i++) L.box(P0, w / 2 - .3, y + h / n * i + .05, d / 2 + .04, !a.lab || a.lab[i] ? .6 : .32, .045, .04, '#0b2447'); [-1, 1].forEach(function (k) { L.box(P0, k * w / 2, y + h / 2 + .1, d / 2, .1, h + .3, .1, S0.frame); L.box(P0, k * w / 2, y + h / 2 + .1, -d / 2, .1, h + .3, .1, S0.frame); });
        if (a.pet) { var low = f < .8; vox(L, P0, a.pet, Math.sin(t * .8) * .6, low ? y + .13 : y + f * .4 + Math.sin(t * 2) * .08, .5, .72, 1, Math.cos(t * .8) > 0 ? .4 : -.4); if (bad < 2) L.box(P0, Math.sin(t * .8) * .6 + .3, y + f + .5 + bad * .3, .2, .16, .26, .1, '#9be7ff', .3); }
        if (t - spill < 2.4) L.box(P0, 0, TOP + .02, 0, 3 + (t - spill) * .7, .05, 2.4 + (t - spill) * .4, col, .2);
      },
      check: function (cb) { stop(); var d = lv - a.goal; if (lv === 0) return cb('Tuang dulu isinya.', null); if (Math.abs(d) < .28) cb(true); else cb(false, d > 0 ? (a.hi || 'Terlalu banyak! Bagian yang terisi lebih dari yang diminta.') : (a.lo || 'Masih kurang. Ikannya belum bisa berenang bebas!')); },
      solve: function () { stop(); lv = a.goal; paint(); }, wrong: function () { lv = a.goal > 1 ? a.goal - 1 : a.goal + 1; paint(); }
    };
  };

  /* ================= 2. memilah ================= */
  // {bins: [[nama, keterangan]], items: [[emoji, nama, kotak, alasan]]}
  TYPE.sort = function (a, z, api) {
    var it = shuffle(a.items.map(function (x) { return { e: x[0], n: x[1], b: x[2], why: x[3], at: -1, hop: -99, el: null }; })), sel = null, tray = api.el('div', 'baki'), bins = api.el('div', 'wadahan'), bw = a.bins.map(function (b, i) { var w = api.el('button', 'wadah', '<b>' + b[0] + '</b>' + (b[1] ? '<small>' + b[1] + '</small>' : '')); w.type = 'button'; w.dataset.i = i; w.addEventListener('click', function () { if (sel) put(sel, i); }); bins.appendChild(w); return w; });
    function put(o, i) { if (!api.live()) return; o.at = i; o.hop = api.now(); (i < 0 ? tray : bw[i]).appendChild(o.el); choose(null); S.fx('brick', 0, i + 2); }
    function choose(o) { sel = o; it.forEach(function (x) { x.el.setAttribute('aria-pressed', x === o); }); bins.classList.toggle('ajak', !!o); }
    it.forEach(function (o) {
      var b = o.el = api.el('button', 'kartu-b', '<span>' + o.e + '</span>' + o.n), d = null; b.type = 'button'; tray.appendChild(b); b.setAttribute('aria-pressed', 'false');
      b.addEventListener('pointerdown', function (e) { if (!api.live()) return; d = { x: e.clientX, y: e.clientY, m: 0 }; try { b.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } });
      b.addEventListener('pointermove', function (e) { if (!d) return; var x = e.clientX - d.x, y = e.clientY - d.y; if (!d.m && Math.hypot(x, y) < 9) return; d.m = 1; b.classList.add('angkat'); b.style.transform = 'translate(' + x + 'px,' + y + 'px)'; });
      b.addEventListener('pointerup', function (e) { if (!d) return; var m = d.m; d = null; b.classList.remove('angkat'); b.style.transform = ''; if (!m) return; b.dataset.geser = 1; b.style.visibility = 'hidden'; var t = document.elementFromPoint(e.clientX, e.clientY); b.style.visibility = ''; t = t && t.closest('.wadah,.baki'); if (t) put(o, t === tray ? -1 : +t.dataset.i); setTimeout(function () { delete b.dataset.geser; }, 30); });
      b.addEventListener('pointercancel', function () { d = null; b.classList.remove('angkat'); b.style.transform = ''; }); b.addEventListener('click', function (e) { e.stopPropagation(); if (b.dataset.geser || !api.live()) return; api.tap(2); choose(sel === o ? null : o); });
    });
    z.appendChild(tray); z.appendChild(bins); z.appendChild(api.el('p', 'kecilan', 'Geser kartu ke kotaknya, atau ketuk kartu lalu ketuk kotak.'));
    return {
      draw: function (L, g, P0, S0, t) {
        var n = bw.length, w = 4.7 / n, c = ['#22a55a', '#ff7a1a', '#3b82f6'], cnt = [0, 0, 0], sz = n > 2 ? .68 : .82; for (var i = 0; i < n; i++) { L.box(P0, (i - (n - 1) / 2) * w, TOP + .08, .1, w - .24, .2, 2.4, c[i]); L.box(P0, (i - (n - 1) / 2) * w, TOP + .2, -1.1, w - .24, .5, .12, c[i], .1); }
        it.forEach(function (o, q) { if (o.at < 0) { var k = it.filter(function (x) { return x.at < 0; }).indexOf(o); vox(L, P0, o.e, (k - 2.5) * .8, 3 + Math.sin(t * 2 + q) * .08, -1, .55); return; } var j = cnt[o.at]++, h = cl((t - o.hop) / .4), x = (o.at - (n - 1) / 2) * w + ((j % 2) - .5) * (w * .44), zz = .75 - (j >> 1) * .72; vox(L, P0, o.e, x, TOP + .19 + (1 - h) * (1 - h) * 2.4 + (j >> 1) * .12 + (t - api.okAt < 3 ? Math.abs(Math.sin(t * 7 + q)) * .3 : 0), zz, sz); });
      },
      check: function (cb) { if (it.some(function (o) { return o.at < 0; })) return cb('Masih ada kartu yang belum masuk kotak.', null); var bad = it.filter(function (o) { return o.at !== o.b; }); if (!bad.length) return cb(true); bad.forEach(function (o) { put(o, -1); }); cb(false, bad.length + ' kartu melompat keluar! ' + bad[0].e + ' <b>' + bad[0].n + '</b>: ' + bad[0].why); },
      solve: function () { it.forEach(function (o) { o.at = o.b; o.hop = api.now(); bw[o.b].appendChild(o.el); }); }, wrong: function () { it.forEach(function (o, i) { o.at = i ? o.b : (o.b + 1) % bw.length; bw[o.at].appendChild(o.el); }); }
    };
  };

  /* ================= 3. menyusun rantai ================= */
  // {items: [[emoji, nama]] dalam urutan benar, extra: [pengecoh], bad: teks kalau putus, go}
  TYPE.chain = function (a, z, api) {
    var n = a.items.length, all = shuffle(a.items.concat(a.extra || []).map(function (x) { return { e: x[0], n: x[1], el: null, at: -1, hop: -99 }; })), slot = [], lit = -1, stopAt = -1, tray = api.el('div', 'baki'), line = api.el('div', 'rantai');
    for (var i = 0; i < n; i++) (function (i) { var b = api.el('button', 'lubang', '<i>' + (i + 1) + '</i>'); b.type = 'button'; b.setAttribute('aria-label', 'Tempat ke-' + (i + 1)); b.addEventListener('click', function () { if (api.live() && slot[i].o) take(i); }); slot.push({ el: b, o: null }); line.appendChild(b); })(i);
    all.forEach(function (o) { o.el = api.el('button', 'kartu-b', '<span>' + o.e + '</span>' + o.n); o.el.type = 'button'; tray.appendChild(o.el); o.el.addEventListener('click', function (e) { if (!api.live()) return; e.stopPropagation(); if (o.at >= 0) return take(o.at); for (var i = 0; i < n; i++) if (!slot[i].o) return put(o, i); }); });
    function put(o, i) { slot[i].o = o; o.at = i; o.hop = api.now(); slot[i].el.appendChild(o.el); lit = stopAt = -1; S.fx('clank', 0, i); mark(); }
    function take(i) { var o = slot[i].o; slot[i].o = null; o.at = -1; tray.appendChild(o.el); lit = stopAt = -1; api.tap(0); mark(); }
    function mark() { slot.forEach(function (s, i) { s.el.className = 'lubang' + (i <= lit ? ' hidup' : '') + (i === stopAt ? ' putus' : ''); }); }
    function same(i) { return slot[i].o && slot[i].o.n === a.items[i][1]; }
    z.appendChild(line); z.appendChild(tray); z.appendChild(api.el('p', 'kecilan', 'Ketuk kartu sesuai urutannya. Ketuk lagi untuk mengembalikan.'));
    return {
      draw: function (L, g, P0, S0, t) {
        var w = 4.6 / n; for (var i = 0; i < n; i++) { var x = (i - (n - 1) / 2) * w, o = slot[i].o, on = i <= lit, h; L.box(P0, x, TOP + .3, .2, w * .72, .5, 1, on ? '#ffd34d' : S0.frame, on ? .5 : 0); if (i) L.box(P0, x - w / 2, TOP + .3, .2, w * .34, .14, .14, on ? '#ffe14d' : '#64748b', on ? 1.2 : 0); if (o) { h = cl((t - o.hop) / .35); vox(L, P0, o.e, x, TOP + .56 + (1 - h) * (1 - h) * 2 + (on ? Math.abs(Math.sin(t * 5 + i)) * .14 : 0), .2, Math.min(.95, w * .8), 1, Math.sin(t + i) * .2, on ? .5 : .1); } if (i === stopAt && Math.sin(t * 40) > 0) L.box(P0, x, TOP + 1.8, .4, .14, .5, .1, '#ffe14d', 1.4, 0, 0, .5); }
        all.filter(function (o) { return o.at < 0; }).forEach(function (o, k, l) { vox(L, P0, o.e, (k - (l.length - 1) / 2) * .8, 3.1 + Math.sin(t * 2 + k) * .08, -1, .55); });
      },
      check: function (cb) {
        if (slot.some(function (s) { return !s.o; })) return cb('Isi dulu semua tempat yang kosong.', null); var i = -1;
        (function go() { i++; if (!api.live()) return; if (i >= n) return cb(true); if (!same(i)) { stopAt = i; mark(); S.fx('down'); return setTimeout(function () { cb(false, '<b>Putus di nomor ' + (i + 1) + '!</b> ' + (a.bad || 'Dari sini rantainya berhenti.')); }, 350); } lit = i; mark(); S.fx('tap', 0, i + 2); setTimeout(go, 330); })();
      },
      solve: function () { slot.forEach(function (s) { if (s.o) { s.o.at = -1; tray.appendChild(s.o.el); s.o = null; } }); a.items.forEach(function (x, i) { put(all.filter(function (o) { return o.n === x[1] && o.at < 0; })[0], i); }); lit = n; mark(); }, wrong: function () { this.solve(); lit = -1; var x = slot[0].o, y = slot[1].o; slot[0].o = y; slot[1].o = x; y.at = 0; x.at = 1; mark(); }
    };
  };

  /* ================= 4. memotong kue lalu menyajikan ================= */
  // {grid, n potongan, take, fr: 'tulisan pecahan', col: [kue, krim]}
  TYPE.cut = function (a, z, api) {
    var g0 = a.grid, cut = {}, sel = {}, W = 360, s = svg(W, 150, 'geser'), u = 336 / g0, mode = 'cut', col = a.col || ['#8b4a2b', '#ffd1dc'], c1 = api.btn('🔪 Potong', function () { mode = 'cut'; tab(); }, 'chip'), c2 = api.btn('🍽️ Pilih potongan', function () { mode = 'pick'; tab(); }, 'chip');
    function parts() { var r = [], p = 0; for (var i = 1; i <= g0; i++) if (i === g0 || cut[i]) { r.push([p, i - p]); p = i; } return r; }
    function tab() { c1.setAttribute('aria-pressed', mode === 'cut'); c2.setAttribute('aria-pressed', mode === 'pick'); api.tap(1); paint(); }
    function paint() {
      var h = '', i; parts().forEach(function (p) { var x = 12 + p[0] * u, w = p[1] * u, on = sel[p[0]]; h += '<g transform="translate(0,' + (on ? -12 : 0) + ')"><rect x="' + (x + 2) + '" y="48" width="' + (w - 4) + '" height="74" rx="7" fill="' + col[0] + '"/><rect x="' + (x + 2) + '" y="38" width="' + (w - 4) + '" height="26" rx="9" fill="' + col[1] + '"/>' + (on ? '<rect x="' + (x + 2) + '" y="38" width="' + (w - 4) + '" height="84" rx="8" fill="none" stroke="#22a55a" stroke-width="5"/>' : '') + '</g>'; });
      for (i = 0; i <= g0; i++) h += '<path d="M' + (12 + i * u) + ' ' + (i % (g0 / 4) ? 132 : 128) + 'V142" stroke="#46597a" stroke-width="2"/>'; if (mode === 'cut') for (i = 1; i < g0; i++) h += '<path d="M' + (12 + i * u) + ' 30V124" stroke="' + (cut[i] ? '#0b2447' : '#ffffff') + '" stroke-width="' + (cut[i] ? 4 : 1.6) + '" stroke-dasharray="' + (cut[i] ? '' : '3 6') + '" opacity="' + (cut[i] ? 1 : .75) + '"/>' + (cut[i] ? '<circle cx="' + (12 + i * u) + '" cy="22" r="7" fill="#e5574c"/>' : ''); s.innerHTML = h;
    }
    grab(s, W, function (x, y, k) { if (k !== 'd') return; var v = (x - 12) / u; if (mode === 'cut') { var i = Math.round(v); if (i < 1 || i >= g0) return; if (cut[i]) delete cut[i]; else cut[i] = 1; sel = {}; S.fx('snip'); } else { parts().forEach(function (p) { if (v >= p[0] && v < p[0] + p[1]) { if (sel[p[0]]) delete sel[p[0]]; else sel[p[0]] = 1; S.fx('brick', 0, 3); } }); } paint(); });
    var r = api.el('div', 'chips'); r.appendChild(c1); r.appendChild(c2); z.appendChild(r); z.appendChild(s); z.appendChild(api.el('p', 'kecilan', 'Ketuk garis putus-putus untuk memotong. Lalu pilih potongan yang disajikan.')); c1.setAttribute('aria-pressed', 'true'); c2.setAttribute('aria-pressed', 'false'); paint();
    return {
      draw: function (L, g, P0, S0, t) { var bad = t - api.badAt, k = bad < 1.6 ? Math.sin(bad * 5) * .16 * (1.6 - bad) : 0, q = G(P0, 0, TOP + .1, 0, 0, 0, k), w = 4.4 / g0; L.box(q, 0, 0, 0, 4.9, .12, 1.9, '#ffffff'); parts().forEach(function (p) { var x = (p[0] + p[1] / 2) * w - 2.2, up = sel[p[0]] ? .55 + Math.sin(t * 3) * .05 : 0, ww = p[1] * w - .06; L.box(q, x, .5 + up, 0, ww, .8, 1.5, col[0]); L.box(q, x, .98 + up, 0, ww + .02, .2, 1.56, col[1], .08); L.box(q, x, .5 + up, 0, ww + .01, .12, 1.52, col[1]); L.box(q, x, 1.18 + up, 0, Math.min(.24, ww * .7), .24, .24, '#ff3b5c', .2); }); },
      check: function (cb) { var p = parts(); if (p.length < 2) return cb('Potong dulu kuenya.', null); if (p.length !== a.n) return cb(false, 'Kamu membuat ' + p.length + ' potong. Yang diminta ' + a.n + ' potong.'); if (p.some(function (x) { return x[1] !== p[0][1]; })) return cb(false, 'Kuenya miring! Ada potongan yang lebih besar, nanti ada yang iri. Hitung garisnya: setiap potong harus sama panjang.'); var k = Object.keys(sel).length; if (!k) return cb('Potongannya sudah sama besar. Sekarang tekan “Pilih potongan” dan pilih yang disajikan.', null); cb(k === a.take, k === a.take ? '' : 'Kamu menyajikan ' + k + ' dari ' + a.n + ' potong. Itu belum sama dengan ' + a.fr + '.'); },
      solve: function () { cut = {}; sel = {}; var w = g0 / a.n, i; for (i = 1; i < a.n; i++) cut[i * w] = 1; for (i = 0; i < a.take; i++) sel[i * w] = 1; mode = 'pick'; paint(); }, wrong: function () { cut = { 1: 1 }; paint(); }
    };
  };

  /* ================= 5. mengatur luas dan keliling ================= */
  // {area, per, col, e: emoji isi, unit}
  TYPE.plot = function (a, z, api) {
    var X = 10, Y = 7, w = 2, h = 2, C = 34, W = X * C + 34, H = Y * C + 32, s = svg(W, H, 'geser'), at = -99, info = api.el('div', 'chips langkahan');
    function paint() {
      var x0 = 28, y0 = Y * C + 4, i, j, q = '<rect x="' + x0 + '" y="4" width="' + X * C + '" height="' + Y * C + '" fill="#f4f9ff"/><rect x="' + x0 + '" y="' + (y0 - h * C) + '" width="' + w * C + '" height="' + h * C + '" fill="' + a.col + '" opacity=".85"/>';
      for (i = 0; i <= X; i++) q += '<path d="M' + (x0 + i * C) + ' 4V' + y0 + '" stroke="#c9d8ea"/>'; for (j = 0; j <= Y; j++) q += '<path d="M' + x0 + ' ' + (4 + j * C) + 'H' + (x0 + X * C) + '" stroke="#c9d8ea"/>';
      q += '<rect x="' + x0 + '" y="' + (y0 - h * C) + '" width="' + w * C + '" height="' + h * C + '" fill="none" stroke="#0b2447" stroke-width="4"/>' + T(x0 + w * C / 2, y0 + 22, w + ' m') + '<text x="14" y="' + (y0 - h * C / 2) + '" text-anchor="middle" transform="rotate(-90 14 ' + (y0 - h * C / 2) + ')">' + h + ' m</text><circle cx="' + (x0 + w * C) + '" cy="' + (y0 - h * C) + '" r="15" fill="#ffc629" stroke="#0b2447" stroke-width="3"/>'; s.innerHTML = q;
    }
    function set(a1, b1) { a1 = Math.max(1, Math.min(X, a1)); b1 = Math.max(1, Math.min(Y, b1)); if (a1 !== w || b1 !== h) { w = a1; h = b1; at = api.now(); S.fx('brick', 0, w + h); paint(); } }
    grab(s, W, function (x, y, k) { if (k !== 'u') set(Math.round((x - 28) / C), Math.round((Y * C + 4 - y) / C)); });
    [['Panjang', 1, 0], ['Lebar', 0, 1]].forEach(function (q) { info.appendChild(api.el('span', '', q[0])); [-1, 1].forEach(function (d) { var b = api.btn(d < 0 ? '−' : '+', function () { set(w + d * q[1], h + d * q[2]); }, 'chip'); b.setAttribute('aria-label', q[0] + (d < 0 ? ' kurangi' : ' tambah')); info.appendChild(b); }); }); z.appendChild(s); z.appendChild(info); z.appendChild(api.el('p', 'kecilan', 'Geser bulatan kuning untuk mengubah ukuran. Satu kotak = 1 m².')); paint();
    return {
      draw: function (L, g, P0, S0, t) {
        var u = .43, x, y, k = 1 + Math.max(0, .12 - (t - at) * .4), bad = t - api.badAt; L.box(P0, 0, TOP + .04, 0, X * u + .2, .1, Y * u + .2, S0.sand || '#d8b98a'); for (x = 0; x < w; x++) for (y = 0; y < h; y++) { var px = (x - X / 2 + .5) * u, pz = (Y / 2 - .5 - y) * u; L.box(P0, px, TOP + .16, pz, u - .03, .16 * k, u - .03, (x + y) % 2 ? a.col : a.col2 || a.col); if (a.e && (x + y) % 2 === 0) vox(L, P0, a.e, px, TOP + .24, pz, .36 * k); }
        [[w / 2, 0, w, 0], [w / 2, h, w, 0], [0, h / 2, 0, h], [w, h / 2, 0, h]].forEach(function (f) { L.box(P0, (f[0] - X / 2) * u, TOP + .34, (Y / 2 - f[1]) * u, f[2] ? f[2] * u + .08 : .08, .3, f[3] ? f[3] * u + .08 : .08, S0.frame); }); if (bad < 4) vox(L, P0, '🐐', -2 + bad * .9, TOP + .3 + Math.abs(Math.sin(bad * 8)) * .3, .6, .95);
      },
      check: function (cb) { var A1 = w * h, P1 = 2 * (w + h); if (a.area && A1 !== a.area) return cb(false, 'Luasnya sekarang ' + w + ' × ' + h + ' = ' + A1 + ' m². ' + (A1 > a.area ? 'Kebesaran, kambingnya sudah masuk!' : 'Masih terlalu kecil, kambingnya bingung.')); if (a.per && P1 !== a.per) return cb(false, (a.area ? 'Luasnya sudah tepat! Tetapi kelilingnya ' : 'Kelilingnya sekarang ') + w + ' + ' + h + ' + ' + w + ' + ' + h + ' = ' + P1 + ' m.'); cb(true); },
      solve: function () { for (var i = 1; i <= X; i++) for (var j = 1; j <= Y; j++) if ((!a.area || i * j === a.area) && (!a.per || 2 * (i + j) === a.per)) { w = i; h = j; } paint(); }, wrong: function () { w = h = 1; paint(); }
    };
  };

  /* ================= 6. menyusun kalimat ================= */
  // {words: [urutan benar], alt: [[urutan lain]], extra: [kata pengecoh], end: '.'}
  TYPE.sentence = function (a, z, api) {
    var all = shuffle(a.words.concat(a.extra || []).map(function (w) { return { w: w, el: null }; })), line = [], out = api.el('div', 'kalimat'), tray = api.el('div', 'baki'), wrongAt = -1, at = -99;
    function draw() { out.innerHTML = ''; if (!line.length) out.innerHTML = '<span class="kecilan">Ketuk kata-kata di bawah sesuai urutannya.</span>'; line.forEach(function (o, i) { o.el.classList.toggle('merah', i === wrongAt); out.appendChild(o.el); }); if (line.length) out.appendChild(api.el('b', '', a.end || '.')); all.forEach(function (o) { if (line.indexOf(o) < 0) { o.el.classList.remove('merah'); tray.appendChild(o.el); } }); }
    all.forEach(function (o) { o.el = api.btn(o.w, function () { if (!api.live()) return; var i = line.indexOf(o); if (i < 0) line.push(o); else line.splice(i, 1); wrongAt = -1; at = api.now(); S.fx('brick', 0, line.length); draw(); }, 'kata'); }); z.appendChild(out); z.appendChild(tray); draw();
    function good() { return [a.words].concat(a.alt || []); }
    return {
      draw: function (L, g, P0, S0, t) {
        var rows = [], cur = ''; line.forEach(function (o) { var w = o.w.toUpperCase().replace(/[^A-Z0-9 ’']/g, '').replace(/[’']/g, ''); if (cur && A.textW(cur + ' ' + w) > 88) { rows.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }); if (cur) rows.push(cur); var bad = t - api.badAt, k = bad < 1.5 ? Math.sin(bad * 14) * .05 * (1.5 - bad) : 0, q = G(P0, 0, TOP + 1.65, 0, 0, 0, k), u = .046; [-1, 1].forEach(function (d) { L.box(P0, d * 2.1, TOP + .5, 0, .2, 1, .3, S0.wood); }); L.box(q, 0, 0, -.1, 4.9, 2.5, .2, S0.board); L.box(q, 0, 1.28, -.06, 5.1, .12, .3, S0.trim, S0.glow); L.box(q, 0, -1.28, -.06, 5.1, .12, .3, S0.trim, S0.glow);
        rows.forEach(function (r, i) { A.text(L, q, r, 0, ((rows.length - 1) / 2 - i) * .5, .06, u, S0.sign, t - api.okAt < 4 ? .9 : S0.signE); });
      },
      check: function (cb) { var w = line.map(function (o) { return o.w; }), best = 0; if (!w.length) return cb('Susun dulu katanya.', null); if (good().some(function (g) { return g.join(' ') === w.join(' '); })) { api.say(w.join(' ') + (a.end || '.')); return cb(true); } good().forEach(function (g) { var i = 0; while (i < w.length && w[i] === g[i]) i++; best = Math.max(best, i); }); wrongAt = best < w.length ? best : -1; draw(); cb(false, best >= w.length ? 'Awalnya sudah benar, tetapi kalimatnya belum lengkap.' : 'Periksa kata nomor ' + (best + 1) + ': <b>' + w[best] + '</b>. ' + (best ? 'Sebelum kata itu sudah benar.' : 'Kalimat ini tidak dimulai dengan kata itu.')); },
      solve: function () { line = []; a.words.forEach(function (w) { line.push(all.filter(function (o) { return o.w === w && line.indexOf(o) < 0; })[0]); }); wrongAt = -1; draw(); api.say(a.words.join(' ')); }, wrong: function () { line = [all.filter(function (o) { return o.w !== a.words[0]; })[0]]; draw(); }
    };
  };

  /* ================= 7. memutar jam ================= */
  // {from: menit, goal: menit}
  TYPE.clock = function (a, z, api) {
    var v = a.from, s = svg(240, 240, 'geser'), last = null, r = api.el('div', 'samping'), c = api.el('div', 'kolom dua');
    function hand(d, l, w, k) { return '<path d="M120 120L' + (120 + Math.sin(d) * l) + ' ' + (120 - Math.cos(d) * l) + '" stroke="' + k + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    function paint() { var h = '<circle cx="120" cy="120" r="112" fill="#fff" stroke="#0b2447" stroke-width="7"/>', i, m = (v % 60) * Math.PI / 30; for (i = 0; i < 60; i++) { var q = i * Math.PI / 30, k = i % 5 ? 104 : 98; h += '<path d="M' + (120 + Math.sin(q) * k) + ' ' + (120 - Math.cos(q) * k) + 'L' + (120 + Math.sin(q) * 107) + ' ' + (120 - Math.cos(q) * 107) + '" stroke="#0b2447" stroke-width="' + (i % 5 ? 1.4 : 3) + '"/>'; } for (i = 1; i < 13; i++) h += T(120 + Math.sin(i * Math.PI / 6) * 82, 128 - Math.cos(i * Math.PI / 6) * 82, i, 'text-anchor="middle" class="angka-j"'); s.innerHTML = h + hand(v % 720 * Math.PI / 360, 50, 10, '#0b2447') + hand(m, 84, 6, '#e5574c') + '<circle cx="' + (120 + Math.sin(m) * 84) + '" cy="' + (120 - Math.cos(m) * 84) + '" r="12" fill="#ffc629" stroke="#0b2447" stroke-width="3"/><circle cx="120" cy="120" r="8" fill="#0b2447"/>'; }
    function add(d) { v = (v + d + 1440) % 1440; S.fx('tap', 0, Math.floor(v / 5) % 9); paint(); }
    grab(s, 240, function (x, y, k) { if (k === 'u') { last = null; return; } var m = Math.round(Math.atan2(x - 120, 120 - y) / Math.PI * 30 / 5) * 5; m = (m + 60) % 60; if (k === 'd') { last = m; } var d = m - v % 60; if (d > 30) d -= 60; if (d < -30) d += 60; if (d) add(d); });
    [['−1 jam', -60], ['+1 jam', 60], ['−5 menit', -5], ['+5 menit', 5]].forEach(function (b) { c.appendChild(api.btn(b[0], function () { if (api.live()) add(b[1]); }, 'kecil')); }); r.appendChild(s); r.appendChild(c); z.appendChild(r); paint();
    function txt(m) { m = (m + 1440) % 1440; var h = Math.floor(m / 60) % 12 || 12; return h + ':' + ('0' + m % 60).slice(-2); }
    return {
      draw: function (L, g, P0, S0, t) {
        var y = TOP + 1.7, i, bad = t - api.badAt, q = G(P0, 0, y + (bad < 1.4 ? Math.abs(Math.sin(bad * 9)) * .16 : 0), 0, 0, 0, bad < 1.4 ? Math.sin(bad * 22) * .06 : 0); L.box(P0, 0, TOP + .15, 0, 2, .3, .9, S0.wood); for (i = 0; i < 6; i++) L.box(q, 0, 0, -.05, 3, .8, .3, S0.board, 0, 0, 0, i * Math.PI / 6); for (i = 0; i < 6; i++) L.box(q, 0, 0, .06, 2.7, .72, .2, '#ffffff', .06, 0, 0, i * Math.PI / 6);
        for (i = 0; i < 12; i++) L.box(q, Math.sin(i * Math.PI / 6) * 1.18, Math.cos(i * Math.PI / 6) * 1.18, .18, i % 3 ? .1 : .16, i % 3 ? .16 : .26, .06, i % 3 ? '#46597a' : '#0b2447', 0, 0, 0, -i * Math.PI / 6); var m = G(q, 0, 0, .24, 0, 0, -(v % 60) * Math.PI / 30), h = G(q, 0, 0, .2, 0, 0, -(v % 720) * Math.PI / 360); L.box(m, 0, .5, 0, .09, 1.1, .06, '#e5574c', .2); L.box(h, 0, .33, 0, .14, .72, .06, '#0b2447'); L.box(q, 0, 0, .28, .2, .2, .08, S0.trim, .2); if (t - api.okAt < 4) for (i = 0; i < 2; i++) L.box(q, (i ? 1 : -1) * 1, 1.55 + Math.sin(t * 30) * .05, 0, .5, .4, .4, S0.trim, .6);
      },
      check: function (cb) { var d = ((v - a.goal) % 720 + 720) % 720; if (d > 360) d -= 720; if (!d) return cb(true); cb(false, 'Jammu menunjukkan ' + txt(v) + '. ' + (d < 0 ? 'Itu terlalu cepat, tamunya masih tidur!' : 'Itu terlalu lambat, tamunya sudah pulang!')); },
      solve: function () { v = a.goal; paint(); }, wrong: function () { v = a.goal + 25; paint(); }
    };
  };

  /* ================= 8. percobaan bahan ================= */
  // {fx: 'lamp'|'rain'|'melt'|'weight', items: [[emoji, nama, bisa?, alasan]]}
  TYPE.lab = function (a, z, api) {
    var it = shuffle(a.items.map(function (x) { return { e: x[0], n: x[1], ok: x[2], why: x[3], on: 0, at: -99, bad: 0 }; })), w = api.el('div', 'baki pilih'); a.go = a.go || '🧪 Uji sekarang!';
    it.forEach(function (o) { o.el = api.el('button', 'kartu-b', '<span>' + o.e + '</span>' + o.n); o.el.type = 'button'; o.el.setAttribute('aria-pressed', 'false'); o.el.addEventListener('click', function () { if (!api.live() || z.classList.contains('jalan')) return; o.on = o.on ? 0 : 1; o.at = -99; o.bad = 0; o.el.classList.remove('merah', 'hijau'); o.el.setAttribute('aria-pressed', !!o.on); S.fx('brick', 0, 3 + o.on); }); w.appendChild(o.el); }); z.appendChild(w); z.appendChild(api.el('p', 'kecilan', 'Pilih semua yang menurutmu cocok. Setelah itu, uji!'));
    return {
      draw: function (L, g, P0, S0, t) {
        var l = it.filter(function (o) { return o.on; }), n = l.length, sp = Math.min(1.1, 4.6 / Math.max(1, n)); if (!n) L.box(P0, 0, TOP + .5, 0, .9, .1, .9, S0.trim, .2 + Math.sin(t * 3) * .1);
        l.forEach(function (o, i) {
          var x = (i - (n - 1) / 2) * sp, k = cl((t - o.at) / .5), run = o.at > 0, sy = 1, y = TOP + .12, bad = !o.ok, e = .1; L.box(P0, x, TOP + .06, 0, sp * .8, .1, 1, run ? (o.ok ? '#22a55a' : '#e5574c') : S0.frame, run ? .3 : 0);
          if (a.fx === 'lamp') { L.box(P0, x, TOP + 1.7, -.3, .1, .7, .1, '#64748b'); L.box(P0, x, TOP + 2.2, -.3, .42, .5, .42, run && o.ok ? '#ffe14d' : '#cbd5e1', run && o.ok ? 1.3 : 0); L.box(P0, x, TOP + 1.9, -.3, .24, .16, .24, '#475569'); if (run && bad && Math.sin(t * 9) > .6) L.box(P0, x, TOP + 2.7 + (t % 1) * .4, -.3, .2, .16, .16, '#94a3b8'); }
          if (a.fx === 'rain') { if (run) { for (var j = 0; j < 4; j++) { var f = ((t * 1.6 + j * .27 + i * .13) % 1); L.box(P0, x + (j - 1.5) * .16, TOP + 3 - f * (bad ? 2.7 : 1.7), .2 * (j % 2), .05, .2, .05, '#4cc9f0', .3); } if (bad) { sy = 1 - k * .5; L.box(P0, x, TOP + .13, 0, sp * .8 * k, .05, 1.1, '#4cc9f0', .2); } else vox(L, P0, '💧', x + sp * .3 * Math.sin(t * 3), TOP + 1.25, .4, .2); } }
          if (a.fx === 'melt') { L.box(P0, x, TOP + .02, .55, sp * .6, .1, .12, '#ff7a1a', run ? .9 + Math.sin(t * 20 + i) * .3 : 0); if (run && o.ok) { sy = 1 - k * .82; L.box(P0, x, TOP + .13, 0, sp * .85 * k, .06, 1.1, '#8b4a2b', .1); } }
          if (a.fx === 'weight') { var h = run ? 1.1 + (1 - k * k) * 1.4 - (bad ? k * .8 : 0) : 2.5; if (run && bad) sy = 1 - k * .75; L.box(P0, x, TOP + h + .35, 0, sp * .62, .6, .7, '#475569'); L.box(P0, x, TOP + h + .72, 0, .2, .16, .2, '#94a3b8'); }
          vox(L, P0, o.e, x, y, .1, Math.min(.9, sp * .84), sy, run ? 0 : Math.sin(t * 2 + i) * .2, e);
        });
      },
      check: function (cb) {
        var l = it.filter(function (o) { return o.on; }), i = 0; if (!l.length) return cb('Pilih dulu bendanya.', null); l.forEach(function (o) { o.at = -99; });
        (function go() { if (!api.live()) return; if (i >= l.length) { return setTimeout(function () { var bad = l.filter(function (o) { return !o.ok; }), miss = it.filter(function (o) { return o.ok && !o.on; }); if (bad.length) return cb(false, bad[0].e + ' <b>' + bad[0].n + '</b> gagal! ' + bad[0].why); if (miss.length) return cb(false, 'Semua pilihanmu lolos, tetapi masih ada ' + miss.length + ' benda lain yang juga bisa.'); cb(true); }, 450); } var o = l[i++]; o.at = api.now(); o.el.classList.add(o.ok ? 'hijau' : 'merah'); S.fx(o.ok ? (a.fx === 'weight' ? 'thump' : 'glint') : (a.fx === 'rain' ? 'splash' : 'thump')); setTimeout(go, 430); })();
      },
      solve: function () { it.forEach(function (o) { o.on = o.ok ? 1 : 0; o.at = o.ok ? api.now() : -99; o.el.classList.remove('merah'); o.el.classList.toggle('hijau', !!o.ok); o.el.setAttribute('aria-pressed', !!o.ok); }); }, wrong: function () { var b = it.filter(function (o) { return !o.ok; })[0]; if (!b.on) b.el.click(); }
    };
  };

  /* ================= 9. timbangan ================= */
  // {goal: gram, pieces: [..], e, label: '1 kg 350 g'}
  TYPE.weigh = function (a, z, api) {
    var on = [], pan = api.el('div', 'baki piring'), tray = api.el('div', 'baki'), at = -99, tilt = 0; function sum() { return on.reduce(function (x, y) { return x + y; }, 0); } function nm(g) { return g >= 1000 ? g / 1000 + ' kg' : g + ' g'; }
    function draw() { pan.innerHTML = ''; if (!on.length) pan.innerHTML = '<span class="kecilan">Piring kanan masih kosong.</span>'; on.forEach(function (g, i) { var b = api.btn(nm(g) + ' ✕', function () { if (!api.live()) return; on.splice(i, 1); at = api.now(); api.tap(0); draw(); }, 'beban b' + g); pan.appendChild(b); }); }
    a.pieces.forEach(function (g) { tray.appendChild(api.btn(nm(g), function () { if (!api.live()) return; if (on.length >= 9) return api.oops('Piringnya penuh! Pakai anak timbangan yang lebih besar.'); on.push(g); on.sort(function (x, y) { return y - x; }); at = api.now(); S.fx('thump'); draw(); }, 'beban b' + g)); }); z.appendChild(api.el('p', 'kecilan', 'Ketuk anak timbangan untuk menaruhnya. Ketuk ✕ untuk mengambilnya lagi.')); z.appendChild(tray); z.appendChild(pan); draw();
    return {
      draw: function (L, g, P0, S0, t) {
        var d = sum() - a.goal, to = d ? Math.max(-.3, Math.min(.3, d / a.goal * .5 + (d > 0 ? .06 : -.06))) : 0, i, h = cl((t - at) / .3), W = [.62, .54, .46, .38, .3]; tilt += (to - tilt) * .08; L.box(P0, 0, TOP + .12, 0, 1.5, .24, 1, S0.frame); L.box(P0, 0, TOP + 1.1, 0, .22, 2, .22, S0.trim, S0.glow); var q = G(P0, 0, TOP + 2.1, 0, 0, 0, -tilt); L.box(q, 0, 0, 0, 4, .16, .2, S0.wood);
        [-1, 1].forEach(function (k) { var x = Math.cos(tilt) * 1.75 * k, y = TOP + 2.1 - Math.sin(tilt) * 1.75 * k - 1.1; [-.5, .5].forEach(function (s) { L.box(P0, x + s * .8, y + .55, 0, .04, 1.1, .04, '#94a3b8'); }); L.box(P0, x, y, 0, 1.4, .1, 1.2, '#cbd5e1'); if (k < 0) vox(L, P0, a.e, x, y + .05, 0, 1.15, 1, t - api.badAt < 1.5 ? Math.sin(t * 20) * .3 : .2); else { var yy = y + .05; on.forEach(function (g2, j) { i = a.pieces.indexOf(g2); var s = W[Math.min(4, i)] * .62; L.box(P0, x + (j % 3 - 1) * .38, yy + s / 2 + Math.floor(j / 3) * .36 + (j === on.length - 1 ? (1 - h) * .8 : 0), .1, Math.min(.36, s + .06), s, .4, ['#b45309', '#64748b', '#0d9488', '#7c3aed', '#db2777'][i]); }); } });
      },
      check: function (cb) { var s = sum(); if (!s) return cb('Taruh dulu anak timbangannya.', null); if (s === a.goal) return cb(true); cb(false, 'Piring kananmu ' + s + ' g. ' + (s > a.goal ? 'Terlalu berat, ' + a.e + ' melayang ke atas!' : 'Terlalu ringan, ' + a.e + ' masih di bawah.')); },
      solve: function () { on = []; var r = a.goal; a.pieces.forEach(function (g) { while (r >= g) { on.push(g); r -= g; } }); draw(); }, wrong: function () { on = [a.pieces[a.pieces.length - 1]]; if (sum() === a.goal) on.push(on[0]); draw(); }
    };
  };

  /* ================= 10. cermin (simetri) ================= */
  // {rows, cols (setengah), left: [[warna 0..3]], pal: [3 warna]}
  TYPE.mirror = function (a, z, api) {
    var R = a.rows, C = a.cols, right = [], pal = ['#ffffff'].concat(a.pal), use = 1, u = 44, W = C * 2 * u + 8, s = svg(W, R * u + 8, 'geser'), chips = api.el('div', 'warna'), i, j, badRow = -1; s.style.maxWidth = W + 'px'; for (i = 0; i < R; i++) { right.push([]); for (j = 0; j < C; j++) right[i].push(0); }
    pal.forEach(function (c, k) { var b = api.el('button', 'bulat' + (k ? '' : ' hapus'), k ? '' : '✕'); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', k ? 'Warna ' + k : 'Hapus warna'); b.setAttribute('aria-pressed', k === use); b.addEventListener('click', function () { use = k; api.tap(k); [].forEach.call(chips.children, function (x, n) { x.setAttribute('aria-pressed', n === k); }); }); chips.appendChild(b); });
    function cell(r, c, v, dim) { return '<rect x="' + (4 + c * u + 1.5) + '" y="' + (4 + r * u + 1.5) + '" width="' + (u - 3) + '" height="' + (u - 3) + '" rx="6" fill="' + pal[v] + '" stroke="' + (dim ? '#93a5bd' : '#0b2447') + '" stroke-width="' + (r === badRow && !dim ? 4 : 1.5) + '"/>'; }
    function paint() { var h = '', r, c; for (r = 0; r < R; r++) for (c = 0; c < C; c++) { h += cell(r, c, a.left[r][c], 1) + cell(r, C + c, right[r][c]); } s.innerHTML = h + '<path d="M' + W / 2 + ' 0V' + (R * u + 8) + '" stroke="#e5574c" stroke-width="4" stroke-dasharray="9 6"/>'; }
    var last = ''; grab(s, W, function (x, y, k) { var c = Math.floor((x - 4) / u) - C, r = Math.floor((y - 4) / u); if (k === 'u') { last = ''; return; } if (c < 0 || c >= C || r < 0 || r >= R || last === r + ',' + c) return; last = r + ',' + c; right[r][c] = k === 'd' && right[r][c] === use ? 0 : use; badRow = -1; S.fx('brick', 0, r + c); paint(); });
    z.appendChild(chips); z.appendChild(s); z.appendChild(api.el('p', 'kecilan', 'Pilih warna, lalu ketuk kotak di kanan garis cermin.')); paint();
    return {
      draw: function (L, g, P0, S0, t) { var q = .52, r, c, bad = t - api.badAt; L.box(P0, 0, TOP + R * q / 2 + .12, -.2, C * 2 * q + .3, R * q + .3, .2, S0.frame); for (r = 0; r < R; r++) for (c = 0; c < C * 2; c++) { var v = c < C ? a.left[r][c] : right[r][c - C], w = r === badRow && bad < 2 && c >= C ? Math.sin(t * 24) * .1 : 0; L.box(P0, (c - C + .5) * q, TOP + (R - r - .5) * q + .12, v ? .06 : -.02, q - .04, q - .04, v ? .34 : .16, v ? pal[v] : '#d7dee8', v ? .12 + (t - api.okAt < 3 ? .5 * Math.abs(Math.sin(t * 4 + c)) : 0) : 0, 0, 0, w); } L.box(P0, 0, TOP + R * q / 2 + .12, .1, .05, R * q + .5, .4, '#ff3b5c', .5); },
      check: function (cb) { for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) if (right[r][c] !== a.left[r][C - 1 - c]) { badRow = r; paint(); return cb(false, 'Baris ke-' + (r + 1) + ' dari atas goyang karena belum seperti cermin. Kotak yang menempel di garis harus sama warnanya di kiri dan kanan.'); } badRow = -1; cb(true); },
      solve: function () { for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) right[r][c] = a.left[r][C - 1 - c]; badRow = -1; paint(); }, wrong: function () { right[0][0] = (a.left[0][C - 1] + 1) % 4; paint(); }
    };
  };

  /* ================= 11. jalur robot di peta koordinat ================= */
  // {from: [x, y], goal: [x, y], rocks: [[x, y]], e: emoji penjalan, prize: emoji yang muncul di tujuan}
  TYPE.route = function (a, z, api) {
    var M = 5, C = 44, x0 = 32, y0 = M * C + 16, W = M * C + 56, plan = [], pos = a.from.slice(), see = a.from.slice(), s = svg(W, M * C + 48, ''), r = api.el('div', 'samping'), c = api.el('div', 'kolom'), pad = api.el('div', 'arah'), list = api.el('div', 'rencana'), bonk = -99, won = false; a.go = a.go || '▶️ Jalan!';
    function X(x) { return x0 + x * C; } function Y(y) { return y0 - y * C; }
    function paint() { var h = '<rect x="' + x0 + '" y="' + Y(M) + '" width="' + M * C + '" height="' + M * C + '" fill="#f4f9ff"/>', i; for (i = 0; i <= M; i++) h += '<path d="M' + X(i) + ' ' + Y(M) + 'V' + y0 + 'M' + x0 + ' ' + Y(i) + 'H' + X(M) + '" stroke="#b7c9de" stroke-width="1.6"/>' + T(X(i), y0 + 24, i) + T(14, Y(i) + 6, i); h += T(X(M) + 16, y0 + 24, 'x', 'class="sumbu" text-anchor="middle"') + T(x0 + 14, 12, 'y', 'class="sumbu" text-anchor="middle"'); a.rocks.forEach(function (k) { h += T(X(k[0]), Y(k[1]) + 10, '⛰️', 'text-anchor="middle" class="em"'); }); if (won) h += T(X(a.goal[0]), Y(a.goal[1]) - 14, a.prize, 'text-anchor="middle" class="em"'); s.innerHTML = h + '<circle cx="' + X(pos[0]) + '" cy="' + Y(pos[1]) + '" r="17" fill="#ffc629" stroke="#0b2447" stroke-width="3"/>' + T(X(pos[0]), Y(pos[1]) + 8, a.e, 'text-anchor="middle" class="em"'); }
    function show() { list.innerHTML = plan.length ? plan.map(function (d) { return '<i>' + '↑→↓←'[d] + '</i>'; }).join('') : '<span class="kecilan">Susun langkahnya dengan tombol panah.</span>'; }
    var D = [[0, 1], [1, 0], [0, -1], [-1, 0]]; ['⬆️', '➡️', '⬇️', '⬅️'].forEach(function (t, d) { var b = api.btn(t, function () { if (!api.live() || z.classList.contains('jalan') || plan.length > 15) return; plan.push(d); api.tap(d + 1); show(); }, 'a' + d); b.setAttribute('aria-label', ['Naik', 'Kanan', 'Turun', 'Kiri'][d]); pad.appendChild(b); }); var x = api.btn('⌫', function () { if (z.classList.contains('jalan')) return; plan.pop(); api.tap(0); show(); }, 'tengah'); x.setAttribute('aria-label', 'Hapus langkah terakhir'); pad.appendChild(x); c.appendChild(pad); r.appendChild(s); r.appendChild(c); z.appendChild(r); z.appendChild(list); paint(); show();
    function rock(p) { return a.rocks.some(function (k) { return k[0] === p[0] && k[1] === p[1]; }); }
    function path() { var q = [[a.from, []]], seen = {}, i; seen[a.from] = 1; while (q.length) { var n = q.shift(); if (String(n[0]) === String(a.goal)) return n[1]; for (i = 0; i < 4; i++) { var p = [n[0][0] + D[i][0], n[0][1] + D[i][1]]; if (p[0] < 0 || p[1] < 0 || p[0] > M || p[1] > M || rock(p) || seen[p]) continue; seen[p] = 1; q.push([p, n[1].concat(i)]); } } return null; }
    return { path: path,
      draw: function (L, g, P0, S0, t) { var u = .58, i, j; see[0] += (pos[0] - see[0]) * .16; see[1] += (pos[1] - see[1]) * .16; function px(x) { return (x - M / 2) * u; } function pz(y) { return (M / 2 - y) * u; } L.box(P0, 0, TOP + .05, 0, M * u + .5, .12, M * u + .4, S0.board); for (i = 0; i <= M; i++) { L.box(P0, px(i), TOP + .12, 0, .04, .04, M * u, S0.trim, .2); L.box(P0, 0, TOP + .12, pz(i), M * u, .04, .04, S0.trim, .2); } a.rocks.forEach(function (k) { L.box(P0, px(k[0]), TOP + .32, pz(k[1]), .36, .4, .36, S0.rock); L.box(P0, px(k[0]) + .05, TOP + .56, pz(k[1]), .2, .2, .2, S0.rock); }); if (won) vox(L, P0, a.prize, px(a.goal[0]), TOP + .8 + Math.sin(t * 3) * .1, pz(a.goal[1]) - .1, .8, 1, t); j = t - bonk < 1 ? Math.abs(Math.sin((t - bonk) * 9)) * .3 : 0; vox(L, P0, a.e, px(see[0]), TOP + .16 + j, pz(see[1]) + .1, .62, 1, j ? (t - bonk) * 9 : .15); },
      check: function (cb) {
        if (!plan.length) return cb('Susun dulu langkahnya dengan panah.', null); pos = a.from.slice(); see = pos.slice(); paint(); var i = 0;
        function back(m) { setTimeout(function () { pos = a.from.slice(); paint(); cb(false, m); }, 650); }
        (function go() { if (!api.live()) return; if (i >= plan.length) { if (String(pos) === String(a.goal)) { won = true; paint(); return cb(true); } return back('Kamu sampai di (' + pos[0] + ', ' + pos[1] + '), bukan (' + a.goal[0] + ', ' + a.goal[1] + '). Angka pertama ke kanan, angka kedua ke atas.'); } var d = D[plan[i++]], p = [pos[0] + d[0], pos[1] + d[1]]; if (p[0] < 0 || p[1] < 0 || p[0] > M || p[1] > M) { bonk = api.now(); S.fx('thump'); return back('Langkah ke-' + i + ' keluar dari peta!'); } if (rock(p)) { bonk = api.now(); S.fx('slam'); return back('Duk! Langkah ke-' + i + ' menabrak batu. Cari jalan memutar.'); } pos = p; S.fx('tap', 0, i); paint(); setTimeout(go, 300); })();
      },
      solve: function () { plan = path(); show(); pos = a.goal.slice(); won = true; paint(); }, wrong: function () { plan = [a.from[0] ? 3 : 1]; show(); }
    };
  };

  /* ================= 12. diagram batang ================= */
  // {data: [[emoji, nama, jumlah]], tally: true}
  function tally(n) { var h = '', x = 2, i; for (i = 0; i < n; i++) { if (i % 5 === 4) { h += '<path d="M' + (x - 25) + ' 17L' + (x - 1) + ' 3" />'; x += 7; } else { h += '<path d="M' + x + ' 2V18"/>'; x += 6; } } return '<svg class="tally" viewBox="0 0 ' + (x + 2) + ' 20" width="' + (x + 2) * 1.25 + '" height="25">' + h + '</svg>'; }
  TYPE.bars = function (a, z, api) {
    var d = a.data, n = d.length, v = d.map(function () { return 0; }), see = v.slice(), W = 340, x0 = 34, y0 = 196, u = 17.6, bw = (W - x0 - 6) / n, s = svg(W, 240, 'geser'), col = ['#3b82f6', '#ff7a1a', '#22a55a', '#c84bd8'], tb = api.el('table', 'data', d.map(function (q) { return '<tr><td>' + q[0] + ' ' + q[1] + '</td><td>' + (a.tally ? tally(q[2]) : q[2]) + '</td></tr>'; }).join(''));
    function paint() { var h = '', i; for (i = 0; i <= 10; i++) h += '<path d="M' + x0 + ' ' + (y0 - i * u) + 'H' + (W - 4) + '" stroke="' + (i % 2 ? '#e6eef7' : '#b7c9de') + '" stroke-width="1.5"/>' + (i % 2 ? '' : T(20, y0 - i * u + 6, i)); d.forEach(function (q, k) { var x = x0 + 8 + k * bw, y = y0 - v[k] * u; h += '<rect x="' + x + '" y="' + y + '" width="' + (bw - 16) + '" height="' + v[k] * u + '" rx="4" fill="' + col[k] + '"/><rect x="' + (x - 3) + '" y="' + (y - 7) + '" width="' + (bw - 10) + '" height="14" rx="7" fill="#ffc629" stroke="#0b2447" stroke-width="2.5"/>' + T(x + bw / 2 - 8, y0 + 34, q[0], 'text-anchor="middle" class="em"'); }); s.innerHTML = h + '<path d="M' + x0 + ' 12V' + y0 + 'H' + (W - 4) + '" fill="none" stroke="#0b2447" stroke-width="3"/>'; }
    var cur = -1; grab(s, W, function (x, y, k) { if (k === 'd') cur = Math.max(0, Math.min(n - 1, Math.floor((x - x0) / bw))); if (k === 'u' || cur < 0) { cur = -1; return; } var q = Math.max(0, Math.min(10, Math.round((y0 - y) / u))); if (q !== v[cur]) { v[cur] = q; S.fx('tap', 0, q); paint(); } });
    z.appendChild(tb); z.appendChild(s); z.appendChild(api.el('p', 'kecilan', 'Geser pegangan kuning naik atau turun.')); paint();
    return {
      draw: function (L, g, P0, S0, t) { var w = 4.4 / n; L.box(P0, 0, TOP + .06, 0, 4.7, .1, 1.7, S0.frame); d.forEach(function (q, k) { see[k] += (v[k] - see[k]) * .16; var x = (k - (n - 1) / 2) * w, h = see[k] * .2, j; for (j = 0; j < Math.ceil(see[k] - .02); j++) { var hh = Math.min(1, see[k] - j); L.box(P0, x, TOP + .11 + (j + hh / 2) * .2, 0, w * .62, .19 * hh, .8, col[k], .1); } vox(L, P0, q[0], x, TOP + .13 + h + (t - api.okAt < 3 ? Math.abs(Math.sin(t * 7 + k)) * .25 : 0), 0, .6, 1, t - api.badAt < 1.2 && v[k] !== q[2] ? Math.sin(t * 24) * .5 : 0); }); },
      check: function (cb) { if (!v.some(Boolean)) return cb('Naikkan dulu batangnya.', null); for (var i = 0; i < n; i++) if (v[i] !== d[i][2]) return cb(false, 'Batang ' + d[i][0] + ' <b>' + d[i][1] + '</b> menunjukkan ' + v[i] + '. Itu ' + (v[i] > d[i][2] ? 'terlalu tinggi.' : 'terlalu pendek.')); cb(true); },
      solve: function () { v = d.map(function (q) { return q[2]; }); paint(); }, wrong: function () { v = d.map(function (q) { return q[2] === 1 ? 2 : 1; }); paint(); }
    };
  };

  window.DBTangan = { play: play, vox: vox, voxOf: voxOf, fr: fr, table: table, TOP: TOP, TYPE: TYPE, LIST: {}, get now() { return T0; } };
})();
