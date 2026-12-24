/*
 * SNEAKY S · PERMAINAN
 * Kalimat menghidupkan dunia: anak melempar huruf S dari kata kerja ke DO, lalu dunia 3D menuruti kalimatnya.
 * Aturan bahasa selalu dari TamanGrammar (shared/grammar-widgets.js); gambar dan aktor dari sneaky.dunia.js.
 *
 * Satu kalimat: {s: subjek, v: kata kerja dasar, r: sisa, id: arti, no: arti setelah diubah, act: [[aktor, pilihan], ...]}
 * Adegan ada di SCENES. Menambah kalimat cukup di NEG, HAVE, ASK, BUGS, atau STORM.
 */
(function () {
  'use strict';
  var D = window.SSDunia, A = window.DBAlat, S = window.DBSuara, T = window.TamanProgress, TT = window.TamanTopic, R = window.TamanGrammar, G = A.G, ID = 'english/sneaky-s';
  function $(i) { return document.getElementById(i); }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function btn(html, cls, fn) { var b = el('button', cls, html); b.type = 'button'; b.addEventListener('click', function (e) { fn(b, e); }); return b; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var save = Object.assign({ done: {}, sound: true }, T.getData(ID)), after = D.after;
  function store() { T.setData(ID, save); var n = Object.keys(save.done).length; T.setStars(ID, n >= 6 ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0, 3); }
  function say(t) { if (save.sound && TT) TT.speak(t, .85, 'en'); }
  function hush() { try { window.speechSynthesis.cancel(); } catch (e) { /* tidak ada suara */ } }

  /* ================= KALIMAT ================= */
  Object.assign(R.SUB, { 'The robot': ['it', 'Robot itu'], 'The dog': ['it', 'Anjing itu'], 'The wolves': ['they', 'Serigala-serigala itu'], 'The dragon': ['it', 'Naga itu'] });
  var CAT = { c: '#f59e0b', c2: '#fff7e6', ear: 'up' }, DOG = { c: '#b45309', c2: '#fde68a', spot: '#7c2d12' }, BUN = { c: '#e2e8f0', c2: '#ffffff', ear: 'long', tail: 'short' }, CAT2 = { c: '#64748b', c2: '#f8fafc', ear: 'up' };
  var RUN = { s: 'The cat', v: 'run', r: 'fast', id: 'Kucing itu berlari cepat.', no: 'Kucing itu tidak berlari cepat.', act: [['run', { o: CAT }]] };
  var BIRDS = { s: 'The birds', v: 'fly', r: 'high', id: 'Burung-burung itu terbang tinggi.', no: 'Burung-burung itu tidak terbang tinggi.', act: [['fly', {}]] };
  var NEG = {
    one: [{ s: 'The dog', v: 'jump', r: 'high', id: 'Anjing itu melompat tinggi.', no: 'Anjing itu tidak melompat tinggi.', act: [['jump', { o: DOG }]] },
      { s: 'The rabbit', v: 'sleep', r: '', id: 'Kelinci itu tidur.', no: 'Kelinci itu tidak tidur.', act: [['sleep', { o: BUN }]] },
      { s: 'The robot', v: 'dance', r: '', id: 'Robot itu menari.', no: 'Robot itu tidak menari.', act: [['robot', {}]] }],
    many: [BIRDS, { s: 'The children', v: 'sing', r: '', id: 'Anak-anak itu bernyanyi.', no: 'Anak-anak itu tidak bernyanyi.', act: [['sing', {}]] },
      { s: 'The cats', v: 'run', r: 'fast', id: 'Kucing-kucing itu berlari cepat.', no: 'Kucing-kucing itu tidak berlari cepat.', act: [['run', { o: CAT, i: 0, n: 2, z: .9 }], ['run', { o: CAT2, i: 1, n: 2, d: -1, z: -1.1 }]] }]
  };
  var HAVE = [{ s: 'She', v: 'have', r: 'money', id: 'Dia punya uang.', no: 'Dia tidak punya uang.', act: [['chest', {}]] }, { s: 'They', v: 'have', r: 'a cake', id: 'Mereka punya kue.', no: 'Mereka tidak punya kue.', act: [['cake', {}]] }];
  // y dan n: isi kotak kalau jawabannya ya atau tidak, lalu yang terlihat
  var ASK = [{ s: 'The cat', v: 'sleep', r: '', id: 'Kucing itu tidur.', no: 'Apakah kucing itu tidur?', y: ['sleep', { o: CAT }, 'on', 'kucingnya tidur'], n: ['run', { o: CAT }, 'on', 'kucingnya berlari'] },
    { s: 'The birds', v: 'sleep', r: '', id: 'Burung-burung itu tidur.', no: 'Apakah burung-burung itu tidur?', y: ['nap', {}, 'on', 'burungnya tidur'], n: ['fly', {}, 'on', 'burungnya terbang'] },
    { s: 'She', v: 'have', r: 'a robot', id: 'Dia punya robot.', no: 'Apakah dia punya robot?', y: ['friend', { robot: 1 }, 'on', 'ada robot di sampingnya'], n: ['friend', {}, 'on', 'di sampingnya ada kucing, bukan robot'] }];
  var BUGS = [{ s: 'The robot', v: 'dance', r: '', k: 'neg', id: 'Robot itu tidak menari.', act: [['robot', {}, 'bug']] }, { s: 'The children', v: 'sing', r: '', k: 'neg', id: 'Anak-anak itu tidak bernyanyi.', act: [['sing', {}, 'bug']] }, { s: 'She', v: 'have', r: 'money', k: 'q', id: 'Apakah dia punya uang?', act: [['chest', {}, 'bug']] }];
  var STORM = [{ s: 'It', v: 'rain', r: '', k: 'neg', id: 'Hujan turun.', no: 'Hujan tidak turun.', i: 0, m: '🌧️ Hujan deras! Buat hujannya berhenti.', bad: 'Bertanya tidak menghentikan hujan. Kata apa yang artinya “tidak”?' },
    { s: 'The wolves', v: 'howl', r: '', k: 'neg', id: 'Serigala-serigala itu melolong.', no: 'Serigala-serigala itu tidak melolong.', i: 1, m: '🐺 Serigalanya berisik! Buat mereka diam.', bad: 'Kita mau mereka diam, bukan bertanya.' },
    { s: 'The dragon', v: 'breathe', r: 'fire', k: 'neg', id: 'Naga itu menyemburkan api.', no: 'Naga itu tidak menyemburkan api.', i: 2, m: '🐉 Naganya menyembur! Padamkan apinya.', bad: 'Kita mau apinya padam, bukan bertanya.' },
    { s: 'The dragon', v: 'want', r: 'a fish', k: 'q', id: 'Naga itu mau ikan.', no: 'Apakah naga itu mau ikan?', i: 2, m: '🐟 Naganya melihat sesuatu… Tanyakan, apa dia mau ikan?', bad: 'Kita mau bertanya kepada naganya. Pakai tanda apa?' }];

  /* ================= KATA-KATA ================= */
  var FONT = '"Arial Rounded MT Bold", "Baloo 2", "Segoe UI", system-ui, -apple-system, Roboto, sans-serif', FS = .54, BH = 1.15, W = {}, order = [], SS = [], mc = document.createElement('canvas').getContext('2d');
  var KIND = { s: ['#3b55e6', '#2438b0'], v: ['#1fa34a', '#14763a'], 'do': ['#f0790a', '#b85506'], not: ['#2b3446', '#141a26'], r: ['#dfe7f1', '#b4c2d4'], q: ['#ffc629', '#d69a06'], dot: ['#dfe7f1', '#b4c2d4'] }, FACE = { s: 1, v: 1, 'do': 1, not: 1, q: 1 };
  function plain(h) { return h.replace(/<[^>]*>/g, ''); }
  function wide(h) { mc.font = '800 100px ' + FONT; return Math.max(.95, mc.measureText(plain(h)).width / 100 * FS + (/g-s/.test(h) ? .68 : .56)); }
  function text(w, h) { if (w.h === h) return; w.h = h; w.w = w.id === 'dot' ? .62 : wide(h); w.b.innerHTML = h; w.b.setAttribute('aria-label', plain(h)); }
  function word(id, h, from) {
    var w = W[id] = { id: id, p: from ? from.slice() : [0, 1, D.WZ], q: [0, 1, D.WZ], s: .01, sv: 0, to: 1, sh: 0, hop: 0, hh: 1, ph: Math.random() * 6, vy: null };
    w.b = btn('', 'kata k-' + id, function () { tapWord(w); }); $('kata').appendChild(w.b); text(w, h); return w;
  }
  function drop(id) { var w = W[id]; if (w) { w.b.remove(); delete W[id]; } }
  function layout(list, quick) {
    if (list) order = list; var gap = .3, max = D.rowW() * .93, rows = [[]], x = 0, all = order.reduce(function (a, id) { return a + W[id].w + gap; }, -gap), k = Math.min(1, max / all); if (k < (D.aspect() > 1.1 ? .6 : D.aspect() > .62 ? .68 : .82)) k = .85; max /= k; var RH = 1.95 * k + .2;   // balok mengecil supaya satu baris; kalau terlalu kecil, dua baris
    order.forEach(function (id) { var w = W[id].w; if (x && x + w > max && id !== 'dot' && id !== 'q') { rows.push([]); x = 0; } rows[rows.length - 1].push(id); x += w + gap; });
    if (rows.length > 1 && rows[1].length < 2) rows[1].unshift(rows[0].pop());
    layout.rows = rows.map(function (r, i) { var n = rows.length - 1 - i, tw = (r.reduce(function (a, id) { return a + W[id].w + gap; }, -gap)) * k, X = -tw / 2; r.forEach(function (id) { var w = W[id]; if (w.to) w.to = k; w.q = [X + w.w * k / 2, .2 + .58 * k + n * RH, D.WZ - n * .5]; X += (w.w + gap) * k; if (quick) w.p = w.q.slice(); }); return { w: tw + .8, y: n * RH, z: D.WZ - n * .5 }; }); D.lift(rows.length > 1 ? .5 : 0); layout.k = k;
  }
  function hop(id, h) { var w = W[id]; if (w) { w.hop = 1; w.hh = h || 1; } }
  function wipe() { Object.keys(W).forEach(drop); order = []; SS.forEach(function (s) { s.b.remove(); }); SS = []; layout.rows = []; $('balon').hidden = true; talk = null; }

  /* ---------- S si merah ---------- */
  function seat(w) { return [w.p[0] + (w.w / 2 - .42) * w.s, w.p[1] + (BH / 2 + .52) * w.s, w.p[2] + .12]; }
  function makeS(on) {
    var s = { on: on, p: seat(W[on]), a: null, drag: null, tilt: 0, sq: 0, mood: 'happy', ph: Math.random() * 6 }; s.b = btn('', 'es', function (b, e) { if (s.moved) { s.moved = false; return; } tapS(s); }); s.b.setAttribute('aria-label', 'Huruf S di ' + (on === 'do' ? 'does' : 'kata kerja')); $('kata').appendChild(s.b); SS.push(s);
    s.b.addEventListener('pointerdown', function (e) { if (!cur || cur.lock || !cur.drag) return; s.drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }; s.moved = false; try { s.b.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } });
    s.b.addEventListener('pointermove', function (e) { var d = s.drag; if (!d) return; d.x = e.clientX; d.y = e.clientY; if (!d.on && Math.hypot(d.x - d.x0, d.y - d.y0) > 8) { d.on = true; s.mood = 'wow'; S.fx('jump'); s.b.classList.add('tarik'); idle = 0; hideTalk(); } });
    ['pointerup', 'pointercancel'].forEach(function (n) { s.b.addEventListener(n, function (e) { var d = s.drag; if (!d) return; s.drag = null; s.b.classList.remove('tarik'); if (d.on) { s.moved = true; setTimeout(function () { s.moved = false; }, 60); if (cur && cur.dropS) cur.dropS(s, n === 'pointerup' ? near(s) : null); } }); });
    return s;
  }
  function near(s) {   // kata yang paling dekat dengan S saat dilepas (longgar supaya mudah untuk jari)
    var best = null, bd = 1e9; order.forEach(function (id) { var w = W[id], dx = Math.max(0, Math.abs(s.p[0] - w.p[0]) - w.w / 2), dy = Math.abs(s.p[1] - .3 - w.p[1]), k = Math.hypot(dx, dy * .7) - (id === 'do' ? .55 : 0); if (k < bd) { bd = k; best = id; } }); return bd < 1.35 ? best : null;
  }
  function fly(s, id, then, high) { s.sel = false; s.a = { p: s.p.slice(), id: id, k: 0, h: high || 1.5, then: then }; s.mood = 'wow'; S.fx('whoosh', 0, .35); }
  function kick(s) { s.on = null; s.a = { p: s.p.slice(), out: 1, k: 0, d: Math.random() < .5 ? -1 : 1 }; s.mood = 'sad'; S.fx('jump'); S.fx('whoosh', 0, .5); D.burst(24, s.p[0], s.p[1], s.p[2], 4, '#ff3b5c', { s: .26 }); D.hit(.3); }
  function es() { return SS.filter(function (s) { return s.on; }); }
  function relabel() {   // tulisan mengikuti tempat S
    var c = cur && cur.it; if (!c) return; function has(id) { return SS.some(function (s) { return s.on === id && !s.a && !(s.drag && s.drag.on); }); }
    if (W.v) text(W.v, has('v') ? R.red(c.v) : c.v); if (W['do']) { var d = cur.kind === 'q' ? 'Do' : 'do'; text(W['do'], has('do') ? d + '<i class="g-s">es</i>' : d); } layout();
  }

  /* ================= BINGKAI LAYAR ================= */
  var cur = null, idle = 0, talk = null, scene = 0, step = 0;
  function mission(h, sub, cls) { var m = $('misi'); m.className = cls || ''; m.innerHTML = '<p>' + h + '</p>' + (sub ? '<small>' + sub + '</small>' : ''); m.hidden = !h; }
  function actions(l) { var a = $('aksi'); a.innerHTML = ''; (l || []).forEach(function (x) { a.appendChild(btn(x[0], 'tb ' + (x[2] || ''), x[1])); }); }
  function speech(who, h, sec) { var b = $('balon'); b.innerHTML = h; b.hidden = false; b.className = who.b && SS.indexOf(who) >= 0 ? 'merah' : ''; talk = { who: who, l: sec || 5 }; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; }
  function hideTalk() { talk = null; $('balon').hidden = true; }
  function card(big, small, then) { var c = $('judul'); c.innerHTML = '<h2>' + big + '</h2><p>' + small + '</p>'; c.hidden = false; c.className = ''; void c.offsetWidth; c.className = 'main'; S.fx('slam'); S.fx('whoosh', .05, .7); D.hit(.4); after(1.9, function () { c.hidden = true; then(); }); }
  function dots() { var d = $('titik'); d.innerHTML = ''; SCENES.forEach(function (s, i) { var ok = save.done[i] || i === 0 || save.done[i - 1], b = btn(save.done[i] ? '★' : String(i + 1), (i === scene ? 'kini' : '') + (save.done[i] ? ' beres' : ''), function () { go(i); }); b.disabled = !ok; b.setAttribute('aria-label', 'Adegan ' + (i + 1) + ': ' + s.t + (save.done[i] ? ', sudah selesai' : '')); d.appendChild(b); }); }

  /* ================= SATU KALIMAT ================= */
  // panggung baru: kata berjatuhan, aktor mulai bergerak
  function stage(it, kind, keep) {
    wipe(); cur = { it: it, kind: kind, third: R.third(it.s), fails: 0, lock: true, drag: false, dropS: sendS }; if (!keep) { D.actors(it.act); } D.view('main'); D.st.me.act = 'idle'; actions();
    var l = ['s', 'v'].concat(it.r ? ['r'] : [], ['dot']); word('s', it.s); word('v', cur.third ? R.red(it.v) : it.v); if (it.r) word('r', it.r); word('dot', '.'); layout(l, true);
    l.forEach(function (id, i) { W[id].to = 0; W[id].s = .01; after(.12 * i + .05, function () { W[id].to = layout.k; hop(id, .8); S.fx('brick', 0, i); }); });
    if (cur.third) after(.55, function () { makeS('v'); }); after(.9, function () { say(R.pos(it.s, it.v, it.r)); }); return cur;
  }
  // NOT atau ? datang, lalu DO keluar dari kata kerja
  function arrive(then) {
    var c = cur, q = c.kind === 'q', id = q ? 'q' : 'not', rest = c.it.r ? ['r'] : [];
    word(id, q ? '?' : 'not', [0, 14, D.WZ]); W[id].s = 1; if (q) { drop('dot'); layout(['s', 'v'].concat(rest, ['q'])); } else layout(['s', 'not', 'v'].concat(rest, ['dot'])); W[id].p = [W[id].q[0], 13, W[id].q[2]]; W[id].fall = 1; S.fx('whoosh', 0, .4);
    after(.52, function () { S.fx('slam', 0, q ? 5 : 0); D.hit(.6); D.burst(26, W[id].q[0], W[id].q[1], W[id].q[2] + .4, 5, q ? '#ffd34d' : '#64748b', { s: .3 }); D.dust(W[id].q[0], W[id].q[2], 14); order.forEach(function (o) { if (o !== id) hop(o, .5); }); W.v.sh = 1; });
    after(1.15, function () { popDo(function () { c.lock = false; c.drag = true; idle = 0; then(); }); });
  }
  function popDo(then, mid) {
    var c = cur, q = c.kind === 'q', rest = c.it.r ? ['r'] : [], d = word('do', q ? 'Do' : 'do', [W.v.p[0], W.v.p[1] + .4, W.v.p[2] + .3]);
    if (q) { text(W.s, R.low(c.it.s)); layout(['do', 's', 'v'].concat(rest, ['q'])); } else if (mid) layout(['s', 'do', 'v'].concat(rest, ['dot'])); else layout(['s', 'do', 'not', 'v'].concat(rest, ['dot']));
    d.hop = 1; d.hh = q ? 3 : 1.8; d.slow = q ? 1.2 : 1.6; W.v.sh = 1; S.fx('jump'); S.fx('glint', .05); D.burst(30, W.v.p[0], W.v.p[1] + .5, W.v.p[2] + .4, 4.5, ['#ffb020', '#ffffff'], { s: .28, up: 2 }); D.ring(W.v.p[0], W.v.p[1] + .3, W.v.p[2] + .6, 2.4, '#ffb020'); after(.75, function () { S.fx('brick'); D.dust(d.p[0], d.p[2], 8); then(); });
  }
  function answer() { var c = cur, it = c.it; return c.kind === 'q' ? R.ask(it.s, it.v, it.r) : R.neg(it.s, it.v, it.r); }
  // S dilepas atau diketukkan ke sebuah kata
  function sendS(s, id) {
    var c = cur; if (id === 'do') { fly(s, 'do', function () { s.on = s.home = 'do'; s.mood = 'happy'; relabel(); W['do'].sv = 7; S.fx('slam', 0, 3); S.fx('right', .08); D.hit(.35); D.burst(34, s.p[0], s.p[1], s.p[2] + .3, 5, ['#ff3b5c', '#ffd34d'], { s: .28 }); D.ring(W['do'].p[0], W['do'].p[1], W['do'].p[2] + .7, 2.6, '#ffd34d'); hop('do', .9); if (c.kind !== 'kick') speech(s, 'Aku pindah! Do jadi <b>do<i class="g-s">es</i></b>.', 3.5); s.b.setAttribute('aria-label', 'Huruf S di does'); }); s.on = null; relabel(); }
    else { fly(s, s.home || 'v', function () { s.on = s.home || 'v'; s.mood = 'happy'; relabel(); S.fx('brick'); }, .8); s.on = null; relabel(); if (id === 'not' || id === 's' || id === 'r') { W[id].sh = 1; S.fx('wrong'); speech(W[id], id === 'not' ? 'Bukan aku! Cari <b>DO</b>.' : 'Aku bukan pembantu. Cari <b>DO</b>.', 3); } }
  }
  function tapS(s) { if (!cur || cur.lock) return; if (cur.tapS) return cur.tapS(s); if (!cur.drag) return; idle = 0; if (s.on === 'do') { speech(s, 'Aku sudah di rumah yang benar!', 2.5); s.sq = 1; S.fx('tap', 0, 2); return; } s.sel = !s.sel; s.sq = 1; S.fx('tap', 0, 3); if (s.sel) speech(s, 'Lempar aku ke mana? Ketuk rumahku.', 5); else hideTalk(); }
  function tapWord(w) {
    if (cur && cur.tapWord && !cur.lock && cur.tapWord(w)) return; var s = SS.filter(function (x) { return x.sel; })[0];
    if (s && cur && !cur.lock && cur.drag) { s.sel = false; hideTalk(); sendS(s, w.id); return; } hop(w.id, .7); S.fx('tap', 0, order.indexOf(w.id)); if (!cur || cur.quiet !== true) say(plain(w.h));
  }
  // tombol GO: dunia menuruti kalimat yang sedang tertulis
  function check(done) {
    var c = cur, s = es()[0]; if (c.lock || SS.some(function (x) { return x.a || x.drag; })) return; hideTalk();
    if (c.third && (!s || s.on !== 'do')) return fail(s, c.fails ? 'Kalau <b>DO</b> keluar, aku harus ikut dia. Lempar aku ke <b>do</b>!' : 'Hei, aku ketinggalan! Aku harus ikut <b>DO</b>.'); win(done);
  }
  function fail(s, h) {
    var c = cur; c.fails++; c.lock = true; D.mode('bug', c.it.i); S.fx('wrong'); S.fx('down', .1); D.hit(.5); order.forEach(function (o) { W[o].sh = 1; }); D.st.me.act = 'think'; if (s) { s.mood = 'sad'; speech(s, h, 7); } else speech(W['do'], h, 7);
    after(1.7, function () { D.mode(c.start || 'on', c.it.i); c.lock = false; if (s) s.mood = 'happy'; D.st.me.act = 'idle'; idle = 6; });
  }
  function win(done) {
    var c = cur; c.lock = true; c.drag = false; var f = answer(); actions(); S.fx('right'); S.fx('glint', .15); order.forEach(function (o, i) { after(i * .08, function () { hop(o, 1.1); S.fx('tap', 0, i); }); }); D.flash(.12); D.st.me.act = 'cheer';
    after(.35, function () { say(f); if (c.kind !== 'q' || c.free) D.mode('off', c.it.i); if (c.won) c.won(); D.confetti(30); }); mission('✅ ' + f, c.it.no || c.it.id, 'benar'); after(1.7, function () { D.st.me.act = 'idle'; done(); });
  }
  function next(fn, label) { actions([[label || 'Lanjut ▶', fn, 'utama']]); }
  function goButton(done) { actions([['GO!', function () { check(done); }, 'go']]); }

  /* ================= ADEGAN ================= */
  // 1. Membuka kata kerja: ada DO di dalamnya
  function open(it, done) {
    var c = stage(it, 'neg'), n = 0; c.quiet = true; mission('Ada yang bersembunyi di dalam kata <b class="hijau">' + R.red(it.v).replace('g-s', 'g-s') + '</b>. Ketuk 3 kali!', it.id); if (!c.third) $('misi').querySelector('b').innerHTML = it.v;
    after(1.1, function () { c.lock = false; }); W.v.b.classList.add('ketuk');
    c.tapS = function () { c.tapWord(W.v); };
    c.tapWord = function (w) {
      if (w.id !== 'v') return false; n++; w.sh = 1; w.sv = 5; S.fx('brick', 0, n * 3); D.hit(.2 * n); D.burst(12 * n, w.p[0], w.p[1] + .4, w.p[2] + .5, 3 + n, ['#4ade80', '#ffffff'], { s: .22 }); if (n < 3) return true;
      c.lock = true; W.v.b.classList.remove('ketuk'); popDo(function () {
        function info() { say(it.v + 's' === R.conj(it.v) && c.third ? R.conj(it.v) + ' is does, plus ' + it.v : it.v + ' is do, plus ' + it.v); mission(c.third ? '<b class="hijau">' + R.red(it.v) + '</b> = <b class="jingga">do<i class="g-s">es</i></b> + <b class="hijau">' + it.v + '</b>' : '<b class="hijau">' + it.v + '</b> = <b class="jingga">do</b> + <b class="hijau">' + it.v + '</b>', c.third ? 'Pembantunya bernama DO. Kalau ada S, S itu ikut DO.' : 'Tidak ada S, jadi pembantunya cukup DO.', 'benar'); speech(W['do'], 'Hai! Aku <b>DO</b>, pembantu yang bersembunyi.', 5); }
        if (c.third) { fly(SS[0], 'do', function () { SS[0].on = 'do'; SS[0].mood = 'happy'; relabel(); S.fx('right'); D.ring(W['do'].p[0], W['do'].p[1], W['do'].p[2] + .7, 2.6, '#ffd34d'); info(); }); SS[0].on = null; relabel(); } else { S.fx('right'); info(); }
        after(3, function () { next(function () { actions(); hideTalk(); S.fx('whoosh', 0, .4); if (c.third) { fly(SS[0], 'v', function () { SS[0].on = 'v'; relabel(); }); SS[0].on = null; } W['do'].to = 0; W['do'].q = W.v.p.slice(); W['do'].hop = 1; W['do'].hh = 1.2; after(.6, function () { drop('do'); layout(['s', 'v'].concat(it.r ? ['r'] : [], ['dot'])); W.v.sv = 5; S.fx('brick'); mission('DO bersembunyi lagi.', 'Ia hanya keluar kalau ada NOT, atau kalau kita bertanya.'); after(1.6, done); }); }); });
      }, true); return true;
    };
  }
  // 2 dan 3. Kalimat tidak
  function negate(it, text1) { return function (done) { var c = stage(it, 'neg'); mission(it.id, 'Lihat dunianya: ' + R.pos(it.s, it.v, it.r)); after(2.6, function () { arrive(function () { mission(text1 || (c.third ? 'NOT datang, DO keluar. S harus ikut siapa?' : 'NOT datang, DO keluar. Sudah lengkap? Tekan GO!'), it.no); goButton(function () { next(done); }); }); }); }; }
  // 4. Bertanya kepada kotak misteri
  function askBox(it) {
    return function (done) {
      var yes = Math.random() < .5, c = stage(Object.assign({ act: [['box', {}]] }, it), 'q'), inside = yes ? it.y : it.n; mission('Apa isi kotak ini? Tebakanmu: <b>' + R.pos(it.s, it.v, it.r) + '</b>', 'Ubah tebakan menjadi pertanyaan, dan kotaknya terbuka.');
      after(3, function () { arrive(function () { mission('Tanda tanya datang, DO melompat ke depan!', it.no); goButton(function () { reply(it, yes, 'Lihat baik-baik: ' + inside[3] + '.', done); }); }); });
      c.won = function () { D.add(inside[0], inside[1], inside[2]); D.mode('off', 0); S.fx('epic'); D.hit(.7); D.burst(60, 0, 3, 1.5, 7, ['#b388ff', '#ffd34d'], { s: .3 }); D.view('close'); };
    };
  }
  function reply(it, yes, look, done) {
    var p = R.pron(it.s), one = R.third(it.s), y = 'Yes, ' + p + ' ' + (one ? 'does' : 'do') + '.', n = 'No, ' + p + ' ' + (one ? 'doesn’t' : 'don’t') + '.', x = yes ? 'Yes, ' + p + ' ' + (one ? 'do' : 'does') + '.' : 'No, ' + p + ' ' + (one ? 'don’t' : 'doesn’t') + '.', right = yes ? y : n, q = answer();
    mission('<b>' + q + '</b>', 'Lihat dunianya, lalu jawab.'); actions(mix([y, n, x]).map(function (o) { return [o, function (b) {
      if (o === right) { actions(); S.fx('right'); S.fx('crowd', .1, 2); D.confetti(60); D.st.me.act = 'cheer'; say(o); mission('✅ ' + q + ' <b>' + o + '</b>', 'Tanyanya ' + (one ? 'Does' : 'Do') + ', jawabnya juga memakai ' + (one ? 'does' : 'do') + '.', 'benar'); if (cur.after) cur.after(); after(1.6, function () { D.st.me.act = 'idle'; next(done); }); }
      else { b.disabled = true; S.fx('wrong'); D.hit(.2); mission('<b>' + q + '</b>', o === x ? 'Dengar kata pertamanya: <b>' + (one ? 'Does' : 'Do') + '</b>. Jawab dengan kata yang sama.' : look, 'salah'); }
    }, 'jawab']; }));
  }
  // 5. Mengusir S penyusup
  function bug(it) {
    return function (done) {
      var c = stage(it, it.k), q = it.k === 'q', rest = it.r ? ['r'] : []; c.start = 'bug'; mission('Kalimat rusak! S-nya kebanyakan.', 'Ketuk S penyusup untuk mengusirnya, lalu tekan GO!'); D.mode('bug');
      wipe(); if (q) { word('do', 'Do<i class="g-s">es</i>'); word('s', R.low(it.s)); word('v', R.red(it.v)); if (it.r) word('r', it.r); word('q', '?'); layout(['do', 's', 'v'].concat(rest, ['q']), true); } else { word('s', it.s); word('do', 'do<i class="g-s">es</i>'); word('not', 'not'); word('v', R.red(it.v)); if (it.r) word('r', it.r); word('dot', '.'); layout(['s', 'do', 'not', 'v'].concat(rest, ['dot']), true); }
      D.clear(); order.forEach(function (id, i) { hop(id, 1); }); S.fx('down'); makeS('do'); makeS('v'); SS.forEach(function (s, i) { s.home = i ? 'v' : 'do'; }); after(.7, function () { c.lock = false; c.drag = true; });
      cur = c; function push(s) { if (s.on === 'do' && c.third) { s.sq = 1; S.fx('wrong'); speech(s, '<b>' + it.s + '</b> itu ' + R.pron(it.s) + '. Rumahku memang di <b>do</b>, jadi aku boleh tinggal.', 5); return false; } hideTalk(); kick(s); relabel(); return true; }
      c.tapS = push; c.dropS = function (s, id) { if (id === s.on) return sendS2(s); if (!push(s)) sendS2(s); }; function sendS2(s) { var h = s.home; fly(s, h, function () { s.on = h; s.mood = 'happy'; relabel(); }, .6); s.on = null; }
      actions([['GO!', function () {
        if (c.lock || SS.some(function (x) { return x.on == null && !x.a.out; })) return; var l = es(); if (!l.length && !c.third || c.third && l.length === 1) { hideTalk(); c.free = !q; win(function () { next(done); }); if (q) D.mode('on'); return; }
        fail(l[l.length - 1], c.third ? 'S cuma boleh <b>satu</b>. Sekarang ada dua!' : '<b>' + it.s + '</b> itu ' + R.pron(it.s) + '. Untuk they, tidak ada S sama sekali.');
      }, 'go']]);
    };
  }
  // 6. Badai naga: anak memilih sendiri NOT atau ?
  function storm(it, first) {
    return function (done) {
      if (first) { D.actors([['rain', {}], ['howl', {}], ['dragon', {}]]); D.dark(.92); } if (it.k === 'q') { D.mode('want', 2); D.dark(0); } var c = stage(it, it.k, true); D.view('storm'); c.start = it.k === 'q' ? 'want' : 'on'; mission(it.m, it.id);
      function tools() { actions([['NOT', function () { choose('neg'); }, 'alat hitam'], ['?', function () { choose('q'); }, 'alat kuning']]); } function choose(k) { if (k !== it.k) { S.fx('wrong'); D.hit(.2); mission(it.m, it.bad, 'salah'); return; } actions(); arrive(function () { mission('Selesaikan kalimatnya, lalu tekan GO!', it.no); goButton(function () { if (it.k === 'q') { reply(it, true, 'Lihat gelembung pikirannya: ada ikan!', done); cur.after = function () { D.mode('happy', 2); S.fx('fanfare', .3); }; } else next(done); }); }); }
      after(1.4, tools);
    };
  }

  var SCENES = [
    { t: 'Hidden Helper', d: 'Siapa di dalam kata kerja?', l: function () { return [function (n) { open(RUN, n); }, function (n) { open(BIRDS, n); }]; } },
    { t: 'NOT Attack!', d: 'NOT datang, DO keluar', l: function () { var a = pick(NEG.one), b = pick(NEG.many); return [negate(RUN, 'DO keluar! Lempar <b class="merah">S</b> ke <b class="jingga">do</b>, lalu tekan GO!'), negate(a), negate(b)]; } },
    { t: 'Treasure Trouble', d: 'Has kembali menjadi have', l: function () { return HAVE.map(function (h) { return negate(h); }); } },
    { t: 'Mystery Box', d: 'Bertanya untuk membukanya', l: function () { return mix(ASK).map(askBox); } },
    { t: 'S Invaders', d: 'S cuma boleh satu', l: function () { return BUGS.map(bug); } },
    { t: 'Dragon Storm', d: 'Selamatkan kotanya', l: function () { return STORM.map(function (x, i) { return storm(x, i === 0); }); } }
  ];
  function reset() { D.clear(); hush(); wipe(); actions(); mission(''); cur = null; D.dark(0); $('judul').hidden = $('akhir').hidden = true; }
  function go(i) {
    reset(); scene = i; dots(); D.actors(i === 5 ? [['rain', {}], ['howl', {}], ['dragon', {}]] : i === 3 ? [['box', {}]] : []); if (i === 5) { D.dark(.92); D.view('up'); } else D.view('main'); S.layers = 2 + i; S.music(i === 5 ? 'epic' : 'pop'); S.vol(.55);
    var l = SCENES[i].l(), n = 0; card(SCENES[i].t, 'Adegan ' + (i + 1) + ' · ' + SCENES[i].d, run); function run() { if (n >= l.length) { save.done[i] = 1; store(); S.fx('fanfare'); return i < 5 ? go(i + 1) : finish(); } step = n; l[n++](run); }
  }
  function finish() {
    reset(); dots(); var w = 3.4; D.actors([['robot', { x: D.aspect() < 1 ? 0 : -w }], ['dragon', {}, 'happy'], ['jump', { o: DOG, x: D.aspect() < 1 ? 2 : w }]]); D.view('main'); D.st.me.act = 'cheer'; S.fx('epic'); S.fx('crowd', .5, 4); D.confetti(160); for (var i = 0; i < 9; i++) (function (i) { after(.4 + i * .8, function () { D.firework(i); D.confetti(16); }); })(i);
    var p = $('akhir'); p.innerHTML = '<h2>You saved the town!</h2><p class="bintang" aria-label="3 dari 3 bintang">★★★</p><ul><li><b>Ada NOT atau pertanyaan?</b> DO keluar dari kata kerja.</li><li><b>S ikut DO.</b> She ha<i class="g-s">s</i> → She do<i class="g-s">es</i> not have.</li><li><b>S cuma satu.</b> Untuk I, you, we, they tidak ada S.</li></ul>'; var r = el('div', 'baris'); r.appendChild(btn('Main lagi', 'tb utama', function () { go(0); })); var a = el('a', 'tb', 'Drill 12 Gembok'); a.href = 'basic-drill.html'; r.appendChild(a); a = el('a', 'tb', 'Menu English'); a.href = 'index.html'; r.appendChild(a); p.appendChild(r); after(1.2, function () { p.hidden = false; });
  }

  /* ================= SETIAP GAMBAR ================= */
  function tick(dt, t) {
    var i, s; Object.keys(W).forEach(function (id) {
      var w = W[id], e = Math.min(1, dt * 9); if (w.fall) { w.vy = (w.vy || 0) + dt * 62; w.p[1] -= w.vy * dt; if (w.p[1] <= w.q[1]) { w.p[1] = w.q[1]; w.fall = 0; w.vy = 0; w.sv = -6; } } else for (i = 0; i < 3; i++) w.p[i] += (w.q[i] - w.p[i]) * e;
      w.sv += ((w.to - w.s) * 190 - w.sv * 13) * dt; w.s = Math.max(.01, Math.min(1.7, w.s + w.sv * dt)); w.sh = Math.max(0, w.sh - dt * 1.9); w.hop = Math.max(0, w.hop - dt * (w.slow || 2.6)); if (!w.hop) w.slow = 0;
    });
    for (var n = SS.length - 1; n >= 0; n--) {
      s = SS[n]; s.sq = Math.max(0, s.sq - dt * 2.4); var a = s.a, d = s.drag, g;
      if (a) { a.k += dt * (a.out ? .9 : 2.3); if (a.out) { var k = a.k; s.p = [a.p[0] + a.d * k * 9, a.p[1] + k * 9 - k * k * 6, a.p[2] + k * 3]; s.spin = k * 16; if (k >= 1) { s.b.remove(); SS.splice(n, 1); continue; } } else { g = seat(W[a.id] || W.v); var q = Math.min(1, a.k), u = q * q * (3 - 2 * q); s.p = [0, 1, 2].map(function (j) { return a.p[j] + (g[j] - a.p[j]) * u + (j === 1 ? Math.sin(q * Math.PI) * a.h : 0); }); s.spin = q * 6.283; D.P({ x: s.p[0], y: s.p[1], z: s.p[2], s: .3, l: .5, c: '#ff5d73' }); if (q >= 1) { s.a = null; s.spin = 0; s.sq = 1; if (a.then) a.then(); } } }
      else if (d && d.on) { g = D.at(d.x, d.y, D.WZ + 1); g = [g[0], Math.max(.4, g[1]), D.WZ + 1]; s.tilt += (Math.max(-1, Math.min(1, (g[0] - s.p[0]) * .9)) - s.tilt) * Math.min(1, dt * 12); for (i = 0; i < 3; i++) s.p[i] += (g[i] - s.p[i]) * Math.min(1, dt * 20); if (Math.random() < dt * 40) D.P({ x: s.p[0] + D.R(-.2, .2), y: s.p[1] - .3, z: s.p[2] - .2, vy: -.6, s: .22, l: .5, c: '#ff8fa3' }); var o = near(s) === 'do'; if (o && !s.o) { S.fx('tap', 0, 4); W['do'].sv = 4; } s.o = o; }
      else if (s.on && W[s.on]) { g = seat(W[s.on]); s.tilt *= Math.exp(-8 * dt); for (i = 0; i < 3; i++) s.p[i] += (g[i] - s.p[i]) * Math.min(1, dt * 26); }
      else if (s.free) s.free(s, t);
    }
    // petunjuk: jejak cahaya dari S ke DO kalau anak diam atau sudah salah dua kali
    if (cur && cur.drag && !cur.lock && cur.third && !cur.tapS) { s = es()[0]; idle += dt * (cur.fails > 1 ? 2 : 1); if (s && s.on === 'v' && !s.a && idle > 9 && W['do']) { var h = (t * .8) % 1, b = seat(W['do']); s.sq = Math.max(s.sq, h < .1 ? .6 : 0); D.P({ x: s.p[0] + (b[0] - s.p[0]) * h, y: s.p[1] + (b[1] - s.p[1]) * h + Math.sin(h * Math.PI) * 1.3, z: b[2] + .3, s: .36, l: .5, c: '#ffe14d' }); } }
    if (talk) { talk.l -= dt; if (talk.l < 0) hideTalk(); }
    labels();
  }
  function labels() {
    Object.keys(W).forEach(function (id) { var w = W[id], q = D.proj([w.p[0], w.p[1] + jump(w), w.p[2] + .5]), f = q.s * FS * w.s; w.b.style.cssText = 'transform:translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-50%) rotate(' + (-turn(w) * 57).toFixed(1) + 'deg);font-size:' + f.toFixed(1) + 'px;width:' + (q.s * w.w * w.s).toFixed(1) + 'px;height:' + (q.s * BH * w.s).toFixed(1) + 'px;opacity:' + (w.s < .2 ? 0 : 1); });
    SS.forEach(function (s) { var q = D.proj(s.p), z = Math.max(64, q.s * 1.25); s.b.style.cssText = 'transform:translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-50%);width:' + z.toFixed(0) + 'px;height:' + z.toFixed(0) + 'px'; });
    if (talk) { var o = talk.who, isS = SS.indexOf(o) >= 0, p = D.proj([o.p[0], o.p[1] + (isS ? 1.3 : SS.some(function (s) { return s.on === o.id; }) ? 2.3 : 1.25), o.p[2]]), b = $('balon'), hw = b.offsetWidth / 2 + 10, x = Math.max(hw, Math.min(innerWidth - hw, p.x)); if (!isS && !W[o.id]) return hideTalk(); b.style.transform = 'translate(' + x.toFixed(0) + 'px,' + p.y.toFixed(0) + 'px) translate(-50%,-100%)'; b.style.setProperty('--ekor', (p.x - x).toFixed(0) + 'px'); }
  }
  function jump(w) { return Math.sin(w.hop * Math.PI) * w.hh + (FACE[w.id] && !D.calm ? Math.sin(D.st.t * 2.2 + w.ph) * .03 : 0); }
  function turn(w) { return w.sh ? Math.sin(D.st.t * 46) * .13 * w.sh : 0; }
  function eyes(L, P, y, z, u, t, ph, mood) { var bl = (t * .37 + ph) % 1 > .965 ? .12 : 1; [-1, 1].forEach(function (s) { L.box(P, s * .17 * u, y, z, .3 * u, .32 * u * bl, .1, '#ffffff', .12); L.box(P, s * .17 * u + Math.sin(t * .7 + ph) * .035 * u, y - .02 * u, z + .055, .14 * u, .19 * u * bl, .03, '#1b1b23'); if (mood === 'marah' || mood === 'sad') L.box(P, s * .18 * u, y + .22 * u, z + .05, .32 * u, .07 * u, .06, '#1b1b23', 0, 0, 0, s * (mood === 'sad' ? -.4 : .4)); }); }
  function paint(L, t) {
    (layout.rows || []).forEach(function (r) { if (!order.length) return; L.box(null, 0, r.y - .02, r.z, r.w, .26, 1.7, '#ffffff'); L.box(null, 0, r.y - .12, r.z, r.w + .14, .16, 1.84, '#ffc629', .1); if (r.y) L.box(null, 0, r.y / 2 - .1, r.z - .3, r.w * .8, r.y, .8, '#c9d8ea'); });
    Object.keys(W).forEach(function (id) {
      var w = W[id], c = KIND[id], P = G(null, w.p[0], w.p[1] + jump(w), w.p[2], 0, 0, turn(w), w.s), face = FACE[id], l = w.w, up = id === 'do' && cur && cur.drag && SS.some(function (s) { return s.drag && s.drag.on; });
      L.box(P, 0, 0, 0, l, BH, .92, c[0], .06); L.box(P, 0, -BH / 2 + .09, 0, l + .05, .18, .97, c[1]); L.box(P, 0, BH / 2 - .04, 0, l + .05, .1, .97, c[0], .25);
      if (!face) return; [-1, 1].forEach(function (s) { L.box(P, s * Math.min(.32, l / 4), -BH / 2 - .1, .1, .26, .22, .42, c[1]); }); var ex = id === 's' || id === 'v' || id === 'do' ? -Math.max(0, l / 2 - .55) : 0, h = G(P, ex, BH / 2 + .2, .2); L.box(h, 0, 0, -.12, .74, .42, .36, c[0], .06); eyes(L, h, .02, .09, 1, t, w.ph, id === 'not' ? 'marah' : '');
      if (id === 'do') { L.box(h, -.22, .4, -.1, .05, .42, .05, '#94a3b8'); L.box(h, -.22, .64, -.1, .17, .17, .17, '#4ade80', 1 + Math.sin(t * 6) * .5); [-1, 1].forEach(function (s) { var g = G(P, s * (l / 2 + .06), .1, .1, 0, 0, s * (up ? 2.5 + Math.sin(t * 14) * .3 : .5 + Math.sin(t * 2.4 + s) * .1)); L.box(g, 0, -.28, 0, .17, .56, .2, c[1]); L.box(g, 0, -.6, 0, .28, .22, .28, '#ffffff'); }); }
      if (id === 'not') [-1, 1].forEach(function (s) { L.box(P, s * (l / 2 + .14), .05, .25, .24, .3, .5, c[1]); });
    });
    SS.forEach(function (s) {
      var dr = s.drag && s.drag.on, z = dr ? 1.3 : s.sel ? 1.2 : 1.05, sq = Math.sin(s.sq * 12) * s.sq * .35, b = D.calm ? 0 : Math.abs(Math.sin(t * 4 + s.ph)) * (s.on && !s.a && !dr ? .09 : 0) + (s.sel ? Math.abs(Math.sin(t * 9)) * .25 : 0), P = G(null, s.p[0], s.p[1] + b, s.p[2], s.sel ? Math.sin(t * 6) * .4 : 0, 0, -(s.tilt || 0) * .6 - (s.spin || 0), z), i;
      for (i = 0; i < 3; i++) { P[i] *= 1 + sq; P[4 + i] *= 1 - sq; } A.text(L, P, 'S', 0, .1, 0, .155, '#e8112d', .1); eyes(L, P, .47, .12, .66, t, s.ph, s.mood); [-1, 1].forEach(function (d) { L.box(P, d * .17, -.5, .03, .14, .18, .22, '#8f0b1f'); L.box(G(P, d * .42, .02, .02, 0, 0, d * (dr || s.a ? 2.4 : .6 + Math.sin(t * 5 + s.ph) * .3)), 0, -.13, 0, .1, .28, .1, '#8f0b1f'); });
    });
  }

  /* ================= MULAI ================= */
  function setSound() { $('suara').textContent = save.sound ? '🔊' : '🔇'; $('suara').setAttribute('aria-label', save.sound ? 'Matikan suara' : 'Nyalakan suara'); }
  if (!D.init($('kanvas'))) { $('awal').hidden = true; $('gagal').hidden = false; return; }
  D.add = function (n, o, m) { var l = D.st.actors.slice(); D.actors([[n, o, m]]); D.st.actors = l.concat(D.st.actors); };
  var w0 = T.getData('math/penjaga-waktu'), h0 = w0.hero, g0 = w0.gear || {}; if (h0) D.st.look = { skin: h0.skin, shirt: h0.cloak, trim: '#ffd34d', pants: h0.sex === 'p' ? '#312e81' : '#1e3a8a', hair: h0.hairC, style: h0.hair, suit: g0.suit, hat: g0.hat, back: g0.back, pack: '#ef4444' };
  D.on(tick, paint); S.on = save.sound; setSound(); D.view('intro'); D.actors([['run', { o: CAT }]]);
  // pembuka: S menunggang kucing yang berlari
  (function () { var s = { p: [0, 3, 0], sq: 0, tilt: 0, mood: 'happy', ph: 0, b: el('span', 'es'), free: function (s, t) { var a = D.st.actors[0]; if (a) s.p = [a.D.x, 2.55 + Math.abs(Math.sin(t * 12)) * .25, 0]; s.tilt = Math.sin(t * 8) * .3; } }; SS.push(s); })();
  var first = SCENES.findIndex(function (s, i) { return !save.done[i]; }); if (first < 0) first = 0; $('mulai').textContent = first ? 'Lanjut adegan ' + (first + 1) : 'Mulai';
  $('mulai').addEventListener('click', function () { $('awal').hidden = true; document.body.classList.add('jalan'); go(first); });
  $('suara').addEventListener('click', function () { save.sound = S.toggle(); if (!save.sound) hush(); store(); setSound(); });
  addEventListener('resize', function () { if (order.length) layout(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) hush(); var c = S.ctx && S.ctx(); if (c) { if (document.hidden) c.suspend(); else if (S.on) c.resume(); } });
  // alat uji
  window.SSUji = { D: D, W: W, get cur() { return cur; }, get SS() { return SS; }, get order() { return order; }, go: go, finish: finish, sendS: sendS, get at() { return [scene, step]; }, bad: function () { var o = []; [].concat(NEG.one, NEG.many, HAVE, ASK, BUGS, STORM, [RUN]).forEach(function (i) { o.push([R.pos(i.s, i.v, i.r), R.neg(i.s, i.v, i.r), R.ask(i.s, i.v, i.r)]); }); return o; } };
  $('mulai').disabled = false;
})();
