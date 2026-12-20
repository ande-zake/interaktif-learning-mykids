/*
 * PENJAGA WAKTU · GERAKAN & EFEK SERANGAN
 * Urutan: ancang-ancang → lari & lompat → tebas → henti sejenak → kembali.
 * Setiap sendi punya jalur angka [waktu ms, nilai]; jalurnya dihaluskan dengan kurva (tanpa berhenti di tiap titik)
 * lalu dijalankan lewat Web Animations API (hanya transform & opacity, supaya ringan di HP).
 *   PWFx.attack(arena, me, foe, {ok, kill, move, color, foeColors}) → {hit, end} dalam ms
 *   PWFx.appear(actor) · PWFx.coins(dari, ke, jumlah)
 */
(function () {
  'use strict';
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- kurva halus (monotone cubic): tidak melewati batas, tidak patah ---------- */
  function curve(p) {
    var n = p.length, d = [], m = [0], i;
    for (i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
    for (i = 1; i < n - 1; i++) {
      var a = d[i - 1], b = d[i], h0 = p[i][0] - p[i - 1][0], h1 = p[i + 1][0] - p[i][0];
      m.push(a * b <= 0 ? 0 : 3 * (h0 + h1) / ((2 * h1 + h0) / a + (h1 + 2 * h0) / b));
    }
    m.push(0);
    return function (t) {
      if (t <= p[0][0]) return p[0][1];
      if (t >= p[n - 1][0]) return p[n - 1][1];
      var k = 0; while (t > p[k + 1][0]) k++;
      var h = p[k + 1][0] - p[k][0], s = (t - p[k][0]) / h, s2 = s * s, s3 = s2 * s;
      return (2 * s3 - 3 * s2 + 1) * p[k][1] + (s3 - 2 * s2 + s) * h * m[k] + (3 * s2 - 2 * s3) * p[k + 1][1] + (s3 - s2) * h * m[k + 1];
    };
  }
  var FN = { x: ['translateX', 'px', 0], y: ['translateY', 'px', 0], rx: ['rotateX', 'deg', 0], ry: ['rotateY', 'deg', 0], rz: ['rotateZ', 'deg', 0], sx: ['scaleX', '', 1], sy: ['scaleY', '', 1], sz: ['scaleZ', '', 1] };
  var ORDER = ['x', 'y', 'rx', 'ry', 'rz', 'sx', 'sy', 'sz'];
  // blend: ujung jalur menyatu dengan gerakan diam (napas / jubah) yang sedang berjalan
  function track(el, total, tr, o) {
    if (!el || !el.animate) return null;
    o = o || {};
    var keys = ORDER.filter(function (k) { return tr[k]; }), f = {}, frames = [], n = Math.ceil(total / 25), i;
    keys.forEach(function (k) {
      var p = tr[k].slice(), z = FN[k][2];
      if (p[0][0] > 0) p.unshift([0, z]);
      if (p[p.length - 1][0] < total) p.push([total, z]);
      f[k] = curve(p);
    });
    for (i = 0; i <= n; i++) {
      if (o.blend && (i === 0 || i === n)) continue;
      frames.push({ offset: i / n, transform: keys.map(function (k) { return FN[k][0] + '(' + f[k](i / n * total).toFixed(3) + FN[k][1] + ')'; }).join(' ') });
    }
    try { return el.animate(frames, { duration: total, fill: o.fill || 'none', delay: o.delay || 0 }); } catch (e) { return null; }
  }

  /* ---------- partikel balok ---------- */
  function layer(arena) { var l = arena.querySelector('.fx'); if (!l) { l = document.createElement('div'); l.className = 'fx'; arena.appendChild(l); } return l; }
  function put(l, cls, x, y, w, h, bg) {
    var e = document.createElement('div'); e.className = cls;
    e.style.cssText = 'left:' + (x - w / 2) + 'px;top:' + (y - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px;' + (bg ? 'background:' + bg : '');
    l.appendChild(e); return e;
  }
  function play(e, frames, dur, delay, ease) {
    var a = e.animate(frames, { duration: dur, delay: delay || 0, easing: ease || 'cubic-bezier(.15,.7,.3,1)', fill: 'both' });
    a.onfinish = function () { e.remove(); };
  }
  function burst(l, x, y, cols, n, pow, delay) {
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + Math.random() * 0.5, r = pow * (0.6 + Math.random() * 0.5), s = 7 + Math.random() * 9;
      var dx = Math.cos(a) * r, dy = Math.sin(a) * r * 0.8;
      play(put(l, 'bit', x, y, s, s, cols[i % cols.length]), [
        { transform: 'translate(0,0) scale(.3)', opacity: 0 }, { transform: 'translate(' + dx * 0.35 + 'px,' + dy * 0.35 + 'px) scale(1.2)', opacity: 1, offset: 0.12 },
        { transform: 'translate(' + dx + 'px,' + (dy + 22) + 'px) rotate(' + (a * 90) + 'deg) scale(.2)', opacity: 0 }], 560, delay);
    }
  }
  function slash(l, x, y, col, size, rot, delay) {
    var e = put(l, 'slash', x, y, size, size);
    e.innerHTML = '<svg viewBox="0 0 100 100"><path d="M20 6C78 8 100 58 74 96C82 58 62 24 20 6Z" fill="' + col + '"/><path d="M34 14C74 24 90 58 76 88C80 58 64 30 34 14Z" fill="#fff"/></svg>';
    play(e, [{ transform: 'rotate(' + (rot - 75) + 'deg) scale(.55)', opacity: 0 }, { transform: 'rotate(' + (rot - 10) + 'deg) scale(1.05)', opacity: 1, offset: 0.35 }, { transform: 'rotate(' + (rot + 22) + 'deg) scale(1.2)', opacity: 0 }], 300, delay, 'ease-out');
  }
  function shake(arena, t) { track(arena, 260, { x: [[40, -4], [90, 4], [145, -3], [200, 2]] }, { delay: t }); }

  /* ---------- gerakan pendekar ---------- */
  function q(a, s) { return a.querySelector('.fig ' + s); }
  function dash(me, D, ok) {
    var T = ok ? 1200 : 1120;
    track(me, T, { x: ok ? [[150, -12], [430, D - 8], [520, D + 8], [620, D + 10], [1060, 0]] : [[150, -12], [430, D - 8], [510, D], [600, D - 24], [980, 0]] });
    track(q(me, '.bod'), T, ok ? {
      y: [[150, 4], [300, -28], [430, -8], [520, 0], [620, 0], [850, -32], [1060, 0]], rx: [[150, 9], [300, -16], [430, -12], [540, -20], [620, -19], [850, 4], [1060, -4]],
      ry: [[150, -20], [430, -24], [530, 24], [620, 26], [900, 0]], sy: [[150, 0.93], [300, 1.04], [520, 0.96], [620, 0.97], [850, 1.03], [1070, 0.94]]
    } : {
      y: [[150, 4], [300, -28], [430, -8], [510, 0], [680, -30], [980, 0]], rx: [[150, 9], [300, -16], [500, -16], [640, 16], [980, -3]],
      ry: [[150, -20], [430, -24], [510, 12], [660, -14], [900, 0]], sy: [[150, 0.93], [300, 1.04], [510, 0.96], [680, 1.03], [990, 0.94]]
    });
    track(q(me, '.arm.r'), T, { rx: ok ? [[150, 140], [430, 168], [475, 110], [520, 62], [620, 38], [1000, 6]] : [[150, 140], [430, 168], [475, 110], [515, 78], [620, 135], [950, 8]] });
    track(q(me, '.needle'), T, { rx: ok ? [[150, -66], [430, -74], [475, -88], [520, -115], [620, -136], [1000, -8]] : [[150, -66], [430, -74], [475, -88], [515, -105], [620, -60], [950, 0]] });
    track(q(me, '.arm.l'), T, { rx: [[160, 35], [300, -48], [430, 30], [530, -52], [640, -46], [900, 18]] }, { blend: true });
    track(q(me, '.leg.l'), T, { rx: [[150, 12], [225, 46], [300, -42], [370, 44], [460, 38], [620, 36], [850, -24], [1050, 0]] });
    track(q(me, '.leg.r'), T, { rx: [[150, -8], [225, -42], [300, 46], [370, -42], [460, -40], [620, -38], [850, 26], [1050, 0]] });
    track(q(me, '.cape'), T, { rx: [[160, 4], [320, -52], [470, -40], [600, -8], [850, -34], [1080, -4]] }, { blend: true });
    return { hit: 505, end: T };
  }
  function cast(me) {   // jurus jarak jauh: angkat jarum ke langit, lalu tunjuk
    var T = 1300;
    track(me, T, { x: [[200, -8], [560, 16], [900, 14]] });
    track(q(me, '.bod'), T, { y: [[200, 5], [470, -38], [640, 0], [880, 0], [1050, -6]], rx: [[200, 6], [470, 7], [640, -17], [880, -15]], ry: [[200, -16], [470, -10], [640, 22], [880, 22]], sy: [[200, 0.91], [420, 1.06], [645, 0.93], [780, 1]] });
    track(q(me, '.arm.r'), T, { rx: [[200, 60], [430, 172], [530, 172], [645, 78], [880, 72]] });
    track(q(me, '.needle'), T, { rx: [[200, -60], [430, -144], [530, -144], [645, -122], [880, -118]] });
    track(q(me, '.arm.l'), T, { rx: [[200, -20], [450, 60], [645, -50], [880, -44]] }, { blend: true });
    track(q(me, '.leg.l'), T, { rx: [[200, 8], [450, 34], [645, 30], [880, 28]] });
    track(q(me, '.leg.r'), T, { rx: [[200, -8], [450, -22], [645, -32], [880, -30]] });
    track(q(me, '.cape'), T, { rx: [[200, -4], [470, -20], [600, -50], [880, -12]] }, { blend: true });
    return { hit: 660, end: T };
  }

  /* ---------- jurus ---------- */
  function clockFace() {
    var s = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#FEF3C7" opacity=".9" stroke="#F59E0B" stroke-width="6"/>', i;
    for (i = 0; i < 12; i++) s += '<rect x="47.5" y="9" width="5" height="' + (i % 3 ? 7 : 12) + '" fill="#B45309" transform="rotate(' + i * 30 + ' 50 50)"/>';
    return s + '</svg><i style="height:36%;width:6%;background:#E11D48"></i><i style="height:25%;width:8%;background:#2563EB"></i>';
  }
  var MOVES = {
    angin: function (l, x, y, u, H, c) { slash(l, x - 6, y, '#22D3EE', u * 1.5, -20, 440); slash(l, x + 8, y, '#67E8F9', u * 1.7, 70, 540); slash(l, x, y, '#A5F3FC', u * 1.9, 20, 640); burst(l, x, y, ['#A5F3FC', '#fff'], 8, u, 560); },
    hujan: function (l, x, y, u, H, c) {
      for (var i = 0; i < 7; i++) {
        var e = put(l, 'rain', x + (i - 3) * u * 0.2, y, 9, u * 0.75);
        e.innerHTML = '<svg viewBox="0 0 10 60" preserveAspectRatio="none"><path d="M3 0h4v42h3L5 60 0 42h3z" fill="' + (i % 2 ? '#F43F5E' : '#3B82F6') + '"/></svg>';
        play(e, [{ transform: 'translate(-40px,' + (-H) + 'px) rotate(-12deg)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'translate(0,0) rotate(-12deg)', opacity: 1, offset: 0.75 }, { transform: 'translate(0,4px) rotate(-12deg)', opacity: 0 }], 380, 400 + [3, 0, 5, 1, 6, 2, 4][i] * 45, 'ease-in');
      }
      burst(l, x, y + u * 0.3, ['#3B82F6', '#F43F5E', '#fff'], 10, u, 690);
    },
    sinar: function (l, x, y, u, H, c) {
      var e = put(l, 'beam', x, H / 2, u * 1.15, H);
      play(e, [{ transform: 'scaleX(0)', opacity: 0 }, { transform: 'scaleX(.15)', opacity: 1, offset: 0.25 }, { transform: 'scaleX(1)', opacity: 1, offset: 0.45 }, { transform: 'scaleX(.9)', opacity: 0.9, offset: 0.7 }, { transform: 'scaleX(0)', opacity: 0 }], 760, 420, 'ease-in-out');
      for (var i = 0; i < 8; i++) play(put(l, 'bit', x + (i - 3.5) * u * 0.14, y + u * 0.5, 9, 9, i % 2 ? '#FDE047' : '#FB923C'), [{ transform: 'translateY(0) scale(.4)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translateY(' + (-u * 1.5) + 'px) rotate(180deg) scale(1)', opacity: 0 }], 620, 560 + i * 35);
    },
    pusaran: function (l, x, y, u, H, c) {
      var e = put(l, 'dial', x, y, u * 1.9, u * 1.9); e.innerHTML = clockFace();
      play(e, [{ transform: 'scale(0) rotate(-120deg)', opacity: 0 }, { transform: 'scale(1) rotate(0deg)', opacity: 0.95, offset: 0.38 }, { transform: 'scale(1.05) rotate(20deg)', opacity: 0.95, offset: 0.66 }, { transform: 'scale(0) rotate(200deg)', opacity: 0 }], 900, 260, 'ease-in-out');
      [].forEach.call(e.querySelectorAll('i'), function (h, i) { h.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + (i ? 360 : 1440) + 'deg)' }], { duration: 900, delay: 260, easing: 'ease-in-out', fill: 'both' }); });
      burst(l, x, y, ['#FDE047', '#E11D48', '#2563EB', '#fff'], 14, u * 1.25, 680);
    }
  };

  function attack(arena, me, foe, o) {
    if (!me.animate || (calm && calm.matches)) return { hit: 80, end: 300, simple: true };
    var mx = me.offsetLeft + me.offsetWidth / 2, fx = foe.offsetLeft + foe.offsetWidth / 2, fy = foe.offsetTop + foe.offsetHeight * 0.5, u = foe.offsetHeight * 0.5;
    var l = layer(arena), far = o.ok && o.move && o.move !== 'angin', t;
    if (far) t = cast(me);
    else {
      t = dash(me, Math.max(40, fx - mx - u * 1.02), o.ok);
      var gy = me.offsetTop + me.offsetHeight * 0.92;
      for (var i = 0; i < 4; i++) play(put(l, 'bit', mx - 8, gy, 9, 9, '#E2E8F0'), [{ transform: 'translate(0,0) scale(.4)', opacity: 0.9 }, { transform: 'translate(' + (-14 - i * 13) + 'px,' + (-5 - (i % 2) * 11) + 'px) scale(1.3)', opacity: 0 }], 420, 170 + i * 35);
    }
    if (o.ok) {
      if (o.move && MOVES[o.move]) MOVES[o.move](l, fx, fy, u, arena.offsetHeight, o.color);
      else { slash(l, fx - 8, fy, o.color, u * 1.6, 0, 450); burst(l, fx - 10, fy, [o.color, '#FDE047', '#fff'], 8, u * 0.85, t.hit - 10); }
      shake(arena, t.hit);
      if (o.kill) {
        track(foe, 620, { x: [[70, 16], [180, 20]] }, { delay: t.hit });
        track(q(foe, '.bod'), 420, { y: [[90, -4], [240, -22], [420, -58]], rz: [[90, 8], [240, -6], [420, 30]], sx: [[70, 1.18], [170, 1.1], [420, 0.01]], sy: [[70, 0.8], [170, 1.14], [420, 0.01]], sz: [[420, 0.01]] }, { delay: t.hit, fill: 'forwards' });
        burst(l, fx, fy, o.foeColors, 14, u * 1.3, t.hit + 290);
        t.gone = t.hit + 430;
      } else {
        track(foe, 560, { x: [[80, 20], [190, 22], [380, -4]] }, { delay: t.hit });
        track(q(foe, '.bod'), 560, { rz: [[80, 9], [240, -5], [390, 3]], sx: [[70, 1.16], [210, 0.94], [360, 1.04]], sy: [[70, 0.82], [210, 1.08], [360, 0.97]] }, { delay: t.hit });
      }
    } else {
      var s = put(l, 'ward', fx - u * 0.62, fy, u * 0.5, u * 1.3);
      play(s, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 0.95, offset: 0.3 }, { transform: 'scale(1)', opacity: 0.8, offset: 0.65 }, { transform: 'scale(1.15)', opacity: 0 }], 520, 360, 'ease-out');
      burst(l, fx - u * 0.7, fy, ['#E2E8F0', '#fff', '#CBD5E1'], 6, u * 0.6, t.hit);
      track(q(foe, '.bod'), 480, { sx: [[90, 1.1], [240, 0.98]], sy: [[90, 1.07], [240, 0.99]] }, { delay: t.hit - 90 });
    }
    return t;
  }

  function appear(actor) { if (!(calm && calm.matches)) track(q(actor, '.bod'), 480, { y: [[0, 10], [210, -14]], sx: [[0, 0.05], [220, 1.14], [350, 0.96]], sy: [[0, 0.05], [220, 1.14], [350, 0.96]], sz: [[0, 0.05], [220, 1]] }); }

  // koin balok terbang dari Kabut ke penghitung koin
  function coins(from, to, n) {
    if (!document.body.animate || (calm && calm.matches)) return;
    var a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), x = a.left + a.width / 2, y = a.top + a.height / 2;
    for (var i = 0; i < n; i++) {
      var c = document.createElement('div'); c.className = 'coin fly'; c.style.left = x - 11 + 'px'; c.style.top = y - 11 + 'px'; document.body.appendChild(c);
      var sx = (i - (n - 1) / 2) * 24;
      play(c, [{ transform: 'translate(0,0) scale(.3)', opacity: 0 }, { transform: 'translate(' + sx + 'px,-34px) scale(1.1)', opacity: 1, offset: 0.3, easing: 'ease-in' }, { transform: 'translate(' + (b.left + b.width / 2 - x) + 'px,' + (b.top + b.height / 2 - y) + 'px) scale(.7)', opacity: 1 }], 640, i * 70, 'linear');
    }
  }

  window.PWFx = { attack: attack, appear: appear, coins: coins };
})();
