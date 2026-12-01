/*
 * SCIENCE · UNIT 3 MATERIALS (EASE 1, 8 soal)
 * Widget ilustrasi + bank soal. Dipakai oleh science/materials.html
 * (dan nanti oleh Mock Ujian).
 * Kisi-kisi: 3.1 Materials, substances & particles · 3.2 How solids and liquids behave
 *            3.3 Melting and solidifying · 3.4 Chemical reactions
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

  /* ================================================================
     WIDGET 1: MODEL PARTIKEL (canvas)
     params: { state: 'solid'|'liquid'|'gas', mode: 'buttons'|'slider'|'fixed', gate: true }
     ================================================================ */
  var STATE_INFO = {
    solid: { en: 'SOLID', id: 'padat', water: 'ice 🧊', desc: 'Particles are <b>close together</b> in a <b>fixed pattern</b>. They only <b>vibrate</b> (bergetar di tempat).' },
    liquid: { en: 'LIQUID', id: 'cair', water: 'water 💧', desc: 'Particles are <b>close together</b> but can <b>move past each other</b>, so liquids can <b>flow</b>.' },
    gas: { en: 'GAS', id: 'gas', water: 'steam ♨️', desc: 'Particles are <b>far apart</b> and <b>move quickly in all directions</b>. They fill the whole container.' }
  };

  W.register('particles', function (host, params, api) {
    var mode = params.mode || 'buttons';
    var state = params.state || 'solid';
    var seen = {};

    var wrap = el('div', 'pm-wrap');
    var canvas = el('canvas', 'pm-canvas');
    var info = el('div', 'pm-info');
    wrap.appendChild(canvas);
    wrap.appendChild(info);
    host.appendChild(wrap);

    var controls = el('div', 'pm-controls');
    host.appendChild(controls);
    var buttons = {};
    var slider = null, tempLabel = null;

    if (mode === 'buttons') {
      ['solid', 'liquid', 'gas'].forEach(function (s) {
        var b = el('button', 'pm-btn', STATE_INFO[s].en.charAt(0) + STATE_INFO[s].en.slice(1).toLowerCase() + ' <small>(' + STATE_INFO[s].id + ')</small>');
        b.addEventListener('click', function () { setState(s); api.beep('tap'); });
        buttons[s] = b;
        controls.appendChild(b);
      });
    } else if (mode === 'slider') {
      tempLabel = el('div', 'pm-temp');
      slider = el('input', 'pm-slider');
      slider.type = 'range';
      slider.min = -20; slider.max = 120; slider.step = 1;
      slider.value = state === 'solid' ? -10 : state === 'liquid' ? 25 : 110;
      controls.appendChild(tempLabel);
      controls.appendChild(slider);
      controls.appendChild(el('div', 'pm-scale', '<span>❄️ dingin</span><span>0 °C</span><span>100 °C</span><span>🔥 panas</span>'));
      slider.addEventListener('input', function () { onTemp(); });
    }

    // --- partikel ---
    var CW = 320, CH = 230, R = 10, N = 30;
    var ctx = canvas.getContext('2d');
    function resize() {
      var dpr = window.devicePixelRatio || 1;
      canvas.width = CW * dpr; canvas.height = CH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    var parts = [];
    var cols = 6, gap = 2 * R + 2;
    var x0 = CW / 2 - ((cols - 1) * gap) / 2;
    for (var i = 0; i < N; i++) {
      var c = i % cols, r = Math.floor(i / cols);
      var hx = x0 + c * gap, hy = CH - 14 - R - r * gap;
      parts.push({ hx: hx, hy: hy, x: hx, y: hy, vx: 0, vy: 0, ph: Math.random() * 6.28 });
    }

    function kick(speed) {
      parts.forEach(function (p) {
        var a = Math.random() * Math.PI * 2;
        p.vx = Math.cos(a) * speed; p.vy = Math.sin(a) * speed;
      });
    }

    function setState(s) {
      state = s;
      seen[s] = true;
      if (s === 'liquid') kick(1);
      if (s === 'gas') kick(3.2);
      Object.keys(buttons).forEach(function (k) { buttons[k].classList.toggle('on', k === s); });
      var inf = STATE_INFO[s];
      info.innerHTML = '<div class="pm-state">' + inf.en + ' <span>(' + inf.id + ')</span></div><div class="pm-desc">' + inf.desc + '</div>';
      if (params.gate && seen.solid && seen.liquid && seen.gas) api.done();
    }

    function onTemp() {
      var t = +slider.value;
      var s = t <= 0 ? 'solid' : t < 100 ? 'liquid' : 'gas';
      var change = '';
      if (s !== state) change = state === 'solid' && s === 'liquid' ? ' · 🔥 MELTING!' :
        state === 'liquid' && s === 'solid' ? ' · ❄️ FREEZING / SOLIDIFYING!' :
        state === 'liquid' && s === 'gas' ? ' · ♨️ BOILING!' : state === 'gas' && s === 'liquid' ? ' · 💧 CONDENSING!' : '';
      tempLabel.innerHTML = '🌡️ <b>' + t + ' °C</b> → ' + STATE_INFO[s].water + (change ? '<span class="pm-change">' + change + '</span>' : '');
      if (s !== state) setState(s);
    }

    var t0 = 0, alive = true;
    function frame(t) {
      if (!alive) return;
      if (!host.isConnected) { alive = false; return; }
      requestAnimationFrame(frame);
      if (!canvas.offsetParent) return; // tersembunyi
      t0 = t / 1000;
      var top = state === 'liquid' ? CH * 0.38 : R + 4;
      parts.forEach(function (p) {
        if (state === 'solid') {
          var jx = Math.sin(t0 * 14 + p.ph) * 1.6, jy = Math.cos(t0 * 13 + p.ph) * 1.6;
          p.x += (p.hx + jx - p.x) * 0.12;
          p.y += (p.hy + jy - p.y) * 0.12;
        } else {
          if (state === 'liquid') {
            p.vx += (Math.random() - 0.5) * 0.35;
            p.vy += (Math.random() - 0.5) * 0.35 + 0.06;
            var sp = Math.hypot(p.vx, p.vy);
            if (sp > 1.4) { p.vx *= 1.4 / sp; p.vy *= 1.4 / sp; }
          } else {
            var s2 = Math.hypot(p.vx, p.vy);
            if (s2 < 2.6) { p.vx *= 1.05; p.vy *= 1.05; }
          }
          p.x += p.vx; p.y += p.vy;
          if (p.x < R + 6) { p.x = R + 6; p.vx = Math.abs(p.vx); }
          if (p.x > CW - R - 6) { p.x = CW - R - 6; p.vx = -Math.abs(p.vx); }
          if (p.y > CH - R - 8) { p.y = CH - R - 8; p.vy = -Math.abs(p.vy); }
          if (p.y < top) { p.y += (top - p.y) * 0.2; p.vy = Math.abs(p.vy); }
        }
      });
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, CW, CH);
      // wadah
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#94A3B8';
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath();
      ctx.moveTo(4, 4); ctx.lineTo(4, CH - 4); ctx.lineTo(CW - 4, CH - 4); ctx.lineTo(CW - 4, 4);
      ctx.fill(); ctx.stroke();
      if (state === 'liquid') {
        ctx.fillStyle = 'rgba(56,189,248,0.12)';
        ctx.fillRect(6, CH * 0.38 - R, CW - 12, CH - CH * 0.38 + R - 6);
      }
      parts.forEach(function (p) {
        var g = ctx.createRadialGradient(p.x - 3, p.y - 3, 2, p.x, p.y, R);
        g.addColorStop(0, '#93C5FD'); g.addColorStop(1, '#2563EB');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, Math.PI * 2); ctx.fill();
      });
    }

    if (mode === 'slider') onTemp(); else setState(state);
    if (mode === 'fixed') controls.remove();
    requestAnimationFrame(frame);
    return { destroy: function () { alive = false; } };
  });

  /* ================================================================
     WIDGET 2: SORTIR (ketuk benda → ketuk kotak)
     ================================================================ */
  function sortWidget(host, cfg, api) {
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

  var STATE_ITEMS = [
    { e: '🧊', label: 'ice cube', bin: 'solid', why: 'Ice keeps its own shape → solid.', hint: 'Es batu punya bentuk tetap, tidak bisa dituang.' },
    { e: '🪨', label: 'stone', bin: 'solid', why: 'A stone keeps its shape → solid.', hint: 'Batu bentuknya tetap.' },
    { e: '🥄', label: 'spoon', bin: 'solid', why: 'A spoon keeps its shape → solid.', hint: 'Sendok tidak berubah bentuk walau dipindah wadahnya.' },
    { e: '🥛', label: 'milk', bin: 'liquid', why: 'Milk can be poured and takes the shape of the glass → liquid.', hint: 'Susu bisa dituang dan mengikuti bentuk gelas.' },
    { e: '🍯', label: 'honey', bin: 'liquid', why: 'Honey flows slowly, but it still flows → liquid.', hint: 'Madu mengalir pelan, tapi tetap bisa dituang.' },
    { e: '🧃', label: 'juice', bin: 'liquid', why: 'Juice can be poured → liquid.', hint: 'Jus bisa dituang.' },
    { e: '🎈', label: 'air in a balloon', bin: 'gas', why: 'Air spreads out to fill the balloon → gas.', hint: 'Udara memenuhi seluruh balon dan tidak terlihat.' },
    { e: '♨️', label: 'steam', bin: 'gas', why: 'Steam spreads out into the air → gas.', hint: 'Uap air menyebar ke udara.' },
    { e: '🫧', label: 'bubbles in soda (CO₂)', bin: 'gas', why: 'The bubbles in soda are carbon dioxide gas.', hint: 'Gelembung di soda berisi gas.' }
  ];

  W.register('sort-states', function (host, params, api) {
    var items = STATE_ITEMS;
    if (params.count) items = items.slice().sort(function () { return Math.random() - 0.5; }).slice(0, params.count);
    sortWidget(host, {
      bins: [{ key: 'solid', label: '🧱 Solid<br><small>padat</small>' }, { key: 'liquid', label: '💧 Liquid<br><small>cair</small>' }, { key: 'gas', label: '💨 Gas<br><small>gas</small>' }],
      items: items,
      doneText: 'Semua benda sudah di kotak yang benar!'
    }, api);
  });

  var REACTION_ITEMS = [
    { e: '🎂', label: 'baking a cake', bin: 'new', why: 'The cake cannot change back into flour, eggs and sugar.', hint: 'Bisakah kue kembali menjadi tepung dan telur?' },
    { e: '🪵', label: 'burning wood', bin: 'new', why: 'Burning makes new substances: ash and smoke.', hint: 'Kayu yang terbakar jadi abu dan asap — zat baru!' },
    { e: '🔩', label: 'an iron nail rusting', bin: 'new', why: 'Rust is a new substance.', hint: 'Karat adalah zat baru yang berbeda dari besi.' },
    { e: '🫧', label: 'vinegar + baking soda', bin: 'new', why: 'Bubbles of a new gas are made.', hint: 'Muncul gelembung gas baru — tanda reaksi kimia.' },
    { e: '🍳', label: 'frying an egg', bin: 'new', why: 'A cooked egg cannot become raw again.', hint: 'Telur matang tidak bisa kembali mentah.' },
    { e: '🧊', label: 'ice melting', bin: 'same', why: 'Melted ice is still water. It can freeze again.', hint: 'Es yang mencair tetap air, bisa dibekukan lagi.' },
    { e: '🍫', label: 'chocolate melting', bin: 'same', why: 'Melted chocolate is still chocolate.', hint: 'Cokelat cair tetap cokelat, bisa mengeras lagi.' },
    { e: '🧃', label: 'freezing juice', bin: 'same', why: 'Frozen juice is still juice.', hint: 'Jus beku tetap jus.' },
    { e: '✂️', label: 'cutting paper', bin: 'same', why: 'Cut paper is still paper. Only the shape changed.', hint: 'Kertas yang digunting tetap kertas.' }
  ];

  W.register('sort-reactions', function (host, params, api) {
    var items = REACTION_ITEMS;
    if (params.count) items = items.slice().sort(function () { return Math.random() - 0.5; }).slice(0, params.count);
    sortWidget(host, {
      bins: [{ key: 'new', label: '✨ New substance<br><small>reaksi kimia</small>' }, { key: 'same', label: '🔁 Same substance<br><small>bukan reaksi kimia</small>' }],
      items: items,
      doneText: 'Kamu bisa membedakan reaksi kimia!'
    }, api);
  });

  /* ================================================================
     WIDGET 3: TABEL SIFAT WUJUD ZAT
     params: { highlight: 'shape'|'volume'|'flow'|'squash' }
     ================================================================ */
  W.register('states-table', function (host, params) {
    var rows = [
      ['shape', 'Fixed shape? <small>bentuk tetap</small>', '✅ Yes', '❌ No – takes the shape of the container', '❌ No – fills the whole container'],
      ['volume', 'Fixed volume? <small>volume tetap</small>', '✅ Yes', '✅ Yes', '❌ No – spreads out'],
      ['flow', 'Can it flow / be poured? <small>mengalir</small>', '❌ No', '✅ Yes', '✅ Yes'],
      ['squash', 'Can it be squashed? <small>dimampatkan</small>', '❌ No', '❌ No', '✅ Yes – big spaces between particles']
    ];
    var html = '<div class="st-scroll"><table class="st-table"><thead><tr><th></th><th>🧱 Solid</th><th>💧 Liquid</th><th>💨 Gas</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      html += '<tr class="' + (params.highlight === r[0] ? 'hl' : '') + '"><th>' + r[1] + '</th><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td></tr>';
    });
    html += '</tbody></table></div>';
    host.innerHTML = html;
  });

  /* ================================================================
     WIDGET 4: MENCAIR & MEMBEKU (panaskan / dinginkan)
     params: { item: 'ice'|'chocolate'|'candle', gate: true }
     ================================================================ */
  var MELT_ITEMS = {
    ice: { solid: '🧊', solidName: 'ice', liquid: '💧', liquidName: 'water', point: 'Ice melts at <b>0 °C</b>. Water freezes at <b>0 °C</b>.' },
    chocolate: { solid: '🍫', solidName: 'solid chocolate', liquid: '🟤', liquidName: 'melted chocolate', point: 'Chocolate melts at about <b>35 °C</b> — even in your warm hand!' },
    candle: { solid: '🕯️', solidName: 'candle wax', liquid: '🫗', liquidName: 'melted wax', point: 'Wax melts at about <b>60 °C</b>.' }
  };

  W.register('melt-freeze', function (host, params, api) {
    var keys = params.item ? [params.item] : ['ice', 'chocolate', 'candle'];
    var key = keys[0];
    var st = 'solid', did = {};
    var box = el('div', 'mf-box');
    host.appendChild(box);
    if (keys.length > 1) {
      var pick = el('div', 'mf-pick');
      keys.forEach(function (k) {
        var b = el('button', 'pm-btn', MELT_ITEMS[k].solid + ' ' + k);
        b.addEventListener('click', function () { key = k; st = 'solid'; render(); });
        pick.appendChild(b);
      });
      host.insertBefore(pick, box);
    }
    var btns = el('div', 'mf-btns');
    var heat = el('button', 'btn primary', '🔥 Heat it (panaskan)');
    var cool = el('button', 'btn ghost', '❄️ Cool it (dinginkan)');
    btns.appendChild(heat); btns.appendChild(cool);
    host.appendChild(btns);
    var note = el('p', 'mf-note');
    host.appendChild(note);

    function render(change) {
      var it = MELT_ITEMS[key];
      box.innerHTML =
        '<div class="mf-obj ' + st + '">' + (st === 'solid' ? it.solid : it.liquid) + '</div>' +
        '<div class="mf-name">' + (st === 'solid' ? it.solidName + ' = <b>SOLID</b>' : it.liquidName + ' = <b>LIQUID</b>') + '</div>' +
        (change ? '<div class="mf-change">' + change + '</div>' : '');
      note.innerHTML = it.point + ' <br>Melting and freezing are <b>reversible</b> (bisa dikembalikan) — no new substance is made.';
      heat.disabled = st === 'liquid';
      cool.disabled = st === 'solid';
    }
    heat.addEventListener('click', function () {
      st = 'liquid'; did.melt = true; api.beep('good');
      render('🔥 <b>MELTING</b> (mencair): solid → liquid. Particles get more energy, vibrate faster and break out of their pattern.');
      check();
    });
    cool.addEventListener('click', function () {
      st = 'solid'; did.freeze = true; api.beep('good');
      render('❄️ <b>FREEZING / SOLIDIFYING</b> (membeku): liquid → solid. Particles lose energy and get back into a fixed pattern.');
      check();
    });
    function check() { if (params.gate && did.melt && did.freeze) api.done(); }
    render();
  });

  /* ================================================================
     WIDGET 5: TANDA-TANDA REAKSI KIMIA
     ================================================================ */
  W.register('reaction-signs', function (host) {
    var signs = [
      ['🫧', 'Bubbles / fizzing', 'gelembung gas'],
      ['🎨', 'Colour change', 'warna berubah'],
      ['🔥', 'Heat or light is given out', 'muncul panas/cahaya'],
      ['👃', 'A new smell', 'bau baru'],
      ['🚫↩️', 'Cannot change back', 'tidak bisa kembali']
    ];
    var g = el('div', 'rs-grid');
    signs.forEach(function (s) {
      g.appendChild(el('div', 'rs-card', '<div class="e">' + s[0] + '</div><b>' + s[1] + '</b><small>' + s[2] + '</small>'));
    });
    host.appendChild(el('p', 'rs-title', 'Signs of a chemical reaction (tanda reaksi kimia):'));
    host.appendChild(g);
    host.appendChild(el('p', 'rs-formula', '<b>reactants</b> (bahan awal) ➜ <b>products</b> = <b>new substances</b> ✨'));
  });

  /* ================================================================
     BANK SOAL (English, mengikuti gaya soal Cambridge)
     ================================================================ */
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['science/materials'] = [
    // 3.1 Materials, substances and particles
    {
      id: 'mat-01', type: 'mcq', level: 1,
      q: 'Which of these is a <b>liquid</b>?',
      qId: 'Manakah yang merupakan zat cair?',
      options: ['ice', 'milk', 'steam', 'stone'], answer: 'milk',
      hint: 'Zat cair bisa dituang dan mengikuti bentuk wadahnya.',
      help: { widget: 'sort-states', params: { count: 5 }, caption: 'Sortir benda-benda ini dulu, lalu jawab lagi soalnya.' },
      explain: 'Milk can be poured → liquid. Ice and stone are solids, steam is a gas.'
    },
    {
      id: 'mat-02', type: 'mcq', level: 1,
      q: 'Which state of matter has <b>no fixed shape</b> and <b>spreads out to fill</b> its whole container?',
      qId: 'Wujud zat mana yang tidak punya bentuk tetap dan menyebar memenuhi seluruh wadah?',
      options: ['solid', 'liquid', 'gas'], answer: 'gas', keepOrder: true,
      hint: 'Liquid juga tidak punya bentuk tetap, tapi ia tidak memenuhi seluruh wadah.',
      help: { widget: 'particles', params: { state: 'gas', mode: 'buttons' }, caption: 'Bandingkan liquid dan gas. Mana yang memenuhi seluruh kotak?' },
      explain: 'Gas particles move in all directions, so a gas fills the whole container.'
    },
    {
      id: 'mat-03', type: 'mcq', level: 1,
      q: 'Which of these is a <b>solid</b>?',
      qId: 'Manakah yang merupakan zat padat?',
      options: ['juice', 'air', 'a wooden spoon', 'honey'], answer: 'a wooden spoon',
      hint: 'Zat padat punya bentuk tetap.',
      help: { widget: 'states-table', params: { highlight: 'shape' }, caption: 'Lihat baris "Fixed shape".' },
      explain: 'A wooden spoon keeps its own shape → solid.'
    },
    {
      id: 'mat-04', type: 'mcq', level: 2,
      q: 'Sam pours juice from a tall glass into a wide bowl. What happens to the juice?',
      qId: 'Sam menuang jus dari gelas tinggi ke mangkuk lebar. Apa yang terjadi pada jus?',
      options: ['Its shape changes but its volume stays the same.', 'Its volume changes but its shape stays the same.', 'Both its shape and volume change.', 'Nothing changes.'],
      answer: 'Its shape changes but its volume stays the same.',
      hint: 'Liquid mengikuti bentuk wadah, tapi jumlahnya (volume) tidak bertambah atau berkurang.',
      help: { widget: 'states-table', params: { highlight: 'volume' }, caption: 'Lihat kolom Liquid: bentuk tetap? volume tetap?' },
      explain: 'A liquid takes the shape of its container, but its volume does not change.'
    },
    {
      id: 'mat-05', type: 'mcq', level: 2,
      q: 'Which state of matter can be <b>squashed</b> (compressed) easily?',
      qId: 'Wujud zat mana yang paling mudah dimampatkan (ditekan)?',
      options: ['solid', 'liquid', 'gas'], answer: 'gas', keepOrder: true,
      hint: 'Wujud mana yang partikelnya berjauhan, sehingga ada ruang kosong?',
      help: { widget: 'particles', params: { state: 'gas', mode: 'buttons' }, caption: 'Lihat jarak antar partikel di tiap wujud.' },
      explain: 'Gas particles have big spaces between them, so they can be pushed closer together.'
    },
    // 3.2 Particle model
    {
      id: 'mat-06', type: 'mcq', level: 1,
      q: 'In a <b>solid</b>, the particles are…',
      qId: 'Di dalam zat padat, partikel-partikelnya…',
      options: ['far apart and moving quickly', 'close together and vibrating in fixed positions', 'close together and sliding past each other', 'not moving at all'],
      answer: 'close together and vibrating in fixed positions',
      hint: 'Partikel padat tersusun rapi dan hanya bergetar di tempat.',
      help: { widget: 'particles', params: { state: 'solid', mode: 'buttons' }, caption: 'Perhatikan gerakan partikel pada wujud Solid.' },
      explain: 'Solid particles are close together in a fixed pattern. They vibrate but stay in place.'
    },
    {
      id: 'mat-07', type: 'mcq', level: 2,
      q: 'Why can a liquid be poured?',
      qId: 'Mengapa zat cair bisa dituang?',
      options: ['Its particles are far apart.', 'Its particles can move past each other.', 'Its particles are in a fixed pattern.', 'Its particles are very heavy.'],
      answer: 'Its particles can move past each other.',
      hint: 'Pikirkan bagaimana partikel cair bergerak dibanding partikel padat.',
      help: { widget: 'particles', params: { state: 'liquid', mode: 'buttons' }, caption: 'Lihat bagaimana partikel Liquid bergerak.' },
      explain: 'Liquid particles are close together but can slide past each other, so liquids flow.'
    },
    {
      id: 'mat-08', type: 'mcq', level: 2,
      q: 'Which picture shows the particles in a <b>gas</b>?',
      qId: 'Gambar mana yang menunjukkan partikel dalam gas?',
      visual: '<div class="mini-particles"><div><b>A</b><span class="mp solid"></span></div><div><b>B</b><span class="mp liquid"></span></div><div><b>C</b><span class="mp gas"></span></div></div>',
      options: ['A', 'B', 'C'], answer: 'C', keepOrder: true,
      hint: 'Partikel gas saling berjauhan dan tersebar ke mana-mana.',
      help: { widget: 'particles', params: { state: 'gas', mode: 'buttons' }, caption: 'Bandingkan susunan partikel ketiga wujud.' },
      explain: 'C: the particles are far apart and spread out → gas. A is a solid (neat pattern), B is a liquid (close, no pattern).'
    },
    {
      id: 'mat-09', type: 'short', level: 1,
      q: 'All materials are made of tiny ________ that are too small to see.',
      qId: 'Semua material tersusun dari ________ sangat kecil yang tidak bisa dilihat.',
      answer: ['particles', 'particle'],
      hint: 'Kata kuncinya diawali huruf "p" (partikel).',
      help: { widget: 'particles', params: { state: 'solid', mode: 'buttons' }, caption: 'Bola-bola biru ini disebut apa dalam Bahasa Inggris?' },
      explain: 'Materials are made of particles.'
    },
    // 3.3 Melting and solidifying
    {
      id: 'mat-10', type: 'short', level: 1,
      q: 'When ice changes into water, this is called ________.',
      qId: 'Ketika es berubah menjadi air, proses ini disebut ________.',
      answer: ['melting', 'melt'],
      hint: 'Dalam Bahasa Indonesia: mencair.',
      help: { widget: 'melt-freeze', params: { item: 'ice' }, caption: 'Tekan "Heat it" dan baca nama prosesnya.' },
      explain: 'Solid → liquid = melting.'
    },
    {
      id: 'mat-11', type: 'short', level: 1,
      q: 'When liquid water changes into ice, this is called freezing or ________.',
      qId: 'Ketika air berubah menjadi es, proses ini disebut freezing atau ________.',
      answer: ['solidifying', 'solidification', 'solidify'],
      hint: 'Kata ini berasal dari "solid" (padat).',
      help: { widget: 'melt-freeze', params: { item: 'ice' }, caption: 'Tekan "Heat it" lalu "Cool it". Apa nama prosesnya?' },
      explain: 'Liquid → solid = freezing = solidifying.'
    },
    {
      id: 'mat-12', type: 'mcq', level: 1,
      q: 'At what temperature does pure water <b>freeze</b>?',
      qId: 'Pada suhu berapa air murni membeku?',
      options: ['0 °C', '10 °C', '50 °C', '100 °C'], answer: '0 °C', keepOrder: true,
      hint: 'Ini sama dengan suhu ketika es mulai mencair.',
      help: { widget: 'particles', params: { state: 'liquid', mode: 'slider' }, caption: 'Geser termometer ke bawah. Pada angka berapa air berubah jadi es?' },
      explain: 'Water freezes at 0 °C and ice melts at 0 °C. This is the melting point of ice.'
    },
    {
      id: 'mat-13', type: 'mcq', level: 2,
      q: 'What happens to the particles when a solid is <b>heated</b> and melts?',
      qId: 'Apa yang terjadi pada partikel ketika zat padat dipanaskan dan mencair?',
      options: ['They stop moving.', 'They get smaller.', 'They vibrate more and more until they break out of their fixed pattern.', 'They disappear.'],
      answer: 'They vibrate more and more until they break out of their fixed pattern.',
      hint: 'Panas memberi energi pada partikel.',
      help: { widget: 'particles', params: { state: 'solid', mode: 'slider' }, caption: 'Geser termometer ke atas pelan-pelan dan lihat partikelnya.' },
      explain: 'Heat gives particles more energy. They vibrate faster, break out of the pattern and the solid becomes a liquid.'
    },
    {
      id: 'mat-14', type: 'mcq', level: 2,
      q: 'Mia holds a piece of chocolate in her warm hand. It becomes soft and runny. Which sentence is correct?',
      qId: 'Mia memegang cokelat di tangannya yang hangat. Cokelat menjadi lembek dan cair. Kalimat mana yang benar?',
      options: ['The chocolate is melting. It can become solid again.', 'The chocolate is freezing.', 'A new substance has been made.', 'The chocolate is turning into a gas.'],
      answer: 'The chocolate is melting. It can become solid again.',
      hint: 'Panas dari tangan membuat padat → cair. Apakah bisa dibekukan lagi?',
      help: { widget: 'melt-freeze', params: { item: 'chocolate' }, caption: 'Coba panaskan lalu dinginkan cokelatnya.' },
      explain: 'Melting is a reversible change. When it cools, the chocolate becomes solid again.'
    },
    // 3.4 Chemical reactions
    {
      id: 'mat-15', type: 'mcq', level: 1,
      q: 'Which of these is a <b>chemical reaction</b>?',
      qId: 'Manakah yang merupakan reaksi kimia?',
      options: ['melting butter', 'freezing juice', 'baking a cake', 'cutting paper'], answer: 'baking a cake',
      hint: 'Reaksi kimia menghasilkan zat baru yang tidak bisa kembali seperti semula.',
      help: { widget: 'sort-reactions', params: { count: 5 }, caption: 'Sortir dulu: mana yang menghasilkan zat baru?' },
      explain: 'Baking makes a new substance. The cake cannot turn back into flour, eggs and sugar.'
    },
    {
      id: 'mat-16', type: 'mcq', level: 1,
      q: 'Which of these is a <b>sign</b> that a chemical reaction has happened?',
      qId: 'Manakah tanda bahwa reaksi kimia telah terjadi?',
      options: ['The shape changed.', 'Bubbles of gas were made.', 'It was cut into pieces.', 'It was moved to another place.'],
      answer: 'Bubbles of gas were made.',
      hint: 'Ingat 5 tanda reaksi kimia.',
      help: { widget: 'reaction-signs', params: {}, caption: 'Ini tanda-tanda reaksi kimia.' },
      explain: 'Bubbles (fizzing), colour change, heat or light and a new smell are signs of a chemical reaction.'
    },
    {
      id: 'mat-17', type: 'mcq', level: 2,
      q: 'Vinegar and baking soda are mixed. Lots of bubbles are made. What are the vinegar and baking soda called?',
      qId: 'Cuka dan soda kue dicampur. Banyak gelembung muncul. Cuka dan soda kue disebut apa?',
      options: ['products', 'reactants', 'particles', 'solids'], answer: 'reactants',
      hint: 'Bahan AWAL sebelum reaksi = re…',
      help: { widget: 'reaction-signs', params: {}, caption: 'Lihat rumus di bagian bawah.' },
      explain: 'The substances at the start are reactants. The new substances made are products.'
    },
    {
      id: 'mat-18', type: 'mcq', level: 1,
      q: 'True or false? <i>"When chocolate melts, a new substance is made."</i>',
      qId: 'Benar atau salah? "Ketika cokelat mencair, terbentuk zat baru."',
      options: ['True', 'False'], answer: 'False', keepOrder: true,
      hint: 'Apakah cokelat yang mencair masih cokelat?',
      help: { widget: 'sort-reactions', params: { count: 4 }, caption: 'Coba sortir: mencair termasuk zat baru atau zat sama?' },
      explain: 'Melted chocolate is still chocolate. Melting is a change of state, not a chemical reaction.'
    },
    {
      id: 'mat-19', type: 'mcq', level: 2,
      q: 'Which change <b>cannot</b> be reversed (changed back)?',
      qId: 'Perubahan mana yang TIDAK bisa dikembalikan?',
      options: ['ice melting', 'water freezing', 'wood burning', 'wax melting'], answer: 'wood burning',
      hint: 'Kayu yang terbakar menjadi abu dan asap.',
      help: { widget: 'sort-reactions', params: {}, caption: 'Mana yang membuat zat baru?' },
      explain: 'Burning wood makes new substances (ash, smoke). It is a chemical reaction and cannot be reversed.'
    },
    // Essay / uraian
    {
      id: 'mat-20', type: 'essay', level: 3,
      q: 'Use the <b>particle model</b> to explain the difference between a solid and a liquid.',
      qId: 'Gunakan model partikel untuk menjelaskan perbedaan zat padat dan zat cair.',
      hint: 'Ceritakan: susunan partikel padat, gerakannya, lalu bandingkan dengan partikel cair.',
      help: { widget: 'particles', params: { state: 'solid', mode: 'buttons' }, caption: 'Bandingkan Solid dan Liquid.' },
      model: 'In a solid, the particles are close together in a fixed pattern and they only vibrate. In a liquid, the particles are also close together, but they can move past each other, so a liquid can flow and take the shape of its container.',
      modelId: 'Partikel padat rapat, tersusun teratur, dan hanya bergetar. Partikel cair juga rapat, tetapi bisa bergerak melewati satu sama lain, sehingga zat cair bisa mengalir dan mengikuti bentuk wadah.',
      checklist: ['Solid particles are close together in a fixed pattern', 'Solid particles only vibrate', 'Liquid particles can move past each other', 'So a liquid can flow / take the shape of its container'],
      explain: 'Kunci: fixed pattern + vibrate (solid) vs move past each other + flow (liquid).'
    },
    {
      id: 'mat-21', type: 'essay', level: 3,
      q: 'Ali mixes vinegar and baking soda. It fizzes and makes lots of bubbles. Is this a chemical reaction? Explain your answer.',
      qId: 'Ali mencampur cuka dan soda kue. Campurannya berbuih dan muncul banyak gelembung. Apakah ini reaksi kimia? Jelaskan.',
      hint: 'Jawab "Yes/No", lalu sebutkan tanda yang kamu lihat dan apakah ada zat baru.',
      help: { widget: 'reaction-signs', params: {}, caption: 'Cocokkan dengan tanda-tanda reaksi kimia.' },
      model: 'Yes, it is a chemical reaction. The bubbles show that a new substance (a gas) has been made. It cannot be changed back into vinegar and baking soda.',
      modelId: 'Ya, ini reaksi kimia. Gelembung menunjukkan ada zat baru (gas) yang terbentuk. Campuran itu tidak bisa dikembalikan menjadi cuka dan soda kue.',
      checklist: ['Says "Yes, it is a chemical reaction"', 'Mentions the bubbles / fizzing as a sign', 'Says a new substance (gas) is made', 'Says it cannot be changed back'],
      explain: 'Gelembung = tanda zat baru (gas karbon dioksida).'
    },
    {
      id: 'mat-22', type: 'essay', level: 3,
      q: 'Explain what happens to the particles when liquid water is put in a freezer and turns into ice.',
      qId: 'Jelaskan apa yang terjadi pada partikel ketika air dimasukkan ke freezer dan berubah menjadi es.',
      hint: 'Dingin = energi partikel berkurang. Lalu bagaimana gerakan dan susunannya?',
      help: { widget: 'particles', params: { state: 'liquid', mode: 'slider' }, caption: 'Geser termometer ke bawah 0 °C.' },
      model: 'The water cools down and the particles lose energy. They move more slowly until they stop moving past each other and get into a fixed pattern where they only vibrate. This is called freezing (solidifying).',
      modelId: 'Air mendingin dan partikel kehilangan energi. Gerakannya melambat sampai tidak bisa lagi bergerak melewati satu sama lain, lalu tersusun teratur dan hanya bergetar. Ini disebut membeku (solidifying).',
      checklist: ['The particles lose energy / move more slowly', 'They get into a fixed pattern', 'They only vibrate', 'Names the change: freezing / solidifying'],
      explain: 'Kebalikan dari melting.'
    }
  ];
})();
