/*
 * Perender menu: dashboard (body[data-page="dashboard"]) dan
 * halaman mapel (body[data-subject="math|science|english"]).
 * Butuh: menu-data.js dan progress.js dimuat lebih dulu.
 * body[data-root] = awalan path ke root repo ("" atau "../").
 */
(function () {
  var MENU = window.TAMAN_MENU;
  var P = window.TamanProgress;
  var root = document.body.getAttribute('data-root') || '';

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function pct(s, m) {
    return m > 0 ? Math.round((s / m) * 100) : 0;
  }

  function moduleStatusText(mod) {
    var s = Math.min(P.getStars(mod.id), mod.maxStars || 0);
    if (s === 0) return '▶ Mulai main!';
    if (s >= mod.maxStars) return '🏆 Tamat! ⭐ ' + s + '/' + mod.maxStars;
    return '⭐ ' + s + '/' + mod.maxStars + ' · Lanjutkan!';
  }

  /* ---------------- DASHBOARD ---------------- */
  function renderDashboard() {
    var total = 0, totalMax = 0;

    var grid = document.getElementById('subject-grid');
    MENU.subjects.forEach(function (sub) {
      var sum = P.subjectSummary(sub);
      total += sum.stars;
      totalMax += sum.max;

      var a = el('a', 'subject-card ' + sub.theme);
      a.href = root + sub.folder + '/index.html';
      a.appendChild(el('div', 'big-emoji', sub.emoji));
      a.appendChild(el('div', 'name', sub.name));
      a.appendChild(el('div', 'tagline', sub.tagline));
      var metaText = sum.ready > 0
        ? sum.ready + ' permainan siap · ⭐ ' + sum.stars + '/' + sum.max
        : 'Permainan segera hadir 🔒';
      a.appendChild(el('div', 'meta', metaText));
      var bar = el('div', 'progress');
      bar.appendChild(el('span'));
      bar.firstChild.style.width = pct(sum.stars, sum.max) + '%';
      a.appendChild(bar);
      a.appendChild(el('div', 'go', 'Masuk 🚀'));
      grid.appendChild(a);
    });

    var specialGrid = document.getElementById('special-grid');
    MENU.specials.forEach(function (sp) {
      var ready = sp.status === 'ready';
      var card = el(ready ? 'a' : 'div', 'special-card' + (ready ? '' : ' locked'));
      if (ready) card.href = root + sp.href;
      card.appendChild(el('div', 'icon', sp.icon));
      var body = el('div');
      body.appendChild(el('div', 'title', sp.title));
      body.appendChild(el('div', 'desc', sp.desc));
      if (!ready) body.appendChild(el('span', 'soon-chip', 'Segera Hadir 🔒'));
      card.appendChild(body);
      specialGrid.appendChild(card);
    });

    document.getElementById('total-stars').textContent = total + ' / ' + totalMax;
  }

  /* ---------------- HALAMAN MAPEL ---------------- */
  function renderSubject(subjectId) {
    var sub = MENU.subjects.filter(function (s) { return s.id === subjectId; })[0];
    if (!sub) return;

    document.body.classList.add(sub.theme);
    document.title = sub.name + ' - Taman Belajar Petualang';

    var sum = P.subjectSummary(sub);
    var banner = document.getElementById('subject-banner');
    banner.className = 'subject-banner ' + sub.theme;
    banner.innerHTML =
      '<div class="big-emoji">' + sub.emoji + '</div>' +
      '<div class="banner-text">' +
        '<h1>' + sub.nickname + '</h1>' +
        '<p>' + sub.tagline + (sub.exam ? ' · <b>' + sub.exam + '</b>' : '') + '</p>' +
        '<div class="stars-line">⭐ ' + sum.stars + ' / ' + sum.max + ' bintang</div>' +
        '<div class="progress"><span style="width:' + pct(sum.stars, sum.max) + '%"></span></div>' +
      '</div>';

    var list = document.getElementById('chapter-list');
    sub.chapters.forEach(function (ch, idx) {
      var sec = el('section', 'chapter');
      var head = el('div', 'chapter-head');
      head.appendChild(el('div', 'chapter-num', String(ch.unit != null ? ch.unit : idx + 1)));
      head.appendChild(el('h2', '', ch.title));
      if (ch.examQuestions) head.appendChild(el('span', 'exam-chip', '📝 ' + ch.examQuestions + ' soal ujian'));
      head.appendChild(el('span', 'emoji', ch.emoji));
      sec.appendChild(head);

      var grid = el('div', 'module-grid');
      ch.modules.forEach(function (mod) {
        var ready = mod.status === 'ready';
        var card = el(ready ? 'a' : 'div', 'module-card ' + (ready ? 'ready' : 'locked'));
        if (ready) card.href = root + mod.href;
        card.appendChild(el('div', 'icon', mod.icon));
        var body = el('div', 'body');
        body.appendChild(el('div', 'title', mod.title));
        body.appendChild(el('div', 'desc', mod.desc));
        body.appendChild(el('span', 'status', ready ? moduleStatusText(mod) : 'Segera Hadir 🔒'));
        card.appendChild(body);
        grid.appendChild(card);
      });
      sec.appendChild(grid);
      list.appendChild(sec);
    });
  }

  function render() {
    var page = document.body.getAttribute('data-page');
    var subject = document.body.getAttribute('data-subject');
    if (page === 'dashboard') renderDashboard();
    else if (subject) renderSubject(subject);
  }

  render();

  // Safari iPad menyimpan halaman di cache saat tombol "kembali" ditekan;
  // muat ulang agar bintang terbaru tampil.
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) window.location.reload();
  });
})();
