/*
 * MATH · JAM a.m. & p.m. (12 jam ↔ 24 jam)
 * - Widget interaktif: ampm-day, ampm-compare, ampm-convert, ampm-match, ampm-sort
 * - Bank soal acak: setiap kali halaman dibuka, soal baru dibuat (tpl 'ap-…')
 * Muat sesudah shared/topic.js dan shared/math-widgets.js.
 */
(function () {
  'use strict';
  var W = window.TamanWidgets;
  var M = window.TamanMath || {};
  var TOPIC = 'math/am-pm';

  /* ================= util waktu ================= */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function wrap(m) { return ((m % 1440) + 1440) % 1440; }
  function toMin(t) { var a = String(t).replace('.', ':').split(':'); return (+a[0]) * 60 + (+a[1]); }
  function t24(m) { m = wrap(m); return pad2(Math.floor(m / 60)) + ':' + pad2(m % 60); }
  function h12(m) { var h = Math.floor(wrap(m) / 60) % 12; return h === 0 ? 12 : h; }
  function isPM(m) { return wrap(m) >= 720; }
  function t12(m) { m = wrap(m); return h12(m) + ':' + pad2(m % 60) + (isPM(m) ? ' p.m.' : ' a.m.'); }
  function part(m) {
    var h = Math.floor(wrap(m) / 60);
    if (h < 5) return ['at night', 'dini hari / malam', '🌙'];
    if (h < 12) return ['in the morning', 'pagi', '🌅'];
    if (h < 15) return ['in the afternoon', 'siang', '☀️'];
    if (h < 18) return ['in the afternoon', 'sore', '🌤️'];
    if (h < 19) return ['in the evening', 'sore', '🌆'];
    if (h < 21) return ['in the evening', 'malam', '🌆'];
    return ['at night', 'malam', '🌙'];
  }
  function words(m) {
    m = wrap(m);
    var N = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
    var h = Math.floor(m / 60) % 12, mm = m % 60, next = (h + 1) % 12;
    if (mm === 0) return N[h] + ' o\'clock';
    if (mm === 15) return 'quarter past ' + N[h];
    if (mm === 30) return 'half past ' + N[h];
    if (mm === 45) return 'quarter to ' + N[next];
    if (mm < 30) return mm + ' minutes past ' + N[h];
    return (60 - mm) + ' minutes to ' + N[next];
  }
  function clock(m, size) {
    if (M.clockSVG) return M.clockSVG(t24(m), size || 150);
    return '<b>' + t24(m) + '</b>';
  }
  // langkah konversi dalam kata-kata (dipakai di widget & pembahasan)
  function stepsTo24(m) {
    var h = Math.floor(wrap(m) / 60), mm = pad2(m % 60), hh = h12(m);
    if (!isPM(m)) return hh === 12 ? '12 a.m. = tengah malam → jamnya menjadi <b>00</b> → <b>' + t24(m) + '</b>' : 'a.m. → jamnya <b>tetap</b> ' + hh + ' (tulis 2 angka) → <b>' + t24(m) + '</b>';
    return hh === 12 ? '12 p.m. = tengah hari → jamnya <b>tetap 12</b> → <b>' + t24(m) + '</b>' : 'p.m. → <b>' + hh + ' + 12 = ' + h + '</b> → <b>' + h + ':' + mm + '</b>';
  }
  function stepsTo12(m) {
    var h = Math.floor(wrap(m) / 60);
    if (h === 0) return 'Jam <b>00</b> = tengah malam → tulis <b>12</b> dan a.m. → <b>' + t12(m) + '</b>';
    if (h < 12) return 'Jam ' + h + ' kurang dari 12 → jamnya <b>tetap</b>, tambahkan <b>a.m.</b> → <b>' + t12(m) + '</b>';
    if (h === 12) return 'Jam 12 = tengah hari → jamnya <b>tetap 12</b>, tambahkan <b>p.m.</b> → <b>' + t12(m) + '</b>';
    return 'Jam ' + h + ' lebih dari 12 → <b>' + h + ' − 12 = ' + (h - 12) + '</b>, tambahkan <b>p.m.</b> → <b>' + t12(m) + '</b>';
  }

  /* ================= gaya ================= */
  if (!document.getElementById('ap-style')) {
    var st = document.createElement('style');
    st.id = 'ap-style';
    st.textContent =
      '.ap-box{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}' +
      '.ap-sky{width:100%;max-width:620px;height:86px;border-radius:16px;position:relative;overflow:hidden;transition:background .4s}' +
      '.ap-sun{position:absolute;font-size:34px;transition:left .3s,top .3s}' +
      '.ap-sky small{position:absolute;bottom:4px;font-size:12px;font-weight:bold;color:#fff;text-shadow:0 1px 2px #0006}' +
      '.ap-range{width:min(620px,94%);accent-color:var(--accent,#F97316);height:28px}' +
      '.ap-scale{width:min(620px,94%);display:flex;justify-content:space-between;font-size:11px;color:#64748B;margin-top:-8px}' +
      '.ap-row{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:center}' +
      '.ap-card{background:#fff;border:3px solid var(--line,#E2E8F0);border-radius:16px;padding:8px 14px;min-width:150px}' +
      '.ap-card .l{font-size:12px;color:#64748B}' +
      '.ap-card .v{font-size:30px;font-weight:bold;font-family:ui-monospace,Consolas,monospace}' +
      '.ap-tag{display:inline-block;border-radius:999px;padding:3px 12px;font-weight:bold;color:#fff;font-size:15px}' +
      '.ap-tag.am{background:#F59E0B}.ap-tag.pm{background:#6366F1}' +
      '.ap-msg{background:#FFFBEB;border:3px solid #FCD34D;border-radius:14px;padding:8px 12px;font-size:16px;line-height:1.5;max-width:620px}' +
      '.ap-msg.ok{background:#ECFDF5;border-color:#6EE7B7}.ap-msg.no{background:#FEF2F2;border-color:#FCA5A5}' +
      '.ap-btns{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}' +
      '.ap-btn{border:3px solid var(--line,#E2E8F0);background:#fff;border-radius:12px;padding:6px 12px;font:inherit;font-size:15px;cursor:pointer;touch-action:manipulation}' +
      '.ap-btn.on{background:var(--accent,#F97316);border-color:var(--accent-dark,#C2410C);color:#fff}' +
      '.ap-pane{background:#fff;border:3px solid var(--line,#E2E8F0);border-radius:18px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:220px}' +
      '.ap-pane.am{border-color:#FCD34D;background:#FFFBEB}.ap-pane.pm{border-color:#A5B4FC;background:#EEF2FF}' +
      '.ap-eq{font-size:22px;line-height:1.6}' +
      '.ap-eq b{color:var(--accent-dark,#C2410C)}' +
      '.ap-match{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px;max-width:520px;width:100%}' +
      '.ap-match button{border:3px solid var(--line,#E2E8F0);background:#fff;border-radius:14px;padding:10px 6px;font:inherit;font-size:19px;font-weight:bold;cursor:pointer;touch-action:manipulation}' +
      '.ap-match button.sel{border-color:var(--accent,#F97316);background:#FFF7ED}' +
      '.ap-match button.done{border-color:#22C55E;background:#DCFCE7;color:#166534;cursor:default}' +
      '.ap-match button.bad{animation:apShake .4s}' +
      '@keyframes apShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}';
    document.head.appendChild(st);
  }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function beep(api, k) { if (api && api.beep) api.beep(k); }
  function tag(m) { return '<span class="ap-tag ' + (isPM(m) ? 'pm' : 'am') + '">' + (isPM(m) ? 'p.m.' : 'a.m.') + '</span>'; }

  /* ================= WIDGET ================= */
  if (W && W.register) {

    /* SATU HARI 24 JAM — geser dari tengah malam sampai tengah malam lagi */
    W.register('ampm-day', function (host, p, api) {
      var box = el('div', 'ap-box'); host.appendChild(box);
      var sky = el('div', 'ap-sky'), sun = el('div', 'ap-sun');
      sky.appendChild(sun);
      sky.appendChild(el('small', '', '')).style.left = '8px';
      var rg = el('input', 'ap-range'); rg.type = 'range'; rg.min = 0; rg.max = 1435; rg.step = 5;
      rg.value = p.time != null ? toMin(p.time) : 435;
      var scale = el('div', 'ap-scale', '<span>00:00<br>tengah malam</span><span>06:00</span><span>12:00<br>tengah hari</span><span>18:00</span><span>23:55</span>');
      var row = el('div', 'ap-row'), face = el('div'), cards = el('div', 'ap-row');
      row.appendChild(face); row.appendChild(cards);
      var msg = el('div', 'ap-msg');
      var acts = el('div', 'ap-btns');
      [['😴 tidur', '02:00'], ['⏰ bangun', '05:30'], ['🏫 masuk sekolah', '07:15'], ['🍱 makan siang', '12:30'], ['🏠 pulang', '14:15'], ['⚽ main sore', '16:45'], ['🍽️ makan malam', '19:15'], ['🛏️ tidur malam', '21:00']].forEach(function (a) {
        var b = el('button', 'ap-btn', a[0]);
        b.addEventListener('click', function () { rg.value = toMin(a[1]); draw(); beep(api, 'tap'); });
        acts.appendChild(b);
      });
      box.appendChild(sky); box.appendChild(rg); box.appendChild(scale); box.appendChild(acts); box.appendChild(row); box.appendChild(msg);
      function draw() {
        var m = +rg.value, h = m / 60, pm = isPM(m);
        // langit: gelap di malam hari, terang di siang hari
        var light = Math.max(0, Math.sin((h - 6) / 12 * Math.PI));
        sky.style.background = h < 5.5 || h > 19.5 ? 'linear-gradient(#0F172A,#1E3A8A)'
          : light > 0.35 ? 'linear-gradient(#38BDF8,#BAE6FD)' : 'linear-gradient(#FB923C,#FDE68A)';
        var day = h >= 5.5 && h <= 19.5;
        sun.textContent = day ? '☀️' : '🌙';
        sun.style.left = 'calc(' + (m / 1440 * 100) + '% - 17px)';
        sun.style.top = (day ? 44 - light * 40 : 14) + 'px';
        sky.lastChild.textContent = pm ? 'p.m. (sesudah tengah hari)' : 'a.m. (sebelum tengah hari)';
        face.innerHTML = clock(m, 150);
        var pt = part(m);
        cards.innerHTML = '<div class="ap-card"><div class="l">12-hour</div><div class="v">' + h12(m) + ':' + pad2(m % 60) + '</div>' + tag(m) + '</div>' +
          '<div class="ap-card"><div class="l">24-hour</div><div class="v">' + t24(m) + '</div><div class="l">(di Indonesia: ' + t24(m).replace(':', '.') + ')</div></div>';
        var twin = wrap(m + 720);
        msg.innerHTML = pt[2] + ' <b>' + t12(m) + '</b> = <b>' + t24(m) + '</b> → "' + words(m) + ' ' + pt[0] + '" (' + pt[1] + ')' +
          '<br>🔁 Jarum jamnya <b>sama persis</b> dengan <b>' + t12(twin) + ' = ' + t24(twin) + '</b>, tapi itu ' + (isPM(twin) ? 'malam/sore hari' : 'pagi/dini hari') + '! Bedanya 12 jam.';
      }
      rg.addEventListener('input', draw);
      draw();
    });

    /* BANDINGKAN DUA WAKTU — apakah sama? */
    W.register('ampm-compare', function (host, p, api) {
      var box = el('div', 'ap-box'); host.appendChild(box);
      var A = toMin(p.a || '07:15'), B = toMin(p.b || '19:15');
      var row = el('div', 'ap-row'), msg = el('div', 'ap-msg');
      box.appendChild(row); box.appendChild(msg);
      var presets = el('div', 'ap-btns');
      (p.presets || [['07:15', '19:15'], ['07:15', '18:15'], ['19:15', '19:15'], ['06:30', '18:30'], ['12:00', '00:00']]).forEach(function (pr) {
        var b = el('button', 'ap-btn', pr[0] + ' vs ' + pr[1]);
        b.addEventListener('click', function () { A = toMin(pr[0]); B = toMin(pr[1]); draw(); beep(api, 'tap'); });
        presets.appendChild(b);
      });
      box.appendChild(el('div', '', '🧪 Coba pasangan lain:'));
      box.appendChild(presets);
      function pane(which) {
        var m = which === 'A' ? A : B;
        var d = el('div', 'ap-pane ' + (isPM(m) ? 'pm' : 'am'));
        d.innerHTML = '<div class="ap-card" style="border:0;background:transparent;padding:0"><div class="v">' + t24(m) + '</div></div>' + clock(m, 130) +
          '<div>' + tag(m) + ' ' + part(m)[2] + ' ' + part(m)[1] + '</div><div style="font-size:14px">' + t12(m) + '</div>';
        var bb = el('div', 'ap-btns');
        [['−1 jam', -60], ['+1 jam', 60], ['−5 mnt', -5], ['+5 mnt', 5], ['+12 jam', 720]].forEach(function (x) {
          var b = el('button', 'ap-btn', x[0]);
          b.addEventListener('click', function () { if (which === 'A') A = wrap(A + x[1]); else B = wrap(B + x[1]); draw(); beep(api, 'tap'); });
          bb.appendChild(b);
        });
        d.appendChild(bb);
        return d;
      }
      function draw() {
        row.innerHTML = '';
        row.appendChild(pane('A'));
        row.appendChild(el('div', '', '<b style="font-size:40px">' + (A === B ? '=' : '≠') + '</b>'));
        row.appendChild(pane('B'));
        var diff = Math.abs(A - B), sameFace = (A % 720) === (B % 720);
        if (A === B) { msg.className = 'ap-msg ok'; msg.innerHTML = '✅ <b>SAMA</b>! ' + t24(A) + ' dan ' + t12(B) + ' adalah waktu yang sama, hanya cara menulisnya berbeda.'; }
        else if (sameFace) { msg.className = 'ap-msg no'; msg.innerHTML = '❌ <b>TIDAK sama</b>, walaupun jarum jamnya terlihat sama! ' + t24(Math.min(A, B)) + ' itu ' + part(Math.min(A, B))[1] + ', ' + t24(Math.max(A, B)) + ' itu ' + part(Math.max(A, B))[1] + '. Bedanya <b>12 jam</b>.'; }
        else { msg.className = 'ap-msg no'; msg.innerHTML = '❌ <b>TIDAK sama</b>. Jarum jamnya pun berbeda. Bedanya <b>' + Math.floor(diff / 60) + ' jam' + (diff % 60 ? ' ' + diff % 60 + ' menit' : '') + '</b>.' +
          (Math.abs(diff - 720) <= 120 ? '<br>💡 Ingat: kembaran ' + t24(Math.min(A, B)) + ' adalah <b>' + t24(Math.min(A, B) + 720) + '</b> (tambah 12), bukan ' + t24(Math.max(A, B)) + '.' : ''); }
      }
      draw();
    });

    /* KONVERTER 12 JAM ↔ 24 JAM dengan langkah */
    W.register('ampm-convert', function (host, p, api) {
      var box = el('div', 'ap-box'); host.appendChild(box);
      var m = toMin(p.time || '19:15'), target = p.target != null ? toMin(p.target) : null, passed = false;
      if (target != null) box.appendChild(el('div', 'ap-msg', '🎯 Buat waktu <b>' + (p.targetText || t12(target)) + '</b>, lalu lihat jam 24-nya!'));
      var ctrl = el('div', 'ap-row'), out = el('div', 'ap-row'), eq = el('div', 'ap-eq'), done = el('div', 'ap-msg ok');
      done.style.display = 'none';
      box.appendChild(ctrl); box.appendChild(out); box.appendChild(eq); box.appendChild(done);
      function draw() {
        ctrl.innerHTML = '';
        var hb = el('div', 'ap-card'), mb = el('div', 'ap-card'), ab = el('div', 'ap-card');
        hb.innerHTML = '<div class="l">jam</div><div class="v">' + h12(m) + '</div>';
        mb.innerHTML = '<div class="l">menit</div><div class="v">' + pad2(m % 60) + '</div>';
        ab.innerHTML = '<div class="l">pagi / siang-malam</div>';
        [[hb, '▼', -60], [hb, '▲', 60], [mb, '▼', -5], [mb, '▲', 5]].forEach(function (x) {
          var b = el('button', 'ap-btn', x[1]);
          b.addEventListener('click', function () {
            // ubah jam/menit tanpa mengubah a.m./p.m.
            var pm = isPM(m), n = wrap(m + x[2]);
            if (isPM(n) !== pm) n = wrap(n + (pm ? 720 : -720));
            m = n; draw(); beep(api, 'tap');
          });
          x[0].appendChild(b);
        });
        ['a.m.', 'p.m.'].forEach(function (k, i) {
          var b = el('button', 'ap-btn' + ((i === 1) === isPM(m) ? ' on' : ''), k);
          b.addEventListener('click', function () { if ((i === 1) !== isPM(m)) m = wrap(m + 720); draw(); beep(api, 'tap'); });
          ab.appendChild(b);
        });
        ctrl.appendChild(hb); ctrl.appendChild(mb); ctrl.appendChild(ab);
        out.innerHTML = clock(m, 120) + '<div class="ap-card"><div class="l">24-hour</div><div class="v">' + t24(m) + '</div><div class="l">' + part(m)[2] + ' ' + part(m)[1] + '</div></div>';
        eq.innerHTML = h12(m) + ':' + pad2(m % 60) + ' ' + (isPM(m) ? 'p.m.' : 'a.m.') + '<br><span style="font-size:17px">' + stepsTo24(m) + '</span>';
        if (target != null && m === target && !passed) {
          passed = true; done.style.display = ''; done.innerHTML = '🎉 Tepat! ' + t12(m) + ' = <b>' + t24(m) + '</b>';
          beep(api, 'good'); if (api && api.done) api.done();
        }
      }
      draw();
    });

    /* PASANGKAN 12 JAM ↔ 24 JAM */
    W.register('ampm-match', function (host, p, api) {
      var box = el('div', 'ap-box'); host.appendChild(box);
      var pairs = (p.times || ['07:15', '19:15', '17:15', '12:15', '00:15']).map(function (t) { var m = toMin(t); return [t12(m), t24(m)]; });
      var msg = el('div', 'ap-msg', '👆 Ketuk satu kartu di kiri (12 jam), lalu pasangannya di kanan (24 jam).');
      var grid = el('div', 'ap-match');
      box.appendChild(el('div', 'ap-row', '<b>12-hour</b><span style="width:120px"></span><b>24-hour</b>'));
      box.appendChild(grid); box.appendChild(msg);
      var left = pairs.map(function (x, i) { return [x[0], i]; }).sort(function () { return Math.random() - 0.5; });
      var right = pairs.map(function (x, i) { return [x[1], i]; }).sort(function () { return Math.random() - 0.5; });
      var sel = null, found = 0, L = [], R = [];
      left.forEach(function (x, k) {
        var a = el('button', '', x[0]), b = el('button', '', right[k][0]);
        a._i = x[1]; b._i = right[k][1];
        L.push(a); R.push(b);
        grid.appendChild(a); grid.appendChild(b);
        a.addEventListener('click', function () {
          if (a.classList.contains('done')) return;
          L.forEach(function (z) { z.classList.remove('sel'); }); a.classList.add('sel'); sel = a; beep(api, 'tap');
        });
        b.addEventListener('click', function () {
          if (b.classList.contains('done')) return;
          if (!sel) { msg.innerHTML = '👈 Pilih dulu kartu 12 jam di sebelah kiri.'; return; }
          if (sel._i === b._i) {
            sel.classList.remove('sel'); sel.classList.add('done'); b.classList.add('done'); found++;
            var m = toMin(pairs[b._i][1]);
            msg.className = 'ap-msg ok';
            msg.innerHTML = '✅ ' + pairs[b._i][0] + ' = ' + pairs[b._i][1] + ' · ' + stepsTo24(m);
            sel = null; beep(api, 'good');
            if (found === pairs.length) {
              msg.innerHTML += '<br>🏆 Semua pasangan ketemu!';
              if (api && api.done) api.done();
            }
          } else {
            b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad');
            var ms = toMin(pairs[sel._i][1]);
            msg.className = 'ap-msg no';
            msg.innerHTML = '🤔 Belum cocok. ' + sel.textContent + ' itu ' + part(ms)[1] + '. ' + (isPM(ms) ? 'p.m. → jamnya ditambah 12 (kecuali jam 12).' : 'a.m. → jamnya tetap (kecuali jam 12 malam = 00).');
            beep(api, 'bad');
          }
        });
      });
    });

    /* a.m. ATAU p.m.? (sortir kegiatan) */
    W.register('ampm-sort', function (host, p, api) {
      if (!W.sort) return;
      W.sort(host, {
        bins: [{ key: 'am', label: '🌅 a.m.' }, { key: 'pm', label: '🌆 p.m.' }],
        items: [
          { e: '⏰', label: 'wake up · 5:30', bin: 'am', why: 'Bangun tidur pagi hari → a.m.', hint: 'Kita bangun pagi atau malam?' },
          { e: '🏫', label: 'school starts · 7:15', bin: 'am', why: 'Sekolah mulai pagi → 7:15 a.m. = 07:15', hint: 'Sekolah mulai pagi hari.' },
          { e: '🧃', label: 'break time · 10:00', bin: 'am', why: 'Jam 10 pagi masih sebelum tengah hari → a.m.', hint: 'Sebelum jam 12 siang → ?' },
          { e: '🍱', label: 'lunch · 12:30', bin: 'pm', why: 'Jam 12 siang ke atas → p.m. 12:30 p.m. = 12:30', hint: 'Jam 12 siang sudah lewat tengah hari.' },
          { e: '🏠', label: 'go home · 2:15', bin: 'pm', why: 'Pulang sekolah siang → 2:15 p.m. = 14:15', hint: 'Pulang sekolah siang hari.' },
          { e: '🍽️', label: 'dinner · 7:00', bin: 'pm', why: 'Makan malam → 7:00 p.m. = 19:00', hint: 'Makan malam terjadi malam hari.' },
          { e: '🛏️', label: 'bedtime · 9:00', bin: 'pm', why: 'Tidur malam → 9:00 p.m. = 21:00', hint: 'Waktu tidur malam.' },
          { e: '🌙', label: 'midnight snack · 12:30', bin: 'am', why: 'Setengah jam sesudah tengah malam → 12:30 a.m. = 00:30', hint: 'Lewat tengah malam = hari baru, a.m.' }
        ],
        doneText: '🎉 Hebat! a.m. = tengah malam sampai sebelum tengah hari, p.m. = tengah hari sampai sebelum tengah malam.'
      }, api);
    });
  }

  /* ================= BANK SOAL ================= */
  var QB = window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  var bank = QB[TOPIC] = QB[TOPIC] || [];
  var PER = 4;
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function uniq(ans, cands, filler) {
    var out = [ans];
    cands.forEach(function (c) { if (out.length < 4 && c && out.indexOf(c) < 0) out.push(c); });
    var g = 0; while (out.length < 4 && g++ < 60) { var f = filler(); if (out.indexOf(f) < 0) out.push(f); }
    return out;
  }
  function rndMin(pmOnly, amOnly) {
    var h = pmOnly ? ri(13, 23) : amOnly ? ri(1, 11) : ri(0, 23);
    return h * 60 + ri(0, 11) * 5;
  }
  function add(tpl, make, n) {
    var mk = window.TOPIC_MAKERS = window.TOPIC_MAKERS || {}; (mk[TOPIC] = mk[TOPIC] || {})['ap-' + tpl] = make;
    for (var i = 0; i < (n || PER); i++) {
      var q = make(i); if (!q) continue;
      q.id = 'ap-' + tpl + '-' + i; q.tpl = 'ap-' + tpl; q.level = q.level || 2;
      bank.push(q);
    }
  }
  function mcq(o) { o.type = 'mcq'; o.answer = o.options[0]; return o; }
  function acc24(m) { var s = t24(m); return [s, s.replace(':', '.'), s.replace(':', ''), s.replace(/^0/, '')]; }
  function acc12(m) {
    var hh = h12(m), mm = pad2(m % 60), ap = isPM(m) ? ['p.m.', 'pm', 'p.m', 'p m'] : ['a.m.', 'am', 'a.m', 'a m'], out = [];
    [String(hh), pad2(hh)].forEach(function (H) {
      [':', '.'].forEach(function (sep) { ap.forEach(function (a) { out.push(H + sep + mm + ' ' + a, H + sep + mm + a); }); });
    });
    return out;
  }
  var help24 = function (m) { return { widget: 'ampm-convert', params: { time: t24(m) }, caption: 'Lihat langkah dari 12 jam ke 24 jam.' }; };

  // 1. p.m. → 24 jam (pilihan ganda)
  add('pm24', function () {
    var m = rndMin(true), hh = h12(m), mm = pad2(m % 60);
    return mcq({
      q: 'Write <b>' + t12(m) + '</b> as a 24-hour time.', qId: 'Tulis ' + t12(m) + ' dalam format 24 jam.',
      options: uniq(t24(m), [t24(m - 720), pad2(hh + 10) + ':' + mm, t24(m - 120), t24(m + 60)], function () { return t24(rndMin()); }),
      hint: '<b>p.m.</b> = siang/sore/malam → <b>tambahkan 12</b> pada jamnya.<br>' + hh + ' + 12 = ?<br>Menitnya tidak berubah: <b>' + mm + '</b>.',
      help: help24(m),
      explain: 'p.m. means after midday, so add 12 to the hour: ' + hh + ' + 12 = ' + (hh + 12) + '. ' + t12(m) + ' = ' + t24(m) + '.',
      explainId: 'p.m. berarti sesudah tengah hari, jadi jamnya ditambah 12: ' + hh + ' + 12 = ' + (hh + 12) + '. ' + t12(m) + ' = ' + t24(m) + '.'
    });
  });
  // 2. a.m. → 24 jam (jebakan: jangan ditambah 12)
  add('am24', function () {
    var m = rndMin(false, true), hh = h12(m);
    return mcq({
      q: 'Write <b>' + t12(m) + '</b> as a 24-hour time.', qId: 'Tulis ' + t12(m) + ' dalam format 24 jam.',
      options: uniq(t24(m), [t24(m + 720), t24(m + 60), t24(m - 60)], function () { return t24(rndMin()); }),
      hint: '<b>a.m.</b> = pagi (sebelum jam 12 siang) → jamnya <b>TIDAK</b> ditambah apa-apa!<br>Tulis saja dengan 2 angka: ' + hh + ' → ' + pad2(hh) + '.',
      help: help24(m), level: 1,
      explain: 'a.m. is before midday, so the hour stays the same: ' + t12(m) + ' = ' + t24(m) + '.',
      explainId: 'a.m. adalah sebelum tengah hari, jadi jamnya tetap: ' + t12(m) + ' = ' + t24(m) + '.'
    });
  });
  // 3. 24 jam (sore/malam) → 12 jam
  add('24pm', function () {
    var m = rndMin(true), h = Math.floor(m / 60), mm = pad2(m % 60);
    return mcq({
      q: '<b>' + t24(m) + '</b> is the same time as…', qId: '<b>' + t24(m) + '</b> sama dengan jam…',
      options: uniq(t12(m), [t12(m - 720), (h - 10) + ':' + mm + ' p.m.', t12(m - 120), t12(m + 60)], function () { return t12(rndMin()); }),
      hint: 'Jamnya <b>lebih dari 12</b> → kurangi 12, lalu tulis <b>p.m.</b><br>' + h + ' − 12 = ?<br>⚠️ Bukan ' + (h - 10) + ' (itu dikurangi 10).',
      help: { widget: 'ampm-day', params: { time: t24(m) }, caption: 'Geser ke ' + t24(m) + ' dan lihat jam 12-nya.' },
      explain: 'The hour is more than 12, so subtract 12: ' + h + ' − 12 = ' + (h - 12) + '. It is after midday, so ' + t12(m) + '.',
      explainId: 'Jamnya lebih dari 12, jadi dikurangi 12: ' + h + ' − 12 = ' + (h - 12) + '. Sesudah tengah hari, jadi ' + t12(m) + '.'
    });
  });
  // 4. 24 jam (pagi) → 12 jam
  add('24am', function () {
    var m = rndMin(false, true);
    return mcq({
      q: '<b>' + t24(m) + '</b> is the same time as…', qId: '<b>' + t24(m) + '</b> sama dengan jam…',
      options: uniq(t12(m), [t12(m + 720), t12(m + 60), t12(m - 60)], function () { return t12(rndMin()); }),
      hint: 'Jamnya <b>kurang dari 12</b> → itu pagi! Jamnya tetap, tambahkan <b>a.m.</b>',
      help: { widget: 'ampm-day', params: { time: t24(m) }, caption: 'Geser ke ' + t24(m) + '. Matahari baru terbit atau sudah terbenam?' }, level: 1,
      explain: t24(m) + ' is before 12:00, so it is ' + t12(m) + ' (morning).',
      explainId: t24(m) + ' sebelum 12:00, jadi ' + t12(m) + ' (pagi).'
    });
  });
  // 5. Sama atau tidak? (07:15 vs 18:15 / 19:15 / 7:15 p.m.)
  add('same', function (i) {
    var a = rndMin(false, true), b, kind = i % 4;
    if (kind === 0) b = a + 720;                         // kembar 12 jam → beda
    else if (kind === 1) b = a + 720 - 60 * ri(1, 2);    // seperti 07:15 vs 18:15 → beda
    else b = a + 720;                                    // sama, ditulis 12 jam vs 24 jam
    var showA = kind >= 2 ? t12(b) : t24(a), showB = t24(b);
    var same = kind >= 2;
    var A = kind >= 2 ? b : a;
    return mcq({
      q: 'Is <b>' + showA + '</b> the same time as <b>' + showB + '</b>?', qId: 'Apakah <b>' + showA + '</b> sama dengan <b>' + showB + '</b>?',
      options: same ? ['Yes, they are the same time.', 'No, they are different times.'] : ['No, they are different times.', 'Yes, they are the same time.'],
      optionsId: same ? ['Ya, waktunya sama.', 'Tidak, waktunya berbeda.'] : ['Tidak, waktunya berbeda.', 'Ya, waktunya sama.'],
      hint: 'Ubah keduanya ke <b>24 jam</b>, lalu bandingkan.<br>' + (kind >= 2 ? t12(b) + ': p.m. → tambah 12.' : t24(a) + ' itu ' + part(a)[1] + ' (a.m.), ' + showB + ' itu ' + part(b)[1] + ' (p.m.).'),
      help: { widget: 'ampm-compare', params: { a: t24(A), b: t24(b) }, caption: 'Bandingkan kedua jam.' },
      explain: same ? t12(b) + ' = ' + t24(b) + ', so yes, they are the same time.' : t24(a) + ' is ' + t12(a) + ' (morning) but ' + showB + ' is ' + t12(b) + ' (' + part(b)[0] + '). Different times.',
      explainId: same ? t12(b) + ' = ' + t24(b) + ', jadi ya, waktunya sama.' : t24(a) + ' = ' + t12(a) + ' (pagi), sedangkan ' + showB + ' = ' + t12(b) + ' (' + part(b)[1] + '). Waktunya berbeda.'
    });
  }, 6);
  // 6. Isian: 12 jam → 24 jam
  add('w24', function () {
    var m = ri(0, 1) ? rndMin(true) : rndMin(false, true);
    return {
      type: 'short', q: 'Write <b>' + t12(m) + '</b> in 24-hour time.', qId: 'Tulis ' + t12(m) + ' dalam format 24 jam.',
      answer: acc24(m), hint: isPM(m) ? 'p.m. → jamnya + 12. Tulis seperti <b>hh:mm</b>.' : 'a.m. → jamnya tetap. Tulis 2 angka, misalnya 07:15.',
      help: help24(m), level: 2,
      explain: stepsTo24(m).replace(/<[^>]+>/g, ''), explainId: stepsTo24(m).replace(/<[^>]+>/g, '')
    };
  });
  // 7. Isian: 24 jam → 12 jam
  add('w12', function () {
    var m = ri(0, 2) ? rndMin(true) : rndMin(false, true);
    return {
      type: 'short', q: 'Write <b>' + t24(m) + '</b> in 12-hour time. Use a.m. or p.m.', qId: 'Tulis ' + t24(m) + ' dalam format 12 jam. Pakai a.m. atau p.m.',
      answer: acc12(m), hint: 'Lebih dari 12 → kurangi 12 dan tulis p.m. Kurang dari 12 → tetap, tulis a.m.<br>Contoh jawaban: <b>6:15 p.m.</b>',
      help: { widget: 'ampm-day', params: { time: t24(m) }, caption: 'Geser ke ' + t24(m) + '.' }, level: 2,
      explain: stepsTo12(m).replace(/<[^>]+>/g, ''), explainId: stepsTo12(m).replace(/<[^>]+>/g, '')
    };
  });
  // 8. Gambar jam + konteks
  var EVENTS = [
    ['Rina eats dinner', 'Rina makan malam', 1, [18, 20]], ['Budi wakes up', 'Budi bangun tidur', 0, [5, 6]],
    ['The football match starts in the afternoon', 'Pertandingan sepak bola mulai siang/sore hari', 1, [14, 16]],
    ['School starts', 'Sekolah dimulai', 0, [7, 7]], ['Mia goes to bed', 'Mia tidur malam', 1, [20, 21]],
    ['The shop opens in the morning', 'Toko buka pagi hari', 0, [8, 9]]
  ];
  add('clock', function () {
    var ev = pick(EVENTS), m = ri(ev[3][0], ev[3][1]) * 60 + pick([0, 15, 30, 45]);
    return mcq({
      q: ev[0] + ' at the time shown. Write the time in 24-hour time.', visual: clock(m, 140),
      qId: ev[1] + ' pada waktu di gambar. Tulis waktunya dalam format 24 jam.',
      options: uniq(t24(m), [t24(m + (ev[2] ? -720 : 720)), t24(m + 60), t24(m - 60)], function () { return t24(rndMin()); }),
      hint: '1️⃣ Baca jamnya: <b>' + h12(m) + ':' + pad2(m % 60) + '</b><br>2️⃣ Pagi atau malam? ' + ev[1] + ' → ' + (ev[2] ? '<b>p.m.</b> → tambah 12' : '<b>a.m.</b> → jamnya tetap'),
      help: { widget: 'ampm-compare', params: { a: t24(m % 720), b: t24(m % 720 + 720), presets: [] }, caption: 'Jamnya sama, mana yang cocok dengan ceritanya?' },
      explain: 'The clock shows ' + h12(m) + ':' + pad2(m % 60) + '. It is ' + part(m)[0] + ', so it is ' + t12(m) + ' = ' + t24(m) + '.',
      explainId: 'Jam menunjukkan ' + h12(m) + ':' + pad2(m % 60) + '. Ini ' + part(m)[1] + ', jadi ' + t12(m) + ' = ' + t24(m) + '.'
    });
  });
  // 9. a.m. atau p.m.?
  var ACTS = [
    ['eats breakfast at 6:45', 'sarapan jam 6:45', 'a.m.'], ['has lunch at 12:30', 'makan siang jam 12:30', 'p.m.'],
    ['goes to bed at 9:00', 'tidur malam jam 9:00', 'p.m.'], ['starts school at 7:15', 'masuk sekolah jam 7:15', 'a.m.'],
    ['watches the sunset at 6:00', 'melihat matahari terbenam jam 6:00', 'p.m.'], ['goes home from school at 2:30', 'pulang sekolah jam 2:30', 'p.m.'],
    ['has a break at 10:00', 'istirahat sekolah jam 10:00', 'a.m.'], ['has dinner at 7:30', 'makan malam jam 7:30', 'p.m.']
  ];
  add('which', function (i) {
    var a = ACTS[i % ACTS.length], name = pick(['Ali', 'Sara', 'Dina', 'Omar', 'Lily']);
    return mcq({
      q: name + ' ' + a[0] + '. Is it a.m. or p.m.?', qId: name + ' ' + a[1] + '. a.m. atau p.m.?',
      options: a[2] === 'a.m.' ? ['a.m.', 'p.m.'] : ['p.m.', 'a.m.'],
      hint: '🌅 <b>a.m.</b> = tengah malam sampai sebelum jam 12 siang (pagi).<br>🌆 <b>p.m.</b> = jam 12 siang sampai sebelum tengah malam (siang, sore, malam).',
      help: { widget: 'ampm-sort', params: {}, caption: 'Masukkan setiap kegiatan ke a.m. atau p.m.' }, level: 1,
      explain: 'This happens ' + (a[2] === 'a.m.' ? 'before midday, so a.m.' : 'after midday, so p.m.'),
      explainId: 'Kegiatan ini terjadi ' + (a[2] === 'a.m.' ? 'sebelum tengah hari, jadi a.m.' : 'sesudah tengah hari, jadi p.m.')
    });
  }, 8);
  // 10. Kata-kata → 24 jam
  add('words', function () {
    var pm = ri(0, 2) > 0, m = (pm ? ri(13, 22) : ri(1, 11)) * 60 + pick([0, 15, 30, 45]), pt = part(m);
    return mcq({
      q: 'Which 24-hour time is <b>' + words(m) + ' ' + pt[0] + '</b>?', qId: 'Jam 24 mana yang sama dengan "' + words(m) + ' ' + pt[0] + '"?',
      options: uniq(t24(m), [t24(m + (pm ? -720 : 720)), t24(m + (m % 60 === 15 ? 30 : m % 60 === 45 ? -30 : 0)), t24(m - 120)], function () { return t24(rndMin()); }),
      hint: '1️⃣ quarter past = :15, half past = :30, quarter to = :45 (kurang 15 menit menuju jam berikutnya)<br>2️⃣ "' + pt[0] + '" → ' + (pm ? '<b>p.m.</b> → tambah 12' : '<b>a.m.</b> → jamnya tetap'),
      help: help24(m),
      explain: words(m) + ' ' + pt[0] + ' = ' + t12(m) + ' = ' + t24(m) + '.',
      explainId: words(m) + ' ' + pt[0] + ' = ' + t12(m) + ' = ' + t24(m) + '.'
    });
  });
  // 11. Mana yang paling akhir / paling awal? (format campur)
  add('order', function (i) {
    var ms = [], g = 0;
    while (ms.length < 4 && g++ < 50) { var x = rndMin(); if (ms.every(function (y) { return Math.abs(y - x) >= 30; })) ms.push(x); }
    // pastikan ada jebakan: angka jam kecil tapi p.m.
    var latest = i % 2 === 0;
    var sorted = ms.slice().sort(function (a, b) { return a - b; }), ans = latest ? sorted[3] : sorted[0];
    var show = function (m, k) { return k % 2 ? t12(m) : t24(m); };
    var opts = ms.map(function (m, k) { return show(m, k); });
    var ansTxt = show(ans, ms.indexOf(ans));
    opts.splice(opts.indexOf(ansTxt), 1); opts.unshift(ansTxt);
    return mcq({
      q: 'Which time is the <b>' + (latest ? 'latest' : 'earliest') + '</b> in the day?', qId: 'Waktu mana yang paling ' + (latest ? '<b>akhir (malam)</b>' : '<b>awal (pagi)</b>') + ' dalam sehari?',
      options: opts,
      hint: 'Ubah <b>semua</b> waktu ke 24 jam dulu, baru bandingkan:<br>' + ms.map(function (m, k) { return show(m, k) + ' → ' + t24(m); }).join('<br>'),
      help: { widget: 'ampm-day', params: { time: t24(ans) }, caption: 'Semakin ke kanan, semakin malam.' }, level: 3,
      explain: 'In 24-hour time: ' + sorted.map(t24).join(' < ') + '. The ' + (latest ? 'latest' : 'earliest') + ' is ' + ansTxt + '.',
      explainId: 'Dalam 24 jam: ' + sorted.map(t24).join(' < ') + '. Yang paling ' + (latest ? 'akhir' : 'awal') + ' adalah ' + ansTxt + '.'
    });
  });
  // 12. Format Indonesia (titik)
  add('dot', function () {
    var m = rndMin(true), d = t24(m).replace(':', '.');
    return mcq({
      q: 'A train ticket says <b>' + d + '</b>. What is this in 12-hour time?', qId: 'Di tiket kereta tertulis <b>' + d + '</b>. Jam berapa itu dalam format 12 jam?',
      options: uniq(t12(m), [t12(m - 720), t12(m + 60), (Math.floor(m / 60) - 10) + ':' + pad2(m % 60) + ' p.m.'], function () { return t12(rndMin()); }),
      hint: 'Di Indonesia jam ditulis dengan titik (' + d + '), di Cambridge dengan titik dua (' + t24(m) + '). <b>Artinya sama!</b><br>Jamnya lebih dari 12 → kurangi 12, tulis p.m.',
      help: { widget: 'ampm-day', params: { time: t24(m) }, caption: 'Geser ke ' + t24(m) + '.' },
      explain: d + ' = ' + t24(m) + ' = ' + t12(m) + '.', explainId: d + ' = ' + t24(m) + ' = ' + t12(m) + '.'
    });
  });
  // 13. Lama waktu melewati tengah hari
  add('across', function () {
    var s = ri(9, 11) * 60 + pick([0, 15, 30, 45]), e = ri(13, 15) * 60 + pick([0, 15, 30, 45]), d = e - s;
    var txt = function (x) { var h = Math.floor(x / 60); return h + (h === 1 ? ' hour ' : ' hours ') + (x % 60 ? x % 60 + ' minutes' : ''); };
    var txtId = function (x) { return Math.floor(x / 60) + ' jam' + (x % 60 ? ' ' + x % 60 + ' menit' : ''); };
    var ans = txt(d).trim();
    return mcq({
      q: 'A trip starts at <b>' + t12(s) + '</b> and ends at <b>' + t12(e).replace(/\.$/, '') + '</b>. How long is the trip?',
      qId: 'Perjalanan mulai pukul ' + t12(s) + ' dan selesai pukul ' + t12(e).replace(/\.$/, '') + '. Berapa lama perjalanannya?',
      options: uniq(ans, [txt(Math.abs(e - 720 - s)).trim(), txt(d + 60).trim(), txt(d - 60).trim()], function () { return txt(ri(1, 6) * 60 + pick([0, 15, 30, 45])).trim(); }).filter(function (x) { return !/^-|^0 hours $/.test(x); }),
      hint: '1️⃣ Ubah ke 24 jam: ' + t12(s) + ' = ' + t24(s) + ', ' + t12(e) + ' = <b>' + t24(e) + '</b><br>2️⃣ Lompat ke jam bulat, lalu per jam, lalu sisa menitnya.<br>⚠️ Jangan hitung dari ' + h12(e) + ' (itu sudah lewat jam 12!).',
      help: { widget: 'time-jumps', params: { from: t24(s), to: t24(e) }, caption: 'Lompat dari ' + t24(s) + ' ke ' + t24(e) + '.' }, level: 3,
      explain: t12(e) + ' = ' + t24(e) + '. From ' + t24(s) + ' to ' + t24(e) + ' is ' + ans + '.',
      explainId: t12(e) + ' = ' + t24(e) + '. Dari ' + t24(s) + ' ke ' + t24(e) + ' = ' + txtId(d) + '.'
    });
  }, 3);

  // 14. Soal tetap: jam 12 & tengah malam
  [
    { q: 'What is <b>12 noon</b> (midday) in 24-hour time?', qId: 'Jam 12 siang (tengah hari) dalam format 24 jam adalah?', options: ['12:00', '00:00', '24:00', '00:12'],
      hint: 'Tengah hari: jamnya <b>tetap 12</b> → 12:00. Jangan ditambah 12!', explain: '12 noon = 12:00 p.m. = 12:00.', explainId: '12 siang = 12:00 p.m. = 12:00.', t: '12:00' },
    { q: 'What is <b>12 midnight</b> in 24-hour time?', qId: 'Jam 12 tengah malam dalam format 24 jam adalah?', options: ['00:00', '12:00', '24:12', '12:00 p.m.'],
      hint: 'Tengah malam = awal hari baru → <b>00:00</b>.', explain: 'Midnight is the start of a new day: 12:00 a.m. = 00:00.', explainId: 'Tengah malam adalah awal hari baru: 12:00 a.m. = 00:00.', t: '00:00' },
    { q: 'Write <b>12:30 p.m.</b> in 24-hour time.', qId: 'Tulis 12:30 p.m. dalam format 24 jam.', options: ['12:30', '00:30', '24:30', '22:30'],
      hint: '12 p.m. itu <b>tengah hari</b>. Jam 12 tidak ditambah 12 → tetap 12.', explain: '12:30 p.m. is half an hour after midday = 12:30.', explainId: '12:30 p.m. = setengah jam sesudah tengah hari = 12:30.', t: '12:30' },
    { q: 'Write <b>12:30 a.m.</b> in 24-hour time.', qId: 'Tulis 12:30 a.m. dalam format 24 jam.', options: ['00:30', '12:30', '24:30', '00:12'],
      hint: '12 a.m. itu <b>tengah malam</b> → jamnya menjadi <b>00</b>.', explain: '12:30 a.m. is half an hour after midnight = 00:30.', explainId: '12:30 a.m. = setengah jam sesudah tengah malam = 00:30.', t: '00:30' },
    { q: 'How many hours are there between <b>7:15 a.m.</b> and <b>7:15 p.m.</b>?', qId: 'Berapa jam dari 7:15 a.m. sampai 7:15 p.m.?', options: ['12 hours', '7 hours', '24 hours', '0 hours'],
      optionsId: ['12 jam', '7 jam', '24 jam', '0 jam'],
      hint: 'Ubah ke 24 jam: 07:15 dan 19:15. 19 − 7 = ?', explain: '07:15 to 19:15 is 12 hours. The clock hands look the same, but it is half a day later.', explainId: '07:15 sampai 19:15 = 12 jam. Jarumnya terlihat sama, tetapi sudah setengah hari kemudian.', t: '07:15', cmp: '19:15' },
    { q: 'Rudi says: "<b>07:15</b> and <b>18:15</b> are the same time because both are quarter past." Is Rudi correct?', qId: 'Rudi berkata: "07:15 dan 18:15 sama karena keduanya lewat seperempat." Apakah Rudi benar?',
      options: ['No. 07:15 is 7:15 a.m. and 18:15 is 6:15 p.m.', 'Yes, both are quarter past.', 'Yes, 18:15 is 7:15 p.m.', 'No, 18:15 is 8:15 p.m.'],
      optionsId: ['Tidak. 07:15 = 7:15 a.m. dan 18:15 = 6:15 p.m.', 'Ya, keduanya lewat seperempat.', 'Ya, 18:15 = 7:15 p.m.', 'Tidak, 18:15 = 8:15 p.m.'],
      hint: 'Ubah 18:15 ke 12 jam: 18 − 12 = 6 → 6:15 p.m. Apakah sama dengan 7:15 a.m.?', explain: '18 − 12 = 6, so 18:15 is 6:15 p.m. 07:15 is 7:15 a.m. They are different (13 hours apart).', explainId: '18 − 12 = 6, jadi 18:15 = 6:15 p.m. 07:15 = 7:15 a.m. Keduanya berbeda (selisih 13 jam).', t: '07:15', cmp: '18:15', level: 3 }
  ].forEach(function (o, i) {
    var q = mcq({ q: o.q, qId: o.qId, options: o.options, optionsId: o.optionsId, hint: o.hint, explain: o.explain, explainId: o.explainId, level: o.level || 2,
      help: o.cmp ? { widget: 'ampm-compare', params: { a: o.t, b: o.cmp }, caption: 'Bandingkan kedua jam.' } : { widget: 'ampm-convert', params: { time: o.t }, caption: 'Lihat langkahnya.' } });
    q.id = 'ap-fixed-' + i; bank.push(q);
  });

  window.TamanAmPm = { t12: t12, t24: t24, toMin: toMin };
})();
