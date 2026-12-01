/*
 * PROGRES BINTANG BERSAMA (localStorage)
 * --------------------------------------
 * Dipakai oleh dashboard, halaman mapel, dan setiap modul.
 *
 * Di dalam modul (contoh):
 *   <script src="../shared/progress.js"></script>
 *   TamanProgress.setStars('math/pecahan', 7, 15);   // bintang saat ini / maksimal
 *   TamanProgress.getData('math/persamaan');          // data tambahan milik modul
 *   TamanProgress.setData('math/persamaan', {...});
 *
 * Semua akses dibungkus try/catch agar halaman tetap jalan
 * walau localStorage diblokir (mis. mode privat Safari).
 */
(function () {
  var KEY = 'tamanBelajar_progress_v1';

  function readAll() {
    try {
      var raw = localStorage.getItem(KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object' && parsed.modules) return parsed;
    } catch (e) { /* abaikan */ }
    return { modules: {} };
  }

  function writeAll(all) {
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch (e) { /* abaikan */ }
  }

  function getModule(id) {
    return readAll().modules[id] || null;
  }

  function updateModule(id, patch) {
    var all = readAll();
    var current = all.modules[id] || { stars: 0, max: 0, data: {} };
    for (var k in patch) current[k] = patch[k];
    current.updated = Date.now();
    all.modules[id] = current;
    writeAll(all);
    return current;
  }

  window.TamanProgress = {
    getStars: function (id) {
      var m = getModule(id);
      return m ? (m.stars || 0) : 0;
    },
    setStars: function (id, stars, max) {
      var patch = { stars: Math.max(0, stars | 0) };
      if (max) patch.max = max;
      return updateModule(id, patch);
    },
    getData: function (id) {
      var m = getModule(id);
      return (m && m.data) || {};
    },
    setData: function (id, data) {
      return updateModule(id, { data: data || {} });
    },
    resetModule: function (id) {
      var all = readAll();
      delete all.modules[id];
      writeAll(all);
    },
    resetAll: function () {
      writeAll({ modules: {} });
    },

    /* Bahasa soal latihan: 'en' (default, seperti ujian Cambridge) atau 'id' */
    getLang: function () {
      try { return localStorage.getItem('tamanBelajar_lang') === 'id' ? 'id' : 'en'; } catch (e) { return 'en'; }
    },
    setLang: function (lang) {
      try { localStorage.setItem('tamanBelajar_lang', lang === 'id' ? 'id' : 'en'); } catch (e) { /* abaikan */ }
    },

    /* Ringkasan bintang untuk satu mapel berdasarkan TAMAN_MENU */
    subjectSummary: function (subject) {
      var res = { stars: 0, max: 0, ready: 0, soon: 0 };
      subject.chapters.forEach(function (ch) {
        ch.modules.forEach(function (mod) {
          if (mod.status === 'ready') {
            res.ready++;
            res.max += mod.maxStars || 0;
            res.stars += Math.min(window.TamanProgress.getStars(mod.id), mod.maxStars || 0);
          } else {
            res.soon++;
          }
        });
      });
      return res;
    }
  };
})();
