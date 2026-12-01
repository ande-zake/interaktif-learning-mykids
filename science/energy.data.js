/*
 * SCIENCE · UNIT 2 ENERGY (EASE 1, 8 soal)
 * Widget ilustrasi + bank soal. Dipakai oleh science/energy.html (dan nanti Mock Ujian).
 * Kisi-kisi: 2.1 Energy around us · 2.2 Energy transfers · 2.3 Energy changes
 *            2.4 Energy and living things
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
  function shuffle(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }

  var TYPES = {
    light: { e: '✨', en: 'light', id: 'cahaya' },
    heat: { e: '♨️', en: 'heat', id: 'panas' },
    sound: { e: '🔊', en: 'sound', id: 'bunyi' },
    movement: { e: '🏃', en: 'movement', id: 'gerak' },
    stored: { e: '🔋', en: 'stored energy', id: 'energi tersimpan' },
    electricity: { e: '⚡', en: 'electricity', id: 'listrik' }
  };
  function chip(t) { var x = TYPES[t]; return '<span class="en-chip ' + t + '">' + x.e + ' ' + x.en + ' <small>' + x.id + '</small></span>'; }

  /* ================================================================
     WIDGET 1: CARI ENERGI DI SEKITAR KITA
     params: { gate: true }
     ================================================================ */
  var SPOT = [
    { e: '☀️', name: 'the Sun', types: ['light', 'heat'] },
    { e: '🔥', name: 'a campfire', types: ['heat', 'light', 'sound'] },
    { e: '📢', name: 'a loudspeaker', types: ['sound'] },
    { e: '💡', name: 'a lamp', types: ['light', 'heat'] },
    { e: '⚽', name: 'a rolling ball', types: ['movement'] },
    { e: '🍎', name: 'an apple (food)', types: ['stored'] },
    { e: '🔋', name: 'a battery', types: ['stored'] },
    { e: '🏃', name: 'a running child', types: ['movement', 'heat'] }
  ];
  W.register('energy-spot', function (host, params, api) {
    var seen = 0;
    host.appendChild(el('p', 'sort-help', '👆 Ketuk setiap kartu untuk menemukan energinya.'));
    var grid = el('div', 'es-grid');
    host.appendChild(grid);
    SPOT.forEach(function (it) {
      var card = el('button', 'es-card', '<div class="e">' + it.e + '</div><div class="n">' + it.name + '</div><div class="t">❓</div>');
      card.addEventListener('click', function () {
        if (!card.classList.contains('open')) {
          card.classList.add('open');
          card.querySelector('.t').innerHTML = it.types.map(chip).join('');
          seen++;
          api.beep('good');
          if (params.gate && seen === SPOT.length) api.done();
        }
        api.speak(it.name + ': ' + it.types.map(function (t) { return TYPES[t].en; }).join(' and '));
      });
      grid.appendChild(card);
    });
  });

  /* ================================================================
     WIDGET 2: RANTAI PERPINDAHAN ENERGI (alat)
     params: { device: 'torch'|..., gate: true }
     ================================================================ */
  var DEVICES = {
    torch: { e: '🔦', name: 'Torch', chain: [['🔋', 'battery', 'stored'], ['⚡', 'wires', 'electricity'], ['💡', 'bulb', null]], useful: ['light'], waste: ['heat'] },
    radio: { e: '📻', name: 'Radio', chain: [['🔋', 'battery', 'stored'], ['⚡', 'wires', 'electricity'], ['📻', 'speaker', null]], useful: ['sound'], waste: ['heat'] },
    kettle: { e: '🫖', name: 'Kettle', chain: [['🔌', 'plug', 'electricity'], ['🫖', 'kettle', null]], useful: ['heat'], waste: ['sound'] },
    bike: { e: '🚲', name: 'Riding a bike', chain: [['🍞', 'food', 'stored'], ['💪', 'muscles', 'movement'], ['🚲', 'wheels', null]], useful: ['movement'], waste: ['heat', 'sound'] },
    fire: { e: '🪵', name: 'Campfire', chain: [['🪵', 'wood', 'stored'], ['🔥', 'fire', null]], useful: ['heat', 'light'], waste: ['sound'] }
  };
  W.register('energy-chain', function (host, params, api) {
    var keys = params.device ? [params.device] : Object.keys(DEVICES);
    var seen = {};
    var pick = el('div', 'ec-pick');
    if (keys.length > 1) host.appendChild(pick);
    var stage = el('div', 'ec-stage');
    host.appendChild(stage);
    var play = el('button', 'btn primary', '▶️ Switch on / Start');
    var out = el('div', 'ec-out');
    host.appendChild(play);
    host.appendChild(out);
    var cur = keys[0], timer = [];

    keys.forEach(function (k) {
      var b = el('button', 'pm-btn', DEVICES[k].e + ' ' + DEVICES[k].name);
      b.addEventListener('click', function () { select(k); api.beep('tap'); });
      b.setAttribute('data-k', k);
      pick.appendChild(b);
    });

    function select(k) {
      cur = k;
      timer.forEach(clearTimeout); timer = [];
      Array.prototype.forEach.call(pick.children, function (b) { b.classList.toggle('on', b.getAttribute('data-k') === k); });
      var d = DEVICES[k];
      stage.innerHTML = '';
      d.chain.forEach(function (n, i) {
        if (i > 0) stage.appendChild(el('div', 'ec-arrow', '<span></span>➜'));
        stage.appendChild(el('div', 'ec-node', '<div class="e">' + n[0] + '</div><div class="n">' + n[1] + '</div>' + (n[2] ? '<div class="k">' + TYPES[n[2]].e + ' ' + TYPES[n[2]].en + '</div>' : '')));
      });
      out.innerHTML = '';
      play.disabled = false;
    }

    play.addEventListener('click', function () {
      var d = DEVICES[cur];
      play.disabled = true;
      out.innerHTML = '';
      var nodes = stage.querySelectorAll('.ec-node, .ec-arrow');
      Array.prototype.forEach.call(nodes, function (n) { n.classList.remove('lit'); });
      Array.prototype.forEach.call(nodes, function (n, i) {
        timer.push(setTimeout(function () { n.classList.add('lit'); api.beep('tap'); }, i * 450));
      });
      timer.push(setTimeout(function () {
        out.innerHTML =
          '<div class="ec-res good">✅ <b>Useful energy</b> (energi yang berguna): ' + d.useful.map(chip).join(' ') + '</div>' +
          '<div class="ec-res waste">🌫️ <b>Transferred to the surroundings</b> (terbuang ke lingkungan): ' + d.waste.map(chip).join(' ') + '</div>' +
          '<div class="ec-rule">Energy is <b>not made or destroyed</b>. It is <b>transferred</b> (dipindahkan) from one place to another.</div>';
        seen[cur] = true;
        play.disabled = false;
        api.beep('good');
        if (params.gate && Object.keys(seen).length >= 3) api.done();
      }, nodes.length * 450 + 200));
    });

    select(cur);
  });

  /* ================================================================
     WIDGET 3: BOLA MEMANTUL (energi tidak hilang)
     params: { gate: true }
     ================================================================ */
  W.register('bounce', function (host, params, api) {
    var wrap = el('div', 'bo-wrap');
    host.appendChild(wrap);
    var canvas = el('canvas', 'bo-canvas');
    wrap.appendChild(canvas);
    var bars = el('div', 'bo-bars',
      '<div class="bo-row"><span>⚽ Ball (gerak + ketinggian)</span><div class="bo-bar"><i class="ball"></i></div><b class="v1">100%</b></div>' +
      '<div class="bo-row"><span>🌫️ Surroundings (bunyi + panas)</span><div class="bo-bar"><i class="sur"></i></div><b class="v2">0%</b></div>' +
      '<div class="bo-total">Total energy = <b>100%</b> → energy is never lost! 🎉</div>');
    wrap.appendChild(bars);
    var btn = el('button', 'btn primary', '⬇️ Drop the ball');
    host.appendChild(btn);
    var msg = el('p', 'bo-msg', 'Jatuhkan bolanya dan perhatikan tinggi pantulannya.');
    host.appendChild(msg);

    var CW = 320, CH = 240, R = 14, FLOOR = CH - 18, TOP = 26, G = 0.45;
    var ctx = canvas.getContext('2d');
    var dpr = window.devicePixelRatio || 1;
    canvas.width = CW * dpr; canvas.height = CH * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var y = TOP, vy = 0, running = false, glow = 0, texts = [], bounces = 0;
    var E0 = G * (FLOOR - R - TOP);

    function energy() { return G * (FLOOR - R - y) + 0.5 * vy * vy; }

    function draw() {
      ctx.clearRect(0, 0, CW, CH);
      ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, CW, CH);
      // garis tinggi awal
      ctx.setLineDash([4, 4]); ctx.strokeStyle = '#94A3B8'; ctx.beginPath(); ctx.moveTo(20, TOP); ctx.lineTo(CW - 20, TOP); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#64748B'; ctx.font = '12px sans-serif'; ctx.fillText('start height', CW - 90, TOP - 6);
      // lantai + panas
      ctx.fillStyle = 'rgba(249,115,22,' + Math.min(0.6, glow) + ')';
      ctx.fillRect(0, FLOOR - 4, CW, 22);
      ctx.fillStyle = '#94A3B8'; ctx.fillRect(0, FLOOR, CW, 4);
      // bola
      var g = ctx.createRadialGradient(CW / 2 - 4, y - 4, 2, CW / 2, y, R);
      g.addColorStop(0, '#FDE68A'); g.addColorStop(1, '#F97316');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CW / 2, y, R, 0, Math.PI * 2); ctx.fill();
      texts.forEach(function (t) {
        ctx.globalAlpha = Math.max(0, t.a);
        ctx.font = 'bold 15px sans-serif'; ctx.fillStyle = '#7C3AED';
        ctx.fillText(t.s, t.x, t.y);
        ctx.globalAlpha = 1;
      });
      var p = Math.max(0, Math.min(100, Math.round(energy() / E0 * 100)));
      if (!running && bounces === 0) p = 100;
      bars.querySelector('.ball').style.width = p + '%';
      bars.querySelector('.sur').style.width = (100 - p) + '%';
      bars.querySelector('.v1').textContent = p + '%';
      bars.querySelector('.v2').textContent = (100 - p) + '%';
    }

    function step() {
      if (!host.isConnected) return;
      if (running) {
        vy += G; y += vy;
        if (y > FLOOR - R) {
          y = FLOOR - R;
          if (Math.abs(vy) > 1.6) {
            vy = -vy * 0.72; bounces++;
            glow += 0.12;
            texts.push({ s: bounces % 2 ? '🔊 thud!' : '♨️ warm', x: CW / 2 + (bounces % 2 ? 20 : -90), y: FLOOR - 14, a: 1 });
            api.beep('tap');
          } else {
            vy = 0; running = false;
            msg.innerHTML = '🤔 Bolanya berhenti, tapi energinya <b>tidak hilang</b>! Energinya <b>dipindahkan ke lingkungan (surroundings)</b> sebagai <b>bunyi</b> 🔊 dan <b>panas</b> ♨️. Setiap pantulan jadi lebih rendah karena energi bola makin sedikit.';
            btn.disabled = false;
            if (params.gate) api.done();
            api.beep('good');
          }
        }
      }
      texts.forEach(function (t) { t.y -= 0.6; t.a -= 0.012; });
      texts = texts.filter(function (t) { return t.a > 0; });
      draw();
      requestAnimationFrame(step);
    }

    btn.addEventListener('click', function () {
      y = TOP; vy = 0; glow = 0; bounces = 0; texts = []; running = true;
      btn.disabled = true;
      msg.textContent = 'Perhatikan: setiap pantulan lebih rendah dari sebelumnya…';
    });
    draw();
    requestAnimationFrame(step);
  });

  /* ================================================================
     WIDGET 4: SUSUN RANTAI MAKANAN
     params: { chain: 0|1|2, gate: true }
     ================================================================ */
  var CHAINS = [
    [['☀️', 'Sun'], ['🌱', 'grass'], ['🐇', 'rabbit'], ['🦊', 'fox']],
    [['☀️', 'Sun'], ['🌽', 'corn'], ['🐔', 'chicken'], ['🧒', 'human']],
    [['☀️', 'Sun'], ['🥬', 'leaves'], ['🐛', 'caterpillar'], ['🐦', 'bird']]
  ];
  W.register('food-chain', function (host, params, api) {
    var ci = params.chain != null ? params.chain : 0;
    host.appendChild(el('p', 'sort-help', '👆 Ketuk kartu sesuai urutan perpindahan energi, dimulai dari sumber energinya.'));
    var tray = el('div', 'fc-tray');
    var built = el('div', 'fc-built');
    var msg = el('p', 'sort-msg');
    var again = el('button', 'btn ghost', '🔁 Rantai makanan lain');
    host.appendChild(built); host.appendChild(tray); host.appendChild(msg); host.appendChild(again);
    again.hidden = true;
    var next = 0, chain;

    function start() {
      chain = CHAINS[ci % CHAINS.length];
      next = 0;
      built.innerHTML = '<span class="fc-empty">…</span>';
      tray.innerHTML = '';
      msg.textContent = ''; msg.className = 'sort-msg';
      again.hidden = true;
      shuffle(chain).forEach(function (c) {
        var b = el('button', 'sort-card', '<span class="e">' + c[0] + '</span><span>' + c[1] + '</span>');
        b.addEventListener('click', function () { tap(c, b); });
        tray.appendChild(b);
      });
    }
    function tap(c, b) {
      if (c === chain[next]) {
        if (next === 0) built.innerHTML = '';
        else built.appendChild(el('span', 'fc-arrow', '➜'));
        built.appendChild(el('span', 'fc-item', '<span class="e">' + c[0] + '</span>' + c[1]));
        b.remove();
        next++;
        api.beep('good');
        if (next === chain.length) {
          msg.className = 'sort-msg good';
          msg.innerHTML = '🎉 Energi berpindah dari <b>Sun</b> → <b>plant</b> → <b>animals</b>. Tanda panah ➜ artinya "energi berpindah ke" / "dimakan oleh".';
          again.hidden = false;
          api.done();
        } else {
          msg.className = 'sort-msg good';
          msg.innerHTML = next === 1 ? '✅ Semua energi makhluk hidup berasal dari <b>Matahari</b>!' : '✅ ' + chain[next - 1][1] + ' gets energy from ' + chain[next - 2][1] + '.';
        }
      } else {
        b.classList.add('shake'); setTimeout(function () { b.classList.remove('shake'); }, 400);
        msg.className = 'sort-msg bad';
        msg.innerHTML = next === 0 ? '🤔 Dari mana semua energi berasal? Sesuatu yang bersinar di langit…' : '🤔 Siapa yang memakan <b>' + chain[next - 1][1] + '</b>?';
        api.beep('bad');
      }
    }
    again.addEventListener('click', function () { ci++; start(); });
    start();
  });

  /* ================================================================
     WIDGET 5: HASIL PERCOBAAN (tabel + diagram batang)
     ================================================================ */
  var RESULTS = [[50, 30], [100, 60], [150, 90]];
  function resultsHTML() {
    var h = '<div class="rt"><div class="rt-q">🔬 Question: <i>Does a ball bounce higher if it is dropped from higher?</i></div>' +
      '<table class="rt-table"><thead><tr><th>Drop height (cm)</th><th>Bounce height (cm)</th></tr></thead><tbody>';
    RESULTS.forEach(function (r) { h += '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; });
    h += '</tbody></table><div class="rt-bars">';
    RESULTS.forEach(function (r) {
      h += '<div class="rt-bar"><div class="rt-col drop" style="height:' + r[0] * 0.8 + 'px"><span>' + r[0] + '</span></div><div class="rt-col bounce" style="height:' + r[1] * 0.8 + 'px"><span>' + r[1] + '</span></div></div>';
    });
    h += '</div><div class="rt-legend"><span class="drop"></span> drop height <span class="bounce"></span> bounce height</div></div>';
    return h;
  }
  W.register('results', function (host) { host.innerHTML = resultsHTML(); });

  /* ================================================================
     BANK SOAL
     ================================================================ */
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['science/energy'] = [
    // 2.1 Energy around us
    {
      id: 'en-01', type: 'mcq', level: 1,
      q: 'Which sentence about energy is correct?',
      qId: 'Kalimat mana tentang energi yang benar?',
      options: ['Energy is needed for anything to move or happen.', 'Only living things have energy.', 'Energy can only be found in batteries.', 'Light and sound do not have energy.'],
      answer: 'Energy is needed for anything to move or happen.',
      hint: 'Tanpa energi, tidak ada yang bisa bergerak atau terjadi.',
      help: { widget: 'energy-spot', params: {}, caption: 'Ketuk kartu-kartu ini: energi ada di mana-mana!' },
      explain: 'Energy is in all matter and in light, sound and heat. Nothing can move or happen without energy.'
    },
    {
      id: 'en-02', type: 'mcq', level: 1,
      q: 'You hit a drum. Energy is transferred from the drum to your ears as…',
      qId: 'Kamu memukul drum. Energi dipindahkan dari drum ke telingamu sebagai…',
      options: ['sound', 'light', 'stored energy', 'electricity'], answer: 'sound',
      hint: 'Apa yang kamu dengar?',
      help: { widget: 'energy-spot', params: {}, caption: 'Lihat kartu loudspeaker.' },
      explain: 'We hear sound. Sound is a way energy travels.'
    },
    {
      id: 'en-03', type: 'mcq', level: 1,
      q: 'Which <b>two</b> kinds of energy come from a campfire that we can see and feel?',
      qId: 'Dua jenis energi apa dari api unggun yang bisa kita lihat dan rasakan?',
      options: ['heat and light', 'sound and electricity', 'movement and electricity', 'stored energy and sound'], answer: 'heat and light',
      hint: 'Api terlihat terang dan terasa hangat.',
      help: { widget: 'energy-spot', params: {}, caption: 'Ketuk kartu campfire.' },
      explain: 'A fire gives out heat (we feel it) and light (we see it).'
    },
    {
      id: 'en-04', type: 'mcq', level: 1,
      q: 'Which of these has <b>stored energy</b>?',
      qId: 'Manakah yang memiliki energi tersimpan?',
      options: ['a battery', 'a shadow', 'a sound', 'a beam of light'], answer: 'a battery',
      hint: 'Energinya belum dipakai, masih "disimpan" di dalamnya.',
      help: { widget: 'energy-spot', params: {}, caption: 'Cari kartu dengan "stored energy".' },
      explain: 'Batteries and food have stored energy.'
    },
    // 2.2 Energy transfers
    {
      id: 'en-05', type: 'short', level: 1,
      q: 'Energy cannot be made or destroyed. It can only be ________ from one place to another.',
      qId: 'Energi tidak bisa dibuat atau dimusnahkan. Energi hanya bisa ________ dari satu tempat ke tempat lain.',
      answer: ['transferred', 'transfer', 'moved'],
      hint: 'Kata kerja Inggris untuk "dipindahkan", diawali "trans…".',
      help: { widget: 'energy-chain', params: { device: 'torch' }, caption: 'Tekan Start dan baca kalimat di bawahnya.' },
      explain: 'Energy is transferred. It is never made, used up or destroyed.'
    },
    {
      id: 'en-06', type: 'mcq', level: 2,
      q: 'True or false? <i>"When a toy car stops moving, its energy is destroyed."</i>',
      qId: 'Benar atau salah? "Ketika mobil mainan berhenti, energinya dimusnahkan."',
      options: ['True', 'False'], answer: 'False', keepOrder: true,
      hint: 'Energi tidak pernah hilang. Ke mana perginya?',
      help: { widget: 'bounce', params: {}, caption: 'Jatuhkan bolanya. Apakah energinya hilang?' },
      explain: 'The energy is not destroyed. It is transferred to the surroundings as heat and sound.'
    },
    {
      id: 'en-07', type: 'mcq', level: 1,
      q: 'A torch is switched on. Where does the energy come from?',
      qId: 'Senter dinyalakan. Dari mana energinya berasal?',
      options: ['the battery', 'the light', 'the air', 'your eyes'], answer: 'the battery',
      hint: 'Apa yang ada di dalam senter?',
      help: { widget: 'energy-chain', params: { device: 'torch' }, caption: 'Tekan Start dan lihat urutannya.' },
      explain: 'The battery has stored energy. It is transferred by electricity to the bulb.'
    },
    {
      id: 'en-08', type: 'mcq', level: 2,
      q: 'In a radio, energy is transferred from the battery to the speaker. What is the <b>useful</b> energy?',
      qId: 'Di radio, energi dipindahkan dari baterai ke pengeras suara. Energi apa yang BERGUNA?',
      options: ['sound', 'heat', 'light', 'movement of the radio'], answer: 'sound',
      hint: 'Untuk apa kita memakai radio?',
      help: { widget: 'energy-chain', params: { device: 'radio' }, caption: 'Tekan Start.' },
      explain: 'We want sound from a radio. Some heat is also transferred to the surroundings.'
    },
    // 2.3 Energy changes (energi ke lingkungan)
    {
      id: 'en-09', type: 'mcq', level: 2,
      q: 'A lamp is switched on. After a while the bulb feels hot. What happened to some of the energy?',
      qId: 'Lampu dinyalakan. Setelah beberapa saat bohlamnya terasa panas. Apa yang terjadi pada sebagian energinya?',
      options: ['It was transferred to the surroundings as heat.', 'It was destroyed.', 'It was turned into sound.', 'It went back into the plug.'],
      answer: 'It was transferred to the surroundings as heat.',
      hint: 'Tidak semua energi menjadi cahaya.',
      help: { widget: 'energy-chain', params: { device: 'torch' }, caption: 'Lihat bagian "Transferred to the surroundings".' },
      explain: 'Not all the energy becomes light. Some is transferred to the surroundings as heat.'
    },
    {
      id: 'en-10', type: 'mcq', level: 1,
      q: 'You rub your hands together quickly. They feel warm. Energy from movement is transferred as…',
      qId: 'Kamu menggosok kedua tangan dengan cepat. Tangan terasa hangat. Energi gerak dipindahkan sebagai…',
      options: ['heat', 'light', 'stored energy', 'electricity'], answer: 'heat',
      hint: 'Tangan terasa hangat.',
      help: { widget: 'energy-chain', params: { device: 'bike' }, caption: 'Saat bergerak, tubuh juga menjadi hangat.' },
      explain: 'Rubbing (friction) transfers energy as heat.'
    },
    {
      id: 'en-11', type: 'mcq', level: 2,
      q: 'A ball is dropped. Each bounce is <b>lower</b> than the one before. Why?',
      qId: 'Sebuah bola dijatuhkan. Setiap pantulan lebih rendah dari sebelumnya. Mengapa?',
      options: ['Some energy is transferred to the surroundings as sound and heat.', 'The energy is used up and destroyed.', 'The ball gets heavier.', 'The floor makes new energy.'],
      answer: 'Some energy is transferred to the surroundings as sound and heat.',
      hint: 'Apa yang kamu dengar setiap bola memantul?',
      help: { widget: 'bounce', params: {}, caption: 'Jatuhkan bolanya dan lihat diagram energinya.' },
      explain: 'At every bounce some energy goes to the surroundings as sound and heat, so the ball has less energy.'
    },
    {
      id: 'en-12', type: 'mcq', level: 2,
      q: 'A kettle boils water. Which energy is <b>not useful</b> and goes to the surroundings?',
      qId: 'Ketel mendidihkan air. Energi mana yang TIDAK berguna dan terbuang ke lingkungan?',
      options: ['the sound of the kettle', 'the heat that boils the water', 'the electricity from the plug', 'the stored energy in the water'],
      answer: 'the sound of the kettle',
      hint: 'Kita memakai ketel untuk memanaskan air, bukan untuk…',
      help: { widget: 'energy-chain', params: { device: 'kettle' }, caption: 'Tekan Start.' },
      explain: 'The useful energy is heat for the water. The noise (sound) is transferred to the surroundings.'
    },
    // Investigasi (2.2: membuat kesimpulan)
    {
      id: 'en-13', type: 'mcq', level: 2,
      q: 'Look at the results. What is the best <b>conclusion</b>?',
      qId: 'Lihat hasil percobaan. Apa kesimpulan yang paling tepat?',
      visual: resultsHTML(),
      options: ['The higher the drop height, the higher the bounce.', 'The ball always bounces 30 cm.', 'The higher the drop height, the lower the bounce.', 'Drop height does not change the bounce.'],
      answer: 'The higher the drop height, the higher the bounce.',
      hint: 'Saat angka di kolom kiri naik, apa yang terjadi pada kolom kanan?',
      help: { widget: 'results', params: {}, caption: 'Bandingkan batang oranye dan biru.' },
      explain: 'When the drop height goes up, the bounce height goes up too. A conclusion answers the question of the investigation.'
    },
    {
      id: 'en-14', type: 'mcq', level: 3,
      q: 'Use the same results. Predict the bounce height if the ball is dropped from <b>200 cm</b>.',
      qId: 'Gunakan hasil yang sama. Perkirakan tinggi pantulan jika bola dijatuhkan dari 200 cm.',
      visual: resultsHTML(),
      options: ['about 120 cm', 'about 30 cm', 'about 90 cm', 'about 300 cm'], answer: 'about 120 cm', keepOrder: true,
      hint: 'Setiap tinggi jatuh naik 50 cm, pantulan naik 30 cm. 150 → 90, jadi 200 → …',
      help: { widget: 'results', params: {}, caption: 'Lihat polanya: +50 cm jatuh = +30 cm pantulan.' },
      explain: '50→30, 100→60, 150→90, so 200→120. The pattern goes up by 30 each time.'
    },
    // 2.4 Energy and living things
    {
      id: 'en-15', type: 'mcq', level: 1,
      q: 'Where do <b>plants</b> get their energy from?',
      qId: 'Dari mana tumbuhan mendapatkan energi?',
      options: ['the Sun (sunlight)', 'eating animals', 'the soil only', 'the wind'], answer: 'the Sun (sunlight)',
      hint: 'Rantai makanan selalu dimulai dari…',
      help: { widget: 'food-chain', params: { chain: 0 }, caption: 'Susun rantai makanannya.' },
      explain: 'Plants use energy from sunlight to make their own food.'
    },
    {
      id: 'en-16', type: 'mcq', level: 1,
      q: 'Where do <b>animals</b> get their energy from?',
      qId: 'Dari mana hewan mendapatkan energi?',
      options: ['by eating plants or other animals', 'from sunlight on their skin', 'from the air', 'from sleeping'], answer: 'by eating plants or other animals',
      hint: 'Kelinci makan rumput, rubah makan kelinci.',
      help: { widget: 'food-chain', params: { chain: 0 }, caption: 'Susun rantai makanannya.' },
      explain: 'Animals cannot make their own food. They get energy by eating plants or other animals.'
    },
    {
      id: 'en-17', type: 'short', level: 1,
      q: 'Look at this food chain: grass → rabbit → fox. The rabbit gets its energy by eating ________.',
      qId: 'Perhatikan rantai makanan ini: rumput → kelinci → rubah. Kelinci mendapat energi dengan memakan ________.',
      answer: ['grass', 'the grass'],
      hint: 'Lihat apa yang ada sebelum kelinci.',
      help: { widget: 'food-chain', params: { chain: 0 }, caption: 'Susun rantainya.' },
      explain: 'The arrow shows energy passing from the grass to the rabbit.'
    },
    {
      id: 'en-18', type: 'mcq', level: 1,
      q: 'Why do living things need energy?',
      qId: 'Mengapa makhluk hidup membutuhkan energi?',
      options: ['to grow, move and stay healthy', 'to make them heavier', 'to change their colour', 'they do not need energy'], answer: 'to grow, move and stay healthy',
      hint: 'Apa yang terjadi jika kamu tidak makan?',
      help: { widget: 'food-chain', params: { chain: 1 }, caption: 'Makanan memberi energi.' },
      explain: 'Plants and animals need energy to grow, live and be healthy.'
    },
    {
      id: 'en-19', type: 'mcq', level: 2,
      q: 'In a food chain, what does the <b>arrow (→)</b> show?',
      qId: 'Dalam rantai makanan, apa arti tanda panah (→)?',
      options: ['the direction energy moves (is eaten by)', 'which animal is bigger', 'which animal runs faster', 'where the animal lives'],
      answer: 'the direction energy moves (is eaten by)',
      hint: 'Panah menunjuk dari yang dimakan ke yang memakan.',
      help: { widget: 'food-chain', params: { chain: 2 }, caption: 'Baca keterangan setelah rantai selesai.' },
      explain: 'The arrow shows energy passing from the food to the animal that eats it.'
    },
    {
      id: 'en-20', type: 'mcq', level: 2,
      q: 'Which food chain is written <b>correctly</b>?',
      qId: 'Rantai makanan mana yang ditulis dengan benar?',
      options: ['Sun → grass → rabbit → fox', 'fox → rabbit → grass → Sun', 'rabbit → Sun → fox → grass', 'grass → fox → rabbit → Sun'],
      answer: 'Sun → grass → rabbit → fox',
      hint: 'Mulai dari sumber energi, lalu tumbuhan.',
      help: { widget: 'food-chain', params: { chain: 0 }, caption: 'Susun rantai makanannya.' },
      explain: 'A food chain starts with the Sun, then a plant, then the animals that eat it.'
    },
    // Uraian
    {
      id: 'en-21', type: 'essay', level: 3,
      q: 'A torch is switched on. Describe how energy is transferred.',
      qId: 'Senter dinyalakan. Jelaskan bagaimana energi dipindahkan.',
      hint: 'Mulai dari baterai, lalu ke mana energinya pergi?',
      help: { widget: 'energy-chain', params: { device: 'torch' }, caption: 'Tekan Start.' },
      model: 'The battery has stored energy. It is transferred by electricity through the wires to the bulb. The bulb gives out light, which is useful. Some energy is transferred to the surroundings as heat.',
      modelId: 'Baterai punya energi tersimpan. Energi dipindahkan oleh listrik melalui kabel ke bohlam. Bohlam memancarkan cahaya (berguna). Sebagian energi dipindahkan ke lingkungan sebagai panas.',
      checklist: ['The battery has stored energy', 'Energy is transferred by electricity', 'The bulb gives out light (useful)', 'Some energy goes to the surroundings as heat'],
      explain: 'battery → electricity → bulb → light + heat.'
    },
    {
      id: 'en-22', type: 'essay', level: 3,
      q: 'Explain why a bouncing ball bounces a little lower each time.',
      qId: 'Jelaskan mengapa bola yang memantul semakin rendah setiap kali memantul.',
      hint: 'Energi tidak hilang. Ke mana perginya?',
      help: { widget: 'bounce', params: {}, caption: 'Jatuhkan bolanya.' },
      model: 'Each time the ball hits the floor, some of its energy is transferred to the surroundings as sound and heat. The energy is not destroyed, but the ball has less energy, so it cannot bounce as high.',
      modelId: 'Setiap kali bola mengenai lantai, sebagian energinya dipindahkan ke lingkungan sebagai bunyi dan panas. Energinya tidak musnah, tapi energi bola berkurang sehingga pantulannya lebih rendah.',
      checklist: ['Energy is transferred to the surroundings', 'as sound', 'as heat', 'The energy is not destroyed / the ball has less energy'],
      explain: 'Kata kunci: transferred, surroundings, sound, heat.'
    },
    {
      id: 'en-23', type: 'essay', level: 3,
      q: 'Look at the food chain: Sun → grass → rabbit → fox. Explain how the fox gets its energy from the Sun.',
      qId: 'Perhatikan rantai makanan: Matahari → rumput → kelinci → rubah. Jelaskan bagaimana rubah mendapat energi dari Matahari.',
      hint: 'Ikuti panahnya satu per satu.',
      help: { widget: 'food-chain', params: { chain: 0 }, caption: 'Susun rantainya.' },
      model: 'The grass uses energy from sunlight to grow. The rabbit eats the grass and gets its energy. The fox eats the rabbit, so the energy from the Sun is passed along the food chain to the fox.',
      modelId: 'Rumput memakai energi dari sinar matahari untuk tumbuh. Kelinci memakan rumput dan mendapat energinya. Rubah memakan kelinci, sehingga energi dari Matahari berpindah sepanjang rantai makanan sampai ke rubah.',
      checklist: ['The grass gets energy from sunlight', 'The rabbit eats the grass', 'The fox eats the rabbit', 'Energy is passed along the food chain'],
      explain: 'Energi berpindah mengikuti arah panah.'
    }
  ];
})();
