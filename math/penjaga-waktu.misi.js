/*
 * MISI HARIAN, LENCANA, ALBUM, LAPORAN ORANG TUA (Penjaga Waktu dan Penjaga Angka)
 * Dipakai penjaga-waktu.js: var M = PWMisi({save, store, el, COIN, CH, ALL, KING, toast, card})
 * Tambahan untuk game lain: game (judul), unit ('bab'), label(c), expert (nama lencana 200 soal), skip (lencana yang tidak dipakai),
 *   kingName (nama lawan terakhir), badges (lencana tambahan), extra() = isi tambahan di akhir laporan,
 *   target() = bab sasaran misi, help(tag) = [judul, contoh, saran di rumah], keep = panjang catatan
 * Catatan belajar: save.hist = 120 percobaan pertama terakhir, [bab, benar 1/0, jenis salah, tanggal]
 */
(function () {
  'use strict';
  window.PWMisi = function (A) {
    var S = A.save, el = A.el, PAY_ALL = 50, PAY_BADGE = 25;
    S.hist = S.hist || []; S.badge = S.badge || {}; S.days = S.days || 0;
    S.stat = Object.assign({ ok: 0, retry: 0, best: 0, perfect: 0, full: 0 }, S.stat);

    function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    var EVERY = A.KING ? A.ALL.concat(A.KING) : A.ALL;   // 7 bab + Raja Kabut
    var GAME = A.game || 'Penjaga Waktu', U = A.unit || 'bab', skip = A.skip || [], KN = A.kingName || 'Raja Kabut';
    function label(c) { return A.label ? A.label(c) : 'Bab ' + c + ' · ' + A.CH[c].t; }
    function stars() { return EVERY.reduce(function (s, c) { return s + (S.ch[c] || 0); }, 0); }
    function recent(c, n) { return S.hist.filter(function (h) { return h[0] === c; }).slice(-n); }
    function right(list) { return list.filter(function (h) { return h[1]; }).length; }

    /* ---------- misi harian ---------- */
    // bab sasaran: yang paling sering salah akhir-akhir ini; kalau semua lancar, bab berikutnya yang belum selesai
    function target() {
      if (A.target) return A.target();
      var worst = null;
      A.ALL.forEach(function (c) { var r = recent(c, 16), w = r.length >= 4 ? 1 - right(r) / r.length : 0; if (w >= 0.25 && (!worst || w > worst.w)) worst = { c: c, w: w }; });
      if (worst) return worst.c;
      var open = A.ALL.filter(function (c) { return !S.ch[c]; });
      return open.length ? open[0] : A.ALL[new Date().getDate() % A.ALL.length];
    }
    function ensure() {
      if (S.day && S.day.d === today()) return;
      if (S.day) S.day.m.forEach(function (m) { if (m.n >= m.goal && !m.got) S.coins += m.pay; });   // hadiah kemarin yang lupa diambil tetap diberikan
      S.day = { d: today(), m: [
        { k: 'bab', c: target(), goal: 5, n: 0, pay: 30 },
        new Date().getDate() % 2 ? { k: 'boss', goal: 1, n: 0, pay: 30 } : { k: 'combo', goal: 4, n: 0, pay: 30 },
        { k: 'first', goal: 10, n: 0, pay: 40 }] };
      A.store();
    }
    function text(m) {
      return { bab: '🎯 Benar ' + m.goal + ' soal <b>' + (A.CH[m.c] || {}).t + '</b>' + (A.label ? '' : ' (Bab ' + m.c + ')'), boss: '👾 Kalahkan 1 <b>Kabut Besar</b>', combo: '🔥 Raih <b>' + m.goal + ' beruntun</b> benar', first: '⚡ <b>' + m.goal + ' soal</b> langsung benar' }[m.k];
    }
    function ready() { ensure(); return S.day.m.some(function (m) { return m.n >= m.goal && !m.got; }); }
    function step(m, v) {
      if (m.n >= m.goal) return;
      m.n = Math.min(m.goal, v);
      if (m.n >= m.goal) A.toast('🎯 Misi selesai! Ambil hadiahnya di peta.');
    }
    function panel(changed) {
      ensure();
      var box = el('section', 'misi'), all = S.day.m.every(function (m) { return m.got; });
      box.appendChild(el('h2', '', '🎯 Misi hari ini' + (all ? ' <span>Semua selesai! Besok ada misi baru.</span>' : ' <span>Selesaikan 3 misi: bonus ' + A.COIN(PAY_ALL) + '</span>')));
      S.day.m.forEach(function (m) {
        var r = el('div', 'misi-row' + (m.got ? ' got' : '')), full = m.n >= m.goal;
        r.appendChild(el('div', 'misi-t', text(m) + '<div class="misi-bar"><i style="transform:scaleX(' + m.n / m.goal + ')"></i></div>'));
        if (full && !m.got) {
          var b = el('button', 'chip take', 'Ambil ' + A.COIN(m.pay));
          b.addEventListener('click', function () {
            if (m.got) return;
            m.got = 1; S.coins += m.pay;
            if (S.day.m.every(function (x) { return x.got; })) { S.coins += PAY_ALL; S.stat.full++; A.toast('🏅 Tiga misi selesai! Bonus ' + A.COIN(PAY_ALL)); }
            A.store(); changed(b); badges();
          });
          r.appendChild(b);
        } else r.appendChild(el('div', 'misi-n', m.got ? '✔️' : m.n + '/' + m.goal));
        box.appendChild(r);
      });
      return box;
    }

    /* ---------- catatan ---------- */
    function record(c, ok, tag) {   // hanya percobaan pertama, supaya laporan jujur
      S.hist.push([c, ok ? 1 : 0, ok ? '' : tag || '', today()]); if (S.hist.length > (A.keep || 120)) S.hist = S.hist.slice(-(A.keep || 120));
      if (S.last !== today()) { S.last = today(); S.days++; }
      A.store();
    }
    function tick(e) {   // jawaban benar: {c, first, combo, boss}
      ensure();
      S.stat.ok++; if (!e.first) S.stat.retry++;
      S.stat.best = Math.max(S.stat.best, e.combo);
      S.day.m.forEach(function (m) {
        if (m.k === 'bab' && m.c === e.c && e.first) step(m, m.n + 1);
        if (m.k === 'first' && e.first) step(m, m.n + 1);
        if (m.k === 'combo') step(m, Math.max(m.n, e.combo));
        if (m.k === 'boss' && e.boss) step(m, 1);
      });
      A.store(); badges();
    }

    /* ---------- lencana ---------- */
    var BADGES = [
      ['menang', '⚔️', 'Kemenangan Pertama', 'Selesaikan 1 ' + U, function () { return stars() > 0; }],
      ['lima', '🔥', 'Lima Beruntun', '5 jawaban beruntun benar', function () { return S.stat.best >= 5; }],
      ['sempurna', '💯', 'Tanpa Cela', (U === 'bab' ? 'Satu bab' : 'Satu Kabut Besar') + ', 8 dari 8 langsung benar', function () { return S.stat.perfect > 0; }],
      ['gigih', '💪', 'Pantang Menyerah', '10 kali bangkit: benar setelah salah', function () { return S.stat.retry >= 10; }],
      ['rajin', '📘', 'Rajin Berlatih', '50 soal benar', function () { return S.stat.ok >= 50; }],
      ['ahli', '🎓', A.expert || 'Ahli Jam', '200 soal benar', function () { return S.stat.ok >= 200; }],
      ['tiga', '🌱', 'Tiga Hari', 'Berlatih di 3 hari berbeda', function () { return S.days >= 3; }],
      ['sepuluh', '🌳', 'Sepuluh Hari', 'Berlatih di 10 hari berbeda', function () { return S.days >= 10; }],
      ['misi', '🎯', 'Penuntas Misi', 'Selesaikan 3 misi dalam sehari', function () { return S.stat.full > 0; }],
      ['gaya', '👒', 'Penuh Gaya', 'Punya 4 barang dari Hero Shop', function () { return Object.keys(S.owned).length >= 4; }],
      ['guru', '🏯', 'Murid Semua Guru', 'Selesaikan semua ' + U, function () { return A.ALL.every(function (c) { return S.ch[c]; }); }],
      ['bintang', '🌟', 'Langit Berbintang', '3 bintang di semua ' + U, function () { return A.ALL.every(function (c) { return S.ch[c] === 3; }); }],
      ['raja', '👑', 'Penakluk ' + KN, 'Kalahkan ' + KN, function () { return !!S.ch[A.KING]; }]
    ].concat(A.badges || []).filter(function (b) { return skip.indexOf(b[0]) < 0; });
    function badges() {
      var got = false;
      BADGES.forEach(function (b) { if (!S.badge[b[0]] && b[4]()) { S.badge[b[0]] = today(); S.coins += PAY_BADGE; got = true; A.toast(b[1] + ' Lencana baru: <b>' + b[2] + '</b> +' + A.COIN(PAY_BADGE)); } });
      if (got) { A.store(); A.coins(); }
    }

    /* ---------- album ---------- */
    function album() {
      var box = el('section', 'card-w'), n = BADGES.filter(function (b) { return S.badge[b[0]]; }).length;
      box.appendChild(el('h1', '', '📖 Album ' + GAME));
      box.appendChild(el('h2', 'alb-h', 'Kartu · ' + EVERY.filter(function (c) { return S.ch[c]; }).length + '/' + EVERY.length));
      var g = el('div', 'cards');
      EVERY.forEach(function (c) {
        var have = S.ch[c], k = el('div', 'tcard' + (have ? '' : ' shut')); k.appendChild(A.card(c));
        k.appendChild(el('div', '', '<b>' + (have ? A.CH[c].m : '???') + '</b><br>' + (have ? '“' + A.CH[c].say + '”' : c === A.KING ? 'Kalahkan ' + KN : 'Menangkan ' + (A.label ? A.CH[c].t : 'Bab ' + c))));
        g.appendChild(k);
      });
      box.appendChild(g);
      box.appendChild(el('h2', 'alb-h', 'Lencana · ' + n + '/' + BADGES.length + ' <span>setiap lencana +' + A.COIN(PAY_BADGE) + '</span>'));
      var l = el('div', 'badges');
      BADGES.forEach(function (b) { l.appendChild(el('div', 'badge' + (S.badge[b[0]] ? '' : ' shut'), '<span class="ic">' + b[1] + '</span><div><b>' + b[2] + '</b><br>' + b[3] + '</div>')); });
      box.appendChild(l);
      return box;
    }

    /* ---------- laporan orang tua ---------- */
    var HELP = {
      hourNext: ['Membaca jam yang belum sampai', 'Contoh: 7:45 dibaca 8:45, karena jarum pendek sudah dekat angka 8.', 'Saat melihat jam, tanyakan “angka berapa yang sudah dilewati jarum pendek?”, bukan “dekat angka berapa?”.'],
      hour: ['Posisi jarum pendek', 'Anak belum yakin angka mana yang ditunjuk jarum pendek.', 'Tutup jarum panjang dengan jari, lalu tebak jamnya hanya dari jarum pendek.'],
      near: ['Arti “hampir” dan “lewat sedikit”', 'Anak tertukar antara sebelum dan sesudah jam pas.', 'Pakai kalimat sehari-hari: “hampir jam 7, sebentar lagi berangkat”.'],
      minuteNumber: ['Angka di jam dianggap menit', 'Contoh: jarum panjang di angka 4 dibaca 4 menit, padahal 20 menit.', 'Hitung lompat 5 sambil menyentuh angka di jam: 5, 10, 15, 20.'],
      count5: ['Menghitung lompat 5', 'Anak kelebihan atau kekurangan satu lompatan.', 'Latih perkalian 5 dan mulai hitungan dari angka 1 (5 menit), bukan dari angka 12.'],
      swap: ['Jarum pendek dan panjang tertukar', 'Jarum panjang dibaca sebagai jam.', 'Ingatkan: pendek = jam, panjang = menit. Di game, pendek selalu biru dan panjang selalu merah.'],
      minute: ['Posisi jarum panjang', 'Jamnya benar, tetapi menitnya belum tepat.', 'Sebut menitnya dulu, lalu minta anak menunjuk angkanya.'],
      half: ['“Setengah delapan” dan half past', 'Setengah delapan = 7:30 = half past seven. Anak memakai angka 8.', 'Setiap bilang “setengah …”, tambahkan “artinya jam 7 lewat 30”.'],
      toPast: ['“To” dan “past” tertukar', 'Contoh: quarter to 8 dibaca 8:15, padahal 7:45.', '“To” = menuju, belum sampai. “Past” = sudah lewat.'],
      quarter: ['Quarter dan half', 'Anak belum yakin quarter = 15 menit dan half = 30 menit.', 'Potong roti atau kertas bulat jadi 4, lalu cocokkan dengan jam.'],
      ampm: ['a.m. dan p.m. tertukar', 'Contoh: 7:15 a.m. dianggap sama dengan 19:15.', 'Kaitkan dengan kegiatan: sarapan = a.m., makan malam = p.m.'],
      plus12: ['Mengubah ke jam 24', 'Anak salah menambah atau mengurangi 12.', 'Latih: sore dan malam + 12. Contoh 6 p.m. → 6 + 12 = 18.'],
      noon: ['Jam 12 siang dan 12 malam', '12 siang = 12:00 (p.m.), 12 malam = 00:00 (a.m.).', 'Ingatkan bahwa hari baru dimulai tengah malam dari 00:00.'],
      dur: ['Menghitung lama waktu', 'Anak belum tepat menghitung selisih jam mulai dan selesai.', 'Sebelum kegiatan, tanyakan “mulai jam berapa, selesai jam berapa, jadi berapa lama?”.'],
      bridge60: ['Melewati jam pas', 'Contoh: 3:45 sampai 4:20 dihitung 75 menit, padahal 35 menit. Satu jam = 60 menit, bukan 100.', 'Lompat ke jam pas dulu: 15 menit ke 4:00, lalu 20 menit lagi.'],
      startEnd: ['Maju atau mundur', 'Anak menambah padahal mencari jam mulai, atau sebaliknya.', 'Minta anak menyebut dulu: “jawabannya sebelum atau sesudah jam ini?”.'],
      unit: ['Mengubah satuan waktu', 'Contoh: 2 jam dianggap 200 menit, padahal 120 menit.', 'Hafalkan lima pasangan: 60 detik, 60 menit, 24 jam, 7 hari, 12 bulan.'],
      cell: ['Baris dan kolom di jadwal', 'Anak mengambil jam dari kereta atau tempat yang salah.', 'Pakai dua jari: satu di baris tempat, satu di kolom kereta, lalu pertemukan.'],
      late: ['Memilih kereta yang tepat', 'Anak memilih kereta yang sudah berangkat atau yang terlambat tiba.', 'Coret dulu yang tidak mungkin, baru pilih dari sisanya.'],
      between: ['Jam di antara mulai dan selesai', 'Anak belum yakin kegiatan mana yang sedang berlangsung.', 'Tunjuk jadwal sekolah dan tanyakan “jam segini kamu sedang apa?”.']
    };
    function report() {
      var box = el('section', 'card-w report'), rec = S.hist.slice(-40), tags = {}, src;
      box.appendChild(el('h1', '', '👨‍👩‍👧 Laporan orang tua'));
      box.appendChild(el('p', 'sub', GAME + (S.hero ? ' · pendekar ' + A.esc(S.hero.name) : '') + '. Hanya menghitung percobaan pertama tiap soal, dan hanya tersimpan di perangkat ini.'));
      if (!S.hist.length && !stars()) { box.appendChild(el('p', '', 'Belum ada data. Laporan terisi setelah anak menjawab beberapa soal.')); return box; }
      box.appendChild(el('div', 'facts', [[S.days, 'hari berlatih'], [S.stat.ok, 'soal benar'], [rec.length ? Math.round(right(rec) / rec.length * 100) + '%' : '–', 'langsung benar (' + rec.length + ' soal terakhir)'], [stars() + '/' + EVERY.length * 3, 'bintang']].map(function (f) { return '<div><b>' + f[0] + '</b>' + f[1] + '</div>'; }).join('')));
      box.appendChild(el('h2', 'alb-h', 'Kemampuan per ' + U));
      A.ALL.forEach(function (c) {
        var r = recent(c, 20), p = r.length ? right(r) / r.length : 0, lab = r.length < 5 ? ['Belum cukup data', 'na'] : p >= 0.8 ? ['Lancar', 'ok'] : p >= 0.6 ? ['Hampir lancar', 'mid'] : ['Perlu dilatih', 'low'];
        box.appendChild(el('div', 'skill', '<div>' + label(c) + '</div><div class="misi-bar ' + lab[1] + '"><i style="transform:scaleX(' + p + ')"></i></div><div class="lab ' + lab[1] + '">' + lab[0] + (r.length ? ' · ' + right(r) + '/' + r.length : '') + '</div>'));
      });
      S.hist.forEach(function (h) { if (!h[1] && h[2]) tags[h[2]] = (tags[h[2]] || 0) + 1; });
      src = Object.keys(tags).length ? tags : S.errs;
      var tips = A.help || function (t) { return HELP[t]; };
      var top = Object.keys(src).filter(function (t) { return tips(t); }).sort(function (a, b) { return src[b] - src[a]; }).slice(0, 3);
      box.appendChild(el('h2', 'alb-h', 'Yang paling sering salah'));
      if (!top.length) box.appendChild(el('p', '', 'Belum ada kesalahan yang berulang. 👍'));
      top.forEach(function (t) { var h = tips(t); box.appendChild(el('div', 'tip', '<b>' + h[0] + '</b> <span>' + src[t] + '×</span><br>' + h[1] + '<br>🏠 <b>Di rumah:</b> ' + h[2])); });
      if (A.extra) box.appendChild(A.extra());
      return box;
    }

    return { ensure: ensure, ready: ready, panel: panel, record: record, tick: tick, badges: badges, perfect: function () { S.stat.perfect++; }, album: album, report: report, HELP: HELP };
  };
})();
