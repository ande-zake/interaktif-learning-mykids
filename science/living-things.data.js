/*
 * SCIENCE · UNIT 1 LIVING THINGS (EASE 1, 9 soal)
 * Widget ilustrasi + bank soal. Dipakai oleh science/living-things.html (dan nanti Mock Ujian).
 * Kisi-kisi: 1.1 Bones and skeletons · 1.2 Why we need a skeleton · 1.3 Skeletons and movement
 *            1.4 Different kinds of skeletons · 1.5 Medicines and infectious diseases
 */
(function () {
  'use strict';
  var W = window.TamanWidgets;
  var SVGNS = 'http://www.w3.org/2000/svg';

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function svg(tag, attrs, parent) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function shuffle(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }

  /* ================================================================
     WIDGET 1: KERANGKA MANUSIA (ketuk tulang)
     params: { mode: 'game' | 'explore', highlight: 'skull', gate: true }
     ================================================================ */
  var BONES = {
    skull: { en: 'skull', id: 'tengkorak', job: 'protects the <b>brain</b>', label: [200, 30], point: [134, 30] },
    jaw: { en: 'jaw', id: 'rahang', job: 'moves when we <b>eat and talk</b>', label: [200, 84], point: [128, 84] },
    ribcage: { en: 'ribcage', id: 'tulang rusuk', job: 'protects the <b>heart and lungs</b>', label: [200, 125], point: [142, 125] },
    arm: { en: 'arm bones', id: 'tulang lengan', job: 'help us <b>lift, hold and throw</b>', label: [200, 170], point: [172, 170] },
    spine: { en: 'spine (backbone)', id: 'tulang belakang', job: '<b>holds the body up</b> and protects the spinal cord', label: [200, 215], point: [115, 215] },
    hip: { en: 'hip bones', id: 'tulang panggul', job: '<b>joins the legs</b> to the body and supports it', label: [200, 252], point: [140, 248] },
    leg: { en: 'leg bones', id: 'tulang kaki', job: 'support our weight so we can <b>stand, walk and run</b>', label: [200, 340], point: [134, 340] }
  };

  function ribPaths() {
    var d = [];
    for (var i = 0; i < 6; i++) {
      var y = 108 + i * 13;
      d.push('M107,' + y + ' C90,' + (y - 4) + ' 74,' + (y + 2) + ' 76,' + (y + 13));
      d.push('M113,' + y + ' C130,' + (y - 4) + ' 146,' + (y + 2) + ' 144,' + (y + 13));
    }
    return d;
  }

  W.register('skeleton', function (host, params, api) {
    var mode = params.mode || 'explore';
    var box = el('div', 'sk-wrap');
    host.appendChild(box);
    var s = svg('svg', { viewBox: '0 0 335 385', class: 'sk-svg', role: 'img', 'aria-label': 'Human skeleton' }, box);
    var side = el('div', 'sk-side');
    box.appendChild(side);
    var prompt = el('div', 'sk-prompt');
    var info = el('div', 'sk-info');
    side.appendChild(prompt);
    side.appendChild(info);
    var tools = el('div', 'sk-tools');
    side.appendChild(tools);

    var groups = {}, labels = {};

    function bone(key, build) {
      var g = svg('g', { class: 'sk-bone', 'data-bone': key }, s);
      build(g);
      g.addEventListener('click', function () { onTap(key); });
      groups[key] = g;
    }
    function line(g, d, w, hit) {
      svg('path', { d: d, class: 'sk-stroke', 'stroke-width': w }, g);
      svg('path', { d: d, class: 'sk-hit', 'stroke-width': hit || Math.max(w + 12, 18) }, g);
    }
    function shape(g, d) {
      svg('path', { d: d, class: 'sk-fill' }, g);
    }

    // urutan menggambar: yang paling atas digambar terakhir (prioritas sentuhan)
    bone('ribcage', function (g) { ribPaths().forEach(function (d) { line(g, d, 5); }); });
    bone('arm', function (g) {
      ['M72,100 L50,170', 'M50,170 L42,236', 'M148,100 L170,170', 'M170,170 L178,236'].forEach(function (d) { line(g, d, 8, 15); });
      svg('circle', { cx: 41, cy: 246, r: 8, class: 'sk-fill' }, g);
      svg('circle', { cx: 179, cy: 246, r: 8, class: 'sk-fill' }, g);
    });
    bone('leg', function (g) {
      ['M92,262 L86,320', 'M86,320 L86,368', 'M86,368 L72,376', 'M128,262 L134,320', 'M134,320 L134,368', 'M134,368 L148,376'].forEach(function (d) { line(g, d, 9); });
    });
    bone('hip', function (g) { shape(g, 'M76,236 C90,224 130,224 144,236 L138,264 C124,252 96,252 82,264 Z'); });
    bone('spine', function (g) {
      for (var y = 96; y <= 228; y += 11) svg('rect', { x: 104, y: y, width: 12, height: 8, rx: 3, class: 'sk-fill' }, g);
      svg('path', { d: 'M110,94 L110,222', class: 'sk-hit', 'stroke-width': 20 }, g);
    });
    bone('jaw', function (g) { shape(g, 'M88,70 L132,70 C132,82 124,92 110,92 C96,92 88,82 88,70 Z'); });
    bone('skull', function (g) {
      shape(g, 'M110,10 C138,10 146,34 144,50 C143,60 138,66 132,68 L88,68 C82,66 77,60 76,50 C74,34 82,10 110,10 Z');
      svg('circle', { cx: 98, cy: 42, r: 7, class: 'sk-hole' }, g);
      svg('circle', { cx: 122, cy: 42, r: 7, class: 'sk-hole' }, g);
      svg('path', { d: 'M110,50 L106,58 L114,58 Z', class: 'sk-hole' }, g);
    });

    Object.keys(BONES).forEach(function (k) {
      var b = BONES[k];
      var lg = svg('g', { class: 'sk-label' }, s);
      svg('line', { x1: b.point[0], y1: b.point[1], x2: b.label[0] - 4, y2: b.label[1] - 4 }, lg);
      var t = svg('text', { x: b.label[0], y: b.label[1] }, lg);
      t.textContent = b.en;
      labels[k] = lg;
    });

    function showLabel(k, on) { labels[k].classList.toggle('on', on); }
    function describe(k) {
      var b = BONES[k];
      info.innerHTML = '<div class="sk-name">' + b.en + ' <span>(' + b.id + ')</span></div><div>It ' + b.job + '.</div>';
    }

    var order = shuffle(Object.keys(BONES)), idx = 0, found = {};
    function ask() {
      if (idx >= order.length) {
        prompt.innerHTML = '🎉 <b>Semua tulang ketemu!</b> Ketuk tulang mana saja untuk mengingat tugasnya.';
        mode = 'explore';
        api.done();
        return;
      }
      var b = BONES[order[idx]];
      prompt.innerHTML = '🎯 Find the <b>' + b.en.toUpperCase() + '</b> <span>(' + b.id + ')</span> <small>' + (idx + 1) + '/' + order.length + '</small>';
    }

    function flash(k, cls) {
      groups[k].classList.add(cls);
      setTimeout(function () { groups[k].classList.remove(cls); }, 700);
    }

    function onTap(k) {
      if (mode === 'game') {
        var want = order[idx];
        if (k === want) {
          found[k] = true;
          groups[k].classList.add('found');
          showLabel(k, true);
          describe(k);
          api.beep('good');
          api.speak(BONES[k].en);
          idx++;
          ask();
        } else {
          flash(k, 'nope');
          info.innerHTML = '🤔 Oops, you tapped the <b>' + BONES[k].en + '</b> (' + BONES[k].id + '). Find the <b>' + BONES[want].en + '</b>!';
          api.beep('bad');
        }
      } else {
        Object.keys(groups).forEach(function (g) { groups[g].classList.toggle('picked', g === k); });
        showLabel(k, true);
        describe(k);
        api.speak(BONES[k].en);
        api.beep('tap');
      }
    }

    var showAll = el('button', 'btn ghost', '👀 Tampilkan semua nama');
    showAll.addEventListener('click', function () {
      var on = !showAll.classList.contains('on');
      showAll.classList.toggle('on', on);
      showAll.innerHTML = on ? '🙈 Sembunyikan nama' : '👀 Tampilkan semua nama';
      Object.keys(labels).forEach(function (k) { showLabel(k, on || !!found[k]); });
    });
    tools.appendChild(showAll);

    if (mode === 'game') ask();
    else prompt.innerHTML = '👆 Ketuk sebuah tulang untuk melihat nama dan tugasnya.';
    if (params.highlight) {
      groups[params.highlight].classList.add('picked');
      showLabel(params.highlight, true);
      describe(params.highlight);
    }
  });

  /* ================================================================
     WIDGET 2: OTOT LENGAN (biceps & triceps)
     params: { gate: true, start: 'straight' | 'bent' }
     ================================================================ */
  W.register('muscle-arm', function (host, params, api) {
    var wrap = el('div', 'ma-wrap');
    host.appendChild(wrap);
    var s = svg('svg', { viewBox: '0 0 330 230', class: 'ma-svg', role: 'img', 'aria-label': 'Arm with biceps and triceps' }, wrap);

    var EX = 175, EY = 150; // siku
    svg('path', { d: 'M20,120 C10,150 20,185 45,190', class: 'ma-body' }, s);
    var triceps = svg('ellipse', { class: 'ma-tri' }, s);
    svg('line', { x1: 40, y1: EY, x2: EX, y2: EY, class: 'ma-bone' }, s);
    var fore = svg('g', {}, s);
    svg('line', { x1: EX, y1: EY, x2: EX + 120, y2: EY, class: 'ma-bone' }, fore);
    svg('circle', { cx: EX + 132, cy: EY, r: 14, class: 'ma-hand' }, fore);
    svg('circle', { cx: EX, cy: EY, r: 9, class: 'ma-joint' }, s);
    var tendon = svg('line', { class: 'ma-tendon' }, s);
    var biceps = svg('ellipse', { class: 'ma-bi' }, s);
    var tBi = svg('text', { class: 'ma-txt' }, s); tBi.textContent = 'biceps';
    var tTri = svg('text', { class: 'ma-txt' }, s); tTri.textContent = 'triceps';

    var msg = el('div', 'ma-msg');
    wrap.appendChild(msg);
    var btns = el('div', 'ma-btns');
    var bBend = el('button', 'btn primary', '💪 Bend arm (tekuk)');
    var bStraight = el('button', 'btn ghost', '👋 Straighten arm (luruskan)');
    btns.appendChild(bBend); btns.appendChild(bStraight);
    wrap.appendChild(btns);

    var t = params.start === 'bent' ? 1 : 0; // 0 = lurus, 1 = tekuk
    var did = {};

    function draw(v) {
      var ang = -115 * v; // derajat
      fore.setAttribute('transform', 'rotate(' + ang + ' ' + EX + ' ' + EY + ')');
      // biceps: lurus = panjang tipis, tekuk = pendek gemuk
      var brx = 58 - 16 * v, bry = 13 + 13 * v, bcx = 105 + 10 * v, bcy = 130 - 8 * v;
      biceps.setAttribute('cx', bcx); biceps.setAttribute('cy', bcy);
      biceps.setAttribute('rx', brx); biceps.setAttribute('ry', bry);
      // triceps: lurus = berkontraksi (gemuk), tekuk = rileks (panjang tipis)
      var trx = 50 + 12 * v, tryy = 17 - 7 * v;
      triceps.setAttribute('cx', 100); triceps.setAttribute('cy', 168 + 2 * v);
      triceps.setAttribute('rx', trx); triceps.setAttribute('ry', tryy);
      var rad = ang * Math.PI / 180, d = 28;
      tendon.setAttribute('x1', bcx + brx - 6); tendon.setAttribute('y1', bcy);
      tendon.setAttribute('x2', EX + Math.cos(rad) * d); tendon.setAttribute('y2', EY + Math.sin(rad) * d - 6);
      tBi.setAttribute('x', bcx - 22); tBi.setAttribute('y', bcy - bry - 6);
      tTri.setAttribute('x', 78); tTri.setAttribute('y', 168 + tryy + 20);
    }

    function animate(to, done) {
      var from = t, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / 600);
        var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        t = from + (to - from) * e;
        draw(t);
        if (p < 1) requestAnimationFrame(step); else done();
      }
      requestAnimationFrame(step);
    }

    function setMsg(bent) {
      biceps.classList.toggle('active', bent);
      triceps.classList.toggle('active', !bent);
      msg.innerHTML = bent
        ? '💪 <b>Biceps CONTRACTS</b> (menegang: jadi lebih pendek &amp; gemuk) dan <b>menarik</b> tulang lengan bawah ke atas.<br>😌 <b>Triceps RELAXES</b> (mengendur: jadi lebih panjang).'
        : '💪 <b>Triceps CONTRACTS</b> dan <b>menarik</b> lengan menjadi lurus.<br>😌 <b>Biceps RELAXES</b>.';
    }

    bBend.addEventListener('click', function () {
      if (t > 0.99) return;
      api.beep('tap');
      animate(1, function () { did.bend = true; setMsg(true); bBend.disabled = true; bStraight.disabled = false; check(); });
    });
    bStraight.addEventListener('click', function () {
      if (t < 0.01) return;
      api.beep('tap');
      animate(0, function () { did.straight = true; setMsg(false); bStraight.disabled = true; bBend.disabled = false; check(); });
    });
    function check() {
      if (params.gate && did.bend && did.straight) {
        msg.innerHTML += '<div class="ma-rule">🔑 Otot hanya bisa <b>MENARIK (pull)</b>, tidak bisa mendorong. Karena itu otot bekerja <b>berpasangan (in pairs)</b>.</div>';
        api.done();
      }
    }

    draw(t);
    bBend.disabled = t > 0.99;
    bStraight.disabled = t < 0.01;
    msg.innerHTML = t > 0.99 ? 'Tekan <b>Straighten arm</b> dan lihat ototnya.' : 'Tekan <b>Bend arm</b> dan lihat biceps berubah bentuk.';
  });

  /* ================================================================
     WIDGET 3–5: SORTIR (pakai mesin sortir bersama)
     ================================================================ */
  var ANIMALS = [
    { e: '🐟', label: 'fish', bin: 'v', why: 'A fish has a backbone → vertebrate.', hint: 'Ikan punya tulang belakang.' },
    { e: '🐸', label: 'frog', bin: 'v', why: 'A frog has a backbone → vertebrate.', hint: 'Katak punya kerangka di dalam tubuh, termasuk tulang belakang.' },
    { e: '🐍', label: 'snake', bin: 'v', why: 'A snake has a very long backbone → vertebrate!', hint: 'Ular punya tulang belakang yang sangat panjang.' },
    { e: '🐦', label: 'bird', bin: 'v', why: 'A bird has a backbone → vertebrate.', hint: 'Burung punya tulang belakang.' },
    { e: '🐈', label: 'cat', bin: 'v', why: 'A cat has a backbone → vertebrate.', hint: 'Kucing punya tulang belakang, seperti kita.' },
    { e: '🐒', label: 'monkey', bin: 'v', why: 'A monkey has a backbone → vertebrate.', hint: 'Monyet punya tulang belakang.' },
    { e: '🐌', label: 'snail', bin: 'i', why: 'A snail has no backbone → invertebrate.', hint: 'Siput tidak punya tulang belakang. Cangkangnya bukan tulang.' },
    { e: '🪱', label: 'worm', bin: 'i', why: 'A worm has no bones at all → invertebrate.', hint: 'Cacing tidak punya tulang sama sekali.' },
    { e: '🕷️', label: 'spider', bin: 'i', why: 'A spider has an exoskeleton, not a backbone → invertebrate.', hint: 'Laba-laba punya kerangka luar (exoskeleton), bukan tulang belakang.' },
    { e: '🦋', label: 'butterfly', bin: 'i', why: 'Insects have no backbone → invertebrate.', hint: 'Serangga tidak punya tulang belakang.' },
    { e: '🐙', label: 'octopus', bin: 'i', why: 'An octopus has no bones → invertebrate.', hint: 'Gurita tidak punya tulang.' },
    { e: '🦀', label: 'crab', bin: 'i', why: 'A crab has an exoskeleton (hard shell outside) → invertebrate.', hint: 'Kepiting punya cangkang keras di luar, bukan tulang belakang.' }
  ];
  W.register('sort-backbone', function (host, params, api) {
    var items = params.count ? shuffle(ANIMALS).slice(0, params.count) : ANIMALS;
    W.sort(host, {
      bins: [{ key: 'v', label: '🦴 Vertebrate<br><small>punya tulang belakang</small>' }, { key: 'i', label: '🐛 Invertebrate<br><small>tanpa tulang belakang</small>' }],
      items: items,
      doneText: 'Hebat! Kamu bisa membedakan vertebrata dan invertebrata!'
    }, api);
  });

  W.register('sort-protect', function (host, params, api) {
    W.sort(host, {
      bins: [{ key: 'skull', label: '💀 Skull<br><small>tengkorak</small>' }, { key: 'rib', label: '🦴 Ribcage<br><small>tulang rusuk</small>' }, { key: 'spine', label: '🔗 Spine<br><small>tulang belakang</small>' }],
      items: [
        { e: '🧠', label: 'brain', bin: 'skull', why: 'The skull protects the brain.', hint: 'Otak ada di dalam kepala.' },
        { e: '❤️', label: 'heart', bin: 'rib', why: 'The ribcage protects the heart.', hint: 'Jantung ada di dalam dada.' },
        { e: '🫁', label: 'lungs', bin: 'rib', why: 'The ribcage protects the lungs.', hint: 'Paru-paru ada di dalam dada.' },
        { e: '⚡', label: 'spinal cord (nerves)', bin: 'spine', why: 'The spine protects the spinal cord.', hint: 'Sumsum tulang belakang ada di dalam tulang belakang.' }
      ],
      doneText: 'Benar! Kerangka melindungi organ-organ penting.'
    }, api);
  });

  W.register('sort-medicine', function (host, params, api) {
    var items = [
      { e: '👩‍⚕️', label: 'Only take medicine from a parent, carer or doctor', bin: 'ok', why: 'Yes! An adult makes sure it is the right medicine.', hint: 'Ini cara yang aman.' },
      { e: '📋', label: 'Read the label and take the right dose', bin: 'ok', why: 'Yes! The dose (takaran) is important.', hint: 'Mengikuti aturan pakai itu aman.' },
      { e: '📅', label: 'Check the use-by date', bin: 'ok', why: 'Yes! Old (expired) medicine can be harmful.', hint: 'Mengecek tanggal kedaluwarsa itu aman.' },
      { e: '🔒', label: 'Keep medicines away from small children', bin: 'ok', why: 'Yes! Small children might think they are sweets.', hint: 'Menyimpan obat jauh dari anak kecil itu aman.' },
      { e: '🧒', label: "Take your friend's medicine", bin: 'no', why: "Not safe! Medicine is made for one person and one illness.", hint: 'Obat orang lain belum tentu cocok untukmu.' },
      { e: '➕', label: 'Take extra medicine to get better faster', bin: 'no', why: 'Not safe! Too much medicine can make you very ill.', hint: 'Terlalu banyak obat bisa berbahaya.' },
      { e: '🍬', label: 'Eat medicine because it looks like sweets', bin: 'no', why: 'Not safe! Medicine is not a sweet.', hint: 'Obat bukan permen.' }
    ];
    if (params.count) items = shuffle(items).slice(0, params.count);
    W.sort(host, {
      bins: [{ key: 'ok', label: '✅ Safe<br><small>aman</small>' }, { key: 'no', label: '⛔ Not safe<br><small>tidak aman</small>' }],
      items: items,
      doneText: 'Kamu tahu cara memakai obat dengan aman!'
    }, api);
  });

  /* ================================================================
     WIDGET 6: KUMAN & PENYAKIT MENULAR (info)
     ================================================================ */
  W.register('germs', function (host) {
    host.innerHTML =
      '<div class="gm-grid">' +
        '<div class="gm-card"><div class="e">🦠</div><b>Germs</b><small>viruses, bacteria, fungi &amp; parasites</small></div>' +
        '<div class="gm-card"><div class="e">🤧</div><b>Spread by</b><small>coughs &amp; sneezes, touching, dirty food or water</small></div>' +
        '<div class="gm-card"><div class="e">🤒</div><b>Infectious disease</b><small>can pass from one person to another (cold, flu, chickenpox)</small></div>' +
      '</div>' +
      '<p class="gm-title">🛡️ Stop germs spreading:</p>' +
      '<div class="gm-grid">' +
        '<div class="gm-card good"><div class="e">🧼</div><b>Wash your hands</b><small>with soap and water</small></div>' +
        '<div class="gm-card good"><div class="e">💪</div><b>Catch your sneeze</b><small>use a tissue or your elbow</small></div>' +
        '<div class="gm-card good"><div class="e">🏠</div><b>Stay at home</b><small>when you are ill</small></div>' +
      '</div>';
  });

  /* ================================================================
     BANK SOAL
     ================================================================ */
  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['science/living-things'] = [
    // 1.1 Bones and skeletons
    {
      id: 'lt-01', type: 'mcq', level: 1,
      q: 'Which bone protects the <b>brain</b>?',
      qId: 'Tulang mana yang melindungi otak?',
      options: ['skull', 'ribcage', 'hip bones', 'leg bones'], answer: 'skull',
      hint: 'Otak ada di dalam kepala.',
      help: { widget: 'skeleton', params: { mode: 'explore', highlight: 'skull' }, caption: 'Ketuk tulang di kepala.' },
      explain: 'The skull is the bone around the brain.'
    },
    {
      id: 'lt-02', type: 'mcq', level: 1,
      q: 'The ribcage protects the…',
      qId: 'Tulang rusuk melindungi…',
      options: ['heart and lungs', 'brain', 'stomach and legs', 'eyes and ears'], answer: 'heart and lungs',
      hint: 'Tulang rusuk ada di dada.',
      help: { widget: 'sort-protect', params: {}, caption: 'Sortir: organ mana dilindungi tulang mana?' },
      explain: 'The ribcage is like a cage around the heart and lungs.'
    },
    {
      id: 'lt-03', type: 'short', level: 1,
      q: 'The ________ is also called the backbone.',
      qId: '________ juga disebut tulang punggung/tulang belakang.',
      answer: ['spine', 'the spine'],
      hint: 'Kata Inggrisnya diawali huruf "s".',
      help: { widget: 'skeleton', params: { mode: 'explore', highlight: 'spine' }, caption: 'Lihat label tulang yang di tengah punggung.' },
      explain: 'Spine = backbone = tulang belakang.'
    },
    {
      id: 'lt-04', type: 'mcq', level: 1,
      q: 'Which bone moves when you <b>eat and talk</b>?',
      qId: 'Tulang mana yang bergerak ketika kamu makan dan berbicara?',
      options: ['jaw', 'spine', 'hip bones', 'ribcage'], answer: 'jaw',
      hint: 'Coba buka-tutup mulutmu. Tulang apa yang bergerak?',
      help: { widget: 'skeleton', params: { mode: 'explore', highlight: 'jaw' }, caption: 'Tulang di bawah tengkorak.' },
      explain: 'The jaw (rahang) is the only bone in the head that moves.'
    },
    {
      id: 'lt-05', type: 'short', level: 1,
      q: 'The bones in your chest that look like a cage are called the ________.',
      qId: 'Tulang di dadamu yang bentuknya seperti sangkar disebut ________.',
      answer: ['ribcage', 'rib cage', 'ribs'],
      hint: 'rib + cage (sangkar).',
      help: { widget: 'skeleton', params: { mode: 'explore', highlight: 'ribcage' }, caption: 'Lihat tulang di dada.' },
      explain: 'Ribcage = tulang rusuk.'
    },
    {
      id: 'lt-06', type: 'mcq', level: 2,
      q: 'Which bones join your legs to the rest of your body?',
      qId: 'Tulang mana yang menghubungkan kakimu ke bagian tubuh lainnya?',
      options: ['hip bones', 'skull', 'jaw', 'arm bones'], answer: 'hip bones',
      hint: 'Tulang ini ada di pinggul/panggul.',
      help: { widget: 'skeleton', params: { mode: 'explore', highlight: 'hip' }, caption: 'Lihat tulang di atas tulang kaki.' },
      explain: 'The hip bones (pelvis) connect the legs to the spine.'
    },
    // 1.2 Why we need a skeleton
    {
      id: 'lt-07', type: 'mcq', level: 1,
      q: 'Which of these is <b>NOT</b> a job of the skeleton?',
      qId: 'Manakah yang BUKAN tugas kerangka?',
      options: ['to support the body', 'to protect organs', 'to help us move', 'to digest food'], answer: 'to digest food',
      hint: 'Kerangka punya 3 tugas: menopang, melindungi, membantu bergerak.',
      help: { widget: 'sort-protect', params: {}, caption: 'Contoh tugas "melindungi".' },
      explain: 'The skeleton supports, protects and helps us move. Digesting food is the job of the stomach and intestines.'
    },
    {
      id: 'lt-08', type: 'mcq', level: 2,
      q: 'What would happen to your body if you had <b>no skeleton</b>?',
      qId: 'Apa yang akan terjadi pada tubuhmu jika kamu tidak punya kerangka?',
      options: ['You could not stand up or keep your shape.', 'You would grow faster.', 'You could run faster.', 'Nothing would change.'],
      answer: 'You could not stand up or keep your shape.',
      hint: 'Kerangka itu seperti tiang penyangga tenda.',
      help: { widget: 'skeleton', params: { mode: 'explore', highlight: 'spine' }, caption: 'Tulang belakang dan kaki menopang tubuh.' },
      explain: 'The skeleton supports the body and gives it shape.'
    },
    {
      id: 'lt-09', type: 'mcq', level: 2,
      q: 'Why is it important that the skull is hard?',
      qId: 'Mengapa penting tengkorak itu keras?',
      options: ['So it can protect the brain from damage.', 'So it can bend when we move.', 'So it can digest food.', 'So it can help us breathe.'],
      answer: 'So it can protect the brain from damage.',
      hint: 'Pikirkan helm sepeda.',
      help: { widget: 'sort-protect', params: {}, caption: 'Organ apa yang ada di dalam tengkorak?' },
      explain: 'A hard skull protects the soft brain, like a helmet.'
    },
    // 1.3 Skeletons and movement
    {
      id: 'lt-10', type: 'mcq', level: 1,
      q: 'Muscles move bones by…',
      qId: 'Otot menggerakkan tulang dengan cara…',
      options: ['pulling', 'pushing', 'growing', 'breaking'], answer: 'pulling',
      hint: 'Otot hanya bisa melakukan satu hal: menarik atau mendorong?',
      help: { widget: 'muscle-arm', params: {}, caption: 'Tekuk dan luruskan lengannya.' },
      explain: 'Muscles can only pull. They cannot push.'
    },
    {
      id: 'lt-11', type: 'mcq', level: 1,
      q: 'Muscles that move bones work in…',
      qId: 'Otot yang menggerakkan tulang bekerja secara…',
      options: ['pairs', 'threes', 'alone', 'tens'], answer: 'pairs', keepOrder: true,
      hint: 'Biceps dan triceps adalah satu…',
      help: { widget: 'muscle-arm', params: {}, caption: 'Ada berapa otot yang bekerja?' },
      explain: 'Muscles work in pairs. When one contracts, the other relaxes.'
    },
    {
      id: 'lt-12', type: 'mcq', level: 2,
      q: 'When you <b>bend</b> your arm, the biceps muscle…',
      qId: 'Ketika kamu menekuk lengan, otot biceps…',
      options: ['contracts (gets shorter and fatter)', 'relaxes (gets longer)', 'breaks', 'disappears'],
      answer: 'contracts (gets shorter and fatter)',
      hint: 'Coba tekuk lenganmu dan raba otot di atas lengan atas.',
      help: { widget: 'muscle-arm', params: {}, caption: 'Tekan "Bend arm" dan lihat biceps.' },
      explain: 'The biceps contracts and pulls the lower arm up. The triceps relaxes.'
    },
    {
      id: 'lt-13', type: 'short', level: 1,
      q: 'When a muscle gets shorter and fatter, we say it ________.',
      qId: 'Ketika otot menjadi lebih pendek dan gemuk, kita katakan otot itu ________.',
      answer: ['contracts', 'contract', 'is contracting', 'contracting'],
      hint: 'Kebalikan dari "relaxes".',
      help: { widget: 'muscle-arm', params: {}, caption: 'Baca keterangan setelah menekuk lengan.' },
      explain: 'contract = menegang/memendek. relax = mengendur.'
    },
    {
      id: 'lt-14', type: 'mcq', level: 3,
      q: 'Ana <b>straightens</b> her arm. Which sentence is correct?',
      qId: 'Ana meluruskan lengannya. Kalimat mana yang benar?',
      options: ['The triceps contracts and the biceps relaxes.', 'The biceps contracts and the triceps relaxes.', 'Both muscles contract.', 'Both muscles relax.'],
      answer: 'The triceps contracts and the biceps relaxes.',
      hint: 'Meluruskan = kebalikan dari menekuk.',
      help: { widget: 'muscle-arm', params: { start: 'bent' }, caption: 'Tekan "Straighten arm".' },
      explain: 'To straighten the arm, the triceps contracts and pulls. The biceps relaxes.'
    },
    // 1.4 Different kinds of skeletons
    {
      id: 'lt-15', type: 'mcq', level: 1,
      q: 'An animal <b>with a backbone</b> is called a…',
      qId: 'Hewan yang punya tulang belakang disebut…',
      options: ['vertebrate', 'invertebrate', 'insect', 'plant'], answer: 'vertebrate',
      hint: 'vertebra = ruas tulang belakang.',
      help: { widget: 'sort-backbone', params: { count: 6 }, caption: 'Sortir hewan-hewan ini.' },
      explain: 'Vertebrates have a backbone. Invertebrates do not.'
    },
    {
      id: 'lt-16', type: 'mcq', level: 1,
      q: 'Which animal is an <b>invertebrate</b>?',
      qId: 'Hewan mana yang termasuk invertebrata (tanpa tulang belakang)?',
      options: ['cat', 'fish', 'snail', 'frog'], answer: 'snail',
      hint: 'Mana yang tidak punya tulang sama sekali?',
      help: { widget: 'sort-backbone', params: { count: 6 }, caption: 'Coba sortir dulu.' },
      explain: 'A snail has no backbone, so it is an invertebrate.'
    },
    {
      id: 'lt-17', type: 'mcq', level: 2,
      q: 'Which animal is a <b>vertebrate</b>?',
      qId: 'Hewan mana yang termasuk vertebrata?',
      options: ['worm', 'spider', 'snake', 'butterfly'], answer: 'snake',
      hint: 'Hewan ini tidak punya kaki, tapi punya tulang belakang yang sangat panjang.',
      help: { widget: 'sort-backbone', params: {}, caption: 'Sortir semua hewan.' },
      explain: 'A snake has a long backbone. Worms, spiders and butterflies are invertebrates.'
    },
    {
      id: 'lt-18', type: 'mcq', level: 2,
      q: 'Insects and crabs have a hard skeleton on the <b>outside</b> of their body. This is called an…',
      qId: 'Serangga dan kepiting punya kerangka keras di LUAR tubuhnya. Ini disebut…',
      options: ['exoskeleton', 'endoskeleton', 'backbone', 'ribcage'], answer: 'exoskeleton',
      hint: 'exo = luar, endo = dalam.',
      help: { widget: 'sort-backbone', params: { count: 6 }, caption: 'Perhatikan penjelasan laba-laba dan kepiting.' },
      explain: 'Exoskeleton = outside skeleton. Humans have an endoskeleton (inside skeleton).'
    },
    // 1.5 Medicines and infectious diseases
    {
      id: 'lt-19', type: 'mcq', level: 1,
      q: 'What is the <b>safe</b> way to take medicine?',
      qId: 'Bagaimana cara yang aman untuk minum obat?',
      options: ['Only take it when an adult gives it to you and follow the instructions.', 'Take as much as you like.', "Take your brother's medicine.", 'Take it with sweets so it tastes nice.'],
      answer: 'Only take it when an adult gives it to you and follow the instructions.',
      hint: 'Siapa yang seharusnya memberi obat?',
      help: { widget: 'sort-medicine', params: {}, caption: 'Sortir: mana yang aman?' },
      explain: 'Medicine should come from a parent, carer or doctor, and you must follow the dose on the label.'
    },
    {
      id: 'lt-20', type: 'mcq', level: 2,
      q: "Why should you <b>never</b> take someone else's medicine?",
      qId: 'Mengapa kamu tidak boleh minum obat milik orang lain?',
      options: ['It might be the wrong medicine or the wrong dose and make you ill.', 'It tastes bad.', 'It is too expensive.', 'Medicine only works for adults.'],
      answer: 'It might be the wrong medicine or the wrong dose and make you ill.',
      hint: 'Obat dibuat untuk orang dan penyakit tertentu.',
      help: { widget: 'sort-medicine', params: { count: 4 }, caption: 'Pikirkan: kenapa tidak aman?' },
      explain: 'Medicines are made for one person and one illness. The wrong medicine or dose can be harmful.'
    },
    {
      id: 'lt-21', type: 'mcq', level: 1,
      q: 'Infectious diseases are caused by…',
      qId: 'Penyakit menular disebabkan oleh…',
      options: ['germs such as viruses and bacteria', 'eating vegetables', 'broken bones', 'doing exercise'],
      answer: 'germs such as viruses and bacteria',
      hint: 'Penyakit yang bisa menular dari satu orang ke orang lain.',
      help: { widget: 'germs', params: {}, caption: 'Lihat kartu "Germs".' },
      explain: 'Infectious diseases are caused by germs (viruses, bacteria, fungi, parasites) that pass from one person to another.'
    },
    {
      id: 'lt-22', type: 'mcq', level: 1,
      q: 'Which is the best way to stop germs from spreading?',
      qId: 'Apa cara terbaik untuk mencegah kuman menyebar?',
      options: ['Wash your hands with soap and water.', 'Share your cup with a friend who has a cold.', 'Sneeze into your hands and then touch the door.', 'Eat without washing your hands.'],
      answer: 'Wash your hands with soap and water.',
      hint: '🧼',
      help: { widget: 'germs', params: {}, caption: 'Lihat bagian "Stop germs spreading".' },
      explain: 'Washing hands with soap removes germs.'
    },
    {
      id: 'lt-23', type: 'mcq', level: 2,
      q: 'A class uses a plastic <b>model</b> of a skeleton. Why is the model not exactly like a real skeleton?',
      qId: 'Sebuah kelas memakai model kerangka dari plastik. Mengapa model itu tidak sama persis dengan kerangka asli?',
      options: ['Real bones are living and grow, but plastic does not.', 'The model is a perfect copy.', 'Real skeletons are made of plastic too.', 'The model has more bones.'],
      answer: 'Real bones are living and grow, but plastic does not.',
      hint: 'Apakah plastik bisa tumbuh?',
      help: { widget: 'skeleton', params: { mode: 'explore' }, caption: 'Model membantu kita belajar, tapi bukan benda asli.' },
      explain: 'A model helps us learn, but it is not exactly like the real thing. Real bones are living, they grow and are attached to muscles.'
    },
    // Uraian
    {
      id: 'lt-24', type: 'essay', level: 3,
      q: 'Explain how muscles make your arm <b>bend</b>.',
      qId: 'Jelaskan bagaimana otot membuat lenganmu menekuk.',
      hint: 'Sebutkan nama kedua otot dan apa yang dilakukan masing-masing.',
      help: { widget: 'muscle-arm', params: {}, caption: 'Tekan "Bend arm" dan baca keterangannya.' },
      model: 'Muscles work in pairs and are attached to bones. When I bend my arm, the biceps contracts (gets shorter) and pulls the lower arm up. At the same time the triceps relaxes.',
      modelId: 'Otot bekerja berpasangan dan menempel pada tulang. Saat menekuk lengan, biceps berkontraksi (memendek) dan menarik lengan bawah ke atas. Pada saat yang sama triceps mengendur.',
      checklist: ['Muscles work in pairs', 'The biceps contracts / gets shorter', 'The muscle pulls the bone', 'The triceps relaxes'],
      explain: 'Kata kunci: pairs, contracts, pulls, relaxes.'
    },
    {
      id: 'lt-25', type: 'essay', level: 3,
      q: 'Give <b>two</b> jobs of the skeleton. Give an example for each job.',
      qId: 'Sebutkan dua tugas kerangka. Berikan contoh untuk masing-masing.',
      hint: 'Pilih dua dari: menopang tubuh, melindungi organ, membantu bergerak.',
      help: { widget: 'sort-protect', params: {}, caption: 'Contoh tugas melindungi.' },
      model: '1) The skeleton protects organs, for example the skull protects the brain. 2) The skeleton supports the body and gives it shape, for example the leg bones hold us up. (It also helps us move together with muscles.)',
      modelId: '1) Kerangka melindungi organ, contohnya tengkorak melindungi otak. 2) Kerangka menopang tubuh dan memberi bentuk, contohnya tulang kaki menopang kita. (Kerangka juga membantu bergerak bersama otot.)',
      checklist: ['Names one job (support / protect / move)', 'Names a second, different job', 'Gives an example for the first job', 'Gives an example for the second job'],
      explain: 'Support · protect · movement.'
    },
    {
      id: 'lt-26', type: 'essay', level: 2,
      q: 'Is a snail a vertebrate or an invertebrate? Explain how you know.',
      qId: 'Apakah siput termasuk vertebrata atau invertebrata? Jelaskan bagaimana kamu tahu.',
      hint: 'Apakah siput punya tulang belakang?',
      help: { widget: 'sort-backbone', params: { count: 6 }, caption: 'Sortir hewannya.' },
      model: 'A snail is an invertebrate because it does not have a backbone.',
      modelId: 'Siput adalah invertebrata karena tidak punya tulang belakang.',
      checklist: ['Says "invertebrate"', 'Explains: it has no backbone'],
      explain: 'Invertebrate = no backbone.'
    }
  ];
})();
