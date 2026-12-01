/*
 * WIDGET BAHASA INGGRIS BERSAMA
 * Dipakai oleh halaman bahasan English (english/*.html) dan Mock Ujian.
 * Butuh shared/topic.js (TamanWidgets). Gaya: shared/english.css
 */
(function () {
  'use strict';
  var W = window.TamanWidgets;
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; }
    return b;
  }
  function clean(s) { return String(s).toLowerCase().replace(/[.,!?'"]/g, '').replace(/\s+/g, ' ').trim(); }

  /* ================================================================
     ISI BAGIAN KOSONG (latihan berurutan)
     params: { items: [{ s: 'She ___ to school.', o: [...], a: 'goes', why: '...' }], gate }
     ================================================================ */
  W.register('gap-fill', function (host, p, api) {
    var items = p.items || [], i = 0;
    var box = el('div', 'gf-box');
    host.appendChild(box);
    function render() {
      if (i >= items.length) {
        box.innerHTML = '<div class="gf-done">🎉 Semua benar! Great job!</div>';
        if (p.gate) api.done();
        return;
      }
      var it = items[i];
      box.innerHTML = '<div class="gf-count">' + (i + 1) + ' / ' + items.length + '</div>' +
        '<div class="gf-s">' + it.s.replace('___', '<span class="gf-blank">?</span>') + '</div>';
      var opts = el('div', 'gf-opts');
      var msg = el('div', 'gf-msg');
      (it.keep ? it.o : shuffle(it.o)).forEach(function (o) {
        var b = el('button', 'gf-opt', o);
        b.addEventListener('click', function () {
          if (o === it.a) {
            box.querySelector('.gf-blank').textContent = o;
            box.querySelector('.gf-blank').classList.add('ok');
            msg.className = 'gf-msg good';
            msg.innerHTML = '✅ ' + (it.ok || 'Correct!');
            api.beep('good');
            api.speak(it.s.replace('___', o));
            Array.prototype.forEach.call(opts.children, function (x) { x.disabled = true; });
            setTimeout(function () { i++; render(); }, 1400);
          } else {
            b.classList.add('wrong');
            msg.className = 'gf-msg bad';
            msg.innerHTML = '🤔 ' + (it.why || 'Try again!');
            api.beep('bad');
          }
        });
        opts.appendChild(b);
      });
      box.appendChild(opts);
      box.appendChild(msg);
    }
    render();
  });

  /* ================================================================
     SUSUN KALIMAT (ketuk kata sesuai urutan)
     params: { items: [{ words: [...], a: 'I went to the park.' }], gate }
     ================================================================ */
  W.register('build-sentence', function (host, p, api) {
    var items = p.items || [], i = 0;
    var box = el('div', 'bs-box');
    host.appendChild(box);
    function render() {
      if (i >= items.length) {
        box.innerHTML = '<div class="gf-done">🎉 Kalimatmu sempurna!</div>';
        if (p.gate) api.done();
        return;
      }
      var it = items[i], chosen = [];
      box.innerHTML = '<div class="gf-count">' + (i + 1) + ' / ' + items.length + (it.tip ? ' · ' + it.tip : '') + '</div>';
      var line = el('div', 'bs-line');
      var tray = el('div', 'bs-tray');
      var msg = el('div', 'gf-msg');
      var row = el('div', 'bs-row');
      var check = el('button', 'btn primary', 'Check ✓');
      var reset = el('button', 'btn ghost', '↩️');
      row.appendChild(reset); row.appendChild(check);
      box.appendChild(line); box.appendChild(tray); box.appendChild(row); box.appendChild(msg);
      function draw() {
        line.innerHTML = chosen.length ? '' : '<span class="bs-ph">Ketuk kata di bawah…</span>';
        chosen.forEach(function (w, k) {
          var b = el('button', 'bs-word on', w.t);
          b.addEventListener('click', function () { chosen.splice(k, 1); w.b.hidden = false; draw(); });
          line.appendChild(b);
        });
      }
      shuffle(it.words).forEach(function (w) {
        var b = el('button', 'bs-word', w);
        b.addEventListener('click', function () { chosen.push({ t: w, b: b }); b.hidden = true; api.beep('tap'); draw(); });
        tray.appendChild(b);
      });
      reset.addEventListener('click', function () { chosen.forEach(function (w) { w.b.hidden = false; }); chosen = []; draw(); });
      check.addEventListener('click', function () {
        var got = clean(chosen.map(function (w) { return w.t; }).join(' '));
        var ok = [].concat(it.a).some(function (a) { return clean(a) === got; });
        if (ok) {
          msg.className = 'gf-msg good';
          msg.innerHTML = '✅ ' + [].concat(it.a)[0];
          api.beep('good'); api.speak([].concat(it.a)[0]);
          check.disabled = true;
          setTimeout(function () { i++; render(); }, 1600);
        } else {
          msg.className = 'gf-msg bad';
          msg.innerHTML = '🤔 ' + (it.why || 'Urutannya belum tepat. Coba lagi!');
          api.beep('bad');
        }
      });
      draw();
    }
    render();
  });

  /* ================================================================
     KARTU KATA KERJA (present → past)
     params: { verbs: [['go','went'], ...], gate }
     ================================================================ */
  W.register('verb-cards', function (host, p, api) {
    var verbs = p.verbs || [], seen = 0;
    host.appendChild(el('p', 'sort-help', '👆 Ketuk kartu untuk membaliknya.'));
    var grid = el('div', 'vc-grid');
    host.appendChild(grid);
    verbs.forEach(function (v) {
      var c = el('button', 'vc-card', '<span class="vc-front">' + v[0] + '</span><span class="vc-back">' + v[1] + '</span>');
      c.addEventListener('click', function () {
        if (!c.classList.contains('flip')) { seen++; }
        c.classList.toggle('flip');
        api.speak(c.classList.contains('flip') ? v[1] : v[0]);
        if (p.gate && seen === verbs.length) api.done();
      });
      grid.appendChild(c);
    });
  });

  /* ================================================================
     PEMUTAR LISTENING (contoh di penjelasan)
     params: { text, title, gate }
     ================================================================ */
  W.register('listen-play', function (host, p, api) {
    var box = el('div', 'listen-box');
    var play = el('button', 'btn primary big', '🔊 ' + (p.title || 'Listen'));
    var slow = el('button', 'btn ghost', '🐢 Slower');
    var show = el('button', 'btn ghost', '📝 Show text');
    box.appendChild(play); box.appendChild(slow); box.appendChild(show);
    host.appendChild(box);
    var tr = el('div', 'passage-body transcript-box', p.text);
    tr.hidden = true;
    host.appendChild(tr);
    play.addEventListener('click', function () { api.speak(p.text); if (p.gate) api.done(); });
    slow.addEventListener('click', function () { window.TamanTopic.speak(p.text, 0.65); if (p.gate) api.done(); });
    show.addEventListener('click', function () { tr.hidden = !tr.hidden; });
  });

  /* ================================================================
     CERITA/BACAAN dengan kata yang bisa diketuk (glosarium)
     params: { html, words: { word: 'arti' } }
     ================================================================ */
  W.register('read-tap', function (host, p) {
    var box = el('div', 'passage-body', p.html);
    host.appendChild(box);
    var tip = el('div', 'rt-tip', '👆 Ketuk kata yang <u>bergaris bawah</u> untuk melihat artinya.');
    host.appendChild(tip);
    Array.prototype.forEach.call(box.querySelectorAll('[data-w]'), function (w) {
      w.classList.add('tap-word');
      w.addEventListener('click', function () {
        tip.innerHTML = '📘 <b>' + w.textContent + '</b> = ' + w.getAttribute('data-w');
        window.TamanTopic.speak(w.textContent);
      });
    });
  });
})();
