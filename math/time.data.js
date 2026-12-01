/*
 * MATH · UNIT 2 TIME AND TIMETABLES (EASE 1, 2 soal)
 * 2.1 Time · 2.2 Timetables and time intervals
 */
(function () {
  var M = window.TamanMath;
  var BUS =
    '<table class="tt-sched"><caption>🚌 Bus timetable</caption>' +
    '<thead><tr><th>Bus stop</th><th>Bus 1</th><th>Bus 2</th><th>Bus 3</th></tr></thead><tbody>' +
    '<tr><td>Station</td><td>08:15</td><td>09:45</td><td>11:20</td></tr>' +
    '<tr><td>Park</td><td>08:40</td><td>10:10</td><td>11:45</td></tr>' +
    '<tr><td>Zoo</td><td>09:05</td><td>10:35</td><td>12:10</td></tr>' +
    '</tbody></table>';
  window.TIME_BUS_TABLE = BUS;

  window.TOPIC_QUESTIONS = window.TOPIC_QUESTIONS || {};
  window.TOPIC_QUESTIONS['math/time'] = [
    // 2.1 Time
    {
      id: 'ti-01', type: 'mcq', level: 1,
      q: 'What time does the clock show?',
      qId: 'Jam berapa yang ditunjukkan jam ini?',
      visual: M.clockSVG('03:45', 160),
      options: ['3:45', '9:15', '4:45', '3:09'], answer: '3:45',
      hint: 'Jarum pendek (jam) di antara 3 dan 4. Jarum panjang di angka 9 = 45 menit.',
      help: { widget: 'clock', params: { time: '03:45', mode: 'show' }, caption: 'Jarum panjang di 9 → 45 minutes.' },
      explain: 'The minute hand on 9 means 45 minutes. The hour hand is just before 4, so it is 3:45 (quarter to four).'
    },
    {
      id: 'ti-02', type: 'mcq', level: 1,
      q: 'Write <b>7:30 p.m.</b> as a 24-hour time.',
      qId: 'Tulis 7:30 p.m. (malam) dalam format 24 jam.',
      options: ['07:30', '17:30', '19:30', '21:30'], answer: '19:30', keepOrder: true,
      hint: 'Untuk waktu p.m. (siang/malam), tambahkan 12 pada jamnya.',
      help: { widget: 'clock', params: { time: '19:30' }, caption: 'Lihat baris 12-hour dan 24-hour.' },
      explain: '7 + 12 = 19, so 7:30 p.m. = 19:30.'
    },
    {
      id: 'ti-03', type: 'mcq', level: 1,
      q: 'Write <b>14:20</b> as a 12-hour time.',
      qId: 'Tulis 14:20 dalam format 12 jam.',
      options: ['2:20 a.m.', '2:20 p.m.', '4:20 p.m.', '12:20 p.m.'], answer: '2:20 p.m.',
      hint: 'Kurangi 12 dari jamnya. Setelah jam 12 siang berarti p.m.',
      help: { widget: 'clock', params: { time: '14:20' }, caption: 'Lihat baris 12-hour.' },
      explain: '14 − 12 = 2, and it is after midday, so 2:20 p.m.'
    },
    {
      id: 'ti-04', type: 'short', level: 1,
      q: 'How many minutes are there in <b>2 hours</b>?',
      qId: 'Ada berapa menit dalam 2 jam?',
      answer: ['120', '120 minutes'],
      hint: '1 jam = 60 menit.',
      help: { widget: 'time-jumps', params: { from: '10:00', to: '12:00' }, caption: '2 lompatan masing-masing 1 jam.' },
      explain: '2 × 60 = 120 minutes.'
    },
    {
      id: 'ti-05', type: 'mcq', level: 1,
      q: '90 minutes is the same as…',
      qId: '90 menit sama dengan…',
      options: ['1 hour 30 minutes', '1 hour 90 minutes', '9 hours', '1 hour 10 minutes'], answer: '1 hour 30 minutes',
      hint: '90 = 60 + 30.',
      help: { widget: 'time-jumps', params: { from: '10:00', to: '11:30' }, caption: 'Lihat totalnya.' },
      explain: '90 minutes = 60 minutes + 30 minutes = 1 hour 30 minutes.'
    },
    {
      id: 'ti-06', type: 'mcq', level: 2,
      q: 'Which digital time shows <b>twenty-five to six</b>?',
      qId: 'Waktu digital mana yang menunjukkan "dua puluh lima menit menuju jam enam"?',
      options: ['6:25', '5:35', '6:35', '5:25'], answer: '5:35',
      hint: '"to six" berarti belum jam 6. 60 − 25 = …',
      help: { widget: 'clock', params: { time: '05:35', mode: 'show' }, caption: 'Lihat jarum panjangnya.' },
      explain: '25 minutes to 6 = 60 − 25 = 35 minutes past 5 → 5:35.'
    },
    {
      id: 'ti-07', type: 'short', level: 1,
      q: 'How many days are there in <b>3 weeks</b>?',
      qId: 'Ada berapa hari dalam 3 minggu?',
      answer: ['21', '21 days'],
      hint: '1 minggu = 7 hari.',
      explain: '3 × 7 = 21 days.'
    },
    {
      id: 'ti-08', type: 'mcq', level: 2,
      q: 'Which time is the <b>latest</b> in the day?',
      qId: 'Waktu mana yang paling sore/paling akhir dalam sehari?',
      options: ['9:50 a.m.', '13:10', '12:45', '2:30 p.m.'], answer: '2:30 p.m.',
      hint: 'Ubah semuanya ke format 24 jam dulu.',
      help: { widget: 'clock', params: { time: '14:30' }, caption: '2:30 p.m. = 14:30' },
      explain: '9:50 a.m. = 09:50, 12:45, 13:10, 2:30 p.m. = 14:30. The latest is 14:30.'
    },
    // 2.2 Time intervals & timetables
    {
      id: 'ti-09', type: 'mcq', level: 2,
      q: 'A film starts at 16:45. It lasts <b>1 hour 30 minutes</b>. What time does it end?',
      qId: 'Film mulai pukul 16:45 dan berlangsung 1 jam 30 menit. Jam berapa film selesai?',
      options: ['17:15', '18:15', '18:45', '17:75'], answer: '18:15',
      hint: '16:45 + 1 jam = 17:45. Lalu + 30 menit.',
      help: { widget: 'time-jumps', params: { from: '16:45', to: '18:15' }, caption: 'Lompat ke jam bulat dulu.' },
      explain: '16:45 + 1 h = 17:45, + 15 min = 18:00, + 15 min = 18:15.'
    },
    {
      id: 'ti-10', type: 'short', level: 3,
      q: 'A bus leaves at 09:40 and arrives at 11:15. How long is the journey? (Answer in minutes.)',
      qId: 'Bus berangkat 09:40 dan tiba 11:15. Berapa lama perjalanannya? (Jawab dalam menit.)',
      answer: ['95', '95 minutes', '95 min', '1 hour 35 minutes', '1 h 35 min'],
      hint: '09:40 → 10:00 = 20 min. 10:00 → 11:00 = 60 min. 11:00 → 11:15 = 15 min.',
      help: { widget: 'time-jumps', params: { from: '09:40', to: '11:15' }, caption: 'Jumlahkan semua lompatan.' },
      explain: '20 + 60 + 15 = 95 minutes (1 hour 35 minutes).'
    },
    {
      id: 'ti-11', type: 'mcq', level: 2,
      q: 'Look at the timetable. Sam must arrive at the Zoo <b>before 11:00</b>. Which is the <b>latest</b> bus he can catch from the Station?',
      qId: 'Lihat jadwal. Sam harus tiba di Zoo sebelum 11:00. Bus paling akhir mana yang bisa ia naiki dari Station?',
      visual: BUS,
      options: ['08:15', '09:45', '11:20', '10:35'], answer: '09:45',
      hint: 'Cari baris Zoo: bus mana yang tiba sebelum 11:00? Lalu lihat jam berangkatnya di baris Station.',
      explain: 'Bus 2 arrives at the Zoo at 10:35 (before 11:00). It leaves the Station at 09:45. Bus 3 arrives at 12:10, too late.'
    },
    {
      id: 'ti-12', type: 'mcq', level: 2,
      q: 'Look at the timetable. How long does Bus 1 take to go from the Station to the Zoo?',
      qId: 'Lihat jadwal. Berapa lama Bus 1 dari Station ke Zoo?',
      visual: BUS,
      options: ['50 minutes', '25 minutes', '1 hour 5 minutes', '90 minutes'], answer: '50 minutes',
      hint: 'Dari 08:15 sampai 09:05.',
      help: { widget: 'time-jumps', params: { from: '08:15', to: '09:05' }, caption: 'Hitung lompatannya.' },
      explain: '08:15 → 09:00 = 45 min, 09:00 → 09:05 = 5 min. Total 50 minutes.'
    },
    {
      id: 'ti-13', type: 'mcq', level: 2,
      q: 'Lia gets to the Park bus stop at 10:00. What time will she arrive at the Zoo?',
      qId: 'Lia tiba di halte Park pukul 10:00. Jam berapa ia akan tiba di Zoo?',
      visual: BUS,
      options: ['10:10', '10:35', '12:10', '09:05'], answer: '10:35',
      hint: 'Bus berikutnya dari Park setelah 10:00 adalah pukul …',
      explain: 'The next bus from the Park is at 10:10 (Bus 2). It arrives at the Zoo at 10:35.'
    },
    {
      id: 'ti-14', type: 'essay', level: 3,
      q: 'Explain how to work out the time from <b>10:45</b> to <b>12:20</b>.',
      qId: 'Jelaskan cara menghitung lama waktu dari 10:45 sampai 12:20.',
      hint: 'Lompat ke jam bulat dulu, lalu per jam, lalu sisa menitnya.',
      help: { widget: 'time-jumps', params: { from: '10:45', to: '12:20' }, caption: 'Lihat lompatannya.' },
      model: 'First I count from 10:45 to 11:00, that is 15 minutes. Then from 11:00 to 12:00 is 1 hour. Then from 12:00 to 12:20 is 20 minutes. 15 min + 1 hour + 20 min = 1 hour 35 minutes.',
      modelId: 'Hitung dari 10:45 ke 11:00 = 15 menit. Dari 11:00 ke 12:00 = 1 jam. Dari 12:00 ke 12:20 = 20 menit. Totalnya 1 jam 35 menit.',
      checklist: ['10:45 → 11:00 = 15 minutes', '11:00 → 12:00 = 1 hour', '12:00 → 12:20 = 20 minutes', 'Total = 1 hour 35 minutes'],
      explain: 'Metode lompat (counting on).'
    }
  ];
})();
