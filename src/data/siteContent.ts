export interface RangeQuestion {
  id: string;
  labelPrefix: string;
  boldWord: string;
  labelSuffix: string;
  stickerEmoji: string;
  whatsappLabel: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CakeFlavorOption {
  id: string;
  label: string;
  color: string;
}

export interface CakeFrostingOption {
  id: string;
  label: string;
  color: string;
}

export interface CakeToppingOption {
  id: string;
  label: string;
  emoji: string;
}

export interface MemoryPairItem {
  key: string;
  emoji: string;
  label: string;
}

export const SITE_CONTENT = {
  celebrantName: 'Nelisya Rizkina Putri',
  celebrantShortName: 'Nelisya',
  age: 16,
  birthPlace: 'Cimahi',
  domicileCity: 'Cilacap',
  birthDateDisplay: '20 Desember 2010',
  celebrationDateDisplay: '20 Desember 2026',
  milestoneDisplay: 'Cimahi, 20 Desember 2010 - Cilacap, 20 Desember 2026',
  birthDateIso: '2010-12-20T00:00:00',
  audioUrl:
    'https://raw.githubusercontent.com/tmctomystudio26/Foto/main/potong%20potongGellen%20Martadinata%20-%20Selamat%20Ulang%20Tahun%20(%20Unofficial%20Music%20Video%20%26%20Lyric%20).mp3',
  backgroundUrl:
    'https://raw.githubusercontent.com/tmctomystudio26/Source/refs/heads/main/1001508100-picsay.jpg',
  ogImageUrl:
    'https://raw.githubusercontent.com/tmctomystudio26/Source/refs/heads/main/1001508101-picsay.jpg',

  title: 'Selamat Ulang Tahun ke-16 Nelisya Rizkina Putri 🎉',
  watermark: 'Happy 16th Birthday Nelisya · 2010–2026',

  whatsappAlertHtml:
    'Kirim hasil harapan dan jawabanmu<br>ke WhatsApp Kakak ya, dek! 😄📲',

  overlay: {
    kicker: 'Ulang Tahun ke-16 · Cimahi, 20 Des 2010 - Cilacap, 20 Des 2026',
    title: 'Selamat Ulang Tahun ke-16, Nelisya! 🎉',
    buttonText: 'Ketuk kado untuk membuka kejutan & musik! 🎁',
  },

  sejarah: {
    icon: '🎂',
    label: 'Perjalanan 16 Tahun Nelisya',
    buttonText: 'Lanjut ke Kejutan Utama 🎉',
    speed: 9,
    html:
      '🎉 <span style="color:#ffd8e8;font-weight:700;font-size:17.5px;">Nelisya Rizkina Putri · 16 Tahun</span> 🎉<br>' +
      '<span style="font-size:11.5px;color:#edf4fc;">Cimahi, 20 Desember 2010 - Cilacap, 20 Desember 2026</span>' +
      '<br><br>' +
      '<span style="color:#ffd8e8;font-weight:700;font-size:14.5px;">Babak Pertama: 20 Desember 2010</span><br>' +
      '<span style="font-size:13.5px;color:#f8fbff;">' +
      'Enam belas tahun yang lalu, tepatnya pada tanggal 20 Desember 2010 di Cimahi, ' +
      'sebuah harapan baru hadir ke dunia dengan nama indah: Nelisya Rizkina Putri. ' +
      'Sejak hari itu, langkah demi langkah terus kamu jalani hingga hari ini genap berusia 16 tahun — ' +
      'sebuah usia istimewa yang sering disebut Sweet Sixteen, masa peralihan menuju pribadi yang lebih matang, berani, dan penuh cita-cita. ✨' +
      '</span>' +
      '<br><br>' +
      '<span style="color:#b8e0ff;font-weight:700;font-size:14.5px;">Tumbuh Kuat di Pesantren &amp; Sekolah SMA</span><br>' +
      '<span style="font-size:13.5px;color:#f1f6fc;">' +
      'Menapaki usia remaja sambil mondok di pesantren dan menjalani pendidikan SMA tentu bukan perjalanan yang sederhana. ' +
      'Ada banyak pagi yang harus dimulai lebih cepat, pelajaran agama dan sekolah yang berjalan beriringan, ' +
      'jadwal padat yang menuntut kedisiplinan, serta hari-hari di mana kamu belajar mandiri jauh dari rumah. ' +
      'Namun justru dari situlah ketangguhan, kesabaran, dan kematangan dirimu perlahan terbentuk. 🌱' +
      '</span>' +
      '<br><br>' +
      '<span style="color:#b1f0dc;font-weight:700;font-size:14.5px;">Pelajaran Berharga di Usia Sweet Sixteen</span><br>' +
      '<span style="font-size:13.5px;color:#f1f6fc;">' +
      'Enam belas tahun mengajarkan bahwa setiap proses besar selalu dimulai dari kebiasaan kecil yang dijaga dengan setia: ' +
      'niat yang lurus, ibadah yang konsisten, akhlak yang lembut, serta keberanian untuk bangkit setiap kali merasa lelah. ' +
      'Kamu tidak harus langsung sempurna hari ini — cukup terus melangkah sedikit demi sedikit, ' +
      'menghargai setiap kemajuan kecil, dan selalu percaya bahwa usaha yang tulus tidak pernah sia-sia. 💪📚' +
      '</span>' +
      '<br><br>' +
      '<span style="color:#ffd8e8;font-weight:700;font-size:14.5px;">Menatap Masa Depan yang Lebih Cerah</span><br>' +
      '<span style="font-size:13.5px;color:#f1f6fc;">' +
      'Semoga di usia 16 tahun ini, langkahmu semakin lapang, hatimu semakin tenang, dan semangat belajarmu semakin menyala. ' +
      'Semoga setiap ilmu yang kamu pelajari di pesantren maupun di sekolah menjadi cahaya yang menuntun masa depanmu, ' +
      'membuatmu tumbuh menjadi perempuan yang cerdas, santun, mandiri, dan membawa banyak kebaikan bagi sekitarmu. 🌟🤲' +
      '</span>' +
      '<br><br>' +
      '<span style="font-size:16px;font-weight:700;color:#ffffff;">' +
      'Selamat Ulang Tahun ke-16, Nelisya! 🥳<br>' +
      '</span>' +
      '<span style="font-size:12.5px;color:#ffd8e8;">Teruslah bersinar dan melangkah dengan penuh keyakinan!</span>',
  },

  introSlide: {
    stickerEmoji: '🥳',
    headlineLine1: 'Selamat Ulang Tahun ke-16,',
    headlineLine2: 'Nelisya Rizkina Putri! 🎉🎂',
    subLine1: 'Cimahi, 20 Desember 2010 - Cilacap, 20 Desember 2026',
    subLine2: '',
    countdownTitle: '⏳ Hari Berjalan Sejak Lahir (Real-Time)',
    countdownSub: 'Sejak 20 Desember 2010 hingga detik ini',
    countdownFooter: 'Sudah 16 tahun perjalanan hidupmu — tetap semangat di pesantren & SMA!',
    nextLabel: 'Mulai Sekarang 👉🏻',
  },

  rangeQuestions: [
    {
      id: 'yakin',
      labelPrefix: 'Seberapa ',
      boldWord: 'Yakin',
      labelSuffix: ' kamu bisa meraih cita-citamu? 🌟',
      stickerEmoji: '🌟',
      whatsappLabel: 'Keyakinan meraih cita-cita',
    },
    {
      id: 'semangat',
      labelPrefix: 'Seberapa ',
      boldWord: 'Semangat',
      labelSuffix: ' menjalani pesantren & sekolah SMA? 📚',
      stickerEmoji: '📚',
      whatsappLabel: 'Semangat di pesantren & SMA',
    },
    {
      id: 'berani',
      labelPrefix: 'Seberapa ',
      boldWord: 'Berani',
      labelSuffix: ' kamu mencoba hal baru yang positif? 🚀',
      stickerEmoji: '🚀',
      whatsappLabel: 'Keberanian mencoba hal baru',
    },
    {
      id: 'kuat',
      labelPrefix: 'Seberapa ',
      boldWord: 'Kuat',
      labelSuffix: ' kamu menghadapi rasa kangen rumah & ujian? 💪',
      stickerEmoji: '💪',
      whatsappLabel: 'Kekuatan menghadapi ujian & rindu rumah',
    },
    {
      id: 'konsisten',
      labelPrefix: 'Seberapa ',
      boldWord: 'Konsisten',
      labelSuffix: ' menjaga ibadah, akhlak, dan waktu belajar? 🤲',
      stickerEmoji: '🤲',
      whatsappLabel: 'Konsistensi ibadah & belajar',
    },
    {
      id: 'siap16',
      labelPrefix: 'Seberapa ',
      boldWord: 'Siap',
      labelSuffix: ' jadi versi terbaik dirimu di usia 16 tahun? ✨',
      stickerEmoji: '✨',
      whatsappLabel: 'Kesiapan di usia 16 tahun',
    },
  ] as RangeQuestion[],

  textQuestion: {
    stickerEmoji: '🎯',
    prompt: 'Apa satu target utama yang ingin kamu capai di usia 16 tahun ini?',
    placeholder: 'Tulis target utamamu...',
    whatsappLabel: 'Target utama usia 16',
  },

  textareaQuestion: {
    stickerEmoji: '🤲',
    prompt: 'Tulis doa dan harapan terbaikmu untuk diri sendiri ke depannya ya, dek!',
    placeholder: 'Tulis doa & harapanmu di sini...',
    whatsappLabel: 'Doa & harapan untuk diri sendiri',
  },

  game1Balloons: {
    stickerEmoji: '🎈',
    title: 'Game 1: Pecahkan Balon Ultah!',
    subtitle: 'Ketuk dan pecahkan 10 balon sebelum waktunya habis!',
    targetPops: 10,
    durationSeconds: 20,
    colors: ['#ff7a59', '#ffd166', '#4cc9f0', '#52d1a0', '#f472b6', '#a78bfa'],
    nextLabel: 'Lanjut ke Game 2 👉🏻',
  },

  game2Catch: {
    stickerEmoji: '🧺',
    title: 'Game 2: Tangkap Hadiah & Kue!',
    subtitle: 'Geser keranjang untuk tangkap 8 hadiah. Hindari bom!',
    targetScore: 8,
    goodItems: ['🎁', '🎂', '🧁', '🎈', '⭐'],
    badItem: '💣',
    nextLabel: 'Lanjut ke Game 3 👉🏻',
  },

  game3Quiz: {
    stickerEmoji: '🧠',
    title: 'Game 3: Kuis Seru & Refleksi!',
    subtitle: 'Jawab 5 pertanyaan ringan seputar pengetahuan & semangat usia 16!',
    questions: [
      {
        question: 'Kebiasaan mana yang paling membantu saat harus membagi waktu antara pesantren dan sekolah SMA?',
        options: ['Tidur di kelas', 'Bikin jadwal prioritas & istirahat cukup', 'Menunda tugas sampai akhir', 'Melewatkan makan'],
        correctIndex: 1,
        explanation: 'Mengatur prioritas dan jaga stamina adalah kunci biar nggak gampang tumbang!',
      },
      {
        question: 'Lagu "Happy Birthday to You" aslinya berasal dari melodi lagu anak berjudul...',
        options: ['Good Morning to All', 'Twinkle Twinkle Little Star', 'Mary Had a Little Lamb', 'Row Row Your Boat'],
        correctIndex: 0,
        explanation: 'Betul! Melodinya dibuat oleh Patty & Mildred Hill pada 1893.',
      },
      {
        question: 'Apa hal terbaik dilakukan ketika mulai merasa kangen rumah atau lelah belajar?',
        options: ['Dipendam sendiri terus', 'Berdoa, istirahat sebentar, dan bercerita ke orang terpercaya', 'Menyerah pada target', 'Begadang semalaman'],
        correctIndex: 1,
        explanation: 'Istirahat dan doa membantu hati jauh lebih tenang.',
      },
      {
        question: 'Dalam tradisi umum, sebutan populer untuk perayaan ulang tahun ke-16 adalah...',
        options: ['Golden Year', 'Sweet Sixteen', 'Silver Jubilee', 'Quarter Century'],
        correctIndex: 1,
        explanation: 'Benar banget, Sweet Sixteen — fase seru menuju dewasa muda!',
      },
      {
        question: 'Langkah kecil apa yang paling berguna untuk meraih mimpi besar di masa depan?',
        options: ['Menunggu keberuntungan saja', 'Belajar konsisten sedikit demi sedikit setiap hari', 'Takut mencoba hal baru', 'Membandingkan diri terus'],
        correctIndex: 1,
        explanation: 'Konsistensi kecil setiap hari jauh lebih kuat daripada semangat sesaat.',
      },
    ] as QuizQuestion[],
    nextLabel: 'Lanjut ke Game 4 👉🏻',
  },

  game4Cake: {
    stickerEmoji: '🎂',
    title: 'Game 4: Hias Kue Ulang Tahun ke-16!',
    subtitle: 'Rancang kue ultah impianmu sendiri lalu simpan hasilnya!',
    flavors: [
      { id: 'cokelat', label: 'Cokelat', color: '#7c4d3a' },
      { id: 'stroberi', label: 'Stroberi', color: '#e87996' },
      { id: 'vanila', label: 'Vanila', color: '#e9c46a' },
      { id: 'matcha', label: 'Matcha', color: '#6ba368' },
    ] as CakeFlavorOption[],
    frostings: [
      { id: 'putih', label: 'Krim Putih', color: '#f8fafc' },
      { id: 'pink', label: 'Krim Pink', color: '#fbcfe8' },
      { id: 'karamel', label: 'Karamel', color: '#f6bd60' },
      { id: 'biru', label: 'Biru Langit', color: '#bae6fd' },
    ] as CakeFrostingOption[],
    toppings: [
      { id: 'stroberi', label: 'Stroberi', emoji: '🍓' },
      { id: 'sprinkle', label: 'Sprinkle', emoji: '✨' },
      { id: 'ceri', label: 'Ceri', emoji: '🍒' },
      { id: 'cokelat', label: 'Cokelat', emoji: '🍫' },
      { id: 'bintang', label: 'Bintang', emoji: '⭐' },
    ] as CakeToppingOption[],
    toppers: ['Sweet 16', 'Nelisya', '16 Tahun', '👑 Juara'],
    nextLabel: 'Lanjut ke Game 5 👉🏻',
  },

  game5Memory: {
    stickerEmoji: '🧠',
    title: 'Game 5: Memori Ulang Tahun!',
    subtitle: 'Cari dan cocokkan semua 6 pasang kartu bertema ulang tahun!',
    pairs: [
      { key: 'kue', emoji: '🎂', label: 'Kue Ulang Tahun' },
      { key: 'balon', emoji: '🎈', label: 'Balon' },
      { key: 'kado', emoji: '🎁', label: 'Kado' },
      { key: 'pesta', emoji: '🎉', label: 'Pesta' },
      { key: 'bintang', emoji: '⭐', label: 'Bintang' },
      { key: 'cupcake', emoji: '🧁', label: 'Cupcake' },
    ] as MemoryPairItem[],
    nextLabel: 'Buka Surat dari Kakak 💌',
  },

  letterSlide: {
    stickerEmoji: '💌',
    scrollHint: 'Geser ke bawah untuk membaca seluruh surat untukmu',
    popupHtml:
      '<div style="font-family:\'Fredoka\',sans-serif;padding:10px 0;">' +
      '<div style="font-size:34px;margin-bottom:8px;">🎉🎂🎉</div>' +
      '<div style="font-size:21px;font-weight:700;color:#ffd8e8;line-height:1.35;">Selamat Ulang Tahun ke-16</div>' +
      '<div style="font-size:17px;color:#f8fafc;margin-top:6px;">Nelisya Rizkina Putri</div>' +
      '<div style="font-size:11.5px;color:#edf4fc;margin-top:6px;white-space:nowrap;">Cimahi, 20 Des 2010 - Cilacap, 20 Des 2026</div>' +
      '</div>',
    whatsappButtonLabel: '💌 Kirim Jawaban ke WhatsApp Kakak 📲',
    letterHtml:
      '<b>Barakallahu fiik, Selamat Ulang Tahun ke-16, adikku Nelisya Rizkina Putri!</b> 🎉🎂' +
      '<br /><br />' +
      'Hari ini tepat tanggal <b>20 Desember 2026</b>, genap enam belas tahun sejak kelahiranmu di <b>Cimahi, 20 Desember 2010</b>. ' +
      'Enam belas tahun bukan waktu yang sebentar — sudah begitu banyak hal yang kamu lewati, pelajari, dan tumbuhkan di dalam dirimu hingga bisa berdiri sekuat dan sedewasa sekarang.' +
      '<br /><br />' +
      'Di usia Sweet Sixteen ini, Kakak benar-benar bangga melihat perjalananmu. Menjalani kehidupan di pesantren sambil tetap menempuh sekolah SMA adalah pilihan yang hebat dan penuh keberanian. ' +
      'Tidak semua anak seusiamu punya keteguhan hati untuk menuntut ilmu agama dan ilmu umum sekaligus, hidup lebih mandiri jauh dari rumah, mengatur waktu sendiri, serta belajar menyelesaikan banyak tantangan dengan kepala tegak.' +
      '<br /><br />' +
      'Tentu tidak setiap hari terasa ringan. Akan selalu ada momen ketika badan terasa lelah, tugas sekolah dan kegiatan pondok terasa menumpuk, hafalan perlu diulang berkali-kali, atau rasa kangen rumah tiba-tiba datang. ' +
      'Saat momen seperti itu hadir, ingatlah satu hal: wajar sekali untuk merasa capek. Berilah dirimu ruang untuk bernapas, istirahat yang cukup, berdoa dengan tenang, lalu lanjutkan lagi pelan-pelan. Kamu tidak pernah harus menghadapi segalanya dengan terburu-buru.' +
      '<br /><br />' +
      'Jangan lupa selalu jaga kesehatan ya, dek. Makan yang teratur, minum air putih yang cukup, kurangi begadang kalau tidak perlu, dan tetap ceria di sela-sela aktivitas padatmu. ' +
      'Pilihlah teman-teman yang membawa kebaikan, hormati para guru dan ustadz/ustadzah, dan tetap jaga adab serta kelembutan hatimu di mana pun kamu berada. Ilmu akan terasa jauh lebih berkah ketika ditemani akhlak yang baik.' +
      '<br /><br />' +
      'Di usia 16 tahun ini, jangan takut punya mimpi besar. Teruslah penasaran pada hal-hal positif, berani mencoba kesempatan baru, dan percaya pada potensi yang Allah titipkan dalam dirimu. ' +
      'Tidak perlu membandingkan langkahmu dengan orang lain — setiap bunga punya waktu mekarnya sendiri, dan perjalananmu sangat berharga dengan caramu sendiri.' +
      '<br /><br />' +
      'Doa terbaik selalu menyertai setiap langkahmu: semoga Allah selalu melimpahkan kesehatan, keselamatan, ketenangan hati, serta kelancaran dalam seluruh hafalan, pelajaran, dan ujianmu. ' +
      'Semoga kamu selalu dikelilingi orang-orang baik yang tulus menyayangimu, dimudahkan meraih cita-cita tertinggimu, dan dijadikan pribadi yang shalihah, cerdas, mandiri, serta membanggakan kedua orang tua dan keluarga.' +
      '<br /><br />' +
      'Selamat membuka lembaran baru di usia 16 tahun, Nelisya. Nikmati hari spesialmu, syukuri setiap pencapaian yang sudah kamu raih sejauh ini, dan teruslah melangkah dengan senyum dan penuh harapan! ✨' +
      '<br /><br />' +
      '<span style="color:#ffd8e8;font-weight:700;">Cimahi, 20 Desember 2010 - Cilacap, 20 Desember 2026</span>' +
      '<br />' +
      '<b>Dengan bangga &amp; doa terbaik, Kakakmu 🤲🎉</b>',
  },
};
