/*
 * PENJAGA ANGKA · game petualangan untuk SEMUA materi Math
 * --------------------------------------------------------
 * Satu materi = satu pulau (otomatis dari shared/menu-data.js, lihat penjaga-angka.soal.js).
 * Jalur tiap pulau: Kemah Guru → Duel (pilihan ganda) → Peti Terkunci (isian) → Jembatan (3 soal sejenis) → Kabut Besar (campuran, tanpa bantuan).
 * Jawaban salah tidak membuat kalah: Tiko menjelaskan + ilustrasi, lalu muncul soal serupa. Tidak ada batas waktu.
 * Tempat khusus: Gua Campuran (10 soal harian, yang pernah salah dulu), Menara EASE (soal ujian asli per lantai), Naga Kabut (satu soal tiap pulau).
 * Sekitar 25% soal mengulang pulau lain yang sudah dimainkan. Pendekar, koin, dan toko sama dengan Penjaga Waktu.
 * Butuh: penjaga.inti.js, penjaga-waktu.{figur,fx,dunia,misi}.js, penjaga-angka.{soal,dunia}.js, shared/{progress,menu-data,topic,math-widgets}.js
 */
(function () {
  'use strict';
  var ID = 'math/penjaga-angka', P = window.TamanProgress, F = window.PWFigur, FX = window.PWFx, Q = window.PASoal, W2 = window.PADunia, TT = window.TamanTopic;
  var FIN = 'akhir', SP = { cave: { id: 'gua' }, tower: { id: 'menara' }, dragon: { id: FIN } }, PAPERS = [];   // tempat khusus; id = kunci tema dan kunci simpanan
  var game = document.getElementById('game'), run = 0, LIST = [], BY = {}, TH = {}, keyFn = null, M;

  /* ================= data tersimpan: catatan sendiri + dompet bersama ================= */
  var wallet = window.PWInti.load(), save = Object.assign({ ch: {}, st: {}, errs: {}, seen: {} }, P.getData(ID));
  window.PWInti.SHARED.forEach(function (k) { Object.defineProperty(save, k, { enumerable: false, get: function () { return wallet[k]; }, set: function (v) { wallet[k] = v; } }); });
  function store() {
    P.setData(window.PWInti.WID, wallet); P.setData(ID, save);
    P.setStars(ID, LIST.reduce(function (s, x) { return s + (save.ch[x.id] || 0); }, save.ch[FIN] || 0), LIST.length * 3 + 3);
  }

  var I = window.PWInti({
    save: save, store: store, title: '🏝️ Penjaga Angka', story: 'Raja Kabut pergi, tetapi kabutnya menutupi Kepulauan Angka!',
    needles: function () { return LIST.filter(function (x) { return save.ch[x.id]; }).map(function (x) { return TH[x.id].needle; }); },
    more: function () { return LIST.some(function (x) { return !save.ch[x.id]; }) ? ' (taklukkan pulau untuk warna baru)' : ''; },
    begin: function () { islandScreen(LIST[0]); }, map: function () { mapScreen(); }, leave: function () { run++; keyFn = null; }
  });
  var el = I.el, esc = I.esc, pick = I.pick, shuffle = I.shuffle, stage = I.stage, COIN = I.COIN, SND = I.SND, lv = I.lv, nav = I.nav, coinBtn = I.coinBtn;
  function screen() { keyFn = null; TT.mute = !save.sound; I.screen(); I.coinLabel(); }
  document.getElementById('nav-sound').addEventListener('click', function () { TT.mute = !save.sound; });
  document.addEventListener('keydown', function (e) { if (keyFn && !e.ctrlKey && !e.metaKey && !e.altKey) keyFn(e); });

  /* ================= titik di setiap pulau ================= */
  var ORDER = ['camp', 'duel', 'chest', 'bridge', 'boss'];
  var NODE = {
    camp: { icon: '🏕️', t: 'Kemah Guru', d: 'Belajar dulu dengan gambar yang bisa dicoba. Boleh dilewati kalau sudah paham.', go: '🏕️ Masuk kemah' },
    duel: { icon: '⚔️', t: 'Duel', d: 'Lawan 5 Kabut kecil. Petunjuk dan gambar boleh dipakai.', go: '⚔️ Mulai duel', n: 5, type: 'mcq', mix: [3] },
    chest: { icon: '🗝️', t: 'Peti Terkunci', d: 'Buka 4 gembok dengan mengetik jawabannya.', go: '🗝️ Buka peti', n: 4, type: 'short', mix: [2] },
    bridge: { icon: '🌉', t: 'Jembatan', d: 'Pasang 3 papan dengan 3 soal sejenis, lalu menyeberang.', go: '🌉 Bangun jembatan', n: 3, mix: [] },
    boss: { icon: '👾', t: 'Kabut Besar', d: '8 soal campuran tanpa bantuan. Di sini bintangnya!', go: '👾 Lawan Kabut Besar', n: 8, mix: [2, 4, 6] },
    cave: { icon: '💎', t: 'Gua Campuran', n: 10 }, tower: { icon: '🗼', t: 'Menara EASE', n: 5 }, dragon: { icon: '🐉', t: 'Naga Kabut', n: 8 }
  };
  function st(x) { return save.st[x.id] = save.st[x.id] || {}; }
  function opened(x, node) { var i = ORDER.indexOf(node); return i < 2 || !!save.ch[x.id] || !!st(x)[ORDER[i - 1]]; }
  function current(x) { return save.ch[x.id] ? null : ORDER.filter(function (n) { return n === 'boss' ? !save.ch[x.id] : !st(x)[n]; })[0] || null; }
  function freeAll() { return LIST.every(function (x) { return save.ch[x.id]; }); }
  function day() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function floors(p) { return (save.tower = save.tower || {})[p.id] = (save.tower || {})[p.id] || []; }   // bintang per lantai
  function played(x) { return !!(save.ch[x.id] || (save.st[x.id] || {}).duel); }

  // pulau yang disarankan + alasannya
  function suggest() {
    function best(score) { var b = null; LIST.forEach(function (x) { var s = score(x); if (s > 0 && (!b || s > b.s)) b = { x: x, s: s }; }); return b && b.x; }
    var x = best(function (i) { return !save.ch[i.id] && save.st[i.id] && Object.keys(save.st[i.id]).length; });
    if (x) return { x: x, why: 'Lanjutkan perjalananmu' };
    x = best(function (i) { var r = (save.hist || []).filter(function (h) { return h[0] === i.id; }).slice(-16), w = r.length >= 4 ? r.filter(function (h) { return !h[1]; }).length / r.length : 0; return w >= 0.25 ? w : 0; });
    if (x) return { x: x, why: 'Perlu dilatih lagi' };
    x = best(function (i) { var n = Q.wrongCount(i); return !save.ch[i.id] && n >= 3 ? n : 0; });
    if (x) return { x: x, why: 'Banyak salah di Latihan' };
    x = LIST.filter(function (i) { return !save.ch[i.id]; })[0];
    if (x) return { x: x, why: 'Mulai di sini' };
    x = best(function (i) { return 3 - save.ch[i.id]; });
    return x ? { x: x, why: 'Kejar 3 bintang' } : { x: LIST[new Date().getDate() % LIST.length], why: 'Latihan hari ini' };
  }

  /* ================= LAYAR: peta kepulauan ================= */
  function starsHTML(n) { return '<div class="st" aria-label="' + n + ' dari 3 bintang">' + '⭐'.repeat(n) + '<span style="opacity:.28">' + '⭐'.repeat(3 - n) + '</span></div>'; }
  function mapScreen() {
    if (location.hash) history.replaceState(null, '', location.pathname);
    screen(); nav(false); M.ensure(); I.dropToasts('di peta');
    var v = el('section', 'village sea'), top = el('div', 'village-top'), sg = suggest(), won = LIST.filter(function (x) { return save.ch[x.id]; }).length;
    top.appendChild(stage(I.heroFig()));
    var t = el('div', '', '<b style="font-size:20px">Halo, ' + esc(save.hero.name) + '!</b><p style="font-size:15px">' + (won === LIST.length ? save.ch[FIN] ? 'Kepulauan Angka sudah bebas dari kabut! Ulangi untuk bintang dan koin.' : 'Semua pulau bebas! Sekarang hadapi <b>Naga Kabut</b>.' : 'Bebaskan ' + LIST.length + ' pulau dari kabut. Pilih pulau mana saja.') + '</p><p class="goal">' + I.goalText() + '</p>'); t.style.flex = '1';
    var bx = el('div', 'vt-btns');
    [['🛒 Hero Shop', function () { I.shopScreen(); }, ' shop-b'], ['📖 Album', function () { screen(); nav(true); game.appendChild(M.album()); }], ['🎨 Ubah', I.makerScreen]].forEach(function (b) {
      var c = el('button', 'chip' + (b[2] || ''), b[0]); c.addEventListener('click', function () { SND.tap(); b[1](); }); bx.appendChild(c);
    });
    top.appendChild(t); top.appendChild(bx); v.appendChild(top);
    function claimed(b) { FX.coins(b, coinBtn, 5); SND.buy(); I.coinLabel(); v.querySelector('.misi').replaceWith(M.panel(claimed)); }
    v.appendChild(M.panel(claimed));
    var g = el('div', 'isles');
    LIST.forEach(function (x) {
      var T = TH[x.id], s = save.ch[x.id] || 0, done = ORDER.filter(function (n) { return n === 'boss' ? s : st(x)[n]; }).length, b = el('button', 'isle' + (x === sg.x ? ' next' : '') + (s ? ' free' : ''));
      if (x === sg.x) b.appendChild(el('span', 'flag', sg.why));
      b.appendChild(el('div', 'isle-pic', W2.isle(T) + (s ? '' : '<i class="fog f-a"></i><i class="fog f-b"></i>')));
      b.appendChild(el('div', 'isle-t', '<h2>' + T.icon + ' ' + T.name + '</h2><p>Unit ' + x.unit + ' · ' + x.title + '</p>' + starsHTML(s) + '<div class="dots" aria-label="' + done + ' dari 5 titik">' + ORDER.map(function (n) { return '<i class="' + ((n === 'boss' ? s : st(x)[n]) ? 'on' : '') + '"></i>'; }).join('') + '</div>'));
      b.addEventListener('click', function () { SND.tap(); islandScreen(x); });
      g.appendChild(b);
    });
    if (won) { v.appendChild(places()); v.appendChild(g); } else { v.appendChild(g); v.appendChild(places()); }   // pemain baru melihat pulau dulu
    game.appendChild(v);
    var pr = el('button', 'parent-l', '👨‍👩‍👧 Laporan untuk orang tua'); pr.addEventListener('click', reportScreen); game.appendChild(pr);
    M.badges();
  }
  function places() {   // tiga tempat khusus
    var box = el('div', 'places'), fl = PAPERS.reduce(function (a, p) { var s = floors(p); return [a[0] + s.filter(Boolean).length, a[1] + p.floors.length]; }, [0, 0]), fr = freeAll(), left = LIST.filter(function (x) { return !save.ch[x.id]; }).length, done = (save.cave || {}).d === day();
    [['cave', done ? 'Selesai hari ini. Besok ada soal baru!' : '10 soal dari semua pulau. Bonus harian +' + COIN(60), function () { caveScreen(); }, done ? '' : 'Hari ini'],
      ['tower', 'Soal EASE asli · lantai ' + fl[0] + '/' + fl[1], function () { towerScreen(); }, ''],
      ['dragon', fr ? save.ch[FIN] ? starsHTML(save.ch[FIN]) : 'Semua pulau bebas. Saatnya bertarung!' : '🔒 Bebaskan ' + left + ' pulau lagi', function () { dragonScreen(); }, fr && !save.ch[FIN] ? 'Siap!' : '']
    ].forEach(function (p) {
      var T = TH[SP[p[0]].id], b = el('button', 'isle place' + (p[3] ? ' next' : '') + (p[0] === 'dragon' && !fr ? ' shut' : ''));
      if (p[3]) b.appendChild(el('span', 'flag', p[3]));
      b.appendChild(el('div', 'isle-pic', W2.isle(T))); b.appendChild(el('div', 'isle-t', '<h2>' + T.icon + ' ' + T.name + '</h2><p>' + p[1] + '</p>'));
      b.addEventListener('click', function () { SND.tap(); p[2](); }); box.appendChild(b);
    });
    return box;
  }
  function placeTop(T, html) {   // kepala layar tempat khusus, sama gayanya dengan pulau
    run++; screen(); nav(true); coinBtn.disabled = false;
    var top = el('section', 'isle-top spec'); sky(top, T); top.appendChild(el('div', 'isle-pic', W2.isle(T))); top.appendChild(stage(F.lite(T.teacher(), 2)));
    top.appendChild(el('div', 'isle-say', '<h1>' + T.icon + ' ' + T.name + '</h1><p><b>' + (T.who === 'Naga Awan' && !save.ch[FIN] ? 'Tiko' : T.who) + ':</b> “' + html + '”</p>')); game.appendChild(top);
  }
  function caveScreen() {
    var T = TH.gua, done = (save.cave || {}).d === day(); placeTop(T, T.hi);
    var old = LIST.reduce(function (n, x) { return n + Q.wrongCount(x); }, 0), c = el('section', 'card-w center', '<h2>' + (done ? 'Gua hari ini sudah selesai ✔️' : 'Gua hari ini siap dijelajahi') + '</h2><p>' + (old ? 'Ada <b>' + old + ' jenis soal</b> yang pernah salah. Jawab benar di sini supaya hilang dari daftar.' : 'Tidak ada soal yang tersisa dari kesalahan lama. Hebat!') + '</p><p>' + (done ? 'Kamu boleh masuk lagi untuk berlatih. Bonus ' + COIN(60) + ' ada lagi besok.' : 'Bonus hari ini: <b>+' + COIN(60) + '</b>') + '</p>');
    var b = el('button', 'big-btn', '💎 Masuk gua'); b.addEventListener('click', function () { SND.hit(); play(SP.cave, 'cave'); }); c.appendChild(b); game.appendChild(c);
  }
  function towerScreen() {
    placeTop(TH.menara, TH.menara.hi);
    PAPERS.slice().reverse().forEach(function (p) {
      var s = floors(p), c = el('section', 'card-w'), g = el('div', 'floors'), sum = s.reduce(function (a, b) { return a + (b || 0); }, 0);
      c.appendChild(el('h2', '', '📝 ' + p.name + ' <span class="sub">⭐ ' + sum + '/' + p.floors.length * 3 + '</span>'));
      p.floors.forEach(function (f, i) {
        var ok = !i || s[i - 1], b = el('button', 'floor' + (s[i] ? ' done' : '') + (ok ? '' : ' shut'), '<b>' + (ok ? '' : '🔒 ') + 'Lantai ' + (i + 1) + '</b><small>' + f.length + ' soal</small>' + starsHTML(s[i] || 0)); b.disabled = !ok;
        b.addEventListener('click', function () { SND.hit(); play(SP.tower, 'tower', { paper: p, floor: i }); }); g.appendChild(b);
      });
      c.appendChild(g); game.appendChild(c);
    });
    if (!PAPERS.length) game.appendChild(el('section', 'card-w', '<p>Soal EASE belum bisa dimuat. Periksa sambungan internet, lalu buka lagi.</p>'));
  }
  function dragonScreen() {
    var fr = freeAll(), T = TH[FIN], c = el('section', 'card-w center'), row = el('div', 'gurus'); placeTop(T, save.ch[FIN] ? T.say : T.hi);
    if (!save.ch[FIN]) { var f = game.querySelector('.isle-top .stage'); f.innerHTML = ''; f.appendChild(F.lite(W2.dragon(LIST.map(function (x) { return TH[x.id].icon; }), false), 2)); }
    LIST.forEach(function (x) { var s = stage(F.lite(TH[x.id].teacher(), 2)); if (!save.ch[x.id]) s.className += ' away'; row.appendChild(s); });
    c.appendChild(el('h2', '', fr ? 'Semua penjaga pulau ada di pihakmu!' : 'Penjaga pulau yang sudah bergabung: ' + LIST.filter(function (x) { return save.ch[x.id]; }).length + '/' + LIST.length)); c.appendChild(row);
    c.appendChild(el('p', '', fr ? 'Satu soal dari setiap pulau, tanpa bantuan. Setiap jawaban benar merebut kembali satu lambang pulau.' : 'Kalahkan Kabut Besar di semua pulau dulu. Yang belum: <b>' + LIST.filter(function (x) { return !save.ch[x.id]; }).map(function (x) { return TH[x.id].name; }).join(', ') + '</b>.'));
    var b = el('button', 'big-btn', fr ? '🐉 Hadapi Naga Kabut!' : '🔒 Belum terbuka'); b.disabled = !fr; b.addEventListener('click', function () { SND.hit(); play(SP.dragon, 'dragon'); }); c.appendChild(b); game.appendChild(c);
  }
  function reportExtra() {   // bagian tambahan laporan: ujian asli + pemeriksa soal
    var d = el('div'); d.appendChild(el('h2', 'alb-h', 'Soal EASE asli (Menara)'));
    PAPERS.forEach(function (p) { var ok = (save.easeOk || {})[p.id] || {}, tot = p.floors.reduce(function (a, f) { return a + f.length; }, 0), n = Object.keys(ok).length, r = Object.keys(ok).filter(function (k) { return ok[k]; }).length; d.appendChild(el('div', 'skill', '<div>' + p.name + '</div><div class="misi-bar ' + (n ? r / n >= 0.8 ? 'ok' : r / n >= 0.6 ? 'mid' : 'low' : 'na') + '"><i style="transform:scaleX(' + (n ? r / n : 0) + ')"></i></div><div class="lab">' + (n ? r + ' benar dari ' + n + ' soal (total ' + tot + ')' : 'Belum dicoba') + '</div>')); });
    d.appendChild(el('p', 'sub', 'Dihitung dari jawaban pertama pada percobaan terakhir setiap soal.'));
    var a = el('a', 'door card-w', '<b>🔍 Periksa semua soal ➡️</b><span>Lihat soal, jawaban, dan penjelasan setiap pulau. Untuk orang tua.</span>'); a.href = 'periksa-soal.html'; a.style.marginTop = '14px'; d.appendChild(a);
    return d;
  }
  function reportScreen() { screen(); nav(!!save.hero); game.appendChild(M.report()); }

  /* ================= LAYAR: jalur di dalam pulau ================= */
  function islandScreen(x) {
    run++; screen(); nav(true); coinBtn.disabled = false;
    var T = TH[x.id], cur = current(x) || 'boss', s = save.ch[x.id] || 0, sel = cur;
    var top = el('section', 'isle-top'); sky(top, T);
    top.appendChild(el('div', 'isle-pic', W2.isle(T))); top.appendChild(stage(F.lite(T.teacher(), 2)));
    top.appendChild(el('div', 'isle-say', '<h1>' + T.icon + ' ' + T.name + '</h1><p><b>' + T.who + ':</b> “' + (s ? T.say : T.hi) + '”</p>' + starsHTML(s)));
    game.appendChild(top);
    var c = el('section', 'card-w'), path = el('div', 'path'), info = el('div', 'path-info'), btn = {};
    ORDER.forEach(function (n, i) {
      var ok = opened(x, n), done = n === 'boss' ? s : st(x)[n], b = el('button', 'stop' + (done ? ' done' : '') + (ok ? '' : ' shut'), '<span class="ic">' + (ok ? NODE[n].icon : '🔒') + '</span><b>' + NODE[n].t + '</b>');
      if (n === cur) b.insertBefore(stage(F.lite(I.heroFig(), 3)), b.firstChild);
      b.addEventListener('click', function () { SND.tap(); sel = n; show(); });
      btn[n] = b; path.appendChild(b);
    });
    function show() {
      ORDER.forEach(function (n) { btn[n].classList.toggle('on', n === sel); btn[n].setAttribute('aria-pressed', n === sel); });
      var N = NODE[sel], ok = opened(x, sel), b = el('button', 'big-btn', ok ? N.go : '🔒 Selesaikan ' + NODE[ORDER[ORDER.indexOf(sel) - 1]].t + ' dulu');
      info.innerHTML = '<div><h2>' + N.icon + ' ' + N.t + '</h2><p>' + N.d + '</p></div>'; b.disabled = !ok;
      b.addEventListener('click', function () { SND.hit(); if (sel === 'camp') campScreen(x, 0); else play(x, sel); });
      info.appendChild(b);
    }
    show(); c.appendChild(path); c.appendChild(info); game.appendChild(c);
    if (T.door) { var d = el('a', 'card-w door', '<b>' + T.door[1] + ' ➡️</b><span>' + T.door[2] + '</span>'); d.href = T.door[0]; game.appendChild(d); }
  }
  function sky(box, T) { ['--n1', '--n2', '--d1', '--d2'].forEach(function (k, i) { box.style.setProperty(k, T.sky[i]); }); if (T.ground) { box.style.setProperty('--g1', T.ground[0]); box.style.setProperty('--g2', T.ground[1]); } }

  /* ================= LAYAR: Kemah Guru (memakai penjelasan halaman bahasan) ================= */
  function campScreen(x, page) {
    var my = ++run, T = TH[x.id], pg = x.pages[page]; screen(); nav(true);
    var h = el('section', 'card-w camp'); h.appendChild(stage(F.lite(T.teacher(), 2)));
    h.appendChild(el('div', '', '<h1>🏕️ Kemah Guru</h1><p><b>' + T.who + ':</b> “' + T.hi + '”</p>')); game.appendChild(h);
    if (x.pages.length > 1) {
      var tabs = el('div', 'tabs'); x.pages.forEach(function (p, i) { var b = el('button', 'chip' + (i === page ? ' on' : ''), p.icon + ' ' + p.title); b.addEventListener('click', function () { SND.tap(); campScreen(x, i); }); tabs.appendChild(b); }); game.appendChild(tabs);
    }
    var box = el('div', 'lesson', '<p class="card-w">Guru sedang menyiapkan papan tulis…</p>'); game.appendChild(box);
    var skip = el('button', 'big-btn alt', '✔️ Sudah paham, lanjut'); skip.addEventListener('click', function () { leave(false); }); game.appendChild(skip);
    function leave(full) {
      var s = st(x); if (full && !s.read) { s.read = 1; save.coins += 20; FX.coins(box, coinBtn, 4); SND.buy(); I.toast('🏕️ Belajar sampai selesai! +' + COIN(20)); }
      s.camp = 1; store(); islandScreen(x);
    }
    function failed(own) { box.innerHTML = ''; var a = el('a', 'card-w door', own ? '<b>🎮 Main ' + esc(pg.title) + ' ➡️</b><span>Materi ini punya permainan belajar sendiri. Coba di sana, lalu kembali ke pulau ini untuk duel.</span>' : '<b>📖 Buka penjelasan ' + esc(pg.title) + ' ➡️</b><span>Penjelasan tidak bisa dimuat di sini, tapi bisa dibuka di halamannya.</span>'); a.href = '../' + pg.href; box.appendChild(a); }
    fetch('../' + pg.href).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      if (my !== run) return;
      var doc = new DOMParser().parseFromString(t, 'text/html'), steps = doc.querySelector('.steps'); if (!steps) return failed(true);
      box.innerHTML = ''; box.appendChild(document.importNode(steps, true));
      // skrip kecil halaman itu (isi tabel, kosakata) dijalankan dengan init pengganti
      var me = Object.assign({}, TT, { init: function (cfg) { TT.mountVocab(cfg.vocab); } });
      [].forEach.call(doc.querySelectorAll('body script:not([src])'), function (s) { try { new Function('TamanTopic', s.textContent)(me); } catch (e) { /* langkah lain tetap tampil */ } });
      TT.mountSteps(box, function () { leave(true); }, 'Siap Duel! ⚔️');
    }).catch(function () { if (my === run) failed(); });
  }

  /* ================= PANGGUNG: duel & bos, peti, jembatan =================
     Setiap panggung: {box, from (asal koin), start(slot), hit(benar, terakhir, jurus, slot) → {hit, end}} */
  function heroIn(me) { me.appendChild(F.lite(I.heroFig(), 3)); }
  function fight(x, boss, later, naga) {   // naga = daftar ikon pulau untuk pertarungan terakhir
    var T = TH[x.id], fog = T.fog, A = I.makeArena('pa', W2.scene(T)); sky(A.box, T); heroIn(A.me);
    function show(f) { A.foe.innerHTML = ''; A.foe.appendChild(F.lite(f, 2)); A.foe.classList.remove('enter'); void A.foe.offsetWidth; A.foe.classList.add('enter'); }
    return { box: A.box, from: A.foe, light: A.light,
      start: function (slot, q) {
        if (naga) { if (!slot) show(W2.dragon(naga, false)); return; }
        if (!x.src && TH[q._isl]) fog = { c: TH[q._isl].fog.c, s: [x === SP.tower ? slot + 1 : TH[q._isl].fog.s[slot % TH[q._isl].fog.s.length]] };   // tempat khusus: Kabut berwarna pulau asal soalnya
        if (!boss || !slot) show(F.monster(fog, boss));
      },
      hit: function (ok, last, jurus, slot) {
        var kill = ok && (last || !boss), f = FX.attack(A.box, A.me, A.foe, { ok: ok, kill: kill, move: jurus, name: I.moveName(jurus), tier: I.moveTier(jurus), color: save.hero.needle, foeColors: fog.c });
        if (naga && ok) later(function () { var i = A.foe.querySelector('.f' + slot); if (i) i.style.visibility = 'hidden'; }, f.hit);
        if (kill) later(function () { A.foe.classList.remove('enter'); A.foe.innerHTML = ''; A.foe.appendChild(F.lite(naga ? W2.dragon([], true) : F.cloud(false), 2)); FX.appear(A.foe); }, f.gone || f.hit + 60);
        return f;
      } };
  }
  function vault(x, n, later) {
    var T = TH[x.id], A = I.makeArena('pa', W2.scene(T)), c = W2.chest(n); sky(A.box, T); heroIn(A.me); A.foe.appendChild(c);
    return { box: A.box, from: A.foe, light: A.light, start: function () {},
      hit: function (ok, last, jurus, slot) {
        var f = FX.attack(A.box, A.me, A.foe, { ok: ok, move: jurus, name: I.moveName(jurus), tier: I.moveTier(jurus), color: save.hero.needle, foeColors: ['#E2E8F0', '#94A3B8'] });
        if (ok) later(function () { var k = c.querySelector('.k' + slot); if (k) k.classList.add('off'); }, f.hit + 40);
        if (last) { later(function () { c.classList.add('open'); SND.buy(); }, f.hit + 520); f.end += 500; }
        return f;
      } };
  }
  function crossing(x, n, later) {
    var T = TH[x.id], b = W2.bridge(T, n), me = el('div', 'walker stage'), gu = el('div', 'walker stage goal'), at = 0, lit = 0, A = null; sky(b, T);
    gu.appendChild(F.lite(T.teacher(), 2)); heroIn(me); b.appendChild(gu); b.appendChild(me);
    function place() { var w = b.clientWidth, p = at === 0 ? 0.12 : at > n ? 0.8 : 0.24 + (at - 0.5) * 0.52 / n; me.style.transform = 'translateX(' + (w * p).toFixed(1) + 'px)'; }
    function go(i) { at = i; place(); var y = me.querySelector('.bod'); if (y.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) y.animate([{ transform: 'none' }, { transform: 'translateY(8px) scaleY(.9)', offset: 0.18 }, { transform: 'translateY(-44px) scaleY(1.06)', offset: 0.52 }, { transform: 'translateY(4px) scaleY(.94)', offset: 0.86 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' }); }
    var ro = window.ResizeObserver && new ResizeObserver(place); if (ro) ro.observe(b);
    // jurus sinematik: Kabut muncul menghalangi jembatan, jembatan diganti sebentar dengan arena pertarungan, lalu papan dipasang
    function blast(jurus) {
      A = I.makeArena('pa', W2.scene(T)); sky(A.box, T); A.light(lit); heroIn(A.me); A.foe.appendChild(F.lite(F.monster(T.fog, false), 2));
      b.style.display = 'none'; b.parentNode.insertBefore(A.box, b.nextSibling);
      var f = FX.attack(A.box, A.me, A.foe, { ok: true, kill: true, move: jurus, name: I.moveName(jurus), tier: I.moveTier(jurus), color: save.hero.needle, foeColors: T.fog.c });
      later(function () { if (A) { A.box.remove(); A = null; } b.style.display = ''; place(); }, f.end);
      return f;
    }
    var S = { start: place,
      get box() { return A ? A.box : b; }, get from() { return A ? A.foe : gu; },
      light: function (v) { lit = v; b.querySelector('.dawn').style.opacity = v; b.querySelector('.moon').style.transform = 'translateY(' + (14 + v * 190) + 'px)'; b.querySelector('.sun').style.transform = 'translateY(' + (205 - v * 190) + 'px)'; if (A) A.light(v); },
      hit: function (ok, last, jurus, slot) {
        var s = b.querySelectorAll('.slot')[slot], p = el('div', 'plank' + (ok ? '' : ' fall'));
        if (ok && jurus && window.PWJurus && window.PWJurus.has(jurus) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          var f = blast(jurus), w = f.end + 60;
          later(function () { s.appendChild(p); }, w); later(function () { go(slot + 1); }, w + 480); if (last) later(function () { go(n + 1); }, w + 1250);
          return { hit: f.hit, end: w + (last ? 1950 : 1150), ult: true };
        }
        s.appendChild(p);
        if (!ok) { later(function () { p.remove(); s.appendChild(el('div', 'splash', '<i></i><i></i><i></i>')); }, 620); later(function () { var w = s.querySelector('.splash'); if (w) w.remove(); }, 1300); return { hit: 560, end: 1000 }; }
        later(function () { go(slot + 1); }, 480);
        if (last) later(function () { go(n + 1); }, 1250);
        return { hit: 440, end: last ? 1950 : 1150 };
      } };
    return S;
  }

  /* ================= LAYAR: permainan ================= */
  function strip(h) { return String(h).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function play(x, node, at) {   // at = {paper, floor} untuk Menara EASE
    var my = ++run, N = NODE[node], T = TH[x.id], special = !!SP[node], boss = node === 'boss' || node === 'dragon', bare = boss || node === 'tower', bag = node === 'cave' ? Q.mix(save, N.n) : node === 'dragon' ? Q.each() : at ? at.paper.floors[at.floor] : null, n = bag ? bag.length : N.n, master = 0, slot = 0, first = true, miss = 0, clean = 0, combo = 0, best = 0, earned = 0, errs = {}, hints = lv('hint'), shields = lv('shield');
    var older = LIST.filter(function (o) { return o !== x && played(o); }), R = Q.run(save, x, older), kind = node === 'bridge' ? R.kind() : null, again = null;   // bare = tanpa bantuan, bag = soal yang sudah ditentukan, master = kesalahan lama yang sekarang benar
    screen(); nav(true); coinBtn.disabled = true;
    function later(fn, ms) { setTimeout(function () { if (my === run) fn(); }, ms); }
    var S = node === 'chest' ? vault(x, n, later) : node === 'bridge' ? crossing(x, n, later) : fight(x, boss, later, node === 'dragon' ? LIST.map(function (i) { return TH[i.id].icon; }) : null);
    var hp = el('div', 'hp'), step = el('div', 'steps-pw'), panel = el('section', 'card-w quest'), owl = stage(F.owl());
    S.box.appendChild(hp); S.box.appendChild(step); game.appendChild(S.box); game.appendChild(panel);

    function pop(t) { var p = el('div', 'pop', t); S.box.appendChild(p); setTimeout(function () { p.remove(); }, 1150); }
    function earn(c) { var v = Math.round(c * (1 + lv('purse') / 10)); save.coins += v; earned += v; store(); return v; }
    function tiko(html, good) { var b = el('div', 'tiko' + (good ? ' good' : '')); b.appendChild(owl); b.appendChild(el('div', '', html)); b.setAttribute('role', 'status'); return b; }
    function hud() {
      var p = '', i, lab = { duel: ['Kabut ', T.name], chest: ['Gembok ', 'Peti Terkunci'], bridge: ['Papan ', 'Jembatan'], boss: ['Serangan ', 'Kabut Besar'], cave: ['Kabut ', T.name], tower: ['Soal ', at ? at.paper.name + ' · Lantai ' + (at.floor + 1) : ''], dragon: ['Lambang ', T.name] }[node];
      for (i = 0; i < n; i++) p += '<i class="' + (i < n - slot ? '' : 'off') + '"></i>';
      hp.innerHTML = lab[1] + '<div class="pips">' + p + '</div>';
      step.innerHTML = lab[0] + Math.min(slot + 1, n) + '/' + n + (bare && miss < 2 ? '<span class="lbl"> · tanpa bantuan</span>' : '') + (combo > 1 ? '<br>🔥 ' + combo + ' beruntun' + (shields ? ' 🛡️' : '') : '');
      S.light(slot / n);
    }
    function next() {
      if (slot >= n) return finish();
      var q = again ? R.like(again, N.type) : bag ? bag[slot] : kind ? R.from(kind) : R.next({ type: N.type, boss: boss, mix: N.mix.indexOf(slot) >= 0 });
      if (first) S.start(slot, q);
      hud(); again = null; ask(q);
    }

    function ask(q) {
      var aid = !bare || miss >= 2, lock = false, pad = q.type === 'short' && Q.accepted(q).some(Q.isNum), body = el('div', 'q-body' + (pad ? ' two' : '')), side = el('div', 'q-col'), seenPic = false, idText = q.qId && strip(q.qId) !== strip(q.q) ? q.qId : '';   // dua kali salah → bantuan muncul lagi
      panel.innerHTML = ''; panel.className = 'card-w quest' + (aid ? ' tr' : ''); body.appendChild(side); panel.appendChild(body);
      var tag = (q._isl === x.id ? '' : special ? '<span>' + TH[q._isl].icon + ' ' + TH[q._isl].name + '</span>' + (q._old && first ? '<span>🔁 Dulu pernah salah</span>' : '') : '<span>🔁 Ulangan dari ' + TH[q._isl].name + '</span>') + (q.ease ? '<span>📝 Soal asli EASE ' + q.ease + '</span>' : '');
      if (tag) side.appendChild(el('div', 'q-tags', tag));
      var hd = el('div', 'q-head', '<div class="q-text">' + q.q + ' </div>' + (idText ? '<div class="q-en id-t">🇮🇩 ' + idText + '</div>' : '')), sp = el('button', 'spk', '🔊');
      sp.setAttribute('aria-label', 'Bacakan soal'); sp.addEventListener('click', function () { TT.speak(q.q, 0.88, 'en'); }); hd.firstChild.appendChild(sp); side.appendChild(hd);
      if (q.visual) side.appendChild(el('div', 'q-pic', q.visual));

      var tools = el('div', 'opts tools'), zone = el('div', 'zone'), answers = el('div', 'answers');
      function tool(t, fn) { var b = el('button', 'chip', t); b.addEventListener('click', function () { SND.tap(); fn(b); }); tools.appendChild(b); return b; }
      function picture() {
        if (seenPic || !q.help) return; seenPic = true;
        var b = el('div', 'illus', q.help.caption ? '<p>🎬 ' + q.help.caption + '</p>' : ''), w = el('div'); b.appendChild(w); zone.appendChild(b);
        window.TamanWidgets.mount(w, q.help.widget, q.help.params);
      }
      if (aid) {
        if (q.hint) tool('💡 Petunjuk', function (b) { b.remove(); zone.insertBefore(tiko('💡 ' + q.hint), zone.firstChild); });
        if (q.help) tool('🎬 Lihat caranya', function (b) { b.remove(); picture(); });
      } else {
        if (idText) tool('🇮🇩 Terjemahan', function (b) { b.remove(); panel.classList.add('tr'); });
        if (hints > 0 && q.hint) tool('🦉 Owl Vision (' + hints + ')', function (b) { hints--; b.remove(); zone.insertBefore(tiko('💡 ' + q.hint), zone.firstChild); });
      }
      side.appendChild(tools); side.appendChild(zone); body.appendChild(answers);

      function answer(ok, right, mine) {
        if (lock) return; lock = true; keyFn = null; tools.remove();
        if (first) {
          M.record(q._isl, ok, q._key); Q.note(q, ok); if (ok && q._old) master++;
          if (at) { save.easeOk = save.easeOk || {}; (save.easeOk[at.paper.id] = save.easeOk[at.paper.id] || {})[q.id] = ok ? 1 : 0; store(); }
        }
        var was = first, last = ok && slot === n - 1, done = slot, note = '', jurus = '';
        if (ok) {
          if (first) { clean++; combo++; best = Math.max(best, combo); }
          jurus = first && (combo >= 2 || last) ? save.gear.move || '' : '';
        } else {
          miss++; errs[q._key] = (errs[q._key] || 0) + 1; save.errs[q._key] = (save.errs[q._key] || 0) + 1; store();
          if (first && combo > 1 && shields) { shields--; note = '<br>🛡️ Combo Shield menjaga ' + combo + ' beruntun!'; } else combo = 0;
        }
        var f = S.hit(ok, last, jurus, done), why = q.explainId || q.explain || '';
        if (ok && !f.ult) pop(node === 'bridge' ? 'Papan terpasang!' : jurus ? I.moveName(jurus) + '!' : pick(T.move));
        if (!f.ult) later(SND.swing, Math.max(0, f.hit - 130));
        if (ok) {
          var got = (first ? 10 : 5) + (first ? Math.min(combo - 1, 5) * 2 : 0); slot++; first = true; miss = 0;   // sama dengan Penjaga Waktu
          later(function () {
            var v = earn(got), g = el('div', 'gain', '+' + COIN(v)); if (!f.ult) SND.hit(); S.box.appendChild(g); setTimeout(function () { g.remove(); }, 1250);
            FX.coins(S.from, coinBtn, 4); later(function () { SND.coin(); I.coinLabel(); }, 620);
            hud(); M.tick({ c: q._isl, first: was, combo: combo, boss: boss && last });
            zone.insertBefore(tiko('<b>Tepat!</b> ' + why, true), zone.firstChild);
          }, f.hit + 20);
          more(last ? 'Lihat hadiah 🎁' : 'Lanjut ➡️', f.end);
        } else {
          first = false; again = q;
          later(function () {
            SND.block(); pop({ chest: 'Masih terkunci!', bridge: 'Papannya jatuh!' }[node] || 'Ditangkis!');
            zone.insertBefore(tiko((mine ? 'Jawabanmu: ' + esc(mine) + '. ' : '') + 'Yang benar: <b>' + right + '</b><br>' + why + note), zone.firstChild); picture();
          }, f.hit + 20);
          more('Coba soal serupa 💪', f.end);
        }
      }
      function more(t, ms) { later(function () { var b = el('button', 'big-btn alt', t); b.addEventListener('click', next); side.appendChild(b); b.focus({ preventScroll: true }); if (seenPic) zone.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); else b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, ms); }

      if (q.type === 'mcq') choices(q, answers, answer); else if (pad) keypad(q, answers, answer); else typing(q, answers, answer);
      window.PATest.now = { q: q, slot: slot, node: node };   // hanya untuk pengujian otomatis
    }

    /* ---- hasil ---- */
    function finish() {
      run++; keyFn = null; coinBtn.disabled = false;
      if (special) return finishPlace();
      var s = st(x), hits = earned, isNew = boss ? !save.ch[x.id] : !s[node], stars = clean >= 7 ? 3 : clean >= 5 ? 2 : 1, bonus = boss ? earn(stars * 20) : 0, firstB = isNew ? earn(boss ? 50 : 15) : 0;
      s[node] = 1;
      if (boss) {
        save.ch[x.id] = Math.max(save.ch[x.id] || 0, stars); if (clean === n) M.perfect();
        if (isNew) { save.needles = (save.needles || []).filter(function (k) { return k[0] !== T.needle[0]; }).concat([T.needle]); save.hero.needle = T.needle[0]; }
      }
      store(); SND.win(); screen(); nav(true);
      var head = { duel: 'Semua Kabut kecil jadi jernih! ⚔️', chest: 'Petinya terbuka! 🎁', bridge: 'Kamu sampai di seberang! 🌉', boss: T.name + ' bebas dari kabut! 🎉' }[node];
      var r = el('section', 'card-w result', '<h1>' + head + '</h1>' + (boss ? '<div class="stars" aria-label="' + stars + ' bintang">' + '⭐'.repeat(stars) + '<span style="opacity:.25">' + '⭐'.repeat(3 - stars) + '</span></div>' : '') + '<p>' + clean + ' dari ' + n + ' langsung benar di percobaan pertama.</p>');
      if (boss) { var g = el('div', 'gcard'); g.appendChild(stage(T.teacher())); g.appendChild(el('div', '', '<b>Kartu Guru</b><br>' + T.who)); r.appendChild(g); }
      else if (node === 'chest') { var b = el('div', 'gcard'), c = W2.chest(0); c.classList.add('open'); b.appendChild(stage(c)); r.appendChild(b); }
      function row(a, v) { return '<tr><td>' + a + '</td><td>' + COIN(v) + '</td></tr>'; }
      r.appendChild(el('table', 'tally', row('🎯 Jawaban benar', hits) + (boss ? row('⭐ Bonus ' + stars + ' bintang', bonus) : '') + (firstB ? row('🎉 Pertama kali selesai', firstB) : '') + row('Koin didapat', earned)));
      r.appendChild(el('p', '', (best > 1 ? '🔥 Beruntun terpanjang: <b>' + best + '</b>. ' : '') + I.goalText()));
      if (boss && isNew) r.appendChild(el('p', '', '🗡️ Warna senjata baru: <b style="color:' + T.needle[0] + '">' + T.needle[1] + '</b> sudah kamu pakai!'));
      var bad = Object.keys(errs).sort(function (a, b) { return errs[b] - errs[a]; })[0], ex = bad && Q.find(bad);
      if (ex) r.appendChild(el('p', '', '🔎 Latih lagi soal seperti ini: “' + strip(ex.q.qId || ex.q.q) + '”'));
      if (M.ready()) r.appendChild(el('p', 'goal', '🎁 Ada hadiah misi yang bisa diambil di <b>peta</b>!'));
      var bs = el('div', 'opts'); bs.style.justifyContent = 'center';
      function btn(t, fn, alt) { var b = el('button', 'big-btn' + (alt ? ' alt' : ''), t); b.addEventListener('click', fn); bs.appendChild(b); }
      var nx = ORDER[ORDER.indexOf(node) + 1], sg = suggest();
      if (nx) btn(NODE[nx].icon + ' ' + NODE[nx].t + ' ➡️', function () { play(x, nx); });
      else if (sg.x !== x) btn(TH[sg.x.id].icon + ' ' + TH[sg.x.id].name + ' ➡️', function () { islandScreen(sg.x); });
      btn('🏝️ Pulau ini', function () { islandScreen(x); }, true); btn('🔁 Ulangi', function () { play(x, node); }, true); btn('🗺️ Peta', mapScreen, true);
      r.appendChild(bs); game.appendChild(r); M.badges();
    }
    function finishPlace() {   // hasil Gua, Menara, dan Naga
      var hits = earned, rows = [], stars = 0, isNew = false, head, text = clean + ' dari ' + n + ' langsung benar di percobaan pertama.', pic = null, blade = null;
      if (node === 'cave') {
        isNew = (save.cave || {}).d !== day(); save.cave = { d: day(), n: ((save.cave || {}).n || 0) + (isNew ? 1 : 0) }; head = 'Gua Campuran selesai! 💎';
        if (isNew) rows.push(['🌞 Bonus hari ini', earn(60)]);
        text += master ? ' <b>' + master + ' soal yang dulu salah</b> sekarang sudah bisa! 🎉' : '';
      } else {
        stars = node === 'tower' ? clean === n ? 3 : clean >= n - 1 ? 2 : 1 : clean >= n - 1 ? 3 : clean >= n - 3 ? 2 : 1;
        if (node === 'tower') {
          var s = floors(at.paper), was = s.filter(Boolean).length; isNew = !s[at.floor]; s[at.floor] = Math.max(s[at.floor] || 0, stars); head = at.paper.name + ' · Lantai ' + (at.floor + 1) + ' selesai! 🗼';
          rows.push(['⭐ Bonus ' + stars + ' bintang', earn(stars * 15)]); if (isNew) rows.push(['🎉 Pertama kali selesai', earn(25)]);
          if (isNew && was + 1 === at.paper.floors.length) { rows.push(['🏁 Semua lantai ' + at.paper.name, earn(150)]); blade = T.needle; }
        } else {
          isNew = !save.ch[FIN]; save.ch[FIN] = Math.max(save.ch[FIN] || 0, stars); if (clean === n) M.perfect(); head = 'Naga Kabut menjadi Naga Awan! 🐉🎉'; pic = W2.dragon([], true);
          rows.push(['⭐ Bonus ' + stars + ' bintang', earn(stars * 40)]); if (isNew) { rows.push(['🏆 Pertama kali menang', earn(500)]); blade = T.needle; }
        }
      }
      if (blade && !(save.needles || []).some(function (k) { return k[0] === blade[0]; })) { save.needles = (save.needles || []).concat([blade]); save.hero.needle = blade[0]; } else blade = null;
      store(); SND.win(); screen(); nav(true);
      var r = el('section', 'card-w result', '<h1>' + head + '</h1>' + (stars ? '<div class="stars" aria-label="' + stars + ' bintang">' + '⭐'.repeat(stars) + '<span style="opacity:.25">' + '⭐'.repeat(3 - stars) + '</span></div>' : '') + '<p>' + text + '</p>');
      if (pic) { var g = el('div', 'gcard'); g.appendChild(stage(pic)); g.appendChild(el('div', '', '<b>Kartu Naga Awan</b><br>“' + T.say + '”')); r.appendChild(g); }
      r.appendChild(el('table', 'tally', [['🎯 Jawaban benar', hits]].concat(rows, [['Koin didapat', earned]]).map(function (w) { return '<tr><td>' + w[0] + '</td><td>' + COIN(w[1]) + '</td></tr>'; }).join('')));
      r.appendChild(el('p', '', (best > 1 ? '🔥 Beruntun terpanjang: <b>' + best + '</b>. ' : '') + I.goalText()));
      if (blade) r.appendChild(el('p', '', '🗡️ Warna senjata baru: <b style="color:' + blade[0] + '">' + blade[1] + '</b> sudah kamu pakai!'));
      var bad = Object.keys(errs).sort(function (a, b) { return errs[b] - errs[a]; })[0], ex = bad && Q.find(bad);
      if (ex) r.appendChild(el('p', '', '🔎 Latih lagi soal seperti ini: “' + strip(ex.q.qId || ex.q.q) + '” di <b>' + TH[ex.isl.id].name + '</b>'));
      if (M.ready()) r.appendChild(el('p', 'goal', '🎁 Ada hadiah misi yang bisa diambil di <b>peta</b>!'));
      var bs = el('div', 'opts'); bs.style.justifyContent = 'center';
      function btn(t, fn, alt) { var b = el('button', 'big-btn' + (alt ? ' alt' : ''), t); b.addEventListener('click', fn); bs.appendChild(b); }
      if (node === 'tower' && at.paper.floors[at.floor + 1]) btn('🗼 Lantai ' + (at.floor + 2) + ' ➡️', function () { play(x, 'tower', { paper: at.paper, floor: at.floor + 1 }); });
      if (node === 'tower') btn('🗼 Menara', towerScreen, true);
      if (ex) btn(TH[ex.isl.id].icon + ' ' + TH[ex.isl.id].name, function () { islandScreen(ex.isl); }, true);
      if (node !== 'cave') btn('🔁 Ulangi', function () { play(x, node, at); }, true);
      btn('🗺️ Peta', mapScreen, node !== 'cave'); r.appendChild(bs); game.appendChild(r); M.badges();
    }
    next();
  }

  /* ================= cara menjawab ================= */
  function choices(q, host, answer) {
    var ri = Q.right(q), idx = q.options.map(function (_, i) { return i; }), btn = [], pics = /<svg/.test(q.options.join('')), long = !pics && q.options.some(function (o) { return strip(o).length > 22; });
    if (!q.keepOrder) shuffle(idx);
    var mc = el('div', 'mc' + (pics ? ' pics' : long ? ' long' : ''));
    idx.forEach(function (i) {
      var t = q.optionsId && q.optionsId[i] !== q.options[i] ? '<small class="id-t">' + q.optionsId[i] + '</small>' : '', b = el('button', '', q.options[i] + t); btn[i] = b;
      b.addEventListener('click', function () { btn.forEach(function (z) { z.disabled = true; }); btn[ri].classList.add('right'); if (i !== ri) b.classList.add('wrong'); answer(i === ri, pics ? 'yang berwarna hijau' : q.options[ri]); });
      mc.appendChild(b);
    });
    host.appendChild(mc);
  }
  function unitOf(q) {   // satuan di belakang kotak jawaban, kalau jawaban tanpa satuan juga diterima
    var raw = [].concat(q.answer).map(String), plain = raw.some(function (a) { return /^[\d\s.,]+$/.test(a); }), u = '';
    if (plain) raw.some(function (a) { var m = a.match(/^[\d\s.,]+?\s?([a-zA-Z%°][^\d]*)$/); if (m) u = m[1]; return m; });
    return u;
  }
  function keypad(q, host, answer) {
    var isl = BY[q._isl], acc = Q.accepted(q), v = '', box = el('div', 'kp'), out = el('div', 'kp-out'), unit = unitOf(q), keys = el('div', 'kp-keys'), ok = el('button', 'big-btn', 'Cek ✔️');
    var plain = acc.some(function (a) { return /^[\d\s.,:\/\-%]+$/.test(a); }), ex = ['-', '/', ':', '%'].filter(function (c) { return isl.chars[c]; });   // tombol tambahan sama untuk semua soal pulau ini, jadi tidak membocorkan jawaban
    if (isl.chars['.'] && ex.indexOf(':') < 0) ex.push('.');
    var need = acc.filter(function (a) { return /^[\d\s.,:\/\-%]+$/.test(a); })[0] || ''; ['-', '/', ':', '%', '.'].forEach(function (c) { if (need.indexOf(c) >= 0 && ex.indexOf(c) < 0) ex.push(c); });   // tombol yang dibutuhkan selalu ada
    if (!plain) ex.push('a.m.', 'p.m.');
    function draw() { out.innerHTML = '<b>' + (v ? esc(v) : '<span>?</span>') + '</b>' + (unit ? ' <i>' + unit + '</i>' : ''); ok.disabled = !/\d/.test(v); }
    function put(c) { if (v.length < 12) { v += c.length > 1 ? ' ' + c : c === '-' ? '−' : c; SND.tap(); draw(); } }
    function back() { v = v.replace(/( [ap]\.m\.|.)$/, ''); SND.tap(); draw(); }
    function send() {
      if (!/\d/.test(v)) return;
      var good = acc.indexOf(window.TamanTopic.norm(v)) >= 0; [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = true; }); keys.remove(); ok.remove(); out.classList.add(good ? 'right' : 'wrong');
      answer(good, [].concat(q.answer)[0] + (unit && !/[a-z]/i.test([].concat(q.answer)[0]) ? ' ' + unit : ''), v);
    }
    ['7', '8', '9', '4', '5', '6', '1', '2', '3'].concat(ex, ['0']).forEach(function (c) { var b = el('button', /\d/.test(c) ? '' : 'x', c === '-' ? '−' : c); b.addEventListener('click', function () { put(c); }); keys.appendChild(b); });
    var del = el('button', 'x', '⌫'); del.setAttribute('aria-label', 'Hapus'); del.addEventListener('click', back); keys.appendChild(del);
    ok.addEventListener('click', send);
    box.appendChild(out); box.appendChild(keys); box.appendChild(ok); host.appendChild(box); draw();
    keyFn = function (e) {
      if (/^[0-9]$/.test(e.key) || ex.indexOf(e.key) >= 0) { e.preventDefault(); put(e.key); }
      else if (e.key === 'Backspace') { e.preventDefault(); back(); }
      else if (e.key === 'Enter' && !(document.activeElement && document.activeElement.tagName === 'BUTTON')) { e.preventDefault(); send(); }
    };
  }
  function typing(q, host, answer) {   // jawaban berupa kata
    var f = el('form', 'kp'), inp = el('input', 'kp-text'), ok = el('button', 'big-btn', 'Cek ✔️'); inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; inp.placeholder = 'Type your answer…'; inp.setAttribute('aria-label', 'Jawaban');
    f.appendChild(inp); f.appendChild(ok); host.appendChild(f);
    f.addEventListener('submit', function (e) { e.preventDefault(); var t = window.TamanTopic.norm(inp.value); if (!t) return; var good = Q.accepted(q).indexOf(t) >= 0; inp.disabled = true; ok.remove(); inp.classList.add(good ? 'right' : 'wrong'); answer(good, [].concat(q.answer)[0], inp.value); });
  }

  /* ================= mulai ================= */
  window.PATest = { play: play, island: islandScreen, camp: campScreen, SP: SP, cave: caveScreen, tower: towerScreen, dragon: dragonScreen, map: mapScreen, get papers() { return PAPERS; } };
  game.appendChild(el('section', 'card-w', '<p>Menyiapkan Kepulauan Angka…</p>')); coinBtn.hidden = true;
  Q.load(function () {
    LIST = Q.list; LIST.forEach(function (x, i) { BY[x.id] = x; TH[x.id] = W2.theme(x, i); });
    if (Q.bad.length) console.warn('Penjaga Angka: ' + Q.bad.length + ' soal/file dilewati', Q.bad);
    Object.keys(SP).forEach(function (k, i) { var id = SP[k].id; TH[id] = W2.theme({ id: id, title: NODE[k].t, desc: '' }, i); }); PAPERS = Q.papers();
    if (!LIST.length) { game.innerHTML = '<section class="card-w"><h1>Pulau belum bisa dimuat</h1><p>Periksa sambungan internet, lalu buka lagi halaman ini.</p></section>'; return; }
    M = window.PWMisi({ save: save, store: store, el: el, esc: esc, COIN: COIN, CH: TH, ALL: LIST.map(function (x) { return x.id; }), toast: I.toast, coins: I.coinLabel, card: function (c) { return stage(TH[c].teacher()); },
      game: 'Penjaga Angka', unit: 'pulau', expert: 'Ahli Angka', KING: FIN, kingName: 'Naga Kabut', extra: reportExtra, skip: ['gaya'], keep: 240, label: function (c) { return TH[c].icon + ' ' + TH[c].name; }, target: function () { return suggest().x.id; },
      badges: [['gua', '💎', 'Penjelajah Gua', 'Selesaikan Gua Campuran di 5 hari berbeda', function () { return (save.cave || {}).n >= 5; }], ['menara', '🗼', 'Puncak Menara', 'Selesaikan semua lantai satu ujian EASE', function () { return PAPERS.some(function (p) { return floors(p).filter(Boolean).length >= p.floors.length; }); }]],
      help: function (k) { var r = Q.find(k); return r && [TH[r.isl.id].name, 'Contoh soal: “' + (r.q.qId || r.q.q) + '”', r.q.hint || 'Buka lagi penjelasan materi ini bersama anak.']; } });
    if (location.hash === '#laporan') reportScreen(); else if (save.hero) mapScreen(); else { screen(); I.startScreen(); }
  });
})();
