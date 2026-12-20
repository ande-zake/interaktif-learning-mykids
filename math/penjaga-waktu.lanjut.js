/*
 * PENJAGA WAKTU · BAB 6 (berapa lama), BAB 7 (jadwal), dan RAJA KABUT
 * Dipakai penjaga-waktu.js: var X = PWLanjut(alat) → {CH, ERR, HINT, GEN, TRAIN}
 * Tambahan di soal (selain yang dijelaskan di penjaga-waktu.js):
 *   help  = gambar bantuan tanpa jawaban · line = garis waktu lengkap, muncul saat salah
 *   table = {head, rows, aid: {r|c}, mark: [[baris, kolom]]} · from = menit awal (busur lama waktu di jam)
 */
(function () {
  'use strict';
  window.PWLanjut = function (U) {
    var ri = U.ri, pick = U.pick, shuffle = U.shuffle, h12 = U.h12, pad = U.pad, tm = U.tm, opts = U.opts, f12 = U.f12, f24 = U.f24, LO = U.LO;

    function t12(v) { v = ((v % 720) + 720) % 720; return tm(Math.floor(v / 60), v % 60); }
    function lama(d) { var h = Math.floor(d / 60), m = d % 60; return (h ? h + ' jam' : '') + (h && m ? ' ' : '') + (m || !h ? m + ' menit' : ''); }

    /* ---------- garis waktu: lompat jam utuh dulu, lalu ke jam pas, lalu sisanya ---------- */
    function stops(a, b) {
      var p = [a], cur = a + Math.floor((b - a) / 60) * 60, n;
      if (cur > a) p.push(cur);
      if (cur < b) { n = Math.floor(cur / 60) * 60 + 60; if (n < b) p.push(n); p.push(b); }
      return p;
    }
    function line(a, b, o) {   // o.f = format jam, o.tanya = 'lama' | 'a' | 'b' (bagian yang ditulis "?")
      o = o || {};
      var p = stops(a, b), n = p.length - 1, f = o.f || t12, w = 250 / n, s = '<line x1="22" y1="48" x2="298" y2="48" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>';
      p.forEach(function (v, i) {
        var x = 35 + i * w, q = (i === 0 && o.tanya === 'a') || (i === n && o.tanya === 'b');
        if (i < n) s += '<path d="M' + x + ' 44Q' + (x + w / 2) + ' 8 ' + (x + w - 3) + ' 42" fill="none" stroke="#EA580C" stroke-width="3"/><text x="' + (x + w / 2) + '" y="16" font-size="14" font-weight="bold" text-anchor="middle" fill="#C2410C">' + (o.tanya ? '?' : '+' + lama(p[i + 1] - v)) + '</text>';
        s += '<circle cx="' + x + '" cy="48" r="6" fill="' + (i === 0 || i === n ? '#1E293B' : '#EA580C') + '"/><text x="' + x + '" y="70" font-size="15" font-weight="bold" text-anchor="middle" fill="#1E293B">' + (q ? '?' : f(v)) + '</text>';
      });
      return '<svg class="nline" viewBox="0 0 320 76" role="img" aria-label="garis waktu">' + s + '</svg>';
    }
    function jumpText(a, b, f) {   // "15 menit ke 4:00, lalu 20 menit ke 4:20"
      var p = stops(a, b);
      return p.slice(1).map(function (v, i) { return '<b>' + lama(v - p[i]) + '</b> ke ' + (f || t12)(v); }).join(', lalu ');
    }

    /* ================= BAB ================= */
    var CH = {
      6: { say: 'Lompat ke jam pas dulu, lalu sisanya.', t: 'Berapa Lama?', m: 'Sagara, penjaga jam pasir', foe: 'Kabut Pasir', boss: 'Kabut Besar Lupa-Waktu', needle: ['#EA580C', 'Jarum Pasir'], move: ['Badai Pasir!', 'Lompatan Waktu!'],
        small: ['dur6', 'set6', 'unit6'], bossQ: ['dur6', 'end6', 'unit6', 'start6', 'set6'] },
      7: { say: 'Cari barisnya, lalu kolomnya.', t: 'Jadwal', m: 'Tala, kepala stasiun', foe: 'Kabut Telat', boss: 'Kabut Besar Salah-Jadwal', needle: ['#0D9488', 'Jarum Stasiun'], move: ['Peluit Berangkat!', 'Kereta Kilat!'],
        small: ['read7', 'act7', 'next7'], bossQ: ['read7', 'dur7', 'next7', 'last7', 'act7'] },
      8: { king: true, say: 'Kabutku hilang. Terima kasih, Penjaga Waktu!', t: 'Raja Kabut', m: 'Raja Kabut', foe: 'Raja Kabut', boss: 'Raja Kabut', needle: ['#FACC15', 'Jarum Agung'], move: ['Kekuatan Tujuh Guru!', 'Waktu Kembali!'],
        small: [], bossQ: [], nums: [12, 1, 3, 4, 6, 7, 9, 10] }
    };
    var ERR = { dur: 'menghitung lama waktu', bridge60: 'melewati jam pas (1 jam = 60 menit, bukan 100)', startEnd: 'mencari jam mulai: hitung mundur', unit: 'mengubah satuan waktu', cell: 'baris dan kolom di jadwal', late: 'memilih kereta yang tepat waktu', between: 'jam di antara mulai dan selesai' };
    var HINT = {
      dur6: 'Lompat ke <b>jam pas</b> dulu, lalu hitung sisanya.', end6: 'Tambahkan menitnya. Kalau sampai 60, jamnya <b>naik satu</b>.', start6: 'Cari jam <b>mulai</b> = hitung <b>mundur</b>.', unit6: '1 jam = 60 menit, 1 menit = 60 detik, 1 hari = 24 jam, 1 minggu = 7 hari, 1 tahun = 12 bulan.', set6: 'Putar jarum merah. Setiap angka = 5 menit.',
      read7: 'Cari <b>baris</b> tempatnya, lalu geser ke <b>kolom</b> keretanya.', act7: 'Cari kegiatan yang <b>sudah mulai</b> tapi <b>belum selesai</b>.', next7: 'Yang jamnya lebih awal sudah berangkat. Cari jam pertama yang <b>belum lewat</b>.', last7: 'Lihat jam <b>tiba</b>. Coret yang terlambat, lalu pilih yang paling akhir.', dur7: 'Ambil dua jam di <b>kolom yang sama</b>, lalu hitung lompatannya.',
      king8: 'Ubah ke jam 12 (− 12), lalu tambah menitnya.'
    };

    /* ================= BAB 6 ================= */
    var DO = ['Latihan piano', 'Film kartun', 'Kelas renang', 'Main sepeda', 'Membaca buku', 'Memanggang kue', 'Latihan silat'];
    var NO70 = 'Satu jam hanya <b>60 menit</b>, bukan 100. ';
    // mulai + lama (kurang dari 1 jam). cross: melewati jam pas
    function span(cross) {
      var a, d;
      do { a = ri(1, 10) * 60 + ri(1, 10) * 5; d = ri(2, 10) * 5; } while ((a % 60 + d >= 60) !== cross);
      return [a, d];
    }
    function half() { return Math.random() < 0.55; }

    var UNITS = [['jam', 'menit', 60, 3, 'hours', 'minutes'], ['menit', 'detik', 60, 3, 'minutes', 'seconds'], ['hari', 'jam', 24, 2, 'days', 'hours'], ['minggu', 'hari', 7, 5, 'weeks', 'days'], ['tahun', 'bulan', 12, 4, 'years', 'months']];

    var GEN = {
      dur6: function (aid) {
        var k = aid ? 0 : Math.random(), w = k > 0.65 ? null : span(k > 0.2), a, d, b, o;
        if (w) { a = w[0]; d = w[1]; } else { a = ri(1, 8) * 60 + ri(0, 5) * 5; d = ri(1, 3) * 60 + pick([0, 10, 15, 20, 25, 30]); }
        b = a + d;
        var ma = a % 60, mb = b % 60, why = 'Dari ' + t12(a) + ', ' + jumpText(a, b) + '. Jadi <b>' + lama(d) + '</b>.';
        if (d >= 60) o = [[lama(d + 60), 'dur', why], [lama(d > 119 ? d - 60 : d + 120), 'dur', why], [lama(d + 10), 'dur', why], [lama(d - 5), 'dur', why]];
        else if (ma + d >= 60) o = [[d + 40 + ' menit', 'bridge60', NO70 + why], [Math.abs(ma - mb) + ' menit', 'bridge60', 'Jamnya sudah berganti, jadi menitnya tidak bisa langsung dikurangkan. ' + why], [d + 10 + ' menit', 'dur', why], [d + 5 + ' menit', 'dur', why], [d - 5 + ' menit', 'dur', why]];
        else o = [[mb + ' menit', 'dur', 'Itu menit di jam selesai. Kurangi dengan menit mulainya: ' + mb + ' − ' + ma + ' = <b>' + d + '</b>.'], [d + 10 + ' menit', 'dur', why], [d - 5 + ' menit', 'dur', why], [d + 5 + ' menit', 'dur', why]];
        return { text: pick(DO) + ' mulai jam <b>' + t12(a) + '</b>, selesai jam <b>' + t12(b) + '</b>. Berapa lama?', en: 'How long does it last?', words: d >= 60, good: 'Tepat! ' + t12(a) + ' → ' + t12(b) + ' = ' + lama(d) + '.', help: line(a, b, { tanya: 'lama' }), line: line(a, b), options: opts(lama(d), o) };
      },
      end6: function (aid) {
        var w = span(aid ? false : half()), a = w[0], d = w[1], b = a + d, H = Math.floor(a / 60), m = a % 60 + d, why = 'Dari ' + t12(a) + ', ' + jumpText(a, b) + '. Jadi selesai jam <b>' + t12(b) + '</b>.';
        var o = m >= 60 ? [[h12(H) + ':' + m, 'bridge60', 'Menit hanya sampai 59. ' + m + ' menit = 1 jam ' + (m - 60) + ' menit, jadi <b>' + t12(b) + '</b>.'], [t12(b - 60), 'bridge60', 'Menitnya benar 👍 Tapi sudah melewati jam pas, jadi jamnya <b>naik satu</b>: ' + t12(b) + '.']] : [[t12(a - d), 'startEnd', '<b>Selesai</b> = sesudah mulai, jadi ditambah. ' + why], [tm(H, d), 'dur', d + ' menit itu lamanya. Tambahkan ke menit mulai: ' + a % 60 + ' + ' + d + ' = <b>' + m + '</b>.']];
        return { text: pick(DO) + ' mulai jam <b>' + t12(a) + '</b>, lamanya <b>' + d + ' menit</b>. Selesai jam berapa?', en: 'What time does it finish?', good: 'Tepat! ' + t12(a) + ' + ' + d + ' menit = ' + t12(b) + '.', help: line(a, b, { tanya: 'b' }), line: line(a, b),
          options: opts(t12(b), o.concat([[t12(b + 10), 'dur', why], [t12(b - 5), 'dur', why], [t12(b + 5), 'dur', why]])) };
      },
      start6: function (aid) {
        var w = span(aid ? false : Math.random() < 0.35), a = w[0], d = w[1], b = a + d, why = 'Hitung mundur ' + d + ' menit dari ' + t12(b) + '. Jadi mulai jam <b>' + t12(a) + '</b>.';
        return { text: pick(DO) + ' selesai jam <b>' + t12(b) + '</b>, lamanya <b>' + d + ' menit</b>. Mulai jam berapa?', en: 'What time did it start?', good: 'Hebat! ' + t12(b) + ' − ' + d + ' menit = ' + t12(a) + '.', help: line(a, b, { tanya: 'a' }), line: line(a, b),
          options: opts(t12(a), [[t12(b + d), 'startEnd', 'Itu ditambah. <b>Mulai</b> = sebelum selesai, jadi dikurangi. ' + why], [t12(a % 60 + d >= 60 ? a + 60 : a - 60), a % 60 + d >= 60 ? 'bridge60' : 'dur', 'Menitnya benar 👍 Cek jamnya. ' + why], [t12(a + 5), 'dur', why], [t12(a - 10), 'dur', why], [t12(a + 10), 'dur', why]]) };
      },
      unit6: function (aid) {
        var u = pick(aid ? [UNITS[0], UNITS[0], UNITS[1], UNITS[3]] : UNITS), f = u[2], n = ri(f === 60 ? 1 : 2, u[3]), r = f === 60 && (n === 1 || Math.random() < 0.6) ? pick([10, 15, 20, 30, 45]) : 0, tot = n * f + r;
        var big = n + ' ' + u[0] + (r ? ' ' + r + ' ' + u[1] : ''), small = tot + ' ' + u[1], rule = '1 ' + u[0] + ' = <b>' + f + ' ' + u[1] + '</b>. ', T = function (x) { return x + ' ' + u[1]; };
        if (half()) {
          var why = rule + (n > 1 ? n + ' × ' + f + ' = ' + n * f : '') + (r ? (n > 1 ? ', lalu ' : '') + n * f + ' + ' + r + ' = <b>' + tot + '</b>.' : '.');
          return { text: '<b>' + big + '</b> = berapa ' + u[1] + '?', en: 'Change ' + u[4] + ' to ' + u[5] + '.', good: 'Tepat! ' + big + ' = ' + small + '.', options: opts(small, [[T(n * (f === 60 ? 100 : 10) + r), 'unit', (f === 60 ? NO70 : '') + why], [T(tot + f), 'unit', why], [T(n + f + r), 'unit', 'Dikali, bukan ditambah. ' + why], [T(tot + 5), 'unit', why], [T(tot + 10), 'unit', why]]) };
        }
        var G = function (x, y) { return x + ' ' + u[0] + (y ? ' ' + y + ' ' + u[1] : ''); }, w2 = rule + small + ' = <b>' + big + '</b>.';
        return { text: '<b>' + small + '</b> = …', en: 'Change ' + u[5] + ' to ' + u[4] + '.', words: !!r, good: 'Tepat! ' + small + ' = ' + big + '.',
          options: opts(big, (f === 60 && tot >= 100 ? [[G(Math.floor(tot / 100), tot % 100), 'unit', NO70 + w2]] : []).concat([[G(n + 1, r), 'unit', w2], [G(n + 2, r), 'unit', w2], [G(n + 1, r ? r + 5 : 0), 'unit', w2], [G(n + 3, r), 'unit', w2]])) };
      },
      set6: function (aid) {
        var w = span(aid ? false : half()), a = w[0], d = w[1], b = a + d, T = b % 720, why = 'Dari ' + t12(a) + ', ' + jumpText(a, b) + '.';
        return { text: 'Jam menunjukkan ' + t12(a) + '. Putar jam ke <b>' + d + ' menit kemudian</b>.', en: 'Set the clock to ' + d + ' minutes later.', set: 'hm', mins: aid, from: a, start: a, reveal: { h: T / 60, m: T % 60 }, good: 'Sempurna! ' + t12(a) + ' + ' + d + ' menit = ' + t12(b) + '.', line: line(a, b),
          check: function (v) {
            if (v === T) return { ok: true };
            var now = 'Jammu menunjukkan <b>' + t12(v) + '</b>. ';
            if (v === ((a - d) % 720 + 720) % 720) return { tag: 'startEnd', why: now + '<b>Kemudian</b> = sesudahnya, jadi putar maju. ' + why };
            if (v % 60 === T % 60) return { tag: 'bridge60', why: now + 'Menitnya benar 👍 Cek jarum pendeknya. ' + why };
            return { tag: 'dur', why: now + why };
          } };
      },

      /* ================= BAB 7 ================= */
      read7: function (aid) {
        var R = rail(aid ? 3 : 4), s = ri(0, R.n - 1), k = ri(0, 2), ok = f24(R.t[k][s]), why = 'Cari <b>baris ' + R.s[s] + '</b>, lalu geser ke <b>kolom Kereta ' + (k + 1) + '</b>: ' + ok + '.', o = [];
        [0, 1, 2].forEach(function (x) { if (x !== k) o.push([f24(R.t[x][s]), 'cell', 'Itu jam Kereta ' + (x + 1) + '. ' + why]); });
        R.s.forEach(function (x, i) { if (i !== s) o.push([f24(R.t[k][i]), 'cell', 'Itu jam di ' + x + '. ' + why]); });
        return { text: 'Jam berapa <b>Kereta ' + (k + 1) + '</b> ada di <b>' + R.s[s] + '</b>?', en: 'Read the timetable.', table: R.table({ r: s }, [[s, k + 1]]), good: 'Tepat! Kereta ' + (k + 1) + ' di ' + R.s[s] + ' jam ' + ok + '.', options: opts(ok, shuffle(o)) };
      },
      next7: function (aid) {
        var R = rail(aid ? 3 : 4), s = ri(0, R.n - 2), k = pick([0, 1, 1, 2, 2]), now = R.t[k][s] - ri(1, 5) * 5, ok = f24(R.t[k][s]), pm = !aid && now >= 780 && half(), q = pm ? f12(now) : f24(now), o = [];
        [0, 1, 2].forEach(function (x) { if (x !== k) o.push([f24(R.t[x][s]), 'late', (x < k ? 'Kereta ' + f24(R.t[x][s]) + ' <b>sudah berangkat</b>. ' : 'Ada kereta yang lebih cepat. ') + (pm ? q + ' = ' + f24(now) + '. ' : '') + 'Jam pertama sesudah ' + f24(now) + ' adalah <b>' + ok + '</b>.']); });
        R.s.forEach(function (x, i) { if (i !== s) o.push([f24(R.t[k][i]), 'cell', 'Itu jam di ' + x + '. Kamu ada di <b>' + R.s[s] + '</b>, jadi lihat baris itu: ' + ok + '.']); });
        return { text: 'Kamu di <b>' + R.s[s] + '</b>, sekarang jam <b>' + q + '</b>. Kereta berikutnya jam berapa?', en: 'What time is the next train?', table: R.table({ r: s }, [[s, k + 1]]), good: 'Tepat! Kereta berikutnya jam ' + ok + '.', options: opts(ok, o) };
      },
      last7: function (aid) {
        var R = rail(aid ? 3 : 4), s = ri(1, R.n - 1), k = ri(0, 2), by = R.t[k][s] + ri(1, 6) * 5;
        return { text: 'Kamu harus tiba di <b>' + R.s[s] + '</b> sebelum jam <b>' + f24(by) + '</b>. Kereta <b>paling akhir</b> yang bisa kamu naiki?', en: 'Which is the latest train you can catch?', table: R.table({ r: s }, [[s, k + 1]]), good: 'Hebat! Kereta ' + (k + 1) + ' tiba jam ' + f24(R.t[k][s]) + ', masih sebelum ' + f24(by) + '.',
          options: opts('Kereta ' + (k + 1), [0, 1, 2].filter(function (x) { return x !== k; }).map(function (x) { return ['Kereta ' + (x + 1), 'late', x > k ? 'Kereta ' + (x + 1) + ' tiba jam ' + f24(R.t[x][s]) + '. Itu <b>terlambat</b>. Kereta ' + (k + 1) + ' tiba jam ' + f24(R.t[k][s]) + '.' : 'Bisa, tapi bukan yang paling akhir. <b>Kereta ' + (k + 1) + '</b> tiba jam ' + f24(R.t[k][s]) + ', masih sebelum ' + f24(by) + '.']; })) };
      },
      dur7: function (aid) {
        var R = rail(aid ? 3 : 4), i = ri(0, R.n - 2), j = ri(i + 1, R.n - 1), k = ri(0, 2), a = R.t[k][i], b = R.t[k][j], d = b - a, why = jumpText(a, b, f24), cross = d < 60 && a % 60 + d > 60, full = 'Kolom Kereta ' + (k + 1) + ': ' + f24(a) + ' → ' + f24(b) + '. ' + why.charAt(0) + why.slice(1) + '. Jadi <b>' + lama(d) + '</b>.';
        return { text: 'Berapa lama <b>Kereta ' + (k + 1) + '</b> dari <b>' + R.s[i] + '</b> ke <b>' + R.s[j] + '</b>?', en: 'How long is the journey?', words: d >= 60, table: R.table({ c: k + 1 }, [[i, k + 1], [j, k + 1]]), line: line(a, b, { f: f24 }), good: 'Tepat! ' + f24(a) + ' → ' + f24(b) + ' = ' + lama(d) + '.',
          options: opts(lama(d), (cross ? [[d + 40 + ' menit', 'bridge60', NO70 + full]] : []).concat([[lama(d + 10), 'dur', full], [lama(d - 5), 'dur', full], [lama(d + 5), 'dur', full], [lama(d + 15), 'dur', full]])) };
      },
      act7: function (aid) {
        var pm = !aid || half(), L = shuffle(pm ? ['Renang', 'Catur', 'Musik', 'Menari', 'Melukis', 'Sepak bola', 'Memasak'] : ['Matematika', 'Istirahat', 'Bahasa Inggris', 'Sains', 'Seni', 'Olahraga', 'Membaca']).slice(0, 5), t = (pm ? ri(13, 15) : ri(7, 9)) * 60 + pick([0, 15, 30]), rows = [], S = [], k = ri(0, 4), i, d;
        for (i = 0; i < 5; i++) { d = pick([20, 25, 30, 35, 40, 45, 50]); S.push([t, t + d]); rows.push([f24(t) + '–' + f24(t + d), L[i]]); t += d; }
        var at = S[k][0] + ri(1, (S[k][1] - S[k][0]) / 5 - 1) * 5, p12 = pm && !aid && half(), q = p12 ? f12(at) : f24(at), o = [];
        [k + 1, k - 1, k + 2, k - 2, k + 3, k - 3].forEach(function (x) { if (L[x]) o.push([L[x], 'between', L[x] + (x > k ? ' <b>belum mulai</b>. ' : ' <b>sudah selesai</b>. ') + (p12 ? q + ' = ' + f24(at) + '. ' : '') + f24(at) + ' ada di antara ' + f24(S[k][0]) + ' dan ' + f24(S[k][1]) + ', jadi <b>' + L[k] + '</b>.']); });
        return { text: 'Sekarang jam <b>' + q + '</b>. Kegiatan apa yang sedang berlangsung?', en: 'What is happening now?', words: true, table: { head: ['Jam', 'Kegiatan'], rows: rows, aid: { c: 0 }, mark: [[k, 0], [k, 1]] }, good: 'Tepat! ' + f24(at) + ' ada di antara ' + f24(S[k][0]) + ' dan ' + f24(S[k][1]) + '.', options: opts(L[k], o) };
      },

      /* ================= RAJA KABUT: serangan terakhir ================= */
      king8: function (aid) {
        var v = ri(13, 21) * 60 + ri(1, 10) * 5, d = ri(2, 9) * 5, b = v + d, T = b - 720, why = f24(v) + ' + ' + d + ' menit = ' + f24(b) + ' = <b>' + f12(b) + '</b>.';
        return { text: 'Jam Agung berhenti di <b>' + f24(v) + '</b>. Jam itu harus berdentang <b>' + d + ' menit kemudian</b>. Putar ke waktunya!', en: 'Set the clock to ' + d + ' minutes after ' + f24(v) + '.', set: 'hm', mins: aid, start: 0, reveal: { h: T / 60, m: T % 60 }, good: 'DONG! ' + why, line: line(v, b, { f: f24 }),
          check: function (x) {
            if (x === T) return { ok: true };
            var now = 'Jammu menunjukkan <b>' + t12(x) + '</b>. ';
            if (x === v - 720) return { tag: 'dur', why: now + 'Itu saat jam berhenti. Tambah ' + d + ' menit lagi: ' + why };
            if (x % 60 !== T % 60) return { tag: 'dur', why: now + why };
            if (x === T - 60 && v % 60 + d >= 60) return { tag: 'bridge60', why: now + 'Menitnya benar 👍 Tapi sudah melewati jam pas, jadi jamnya naik satu. ' + why };
            return { tag: 'plus12', why: now + 'Menitnya benar 👍 Kurangi 12 untuk jarum pendek. ' + why };
          } };
      }
    };

    // jadwal kereta: 3 kereta (kolom) × n tempat (baris)
    function rail(n) {
      var s = shuffle(['Desa Jam', 'Sawah', 'Pasar', 'Hutan', 'Pantai', 'Danau', 'Bukit']).slice(0, n), t = [], at = ri(7, 17) * 60 + ri(0, 11) * 5, legs = [], k, i;
      for (i = 1; i < n; i++) legs.push(pick([10, 15, 20, 25]));
      for (k = 0; k < 3; k++) { var c = [at]; legs.forEach(function (x) { c.push(c[c.length - 1] + x); }); t.push(c); at += pick([40, 45, 50, 55, 65]); }
      return { n: n, s: s, t: t, table: function (aid, mark) { return { head: ['', 'Kereta 1', 'Kereta 2', 'Kereta 3'], rows: s.map(function (x, r) { return [x].concat(t.map(function (c) { return f24(c[r]); })); }), aid: aid, mark: mark }; } };
    }

    /* ================= latihan guru ================= */
    function lewat(a) { return function (v) { var d = ((v - a) % 720 + 720) % 720; return t12(v) + (d < 360 ? ' · sudah ' + lama(d) : ' · belum mulai'); }; }
    var T7 = { head: ['', 'Kereta 1', 'Kereta 2', 'Kereta 3'], rows: [['Desa Jam', '08:00', '08:40', '09:20'], ['Pasar', '08:20', '09:00', '09:40'], ['Pantai', '08:45', '09:25', '10:05']] };
    var TRAIN = {
      6: [
        { say: 'Aku Sagara! Latihan piano mulai <b>3:10</b> dan selesai <b>3:35</b>. Putar ' + LO + ' sampai selesai. Berapa lama?', mode: 'hm', v: 190, from: 190, mins: true, read: lewat(190), done: function (v) { return v === 215; }, ok: 'Daerah jingga = <b>lama waktu</b>. Jamnya sama-sama 3, jadi 35 − 10 = <b>25 menit</b>.' },
        { say: 'Film mulai <b>3:45</b>, lamanya <b>35 menit</b>. Putar ' + LO + ' sampai 35 menit lewat. Lihat saat melewati jam 4!', mode: 'hm', v: 225, from: 225, mins: true, read: function (v) { return lewat(225)(v) + (v === 240 ? ' (jam pas!)' : ''); }, done: function (v) { return v === 260; }, ok: 'Lompat ke <b>jam pas</b> dulu: 15 menit ke 4:00, lalu 20 menit lagi. 15 + 20 = 35.', line: line(225, 260) }
      ],
      7: [
        { say: 'Aku Tala! Ini jadwal kereta. <b>Baris</b> = tempat, <b>kolom</b> = kereta. Ketuk jam saat <b>Kereta 2</b> ada di <b>Pasar</b>.', table: T7, idle: 'Ketuk salah satu jam', read: function (r, c, t) { return T7.rows[r][0] + ' · Kereta ' + c + ' = ' + t; }, done: function (r, c) { return r === 1 && c === 2; }, ok: 'Tepat di pertemuan <b>baris Pasar</b> dan <b>kolom Kereta 2</b>: 09:00.' },
        { say: 'Kamu di <b>Desa Jam</b>, sekarang jam <b>08:50</b>. Ketuk kereta <b>berikutnya</b> yang bisa kamu naiki.', table: T7, idle: 'Sekarang jam 08:50', read: function (r, c, t) { return r ? 'Itu di ' + T7.rows[r][0] + '. Kamu di Desa Jam.' : c < 3 ? t + ' sudah berangkat 💨' : t + ' belum lewat 👍'; }, done: function (r, c) { return r === 0 && c === 3; }, ok: 'Yang lebih awal dari 08:50 sudah berangkat. Pilih jam pertama yang <b>belum lewat</b>: 09:20.' }
      ]
    };
    return { CH: CH, ERR: ERR, HINT: HINT, GEN: GEN, TRAIN: TRAIN };
  };
})();
