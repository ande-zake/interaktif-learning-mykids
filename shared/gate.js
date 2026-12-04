/*
 * KODE AKSES SEDERHANA
 * ====================
 * Saat pertama kali membuka situs, pengguna diminta memasukkan kode akses.
 * Setelah benar, perangkat itu diingat (localStorage) sehingga tidak ditanya lagi.
 *
 * CATATAN: ini hanya penghalang ringan agar tidak sembarang orang membuka,
 * BUKAN pengaman sungguhan (situs GitHub Pages tetap file statis publik).
 *
 * Mengganti kode: ubah ACCESS_HASH di bawah menjadi hasil hashCode('KODE-BARU')
 * (jalankan TamanGate.hash('KODE-BARU') di console browser). Semua perangkat
 * akan diminta memasukkan kode baru.
 */
(function () {
  'use strict';

  var ACCESS_HASH = '1dfo6ht';      // = TamanGate.hash('PINTAR4')
  var KEY = 'tamanBelajar_access';

  // hash sederhana (bukan kriptografi), cukup agar kode tidak tertulis polos
  function hash(s) {
    s = String(s || '').trim().toUpperCase();
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function granted() {
    try { return localStorage.getItem(KEY) === ACCESS_HASH; } catch (e) { return false; }
  }

  window.TamanGate = {
    hash: hash,
    lock: function () { try { localStorage.removeItem(KEY); } catch (e) { /* abaikan */ } location.reload(); }
  };

  if (granted()) return;

  // sembunyikan isi halaman sampai kode benar
  var css = document.createElement('style');
  css.textContent =
    'html.gate-locked body > *:not(#taman-gate) { display: none !important; }' +
    '#taman-gate { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 20px;' +
    '  background: linear-gradient(180deg, #EFF6FF 0%, #FEF3C7 100%); font-family: "Comic Sans MS", "Chalkboard SE", "Arial Rounded MT Bold", sans-serif; color: #1E293B; }' +
    '#taman-gate .box { background: #FFFFFF; border: 4px solid #FFFFFF; border-radius: 28px; box-shadow: 0 12px 30px rgba(0,0,0,0.12); padding: 26px 22px; width: min(400px, 100%); text-align: center; }' +
    '#taman-gate .logo { font-size: 54px; }' +
    '#taman-gate h1 { margin: 6px 0; font-size: 26px; }' +
    '#taman-gate p { margin: 6px 0 14px; color: #475569; font-size: 16px; }' +
    '#taman-gate input { width: 100%; font: inherit; font-size: 24px; font-weight: bold; text-align: center; letter-spacing: 3px; text-transform: uppercase;' +
    '  padding: 12px; border-radius: 16px; border: 3px solid #E2E8F0; outline: none; }' +
    '#taman-gate input:focus { border-color: #F2665E; }' +
    '#taman-gate button { margin-top: 14px; width: 100%; min-height: 56px; font: inherit; font-size: 20px; font-weight: bold; color: #FFFFFF;' +
    '  background: #F2665E; border: none; border-radius: 16px; box-shadow: 0 5px 0 #C2413A; cursor: pointer; }' +
    '#taman-gate button:active { transform: translateY(3px); box-shadow: 0 2px 0 #C2413A; }' +
    '#taman-gate .err { color: #B91C1C; font-weight: bold; min-height: 1.4em; margin: 10px 0 0; }' +
    '#taman-gate .shake { animation: gateShake 0.4s; }' +
    '@keyframes gateShake { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }';
  document.head.appendChild(css);
  document.documentElement.classList.add('gate-locked');

  function show() {
    var gate = document.createElement('div');
    gate.id = 'taman-gate';
    gate.innerHTML =
      '<form class="box" autocomplete="off">' +
        '<div class="logo">🎒🔐</div>' +
        '<h1>Taman Belajar Petualang</h1>' +
        '<p>Masukkan <b>kode akses</b> dari orang tua atau guru untuk mulai belajar.</p>' +
        '<input type="text" inputmode="text" autocapitalize="characters" spellcheck="false" placeholder="KODE" aria-label="Kode akses">' +
        '<button type="submit">Masuk 🚀</button>' +
        '<div class="err" aria-live="polite"></div>' +
      '</form>';
    document.body.appendChild(gate);
    var form = gate.querySelector('form'), input = gate.querySelector('input'), err = gate.querySelector('.err');
    input.focus();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (hash(input.value) === ACCESS_HASH) {
        try { localStorage.setItem(KEY, ACCESS_HASH); } catch (x) { /* abaikan */ }
        document.documentElement.classList.remove('gate-locked');
        gate.remove();
      } else {
        err.textContent = 'Kode belum tepat, coba lagi ya.';
        form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
        input.select();
      }
    });
  }

  if (document.body) show();
  else document.addEventListener('DOMContentLoaded', show);
})();
