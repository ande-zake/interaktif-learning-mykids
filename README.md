# Taman Belajar Petualang 🎒

Web belajar interaktif untuk persiapan ujian **Cambridge Primary Stage 4 (Grade 4) — EASE 1 Semester 1**:
Math, Science, dan English. Dibuat untuk iPad (Safari) dan di-host statis di GitHub Pages, tanpa build tools.

## Isi

| Mapel | Bahasan (sesuai kisi-kisi EASE 1) |
|---|---|
| 🔢 Math (25 soal) | Numbers · Time & timetables · Addition & subtraction (+13.1) · Multiplication, multiples & factors · 2D shapes · Fractions & percentages (7, 11, 13.2) · 3D shapes & nets · Area & perimeter · *(plus game lama: Kotak Misteri Persamaan, Jago Pecahan)* |
| 🔬 Science (25 soal) | Unit 1 Living things · Unit 2 Energy · Unit 3 Materials |
| 🌍 English (30 soal) | Grammar Unit 1–5 · Vocabulary · Reading · Listening · Writing |
| 🏝️ Game Penjaga Angka | Petualangan untuk semua materi Math: satu pulau per materi, soalnya dari bank soal yang sama · Gua Campuran (10 soal harian, yang pernah salah dulu), Menara EASE (50 soal ujian asli), Naga Kabut (pertarungan akhir) · *(plus Penjaga Waktu: game khusus jam)* |
| 🔑 Basic Grammar (English) | Tata bahasa dasar yang dijelaskan dengan logika: siapa subjeknya (am, is, are), rahasia huruf S (she plays), dan S pindah rumah (she has → she does not have). Anak menggeser sendiri huruf S dari kata kerja ke DO. Lanjut ke Drill 12 Gembok: 5 jawaban benar membuka satu gembok, soalnya selalu berganti, dan ada catatan untuk orang tua (`english/basic-be.html`, `basic-s.html`, `basic-does.html`, `basic-drill.html`) |
| ⚙️ Story Machine (Math, 3D) | Soal cerita menjadi rumus. Anak memahami cerita tanpa angka, menyusun balok, menjawab dua pertanyaan (bagiannya sama besar? totalnya sudah tahu?), memilih + − × ÷, lalu menghitung dengan angka yang dipecah. Penjumlahan dan pengurangan memakai papan ratusan, puluhan, satuan. Tambah: pecah kedua angka, gabungkan yang sejenis, tukar 10 menjadi 1. Kurang: tanya "cukup?", kalau tidak tukar 1 menjadi 10 (ada latihan bertahap untuk keduanya). Rumus yang salah menghasilkan dunia yang aneh. 4 cerita dari soal EASE dan 6 soal cepat, dengan catatan untuk orang tua (`math/story-machine.html`) |
| 🐉 Sneaky S (English, 3D) | Contoh pelajaran grammar sebagai adegan hidup. Anak melempar huruf S dari kata kerja ke DO, menekan GO, lalu dunia 3D menuruti kalimatnya: kucing berhenti berlari, peti emas menjadi kosong, badai reda. 6 adegan, tanpa batas waktu (`english/sneaky.html`) |
| 🏗️ Game Dream Builders | Math, Science, dan English dalam satu game: pilih tokoh, pilih impian, kumpulkan Build Points dari soal, beli perlengkapan, pasang sendiri lewat kegiatan tangan (menuang air, menimbang, memutar jam, mengelompokkan hewan), lalu lihat adegan sinematiknya. Di kota ada warga yang minta tolong setiap hari, Oops si tukang ceroboh yang kesalahannya harus ditemukan, Discovery Book berisi 40 penemuan, serta nama, warna, dan kartu pos untuk bangunan sendiri. Ada lima impian: Dream Aquarium, Pet Clinic, Space Station, Chocolate Café, Eco House (`dream/dream-builders.html`, laporan orang tua ada di dalamnya dan di halaman Progres) |
| 🔍 Pemeriksa Soal | Untuk orang tua: semua soal Math beserta jawaban, penjelasan, dan pemeriksaan otomatis (`math/periksa-soal.html`, tautannya ada di laporan orang tua) |
| 🎯 Mock Ujian | Simulasi per mapel dengan jumlah soal per topik seperti kisi-kisi, hasil per topik + pembahasan |
| ⭐ Progres | Bintang per bahasan, skor Mock Ujian, daftar bahasan yang perlu diulang |

Setiap bahasan punya **📖 Penjelasan** (langkah interaktif dalam Bahasa Indonesia + istilah Inggris)
dan **✏️ Latihan** (soal bahasa Inggris seperti ujian: pilihan ganda, isian, uraian dengan checklist,
tombol 🔊 baca soal, 🇮🇩 terjemahan, 💡 petunjuk dan 🎬 ilustrasi interaktif).

**Bahasa soal 🇬🇧 EN / 🇮🇩 ID**: default English seperti ujian Cambridge. Mode ID mengganti soal, pilihan,
pembahasan, dan checklist (Math & Science; terjemahan di `<bahasan>.id.js`). Untuk English hanya perintah
yang diterjemahkan. Latihan dalam mode ID maksimal ⭐⭐. Mock Ujian selalu English.

**Bank soal besar**: Latihan bisa dipilih 10 / 20 / 30 soal. Math punya generator soal acak tanpa batas
(`math/generators.js`, angka baru setiap kali dibuka). Science dan English punya soal tambahan di
`science/bank-extra.js` dan `english/bank-extra.js`. Soal (atau jenis soal) yang salah diulang duluan.

**Kode akses**: semua halaman meminta kode akses sekali per perangkat (`shared/gate.js`). Ini hanya
penyaring sederhana, bukan keamanan sungguhan. Untuk mengganti kode: buka situs, buka Console browser,
jalankan `TamanGate.hash('KODE-BARU')`, lalu salin hasilnya ke `ACCESS_HASH` di `shared/gate.js`.
Tombol "🔐 Keluar" di halaman Progres meminta kode lagi.

## Menjalankan di komputer

```powershell
python -m http.server 8765
```

Lalu buka http://localhost:8765

## Deploy ke GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.

## Struktur

```
index.html, misi-ujian.html, progres.html
shared/   menu-data.js (daftar menu), progress.js (bintang), topic.js (mesin bahasan & latihan),
          math-widgets.js, english-widgets.js, *.css
math/penjaga-*     game Penjaga Angka dan Penjaga Waktu (bagian bersama: penjaga.inti.js, penjaga.jurus.js + .css, penjaga.suara.js, penjaga-waktu.figur/fx/dunia/misi.js)
dream/             game Dream Builders: mesin.js (3D), suara.js, alat.js (benda bersama), panggung.js (adegan), soal.js, tangan*.js (kegiatan tangan), kota*.js (warga, Oops, Discovery Book, kartu pos), game.js (layar), goal-*.js (satu file per impian)
math/ science/ english/   <bahasan>.html + <bahasan>.data.js (widget & bank soal) + <bahasan>.id.js (terjemahan)
```

Lihat `.cursorrules/begin.md` untuk aturan menambah bahasan baru.
