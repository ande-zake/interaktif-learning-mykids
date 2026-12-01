/*
 * MESIN HALAMAN BAHASAN (Penjelasan + Latihan)
 * ============================================
 * Dipakai oleh setiap halaman bahasan, mis. science/materials.html.
 * Butuh shared/progress.js dimuat lebih dulu.
 *
 * 1) WIDGET ILUSTRASI  (dipakai di Penjelasan DAN tombol "Lihat Caranya")
 *    TamanWidgets.register('nama', function (el, params, api) {
 *      ...gambar sesuatu di el...;  api.done() bila anak menyelesaikan tugasnya;
 *      return { destroy: function () {} };   // opsional
 *    });
 *    Di HTML: <div data-widget="nama" data-params='{"a":1}' data-gate></div>
 *
 * 2) PENJELASAN BERTAHAP
 *    <div class="steps"> <article class="step" data-title="..."> ... </article> ... </div>
 *    Langkah dengan elemen [data-gate] baru bisa "Lanjut" setelah gate lulus.
 *    Cek kecil:
 *      <div class="check" data-gate>
 *        <p class="check-q">Pertanyaan?</p>
 *        <button class="check-opt" data-correct>Benar</button>
 *        <button class="check-opt" data-hint="Coba lagi: ...">Salah</button>
 *        <p class="check-fb" data-yes="Hebat! ..."></p>
 *      </div>
 *
 * 3) LATIHAN SOAL
 *    TamanTopic.init({ id: 'science/materials', questions: [...], quizLength: 10 });
 *    Soal:
 *      { id, type: 'mcq' | 'short' | 'essay',
 *        q: 'English question (boleh HTML)', qId: 'terjemahan Indonesia',
 *        options: [...]            (mcq; jawaban benar = answer)
 *        answer: 'x' | ['x','y']   (mcq/short; short menerima beberapa jawaban)
 *        hint: 'petunjuk (ID)',
 *        help: { widget: 'nama', params: {...}, caption: 'teks (ID)' },
 *        explain: 'pembahasan (ID)',
 *        model: 'contoh jawaban (EN)', modelId: '...', checklist: ['...']   (essay)
 *        level: 1|2|3 }
 */
(function () {
  'use strict';

  /* ---------------- util ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function norm(s) {
    return String(s).toLowerCase().replace(/<[^>]*>/g, '')
      .replace(/[\u2212\u2013]/g, '-')                 // minus unicode -> -
      .replace(/[\u00a0\u2009\u202f]/g, ' ')           // spasi tipis -> spasi
      .replace(/(\d)[ ,](?=\d{3}\b)/g, '$1')           // 4 725 / 4,725 -> 4725
      .replace(/[.!?]+$/, '').replace(/\s+/g, ' ').trim();
  }
  function stripHtml(s) { return String(s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* ---------------- suara ---------------- */
  var audioCtx = null;
  function beep(type) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var notes = type === 'good' ? [523, 659, 784] : type === 'bad' ? [300, 220] : [600];
      notes.forEach(function (f, i) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        var t = audioCtx.currentTime + i * 0.11;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + 0.22);
      });
    } catch (e) { /* tanpa suara */ }
  }

  function speak(text, rate) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(stripHtml(text));
      u.lang = 'en-GB';
      u.rate = rate || 0.88;
      window.speechSynthesis.speak(u);
    } catch (e) { /* abaikan */ }
  }

  /* ---------------- widget ---------------- */
  var registry = {};
  var TamanWidgets = {
    register: function (name, fn) { registry[name] = fn; },
    mount: function (host, name, params) {
      var fn = registry[name];
      if (!fn) { host.innerHTML = '<p class="muted">(ilustrasi "' + name + '" belum ada)</p>'; return null; }
      host.innerHTML = '';
      host.classList.add('widget');
      var api = {
        done: function () {
          if (host.classList.contains('passed')) return;
          host.classList.add('passed');
          host.dispatchEvent(new CustomEvent('gate-passed', { bubbles: true }));
        },
        speak: speak,
        beep: beep
      };
      return fn(host, params || {}, api) || null;
    }
  };
  /* Widget sortir umum: ketuk kartu → ketuk kotak */
  function sortWidget(host, cfg, api) {
    // cfg: { bins: [{key, label}], items: [{e, label, bin, why, hint}], doneText }
    var items = cfg.items.slice().sort(function () { return Math.random() - 0.5; });
    var selected = null;
    host.appendChild(el('p', 'sort-help', '👆 Ketuk sebuah kartu, lalu ketuk kotak yang benar.'));
    var tray = el('div', 'sort-tray');
    host.appendChild(tray);
    var bins = el('div', 'sort-bins');
    bins.style.gridTemplateColumns = 'repeat(' + cfg.bins.length + ', 1fr)';
    host.appendChild(bins);
    var msg = el('p', 'sort-msg');
    host.appendChild(msg);
    var left = items.length;

    var binEls = {};
    cfg.bins.forEach(function (b) {
      var be = el('button', 'sort-bin', '<div class="bin-title">' + b.label + '</div><div class="bin-items"></div>');
      be.addEventListener('click', function () { place(b.key); });
      binEls[b.key] = be;
      bins.appendChild(be);
    });

    items.forEach(function (it) {
      var card = el('button', 'sort-card', '<span class="e">' + it.e + '</span><span>' + it.label + '</span>');
      card.addEventListener('click', function () {
        if (selected) selected.el.classList.remove('sel');
        selected = { el: card, item: it };
        card.classList.add('sel');
        api.speak(it.label.replace(/\(.*\)/, ''));
      });
      it._el = card;
      tray.appendChild(card);
    });

    function place(key) {
      if (!selected) { msg.className = 'sort-msg'; msg.textContent = 'Pilih kartunya dulu ya 👆'; return; }
      var it = selected.item;
      if (it.bin === key) {
        selected.el.classList.remove('sel');
        binEls[key].querySelector('.bin-items').appendChild(selected.el);
        selected.el.disabled = true;
        selected = null;
        left--;
        msg.className = 'sort-msg good';
        msg.innerHTML = '✅ ' + (it.why || 'Benar!');
        api.beep('good');
        if (left === 0) {
          msg.innerHTML = '🎉 ' + (cfg.doneText || 'Semua benar! Hebat!');
          api.done();
        }
      } else {
        binEls[key].classList.add('shake');
        setTimeout(function () { binEls[key].classList.remove('shake'); }, 400);
        msg.className = 'sort-msg bad';
        msg.innerHTML = '🤔 ' + (it.hint || 'Coba pikirkan lagi!');
        api.beep('bad');
      }
    }
  }
  TamanWidgets.sort = sortWidget;

  window.TamanWidgets = TamanWidgets;

  function mountWidgetsIn(root) {
    $all('[data-widget]', root).forEach(function (w) {
      if (w._mounted) return;
      w._mounted = true;
      var params = {};
      try { params = JSON.parse(w.getAttribute('data-params') || '{}'); } catch (e) { /* abaikan */ }
      TamanWidgets.mount(w, w.getAttribute('data-widget'), params);
    });
  }

  /* ---------------- cek kecil di penjelasan ---------------- */
  function setupChecks(root) {
    $all('.check', root).forEach(function (box) {
      var fb = $('.check-fb', box);
      $all('.check-opt', box).forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (box.classList.contains('passed')) return;
          if (btn.hasAttribute('data-correct')) {
            btn.classList.add('right');
            box.classList.add('passed');
            if (fb) { fb.className = 'check-fb good'; fb.innerHTML = fb.getAttribute('data-yes') || 'Benar! 🎉'; }
            beep('good');
            box.dispatchEvent(new CustomEvent('gate-passed', { bubbles: true }));
          } else {
            btn.classList.add('wrong');
            setTimeout(function () { btn.classList.remove('wrong'); }, 500);
            if (fb) { fb.className = 'check-fb bad'; fb.innerHTML = btn.getAttribute('data-hint') || 'Belum tepat, coba lagi ya! 💪'; }
            beep('bad');
          }
        });
      });
    });
  }

  /* ---------------- langkah penjelasan ---------------- */
  function setupSteps(onFinish) {
    var wrap = $('.steps');
    if (!wrap) return;
    var steps = $all('.step', wrap);
    var cur = 0;

    var dots = el('div', 'step-dots');
    steps.forEach(function (s, i) {
      var d = el('button', 'step-dot', String(i + 1));
      d.title = s.getAttribute('data-title') || '';
      d.addEventListener('click', function () {
        if (i <= maxReached()) go(i);
      });
      dots.appendChild(d);
    });
    wrap.parentNode.insertBefore(dots, wrap);

    var nav = el('div', 'step-nav');
    var prev = el('button', 'btn ghost', '⬅️ Kembali');
    var label = el('span', 'step-label');
    var next = el('button', 'btn primary', 'Lanjut ➡️');
    nav.appendChild(prev); nav.appendChild(label); nav.appendChild(next);
    wrap.parentNode.insertBefore(nav, wrap.nextSibling);

    var reached = 0;
    function maxReached() { return reached; }

    function gatesOk(step) {
      return $all('[data-gate]', step).every(function (g) { return g.classList.contains('passed'); });
    }

    function refresh() {
      var step = steps[cur];
      var ok = gatesOk(step);
      prev.disabled = cur === 0;
      var last = cur === steps.length - 1;
      next.innerHTML = last ? 'Siap Latihan! ✏️' : (ok ? 'Lanjut ➡️' : 'Selesaikan dulu 👆');
      next.disabled = !ok;
      label.textContent = 'Langkah ' + (cur + 1) + ' dari ' + steps.length;
      $all('.step-dot', dots).forEach(function (d, i) {
        d.classList.toggle('active', i === cur);
        d.classList.toggle('done', i < reached || (i === cur && ok));
        d.disabled = i > reached;
      });
    }

    function go(i) {
      cur = Math.max(0, Math.min(steps.length - 1, i));
      reached = Math.max(reached, cur);
      steps.forEach(function (s, j) { s.hidden = j !== cur; });
      mountWidgetsIn(steps[cur]);
      refresh();
    }

    prev.addEventListener('click', function () { beep('tap'); go(cur - 1); scrollTop(); });
    next.addEventListener('click', function () {
      beep('tap');
      if (cur === steps.length - 1) { onFinish(); return; }
      go(cur + 1);
      scrollTop();
    });
    wrap.addEventListener('gate-passed', function () { setTimeout(refresh, 0); });

    setupChecks(wrap);
    go(0);
  }

  function scrollTop() {
    var t = $('.topic-tabs');
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- latihan soal ---------------- */
  function Quiz(host, cfg) {
    var STAR_RULES = [[0.85, 3], [0.6, 2], [0.3, 1]];
    var state;

    function pickQuestions() {
      if (cfg.fixed) return cfg.questions.slice();
      var data = TamanProgress.getData(cfg.id);
      var wrong = (data.wrong || []);
      var bank = cfg.questions;
      var n = Math.min(cfg.quizLength || 10, bank.length);
      var priority = shuffle(bank.filter(function (q) { return wrong.indexOf(q.id) >= 0; }));
      var rest = shuffle(bank.filter(function (q) { return wrong.indexOf(q.id) < 0; }));
      return shuffle(priority.concat(rest).slice(0, n));
    }

    function start() {
      if (state && state.timer) clearInterval(state.timer);
      state = { list: pickQuestions(), idx: 0, results: [], t0: 0, timer: null };
      renderIntro();
    }

    function beginExam() {
      state.t0 = Date.now();
      if (cfg.exam) {
        state.timer = setInterval(function () {
          var t = $('.quiz-timer', host);
          if (t) t.textContent = '⏱️ ' + clock(Date.now() - state.t0);
        }, 1000);
      }
      renderQuestion();
    }

    function clock(ms) {
      var sec = Math.floor(ms / 1000), m = Math.floor(sec / 60);
      return m + ':' + (sec % 60 < 10 ? '0' : '') + (sec % 60);
    }

    function renderIntro() {
      var data = TamanProgress.getData(cfg.id);
      var wrongCount = (data.wrong || []).length;
      host.innerHTML = '';
      var card = el('div', 'quiz-card intro');
      if (cfg.exam) {
        card.innerHTML = cfg.examIntro || '<div class="intro-emoji">🎯</div><h2>Mock Ujian</h2>';
        var goE = el('button', 'btn primary big', 'Mulai Ujian! 🚀');
        goE.addEventListener('click', function () { beep('tap'); beginExam(); });
        card.appendChild(goE);
        host.appendChild(card);
        return;
      }
      card.innerHTML =
        '<div class="intro-emoji">✏️</div>' +
        '<h2>Latihan Soal</h2>' +
        '<p>' + state.list.length + ' soal dalam <b>Bahasa Inggris</b>, seperti ujian asli.</p>' +
        '<ul class="rules">' +
          '<li>🔊 dengarkan soal · 🇮🇩 lihat terjemahan</li>' +
          '<li>💡 Petunjuk → nilai maks ⭐⭐ · 🎬 Lihat Caranya → maks ⭐</li>' +
          '<li>Jawab sendiri tanpa bantuan → ⭐⭐⭐</li>' +
          (wrongCount ? '<li>🔁 ' + wrongCount + ' soal yang pernah salah muncul lagi</li>' : '') +
        '</ul>';
      var go = el('button', 'btn primary big', 'Mulai! 🚀');
      go.addEventListener('click', function () { beep('tap'); beginExam(); });
      card.appendChild(go);
      host.appendChild(card);
    }

    function renderQuestion() {
      var q = state.list[state.idx];
      var r = { id: q.id, points: 0, correct: false, usedHint: false, usedIllus: false, answered: false };
      host.innerHTML = '';

      var bar = el('div', 'quiz-progress');
      bar.innerHTML = '<span style="width:' + Math.round((state.idx / state.list.length) * 100) + '%"></span>';
      host.appendChild(bar);

      var card = el('div', 'quiz-card');
      card.setAttribute('data-qid', q.id);
      var top = el('div', 'quiz-top');
      top.appendChild(el('span', 'quiz-count', (q._section ? q._section + ' · ' : '') + 'Soal ' + (state.idx + 1) + ' / ' + state.list.length));
      if (cfg.exam) top.appendChild(el('span', 'quiz-timer', '⏱️ ' + clock(Date.now() - state.t0)));
      var tools = el('div', 'quiz-tools');
      var bSpeak = el('button', 'icon-btn', '🔊');
      bSpeak.title = 'Bacakan soal';
      bSpeak.addEventListener('click', function () {
        speak(q.q + (q.type === 'mcq' ? '. ' + q.options.join('. ') : ''));
      });
      var bTrans = el('button', 'icon-btn', '🇮🇩');
      bTrans.title = 'Terjemahan';
      tools.appendChild(bSpeak);
      if (!cfg.exam) tools.appendChild(bTrans);
      top.appendChild(tools);
      card.appendChild(top);

      // teks bacaan (reading) dan audio (listening)
      if (q.passage) {
        var pb = el('details', 'passage', '<summary>📖 ' + (q.passageTitle || 'Read the text') + '</summary><div class="passage-body">' + q.passage + '</div>');
        pb.open = true;
        card.appendChild(pb);
      }
      if (q.listen) {
        var lb = el('div', 'listen-box');
        var playB = el('button', 'btn primary big', '🔊 Listen');
        var plays = 0;
        playB.addEventListener('click', function () {
          plays++;
          speak(q.listen, 0.82);
          if (plays >= 2 && cfg.exam) { playB.disabled = true; playB.innerHTML = '🔊 Sudah 2×'; }
        });
        lb.appendChild(playB);
        lb.appendChild(el('span', 'muted', cfg.exam ? 'Dengarkan maksimal 2 kali, seperti ujian asli.' : 'Dengarkan baik-baik. Boleh diulang.'));
        card.appendChild(lb);
      }

      card.appendChild(el('div', 'q-text', q.q));
      var trans = el('div', 'q-trans', '🇮🇩 ' + (q.qId || '(belum ada terjemahan)'));
      trans.hidden = true;
      card.appendChild(trans);
      bTrans.addEventListener('click', function () { trans.hidden = !trans.hidden; bTrans.classList.toggle('on', !trans.hidden); });
      if (q.visual) card.appendChild(el('div', 'q-visual', q.visual));

      var answerArea = el('div', 'answer-area');
      card.appendChild(answerArea);

      // bantuan bertingkat
      var helpRow = el('div', 'help-row');
      var bHint = el('button', 'btn help', '💡 Petunjuk');
      var bIllus = el('button', 'btn help', '🎬 Lihat Caranya');
      bIllus.disabled = true;
      helpRow.appendChild(bHint);
      if (q.help) helpRow.appendChild(bIllus);
      var helpPanel = el('div', 'help-panel');
      helpPanel.hidden = true;
      if ((q.hint || q.help) && !cfg.exam) card.appendChild(helpRow);
      card.appendChild(helpPanel);
      if (!q.hint) bHint.style.display = 'none';
      if (!q.hint && q.help) bIllus.disabled = false;

      bHint.addEventListener('click', function () {
        if (!r.answered) r.usedHint = true;
        bHint.disabled = true;
        bIllus.disabled = false;
        var h = el('div', 'hint-box', '💡 ' + q.hint);
        helpPanel.hidden = false;
        helpPanel.insertBefore(h, helpPanel.firstChild);
        beep('tap');
      });
      bIllus.addEventListener('click', function () { showIllustration(); });

      function showIllustration() {
        if (!q.help || bIllus._shown) return;
        if (!r.answered) r.usedIllus = true;
        bIllus._shown = true;
        bIllus.disabled = true;
        helpPanel.hidden = false;
        var box = el('div', 'illus-box');
        if (q.help.caption) box.appendChild(el('p', 'illus-caption', '🎬 ' + q.help.caption));
        var w = el('div');
        box.appendChild(w);
        helpPanel.appendChild(box);
        TamanWidgets.mount(w, q.help.widget, q.help.params);
        beep('tap');
      }

      var feedback = el('div', 'feedback');
      card.appendChild(feedback);
      var nextBtn = el('button', 'btn primary big', state.idx === state.list.length - 1 ? 'Lihat Hasil 🏆' : 'Soal Berikutnya ➡️');
      nextBtn.hidden = true;
      nextBtn.addEventListener('click', function () {
        beep('tap');
        state.results.push(r);
        state.idx++;
        if (state.idx >= state.list.length) renderResult(); else renderQuestion();
        scrollTop();
      });
      card.appendChild(nextBtn);
      host.appendChild(card);

      function cap() { return r.usedIllus ? 1 : r.usedHint ? 2 : 3; }

      function finish(correct, points, userText) {
        r.answered = true;
        r.correct = correct;
        r.points = points;
        r.user = userText;
        var ans = Array.isArray(q.answer) ? q.answer[0] : q.answer;
        if (cfg.exam) {
          if (q.type !== 'essay') { feedback.className = 'feedback'; feedback.innerHTML = '<span class="muted">✔️ Jawaban tersimpan.</span>'; }
          nextBtn.hidden = false;
          return;
        }
        if (q.type !== 'essay') {
          feedback.className = 'feedback ' + (correct ? 'good' : 'bad');
          feedback.innerHTML = (correct
            ? '<b>✅ Benar! +' + '⭐'.repeat(points) + '</b>'
            : '<b>❌ Belum tepat.</b> Jawaban yang benar: <b>' + ans + '</b>') +
            (q.explain ? '<div class="explain">📝 ' + q.explain + '</div>' : '') +
            (q.listen ? '<details class="transcript"><summary>📝 Transcript</summary>' + q.listen + '</details>' : '');
          beep(correct ? 'good' : 'bad');
        }
        // setelah menjawab, ilustrasi boleh dibuka tanpa mengurangi nilai
        if (q.help && !bIllus._shown) {
          bIllus.disabled = false;
          bIllus.innerHTML = '🎬 Lihat Caranya (gratis)';
        }
        bHint.disabled = true;
        nextBtn.hidden = false;
      }

      /* --- jenis soal --- */
      if (q.type === 'mcq') {
        var opts = q.keepOrder ? q.options.slice() : shuffle(q.options);
        var grid = el('div', 'mcq-grid');
        opts.forEach(function (opt) {
          var b = el('button', 'mcq-opt', opt);
          b.addEventListener('click', function () {
            if (r.answered) return;
            var ok = norm(opt) === norm(q.answer);
            $all('.mcq-opt', grid).forEach(function (x) {
              x.disabled = true;
              if (!cfg.exam && norm(x.innerHTML) === norm(q.answer)) x.classList.add('right');
            });
            if (cfg.exam) b.classList.add('chosen');
            else if (!ok) b.classList.add('wrong');
            finish(ok, ok ? cap() : 0, opt);
          });
          grid.appendChild(b);
        });
        answerArea.appendChild(grid);
      } else if (q.type === 'short') {
        var row = el('div', 'short-row');
        var input = el('input', 'short-input');
        input.type = 'text';
        input.placeholder = 'Type your answer…';
        input.setAttribute('autocapitalize', 'off');
        input.setAttribute('autocomplete', 'off');
        input.setAttribute('spellcheck', 'false');
        var check = el('button', 'btn primary', 'Cek ✓');
        row.appendChild(input); row.appendChild(check);
        answerArea.appendChild(row);
        var accepted = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(norm);
        function submit() {
          if (r.answered) return;
          var v = norm(input.value);
          if (!v) { input.focus(); return; }
          var ok = accepted.indexOf(v) >= 0;
          input.disabled = true; check.disabled = true;
          if (!cfg.exam) input.classList.add(ok ? 'right' : 'wrong');
          finish(ok, ok ? cap() : 0, input.value);
        }
        check.addEventListener('click', submit);
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
      } else if (q.type === 'essay') {
        var ta = el('textarea', 'essay-input');
        ta.rows = 4;
        ta.placeholder = 'Write your answer here (or say it out loud / write on paper)…';
        var done = el('button', 'btn primary', 'Sudah, cek dengan contoh jawaban ✓');
        answerArea.appendChild(ta);
        answerArea.appendChild(done);
        done.addEventListener('click', function () {
          if (done._clicked) return;
          done._clicked = true;
          done.disabled = true; ta.disabled = true;
          var box = el('div', 'model-box');
          box.innerHTML = '<p class="model-title">📘 Contoh jawaban:</p>' +
            '<p class="model-en">' + q.model + '</p>' +
            (q.modelId ? '<p class="model-id">🇮🇩 ' + q.modelId + '</p>' : '') +
            '<p class="model-title">✅ Centang yang ada di jawabanmu:</p>';
          var list = el('div', 'checklist');
          q.checklist.forEach(function (c) {
            var lab = el('label', 'check-item');
            lab.innerHTML = '<input type="checkbox"> <span>' + c + '</span>';
            list.appendChild(lab);
          });
          box.appendChild(list);
          var save = el('button', 'btn primary', 'Simpan nilai');
          save.addEventListener('click', function () {
            var boxes = $all('input', list);
            var checked = boxes.filter(function (b) { return b.checked; }).length;
            var ratio = checked / boxes.length;
            var pts = Math.round(cap() * ratio);
            boxes.forEach(function (b) { b.disabled = true; });
            save.disabled = true;
            feedback.className = 'feedback ' + (ratio >= 0.5 ? 'good' : 'bad');
            if (cfg.exam) feedback.className = 'feedback';
            feedback.innerHTML = '<b>' + checked + ' dari ' + boxes.length + ' poin ada di jawabanmu → ' +
              (pts ? '⭐'.repeat(pts) : '0 ⭐') + '</b>' +
              (q.explain ? '<div class="explain">📝 ' + q.explain + '</div>' : '') +
              '<div class="muted">Minta Ayah/Bunda mengecek juga ya 👨‍👩‍👧</div>';
            beep(ratio >= 0.5 ? 'good' : 'bad');
            finish(ratio >= 0.5, pts, ta.value);
          });
          box.appendChild(save);
          answerArea.appendChild(box);
        });
      }
    }

    function renderResult() {
      if (state.timer) clearInterval(state.timer);
      if (cfg.exam && cfg.onResult) {
        cfg.onResult({ list: state.list, results: state.results, ms: Date.now() - state.t0, restart: start, host: host });
        return;
      }
      var total = state.results.reduce(function (s, r) { return s + r.points; }, 0);
      var max = state.results.length * 3;
      var ratio = max ? total / max : 0;
      var stars = 0;
      for (var i = 0; i < STAR_RULES.length; i++) {
        if (ratio >= STAR_RULES[i][0]) { stars = STAR_RULES[i][1]; break; }
      }
      var correctCount = state.results.filter(function (r) { return r.correct; }).length;

      // simpan: bintang terbaik + daftar soal yang salah
      var data = TamanProgress.getData(cfg.id);
      var wrong = (data.wrong || []).slice();
      state.results.forEach(function (r) {
        var at = wrong.indexOf(r.id);
        if (r.correct && at >= 0) wrong.splice(at, 1);
        if (!r.correct && at < 0) wrong.push(r.id);
      });
      var best = Math.max(TamanProgress.getStars(cfg.id), stars);
      TamanProgress.setData(cfg.id, { wrong: wrong, lastScore: Math.round(ratio * 100) });
      TamanProgress.setStars(cfg.id, best, 3);
      updateHeaderStars();

      host.innerHTML = '';
      var card = el('div', 'quiz-card intro');
      var msg = stars === 3 ? 'Luar biasa! Kamu siap ujian! 🏆' : stars === 2 ? 'Hebat! Sedikit lagi sempurna! 💪' : stars === 1 ? 'Bagus, ayo ulangi penjelasannya! 📖' : 'Jangan menyerah, baca penjelasan lagi ya! 🌱';
      card.innerHTML =
        '<div class="intro-emoji">' + (stars === 3 ? '🏆' : stars >= 1 ? '🎉' : '🌱') + '</div>' +
        '<h2>' + msg + '</h2>' +
        '<div class="result-stars">' + '⭐'.repeat(stars) + '<span class="dim">' + '⭐'.repeat(3 - stars) + '</span></div>' +
        '<p><b>' + correctCount + ' dari ' + state.results.length + '</b> soal benar · skor ' + Math.round(ratio * 100) + '%</p>';

      var review = el('div', 'review');
      state.results.forEach(function (r, i) {
        var q = state.list[i];
        var item = el('div', 'review-item ' + (r.correct ? 'good' : 'bad'));
        var ans = q.type === 'essay' ? '' : ' → <b>' + (Array.isArray(q.answer) ? q.answer[0] : q.answer) + '</b>';
        item.innerHTML = (r.correct ? '✅ ' : '❌ ') + stripHtml(q.q) + ans +
          (r.usedHint || r.usedIllus ? ' <span class="muted">(pakai bantuan)</span>' : '');
        review.appendChild(item);
      });
      card.appendChild(review);

      var actions = el('div', 'result-actions');
      var again = el('button', 'btn primary big', '🔁 Latihan Lagi');
      again.addEventListener('click', function () { beep('tap'); start(); });
      var back = el('button', 'btn ghost big', '📖 Ulang Penjelasan');
      back.addEventListener('click', function () { cfg.showTab('learn'); });
      actions.appendChild(again); actions.appendChild(back);
      card.appendChild(actions);
      host.appendChild(card);
      beep(stars >= 2 ? 'good' : 'tap');
    }

    start();
    return { restart: start };
  }

  /* ---------------- bintang header ---------------- */
  var topicCfg = null;
  function updateHeaderStars() {
    var s = $('#topic-stars');
    if (s && topicCfg) s.textContent = TamanProgress.getStars(topicCfg.id) + ' / 3';
  }

  /* ---------------- init halaman ---------------- */
  window.TamanTopic = {
    Quiz: Quiz,
    speak: speak,
    beep: beep,
    init: function (cfg) {
      topicCfg = cfg;
      var panels = { learn: $('#tab-learn'), practice: $('#tab-practice') };
      var buttons = $all('.topic-tab');
      var quiz = null;

      function showTab(name, quiet) {
        Object.keys(panels).forEach(function (k) { panels[k].hidden = k !== name; });
        buttons.forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === name); });
        if (name === 'practice' && !quiz) quiz = Quiz($('#quiz'), cfg);
        if (!quiet) scrollTop();
      }
      cfg.showTab = showTab;

      buttons.forEach(function (b) {
        b.addEventListener('click', function () { beep('tap'); showTab(b.getAttribute('data-tab')); });
      });

      // kartu kosakata (opsional): cfg.vocab = [['word', 'arti'], ...] → dirender ke #vocab
      var vg = $('#vocab');
      if (vg && cfg.vocab) {
        cfg.vocab.forEach(function (v) {
          var vb = el('button', 'vocab', '<div class="w">🔊 ' + v[0] + '</div><div class="t">' + v[1] + '</div>');
          vb.addEventListener('click', function () { speak(v[0]); });
          vg.appendChild(vb);
        });
      }
      setupSteps(function () { showTab('practice'); });
      updateHeaderStars();
      showTab('learn', true);
    }
  };
})();
