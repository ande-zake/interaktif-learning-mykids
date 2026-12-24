/*
 * STORY MACHINE · PERMAINAN
 * Soal cerita menjadi rumus: pahami cerita tanpa angka → lihat bentuk baloknya → taruh angka → pilih + − × ÷ → hitung.
 * Rumus dipilih dari dua pertanyaan, bukan dari kata kunci: "Bagiannya sama besar?" dan "Totalnya sudah tahu?".
 *
 * Cerita ada di CERITA. {a} dan {b} = angka, <q> = kalimat tanya. Soal Mesin Cepat ada di CEPAT (angkanya acak).
 * Pemain 3D dari story-machine.dunia.js. Tempat anak salah dicatat di save.salah untuk catatan orang tua.
 */
(function () {
  'use strict';
  var D = window.SSDunia, M = window.SMDunia, A = window.DBAlat, S = window.DBSuara, T = window.TamanProgress, TT = window.TamanTopic, G = A.G, ID = 'math/story-machine', fmt = M.fmt, after = D.after;
  function $(i) { return document.getElementById(i); }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function btn(html, cls, fn) { var b = el('button', cls, html); b.type = 'button'; b.addEventListener('click', function (e) { fn(b, e); }); return b; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = ri(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var save = Object.assign({ done: {}, sound: true, salah: {}, arti: 0, cepat: 0 }, T.getData(ID));
  function store() { T.setData(ID, save); var n = Object.keys(save.done).length; T.setStars(ID, n >= 5 ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0, 3); }
  function salah(k) { save.salah[k] = (save.salah[k] || 0) + 1; store(); S.fx('wrong'); D.hit(.25); }
  function say(t) { if (save.sound && TT) TT.speak(t.replace(/<[^>]*>/g, ''), .85, 'en'); }
  function hush() { try { window.speechSynthesis.cancel(); } catch (e) { /* tidak ada suara */ } }

  /* ================= CERITA =================
   * teks: [tanpa angka, dengan angka, arti tanpa angka, arti dengan angka] · tanya: jawaban benar di urutan pertama
   * sama: bagiannya sama besar? · slot: [total, bagian 1, bagian 2] atau [total, isi satu bagian, banyak bagian]; v = angkanya, '?' = yang dicari
   * aneh: hasil kalau rumusnya salah · langkah: hitungan kecil {q, a, h petunjuk, b: baris balok} · pecahDua: a + b atau a − b dihitung di papan ratusan, puluhan, satuan
   */
  var CERITA = [
    { t: 'Egg Farm', d: 'Telur pagi dan sore', aktor: 'telur', a: 456, b: 85, op: '+', hasil: 541, satuan: 'telur',
      teks: [['A farmer collects some eggs in the morning.', 'A farmer collects {a} eggs in the morning.', 'Petani mengambil beberapa telur di pagi hari.', 'Petani mengambil {a} telur di pagi hari.'], ['Then the farmer collects more eggs in the afternoon.', 'Then the farmer collects {b} more eggs in the afternoon.', 'Lalu petani mengambil telur lagi di sore hari.', 'Lalu petani mengambil {b} telur lagi di sore hari.'], ['<q>How many eggs are there in total?</q>', 0, '<q>Berapa jumlah semua telurnya?</q>', 0]],
      tanya: ['Jumlah semua telur', 'Banyak telur sore saja', 'Banyak telur yang pecah'],
      sama: false, bagian: 'telur pagi dan telur sore', bukan: 'Lihat keranjangnya: telur pagi menumpuk tinggi, telur sore sedikit. Tidak sama banyak.',
      slot: [{ c: 'Semua telur', v: '?' }, { c: 'Pagi', v: 456, i: 'telur yang diambil pagi hari' }, { c: 'Sore', v: 85, i: 'telur yang diambil sore hari' }], cari: 'jumlah semua telur',
      aneh: { '−': [371, 'Telurnya tinggal <b>371</b>? Padahal petaninya mengambil telur <b>lagi</b>!'], '×': [38760, '<b>38.760</b> telur! Peternakannya kebanjiran telur.'], '÷': [0, 'Mesinnya macet. Telurnya tidak dibagi-bagi.'] },
      pecahDua: true, akhir: 'There are 541 eggs in total.' },
    { t: 'Water Tank', d: 'Air untuk kebun', aktor: 'tangki', a: 850, b: 375, op: '−', hasil: 475, satuan: 'liter',
      teks: [['A big tank holds a lot of water.', 'A big tank holds {a} litres of water.', 'Tangki besar berisi banyak air.', 'Tangki besar berisi {a} liter air.'], ['A gardener uses some water for the plants.', 'A gardener uses {b} litres for the plants.', 'Tukang kebun memakai sebagian air untuk tanaman.', 'Tukang kebun memakai {b} liter untuk tanaman.'], ['<q>How much water is left in the tank?</q>', 0, '<q>Berapa air yang tersisa di tangki?</q>', 0]],
      tanya: ['Air yang tersisa di tangki', 'Air yang dipakai menyiram', 'Banyak tanaman di kebun'],
      sama: false, bagian: 'air yang dipakai dan air yang tersisa', bukan: 'Ceritanya tidak bilang air yang dipakai dan yang tersisa itu sama banyak.',
      slot: [{ c: 'Isi tangki', v: 850, i: 'semua air di tangki' }, { c: 'Dipakai', v: 375, i: 'air yang dipakai menyiram' }, { c: 'Tersisa', v: '?' }], cari: 'air yang tersisa',
      aneh: { '+': [1225, '<b>1.225</b> liter? Airnya <b>dipakai</b>, kok malah tambah banyak!'], '×': [318750, '<b>318.750</b> liter! Kebunnya kebanjiran.'], '÷': [0, 'Mesinnya macet. Airnya tidak dibagi sama rata.'] },
      pecahDua: true, akhir: 'There are 475 litres left in the tank.' },
    { t: 'Busy Bakery', d: 'Roti setiap hari', aktor: 'roti', a: 85, b: 7, op: '×', hasil: 595, satuan: 'roti',
      teks: [['A baker bakes the same number of loaves every day.', 'A baker bakes {a} loaves of bread every day.', 'Tukang roti membuat roti yang sama banyak setiap hari.', 'Tukang roti membuat {a} roti setiap hari.'], ['The baker does this for some days.', 'The baker does this for {b} days.', 'Tukang roti melakukannya selama beberapa hari.', 'Tukang roti melakukannya selama {b} hari.'], ['<q>How many loaves does the baker bake?</q>', 0, '<q>Berapa roti yang dibuat tukang roti itu?</q>', 0]],
      tanya: ['Semua roti dari hari pertama sampai terakhir', 'Banyak roti dalam satu hari', 'Banyak hari'],
      sama: true, bagian: 'roti di setiap hari', bukan: '<b>Every day</b> = setiap hari. Rak hari ke-1, ke-2, ke-3 isinya selalu sama banyak!',
      slot: [{ c: 'Semua roti', v: '?' }, { c: '1 hari', v: 85, i: 'roti dalam satu hari' }, { c: 'Berapa hari', v: 7, i: 'banyak hari', s: ' hari' }], cari: 'jumlah semua roti',
      aneh: { '+': [92, 'Cuma <b>92</b> roti? Dalam <b>satu hari</b> saja sudah 85!'], '−': [78, '<b>78</b> roti? Itu lebih sedikit dari satu hari!'], '÷': [0, 'Mesinnya macet. Rotinya tidak dibagi, tetapi dibuat lagi setiap hari.'] },
      buka: 'Pecah setiap 85 menjadi <b>80</b> dan <b>5</b>. Kalikan satu per satu.', langkah: [{ q: '80 × 7', a: 560, h: '8 × 7 = 56, lalu beri satu nol di belakang.', b: [[['560', 1, 'n1']], ulang(7, '5', 'n1')] }, { q: '5 × 7', a: 35, h: 'Hitung loncat 5: 5, 10, 15, 20, 25, 30, …', b: [[['560', 560, 'n1'], ['35', 80, 'n1']]] }, { q: '560 + 35', a: 595, h: '6 puluhan + 3 puluhan = 9 puluhan, jadi 590. Lalu tambah 5.', b: [[['595', 1, 'x']]] }],
      pecah: [ulang(7, '80', 'n1'), ulang(7, '5', 'n1')], akhir: 'The baker bakes 595 loaves.' },
    { t: 'Photo Frames', d: 'Foto dalam bingkai', aktor: 'foto', a: 70, b: 8, op: '÷', hasil: 8, satuan: 'bingkai penuh',
      teks: [['Safia has a lot of photos.', 'Safia has {a} photos.', 'Safia punya banyak foto.', 'Safia punya {a} foto.'], ['Each photo frame holds the same number of photos.', 'Each photo frame holds {b} photos.', 'Setiap bingkai memuat foto yang sama banyak.', 'Setiap bingkai memuat {b} foto.'], ['<q>How many frames can Safia fill completely?</q>', 0, '<q>Berapa bingkai yang bisa Safia isi sampai penuh?</q>', 0]],
      tanya: ['Banyak bingkai yang terisi penuh', 'Banyak foto di satu bingkai', 'Banyak foto semuanya'],
      sama: true, bagian: 'foto di setiap bingkai', bukan: '<b>Each</b> = setiap. Isi setiap bingkai selalu sama banyak!',
      slot: [{ c: 'Semua foto', v: 70, i: 'semua foto milik Safia' }, { c: '1 bingkai', v: 8, i: 'foto dalam satu bingkai' }, { c: 'Berapa bingkai', v: '?', s: '' }], cari: 'banyak bingkai',
      aneh: { '×': [560, '<b>560</b> bingkai? Fotonya saja cuma 70!'], '+': [78, '<b>78</b> bingkai? Itu lebih banyak dari fotonya!'], '−': [62, '<b>62</b> bingkai? Satu bingkai saja sudah memakai 8 foto.'] },
      buka: 'Pakai perkalian 8. Cari yang <b>paling dekat ke 70</b>, tetapi tidak lewat.', langkah: [{ q: '8 × berapa?', a: 8, h: '8 × 7 = 56 &nbsp; 8 × 8 = 64 &nbsp; 8 × 9 = 72. Mana yang tidak lewat 70?', b: [ulang(8, '8', 'n2').concat([['?', .75, 'x']])] }, { q: '8 × 8', a: 64, h: '8 × 7 = 56, lalu tambah 8.' }, { q: '70 − 64: sisa foto', a: 6, h: '64 + 6 = 70.', b: [ulang(8, '8', 'n2').concat([['6', .75, 'x']])] }],
      pecah: [[['70', 1, 'n1']]], sisa: ['Sisa 6 foto. Jadi berapa bingkai yang <b>terisi penuh</b>?', ['8', '9', '6'], 'Bingkai ke-9 hanya berisi 6 foto, jadi belum penuh. <b>Completely</b> = sampai penuh.'], akhir: 'Safia can fill 8 frames completely.' }
  ];
  function ulang(n, t, c) { var l = []; while (n--) l.push([t, 1, c]); return l; }
  // dua pertanyaan → rumus. Kunci: bagian sama? + total sudah tahu?
  var PETA = { '00': ['+', 'gabungkan'], '01': ['−', 'ambil bagiannya'], '10': ['×', 'ulangi'], '11': ['÷', 'bagi rata'] };
  function kunci(c) { return (c.sama ? '1' : '0') + (c.slot[0].v === '?' ? '0' : '1'); }

  // Mesin Cepat: hanya memilih rumus. Sengaja ada kata penjebak ("left" yang ditambah, "more" yang dikurang).
  var CEPAT = [
    function () { var b = ri(12, 19), c = ri(21, 38), a = b + c; return { op: '+', en: 'Adi gives away <b>' + b + '</b> marbles. Now Adi has <b>' + c + '</b> marbles left. <q>How many marbles were there at first?</q>', id: 'Adi memberikan ' + b + ' kelereng. Sekarang kelereng Adi tersisa ' + c + '. <q>Berapa kelerengnya pada awalnya?</q>', r: ['Awalnya', 'Diberikan', 'Tersisa'], v: ['?', b, c], h: a, w: 'Kata <b>left</b> tidak selalu berarti dikurang. Yang dicari adalah totalnya di awal.' }; },
    function () { var a = ri(24, 39), b = ri(6, 11); return { op: '−', en: 'Mia has <b>' + a + '</b> stickers. That is <b>' + b + '</b> more than Ben. <q>How many stickers does Ben have?</q>', id: 'Mia punya ' + a + ' stiker. Itu ' + b + ' lebih banyak dari Ben. <q>Berapa stiker Ben?</q>', r: ['Mia', 'Lebihnya', 'Ben'], v: [a, b, '?'], h: a - b, w: 'Kata <b>more</b> tidak selalu berarti ditambah. Mia yang lebih banyak, jadi Ben lebih sedikit.' }; },
    function () { var n = ri(4, 7), b = ri(3, 6) * 2; return { op: '×', en: 'There are <b>' + n + '</b> boxes. Each box has <b>' + b + '</b> pencils. <q>How many pencils are there altogether?</q>', id: 'Ada ' + n + ' kotak. Setiap kotak berisi ' + b + ' pensil. <q>Berapa pensil semuanya?</q>', r: ['Semua pensil', '1 kotak', n + ' kotak'], v: ['?', b, n], h: n * b, w: 'Isi setiap kotak sama banyak, jadi diulang ' + n + ' kali.' }; },
    function () { var n = ri(4, 7), b = ri(4, 8); if (b === n) b++; return { op: '÷', en: '<b>' + n * b + '</b> children make <b>' + n + '</b> equal teams. <q>How many children are in each team?</q>', id: n * b + ' anak membuat ' + n + ' tim yang sama besar. <q>Berapa anak di setiap tim?</q>', r: ['Semua anak', '1 tim', n + ' tim'], v: [n * b, '?', n], h: b, w: '<b>Equal</b> = sama besar. Semua anak sudah diketahui, lalu dibagi rata.' }; },
    function () { var a = ri(7, 9) * 10, b = ri(21, 48); return { op: '−', en: 'A ribbon is <b>' + a + '</b> cm long. Mum cuts off <b>' + b + '</b> cm. <q>How long is the ribbon now?</q>', id: 'Pita panjangnya ' + a + ' cm. Ibu memotong ' + b + ' cm. <q>Berapa panjang pitanya sekarang?</q>', r: ['Pita utuh', 'Dipotong', 'Sekarang'], v: [a, b, '?'], h: a - b, w: 'Panjang utuhnya sudah tahu. Ambil bagian yang dipotong.' }; },
    function () { var a = ri(24, 39), b = ri(13, 23); return { op: '+', en: 'A bus has <b>' + a + '</b> children. <b>' + b + '</b> children get on at the next stop. <q>How many children are on the bus now?</q>', id: 'Di bus ada ' + a + ' anak. ' + b + ' anak naik di halte berikutnya. <q>Berapa anak di bus sekarang?</q>', r: ['Sekarang', 'Tadi', 'Naik'], v: ['?', a, b], h: a + b, w: 'Dua rombongan yang berbeda digabung.' }; }
  ];

  /* ================= BALOK =================
   * balok(baris): baris dari atas ke bawah; satu balok = {id, w lebar, t tulisan, c keterangan, k warna, slot}. Balok dengan id yang sama bergeser halus.
   */
  var B = {}, BAR = [], K = { total: ['#2563eb', '#1b3f9c'], a: ['#0d9488', '#0a6560'], b: ['#0369a1', '#024a72'], n1: ['#f08c00', '#a85f00'], n2: ['#db2777', '#8f1450'], x: ['#7c3aed', '#4c1d95'], q: ['#7c3aed', '#4c1d95'], kosong: ['#dfe7f1', '#aebfd4'], abu: ['#94a3b8', '#64748b'] };
  function balok(baris, cepat, naik) {   // naik: diangkat supaya tidak tertutup papan hitung
    BAR = baris; BAR.naik = naik; var W = D.rowW() * (D.aspect() < 1 ? .95 : .9), H = (D.aspect() < .62 ? 1.35 : D.aspect() < 1 ? 1.2 : 1) * (baris.length > 2 ? .84 : 1), gap = .13, y = .12 + (naik ? Math.max(1.6, D.at(innerWidth / 2, $('hitung').hidden ? innerHeight : $('hitung').getBoundingClientRect().top, D.WZ + .46)[1] + .1) : 0), ada = {}, i, r;
    for (i = baris.length - 1; i >= 0; i--) {
      r = baris[i]; var h = r[0].h || H, tot = r.reduce(function (n, s) { return n + s.w; }, 0), min = r.length > 3 ? 0 : D.aspect() < 1 ? .24 : .17, ws = r.map(function (s) { return Math.max(min, s.w / tot); }), sum = ws.reduce(function (a, b) { return a + b; }, 0), x = -W / 2;
      r.forEach(function (s, n) { var w = ws[n] / sum * W, o = B[s.id]; ada[s.id] = 1; if (!o) { o = B[s.id] = { x: x + w / 2, y: y + h / 2 + (cepat ? 0 : 3), w: w, h: h, s: cepat ? 1 : .01, sv: 0, hop: 0, sh: 0 }; o.b = btn('', 'kata balok', function () { ketuk(o); }); $('kata').appendChild(o.b); } o.d = s; o.tx = x + w / 2; o.ty = y + h / 2; o.tw = w; o.th = h; o.isi = null; x += w; }); y += h + gap;
    }
    Object.keys(B).forEach(function (id) { if (!ada[id]) { B[id].b.remove(); delete B[id]; } }); D.lift(baris.length > 2 ? .55 : baris.length ? .3 : 0);
  }
  function hop(id) { if (B[id]) B[id].hop = 1; }
  function getar(id) { if (B[id]) B[id].sh = 1; }
  function pusat(id) { var o = B[id]; return [o.x, o.y, D.WZ + .6]; }
  function slotBalok(c, isi, potong) {   // isi: {0: tulisan, 1:…, 2:…}
    function s(i, w, o) { var v = isi[i], q = v === '?' || c.slot[i].v === '?'; return Object.assign({ id: 's' + i, slot: i, w: w, t: v == null ? '' : v === '?' ? '?' : fmt(v) + (c.slot[i].s || ''), c: c.slot[i].c, k: v == null ? 'kosong' : warna(i, q) }, o); }
    function warna(i, q) { return q ? 'q' : c.slot[i].v === c.a ? 'n1' : 'n2'; }   // warna balok = warna angkanya di cerita
    var rows = [[s(0, 1)]]; if (!potong) return rows.concat([[{ id: 'utuh', w: 1, t: '', c: 'Bagiannya', k: 'kosong' }]]);
    if (!c.sama) { var n = c.op === '+' ? [c.a, c.b] : [c.b, c.hasil]; return rows.concat([[s(1, n[0]), s(2, n[1])]]); }
    var N = isi[2] && isi[2] !== '?' ? isi[2] : 6, l = [s(1, 1)], j; for (j = 1; j < N; j++) l.push({ id: 'p' + j, w: 1, t: isi[1] == null ? '' : isi[2] === '?' && j === N - 1 ? '…' : fmt(isi[1]), c: '', k: isi[1] == null ? 'kosong' : warna(1) }); var hit = [s(2, N, { h: D.aspect() < 1 ? .95 : .66 })]; if (c.sisa && isi[2] === c.hasil) { l.push({ id: 'sisa', w: .75, t: '6', c: 'sisa', k: 'abu' }); hit.push({ id: 'kosong', w: .75, t: '', c: '', k: 'kosong', h: D.aspect() < 1 ? .95 : .66 }); } return rows.concat([l, hit]);
  }
  function pecahBalok(p) { return p.map(function (r, i) { return r.map(function (x, n) { return { id: 'c' + i + '_' + n, w: x[1], t: x[0], c: x[3] || '', k: x[2] }; }); }); }

  /* ================= BINGKAI LAYAR ================= */
  var scene = 0, cur = null, arti = false, panel = null, opJatuh = null;
  function hias(h, c) { return h.replace(/\{a\}/g, '<b class="n1">' + (c ? fmt(c.a) : '') + '</b>').replace(/\{b\}/g, '<b class="n2">' + (c ? fmt(c.b) : '') + '</b>').replace(/<q>/g, '<span class="tanya">').replace(/<\/q>/g, '</span>'); }
  // cerita di atas, tugas di bawahnya. o: {en, id, tugas, cls, besar}
  function misi(o) { panel = o; tulis(); }
  function tulis() {
    var o = panel, m = $('misi'); if (!o) { m.hidden = true; return; } m.hidden = false; m.className = o.cls || ''; m.innerHTML = '';
    if (o.en) { var kp = el('div', 'kepala'), tk = el('div', 'teks'), r = el('div', 'bantu'); tk.appendChild(el('p', 'cerita' + (o.besar ? ' besar' : ''), hias(o.en, o.c))); if (arti) tk.appendChild(el('p', 'arti', hias(o.id, o.c))); kp.appendChild(tk); r.appendChild(btn('🔊', '', function () { say(hias(o.en, o.c)); })); r.appendChild(btn('Arti', arti ? 'nyala' : '', function () { arti = !arti; if (arti) { save.arti++; store(); } tulis(); })); r.firstChild.setAttribute('aria-label', 'Dengar ceritanya'); r.lastChild.setAttribute('aria-label', arti ? 'Tutup arti bahasa Indonesia' : 'Lihat arti bahasa Indonesia'); kp.appendChild(r); m.appendChild(kp); }
    if (o.tugas) m.appendChild(el('p', 'tugas', o.tugas));
  }
  function tugas(h, cls) { panel.tugas = h; panel.cls = cls || ''; tulis(); }
  function aksi(l) { var a = $('aksi'); a.innerHTML = ''; (l || []).forEach(function (x) { a.appendChild(x.nodeType ? x : btn(x[0], 'tb ' + (x[2] || ''), x[1])); }); }
  function lanjut(fn, label) { aksi([[label || 'Lanjut ▶', fn, 'utama']]); }
  function pilih(benar, lain, ya, tidak, cls) { aksi(mix([benar].concat(lain)).map(function (o) { return [o, function (b) { if (o === benar) { S.fx('right'); ya(b); } else { b.disabled = true; tidak(o, b); } }, cls || 'jawab']; })); }
  function judul(big, small, then) { var c = $('judul'); c.innerHTML = '<h2>' + big + '</h2><p>' + small + '</p>'; c.hidden = false; c.className = ''; void c.offsetWidth; c.className = 'main'; S.fx('slam'); S.fx('whoosh', .05, .7); D.hit(.4); after(1.9, function () { c.hidden = true; then(); }); }
  function titik() { var d = $('titik'); d.innerHTML = ''; ADEGAN.forEach(function (s, i) { var ok = save.done[i] || i === 0 || save.done[i - 1], b = btn(save.done[i] ? '★' : String(i + 1), (i === scene ? 'kini' : '') + (save.done[i] ? ' beres' : ''), function () { go(i); }); b.disabled = !ok; b.setAttribute('aria-label', (i < 4 ? 'Cerita ' : 'Adegan ') + (i + 1) + ': ' + s + (save.done[i] ? ', sudah selesai' : '')); d.appendChild(b); }); }
  function aktor() { var a = D.st.actors[0]; return a && a.D; }

  /* ================= PETA RUMUS ================= */
  function peta(sorot) {
    function sel(k) { var p = PETA[k], buka = CERITA.some(function (c, i) { return kunci(c) === k && (save.done[i] || k === sorot); }); return '<td class="' + (k === sorot ? 'sorot' : '') + (buka ? '' : ' tutup') + '">' + (buka ? '<b style="--w:' + M.warna[p[0]] + '">' + p[0] + '</b><small>' + p[1] + '</small>' : '<b>?</b>') + '</td>'; }
    return '<table class="peta"><tr><th></th><th>Total <b>dicari</b></th><th>Total <b>sudah tahu</b></th></tr><tr><th><i class="ikon beda"><u></u><u></u></i>Bagian berbeda</th>' + sel('00') + sel('01') + '</tr><tr><th><i class="ikon sama"><u></u><u></u><u></u><u></u></i>Bagian sama besar</th>' + sel('10') + sel('11') + '</tr></table>';
  }
  function kartu(html, then, label) { var k = $('kartu'); k.innerHTML = html; var r = el('div', 'baris'); r.appendChild(btn(label || 'Lanjut ▶', 'tb utama', function () { k.hidden = true; S.fx('tap', 0, 3); then(); })); k.appendChild(r); k.hidden = false; }

  /* ================= SATU CERITA ================= */
  function cerita(c, selesai) {
    var isi = {}, penuh = { en: c.teks.map(function (t) { return t[1] || t[0]; }).join(' '), id: c.teks.map(function (t) { return t[3] || t[2]; }).join(' '), c: c };
    function polos() { return { en: c.teks.map(function (t) { return t[0]; }).join(' '), id: c.teks.map(function (t) { return t[2]; }).join(' ') }; }
    cur = { c: c, isi: isi };
    // 1. cerita bergerak, belum ada angka
    function babak(i) { if (i === 3) return pahami(); D.mode('b' + i); D.view('close'); S.fx('whoosh', 0, .4); misi({ en: c.teks[i][0], id: c.teks[i][2], besar: 1 }); say(c.teks[i][0]); aksi(); after(1.5, function () { lanjut(function () { babak(i + 1); }); }); }
    function pahami() { misi(Object.assign(polos(), { tugas: 'Belum ada angka. Pahami dulu: apa yang <b>dicari</b>?' })); pilih(c.tanya[0], c.tanya.slice(1), function () { D.burst(30, 0, 3, 2, 5, ['#ffd34d', '#ffffff']); tugas('✅ Ya, yang dicari: <b class="nq">' + c.tanya[0].toLowerCase() + '</b>.', 'benar'); aksi(); after(1.4, angka); }, function () { salah('cerita'); tugas('Lihat lagi kalimat yang ada tanda tanyanya.', 'salah'); }); }
    // 2. angka datang
    function angka() { D.view('main'); aktor().angka = 1; D.mode('siap'); S.fx('slam'); S.fx('glint', .1); D.hit(.5); D.flash(.1); misi(Object.assign({}, penuh, { tugas: 'Angkanya datang! Sekarang kita gambar sebagai balok.' })); say(hias(penuh.en, c)); balok(slotBalok(c, isi, false)); after(1.2, function () { lanjut(bentuk); }); }
    // 3. bagiannya sama besar?
    function bentuk() {
      tugas('Bagiannya: <b>' + c.bagian + '</b>. Apakah bagiannya sama besar?'); function ya() { S.fx('right'); S.fx('snip'); aksi(); balok(slotBalok(c, isi, true)); D.hit(.35); D.burst(36, 0, 1.4, D.WZ + 1, 5, ['#ffffff', '#ffd34d'], { s: .26 }); tugas(c.sama ? '✂️ Dipotong <b>sama besar</b>.' : '✂️ Dipotong menjadi <b>dua bagian berbeda</b>.', 'benar'); after(1.5, taruh); }
      function no(b) { b.disabled = true; salah('bentuk'); getar('utuh'); tugas(c.bukan, 'salah'); }
      aksi([['<i class="ikon beda"><u></u><u></u></i>Berbeda', function (b) { if (c.sama) no(b); else ya(); }, 'jawab'], ['<i class="ikon sama"><u></u><u></u><u></u><u></u></i>Sama besar', function (b) { if (c.sama) ya(); else no(b); }, 'jawab']]);
    }
    // 4. taruh angka di balok
    function taruh() {
      tugas('Seret angka ke balok yang tepat. Tanda <b class="nq">?</b> untuk yang dicari.'); cur.taruh = function (v, i) {
        var s = c.slot[i]; if (isi[i] != null) return false; if (String(s.v) !== String(v)) { salah('angka'); getar('s' + i); var t = c.slot.filter(function (x) { return String(x.v) === String(v); })[0]; tugas(v === '?' ? 'Tanda ? untuk yang dicari: <b class="nq">' + c.cari + '</b>.' : '<b>' + fmt(v) + '</b> itu ' + t.i + '. Bukan “' + s.c.toLowerCase() + '”.', 'salah'); return false; }
        isi[i] = s.v; balok(slotBalok(c, isi, true)); hop('s' + i); S.fx('slam', 0, 3); D.hit(.3); var p = pusat('s' + i); D.burst(26, p[0], p[1], p[2] + .4, 5, ['#ffd34d', '#ffffff'], { s: .26 });
        if (Object.keys(isi).length === 3) { cur.taruh = null; tugas('Baloknya lengkap. Lihat baik-baik!', 'benar'); S.fx('right', .1); aksi(); after(1.3, total); } else tugas('Bagus! Sekarang yang lain.'); return true;
      };
      aksi(mix(c.slot.map(function (s) { return s.v; })).map(function (v) { return token(v, c); }));
    }
    // 5. totalnya sudah tahu? lalu pilih rumus
    function total() {
      var tahu = c.slot[0].v !== '?'; hop('s0'); tugas('Lihat balok atas. <b>Totalnya sudah tahu?</b>');
      function jawab(x) { return function (b) { if (x === tahu) { S.fx('right'); hop('s0'); rumus(); } else { b.disabled = true; salah('bentuk'); getar('s0'); tugas('Lihat balok paling atas. Isinya ' + (tahu ? 'angka <b>' + fmt(c.slot[0].v) + '</b>.' : 'masih tanda <b class="nq">?</b>.'), 'salah'); } }; } aksi([['Sudah tahu', jawab(true), 'jawab'], ['Belum, itu yang dicari', jawab(false), 'jawab']]);
    }
    function rumus() {
      var ket = (c.sama ? 'Bagian <b>sama besar</b>' : 'Bagian <b>berbeda</b>') + ', total <b>' + (c.slot[0].v === '?' ? 'dicari' : 'sudah tahu') + '</b>.'; tugas(ket + ' Pilih mesinnya!');
      aksi(['+', '−', '×', '÷'].map(function (o) { return tombolOp(o, function (b) {
        if (o === c.op) { aksi(); jatuh(o, true); D.mode('siap'); var p = PETA[kunci(c)]; tugas('✅ ' + ket + ' Jadi kita <b>' + p[1] + '</b>: <b class="rumus">' + fmt(c.a) + ' ' + o + ' ' + c.b + '</b>', 'benar'); after(1.7, function () { opJatuh = null; kartu('<h2>Peta Rumus</h2>' + peta(kunci(c)), hitung, 'Hitung ▶'); }); return; }
        b.disabled = true; var x = c.aneh[o], d = aktor(); salah('rumus'); d.op = o; d.hasil = x[0]; D.mode('bug'); D.hit(.6); S.fx(x[0] ? 'splash' : 'clank'); S.fx('down', .1); jatuh(o, false); misi(Object.assign({}, penuh, { tugas: '<b class="rumus">' + fmt(c.a) + ' ' + o + ' ' + c.b + (x[0] ? ' = ' + fmt(x[0]) : '') + '</b><br>' + x[1], cls: 'salah' })); cur.reda = D.st.t + 6; after(6, function () { if (cur && cur.reda && D.st.t >= cur.reda - .05) { cur.reda = 0; opJatuh = null; D.mode('siap'); } });
      }); }));
    }
    // 6. hitung dengan angka yang dipecah
    function hitung() { if (c.pecahDua) return (c.op === '−' ? papanKurang : papanNilai)(c.a, c.b, menang); balok(pecahBalok(c.pecah), false, true); S.fx('snip'); Object.keys(B).forEach(hop); misi({ tugas: c.buka }); kalkulator(c.langkah, function () { if (c.sisa) sisa(); else menang(); }); }
    function sisa() { D.view('main'); misi(Object.assign({}, penuh, { tugas: c.sisa[0] })); pilih(c.sisa[1][0], c.sisa[1].slice(1), menang, function () { salah('cerita'); tugas(c.sisa[2], 'salah'); }, 'jawab lebar'); }
    // 7. cerita berjalan dengan jawabannya
    function menang() {
      aksi(); D.view('main'); isi[c.slot[0].v === '?' ? 0 : 2] = c.hasil; var s = slotBalok(c, isi, true); balok(s); s.forEach(function (r) { hop(r[0].id); }); D.mode('win'); S.fx('fanfare'); S.fx('crowd', .3, 4); D.st.me.act = 'cheer'; D.flash(.15); D.confetti(90);
      misi({ en: c.akhir, id: 'Jawabannya ' + c.hasil + ' ' + c.satuan + '.', besar: 1, cls: 'benar', tugas: '<b class="rumus">' + fmt(c.a) + ' ' + c.op + ' ' + c.b + (c.sisa ? ' = 8 sisa 6' : ' = ' + fmt(c.hasil)) + '</b>' }); after(.8, function () { say(c.akhir); }); after(5, function () { D.st.me.act = 'idle'; var l = [['Cerita berikutnya ▶', selesai, 'utama']]; if (c.pecahDua) l.unshift([LATIH[c.op].nama, function () { save.done[scene] = 1; store(); latihan(c.op); }, 'jawab']); aksi(l); });
    }
    D.actors([[c.aktor, {}, 'b0']]); D.view('main'); balok([]); babak(0);
  }
  function tombolOp(o, fn) { var b = btn(o, 'tb op', fn); b.style.background = M.warna[o]; b.setAttribute('aria-label', { '+': 'Tambah', '−': 'Kurang', '×': 'Kali', '÷': 'Bagi' }[o]); return b; }
  function jatuh(o, ok) { opJatuh = { o: o, ok: ok, y: 12, v: 0, t: 0 }; S.fx('whoosh', 0, .4); }

  /* ---------- angka yang diseret (atau diketuk, lalu ketuk baloknya) ---------- */
  var pegang = null;
  function token(v, c) {
    var b = btn(v === '?' ? '?' : fmt(v), 'token ' + (v === '?' ? 'nq' : v === c.a ? 'n1' : 'n2'), function () { if (b.geser) { b.geser = 0; return; } S.fx('tap', 0, 3); if (pegang) pegang.classList.remove('angkat'); pegang = pegang === b ? null : b; if (pegang) b.classList.add('angkat'); }), d = null; b.v = v;
    b.addEventListener('pointerdown', function (e) { d = { x: e.clientX, y: e.clientY }; try { b.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } });
    b.addEventListener('pointermove', function (e) { if (!d) return; var x = e.clientX - d.x, y = e.clientY - d.y; if (!d.on && Math.hypot(x, y) > 8) { d.on = 1; S.fx('jump'); b.classList.add('tarik'); } if (d.on) b.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(1.1)'; });
    ['pointerup', 'pointercancel'].forEach(function (n) { b.addEventListener(n, function (e) { var q = d; d = null; if (!q || !q.on) return; b.geser = 1; setTimeout(function () { b.geser = 0; }, 60); b.classList.remove('tarik'); b.style.transform = ''; if (n === 'pointerup') lepas(b, diBalok(e.clientX, e.clientY)); }); }); return b;
  }
  function diBalok(x, y) { var best = null, bd = 34; Object.keys(B).forEach(function (id) { var o = B[id], r = o.b.getBoundingClientRect(), i = o.d.slot; if (i == null) { if (/^p/.test(id)) i = 1; else return; } var k = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (k < bd) { bd = k; best = i; } }); return best; }
  function lepas(b, i) { if (i == null || !cur || !cur.taruh) return; if (cur.taruh(b.v, i)) { b.remove(); if (pegang === b) pegang = null; } }
  function ketuk(o) { if (cur && cur.taruh && pegang) { var b = pegang; b.classList.remove('angkat'); pegang = null; lepas(b, o.d.slot != null ? o.d.slot : /^p/.test(o.d.id) ? 1 : null); } else { o.hop = 1; S.fx('tap', 0, 2); } }

  /* ---------- papan hitung ---------- */
  var tulisAngka = null;
  function tombolAngka(tekan) { var p = el('div', 'pad'); '12345⌫67890✓'.split('').forEach(function (k) { var b = btn(k, k === '✓' ? 'ok' : k === '⌫' ? 'hapus' : '', function () { tekan(k); }); if (k === '✓') b.setAttribute('aria-label', 'Periksa'); if (k === '⌫') b.setAttribute('aria-label', 'Hapus'); p.appendChild(b); }); return p; }
  function kalkulator(langkah, selesai) {
    var h = $('hitung'), n = 0, isi = '', gagal = 0, kunciPad = false; aksi(); h.hidden = false; document.body.classList.add('menghitung'); D.view('main');
    function gambar(pesan, cls) {
      h.innerHTML = ''; var l = el('ol', 'langkah'); langkah.forEach(function (s, i) { if (i > n) return; var tanya = /berapa\?/.test(s.q), k = '<b class="kotak">' + (i < n ? fmt(s.a) : isi || '&nbsp;') + '</b>'; l.appendChild(el('li', i < n ? 'beres' : 'kini', s.q === '8 × berapa?' ? '8 × ' + k + ' (paling dekat ke 70)' : tanya || /:/.test(s.q) ? s.q + ' ' + k : s.q + ' = ' + k)); }); h.appendChild(l);
      if (pesan) h.appendChild(el('p', 'petunjuk ' + (cls || ''), pesan)); h.appendChild(tombolAngka(tekan)); if (BAR.naik) balok(BAR, true, true);
    }
    function tekan(k) {
      if (kunciPad) return; if (k === '⌫') isi = isi.slice(0, -1); else if (k !== '✓') { if (isi.length < 4) isi += k; S.fx('tap', 0, +k); } else {
        if (!isi) return; var s = langkah[n]; if (+isi === s.a) { S.fx('right'); D.burst(26, 0, 2, D.WZ + 1, 5, ['#4ade80', '#ffffff'], { s: .26 }); if (s.b) { balok(pecahBalok(s.b), false, true); Object.keys(B).forEach(hop); S.fx('snip'); } n++; isi = ''; gagal = 0; if (n >= langkah.length) { kunciPad = true; gambar('Hebat, hitungannya selesai!', 'benar'); after(1.2, function () { tutupHitung(); selesai(); }); } else gambar(); return; }
        gagal++; salah('hitung'); isi = ''; gambar(s.h + (gagal > 1 ? ' Jawabannya <b>' + fmt(s.a) + '</b>, coba tulis.' : ''), 'salah'); return;
      } var k0 = h.querySelector('.kini .kotak'); if (k0) k0.innerHTML = isi || '&nbsp;';
    }
    tulisAngka = tekan; gambar();
  }
  function tutupHitung() { $('hitung').hidden = true; $('hitung').className = ''; NT = null; tulisAngka = null; document.body.classList.remove('menghitung'); }
  addEventListener('keydown', function (e) { if (!tulisAngka) return; if (/^\d$/.test(e.key)) tulisAngka(e.key); else if (e.key === 'Backspace') tulisAngka('⌫'); else if (e.key === 'Enter') { e.preventDefault(); tulisAngka('✓'); } });

  /* ================= PAPAN NILAI TEMPAT =================
   * papanNilai(a, b, selesai): kedua angka dipecah menjadi ratusan, puluhan, satuan; yang sejenis digabung; 10 yang sejenis ditukar menjadi 1 yang lebih besar.
   * Balok: papan 10 x 10 = 100, batang = 10, kubus = 1. NT.bl = [{j tempat, asal: 0 angka pertama, 1 angka kedua, 2 hasil tukar, tk: urutan saat ditukar}]
   */
  var NT = null, NAMA = ['ratusan', 'puluhan', 'satuan'], NILAI = [100, 10, 1];
  function digit(n, j) { return Math.floor(n / NILAI[j]) % 10; }
  function soalPecah(v, j, w) { return 'Pecah <b class="' + w + '">' + String(v).split('').map(function (x, k, l) { return l.length - 1 - k === 2 - j ? '<u>' + x + '</u>' : x; }).join('') + '</b>. Angka <b>' + digit(v, j) + '</b> di tempat <b>' + NAMA[j] + '</b>. Nilainya berapa?'; }
  function bantuPecah(v, j, x) { var d = digit(v, j); return j === 2 ? 'Satuan nilainya tetap. Lihat angka paling belakang.' : (x === d ? 'Bukan ' + d + ' saja. ' : '') + d + ' ' + NAMA[j] + ' = ' + d + ' × ' + NILAI[j] + '. Tulis dengan ' + (j ? 'satu nol' : 'dua nol') + '.'; }
  function papanNilai(a, b, selesai) {
    var kol = a > 99 || b > 99 ? [0, 1, 2] : [1, 2], h = $('hitung'), AB = [a, b], sel = [{}, {}], J = {}, langkah = [], lama = [], n = -1, isi = '', gagal = 0, macet = false, tukar = false, total = 0;
    balok([]); D.view('main'); D.lift(.55); aksi(); NT = { bl: [], kol: kol, gab: {}, hitung: false, sorot: -1, siap: -1 }; h.hidden = false; h.className = 'nt'; document.body.classList.add('menghitung');
    AB.forEach(function (v, i) { kol.forEach(function (j) { if (digit(v, j)) langkah.push({ t: 'pecah', i: i, j: j, a: digit(v, j) * NILAI[j] }); }); });
    kol.forEach(function (j) { if (digit(a, j) && digit(b, j)) langkah.push({ t: 'jumlah', j: j, a: (digit(a, j) + digit(b, j)) * NILAI[j] }); });
    kol.forEach(function (j) { var y = (digit(a, j) + digit(b, j)) * NILAI[j]; if (y && total) langkah.push({ t: 'gabung', j: j, x: total, y: y, a: total + y, tukar: y >= NILAI[j] * 10 }); total += y; });
    function banyak(j) { return NT.bl.filter(function (o) { return o.j === j; }).length; }
    function warna(i) { return i ? 'n2' : 'n1'; }
    function soal(s) {
      if (s.t === 'pecah') return soalPecah(AB[s.i], s.j, warna(s.i));
      if (s.t === 'jumlah') return 'Gabungkan yang sejenis: <b>' + NAMA[s.j] + '</b> dengan ' + NAMA[s.j] + '. <b class="rumus">' + sel[0][s.j] + ' + ' + sel[1][s.j] + '</b>';
      return tukar ? 'Ada <b>' + banyak(s.j) + ' ' + NAMA[s.j] + '</b>. Tukar <b>10 ' + NAMA[s.j] + '</b> menjadi <b>1 ' + NAMA[s.j - 1] + '</b>!' : 'Sekarang gabungkan: <b class="rumus">' + s.x + ' + ' + s.y + '</b>';
    }
    function bantu(s, x) {
      if (s.t === 'pecah') return bantuPecah(AB[s.i], s.j, x);
      if (s.t === 'jumlah') { var p = digit(a, s.j), q = digit(b, s.j); if (s.j < 2) return p + ' ' + NAMA[s.j] + ' + ' + q + ' ' + NAMA[s.j] + ' = ' + (p + q) + ' ' + NAMA[s.j] + '. Jadi nilainya berapa?'; return p + q > 10 && p < 10 ? p + ' + ' + (10 - p) + ' = 10, lalu tambah ' + (q - 10 + p) + ' lagi.' : 'Hitung kubus kecilnya satu per satu.'; }
      return 'Baca baloknya: ' + kol.filter(banyak).map(function (j) { return banyak(j) + ' ' + NAMA[j]; }).join(', ') + '.';
    }
    function gambar() {
      var s = langkah[n], akhir = !s || s.t === 'gabung', kini = '<b class="kotak">' + (isi || '&nbsp;') + '</b>', kiri = el('div', 'kiri'); h.innerHTML = '';
      function baris(nama, cls, f) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th>' + nama + '</th>' + kol.map(function (j) { var x = f(j), on = s && (x === kini || NT.sorot === j); return '<td' + (on ? ' class="' + (x === kini ? 'kini' : 'lajur') + '"' : '') + '>' + (x == null ? '' : x) + '</td>'; }).join('') + '</tr>'; }
      var t = '<table class="nilai"><tr><th></th>' + kol.map(function (j) { return '<th' + (s && NT.sorot === j ? ' class="lajur"' : '') + '>' + NAMA[j] + '</th>'; }).join('') + '</tr>';
      if (!akhir) [0, 1].forEach(function (i) { t += baris(AB[i], warna(i), function (j) { return s.t === 'pecah' && s.i === i && s.j === j ? kini : sel[i][j] || (digit(AB[i], j) ? null : '–'); }); });
      t += baris('Jumlah', 'jumlah', function (j) { return s && s.t === 'jumlah' && s.j === j ? kini : J[j]; }) + '</table>'; kiri.innerHTML = t;
      if (akhir) { var l = el('ol', 'langkah'); lama.forEach(function (x) { l.appendChild(el('li', 'beres', x)); }); if (s) l.appendChild(el('li', 'kini', s.x + ' + ' + s.y + ' = ' + (tukar ? '<b class="kotak">&nbsp;</b>' : kini))); kiri.appendChild(l); }
      h.appendChild(kiri); if (s && tukar) { var w = el('div', 'tukar'); w.appendChild(btn('🔄 Tukar!', 'tb utama', function () { tekan('✓'); })); h.appendChild(w); } else h.appendChild(tombolAngka(tekan));
    }
    function berikut() {
      n++; isi = ''; gagal = 0; macet = false; var s = langkah[n]; NT.sorot = s ? s.j : -1; NT.siap = -1; tukar = false;
      if (!s) { macet = true; NT.hitung = true; gambar(); misi({ tugas: '✅ <b class="rumus">' + a + ' + ' + b + ' = ' + (a + b) + '</b>', cls: 'benar' }); D.confetti(30); S.fx('fanfare'); after(2.2, function () { tutupHitung(); selesai(); }); return; }
      if (s.t !== 'pecah') { NT.gab[s.j] = 1; kol.forEach(function (j) { var x = digit(a, j) + digit(b, j); if (!digit(a, j) || !digit(b, j)) { NT.gab[j] = 1; J[j] = x ? x * NILAI[j] : '–'; } }); S.fx('whoosh', 0, .4); }
      if (s.t === 'gabung') { NT.hitung = true; if (s.tukar) { tukar = true; NT.siap = s.j; } } misi({ tugas: soal(s) }); gambar();
    }
    function lakukanTukar(s) {
      macet = true; NT.siap = -1; S.fx('whoosh'); var l = NT.bl.filter(function (o) { return o.j === s.j; }).slice(0, 10); l.forEach(function (o, i) { o.tk = i; });
      after(1.1, function () { if (!NT) return; var p = l[0], u = NT.u, x = s.j === 1 ? p.x + 4.5 * u : p.x, y = s.j === 1 ? p.y : p.y + 4.5 * u; NT.bl = NT.bl.filter(function (o) { return o.tk == null; }); NT.bl.push({ j: s.j - 1, asal: 2, x: x, y: y, z: p.z, s: 1, hop: 1 }); S.fx('slam'); S.fx('glint', .1); D.hit(.35); D.burst(40, x, y, D.WZ + .5, 5, ['#c4b5fd', '#ffffff', '#ffd34d'], { s: .24 }); tukar = false; macet = false; NT.sorot = -1; misi({ tugas: '✨ 10 ' + NAMA[s.j] + ' = 1 ' + NAMA[s.j - 1] + '. ' + soal(s) }); gambar(); });
    }
    function tekan(k) {
      if (macet || !NT) return; var s = langkah[n]; if (tukar) { if (k === '✓') { h.querySelector('.tukar button').disabled = true; lakukanTukar(s); } return; }
      if (k === '⌫') isi = isi.slice(0, -1); else if (k !== '✓') { if (isi.length < 4) isi += k; S.fx('tap', 0, +k); } else {
        if (!isi) return; if (+isi !== s.a) { gagal++; salah(s.t === 'pecah' ? 'pecah' : 'hitung'); var x = +isi; isi = ''; misi({ tugas: bantu(s, x) + (gagal > 1 ? ' Jawabannya <b>' + s.a + '</b>, coba tulis.' : ''), cls: 'salah' }); gambar(); return; }
        macet = true; S.fx('right'); if (s.t === 'pecah') { sel[s.i][s.j] = s.a; for (var i = 0; i < digit(AB[s.i], s.j); i++) NT.bl.push({ j: s.j, asal: s.i, s: .01, tunda: i * .07 }); S.fx('brick', .1); } else if (s.t === 'jumlah') { J[s.j] = s.a; NT.bl.forEach(function (o) { if (o.j === s.j) o.hop = 1; }); } else { lama = [s.x + ' + ' + s.y + ' = ' + s.a]; NT.bl.forEach(function (o) { o.hop = 1; }); }
        after(s.t === 'pecah' ? .35 : .7, berikut); return;
      } var k0 = h.querySelector('.kini .kotak'); if (k0) k0.innerHTML = isi || '&nbsp;';
    }
    tulisAngka = tekan; berikut();
  }
  /* papanKurang(a, b, selesai): balok hanya untuk a. Mulai dari satuan: cukup diambil? Kalau tidak, 1 yang lebih besar ditukar menjadi 10. Baris bawah (merah muda) = yang diambil.
   * Syarat angka: kalau perlu menukar, tempat di kirinya tidak boleh nol. */
  function papanKurang(a, b, selesai) {
    var kol = a > 99 ? [0, 1, 2] : [1, 2], h = $('hitung'), AB = [a, b], sel = [{}, {}], ada = {}, coret = {}, sisa = {}, langkah = [], n = -1, isi = '', gagal = 0, macet = false;
    balok([]); D.view('main'); D.lift(.55); aksi(); NT = { bl: [], kol: kol, gab: {}, hitung: false, sorot: -1, siap: -1 }; h.hidden = false; h.className = 'nt'; document.body.classList.add('menghitung');
    kol.forEach(function (j) { NT.gab[j] = 1; ada[j] = digit(a, j); });
    AB.forEach(function (v, i) { kol.forEach(function (j) { if (digit(v, j)) langkah.push({ t: 'pecah', i: i, j: j, a: digit(v, j) * NILAI[j] }); else sel[i][j] = v < NILAI[j] ? '–' : 0; }); });
    (function () { var d = {}; kol.forEach(function (j) { d[j] = digit(a, j); }); kol.slice().reverse().forEach(function (j) { var k = digit(b, j), kurang = d[j] < k; if (!k) { langkah.push({ t: 'tetap', j: j }); return; } if (j !== kol[0]) langkah.push({ t: 'cukup', j: j, k: k, ya: !kurang }); if (kurang) { langkah.push({ t: 'tukar', j: j, k: k }); d[j - 1]--; d[j] += 10; } langkah.push({ t: 'ambil', j: j, k: k, a: (d[j] - k) * NILAI[j] }); }); })(); langkah.push({ t: 'gabung', a: a - b });
    function nama(k, j) { return '<b>' + k + ' ' + NAMA[j] + '</b>'; }
    function soal(s) {
      if (s.t === 'pecah') return soalPecah(AB[s.i], s.j, s.i ? 'n2' : 'n1'); if (s.t === 'cukup') return (s.j === 2 ? 'Mulai dari satuan. ' : 'Sekarang ' + NAMA[s.j] + '. ') + 'Ada ' + nama(ada[s.j], s.j) + ', mau diambil ' + nama(s.k, s.j) + '. Cukup?';
      if (s.t === 'tukar') return ada[s.j] + ' ' + NAMA[s.j] + ' tidak cukup. Tukar ' + nama(1, s.j - 1) + ' menjadi ' + nama(10, s.j) + '!'; if (s.t === 'ambil') return 'Ada ' + nama(ada[s.j], s.j) + ', ambil ' + nama(s.k, s.j) + '. <b class="rumus">' + ada[s.j] * NILAI[s.j] + ' − ' + s.k * NILAI[s.j] + '</b>';
      return 'Baca sisanya, lalu gabungkan.';
    }
    function bantu(s, x) {
      if (s.t === 'pecah') return bantuPecah(AB[s.i], s.j, x); if (s.t === 'gabung') return 'Baca baloknya: ' + kol.filter(function (j) { return sisa[j]; }).map(function (j) { return sisa[j] / NILAI[j] + ' ' + NAMA[j]; }).join(', ') + '.';
      return s.j < 2 && x * NILAI[s.j] === s.a && x ? 'Ya, sisanya ' + x + ' ' + NAMA[s.j] + '. Jadi nilainya berapa?' : 'Yang merah muda diambil. Hitung ' + ['papan', 'batang', 'kubus'][s.j] + ' yang tersisa di baris atas.';
    }
    function gambar() {
      var s = langkah[n], kini = '<b class="kotak">' + (isi || '&nbsp;') + '</b>', kiri = el('div', 'kiri'), w; h.innerHTML = '';
      function baris(nm, cls, f) { return '<tr class="' + cls + '"><th>' + nm + '</th>' + kol.map(function (j) { var x = f(j); return '<td class="' + (x === kini ? 'kini' : s && NT.sorot === j ? 'lajur' : '') + '">' + (x == null ? '' : x) + '</td>'; }).join('') + '</tr>'; }
      var t = '<table class="nilai"><tr><th></th>' + kol.map(function (j) { return '<th' + (s && NT.sorot === j ? ' class="lajur"' : '') + '>' + NAMA[j] + '</th>'; }).join('') + '</tr>';
      [0, 1].forEach(function (i) { t += baris((i ? '− ' : '') + AB[i], i ? 'n2' : 'n1', function (j) { return s && s.t === 'pecah' && s.i === i && s.j === j ? kini : !i && coret[j] ? '<s>' + coret[j] + '</s> ' + ada[j] * NILAI[j] : sel[i][j]; }); });
      t += baris('Sisa', 'jumlah', function (j) { return s && s.t === 'ambil' && s.j === j ? kini : sisa[j]; }) + '</table>'; kiri.innerHTML = t;
      if (!s || s.t === 'gabung') { var l = el('ol', 'langkah'); l.appendChild(el('li', s ? 'kini' : 'beres', kol.filter(function (j) { return sisa[j]; }).map(function (j) { return sisa[j]; }).join(' + ') + ' = ' + (s ? kini : a - b))); kiri.appendChild(l); }
      h.appendChild(kiri); if (!s || (s.t !== 'cukup' && s.t !== 'tukar')) { h.appendChild(tombolAngka(tekan)); return; } w = el('div', 'tukar' + (s.t === 'cukup' ? ' dua' : ''));
      if (s.t === 'tukar') w.appendChild(btn('🔄 Tukar!', 'tb utama', function (b) { if (macet) return; b.disabled = true; tukar(s); })); else [['Cukup', true], ['Tidak cukup', false]].forEach(function (x) { w.appendChild(btn(x[0], 'tb jawab', function (b) { if (macet) return; if (x[1] === s.ya) { macet = true; S.fx('right'); after(.3, berikut); } else { b.disabled = true; salah('tukar'); misi({ tugas: s.ya ? 'Ada ' + ada[s.j] + ', diambil ' + s.k + '. Masih cukup.' : 'Hanya ada ' + nama(ada[s.j], s.j) + ', tetapi mau diambil ' + nama(s.k, s.j) + '. Itu kurang.', cls: 'salah' }); } })); }); h.appendChild(w);
    }
    function berikut() {
      n++; isi = ''; gagal = 0; macet = false; var s = langkah[n]; NT.sorot = s && s.j != null ? s.j : -1; if (s && s.t !== 'pecah') NT.hitung = true;
      if (!s) { macet = true; gambar(); misi({ tugas: '✅ <b class="rumus">' + a + ' − ' + b + ' = ' + (a - b) + '</b>', cls: 'benar' }); D.confetti(30); S.fx('fanfare'); after(2.2, function () { tutupHitung(); selesai(); }); return; }
      if (s.t === 'tetap') { sisa[s.j] = ada[s.j] * NILAI[s.j]; return berikut(); }
      if (s.t === 'ambil') { NT.gab[s.j] = 0; NT.bl.filter(function (o) { return o.j === s.j; }).slice(-s.k).forEach(function (o) { o.asal = 1; }); S.fx('whoosh', 0, .4); } misi({ tugas: (s.t === 'ambil' && s.lalu ? '✨ ' : '') + soal(s) }); gambar();
    }
    function tukar(s) {
      macet = true; var k = s.j - 1, l = NT.bl.filter(function (o) { return o.j === k; }), p = l[l.length - 1], u = NT.u, i; NT.bl.splice(NT.bl.indexOf(p), 1); for (i = 0; i < 10; i++) NT.bl.push({ j: s.j, asal: 2, x: p.x + (k === 0 ? (i - 4.5) * u : 0), y: p.y + (k === 0 ? 0 : (4.5 - i) * u), z: p.z + .1, s: 1, tunda: .35 + i * .05 });
      [k, s.j].forEach(function (j) { if (coret[j] == null) coret[j] = String(ada[j] * NILAI[j]); }); ada[k]--; ada[s.j] += 10; S.fx('snip'); S.fx('glint', .1); D.hit(.35); D.burst(40, p.x, p.y, D.WZ + .5, 5, ['#c4b5fd', '#ffffff', '#ffd34d'], { s: .24 }); misi({ tugas: '✨ 1 ' + NAMA[k] + ' = 10 ' + NAMA[s.j] + '. Sekarang ada ' + nama(ada[s.j], s.j) + '.' }); gambar(); h.querySelector('.tukar button').disabled = true; langkah[n + 1].lalu = 1; after(2, berikut);
    }
    function tekan(k) {
      var s = langkah[n]; if (macet || !NT || !s || s.a == null) return; if (k === '⌫') isi = isi.slice(0, -1); else if (k !== '✓') { if (isi.length < 4) isi += k; S.fx('tap', 0, +k); } else {
        if (!isi) return; if (+isi !== s.a) { gagal++; salah(s.t === 'pecah' ? 'pecah' : 'hitung'); var x = +isi; isi = ''; misi({ tugas: bantu(s, x) + (gagal > 1 ? ' Jawabannya <b>' + s.a + '</b>, coba tulis.' : ''), cls: 'salah' }); gambar(); return; }
        macet = true; S.fx('right'); if (s.t === 'pecah') { sel[s.i][s.j] = s.a; if (!s.i) { for (var i = 0; i < digit(a, s.j); i++) NT.bl.push({ j: s.j, asal: 0, s: .01, tunda: i * .07 }); S.fx('brick', .1); } }
        else if (s.t === 'ambil') { sisa[s.j] = s.a; NT.bl.forEach(function (o) { if (o.j === s.j && o.asal === 1) o.pergi = 1; }); S.fx('whoosh'); after(.6, function () { if (NT) { NT.bl = NT.bl.filter(function (o) { return !o.pergi; }); NT.gab[s.j] = 1; } }); } else NT.bl.forEach(function (o) { o.hop = 1; });
        after(s.t === 'pecah' ? .35 : .8, berikut); return;
      } var k0 = h.querySelector('.kini .kotak'); if (k0) k0.innerHTML = isi || '&nbsp;';
    }
    tulisAngka = tekan; berikut();
  }
  // tempat setiap balok dihitung ulang di setiap gambar, supaya selalu muat di antara tugas dan papan tombol
  function ntSusun(dt) {
    var tegak = D.aspect() < 1, W = D.rowW() * (tegak ? .97 : .92), kol = NT.kol, bag = kol.length === 3 ? tegak ? [.4, .4, .2] : [.42, .36, .22] : [0, .58, .42], atas = D.at(innerWidth / 2, $('misi').getBoundingClientRect().bottom + 8, D.WZ)[1], bawah = D.at(innerWidth / 2, $('hitung').getBoundingClientRect().top - 8, D.WZ)[1], tinggi = Math.max(1, atas - .42 - bawah), u, x = -W / 2, e = Math.min(1, dt * 8);
    u = Math.min(.24, (tinggi - .2) / (!tegak && kol.every(function (j) { return NT.gab[j]; }) ? 11 : 22.6), (W * bag[1] - .5) / (tegak ? 13.6 : 18), bag[0] ? (W * bag[0] - .5) / (tegak ? 15 : 18) : 9); u = NT.u = NT.u ? NT.u + (u - NT.u) * e : u; NT.C = (atas - .42 + bawah) / 2; NT.T = Math.min(tinggi, 24 * u + .2); NT.atas = NT.C + NT.T / 2 + .42; NT.K = {}; kol.forEach(function (j) { NT.K[j] = { x: x + W * bag[j] / 2, w: W * bag[j] - .1 }; x += W * bag[j]; });
    function tempat(j, i, n, y) {
      var c = NT.K[j], w = c.w - .45, sela, l; if (j === 0) { sela = n > 1 ? Math.min(10.6 * u, (w - 10 * u) / (n - 1)) : 0; return [c.x - (n - 1) * sela / 2 + i * sela, y, D.WZ + i * u * .5]; }
      if (j === 1) { if (tegak && n > 10) { y += (i < 10 ? 5.7 : -5.7) * u; if (i > 9) { i -= 10; } n = 10; } var g = n > 10 ? 1.4 : 0; sela = Math.min(1.45 * u, (w - u) / Math.max(1, n - 1 + g)); l = (n - 1 + g) * sela; return [c.x - l / 2 + (i + (i > 9 ? g : 0)) * sela, y, D.WZ]; }
      var k = Math.floor(i / 5), kn = Math.ceil(n / 5), g2 = n > 10 ? .8 : 0; sela = 1.9 * u; l = (kn - 1 + g2) * sela; return [c.x - l / 2 + (k + (k > 1 ? g2 : 0)) * sela, y - 4 * u + (i % 5) * 1.9 * u, D.WZ];
    }
    kol.forEach(function (j) {
      var gab = NT.gab[j], semua = NT.bl.filter(function (o) { return o.j === j && o.tk == null; }), tambah = NT.bl.some(function (o) { return o.tk != null && o.j === j + 1; }) ? 1 : 0;
      (gab ? [null] : [0, 1]).forEach(function (asal) { var l = semua.filter(function (o) { return asal == null || (o.asal === 1 ? 1 : 0) === asal; }), y = gab ? NT.C : NT.C + (asal ? -5.5 : 5.5) * u, n = l.length + tambah; l.forEach(function (o, i) { o.t = tempat(j, i, n, y); }); if (tambah) { var p = tempat(j, l.length, n, y); NT.bl.forEach(function (o) { if (o.tk != null) o.t = o.j === 1 ? [p[0] + (o.tk - 4.5) * u, p[1], p[2] + .3] : [p[0], p[1] + (o.tk - 4.5) * u, p[2] + .3]; }); } });
    });
    NT.bl.forEach(function (o) { if (o.x == null) { o.x = o.t[0]; o.y = o.t[1] + 2.5; o.z = o.t[2]; } if (o.pergi) { o.y += dt * 7; o.s = Math.max(.01, o.s - dt * 1.8); return; } if (o.tunda > 0) { o.tunda -= dt; return; } o.x += (o.t[0] - o.x) * e; o.y += (o.t[1] - o.y) * e; o.z += (o.t[2] - o.z) * e; o.s = Math.min(1, o.s + dt * 7); o.hop = Math.max(0, (o.hop || 0) - dt * 2.2); });
  }
  function ntLukis(L, t) {
    if (!NT.K) return; var u = NT.u, WR = [['#f08c00', '#8a4d00'], ['#db2777', '#7a103f'], ['#7c3aed', '#3f1685']], urut = {};
    NT.kol.forEach(function (j) { var c = NT.K[j]; L.box(null, c.x, NT.C, D.WZ - .5, c.w, NT.T, .1, NT.sorot === j ? '#fff0c2' : '#eef3fa', .25); });
    NT.bl.forEach(function (o) {
      urut[o.j] = (urut[o.j] || 0) + 1; var c = WR[o.asal], siap = NT.siap === o.j && urut[o.j] <= 10, y = o.y + Math.sin((o.hop || 0) * Math.PI) * .18 + (siap ? Math.abs(Math.sin(t * 4)) * .1 : 0), P = G(null, o.x, y, o.z, 0, 0, 0, o.s), i, em = siap ? .3 + Math.sin(t * 8) * .15 : .08;
      if (o.j === 0) { L.box(P, 0, 0, -.02, 10 * u, 10 * u, u * .4, c[1]); L.box(P, 0, 0, 0, 9.7 * u, 9.7 * u, u * .4, c[0], em); for (i = -4; i < 5; i++) { L.box(P, i * u, 0, u * .2, u * .1, 9.7 * u, .02, c[1]); L.box(P, 0, i * u, u * .2, 9.7 * u, u * .1, .02, c[1]); } }
      else if (o.j === 1) { L.box(P, 0, 0, 0, u * .94, 9.8 * u, u * .9, c[0], em); for (i = -4; i < 5; i++) L.box(P, 0, i * u, 0, u * .97, u * .1, u * .96, c[1]); }
      else { L.box(P, 0, 0, -.02, u * 1.16, u * 1.16, u * .9, c[1]); L.box(P, 0, 0, 0, u * .96, u * .96, u, ['#e07b00', '#c81e6a', '#6d28d9'][o.asal], em); }
    });
  }
  function ntLabel() { return NT.K ? NT.kol.map(function (j) { var n = NT.bl.filter(function (o) { return o.j === j && o.tk == null; }).length; return [NT.K[j].x, NT.atas - .2, D.WZ, (NT.hitung ? n + ' ' : '') + NAMA[j], 'tempat']; }) : []; }

  /* ---------- latihan bertahap: tanpa tukar, tukar sekali, tukar dua kali ---------- */
  var LATIH = {
    '+': { nama: 'Latihan pecah angka', judul: 'Block Lab', ket: 'Pecah angka, lalu gabungkan', simpan: 'pecah', papan: papanNilai, hasil: 'Kamu sudah bisa memecah angka!', pertama: [[45, 23], [45, 28], [545, 85]], tingkat: [
      function () { var p = ri(2, 5), q = ri(1, 4), s = ri(2, 5), r = ri(1, 4); return [p * 10 + s, q * 10 + r]; },
      function () { var p = ri(2, 4), q = ri(1, 4), s = ri(5, 9), r = ri(11 - s, 9); return [p * 10 + s, q * 10 + r]; },
      function () { var h = ri(2, 7), p = ri(4, 8), q = ri(11 - p, 9), s = ri(5, 9), r = ri(11 - s, 9); if (p + q > 17) q = 8; return [h * 100 + p * 10 + s, q * 10 + r]; }] },
    '−': { nama: 'Latihan tukar', judul: 'Swap Lab', ket: 'Tidak cukup? Tukar dulu!', simpan: 'tukar', papan: papanKurang, hasil: 'Kamu sudah tahu kapan harus menukar!', pertama: [[68, 23], [52, 27], [542, 85]], tingkat: [
      function () { var q = ri(1, 4), r = ri(1, 4); return [(q + ri(1, 4)) * 10 + r + ri(1, 5), q * 10 + r]; },
      function () { var q = ri(1, 4), r = ri(4, 9); return [(q + ri(2, 5)) * 10 + ri(1, r - 1), q * 10 + r]; },
      function () { var q = ri(4, 9), r = ri(4, 9); return [ri(2, 7) * 100 + ri(1, q - 1) * 10 + ri(1, r - 1), q * 10 + r]; }] }
  };
  function latihan(op) {
    var L = LATIH[op]; bersihkan(); $('awal').hidden = true; document.body.classList.remove('awal'); document.body.classList.add('jalan'); scene = -1; titik(); D.actors([['mesin', {}, 'siap']]); D.view('main'); S.layers = 3; S.music('pop'); S.vol(.4); var n = 0;
    function soal() { var x = save[L.simpan] ? L.tingkat[n]() : L.pertama[n], h = op === '+' ? x[0] + x[1] : x[0] - x[1]; cur = { latihan: x }; D.mode('siap'); D.st.me.act = 'idle'; L.papan(x[0], x[1], function () { n++; aktor().op = op; D.mode('win'); D.st.me.act = 'cheer'; misi({ tugas: '✅ <b class="rumus">' + x[0] + ' ' + op + ' ' + x[1] + ' = ' + h + '</b><br>' + (n < 3 ? 'Soal ' + n + ' dari 3 selesai.' : 'Tiga soal selesai. ' + L.hasil), cls: 'benar' }); if (n < 3) return lanjut(soal, 'Soal berikutnya ▶'); save[L.simpan] = (save[L.simpan] || 0) + 1; store(); S.fx('epic'); D.confetti(110); var k = belum(); aksi([['Latihan lagi', function () { latihan(op); }, 'jawab'], [k < 0 ? 'Speed Machine ▶' : 'Ke ' + ADEGAN[k] + ' ▶', function () { go(k < 0 ? 4 : k); }, 'utama']]); }); }
    judul(L.judul, L.ket, soal);
  }
  function tombolLatih(cls) { return ['+', '−'].map(function (o) { return btn(LATIH[o].nama + ' (' + o + ')', cls, function () { latihan(o); }); }); }
  function belum() { return ADEGAN.findIndex(function (s, i) { return !save.done[i]; }); }

  /* ================= MESIN CEPAT ================= */
  function cepat(selesai) {
    var l = mix(CEPAT).map(function (f) { return f(); }), n = 0, benar = 0; D.actors([['mesin', {}, 'siap']]); D.view('main');
    function soal() {
      if (n >= l.length) { save.cepat = Math.max(save.cepat, benar); save.cepatAkhir = benar; store(); return selesai(); } var q = l[n], bersih = true, d = aktor(); d.op = null; D.mode('siap'); balok([]); cur = { q: q };
      misi({ en: q.en, id: q.id, tugas: 'Soal ' + (n + 1) + ' dari ' + l.length + '. Tidak usah dihitung. <b>Mesin mana?</b>' }); say(q.en);
      function gambar(isi) { var sama = q.op === '×' || q.op === '÷', f = function (v) { return v === '?' && isi ? fmt(q.h) : v === '?' ? '?' : fmt(v); }, w = q.v.map(function (v) { return v === '?' ? q.h : v; }), r = [[{ id: 'r0', w: 1, t: f(q.v[0]), c: q.r[0], k: q.v[0] === '?' ? 'q' : 'total' }]]; if (sama) r.push(ulang(w[2], 0, 0).map(function (x, i) { return { id: 'r1_' + i, w: 1, t: f(q.v[1]), c: i ? '' : q.r[1], k: q.v[1] === '?' ? 'q' : 'a' }; })); else r.push([1, 2].map(function (i) { return { id: 'r1_' + i, w: w[i], t: f(q.v[i]), c: q.r[i], k: q.v[i] === '?' ? 'q' : i > 1 ? 'b' : 'a' }; })); balok(r); }
      aksi(['+', '−', '×', '÷'].map(function (o) { return tombolOp(o, function (b) {
        if (o === q.op) { aksi(); if (bersih) benar++; d.op = o; D.mode('win'); S.fx('right'); S.fx('fanfare', .1); D.confetti(30); gambar(true); var x = q.op === '÷' ? [q.v[0], q.v[2]] : q.op === '+' ? [q.v[1], q.v[2]] : q.op === '×' ? [q.v[1], q.v[2]] : [q.v[0], q.v[1]]; tugas('✅ <b class="rumus">' + x[0] + ' ' + o + ' ' + x[1] + ' = ' + q.h + '</b><br>' + q.w, 'benar'); after(1.6, function () { n++; lanjut(soal, n < l.length ? 'Soal berikutnya ▶' : 'Lihat hasil ▶'); }); }
        else { bersih = false; b.disabled = true; salah('rumus'); d.op = o; D.mode('bug'); gambar(false); tugas('Lihat baloknya. Bagiannya sama besar? Totalnya sudah tahu?', 'salah'); after(1.6, function () { if (cur && cur.q === q && d.op === o) { d.op = null; D.mode('siap'); } }); }
      }); }).concat([btn('🗺️', 'tb kecil', function () { kartu('<h2>Peta Rumus</h2>' + peta(), function () {}, 'Tutup'); })])); $('aksi').lastChild.setAttribute('aria-label', 'Lihat Peta Rumus');
    } soal();
  }

  /* ================= CATATAN ORANG TUA ================= */
  var TAHAP = { cerita: ['Memahami cerita', 'Ceritakan ulang soal dengan kata-kata anak sendiri, tanpa angka. Coba juga dalam bahasa Indonesia.'], bentuk: ['Melihat bentuk balok', 'Gambar baloknya di kertas, lalu tanyakan: bagiannya sama besar? Totalnya sudah tahu?'], angka: ['Menaruh angka', 'Tunjuk setiap angka di soal dan tanyakan: “Ini angka apa?”'], rumus: ['Memilih + − × ÷', 'Setelah memilih, tanyakan: “Hasilnya jadi lebih banyak atau lebih sedikit? Masuk akal?”'], pecah: ['Memecah angka', 'Sebut angkanya lalu pecah bersama, misalnya 545 = 500 + 40 + 5. Latihannya ada di tombol “Latihan pecah angka”.'], tukar: ['Tahu kapan menukar', 'Sebelum mengurangi, tanyakan: “Cukup tidak?” Pakai lidi: buka 1 ikat puluhan menjadi 10 satuan.'], hitung: ['Menghitung', 'Gabungkan yang sejenis dulu: ratusan, puluhan, satuan. Benda nyata membantu, misalnya 10 lidi diikat menjadi 1 puluhan.'] };
  function catatan() {
    var s = save.salah, ks = Object.keys(TAHAP), max = ks.reduce(function (a, k) { return Math.max(a, s[k] || 0); }, 0), top = ks.filter(function (k) { return max && s[k] === max; })[0];
    return '<details class="ortu"><summary>Catatan untuk orang tua</summary><p>Berapa kali salah di setiap langkah, sejak pertama bermain:</p><ul>' + ks.map(function (k) { var n = s[k] || 0; return '<li><span>' + TAHAP[k][0] + '</span><i style="--p:' + (max ? n / max * 100 : 0) + '%"></i><b>' + n + '</b></li>'; }).join('') + '</ul><p>Tombol “Arti” dibuka <b>' + save.arti + ' kali</b>.' + (save.cepatAkhir != null ? ' Mesin Cepat terakhir: <b>' + save.cepatAkhir + ' dari 6</b> benar pada pilihan pertama.' : '') + (save.pecah ? ' Latihan pecah angka selesai <b>' + save.pecah + ' kali</b>.' : '') + (save.tukar ? ' Latihan tukar selesai <b>' + save.tukar + ' kali</b>.' : '') + '</p>' + (top ? '<p>Paling sering salah di <b>' + TAHAP[top][0].toLowerCase() + '</b>. ' + TAHAP[top][1] + '</p>' : '<p>Belum ada kesalahan.</p>') + '</details>';
  }

  /* ================= JALANNYA PERMAINAN ================= */
  var ADEGAN = CERITA.map(function (c) { return c.t; }).concat(['Speed Machine']);
  function bersihkan() { D.clear(); hush(); aksi(); balok([]); misi(null); tutupHitung(); cur = null; pegang = null; opJatuh = null; D.st.me.act = 'idle'; $('kartu').hidden = $('judul').hidden = $('akhir').hidden = true; }
  function go(i) {
    bersihkan(); scene = i; titik(); var c = CERITA[i]; D.actors([[c ? c.aktor : 'mesin', {}, c ? 'b0' : 'siap']]); D.view('main'); S.layers = 2 + i; S.music('pop'); S.vol(.4);
    judul(ADEGAN[i], c ? 'Cerita ' + (i + 1) + ' · ' + c.d : '6 cerita, cukup pilih mesinnya', function () { (c ? cerita.bind(null, c) : cepat)(function () { save.done[i] = 1; store(); if (i < 4) go(i + 1); else tamat(); }); });
  }
  function tamat() {
    bersihkan(); titik(); D.actors([['mesin', {}, 'win']]); D.view('main'); D.st.me.act = 'cheer'; S.fx('epic'); S.fx('crowd', .5, 4); D.confetti(160); for (var i = 0; i < 7; i++) (function (i) { after(.4 + i * .8, function () { D.firework(i); }); })(i);
    var n = save.cepatAkhir || 0, p = $('akhir'); p.innerHTML = '<h2>' + (n >= 5 ? 'Story Master!' : 'Machine fixed!') + '</h2><p class="nilai"><b>' + n + ' dari 6</b> benar pada pilihan pertama</p>' + peta() + catatan(); var r = el('div', 'baris'); r.appendChild(btn('Mesin Cepat lagi', 'tb utama', function () { go(4); })); tombolLatih('tb').forEach(function (b) { r.appendChild(b); }); r.appendChild(btn('Dari awal', 'tb', function () { go(0); })); var a = el('a', 'tb', 'Menu Math'); a.href = 'index.html'; r.appendChild(a); p.appendChild(r); after(1, function () { p.hidden = false; });
  }

  /* ================= SETIAP GAMBAR ================= */
  function detak(dt) {
    var e = Math.min(1, dt * 9); Object.keys(B).forEach(function (id) { var o = B[id]; o.x += (o.tx - o.x) * e; o.y += (o.ty - o.y) * e; o.w += (o.tw - o.w) * e; o.h += (o.th - o.h) * e; o.sv += ((1 - o.s) * 190 - o.sv * 14) * dt; o.s = Math.max(.01, Math.min(1.5, o.s + o.sv * dt)); o.hop = Math.max(0, o.hop - dt * 2.4); o.sh = Math.max(0, o.sh - dt * 1.8); });
    if (NT) ntSusun(dt);
    if (opJatuh) { var j = opJatuh; j.t += dt; if (!j.ok && j.t > 1.7) { opJatuh = null; return; } if (j.y > 3.6 || j.v > 0) { j.v += dt * 60; j.y -= j.v * dt; if (j.y <= 3.6) { j.y = 3.6; j.v = 0; S.fx('slam', 0, j.ok ? 5 : 0); D.hit(.5); D.burst(30, 0, 3.6, 5, 6, [M.warna[j.o], '#ffffff'], { s: .3 }); } } }
  }
  function lukis(L, t) {
    var ks = Object.keys(B); ks.forEach(function (id) { var o = B[id], c = K[o.d.k], y = o.y + Math.sin(o.hop * Math.PI) * .45, P = G(null, o.x, y, D.WZ, 0, 0, o.sh ? Math.sin(t * 46) * .05 * o.sh : 0, o.s), w = o.w - .07; L.box(P, 0, 0, 0, w, o.h, .9, c[0], o.d.k === 'q' ? .12 + Math.sin(t * 4) * .08 : .05); L.box(P, 0, -o.h / 2 + .07, 0, w + .02, .14, .95, c[1]); L.box(P, 0, o.h / 2 - .04, 0, w + .02, .08, .95, c[0], .3); });
    if (NT) ntLukis(L, t);
    if (opJatuh) { var j = opJatuh, u = Math.sin(t * 40) * (j.ok ? 0 : .12) * Math.max(0, 1 - j.t); M.simbol(L, G(null, u, j.y, 5, Math.sin(t * 2) * .25, 0, u), j.o, 2.1, M.warna[j.o], .25); M.simbol(L, G(null, u, j.y, 4.9, Math.sin(t * 2) * .25, 0, u, 1.18), j.o, 2.1, '#ffffff', .1); }
    ks.forEach(function (id) {
      var o = B[id], q = D.proj([o.x, o.y + Math.sin(o.hop * Math.PI) * .45, D.WZ + .46]), d = o.d, w = q.s * (o.w - .07) * o.s, h = q.s * o.h * o.s, tx = d.t + '|' + d.c + '|' + d.k; if (o.isi !== tx) { o.isi = tx; o.b.innerHTML = (d.c ? '<small>' + d.c + '</small>' : '') + (d.t ? '<b>' + d.t + '</b>' : ''); o.b.className = 'kata balok' + (d.k === 'kosong' ? ' kosong' : '') + (d.slot != null && !d.t ? ' slot' : ''); o.b.tabIndex = d.slot != null ? 0 : -1; }
      var f = Math.min(q.s * (d.c ? .46 : .54), h * (d.c ? .5 : .7), d.t ? w * .92 / (d.t.length * .62) : 99), g = Math.max(9, Math.min(19, Math.max(12, q.s * .23), w * .94 / (d.c.split(' ').reduce(function (n, x) { return Math.max(n, x.length); }, 1) * .58))); o.b.style.cssText = 'transform:translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-50%);width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px;--f:' + f.toFixed(1) + 'px;--g:' + g.toFixed(1) + 'px;opacity:' + (o.s < .3 ? 0 : 1);
    });
    var a = aktor(), l = NT ? ntLabel() : a && a.lab && !document.body.classList.contains('awal') ? a.lab : [], box = $('angka'), atas = $('misi').hidden ? 0 : $('misi').getBoundingClientRect().bottom + 6; while (box.children.length < l.length) box.appendChild(el('span')); [].forEach.call(box.children, function (s, i) { var x = l[i]; s.hidden = !x; if (!x) return; var p = D.proj(x); if (s.textContent !== x[3]) s.textContent = x[3]; s.className = x[4]; var lb = s.offsetWidth / 2 + 6; s.style.transform = 'translate(' + Math.max(lb, Math.min(innerWidth - lb, p.x)).toFixed(1) + 'px,' + Math.max(p.y, x[4] === 'rusak' || x[4] === 'besar' ? atas + s.offsetHeight / 2 : 0).toFixed(1) + 'px) translate(-50%,-50%)'; });
  }

  /* ================= MULAI ================= */
  function setSuara() { $('suara').textContent = save.sound ? '🔊' : '🔇'; $('suara').setAttribute('aria-label', save.sound ? 'Matikan suara' : 'Nyalakan suara'); }
  if (!D.init($('kanvas'))) { $('awal').hidden = true; $('gagal').hidden = false; return; }
  var w0 = T.getData('math/penjaga-waktu'), h0 = w0.hero, g0 = w0.gear || {}; if (h0) D.st.look = { skin: h0.skin, shirt: h0.cloak, trim: '#ffd34d', pants: h0.sex === 'p' ? '#312e81' : '#1e3a8a', hair: h0.hairC, style: h0.hair, suit: g0.suit, hat: g0.hat, back: g0.back, pack: '#ef4444' };
  document.body.classList.add('awal'); D.on(detak, lukis); S.on = save.sound; setSuara(); D.view('intro'); D.actors([['mesin', {}, 'siap']]);
  var mulai = belum(); if (mulai < 0) mulai = 0; $('mulai').textContent = mulai ? 'Lanjut ke ' + ADEGAN[mulai] : 'Mulai';
  $('mulai').addEventListener('click', function () { $('awal').hidden = true; document.body.classList.remove('awal'); document.body.classList.add('jalan'); go(mulai); });
  var pil = el('div', 'pilihan'); tombolLatih('tb tipis').forEach(function (b) { pil.appendChild(b); }); $('awal').appendChild(pil);
  if (Object.keys(save.salah).length || save.cepatAkhir != null) pil.appendChild(btn('Catatan orang tua', 'tb tipis', function () { kartu(catatan().replace('<details', '<details open'), function () {}, 'Tutup'); }));
  $('suara').addEventListener('click', function () { save.sound = S.toggle(); if (!save.sound) hush(); store(); setSuara(); });
  addEventListener('resize', function () { if (BAR.length) balok(BAR, true, BAR.naik); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) hush(); var c = S.ctx && S.ctx(); if (c) { if (document.hidden) c.suspend(); else if (S.on) c.resume(); } });
  // alat uji
  window.SMUji = { D: D, B: B, CERITA: CERITA, CEPAT: CEPAT, get cur() { return cur; }, go: go, tamat: tamat, latihan: latihan, LATIH: LATIH, get NT() { return NT; }, tekan: function (k) { tulisAngka && tulisAngka(k); }, save: save };
  $('mulai').disabled = false;
})();
