/*
 * WIDGET GRAMMAR DASAR (logika huruf S dan pembantu DO)
 * Dipakai oleh english/basic-*.html, Drill, dan Dream Builders. Butuh shared/topic.js. Gaya: shared/grammar.css
 *
 *   window.TamanGrammar   aturan bahasa: pron, third, conj, red, pos, neg, ask, low, who
 *   g-move    {items, to: 'neg'|'q'|'both', auto, gate}   S pindah dari kata kerja ke DO. auto = peragaan langkah demi langkah
 *             item: [subjek, kata kerja dasar | am/is/are, sisa kalimat, arti]
 *   g-slot    {items: [{t: ['She', '_', 'football'], o: [...], a, why, id}], gate}   blok kata masuk ke lubang yang kosong
 *   g-hidden  {items: [[subjek, kata kerja, sisa]], gate}   melihat DO yang bersembunyi di dalam kata kerja
 *   g-count   {items: [['She do{es} not play{s} football.', perbaikan]], gate}   menghitung S; {..} = S pada kata kerja
 */
(function () {
  'use strict';
  var W = window.TamanWidgets, calm = false;
  try { calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* abaikan */ }

  /* ================= ATURAN ================= */
  // subjek → [kata ganti, arti]
  var SUB = {
    'I': ['I', 'Aku'], 'You': ['you', 'Kamu'], 'We': ['we', 'Kami'], 'They': ['they', 'Mereka'], 'He': ['he', 'Dia (laki-laki)'], 'She': ['she', 'Dia (perempuan)'], 'It': ['it', 'Hewan itu'],
    'My mother': ['she', 'Ibuku'], 'My sister': ['she', 'Kakak perempuanku'], 'Ana': ['she', 'Ana'], 'Mrs Lee': ['she', 'Bu Lee'],
    'My father': ['he', 'Ayahku'], 'My brother': ['he', 'Kakak laki-lakiku'], 'Tom': ['he', 'Tom'], 'Mr Lee': ['he', 'Pak Lee'],
    'The cat': ['it', 'Kucing itu'], 'My dog': ['it', 'Anjingku'], 'The bird': ['it', 'Burung itu'], 'The rabbit': ['it', 'Kelinci itu'],
    'My friends': ['they', 'Teman-temanku'], 'Tom and Ana': ['they', 'Tom dan Ana'], 'The children': ['they', 'Anak-anak itu'], 'My parents': ['they', 'Orang tuaku'],
    'The cats': ['they', 'Kucing-kucing itu'], 'My dogs': ['they', 'Anjing-anjingku'], 'The birds': ['they', 'Burung-burung itu'],
    'My brother and I': ['we', 'Aku dan kakakku'], 'You and I': ['we', 'Kamu dan aku']
  };
  function pron(s) { return SUB[s] ? SUB[s][0] : / and I$/.test(s) ? 'we' : / and /.test(s) ? 'they' : 'it'; }
  function third(s) { return /^(he|she|it)$/.test(pron(s)); }
  function be(s) { var p = pron(s); return p === 'I' ? 'am' : third(s) ? 'is' : 'are'; }
  function isBe(v) { return /^(am|is|are)$/.test(v); }
  // [bagian tetap, bagian S], mis. watch → ['watch', 'es'], study → ['stud', 'ies'], have → ['ha', 's']
  function split(v) {
    if (v === 'have') return ['ha', 's'];
    if (/(s|sh|ch|x|z|o)$/.test(v)) return [v, 'es'];
    if (/[^aeiou]y$/.test(v)) return [v.slice(0, -1), 'ies'];
    return [v, 's'];
  }
  function conj(v) { return split(v).join(''); }
  function red(v) { var p = split(v); return p[0] + '<i class="g-s">' + p[1] + '</i>'; }
  function low(s) { return /^(I|Tom|Ana|Mr|Mrs)\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }
  function up(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function join() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function pos(s, v, r) { return join(s, isBe(v) ? be(s) : third(s) ? conj(v) : v, r) + '.'; }
  function neg(s, v, r) { return (isBe(v) ? join(s, be(s), 'not', r) : join(s, third(s) ? 'does' : 'do', 'not', v, r)) + '.'; }
  function ask(s, v, r) { return (isBe(v) ? join(up(be(s)), low(s), r) : join(third(s) ? 'Does' : 'Do', low(s), v, r)) + '?'; }
  // alasan singkat: siapa subjek itu
  function who(s) { var p = pron(s), n = p === 'I' ? 'I' : up(p); return s === n ? '<b>' + s + '</b>' : '<b>' + s + '</b> = <b>' + p + '</b>'; }
  window.TamanGrammar = { SUB: SUB, pron: pron, third: third, be: be, isBe: isBe, conj: conj, split: split, red: red, low: low, up: up, pos: pos, neg: neg, ask: ask, who: who, tr: function (s) { return SUB[s] ? SUB[s][1] : s; } };

  /* ================= ALAT GAMBAR ================= */
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function btn(html, cls, fn) { var b = el('button', cls, html); b.type = 'button'; b.addEventListener('click', function () { fn(b); }); return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function blok(type, html) { return el('span', 'gk gk-' + type, html); }
  function mid(n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  function shake(n) { n.classList.remove('g-shake'); void n.offsetWidth; n.classList.add('g-shake'); }
  // pindahkan anak-anak stage dengan mulus (posisi lama → posisi baru)
  function flip(stage, change) {
    var kids = Array.prototype.slice.call(stage.children), old = kids.map(function (k) { return k.getBoundingClientRect(); });
    change();
    if (calm) return;
    Array.prototype.forEach.call(stage.children, function (k) {
      var i = kids.indexOf(k), r = k.getBoundingClientRect();
      if (i < 0) { if (k.animate) k.animate([{ transform: 'translateY(26px) scale(.3)', opacity: 0 }, { transform: 'translateY(-8px) scale(1.12)', opacity: 1, offset: .7 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }); return; }
      var dx = old[i].left - r.left, dy = old[i].top - r.top;
      if ((dx || dy) && k.animate) k.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(' + dx / 2 + 'px,' + (dy / 2 - 34) + 'px)', offset: .5 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' });
    });
  }
  // terbangkan salinan sebuah blok dari titik a ke titik b
  function fly(node, a, b, then) {
    if (calm) { then(); return; }
    node.classList.add('g-fly'); document.body.appendChild(node); node.style.left = a[0] + 'px'; node.style.top = a[1] + 'px';
    var dx = b[0] - a[0], dy = b[1] - a[1], h = Math.min(-60, dy / 2 - 60), T = 'translate(-50%,-50%) ';
    if (node.animate) node.animate([{ transform: T + 'scale(1)' }, { transform: T + 'translate(' + dx / 2 + 'px,' + h + 'px) scale(1.5) rotate(-14deg)', offset: .5 }, { transform: T + 'translate(' + dx + 'px,' + dy + 'px) scale(1)' }], { duration: 760, easing: 'ease-in-out', fill: 'forwards' });
    setTimeout(function () { node.remove(); then(); }, 760);
  }
  function wordS() { return el('span', 'g-tile', 'S'); }
  function box(host) { var b = el('div', 'g-box'); host.appendChild(b); return b; }
  function count(i, n) { return '<div class="gf-count">' + (n > 1 ? (i + 1) + ' / ' + n : '') + '</div>'; }

  /* ================= S PINDAH RUMAH ================= */
  W.register('g-move', function (host, p, api) {
    var list = [], i = 0, root = box(host), alive = true;
    (p.items || []).forEach(function (it) { (p.to === 'both' ? ['neg', 'q'] : [p.to || 'neg']).forEach(function (k) { list.push([it, k]); }); });

    function one() {
      if (i >= list.length) { root.innerHTML = '<div class="gf-done">🎉 ' + (p.doneText || 'Hebat! Kamu menguasai perjalanan huruf S!') + '</div>'; if (p.gate) api.done(); return; }
      var it = list[i][0], q = list[i][1] === 'q', s = it[0], v = it[1], r = it[2], B = isBe(v), s3 = third(s), last = q ? ask(s, v, r) : neg(s, v, r);
      root.innerHTML = count(i, list.length) + '<div class="g-goal">' + (q ? '❓ Ubah menjadi <b>pertanyaan</b>' : '➖ Ubah menjadi kalimat <b>tidak</b> (negatif)') + '</div>' + (it[3] ? '<div class="g-id">' + it[3] + '</div>' : '');
      var stage = el('div', 'g-stage'), say = el('div', 'g-say'), row = el('div', 'g-row'); say.setAttribute('aria-live', 'polite');
      var N = { s: blok('subj', s), v: blok(B ? 'be' : 'verb', B ? be(s) : s3 ? red(v) : v), r: blok('rest', r), end: blok('end', '.') };
      stage.appendChild(N.s); stage.appendChild(N.v); if (r) stage.appendChild(N.r); stage.appendChild(N.end);
      root.appendChild(stage); root.appendChild(say); root.appendChild(row);
      function tell(h, bad) { say.className = 'g-say' + (bad ? ' bad' : ''); say.innerHTML = h; }
      function acts() { row.innerHTML = ''; Array.prototype.forEach.call(arguments, function (b) { row.appendChild(b); }); }
      function cap(first, rest) { first.innerHTML = up(first.innerHTML); rest.innerHTML = low(s); }

      // 1. NOT atau ? masuk. BE kuat dan bergerak sendiri; kata kerja lain memanggil DO.
      function enter() {
        row.innerHTML = '';
        flip(stage, function () {
          if (q) N.end.innerHTML = '?'; else N.n = blok('not', 'not');
          if (B) { if (q) { stage.insertBefore(N.v, N.s); cap(N.v, N.s); } else stage.insertBefore(N.n, N.v.nextSibling); return; }
          N.d = blok('do', q ? 'Do' : 'do');
          if (q) { stage.insertBefore(N.d, N.s); N.s.innerHTML = low(s); } else { stage.insertBefore(N.d, N.v); stage.insertBefore(N.n, N.v); }
        });
        api.beep('tap');
      }
      function helperText() { return B ? '<b>' + be(s) + '</b> itu kuat. ' + (q ? 'Ia <b>melompat sendiri</b> ke depan.' : '<b>not</b> langsung berdiri di belakangnya.') + ' Tidak perlu DO.' : (q ? 'Mau bertanya? Pembantu <b>DO</b> keluar dari kata kerja, lalu lompat ke <b>depan</b>.' : '<b>not</b> tidak bisa sendirian. Pembantu <b>DO</b> keluar dari kata kerja untuk menemaninya.'); }
      // 2. S terbang ke DO
      function moveS(then) {
        var from = N.v.querySelector('.g-s'), a = mid(from || N.v); N.v.innerHTML = v; N.v.classList.remove('g-hot');
        fly(wordS(), a, mid(N.d), function () { if (!alive) return; flip(stage, function () { N.d.innerHTML = (q ? 'Do' : 'do') + '<i class="g-s">es</i>'; }); N.d.classList.add('g-pop'); api.beep('good'); then(); });
      }
      function finish() {
        api.speak(last); stage.classList.add('g-ok');
        var why = B ? 'Dengan <b>am, is, are</b> tidak perlu DO.' : s3 ? 'S pindah ke <b>do</b> menjadi <b>does</b>, jadi <b>' + conj(v) + '</b> kembali menjadi <b>' + v + '</b>.' : who(s) + ' tidak memakai S, jadi <b>do</b> tetap <b>do</b>.';
        tell('<span class="g-final">✅ ' + last + '</span>' + why + (q || (B && be(s) === 'am') ? '' : '<br><small>Bentuk pendek: ' + (B ? be(s) + ' not = <b>' + be(s) + 'n’t</b>' : s3 ? 'does not = <b>doesn’t</b>' : 'do not = <b>don’t</b>') + '</small>'));
        var again = btn('🔁 Ulangi', 'btn ghost', function () { one(); }), go = btn(i === list.length - 1 ? 'Selesai ✓' : 'Lanjut ▶', 'btn primary', function () { i++; one(); });
        if (p.auto && i === list.length - 1) acts(again); else acts(again, go);
      }

      if (p.auto) {   // peragaan: anak menekan Lanjut di setiap langkah
        tell('1. Lihat subjeknya: ' + who(s) + '. ' + (B ? 'Pasangannya <b>' + be(s) + '</b>.' : s3 ? 'Kata kerjanya memakai <b>S</b>: <b>' + red(v) + '</b>.' : 'Kata kerjanya <b>tanpa S</b>: <b>' + v + '</b>.'));
        acts(btn('Langkah 2 ▶', 'btn primary', function () {
          enter(); tell('2. ' + helperText());
          acts(btn(B ? 'Hasilnya ▶' : 'Langkah 3 ▶', 'btn primary', function () {
            if (B || !s3) return finish();
            row.innerHTML = ''; tell('3. S cuma boleh ada <b>satu</b>, dan S selalu ikut pembantunya. S pindah: do + S = <b>does</b>.'); moveS(function () { setTimeout(function () { if (alive) finish(); }, calm ? 0 : 900); });
          }));
        }));
        return;
      }

      tell(q ? 'Mau bertanya. Ketuk tanda tanyanya!' : 'Mau bilang "tidak". Ketuk <b>not</b>!');
      acts(btn(q ? '?' : 'not', 'gk gk-not g-big', function () {
        enter(); if (B) { tell(helperText()); setTimeout(function () { if (alive) finish(); }, calm ? 0 : 1100); return; }
        tell(helperText() + '<br><b>Apakah ada S yang harus pindah?</b>');
        acts(btn('Ada', 'btn ghost', function (b) { if (!s3) { shake(b); api.beep('bad'); tell('Lihat subjeknya: ' + who(s) + '. Kata kerjanya <b>' + v + '</b>, tidak ada S di sana.', true); return; } carry(); }),
          btn('Tidak ada', 'btn ghost', function (b) { if (s3) { shake(b); api.beep('bad'); tell('Coba lihat blok hijau: <b>' + red(v) + '</b>. ' + (v === 'have' ? '<b>has</b> = have yang memakai S.' : 'Ada S di ujungnya.'), true); return; } finish(); }));
      }));

      // anak memindahkan S sendiri: geser, atau ketuk S lalu ketuk tempatnya
      function carry() {
        var held = false; row.innerHTML = ''; N.v.classList.add('g-hot'); tell('Betul! <b>Geser S</b> dari blok hijau ke tempat barunya. (Bisa juga: ketuk blok hijau, lalu ketuk tujuannya.)');
        function drop(t) {
          if (t === N.d) { held = false; off(); row.innerHTML = ''; return moveS(finish); }
          if (!t || t === N.v) return;
          shake(t); api.beep('bad'); tell(t === N.n ? '<b>not</b> tidak pernah memakai S. Siapa pembantunya?' : t === N.s ? 'S di sini bukan milik subjek. S milik kata kerja atau pembantunya.' : 'S hanya mau menempel pada kata kerja atau pembantunya.', true);
        }
        function at(x, y) { var t = document.elementFromPoint(x, y); t = t && t.closest ? t.closest('.gk') : null; return t && t.parentNode === stage ? t : null; }
        function down(e) {
          e.preventDefault(); var g = wordS(), x0 = e.clientX, y0 = e.clientY, far = false; g.classList.add('g-fly');
          function mv(ev) { if (!far && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; if (!far) { far = true; document.body.appendChild(g); } g.style.left = ev.clientX + 'px'; g.style.top = ev.clientY + 'px'; g.style.transform = 'translate(-50%,-50%) scale(1.25)'; }
          function end(ev) {
            removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); g.remove();
            if (far && ev.type === 'pointerup') { drop(at(ev.clientX, ev.clientY)); return; }
            held = true; N.v.classList.add('g-held'); tell('S sudah siap. Sekarang ketuk tempat barunya.');
          }
          addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
        }
        function tap(e) { var t = e.target.closest('.gk'); if (held && t && t !== N.v) drop(t); }
        function off() { N.v.removeEventListener('pointerdown', down); stage.removeEventListener('click', tap); N.v.classList.remove('g-held'); }
        N.v.addEventListener('pointerdown', down); stage.addEventListener('click', tap);
      }
    }
    one();
    return { destroy: function () { alive = false; } };
  });

  /* ================= BLOK MASUK LUBANG ================= */
  W.register('g-slot', function (host, p, api) {
    var items = p.items || [], i = 0, root = box(host);
    function one() {
      if (i >= items.length) { root.innerHTML = '<div class="gf-done">🎉 ' + (p.doneText || 'Semua cocok! Great job!') + '</div>'; if (p.gate) api.done(); return; }
      var it = items[i], stage = el('div', 'g-stage'), slot, say = el('div', 'g-say'), row = el('div', 'g-row'), over = false;
      root.innerHTML = count(i, items.length) + (it.id ? '<div class="g-id">' + it.id + '</div>' : ''); say.setAttribute('aria-live', 'polite');
      it.t.forEach(function (w, k) { var n; if (w === '_') { n = slot = blok('slot', '?'); } else n = blok(k === 0 && it.t[0] !== '_' ? 'subj' : /^[.?]$/.test(w) ? 'end' : 'rest', w); stage.appendChild(n); });
      (it.keep ? it.o : shuffle(it.o)).forEach(function (o) {
        row.appendChild(btn(o, 'gk gk-pick', function (b) {
          if (over) return;
          if (o !== it.a) { shake(b); b.disabled = true; api.beep('bad'); say.className = 'g-say bad'; say.innerHTML = '🤔 ' + ((it.no && it.no[o]) || it.hint || it.why); return; }
          over = true; var c = blok('pick', o);
          fly(c, mid(b), mid(slot), function () {
            flip(stage, function () { slot.className = 'gk gk-verb g-pop'; slot.innerHTML = it.show || o; }); api.beep('good'); stage.classList.add('g-ok');
            api.speak(it.t.join(' ').replace('_', o).replace(/ ([.?])/g, '$1')); say.className = 'g-say'; say.innerHTML = '✅ ' + it.why;
            row.innerHTML = ''; row.appendChild(btn(i === items.length - 1 ? 'Selesai ✓' : 'Lanjut ▶', 'btn primary', function () { i++; one(); }));
          });
        }));
      });
      root.appendChild(stage); root.appendChild(say); root.appendChild(row); say.innerHTML = it.ask || p.ask || 'Pilih blok yang cocok untuk lubangnya.';
    }
    one();
  });

  /* ================= DO YANG BERSEMBUNYI ================= */
  W.register('g-hidden', function (host, p, api) {
    var root = box(host), left = (p.items || []).length;
    root.appendChild(el('div', 'g-goal', '🔍 Ketuk setiap kata kerja untuk melihat isi di dalamnya.'));
    (p.items || []).forEach(function (it) {
      var line = el('div', 'g-line'), s3 = third(it[0]), open = false, stage = el('div', 'g-stage small');
      stage.appendChild(blok('subj', it[0]));
      var v = btn(s3 ? red(it[1]) : it[1], 'gk gk-verb g-hot', function () {
        if (open) return; open = true; v.classList.remove('g-hot'); api.beep('tap');
        flip(stage, function () { var d = blok('do', s3 ? 'do<i class="g-s">es</i>' : 'do'); stage.insertBefore(d, v); stage.insertBefore(blok('end', '+'), v); v.innerHTML = it[1]; });
        note.innerHTML = '<b>' + (s3 ? conj(it[1]) : it[1]) + '</b> = ' + (s3 ? 'does' : 'do') + ' + ' + it[1]; note.classList.add('on'); if (--left === 0 && p.gate) api.done();
      });
      stage.appendChild(v); if (it[2]) stage.appendChild(blok('rest', it[2])); line.appendChild(stage); var note = el('div', 'g-note', 'isi = ?'); line.appendChild(note); root.appendChild(line);
    });
  });

  /* ================= HITUNG S ================= */
  W.register('g-count', function (host, p, api) {
    var items = p.items || [], i = 0, root = box(host);
    function one() {
      if (i >= items.length) { root.innerHTML = '<div class="gf-done">🎉 ' + (p.doneText || 'Kamu detektif S yang hebat!') + '</div>'; if (p.gate) api.done(); return; }
      var t = items[i][0], fix = items[i][1], n = (t.match(/\{/g) || []).length, plain = t.replace(/[{}]/g, ''), subj = items[i][2], s3 = third(subj);
      root.innerHTML = count(i, items.length); var s = el('div', 'g-sent', plain), say = el('div', 'g-say', 'Berapa <b>S</b> pada kata kerja dan pembantunya?'), row = el('div', 'g-row'); say.setAttribute('aria-live', 'polite');
      root.appendChild(s); root.appendChild(say); root.appendChild(row);
      [0, 1, 2].forEach(function (k) {
        row.appendChild(btn(String(k), 'gk gk-pick g-big', function (b) {
          if (k !== n) { shake(b); api.beep('bad'); say.className = 'g-say bad'; say.innerHTML = 'Hitung lagi. Lihat <b>do/does</b> dan <b>kata kerjanya</b>. Ingat, <b>has</b> juga memakai S.'; return; }
          api.beep('good'); s.innerHTML = t.replace(/\{/g, '<i class="g-s">').replace(/\}/g, '</i>'); say.className = 'g-say'; say.innerHTML = (n ? 'Ada <b>' + n + '</b>. ' : 'Tidak ada S. ') + 'Subjeknya ' + who(subj) + '. Jadi kalimat ini…'; row.innerHTML = '';
          [['Benar', true], ['Salah', false]].forEach(function (x) {
            row.appendChild(btn((x[1] ? '✔ ' : '✘ ') + x[0], 'btn ghost', function (b2) {
              var rule = s3 ? 'He, she, it: S harus ada tepat <b>satu</b>.' : 'I, you, we, they: <b>tidak memakai S</b>.';
              if (x[1] !== !fix) { shake(b2); api.beep('bad'); say.className = 'g-say bad'; say.innerHTML = rule + ' Coba cocokkan lagi.'; return; }
              api.beep('good'); say.className = 'g-say'; say.innerHTML = '✅ ' + rule + (fix ? '<span class="g-final">' + plain.replace(/^.*$/, '<s>$&</s>') + '<br>' + fix + '</span>' : ''); s.classList.add(fix ? 'no' : 'yes'); api.speak(fix || plain);
              row.innerHTML = ''; row.appendChild(btn(i === items.length - 1 ? 'Selesai ✓' : 'Lanjut ▶', 'btn primary', function () { i++; one(); }));
            }));
          });
        }));
      });
    }
    one();
  });
})();
