/*
 * INTI GAME PENJAGA · bagian yang dipakai bersama Penjaga Waktu dan Penjaga Angka
 * Pendekar, koin, toko, suara, arena, dan tombol atas. Pendekar dan koin sama di kedua game.
 *   PWInti.load()  → dompet bersama (disimpan di 'math/penjaga-waktu'): hero, coins, owned, gear, pow, sound
 *   PWInti(o)      → alat. o = {save, store, title, story, needles(), more(), begin(), map(), leave()}
 *                    begin = setelah pendekar dipilih, map = buka peta, leave = batalkan yang sedang berjalan
 * Butuh: shared/progress.js, penjaga-waktu.figur.js, penjaga-waktu.fx.js, penjaga-waktu.dunia.js
 */
(function () {
  'use strict';
  var WID = 'math/penjaga-waktu', SHARED = ['hero', 'coins', 'owned', 'gear', 'pow', 'sound', 'needles'];

  function load() {
    var s = Object.assign({ hero: null, ch: {}, errs: {}, sound: true, coins: null, owned: {}, gear: {}, pow: {} }, window.TamanProgress.getData(WID));
    if (s.coins == null) {   // simpanan sebelum ada koin: hadiah sesuai bintang yang sudah diraih
      s.coins = 0; [1, 2, 3, 4, 5, 6, 7].forEach(function (c) { if (s.ch[c]) s.coins += 50 + s.ch[c] * 20; });
    }
    return s;
  }

  function PWInti(o) {
  var F = window.PWFigur, FX = window.PWFx, save = o.save, store = o.store, game = document.getElementById('game');

  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[ri(0, a.length - 1)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = ri(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function stage(figEl) { var s = el('div', 'stage'); s.appendChild(F.lite(figEl, 3)); return s; }
  function heroFig(extra) { return F.hero(Object.assign({}, save.hero, save.gear, extra || {})); }
  var coinBtn = document.getElementById('nav-coin'), coinN = document.getElementById('coin-n');
  function coinLabel() { coinN.textContent = save.coins; coinBtn.hidden = !save.hero; }
  function COIN(n) { return n + ' <span class="coin"></span>'; }

  var toasts = [], toastOn = false;
  function toast(html) { toasts.push(html); if (!toastOn) nextToast(); }
  function nextToast() {
    var h = toasts.shift(); toastOn = !!h; if (!h) return;
    var t = el('div', 'toast', h); t.setAttribute('role', 'status'); document.body.appendChild(t); SND.coin();
    setTimeout(function () { t.remove(); nextToast(); }, 2600);
  }
  function dropToasts(text) { toasts = toasts.filter(function (t) { return t.indexOf(text) < 0; }); }

  var ctx;
  function tone(notes, type, gap) {
    if (!save.sound) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * (gap || 0.1);
        o.type = type || 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.24);
      });
    } catch (e) { /* tanpa suara */ }
  }
  var SND = { swing: function () { tone([180, 320, 520], 'sine', 0.045); }, coin: function () { tone([988, 1319], 'square', 0.07); }, buy: function () { tone([659, 784, 988, 1319], 'triangle', 0.08); }, tap: function () { tone([620]); }, hit: function () { tone([392, 523, 784]); }, block: function () { tone([240, 200], 'sine', 0.14); }, gong: function () { tone([330, 660], 'sine', 0.02); }, win: function () { tone([523, 659, 784, 1047, 1319], 'triangle', 0.13); } };
  function speak(html, say) {   // say = ungkapan bahasa Inggris, dibaca dengan suara Inggris
    try {
      var d = el('div', '', html.replace(/<br>/g, '. ')), u, e;
      if (say) [].forEach.call(d.querySelectorAll('.en'), function (x) { x.textContent = ''; });
      u = new SpeechSynthesisUtterance(d.textContent.replace(/(\d+):(\d\d)/g, '$1 lewat $2 menit'));
      speechSynthesis.cancel(); u.lang = 'id-ID'; u.rate = 0.92; speechSynthesis.speak(u);
      if (say) { e = new SpeechSynthesisUtterance(say); e.lang = 'en-GB'; e.rate = 0.85; speechSynthesis.speak(e); }
    } catch (e) { /* abaikan */ }
  }

  /* ================= TOKO ================= */
  var SHOP = {
    skin: { t: '👒 Skin', groups: [
      { slot: 'hat', t: 'Topi', items: [['ikat', '🎗️', 'Ikat Kepala Jam', 60], ['kucing', '🐱', 'Telinga Kucing', 90], ['sihir', '🌟', 'Topi Bintang', 130], ['robot', '🤖', 'Helm Robot', 180], ['mahkota', '👑', 'Mahkota Waktu', 300]] },
      { slot: 'back', t: 'Punggung', items: [['balon', '🎈', 'Balon Jam', 100], ['sayap', '🕊️', 'Sayap Kertas', 180], ['roket', '🚀', 'Ransel Roket', 280]] },
      { slot: 'weapon', t: 'Bentuk senjata', items: [['palu', '🔨', 'Palu Jam', 120], ['tombak', '🔱', 'Tombak Kembar', 180], ['kristal', '💎', 'Jarum Kristal', 260]] }] },
    jurus: { t: '⚔️ Jurus', groups: [
      { slot: 'move', t: 'Keluar saat 2 jawaban beruntun benar, dan saat mengalahkan Kabut', items: [['angin', '🌪️', 'Tebasan Angin', 120], ['hujan', '🌧️', 'Hujan Jarum', 180], ['sinar', '🌅', 'Sinar Fajar', 260], ['pusaran', '🌀', 'Pusaran Waktu', 360]] }] },
    kuat: { t: '✨ Kekuatan', groups: [
      { slot: 'pow', t: 'Naik sampai level 3', items: [['hint', '🦉', 'Bisikan Tiko'], ['shield', '🛡️', 'Perisai Beruntun'], ['purse', '💰', 'Kantong Ajaib']] }] }
  };
  var POW = {
    price: [80, 160, 280],
    hint: function (n) { return n + '× per bab, Tiko memberi petunjuk saat melawan Kabut Besar.'; },
    shield: function (n) { return n + '× per bab, jawaban salah tidak memutus beruntunmu.'; },
    purse: function (n) { return 'Koin yang kamu dapat bertambah ' + n * 10 + '%.'; }
  };
  function owns(slot, id) { return !!save.owned[slot + ':' + id]; }
  function lv(id) { return save.pow[id] || 0; }
  function price(slot, it) { return slot === 'pow' ? POW.price[lv(it[0])] : it[3]; }   // undefined = sudah level 3
  function each(fn) { Object.keys(SHOP).forEach(function (t) { SHOP[t].groups.forEach(function (g) { g.items.forEach(function (it) { fn(t, g.slot, it); }); }); }); }
  function cheapest() {   // barang termurah yang belum dimiliki
    var best = null;
    each(function (t, slot, it) { var p = price(slot, it); if (p && (slot === 'pow' || !owns(slot, it[0])) && (!best || p < best.p)) best = { t: t, p: p, n: it[2] }; });
    return best;
  }
  function goalText() {
    var b = cheapest(); if (!b) return 'Semua barang di toko sudah kamu miliki! 👑';
    return save.coins >= b.p ? '🛒 Koinmu cukup untuk <b>' + b.n + '</b>!' : 'Kurang ' + COIN(b.p - save.coins) + ' lagi untuk <b>' + b.n + '</b>.';
  }

  function shopScreen(tab, sel) {
    o.leave(); screen(); nav(true); coinLabel();
    tab = tab || 'skin';
    var S = SHOP[tab], box = el('section', 'card-w'), grid = el('div', 'shop'), view = el('div', 'shop-view'), list = el('div'), cur = null;
    S.groups.forEach(function (g) { g.items.forEach(function (it) { if (!cur || (sel && sel === it[0])) cur = { slot: g.slot, it: it }; }); });
    box.appendChild(el('h1', '', '🛒 Toko Pendekar'));
    var tabs = el('div', 'tabs');
    Object.keys(SHOP).forEach(function (k) { var b = el('button', 'chip' + (k === tab ? ' on' : ''), SHOP[k].t); b.setAttribute('aria-pressed', k === tab); b.addEventListener('click', function () { SND.tap(); shopScreen(k); }); tabs.appendChild(b); });
    box.appendChild(tabs); grid.appendChild(view); grid.appendChild(list); box.appendChild(grid); game.appendChild(box);

    function demo(id) {   // jurus diperagakan langsung
      var A = makeArena('w2', window.PWDunia.scene(2)), busy = false; A.light(0.1); A.me.appendChild(F.lite(heroFig(), 3)); A.foe.appendChild(F.lite(F.monster(1, false), 2)); view.appendChild(A.box);
      function go() { if (busy || !A.box.isConnected) return; busy = true; SND.swing(); var f = FX.attack(A.box, A.me, A.foe, { ok: true, move: id, color: save.hero.needle, foeColors: F.FOG[1] }); setTimeout(function () { SND.hit(); }, f.hit); setTimeout(function () { busy = false; }, f.end); }
      setTimeout(go, 350);
      var b = el('button', 'chip', '▶️ Lihat lagi'); b.addEventListener('click', go); view.appendChild(b);
    }
    function show() {
      view.innerHTML = '';
      var slot = cur.slot, id = cur.it[0], p = price(slot, cur.it), have = slot !== 'pow' && owns(slot, id), on = save.gear[slot] === id, ex = {}, desc = '';
      if (slot === 'move') demo(id);
      else if (slot === 'pow') view.appendChild(el('div', 'pw-icon', cur.it[1]));
      else { ex[slot] = id; view.appendChild(stage(heroFig(ex))); }
      view.appendChild(el('h2', '', cur.it[2] + (slot === 'pow' ? ' · level ' + lv(id) : '')));
      if (slot === 'pow') desc = (lv(id) ? 'Sekarang: ' + POW[id](lv(id)) : '') + (p ? (lv(id) ? '<br>' : '') + 'Level ' + (lv(id) + 1) + ': ' + POW[id](lv(id) + 1) : '');
      if (desc) view.appendChild(el('p', '', desc));
      var b = el('button', 'big-btn' + (have ? ' alt' : ''));
      if (have) b.innerHTML = on ? 'Lepas' : 'Pakai';
      else if (!p) { b.innerHTML = 'Level tertinggi 👑'; b.disabled = true; }
      else if (save.coins < p) { b.innerHTML = 'Kurang ' + COIN(p - save.coins); b.disabled = true; }
      else b.innerHTML = (slot === 'pow' ? 'Naikkan level · ' : 'Beli · ') + COIN(p);
      b.addEventListener('click', function () {
        if (have) { save.gear[slot] = on ? '' : id; SND.tap(); }
        else {
          if (save.coins < p) return;
          save.coins -= p;
          if (slot === 'pow') save.pow[id] = lv(id) + 1; else { save.owned[slot + ':' + id] = 1; save.gear[slot] = id; }
          SND.buy();
        }
        store(); coinLabel(); show(); goods();
      });
      view.appendChild(b);
    }
    function goods() {
      list.innerHTML = '';
      S.groups.forEach(function (g) {
        list.appendChild(el('h3', '', g.t));
        var o = el('div', 'goods');
        g.items.forEach(function (it) {
          var p = price(g.slot, it), tag = g.slot === 'pow' ? 'Lv ' + lv(it[0]) + (p ? ' · ' + COIN(p) : ' 👑') : save.gear[g.slot] === it[0] ? '✔ Dipakai' : owns(g.slot, it[0]) ? 'Milikmu' : COIN(p);
          var b = el('button', 'good-i' + (cur.it === it ? ' on' : ''), '<span class="ic">' + it[1] + '</span><b>' + it[2] + '</b><span class="tag' + (tag[0] === '✔' ? ' eq' : '') + '">' + tag + '</span>');
          b.setAttribute('aria-pressed', cur.it === it);
          b.addEventListener('click', function () { cur = { slot: g.slot, it: it }; SND.tap(); show(); goods(); if (view.getBoundingClientRect().top < 0) view.scrollIntoView({ behavior: 'smooth' }); });
          o.appendChild(b);
        });
        list.appendChild(o);
      });
    }
    show(); goods();
  }
  function moveName(id) { var n = ''; SHOP.jurus.groups[0].items.forEach(function (x) { if (x[0] === id) n = x[2]; }); return n; }

  /* ================= LAYAR: buat pendekar ================= */
  var SKIN = ['#FFDBAC', '#F1C27D', '#D9A066', '#A86B3C', '#6F4424'];
  var HAIRC = ['#3F2A1D', '#1E293B', '#B45309', '#0D9488', '#7C3AED', '#EAB308', '#DB6B97'];
  var CLOAK = ['#0EA5E9', '#DC2626', '#EA580C', '#15803D', '#7C3AED', '#334155', '#DB2777'];
  function needles() {   // warna yang didapat di game ini + warna dari game lain (save.needles)
    var seen = {}; return [['#94A3B8', 'Jarum Besi']].concat(o.needles(), save.needles || []).filter(function (n) { return seen[n[0]] ? false : (seen[n[0]] = 1); });
  }

  function nav(map) { coinBtn.disabled = false; document.getElementById('nav-map').hidden = !map; document.getElementById('nav-menu').hidden = !!map; }
  function screen() { game.innerHTML = ''; window.scrollTo(0, 0); }

  function startScreen() {   // pertama kali: satu ketukan langsung main, dandan belakangan lewat "Ubah"
    screen(); nav(false); coinLabel();
    var box = el('section', 'card-w first'), inp = el('input');
    box.appendChild(el('h1', '', o.title));
    box.appendChild(el('p', '', o.story + ' <b>Ketuk pendekarmu</b> untuk mulai.'));
    var g = el('div', 'pickers');
    [['l', 'pendek', CLOAK[0], 'Laki-laki'], ['p', 'dua', CLOAK[4], 'Perempuan']].forEach(function (x) {
      var h = { sex: x[0], skin: SKIN[1], hair: x[1], hairC: HAIRC[0], cloak: x[2], needle: '#94A3B8' }, b = el('button', 'picker');
      b.appendChild(stage(F.hero(h))); b.appendChild(el('b', '', x[3]));
      b.addEventListener('click', function () { h.name = inp.value.trim() || 'Pendekar'; save.hero = h; store(); SND.hit(); o.begin(); });
      g.appendChild(b);
    });
    box.appendChild(g);
    var nm = el('div', 'opt-row', '<b><label for="hero-name">Nama pendekar (boleh dikosongkan)</label></b>'); inp.id = 'hero-name'; inp.maxLength = 14; inp.placeholder = 'Tulis nama…'; inp.autocomplete = 'off';
    nm.appendChild(inp); box.appendChild(nm);
    box.appendChild(el('p', 'sub', 'Rambut, warna, dan skin bisa diganti nanti di peta.'));
    game.appendChild(box);
  }

  function makerScreen() {
    screen(); nav(!!save.hero); coinLabel();
    var h = Object.assign({ name: '', sex: 'l', skin: SKIN[1], hair: 'pendek', hairC: HAIRC[0], cloak: CLOAK[0], needle: '#94A3B8' }, save.hero || {});
    var box = el('section', 'card-w'), grid = el('div', 'maker'), view = el('div', 'stage'), side = el('div');
    box.appendChild(el('h1', '', o.title));
    box.appendChild(el('p', '', o.story + ' Pilih gaya pendekarmu.')).style.margin = '6px 0 12px';
    grid.appendChild(view); grid.appendChild(side); box.appendChild(grid); game.appendChild(box);
    var ry = 22, down = null;
    function draw() { view.innerHTML = ''; var f = F.hero(Object.assign({}, h, save.gear)); f.style.setProperty('--ry', ry + 'deg'); view.appendChild(f); }
    view.addEventListener('pointerdown', function (e) { down = [e.clientX, ry]; });
    window.addEventListener('pointermove', function (e) { if (down && view.isConnected) { ry = down[1] + (e.clientX - down[0]) * 0.8; view.firstChild.style.setProperty('--ry', ry + 'deg'); } });
    window.addEventListener('pointerup', function () { down = null; });
    var nm = el('div', 'opt-row', '<b><label for="hero-name">Nama pendekar</label></b>'), inp = el('input'); inp.id = 'hero-name'; inp.maxLength = 14; inp.value = h.name; inp.placeholder = 'Tulis nama…'; inp.autocomplete = 'off';
    nm.appendChild(inp); side.appendChild(nm);
    var hairPicked = !!save.hero, rows = {};
    function mark(key) { rows[key].forEach(function (x) { x.b.classList.toggle('on', x.v === h[key]); x.b.setAttribute('aria-pressed', x.v === h[key]); }); }
    function row(title, key, list, swatch, after) {
      rows[key] = [];
      var r = el('div', 'opt-row', '<b>' + title + '</b>'), o = el('div', 'opts');
      list.forEach(function (x, i) {
        var val = Array.isArray(x) ? x[0] : x, b = el('button', (swatch ? 'sw' : 'chip') + (h[key] === val ? ' on' : ''), swatch ? '' : x[1]);
        if (swatch) { b.style.background = val; b.setAttribute('aria-label', Array.isArray(x) ? x[1] : title + ' ' + (i + 1)); b.title = Array.isArray(x) ? x[1] : ''; }
        b.addEventListener('click', function () { h[key] = val; mark(key); if (after) after(val); draw(); SND.tap(); });
        rows[key].push({ v: val, b: b }); o.appendChild(b);
      });
      mark(key); r.appendChild(o); side.appendChild(r);
    }
    row('Pendekar', 'sex', [['l', '👦 Laki-laki'], ['p', '👧 Perempuan']], false, function (v) {
      // ganti ke rambut awal yang cocok, kecuali pemain sudah memilih rambut sendiri
      if (!hairPicked) { h.hair = v === 'p' ? 'dua' : 'pendek'; mark('hair'); }
    });
    row('Rambut', 'hair', [['pendek', 'Pendek'], ['jabrik', 'Jabrik'], ['bob', 'Bob'], ['panjang', 'Panjang'], ['kuncir', 'Kuncir'], ['dua', 'Kuncir dua'], ['kepang', 'Kepang']], false, function () { hairPicked = true; });
    row('Warna rambut', 'hairC', HAIRC, true); row('Warna kulit', 'skin', SKIN, true); row('Warna jubah', 'cloak', CLOAK, true);
    row('Warna senjata' + (o.more() || ''), 'needle', needles(), true);
    var go = el('button', 'big-btn', save.hero ? '✔️ Simpan' : '🗡️ Mulai petualangan'); go.style.marginTop = '16px';
    go.addEventListener('click', function () { h.name = inp.value.trim() || 'Pendekar'; save.hero = h; store(); SND.hit(); o.map(); });
    side.appendChild(go);
    draw();
  }

  /* ================= ARENA ================= */
  function makeArena(cls, scene) {
    var b = el('section', 'arena ' + cls, '<div class="dawn"></div><div class="orb moon"></div><div class="orb sun"></div><div class="cl"></div><div class="cl c2"></div><div class="hill b" style="left:0;width:17%;height:58px"></div><div class="hill" style="left:12%;width:22%;height:32px"></div><div class="hill b" style="right:22%;width:16%;height:26px"></div><div class="hill" style="right:0;width:24%;height:50px"></div><div class="ground"></div>');
    b.insertBefore(scene, b.lastChild);
    var me = el('div', 'actor me stage'), foe = el('div', 'actor foe stage');
    b.appendChild(me); b.appendChild(foe);
    return { box: b, me: me, foe: foe, light: function (x) {
      b.querySelector('.dawn').style.opacity = x;
      b.querySelector('.moon').style.transform = 'translateY(' + (14 + x * 190) + 'px)';
      b.querySelector('.sun').style.transform = 'translateY(' + (205 - x * 190) + 'px)';
    } };
  }

  /* ================= tombol atas ================= */
  document.getElementById('nav-map').addEventListener('click', function () { o.leave(); try { speechSynthesis.cancel(); } catch (e) { /* abaikan */ } o.map(); });
  coinBtn.addEventListener('click', function () { if (save.hero) { SND.tap(); shopScreen(); } });
  var sb = document.getElementById('nav-sound');
  function sLabel() { sb.innerHTML = save.sound ? '🔊<span class="lbl"> Suara</span>' : '🔇<span class="lbl"> Senyap</span>'; }
  sb.addEventListener('click', function () { save.sound = !save.sound; store(); sLabel(); SND.tap(); });
  sLabel();

  // game dibuka lagi dari tombol Back, atau dimainkan di tab lain: pakai koin dan pendekar terbaru
  window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
  window.addEventListener('storage', function () { var n = load(); SHARED.forEach(function (k) { if (n[k] !== undefined) save[k] = n[k]; }); coinLabel(); });

  return { el: el, esc: esc, ri: ri, pick: pick, shuffle: shuffle, stage: stage, heroFig: heroFig, coinBtn: coinBtn, coinLabel: coinLabel, COIN: COIN, toast: toast, dropToasts: dropToasts, SND: SND, speak: speak,
    lv: lv, goalText: goalText, shopScreen: shopScreen, moveName: moveName, nav: nav, screen: screen, startScreen: startScreen, makerScreen: makerScreen, makeArena: makeArena };
  }

  PWInti.load = load; PWInti.WID = WID; PWInti.SHARED = SHARED;
  window.PWInti = PWInti;
})();
