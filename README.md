# Taman Belajar Petualang 🎒

Web belajar interaktif untuk persiapan ujian **Cambridge Primary Stage 4 (Grade 4) — EASE 1 Semester 1**:
Math, Science, dan English. Dibuat untuk iPad (Safari) dan di-host statis di GitHub Pages, tanpa build tools.

## Isi

| Mapel | Bahasan (sesuai kisi-kisi EASE 1) |
|---|---|
| 🔢 Math (25 soal) | Numbers · Time & timetables · Addition & subtraction (+13.1) · Multiplication, multiples & factors · 2D shapes · Fractions & percentages (7, 11, 13.2) · 3D shapes & nets · Area & perimeter · *(plus game lama: Kotak Misteri Persamaan, Jago Pecahan)* |
| 🔬 Science (25 soal) | Unit 1 Living things · Unit 2 Energy · Unit 3 Materials |
| 🌍 English (30 soal) | Grammar Unit 1–5 · Vocabulary · Reading · Listening · Writing |
| 🎯 Mock Ujian | Simulasi per mapel dengan jumlah soal per topik seperti kisi-kisi, hasil per topik + pembahasan |
| ⭐ Progres | Bintang per bahasan, skor Mock Ujian, daftar bahasan yang perlu diulang |

Setiap bahasan punya **📖 Penjelasan** (langkah interaktif dalam Bahasa Indonesia + istilah Inggris)
dan **✏️ Latihan** (soal bahasa Inggris seperti ujian: pilihan ganda, isian, uraian dengan checklist,
tombol 🔊 baca soal, 🇮🇩 terjemahan, 💡 petunjuk dan 🎬 ilustrasi interaktif).

**Bahasa soal 🇬🇧 EN / 🇮🇩 ID**: default English seperti ujian Cambridge. Mode ID mengganti soal, pilihan,
pembahasan, dan checklist (Math & Science; terjemahan di `<bahasan>.id.js`). Untuk English hanya perintah
yang diterjemahkan. Latihan dalam mode ID maksimal ⭐⭐. Mock Ujian selalu English.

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
math/ science/ english/   <bahasan>.html + <bahasan>.data.js (widget & bank soal) + <bahasan>.id.js (terjemahan)
```

Lihat `.cursorrules/begin.md` untuk aturan menambah bahasan baru.
