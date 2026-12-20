/*
 * PENJAGA ANGKA · game petualangan untuk SEMUA materi Math
 * --------------------------------------------------------
 * Satu materi = satu pulau (otomatis dari shared/menu-data.js, lihat penjaga-angka.soal.js).
 * Jalur tiap pulau: Kemah Guru → Duel (pilihan ganda) → Peti Terkunci (isian) → Jembatan (3 soal sejenis) → Kabut Besar (campuran, tanpa bantuan).
 * Jawaban salah tidak membuat kalah: Tiko menjelaskan + ilustrasi, lalu muncul soal serupa. Tidak ada batas waktu.
 * Sekitar 25% soal mengulang pulau lain yang sudah dimainkan. Pendekar, koin, dan toko sama dengan Penjaga Waktu.
 * Butuh: penjaga.inti.js, penjaga-waktu.{figur,fx,dunia,misi}.js, penjaga-angka.{soal,dunia}.js, shared/{progress,menu-data,topic,math-widgets}.js
 */
(function () {
  'use strict';
  var ID = 'math/penjaga-angka', P = window.TamanProgress, F = window.PWFigur, FX = window.PWFx, Q = window.PASoal, W2 = window.PADunia, TT = window.TamanTopic;
  var game = document.getElementById('game'), run = 0, LIST = [], BY = {}, TH = {}, keyFn = null, M;

  /* ================= data tersimpan: catatan sendiri + dompet bersama ================= */
  var wallet = window.PWInti.load(), save = Object.assign({ ch: {}, st: {}, errs: {}, seen: {} }, P.getData(ID));
  window.PWInti.SHARED.forEach(function (k) { Object.defineProperty(save, k, { enumerable: false, get: function () { return wallet[k]; }, set: function (v) { wallet[k] = v; } }); });
  function store() {
    P.setData(window.PWInti.WID, wallet); P.setData(ID, save);
    P.setStars(ID, LIST.reduce(function (s, x) { return s + (save.ch[x.id] || 0); }, 0), LIST.length * 3);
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
    boss: { icon: '👾', t: 'Kabut Besar', d: '8 soal campuran tanpa bantuan. Di sini bintangnya!', go: '👾 Lawan Kabut Besar', n: 8, mix: [2, 4, 6] }
  };
  function st(x) { return save.st[x.id] = save.st[x.id] || {}; }
  function opened(x, node) { var i = ORDER.indexOf(node); return i < 2 || !!save.ch[x.id] || !!st(x)[ORDER[i - 1]]; }
  function current(x) { return save.ch[x.id] ? null : ORDER.filter(function (n) { return n === 'boss' ? !save.ch[x.id] : !st(x)[n]; })[0] || null; }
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
    var t = el('div', '', '<b style="font-size:20px">Halo, ' + esc(save.hero.name) + '!</b><p style="font-size:15px">' + (won === LIST.length ? 'Semua pulau sudah bebas dari kabut! Ulangi untuk bintang dan koin.' : 'Bebaskan ' + LIST.length + ' pulau dari kabut. Pilih pulau mana saja.') + '</p><p class="goal">' + I.goalText() + '</p>'); t.style.flex = '1';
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
    v.appendChild(g); game.appendChild(v);
    var pr = el('button', 'parent-l', '👨‍👩‍👧 Laporan untuk orang tua'); pr.addEventListener('click', reportScreen); game.appendChild(pr);
    M.badges();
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
  function fight(x, boss, later) {
    var T = TH[x.id], A = I.makeArena('pa', W2.scene(T)); sky(A.box, T); heroIn(A.me);
    function show(f) { A.foe.innerHTML = ''; A.foe.appendChild(F.lite(f, 2)); A.foe.classList.remove('enter'); void A.foe.offsetWidth; A.foe.classList.add('enter'); }
    return { box: A.box, from: A.foe, light: A.light,
      start: function (slot) { if (!boss || !slot) show(F.monster(T.fog, boss)); },
      hit: function (ok, last, jurus) {
        var kill = ok && (last || !boss), f = FX.attack(A.box, A.me, A.foe, { ok: ok, kill: kill, move: jurus, name: I.moveName(jurus), tier: I.moveTier(jurus), color: save.hero.needle, foeColors: T.fog.c });
        if (kill) later(function () { A.foe.classList.remove('enter'); A.foe.innerHTML = ''; A.foe.appendChild(F.lite(F.cloud(false), 2)); FX.appear(A.foe); }, f.gone || f.hit + 60);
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
    var T = TH[x.id], b = W2.bridge(T, n), me = el('div', 'walker stage'), gu = el('div', 'walker stage goal'), at = 0; sky(b, T);
    gu.appendChild(F.lite(T.teacher(), 2)); heroIn(me); b.appendChild(gu); b.appendChild(me);
    function place() { var w = b.clientWidth, p = at === 0 ? 0.12 : at > n ? 0.8 : 0.24 + (at - 0.5) * 0.52 / n; me.style.transform = 'translateX(' + (w * p).toFixed(1) + 'px)'; }
    function go(i) { at = i; place(); var y = me.querySelector('.bod'); if (y.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) y.animate([{ transform: 'none' }, { transform: 'translateY(8px) scaleY(.9)', offset: 0.18 }, { transform: 'translateY(-44px) scaleY(1.06)', offset: 0.52 }, { transform: 'translateY(4px) scaleY(.94)', offset: 0.86 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' }); }
    var ro = window.ResizeObserver && new ResizeObserver(place); if (ro) ro.observe(b);
    return { box: b, from: gu, start: place,
      light: function (v) { b.querySelector('.dawn').style.opacity = v; b.querySelector('.moon').style.transform = 'translateY(' + (14 + v * 190) + 'px)'; b.querySelector('.sun').style.transform = 'translateY(' + (205 - v * 190) + 'px)'; },
      hit: function (ok, last, jurus, slot) {
        var s = b.querySelectorAll('.slot')[slot], p = el('div', 'plank' + (ok ? '' : ' fall')); s.appendChild(p);
        if (!ok) { later(function () { p.remove(); s.appendChild(el('div', 'splash', '<i></i><i></i><i></i>')); }, 620); later(function () { var w = s.querySelector('.splash'); if (w) w.remove(); }, 1300); return { hit: 560, end: 1000 }; }
        later(function () { go(slot + 1); }, 480);
        if (last) later(function () { go(n + 1); }, 1250);
        return { hit: 440, end: last ? 1950 : 1150 };
      } };
  }

  /* ================= LAYAR: permainan ================= */
  function strip(h) { return String(h).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function play(x, node) {
    var my = ++run, N = NODE[node], T = TH[x.id], boss = node === 'boss', n = N.n, slot = 0, first = true, miss = 0, clean = 0, combo = 0, best = 0, earned = 0, errs = {}, hints = lv('hint'), shields = lv('shield');
    var older = LIST.filter(function (o) { return o !== x && played(o); }), R = Q.run(save, x, older), kind = node === 'bridge' ? R.kind() : null, again = null;
    screen(); nav(true); coinBtn.disabled = true;
    function later(fn, ms) { setTimeout(function () { if (my === run) fn(); }, ms); }
    var S = node === 'chest' ? vault(x, n, later) : node === 'bridge' ? crossing(x, n, later) : fight(x, boss, later);
    var hp = el('div', 'hp'), step = el('div', 'steps-pw'), panel = el('section', 'card-w quest'), owl = stage(F.owl());
    S.box.appendChild(hp); S.box.appendChild(step); game.appendChild(S.box); game.appendChild(panel);

    function pop(t) { var p = el('div', 'pop', t); S.box.appendChild(p); setTimeout(function () { p.remove(); }, 1150); }
    function earn(c) { var v = Math.round(c * (1 + lv('purse') / 10)); save.coins += v; earned += v; store(); return v; }
    function tiko(html, good) { var b = el('div', 'tiko' + (good ? ' good' : '')); b.appendChild(owl); b.appendChild(el('div', '', html)); b.setAttribute('role', 'status'); return b; }
    function hud() {
      var p = '', i, lab = { duel: ['Kabut ', T.name], chest: ['Gembok ', 'Peti Terkunci'], bridge: ['Papan ', 'Jembatan'], boss: ['Serangan ', 'Kabut Besar'] }[node];
      for (i = 0; i < n; i++) p += '<i class="' + (i < n - slot ? '' : 'off') + '"></i>';
      hp.innerHTML = lab[1] + '<div class="pips">' + p + '</div>';
      step.innerHTML = lab[0] + Math.min(slot + 1, n) + '/' + n + (boss && miss < 2 ? '<span class="lbl"> · tanpa bantuan</span>' : '') + (combo > 1 ? '<br>🔥 ' + combo + ' beruntun' + (shields ? ' 🛡️' : '') : '');
      S.light(slot / n);
    }
    function next() {
      if (slot >= n) return finish();
      if (first) S.start(slot);
      hud();
      var q = again ? R.like(again, N.type) : kind ? R.from(kind) : R.next({ type: N.type, boss: boss, mix: N.mix.indexOf(slot) >= 0 });
      again = null; ask(q);
    }

    function ask(q) {
      var aid = !boss || miss >= 2, lock = false, pad = q.type === 'short' && Q.accepted(q).some(Q.isNum), body = el('div', 'q-body' + (pad ? ' two' : '')), side = el('div', 'q-col'), seenPic = false, idText = q.qId && strip(q.qId) !== strip(q.q) ? q.qId : '';   // dua kali salah → bantuan muncul lagi
      panel.innerHTML = ''; panel.className = 'card-w quest' + (aid ? ' tr' : ''); body.appendChild(side); panel.appendChild(body);
      var tag = (q._isl !== x.id ? '<span>🔁 Ulangan dari ' + TH[q._isl].name + '</span>' : '') + (q.ease ? '<span>📝 Soal asli EASE ' + q.ease + '</span>' : '');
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
        if (first) { M.record(q._isl, ok, q._key); Q.note(q, ok); }
        var was = first, last = ok && slot === n - 1, done = slot, note = '', jurus = '';
        if (ok) {
          if (first) { clean++; combo++; best = Math.max(best, combo); }
          jurus = first && (combo >= 2 || last) ? save.gear.move || '' : '';
        } else {
          miss++; errs[q._key] = (errs[q._key] || 0) + 1; save.errs[q._key] = (save.errs[q._key] || 0) + 1; store();
          if (first && combo > 1 && shields) { shields--; note = '<br>🛡️ Combo Shield menjaga ' + combo + ' beruntun!'; } else combo = 0;
        }
        var f = S.hit(ok, last, jurus, done), why = q.explainId || q.explain || '';
        if (ok && !f.ult) pop(jurus && node !== 'bridge' ? I.moveName(jurus) + '!' : node === 'bridge' ? 'Papan terpasang!' : pick(T.move));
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
  window.PATest = { play: play, island: islandScreen, camp: campScreen };
  game.appendChild(el('section', 'card-w', '<p>Menyiapkan Kepulauan Angka…</p>')); coinBtn.hidden = true;
  Q.load(function () {
    LIST = Q.list; LIST.forEach(function (x, i) { BY[x.id] = x; TH[x.id] = W2.theme(x, i); });
    if (Q.bad.length) console.warn('Penjaga Angka: ' + Q.bad.length + ' soal/file dilewati', Q.bad);
    if (!LIST.length) { game.innerHTML = '<section class="card-w"><h1>Pulau belum bisa dimuat</h1><p>Periksa sambungan internet, lalu buka lagi halaman ini.</p></section>'; return; }
    M = window.PWMisi({ save: save, store: store, el: el, esc: esc, COIN: COIN, CH: TH, ALL: LIST.map(function (x) { return x.id; }), toast: I.toast, coins: I.coinLabel, card: function (c) { return stage(TH[c].teacher()); },
      game: 'Penjaga Angka', unit: 'pulau', expert: 'Ahli Angka', skip: ['raja', 'gaya'], keep: 240, label: function (c) { return TH[c].icon + ' ' + TH[c].name; }, target: function () { return suggest().x.id; },
      help: function (k) { var r = Q.find(k); return r && [TH[r.isl.id].name, 'Contoh soal: “' + (r.q.qId || r.q.q) + '”', r.q.hint || 'Buka lagi penjelasan materi ini bersama anak.']; } });
    if (location.hash === '#laporan') reportScreen(); else if (save.hero) mapScreen(); else { screen(); I.startScreen(); }
  });
})();
