/*
 * DREAM BUILDERS · LAYAR DAN ALUR PERMAINAN
 * Tokoh → Dream Town (pilih impian, warga, Discovery Book) → Job (4 soal + 1 kegiatan tangan) → Toko → Hands-on Build → adegan → … → Grand Opening → hiasan dan My Creation.
 * Kegiatan tangan: dream/tangan.js. Warga, Oops, Discovery Book, dan My Creation: dream/kota.js.
 * Simpanan: TamanProgress 'dream/dream-builders'. Tokoh dan skin memakai dompet Penjaga ('math/penjaga-waktu').
 * Menambah goal: buat dream/goal-xxx.js yang mendorong objek ke window.DBGoals, lalu tulis di dream-builders.html.
 */
(function () {
  'use strict';
  var T = window.TamanProgress, P = window.DBPanggung, S = window.DBSuara, Q = window.DBSoal, TT = window.TamanTopic, GOALS = window.DBGoals, ID = Q.ID, WID = 'math/penjaga-waktu';
  var save = Object.assign({ bp: 0, goals: {}, style: 'blok', music: 'pop', own: {}, hist: [], seen: {}, errs: {}, sound: true, last: null }, T.getData(ID));
  var wallet = T.getData(WID), panel = $('panel'), bar = $('atas'), pops = $('pops'), cur = null, keyFn = null, screenId = 0, RARE = ['Common', 'Rare', 'Epic'], NAMES = { math: 'Math', science: 'Science', english: 'English' };
  var THEME = { blok: ['🏝️', 'Block Island', 0], neon: ['🌌', 'Neon Deep', 800], toy: ['🧸', 'Toy Room', 800] }, MUSIC = { pop: ['🕹️', 'Arcade Pop', 0], chill: ['🎧', 'Chill Beats', 400], epic: ['🎻', 'Epic Quest', 400] };
  var SKIN = ['#FFDBAC', '#F1C27D', '#D9A066', '#A86B3C', '#6F4424'], HAIRC = ['#3F2A1D', '#1E293B', '#B45309', '#0D9488', '#7C3AED', '#EAB308', '#DB6B97'], CLOAK = ['#0EA5E9', '#DC2626', '#EA580C', '#15803D', '#7C3AED', '#334155', '#DB2777'];
  var GEAR = { suit: ['Outfit', { ninja: 'Night Ninja', samurai: 'Crimson Samurai', knight: 'Royal Knight', mecha: 'Mecha X-9', inferno: 'Inferno Armor', galaksi: 'Galaxy Warrior' }], hat: ['Head', { ikat: 'Time Headband', kucing: 'Shadow Cat', sihir: 'Star Wizard', robot: 'Cyber Helm', ninja: 'Silent Ninja', viking: 'Storm Viking', mahkota: 'Crown of Time', oni: 'Blaze Horns', halo: 'Celestial Halo', naga: 'Emerald Dragon', phoenix: 'Phoenix Flame', galaksi: 'Galaxy King' }], back: ['Back', { balon: 'Sky Balloon', sayap: 'Angel Wings', roket: 'Rocket Booster', katana: 'Twin Katana', gir: 'Clockwork Gear', kristal: 'Crystal Wings', iblis: 'Shadow Wings', phoenix: 'Phoenix Wings', galaksi: 'Galaxy Cape' }], aura: ['Aura', { sakura: 'Sakura Breeze', es: 'Frost Aura', petir: 'Thunder Aura', api: 'Blaze Aura', bayangan: 'Shadow Aura', emas: 'Golden Power', galaksi: 'Galaxy Aura' }] };

  /* ---------- alat kecil ---------- */
  function $(i) { return document.getElementById(i); }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plain(s) { return String(s).replace(/<[^>]*>/g, ''); }
  function store() { T.setData(ID, save); }
  function wstore(o) { wallet = Object.assign({}, T.getData(WID), o); T.setData(WID, wallet); }
  function btn(txt, fn, cls) { var b = el('button', 'tb ' + (cls || ''), txt); b.type = 'button'; b.addEventListener('click', function () { if (!b.disabled) fn(b); }); return b; }
  function row(list, cls) { var r = el('div', cls || 'baris'); list.forEach(function (b) { if (b) r.appendChild(b); }); return r; }
  function say(t) { if (save.sound && TT) TT.speak(plain(t).replace(/_{2,}|…/g, ' … '), .85, 'en'); }
  function hush() { try { window.speechSynthesis.cancel(); } catch (e) { /* tidak ada suara */ } }
  function en(text, id, cls) { var d = el('p', 'en ' + (cls || ''), text + (id ? '<small>' + id + '</small>' : '')), b = el('button', 'dengar', '🔊'); b.type = 'button'; b.setAttribute('aria-label', 'Dengarkan kalimat bahasa Inggris'); b.addEventListener('click', function () { say(text); }); d.insertBefore(b, d.firstChild); return d; }
  function pop(t, cls) { [].forEach.call(pops.querySelectorAll('.pop'), function (x) { x.remove(); }); var p = el('div', 'pop ' + (cls || ''), t); pops.appendChild(p); setTimeout(function () { p.remove(); }, 1500); }
  function toast(t) { var p = el('div', 'kabar', t); pops.appendChild(p); setTimeout(function () { p.remove(); }, 3600); }
  function earn(n, why) { save.bp += n; store(); if (n) { pop('+' + n + ' BP' + (why ? ' <small>' + why + '</small>' : '')); S.fx('coin', .12); } head(); }
  function G(g) { var o = save.goals[g.id]; if (!o) o = save.goals[g.id] = { n: 0, V: [0, 0, 0, 0, 0, 0, 0], buy: 0, bag: {}, deco: [], ok: 0, all: 0, star: 0 }; return o; }
  function stars(g) { var o = G(g); return o.n < 6 ? 0 : 1 + (o.deco.length >= 3 ? 1 : 0) + (o.all && o.ok / o.all >= .7 ? 1 : 0); }
  function starText(n) { return '<span class="bintang" aria-label="' + n + ' dari 3 bintang">' + '★★★'.slice(0, n) + '<i>' + '★★★'.slice(n) + '</i></span>'; }
  function setLook() { var h = wallet.hero || { sex: 'l', skin: SKIN[1], hair: 'pendek', hairC: HAIRC[0], cloak: CLOAK[0] }, g = wallet.gear || {}; P.setLook({ skin: h.skin, shirt: h.cloak, trim: '#ffd34d', pants: h.sex === 'p' ? '#312e81' : '#1e3a8a', hair: h.hairC, style: h.hair, suit: g.suit, hat: g.hat, back: g.back, aura: g.aura, pack: '#ef4444' }); }

  /* ---------- kerangka layar ---------- */
  function open(kind, vol) { keyFn = null; hush(); screenId++; panel.className = 'p-' + kind; panel.innerHTML = ''; panel.hidden = false; panel.scrollTop = 0; S.vol(vol == null ? .8 : vol); head(); var id = screenId; requestAnimationFrame(function () { if (id === screenId) place(); }); setTimeout(function () { if (id === screenId) place(); }, 60); return panel; }
  function place() {   // geser pusat dunia 3D ke bagian layar yang tidak tertutup panel
    if (panel.hidden || P.acting) return P.shift(0, 0); var r = panel.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    if (!/bawah/.test(panel.className) && r.width < W * .75) P.shift(r.left > W * .2 ? r.left / W - 1 : 0, 0); else P.shift(0, Math.min(.75, 1 - (r.top + 40) / H));
  }
  function head() {
    bar.innerHTML = ''; var l = el('div', 'kiri'), r = el('div', 'kanan');
    if (screen.back) l.appendChild(btn('⬅️ ' + screen.back[0], screen.back[1], 'kecil')); else { var a = el('a', 'tb kecil', '🏠 Menu'); a.href = '../index.html'; l.appendChild(a); }
    r.appendChild(el('span', 'bp', '🔩 <b>' + save.bp + '</b> BP')); r.appendChild(btn(save.sound ? '🔊' : '🔇', function () { save.sound = S.toggle(); store(); hush(); head(); }, 'kecil')); r.lastChild.setAttribute('aria-label', save.sound ? 'Matikan suara' : 'Nyalakan suara');
    bar.appendChild(l); bar.appendChild(r);
  }
  var screen = { back: null };

  /* ================= awal dan tokoh ================= */
  function startScreen() {
    screen.back = null; var h = wallet.hero; panel.hidden = true; $('awal').hidden = false; head();
    $('mulai').textContent = save.last ? 'Lanjut membangun' : 'Mulai'; $('mulai').onclick = function () { $('awal').hidden = true; S.on = save.sound; S.music(save.music); S.fx('whoosh', 0, .6); if (h) town(); else heroScreen(true); };
    $('ganti').hidden = !h; $('ganti').onclick = function () { $('awal').hidden = true; S.on = save.sound; S.music(save.music); heroScreen(); };
  }
  function heroScreen(first) {
    var h = Object.assign({ name: '', sex: 'l', skin: SKIN[1], hair: 'pendek', hairC: HAIRC[0], cloak: CLOAK[0], needle: '#94A3B8' }, wallet.hero || {}), gear = Object.assign({}, wallet.gear || {}), own = wallet.owned || {}, picked = !!wallet.hero;
    screen.back = first ? null : ['Kembali', town]; var p = open('sisi'); if (!P.st.goal) P.setGoal(GOALS[0], { n: 0, V: [] }); P.hero(0, 6, 0, 'idle'); P.view('hero');
    function show() { wallet.hero = h; wallet.gear = gear; setLook(); }
    p.appendChild(el('h1', '', first ? 'Siapa pembangunnya?' : 'Tokohmu'));
    var f = el('label', 'isian', 'Nama'), inp = el('input'); inp.value = h.name || ''; inp.maxLength = 14; inp.placeholder = 'Tulis namamu'; inp.autocomplete = 'off'; inp.addEventListener('input', function () { h.name = inp.value; }); f.appendChild(inp); p.appendChild(f);
    function line(t, key, list, color) {
      var b = el('fieldset', '', '<legend>' + t + '</legend>'), w = el('div', color ? 'warna' : 'chips'); list.forEach(function (x) { var v = color ? x : x[0], c = el('button', color ? 'bulat' : 'chip', color ? '' : x[1]); c.type = 'button'; if (color) { c.style.background = v; c.setAttribute('aria-label', t + ' ' + (list.indexOf(x) + 1)); } c.setAttribute('aria-pressed', h[key] === v); c.addEventListener('click', function () { h[key] = v; if (key === 'sex' && !picked) { h.hair = v === 'p' ? 'dua' : 'pendek'; } if (key === 'hair') picked = true; S.fx('tap', 0, 1); show(); P.hero(0, 6, 0, 'cheer'); setTimeout(function () { if (P.now.n === 'hero') P.hero(0, 6, 0, 'idle'); }, 700); [].forEach.call(w.children, function (z) { z.setAttribute('aria-pressed', z === c); }); if (key === 'sex') { var q = p.querySelector('[data-k=hair]'); if (q) [].forEach.call(q.querySelectorAll('button'), function (z) { z.setAttribute('aria-pressed', z.dataset.v === h.hair); }); } }); c.dataset.v = v; w.appendChild(c); }); b.dataset.k = key; b.appendChild(w); p.appendChild(b);
    }
    line('Tokoh', 'sex', [['l', 'Laki-laki'], ['p', 'Perempuan']]); line('Rambut', 'hair', [['pendek', 'Pendek'], ['jabrik', 'Jabrik'], ['bob', 'Bob'], ['panjang', 'Panjang'], ['kuncir', 'Kuncir'], ['dua', 'Kuncir dua'], ['kepang', 'Kepang']]);
    line('Warna rambut', 'hairC', HAIRC, true); line('Kulit', 'skin', SKIN, true); line('Warna baju', 'cloak', CLOAK, true);
    Object.keys(GEAR).forEach(function (s) {
      var have = Object.keys(GEAR[s][1]).filter(function (i) { return own[s + ':' + i]; }); if (!have.length) return; var b = el('fieldset', '', '<legend>' + GEAR[s][0] + '</legend>'), w = el('div', 'chips');
      [''].concat(have).forEach(function (i) { var c = el('button', 'chip', i ? GEAR[s][1][i] : 'Tanpa'); c.type = 'button'; c.setAttribute('aria-pressed', (gear[s] || '') === i); c.addEventListener('click', function () { gear[s] = i; S.fx('tap', 0, 2); show(); [].forEach.call(w.children, function (z) { z.setAttribute('aria-pressed', z === c); }); }); w.appendChild(c); }); b.appendChild(w); p.appendChild(b);
    });
    p.appendChild(el('p', 'kecilan', 'Skin yang dibeli di Penjaga Angka langsung bisa dipakai di sini.'));
    p.appendChild(row([btn('Pakai tokoh ini', function () { h.name = (h.name || '').trim() || 'Builder'; wstore({ hero: h, gear: gear }); setLook(); S.fx('fanfare'); town(); }, 'utama')], 'baris bawah')); show();
  }

  /* ================= Dream Town ================= */
  function mine() { var m = {}; GOALS.forEach(function (g) { var o = save.goals[g.id], c = o && window.DBKota && DBKota.COL[o.col]; if (o && (o.name || c)) m[g.id] = { name: o.name || '', trim: c ? c[1] : null, board: c ? c[2] : null }; }); P.st.mine = m; }   // nama dan warna pilihan anak
  function town(sel) {
    mine(); var K = window.DBKota; P.st.folk = K.folk(); P.onFolk = function (f) { K.visit(f.v); };
    var i = typeof sel === 'number' ? sel : Math.max(0, GOALS.findIndex(function (g) { return g.id === save.last; })), n = GOALS.length; cur = null; screen.back = null; P.setStyle(save.style);
    P.setTown(GOALS.map(function (g) { var o = G(g); return { goal: g, n: o.n, V: o.V, deco: o.deco }; }), i); P.onSwipe = function (d) { go((i + d + n) % n); };
    function go(x) { i = x; P.pickTown(i); S.fx('whoosh', 0, .35); draw(); }
    function draw() {
      var p = open('bawah'), g = GOALS[i], o = G(g), done = o.n >= 6; keyFn = function (e) { if (e.key === 'ArrowRight') go((i + 1) % n); if (e.key === 'ArrowLeft') go((i + n - 1) % n); };
      var t = el('div', 'judul', '<h1>' + g.icon + ' ' + esc(G(g).name || g.name) + '</h1>'); if (done) t.insertAdjacentHTML('beforeend', starText(stars(g))); p.appendChild(t);
      p.appendChild(el('p', '', done ? 'Sudah dibuka! Kamu bisa menghias lagi atau mengumpulkan bintang.' : o.n || o.buy ? 'Tahap ' + (o.n + 1) + ' dari 6: <b>' + g.stages[o.n].n + '</b>' : g.desc));
      p.appendChild(row([n > 1 && arrow('◀', i + n - 1), btn(done ? 'Masuk' : o.n || o.buy ? 'Lanjut membangun' : 'Bangun ini!', function () { save.last = g.id; store(); if (!o.n && !o.buy && !o.met) intro(g); else hub(g); }, 'utama'), n > 1 && arrow('▶', i + 1)], 'baris tengah'));
      if (n > 1) { var d = el('div', 'titik'); GOALS.forEach(function (q, j) { var b = el('button', '', q.icon); b.type = 'button'; b.setAttribute('aria-label', q.name); b.setAttribute('aria-pressed', j === i); b.addEventListener('click', function () { go(j); }); d.appendChild(b); }); p.appendChild(d); }
      var wait = K.today().filter(function (v) { return !v.done; }).length; p.appendChild(row([btn(wait ? '🙋 ' + wait + ' warga butuh bantuan' : '💛 Warga', function () { K.visitors(); }, 'kecil' + (wait ? ' ajak' : '')), btn('📖 Discovery Book', function () { K.book(); }, 'kecil'), btn('🧍 Tokoh', function () { heroScreen(); }, 'kecil'), btn('🎨 Tema', function () { themes(); }, 'kecil'), btn('📋 Laporan', report, 'kecil')], 'baris tengah'));
    }
    function arrow(t, x) { var b = btn(t, function () { go(x % n); }, 'panah'); b.setAttribute('aria-label', t === '◀' ? 'Impian sebelumnya' : 'Impian berikutnya'); return b; }
    draw();
  }
  function intro(g) {   // gambaran hasil akhir dan daftar kebutuhan
    screen.back = ['Kota', town]; P.setGoal(g, { n: 6, V: [0, 1, 1, 1, 1, 2, 1] }); P.view('idle'); P.cut(); P.st.hero.hide = 0; S.fx('epic'); var p = open('sisi');
    p.appendChild(el('h1', '', g.name)); p.appendChild(el('p', '', 'Inilah impianmu kalau sudah jadi. Untuk membangunnya, kamu butuh:'));
    var l = el('ol', 'daftar'); g.stages.forEach(function (s) { l.appendChild(el('li', '', '<b>' + s.n + '</b> ' + s.id)); }); p.appendChild(l);
    p.appendChild(el('p', '', '<b>Caranya:</b> kerjakan Job untuk mendapat Build Points (BP), beli barangnya di toko, lalu bangun.'));
    p.appendChild(row([btn('Ayo mulai!', function () { G(g).met = 1; store(); hub(g); }, 'utama')], 'baris bawah'));
  }

  /* ================= pusat sebuah goal ================= */
  function scene(g) { var o = G(g); mine(); P.setStyle(save.style); P.setGoal(g, { n: o.n, V: o.V, deco: o.deco }); P.view('idle'); }
  function hub(g) {
    var o = G(g), k = o.n + 1, s = g.stages[o.n]; cur = g; save.last = g.id; store(); screen.back = ['Kota', function () { town(); }]; if (P.st.goal !== g || P.st.town) P.cut(); scene(g); var p = open('bawah');
    var t = el('ol', 'tahap'); g.stages.forEach(function (x, i) { var b = el('li', i < o.n ? 'sudah' : i === o.n ? 'kini' : ''); if (i < o.n) { var q = btn('<i>▶</i>' + x.n, function () { replay(g, i + 1); }, 'putar'); q.setAttribute('aria-label', 'Putar lagi adegan ' + x.n); b.appendChild(q); } else b.textContent = x.n; t.appendChild(b); }); p.appendChild(t);
    if (s) {
      var low = s.items[0].p, can = save.bp >= low; p.appendChild(en(s.brief, s.briefId, 'pesan'));
      if (o.buy) p.appendChild(row([btn('🔨 Build it!', function () { buildTask(g, k); }, 'utama'), btn('💼 Job', function () { job(g); }, '')], 'baris tengah'));
      else { if (!can) p.appendChild(meter(save.bp, low, 'Kurang ' + (low - save.bp) + ' BP lagi untuk ' + s.items[0].n)); p.appendChild(row([btn('🛒 Ke toko', function () { shop(g, k); }, can ? 'utama' : ''), btn('💼 Kerjakan Job', function () { job(g); }, can ? '' : 'utama')].sort(function (a, b) { return /utama/.test(b.className) - /utama/.test(a.className); }), 'baris tengah')); }
    } else {
      var st = stars(g), d = el('div', 'judul', '<h2>' + esc(o.name || g.name) + '</h2>' + starText(st)); p.appendChild(d); p.appendChild(el('p', '', st === 3 ? 'Sempurna! Semua bintang sudah kamu dapat.' : o.deco.length < 3 ? 'Letakkan ' + (3 - o.deco.length) + ' hiasan lagi untuk mendapat satu bintang.' : 'Kumpulkan jawaban benar sampai 70% untuk bintang terakhir. Sekarang ' + Math.round(100 * o.ok / Math.max(1, o.all)) + '%.'));
      p.appendChild(row([btn('✨ Hias', function () { deco(g); }, 'utama'), btn('🎨 My Creation', function () { DBKota.creation(g); }, ''), btn('💼 Job', function () { job(g); }, ''), btn('🛠️ Hands-on', function () { workshop(g); }, ''), btn('🔧 Bantu Oops', function () { DBKota.oops(g); }, ''), btn('🏘️ Impian lain', function () { var i = GOALS.findIndex(function (x) { return G(x).n < 6; }); town(i < 0 ? 0 : i); }, ''), btn('🎨 Tema', function () { themes(g); }, '')], 'baris tengah'));
    }
    if (s) p.appendChild(row([o.n >= (g.decoFrom || 1) && s ? btn('✨ Hias', function () { deco(g); }, 'kecil') : null, btn('🔧 Bantu Oops', function () { DBKota.oops(g); }, 'kecil'), o.n ? btn('🛠️ Hands-on', function () { workshop(g); }, 'kecil') : null, btn('🎨 Tema', function () { themes(g); }, 'kecil')], 'baris tengah'));
  }
  function meter(a, b, t) { var m = el('div', 'meter', '<i style="width:' + Math.min(100, 100 * a / b) + '%"></i><span>' + t + '</span>'); return m; }

  /* ================= soal ================= */
  // satu soal. selesai(benar di percobaan ke-, 0 = belum benar)
  function ask(host, q, done) {
    if (window.DBGame) window.DBGame.q = q; var tries = 0, box = el('div', 'soal kertas ' + q._sub), tools = el('div', 'bantu'), out = el('div', 'umpan'), zone, over = false; document.body.className = document.body.className.replace(/\b(math|science|english)\b/g, '').trim() + ' ' + q._sub; keyFn = null; out.setAttribute('aria-live', 'polite');
    box.appendChild(el('span', 'mapel', NAMES[q._sub] + (q._old ? ' · soal yang perlu diulang' : '')));
    if (q.passage) { var d = el('details', 'bacaan', '<summary>📖 ' + (q.passageTitle || 'Read the text') + '</summary><div>' + q.passage + '</div>'); d.open = true; box.appendChild(d); }
    if (q.listen) box.appendChild(btn('🔊 Listen', function () { if (TT) TT.speak(q.listen, .82, q.listenLang || 'en'); }, 'utama'));
    box.appendChild(el('div', 'tanya', q.q)); var tr = el('div', 'arti', q.qId || ''); tr.hidden = true; if (q.qId && plain(q.qId) !== plain(q.q)) { box.appendChild(tr); tools.appendChild(btn('Arti', function (b) { tr.hidden = !tr.hidden; b.setAttribute('aria-pressed', !tr.hidden); box.classList.toggle('id', !tr.hidden); }, 'kecil')); }
    if (!q.listen) tools.appendChild(btn('🔊', function () { say(q.q); }, 'kecil')); tools.lastChild.setAttribute('aria-label', 'Bacakan soal');
    if (q.hint) tools.appendChild(btn('💡 Petunjuk', function (b) { b.disabled = true; note('petunjuk', q.hint); }, 'kecil'));
    if (q.help && window.TamanWidgets && TamanWidgets.has(q.help.widget)) tools.appendChild(btn('🎬 Lihat caranya', function (b) { b.disabled = true; picture(); }, 'kecil'));
    if (q.visual) box.appendChild(el('div', 'gambar q-visual', q.visual)); box.appendChild(tools); zone = el('div', 'jawab'); box.appendChild(zone); box.appendChild(out); host.appendChild(box);
    function note(c, t) { var n = el('div', 'catatan ' + c, t); out.appendChild(n); return n; }
    function picture() { var b = el('div', 'catatan ilustrasi', q.help.caption ? '<p>🎬 ' + q.help.caption + '</p>' : ''), w = el('div'); b.appendChild(w); out.appendChild(b); try { TamanWidgets.mount(w, q.help.widget, q.help.params); } catch (e) { b.remove(); } }
    function answer(ok, two) {   // two = masih boleh mencoba lagi
      if (over) return false; tries++;
      if (ok) { over = true; out.innerHTML = ''; note('benar', '<b>' + Q.pick(['Great!', 'Correct!', 'Awesome!', 'Well done!']) + '</b> ' + (q.explainId || q.explain || '')); fin(tries); return false; }
      S.fx('wrong'); P.hero(P.st.hero.x, P.st.hero.z, P.st.hero.ry, 'think');
      if (two && tries < 2) { out.innerHTML = ''; note('petunjuk', '<b>Belum tepat.</b> ' + (q.hint || 'Baca soalnya sekali lagi pelan-pelan.') + ' Coba sekali lagi, ya!'); return true; }
      over = true; out.innerHTML = ''; var x = [].concat(q.answer)[0]; note('salah', '<b>Jawabannya: ' + (/<svg/.test(x) ? 'yang berwarna hijau' : x) + '</b><br>' + (q.explainId || q.explain || '')); if (q.help && window.TamanWidgets && TamanWidgets.has(q.help.widget)) picture(); fin(0); return false;
    }
    function fin(t) { keyFn = null; tools.remove(); var first = t === 1; Q.note(q, first); log(q, first); done(t, out); setTimeout(function () { if (out.lastChild) out.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60); }
    if (q.type === 'mcq') choices(q, zone, answer); else if (PASoal.accepted(q).some(PASoal.isNum)) keypad(q, zone, answer); else typing(q, zone, answer);
  }
  function log(q, ok) {
    save.hist.push([q._sub, ok ? 1 : 0, Math.floor(Date.now() / 864e5), q._goal || '']); if (save.hist.length > 600) save.hist.shift(); if (cur) { var o = G(cur); o.all++; if (ok) o.ok++; }
    if (ok) delete save.errs[q._key]; else { var e = save.errs[q._key] || { n: 0 }; e.n++; e.s = q._sub; e.q = plain(q.qId || q.q).slice(0, 170); e.h = plain(q.hint || '').slice(0, 170); save.errs[q._key] = e; var ks = Object.keys(save.errs); if (ks.length > 60) delete save.errs[ks[0]]; } store();
  }
  function choices(q, host, answer) {
    var right = PASoal.right(q), idx = q.options.map(function (_, i) { return i; }), all = [], pics = /<svg|<img/.test(q.options.join('')), long = !pics && q.options.some(function (o) { return plain(o).length > 20; }), w = el('div', 'pilihan' + (long ? ' panjang' : '')); if (!q.keepOrder) Q.shuffle(idx);
    idx.forEach(function (i, n) {
      var t = q.optionsId && q.optionsId[i] !== q.options[i] ? '<small class="id-t">' + q.optionsId[i] + '</small>' : '', b = btn(q.options[i] + t, function () { b.disabled = true; if (i === right) { b.classList.add('hijau'); all.forEach(function (z) { z.disabled = true; }); answer(true); } else { b.classList.add('merah'); if (!answer(false, q.options.length > 2)) { all.forEach(function (z) { z.disabled = true; }); all[right].classList.add('hijau'); } } }, 'opsi'); all[i] = b; w.appendChild(b);
    }); host.appendChild(w); keyFn = function (e) { var n = '1234'.indexOf(e.key); if (e.key && n >= 0 && w.children[n]) w.children[n].click(); };
  }
  function keypad(q, host, answer) {
    var acc = PASoal.accepted(q), v = '', out = el('output', 'angka'), keys = el('div', 'tombol'), ok, num = acc.some(function (a) { return /^[\d\s.,:\/\-%]+$/.test(a); }), raw = [].concat(q.answer).map(String), unit = ''; raw.some(function (a) { var m = num && a.match(/^[\d\s.,]+?\s?([a-zA-Z%°²$][^\d]*)$/); if (m && raw.some(function (z) { return /^[\d\s.,]+$/.test(z); })) unit = m[1]; return unit; });
    function draw() { out.innerHTML = (v ? esc(v) : '<i>?</i>') + (unit ? ' <small>' + unit + '</small>' : ''); ok.disabled = !/\d/.test(v); }
    function put(c) { if (v.length < 12) { v += c.length > 1 ? ' ' + c : c; S.fx('tap', 0, 1); draw(); } }
    function back() { v = v.replace(/( [ap]\.m\.|.)$/, ''); draw(); }
    function send() { if (!/\d/.test(v)) return; var good = acc.indexOf(TT.norm(v)) >= 0; if (good) { out.className = 'angka hijau'; end(); answer(true); } else { var again = answer(false, true); if (again) { v = ''; draw(); out.className = 'angka goyang'; setTimeout(function () { out.className = 'angka'; }, 500); } else { out.className = 'angka merah'; end(); } } }
    function end() { keys.remove(); ok.remove(); }
    '7 8 9 / 4 5 6 : 1 2 3 . 0 − %'.split(' ').concat(num ? [] : ['a.m.', 'p.m.']).forEach(function (c) { var b = btn(c, function () { put(c); }, /\d/.test(c) ? 'digit' : 'tanda'); keys.appendChild(b); });
    var d = btn('⌫', back, 'tanda'); d.setAttribute('aria-label', 'Hapus'); keys.appendChild(d); ok = btn('Cek', send, 'utama'); host.appendChild(out); host.appendChild(keys); host.appendChild(ok); draw();
    keyFn = function (e) { if (/^[0-9.:\/%]$/.test(e.key)) put(e.key); else if (e.key === '-') put('−'); else if (e.key === 'Backspace') back(); else if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') send(); };
  }
  function typing(q, host, answer) {
    var f = el('form', 'ketik'), i = el('input'), ok = btn('Cek', function () {}, 'utama'); ok.type = 'submit'; i.autocomplete = 'off'; i.autocapitalize = 'off'; i.spellcheck = false; i.placeholder = 'Type your answer…'; i.setAttribute('aria-label', 'Jawaban'); f.appendChild(i); f.appendChild(ok); host.appendChild(f);
    f.addEventListener('submit', function (e) { e.preventDefault(); var t = TT.norm(i.value); if (!t) return; var good = PASoal.accepted(q).indexOf(t) >= 0, again = answer(good, true); if (good || !again) { i.disabled = true; i.className = good ? 'hijau' : 'merah'; ok.remove(); } else i.select(); });
  }

  /* ================= Job: 5 soal ================= */
  function job(g) {
    var o = G(g), k = Math.min(o.n, 5), list = Q.round(save, g, o.n >= 6 ? Q.ri(0, 5) : k, 5), i = 0, streak = 0, got = 0, first = 0, boxes = 0, h = Q.ri(1, 3); list[h] = { _hand: DBTangan.any(list[h]._sub, g.id, save.seen.tangan = save.seen.tangan || []) }; store();   // satu dari lima soal diganti kegiatan tangan
    screen.back = ['Berhenti', function () { hub(g); }]; P.crate(0); P.home(); P.view('job', { client: g.client }); S.fx('whoosh', 0, .5);
    function next() {
      if (i >= list.length) return end(); var p = open('sisi', .35), q = list[i]; P.home(); P.hero(P.st.hero.x, P.st.hero.z, .35, 'think'); P.view('job', { client: g.client });
      p.appendChild(el('div', 'langkah', list.map(function (_, j) { return '<i class="' + (j < i ? 'sudah' : j === i ? 'kini' : '') + '"></i>'; }).join('') + '<span>Soal ' + (i + 1) + ' dari ' + list.length + '</span>'));
      (q._hand ? DBTangan.play.bind(null, p, q._hand, KIT) : ask.bind(null, p, q))(function (t, out) {
        if (t) { streak = t === 1 ? streak + 1 : 0; var n = t === 1 ? 10 + Math.min(5, Math.max(0, streak - 1)) : 5; got += n; if (t === 1) first++; boxes++; P.crate(boxes); P.hero(P.st.hero.x, P.st.hero.z, .35, 'cheer'); S.fx('right', 0, streak); S.fx('brick', .3); P.C.burst(26, P.st.hero.x + 1.8, 1.6, P.st.hero.z - .4, 4, '#ffd34d', { g: 6, s: .22, l: .8, k: 3 }); earn(n, streak > 1 ? streak + ' beruntun!' : ''); } else streak = 0;
        i++; var b = btn(i < list.length ? 'Lanjut' : 'Selesai', next, 'utama'); out.appendChild(b); b.focus({ preventScroll: true }); place();
      });
      place();
    }
    function end() {
      var all = first === list.length; if (all) { got += 10; earn(10, 'semua benar!'); S.fx('fanfare'); P.C.confetti(60, { x: P.st.hero.x, z: P.st.hero.z - 4 }); } else S.fx('buy'); save.jobs = (save.jobs || 0) + 1; store(); P.hero(P.st.hero.x, P.st.hero.z, .35, 'lift');
      screen.back = ['Kota', function () { town(); }]; var p = open('sisi'); p.appendChild(el('h1', '', all ? 'Perfect job!' : 'Job done!')); p.appendChild(el('p', 'besar', '+' + got + ' BP')); p.appendChild(el('p', '', first + ' dari ' + list.length + ' soal langsung benar.' + (first < list.length ? ' Soal yang belum tepat akan muncul lagi nanti.' : '')));
      var s = g.stages[o.n], low = s && !o.buy ? s.items[0].p : 0, can = s && !o.buy && save.bp >= low; if (low && !can) p.appendChild(meter(save.bp, low, 'Kurang ' + (low - save.bp) + ' BP lagi untuk ' + s.items[0].n));
      p.appendChild(row([can ? btn('🛒 Ke toko', function () { shop(g, o.n + 1); }, 'utama') : btn('💼 Job berikutnya', function () { job(g); }, 'utama'), can ? btn('💼 Job lagi', function () { job(g); }, '') : null, btn('Lihat bangunan', function () { hub(g); }, '')], 'baris bawah'));
    }
    next();
  }

  /* ================= toko tahap dan soal memasang ================= */
  function stub(g, q) { q._sub = 'math'; q._themed = 1; q._topic = ID; q._goal = g.id; return q; }
  function shop(g, k) {
    var s = g.stages[k - 1], sel = 0; for (var i = 0; i < 3; i++) if (save.bp >= s.items[i].p) sel = i; screen.back = ['Kembali', function () { hub(g); }];
    function draw() {
      var p = open('sisi'); P.view('show', { draw: function (L, M, st, t) { s.show(L, M, sel, st, t); } }); p.appendChild(el('h1', '', s.n)); p.appendChild(el('p', '', 'Pilih satu. Semuanya bisa dipakai, yang langka tampil lebih keren.'));
      s.items.forEach(function (it, i) { var b = btn('<span><em class="r' + i + '">' + (k === 5 && i === 2 ? 'Legendary' : RARE[i]) + '</em>' + it.n + '</span><b>' + it.p + ' BP</b>', function () { sel = i; S.fx('tap', 0, i + 1); draw(); }, 'barang'); b.setAttribute('aria-pressed', i === sel); p.appendChild(b); });
      var it = s.items[sel], can = save.bp >= it.p; if (!can) p.appendChild(meter(save.bp, it.p, 'Kurang ' + (it.p - save.bp) + ' BP lagi'));
      p.appendChild(row([can ? btn('Beli ' + it.n, function () { pay(it.p, it.n, g, function () { var o = G(g); o.V[k] = sel; o.buy = 1; store(); buildTask(g, k); }); }, 'utama') : btn('💼 Kerjakan Job', function () { job(g); }, 'utama')], 'baris bawah'));
    }
    draw();
  }
  function pay(price, name, g, done) {   // kasir: anak menghitung sisa BP sendiri
    var bp = save.bp, left = bp - price, p = open('sisi', .4); p.appendChild(el('h1', '', 'Kasir'));
    ask(p, stub(g, Object.assign(Q.n('m', 'You have <b>' + bp + ' BP</b>. The ' + name + ' costs <b>' + price + ' BP</b>. How many BP will you have <b>left</b>?', 'Kamu punya ' + bp + ' BP. Harganya ' + price + ' BP. Berapa BP sisanya?', left, 'Sisa = uang yang kamu punya − harga.', bp + ' − ' + price + ' = ' + left), { _key: 'kasir' })), function (t, out) {
      if (t) S.fx('right'); save.bp = left; store(); head(); S.fx('buy', .1); pop('−' + price + ' BP', 'keluar'); var b = btn('Ambil barangnya', done, 'utama'); out.appendChild(b); b.focus({ preventScroll: true }); place();
    });
  }
  // Hands-on Build: sebelum adegan, anak mengerjakan bagian itu dengan tangannya sendiri (dream/tangan.isi.js)
  function hands(g, k, title, next) {
    scene(g); P.crate(0); var p = open('sisi', .4); panel.classList.add('p-tangan'); p.appendChild(el('h1', '', title));
    DBTangan.play(p, DBTangan.make(g.id, k - 1), KIT, function (t, out) { var o = G(g), had = (o.hand = o.hand || {})[k]; if (t) { o.hand[k] = 1; S.fx('right'); earn(had ? 5 : t === 1 ? 15 : 8); } store(); next(t, out); place(); });
  }
  function buildTask(g, k) {
    screen.back = ['Nanti saja', function () { hub(g); }]; hands(g, k, 'Hands-on Build', function (t, out) { S.fx('hammer', .2); var b = btn('🔨 Build it!', function () { film(g, k, true); }, 'utama'); out.appendChild(b); b.focus({ preventScroll: true }); });
  }
  function workshop(g) {   // kegiatan tangan dari tahap yang sudah dibangun, boleh diulang
    var o = G(g), h = o.hand || {}; screen.back = ['Kembali', function () { hub(g); }]; scene(g); var p = open('sisi'); p.appendChild(el('h1', '', 'Hands-on')); p.appendChild(el('p', '', 'Kerjakan lagi bagian yang kamu suka. Angkanya selalu berganti.'));
    function start(k) { screen.back = ['Kembali', function () { workshop(g); }]; hands(g, k, g.stages[k - 1].n, function (t, out) { out.appendChild(row([btn('🔁 Sekali lagi', function () { start(k); }, 'utama'), btn('Pilih yang lain', function () { workshop(g); }, '')], 'baris')); }); }
    g.stages.forEach(function (s, i) { if (i < o.n) p.appendChild(btn('<span>' + (h[i + 1] ? '✅ ' : '🛠️ ') + s.n + '</span><b>+' + (h[i + 1] ? 5 : 15) + ' BP</b>', function () { start(i + 1); }, 'barang')); });
  }

  /* ================= adegan ================= */
  function film(g, k, real) {
    var o = G(g), V = o.V, f = g.film[k], kartu = $('kartu'); hush(); panel.hidden = true; scene(g); P.st.V = V.slice(); P.st.deco = o.deco; P.shift(0, 0); S.vol(1.15); S.music(save.music); document.body.classList.add('film'); kartu.className = ''; kartu.innerHTML = ''; keyFn = null; power(0); $('adegan').textContent = g.name; P.onTap(power);
    P.film(k, function () { document.body.classList.remove('film'); kartu.className = ''; P.onTap(null); after(); }, function () { var c = f.name ? f.name(V) : [f.n, f.fact]; kartu.innerHTML = (c[2] ? '<span class="langka">' + c[2] + '</span>' : '') + '<h2>' + c[0] + '</h2><p>' + c[1] + '</p>'; kartu.className = 'muncul'; say(c[1]); setTimeout(function () { if (kartu.className === 'muncul') kartu.className = 'hilang'; }, 3900); });
    function after() {
      if (!real) return hub(g); o.n = k; o.buy = 0; store(); var c = f.name ? f.name(V) : [f.n, f.fact]; scene(g); screen.back = ['Kota', function () { town(); }]; if (k === 6) P.C.confetti(120); var p = open('bawah');
      if (k === 6) { earn(100, 'hadiah pembukaan'); S.fx('fanfare'); p.appendChild(el('div', 'judul', '<h1>Grand Opening!</h1>' + starText(stars(g)))); p.appendChild(el('p', '', g.name + ' sudah dibuka. Letakkan 3 hiasan dan jaga jawaban benar di atas 70% untuk mendapat 3 bintang.')); }
      else p.appendChild(el('div', 'judul', '<h1>' + c[0] + '</h1>')); p.appendChild(en(c[1], '', 'pesan'));
      p.appendChild(row([btn(k === 6 ? '✨ Hias sekarang' : 'Lanjut', function () { if (k === 6) deco(g); else hub(g); }, 'utama'), k === 6 ? btn('🎨 Beri nama', function () { DBKota.creation(g); }, '') : null, btn('🔁 Putar lagi', function () { film(g, k); }, '')], 'baris tengah'));
    }
  }
  function replay(g, k) { film(g, k, false); }
  function power(n) { var d = $('daya'), k = Math.min(1, n / 30); d.firstElementChild.firstElementChild.style.transform = 'scaleX(' + k + ')'; d.classList.toggle('penuh', k >= 1); $('dayaT').textContent = k >= 1 ? 'MAX POWER!' : 'TAP! POWER'; if (n === 30) { S.fx('epic'); P.C.flash(.2); P.C.confetti(60); } }

  /* ================= hiasan ================= */
  function deco(g) {
    var o = G(g), z = g.zone; screen.back = ['Selesai', function () { hub(g); }]; if (P.st.goal !== g || P.st.town) scene(g); P.st.deco = o.deco; P.view('idle'); var p = open('sisi'); p.appendChild(el('h1', '', 'Hiasan')); p.appendChild(el('p', '', 'Sentuh hiasan untuk membeli atau meletakkannya. Sudah diletakkan: <b>' + o.deco.length + '</b>'));
    g.deco.forEach(function (d) { var have = o.bag[d.id] || 0, b = btn('<span>' + d.i + ' ' + d.n + '</span><b>' + (have ? 'Letakkan' + (have > 1 ? ' (' + have + ')' : '') : d.p + ' BP') + '</b>', function () { if (have) put(d, null); else look(d); }, 'barang'); p.appendChild(b); });
    if (o.deco.length) { p.appendChild(el('h2', '', 'Sudah diletakkan')); var w = el('div', 'chips'); o.deco.forEach(function (x, i) { var d = g.deco.filter(function (q) { return q.id === x.id; })[0]; w.appendChild(btn(d.i + ' Pindahkan', function () { o.deco.splice(i, 1); put(d, x); }, 'chip')); w.lastChild.setAttribute('aria-label', 'Pindahkan ' + d.n); }); p.appendChild(w); }
    function look(d) {
      screen.back = ['Kembali', function () { deco(g); }]; var p = open('sisi'), can = save.bp >= d.p; P.view('show', { s: 1.15, draw: function (L, M, S0, t) { d.draw(L, M, S0, t); } }); p.appendChild(el('h1', '', d.n)); p.appendChild(el('p', 'besar', d.p + ' BP')); if (!can) p.appendChild(meter(save.bp, d.p, 'Kurang ' + (d.p - save.bp) + ' BP lagi'));
      p.appendChild(row([can ? btn('Beli', function () { pay(d.p, d.n, g, function () { o.bag[d.id] = (o.bag[d.id] || 0) + 1; store(); put(d, null); }); }, 'utama') : btn('💼 Kerjakan Job', function () { job(g); }, 'utama'), btn('Pilih yang lain', function () { deco(g); }, '')], 'baris bawah'));
    }
    function put(d, old) {
      var q = old ? Object.assign({}, old) : { id: d.id, x: (z.x0 + z.x1) / 2 + Q.ri(-2, 2), z: z.z0 + (z.z1 - z.z0) * .85, r: 0 }; screen.back = null; var p = open('bawah'); bar.firstChild.innerHTML = ''; P.view('place', { ghost: q }); p.appendChild(el('p', '', 'Geser di layar untuk memilih tempat <b>' + d.n + '</b>.'));
      p.appendChild(row([btn('↻ Putar', function () { q.r += Math.PI / 4; S.fx('tap', 0, 2); }, ''), btn('✔ Letakkan', function () { o.deco.push({ id: q.id, x: +q.x.toFixed(2), z: +q.z.toFixed(2), r: +q.r.toFixed(2) }); if (!old) o.bag[d.id]--; store(); P.st.deco = o.deco; S.fx('brick'); S.fx('glint', .1); P.C.burst(30, q.x, z.y + .4, q.z, 4, '#ffd34d', { s: .25, l: .8, k: 3 }); deco(g); if (o.deco.length === 3 && o.n >= 6) toast('⭐ Satu bintang untuk 3 hiasan!'); }, 'utama'), btn(old ? 'Simpan ke tas' : 'Nanti', function () { if (old) o.bag[d.id] = (o.bag[d.id] || 0) + 1; store(); deco(g); }, '')], 'baris tengah'));
      keyFn = function (e) { var s = .3; if (e.key === 'ArrowLeft') q.x = Math.max(z.x0, q.x - s); if (e.key === 'ArrowRight') q.x = Math.min(z.x1, q.x + s); if (e.key === 'ArrowUp') q.z = Math.max(z.z0, q.z - s); if (e.key === 'ArrowDown') q.z = Math.min(z.z1, q.z + s); };
    }
  }

  /* ================= tema dan musik ================= */
  function themes(g) {
    var back = function () { P.setStyle(save.style); S.music(save.music); if (g) hub(g); else town(); }; screen.back = ['Kembali', back]; if (g) { scene(g); } var p = open('sisi'); p.appendChild(el('h1', '', 'Tema & musik'));
    function part(t, list, key, pre, use) {
      p.appendChild(el('h2', '', t)); Object.keys(list).forEach(function (id) {
        var x = list[id], own = !x[2] || save.own[pre + id], b = btn('<span>' + x[0] + ' ' + x[1] + '</span><b>' + (save[key] === id ? 'Dipakai' : own ? 'Pakai' : x[2] + ' BP') + '</b>', function () {
          use(id); if (own) { save[key] = id; store(); themes(g); return; } var can = save.bp >= x[2]; toast(can ? 'Ini contohnya. Tekan “Beli” kalau suka.' : 'Ini contohnya. Kurang ' + (x[2] - save.bp) + ' BP lagi.'); [].forEach.call(p.querySelectorAll('.beli'), function (n) { n.remove(); });
          if (can) b.insertAdjacentElement('afterend', btn('Beli ' + x[1], function () { pay(x[2], x[1], cur || GOALS[0], function () { save.own[pre + id] = 1; save[key] = id; store(); S.fx('epic'); themes(g); }); }, 'utama beli'));
        }, 'barang'); b.setAttribute('aria-pressed', save[key] === id); p.appendChild(b);
      });
    }
    part('Tema dunia', THEME, 'style', 't:', function (id) { P.setStyle(id); S.fx('whoosh', 0, .6); }); part('Musik', MUSIC, 'music', 'm:', function (id) { S.music(id); });
    p.appendChild(el('p', 'kecilan', 'Musik bertambah ramai setiap kali satu tahap bangunan selesai.'));
  }

  /* ================= laporan orang tua ================= */
  function report() {
    screen.back = ['Kembali', function () { town(); }]; var p = open('lebar'), day = Math.floor(Date.now() / 864e5), h = save.hist, week = h.filter(function (x) { return x[2] > day - 7; }); p.appendChild(el('h1', '', 'Laporan untuk orang tua'));
    if (!h.length) { p.appendChild(el('p', '', 'Belum ada soal yang dikerjakan. Laporan muncul setelah Job pertama selesai.')); return; }
    var days = {}; week.forEach(function (x) { days[x[2]] = 1; }); p.appendChild(el('p', '', '7 hari terakhir: <b>' + week.length + ' soal</b> dalam <b>' + Object.keys(days).length + ' hari</b>. Angka di bawah adalah jawaban benar pada percobaan pertama, dari 100 soal terakhir tiap pelajaran.'));
    ['math', 'science', 'english'].forEach(function (s) { var l = h.filter(function (x) { return x[0] === s; }).slice(-100), ok = l.filter(function (x) { return x[1]; }).length, pc = l.length ? Math.round(100 * ok / l.length) : 0; p.appendChild(meter(pc, 100, NAMES[s] + ': ' + (l.length ? pc + '% (' + ok + ' dari ' + l.length + ')' : 'belum ada soal'))); });
    p.appendChild(el('h2', '', 'Bangunan')); GOALS.forEach(function (g) { var o = G(g); p.appendChild(el('p', '', g.icon + ' ' + g.name + ': ' + (o.n >= 6 ? 'selesai, ' + stars(g) + ' dari 3 bintang' : o.n ? o.n + ' dari 6 tahap' : 'belum dimulai') + (o.all ? ' · ' + o.all + ' soal, ' + Math.round(100 * o.ok / o.all) + '% benar' : ''))); });
    p.appendChild(el('h2', '', 'Di kota')); p.appendChild(el('p', '', 'Warga yang dibantu: <b>' + ((save.kota || {}).n || 0) + '</b>. Kesalahan Oops yang ditemukan: <b>' + (save.oops || 0) + '</b>. Discovery Book: <b>' + Object.keys(save.book || {}).length + ' dari ' + DBKota.total + '</b>.'));
    var e = Object.keys(save.errs).map(function (k) { return save.errs[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 8); if (e.length) { p.appendChild(el('h2', '', 'Yang perlu dilatih')); var l = el('ul', 'daftar'); e.forEach(function (x) { l.appendChild(el('li', '', '<b>' + NAMES[x.s] + '</b> ' + esc(x.q) + (x.h ? '<br><small>Cara membantu: ' + esc(x.h) + '</small>' : ''))); }); p.appendChild(l); p.appendChild(el('p', 'kecilan', 'Soal dalam daftar ini lebih sering muncul lagi di Job sampai dijawab benar.')); }
  }

  /* ================= dipakai tangan.js dan kota.js ================= */
  var KIT = { el: el, btn: btn, row: row, en: en, say: say, esc: esc, plain: plain, place: place, open: open, earn: earn, store: store, save: save, log: log, ask: ask, toast: toast, pop: pop, meter: meter, G: G, GOALS: GOALS, screen: screen, town: town, hub: hub, scene: scene, mine: mine, head: head, panel: panel, hero: function () { return wallet.hero || {}; }, cur: function (g) { cur = g; }, keys: function (f) { keyFn = f; } };

  /* ================= mulai ================= */
  addEventListener('keydown', function (e) { if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; if (P.acting && e.key === 'Escape') return P.skip(); if (keyFn && !e.ctrlKey && !e.metaKey && !e.altKey) keyFn(e); });
  addEventListener('resize', function () { setTimeout(place, 80); }); document.addEventListener('visibilitychange', function () { var c = S.ctx && S.ctx(); if (document.hidden) { hush(); if (c) c.suspend(); } else if (c) c.resume(); });
  document.addEventListener('pointerdown', function () { var c = S.ctx && S.ctx(); if (c && c.state === 'suspended') c.resume(); }); $('lewati').addEventListener('click', function () { P.skip(); });
  if (!P.init($('kanvas'))) { $('gagal').hidden = false; return; }
  S.on = save.sound; setLook(); P.setStyle(save.style); P.setGoal(GOALS[0], { n: 6, V: [0, 1, 1, 1, 1, 2, 1] }); P.view('idle'); $('mulai').disabled = true; $('mulai').textContent = 'Memuat…';
  Q.load(function () { if (Q.bad.length) console.warn('Dream Builders: ' + Q.bad.length + ' soal/file dilewati', Q.bad); $('mulai').disabled = false; if (location.hash === '#laporan') { $('awal').hidden = true; report(); } else startScreen(); });
  window.DBGame = { save: save, store: store, town: town, hub: hub, job: job, shop: shop, film: film, deco: deco, task: buildTask, themes: themes, report: report, hero: heroScreen, ask: ask, open: open, G: G, kit: KIT, workshop: workshop };
  DBKota.init(KIT);
})();
