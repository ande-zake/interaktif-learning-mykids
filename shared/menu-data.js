/*
 * DAFTAR MENU TAMAN BELAJAR PETUALANG
 * ------------------------------------
 * Satu-satunya tempat untuk menambah / membuka modul.
 * - href   : path dari root repo (tanpa "../").
 * - status : 'ready' = bisa dimainkan, 'soon' = tampil terkunci "Segera Hadir".
 * - maxStars : jumlah bintang maksimal modul (dipakai untuk progres).
 * Untuk membuka modul baru: buat file-nya, lalu ganti status menjadi 'ready'.
 */
window.TAMAN_MENU = {
  subjects: [
    {
      id: 'math',
      name: 'Matematika',
      nickname: 'Matematika Ajaib',
      emoji: '🔢',
      folder: 'math',
      theme: 'math',
      tagline: 'Angka, pecahan, ukuran, dan bangun datar!',
      chapters: [
        {
          title: 'Bilangan Cacah sampai 10.000',
          emoji: '🧮',
          modules: [
            { id: 'math/nilai-tempat', title: 'Nilai Tempat & Pembulatan', icon: '🏷️', desc: 'Ribuan, ratusan, puluhan, satuan, lalu bulatkan!', href: 'math/nilai-tempat.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Operasi Hitung',
          emoji: '⚖️',
          modules: [
            { id: 'math/persamaan', title: 'Kotak Misteri Persamaan', icon: '🎁', desc: 'Geser kartu angka melewati tanda = untuk membuka kotak rahasia!', href: 'math/persamaan-simple.html', status: 'ready', maxStars: 12 }
          ]
        },
        {
          title: 'Pecahan, Desimal & Persen',
          emoji: '🍕',
          modules: [
            { id: 'math/pecahan', title: 'Jago Pecahan & Persen', icon: '🍕', desc: 'Pecahan senilai, desimal, dan persen lewat permainan seru!', href: 'math/pecahan.html', status: 'ready', maxStars: 15 }
          ]
        },
        {
          title: 'Faktor & Kelipatan',
          emoji: '🌳',
          modules: [
            { id: 'math/faktor-kelipatan', title: 'Pohon Faktor & Kelipatan', icon: '🌳', desc: 'Cari faktor dan kelipatan sebuah bilangan.', href: 'math/faktor-kelipatan.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Pengukuran',
          emoji: '📏',
          modules: [
            { id: 'math/pengukuran', title: 'Ukur Panjang & Berat', icon: '📏', desc: 'km, m, cm, kg, g: tangga satuan yang seru.', href: 'math/pengukuran.html', status: 'soon', maxStars: 9 },
            { id: 'math/waktu', title: 'Jam & Waktu', icon: '⏰', desc: 'Baca jam dan hitung lama waktu.', href: 'math/waktu.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Bangun Datar',
          emoji: '🔷',
          modules: [
            { id: 'math/bangun-datar', title: 'Keliling & Luas', icon: '🔷', desc: 'Hitung keliling dan luas persegi & persegi panjang.', href: 'math/bangun-datar.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Data & Diagram',
          emoji: '📊',
          modules: [
            { id: 'math/diagram', title: 'Baca Diagram', icon: '📊', desc: 'Diagram gambar dan diagram batang.', href: 'math/diagram.html', status: 'soon', maxStars: 9 }
          ]
        }
      ]
    },
    {
      id: 'science',
      name: 'IPAS',
      nickname: 'Sains & Alam Cilik',
      emoji: '🌱',
      folder: 'science',
      theme: 'science',
      tagline: 'Tumbuhan, wujud zat, gaya, dan energi!',
      chapters: [
        {
          title: 'Tumbuhan, Sumber Kehidupan',
          emoji: '🌿',
          modules: [
            { id: 'science/bagian-tumbuhan', title: 'Bagian Tumbuhan & Fotosintesis', icon: '🌻', desc: 'Seret label ke akar, batang, daun, dan bunga.', href: 'science/bagian-tumbuhan.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Wujud Zat & Perubahannya',
          emoji: '🧊',
          modules: [
            { id: 'science/wujud-zat', title: 'Padat, Cair, Gas', icon: '🧊', desc: 'Sortir benda dan kenali mencair, membeku, menguap.', href: 'science/wujud-zat.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Gaya di Sekitar Kita',
          emoji: '🧲',
          modules: [
            { id: 'science/gaya', title: 'Tebak Jenis Gaya', icon: '🧲', desc: 'Gaya otot, gesek, magnet, dan gravitasi.', href: 'science/gaya.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Energi & Perubahannya',
          emoji: '⚡',
          modules: [
            { id: 'science/energi', title: 'Petualangan Energi', icon: '⚡', desc: 'Cocokkan sumber energi dan perubahannya.', href: 'science/energi.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Bonus: Luar Angkasa',
          emoji: '🪐',
          modules: [
            { id: 'science/tata-surya', title: 'Jelajah Tata Surya', icon: '🪐', desc: 'Kunjungi planet Mars, Jupiter, dan Saturnus!', href: 'science/tata-surya.html', status: 'soon', maxStars: 9 }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      nickname: 'English Adventure',
      emoji: '🌍',
      folder: 'english',
      theme: 'english',
      tagline: 'Greetings, animals, family, and time!',
      chapters: [
        {
          title: 'Greetings & Introduction',
          emoji: '👋',
          modules: [
            { id: 'english/greetings', title: 'Hello, Friends!', icon: '👋', desc: 'Pilih jawaban yang tepat dalam percakapan.', href: 'english/greetings.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Numbers & Colors',
          emoji: '🎨',
          modules: [
            { id: 'english/numbers-colors', title: 'Listen & Tap', icon: '🎨', desc: 'Dengarkan angka atau warna, lalu ketuk jawabannya.', href: 'english/numbers-colors.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Animals',
          emoji: '🦁',
          modules: [
            { id: 'english/animals', title: 'Tebak Nama Hewan', icon: '🦁', desc: 'Kosakata binatang dan suaranya dalam Bahasa Inggris.', href: 'english/animals.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Family & Body Parts',
          emoji: '👨‍👩‍👧',
          modules: [
            { id: 'english/family-body', title: 'My Family & My Body', icon: '👨‍👩‍👧', desc: 'Seret kata ke gambar yang tepat.', href: 'english/family-body.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'Days, Months & Time',
          emoji: '⏰',
          modules: [
            { id: 'english/telling-time', title: 'Telling Time', icon: '⏰', desc: 'Putar jarum jam dan sebutkan waktunya.', href: 'english/telling-time.html', status: 'soon', maxStars: 9 }
          ]
        },
        {
          title: 'My House & School',
          emoji: '🏫',
          modules: [
            { id: 'english/house-school', title: 'Find the Things', icon: '🏫', desc: 'Cari benda di dalam gambar ruangan.', href: 'english/house-school.html', status: 'soon', maxStars: 9 }
          ]
        }
      ]
    }
  ],

  // Tombol khusus di dashboard
  specials: [
    { id: 'misi-ujian', title: 'Misi Ujian', icon: '🎯', desc: 'Latihan soal campuran Matematika, IPAS & English.', href: 'misi-ujian.html', status: 'soon' },
    { id: 'progres', title: 'Progres Bintangku', icon: '⭐', desc: 'Lihat bab mana yang sudah jago dan mana yang perlu diulang.', href: 'progres.html', status: 'soon' }
  ]
};
