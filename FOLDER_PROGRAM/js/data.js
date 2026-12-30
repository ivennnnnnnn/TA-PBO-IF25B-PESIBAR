// =====================================================================
// data.js — Sumber data konten Krui.co (destinasi, surfing, kuliner, paket)
// Semua foto tersimpan lokal di folder assets/images/ (lihat sumber-foto.md).
// =====================================================================

// Konfigurasi umum
const KONFIG = {
  nama: 'Krui.co',
  wa: '6281234567890',
  teleponTampil: '+62 812-3456-7890',
  email: 'halo@krui.co',
  // Video profil wisata Krui — YouTube iTrip ID "Pantai Krui Lampung, Spot Surfing Kelas Dunia dengan Ombak Spektakuler!"
  // (https://www.youtube.com/watch?v=pCoERtg9e-c)
  videoUrl: 'https://www.youtube.com/embed/pCoERtg9e-c',
  alamat: 'Krui, Pesisir Barat, Lampung 34871',
  jamLayanan: 'Setiap hari, 07.00–21.00 WIB'
};

// Slide hero (slider utama)
const HERO = [
  { file: 'assets/images/hero-1.jpg', alt: 'Pantai berpasir putih, perahu jukung, dan perbukitan di Pulau Pisang, Pesisir Barat' },
  { file: 'assets/images/hero-2.jpg', alt: 'Ombak Samudra Hindia menyapu pantai berpasir di Pesisir Barat' },
  { file: 'assets/images/hero-3.jpg', alt: 'Teluk berbatu dengan air laut jernih dan pulau karang di Pulau Pisang, Pesisir Barat' },
  { file: 'assets/images/hero-4.jpg', alt: 'Matahari terbenam di balik siluet pohon kelapa di tepi Samudra Hindia' }
];

// Kategori filter kartu destinasi (urutan tampil di filter bar)
const KATEGORI_WISATA = [
  { id: 'surfing', label: 'Surfing' },
  { id: 'pantai', label: 'Pantai' },
  { id: 'pulau', label: 'Pulau' },
  { id: 'ekowisata', label: 'Ekowisata' },
  { id: 'kuliner', label: 'Kuliner' }
];

// ---------------------------------------------------------------------
// 1. SPOT SURFING
// ---------------------------------------------------------------------
const SURF_SPOTS = [
  {
    id: 'tanjung-setia',
    nama: 'Pantai Tanjung Setia',
    kategori: 'surfing',
    tagline: 'Ombak kelas dunia untuk peselancar segala level',
    deskripsi: 'Nama Tanjung Setia sudah dikenal di kalangan peselancar mancanegara. Ombak kanan yang panjang dan konsisten membuat pantai ini jadi lokasi favorit untuk belajar maupun menantang diri, dengan latar bukit hijau dan pasir yang lapang.',
    lokasi: 'Pekon Tanjung Setia, Kec. Pesisir Selatan',
    jamBuka: '24 jam · surf camp 07.00–18.00 WIB',
    harga: 'Gratis · sewa papan ±Rp75.000–Rp150.000/hari',
    foto: 'assets/images/destinasi-tanjung-setia.jpg',
    spot: 'Tanjung Setia',
    rating: 4.9,
    highlight: [
      'Ombak kanan panjang, cocok untuk longboard dan shortboard',
      'Musim ombak terbaik April–Oktober',
      'Banyak surf camp dan sekolah surfing lokal',
      'Sunset di ujung tanjung yang dramatis'
    ],
    tips: 'Datang pagi saat angin masih tenang dan sewa papan langsung dari surf camp lokal agar bisa minta arahan soal pasang serta arus.'
  },
  {
    id: 'way-jambu',
    nama: 'Pantai Way Jambu',
    kategori: 'surfing',
    tagline: 'Tantangan ombak besar khas Pesisir Barat',
    deskripsi: 'Way Jambu dikenal sebagai spot ombak besar dengan dasar karang yang menantang. Meski lebih cocok untuk peselancar berpengalaman, suasana pantainya yang liar dan garis cakrawala yang luas tetap memikat siapa pun yang datang menonton.',
    lokasi: 'Pekon Way Jambu, Kec. Pesisir Selatan',
    jamBuka: '24 jam · disarankan pagi hingga sore',
    harga: 'Gratis · pemandu lokal disarankan',
    foto: 'assets/images/destinasi-way-jambu.jpg',
    spot: 'Way Jambu',
    rating: 4.7,
    highlight: [
      'Ombak besar untuk peselancar mahir',
      'Dasar karang dengan ombak berkekuatan tinggi',
      'Pemandangan pantai yang masih sangat alami',
      'Sedikit keramaian, cocok untuk mencari ketenangan'
    ],
    tips: 'Selalu cek kondisi ombak dan pasang, pakai leash, serta ajak pemandu lokal yang hafal arus sebelum masuk ke air.'
  },
  {
    id: 'mandiri',
    nama: 'Pantai Mandiri',
    kategori: 'surfing',
    tagline: 'Pasir hitam eksotis dan ombak yang ramah',
    deskripsi: 'Hamparan pasir hitam dan bebatuan besar memberi karakter tersendiri pada Pantai Mandiri. Ombaknya cukup bersahabat untuk peselancar menengah, sementara garis pantainya cocok untuk berjalan santai saat sore.',
    lokasi: 'Pekon Mandiri, Kec. Pesisir Selatan',
    jamBuka: '24 jam · aktivitas surfing pagi–sore',
    harga: 'Gratis · sewa papan mulai ±Rp75.000/hari',
    foto: 'assets/images/destinasi-mandiri.jpg',
    spot: 'Mandiri',
    rating: 4.6,
    highlight: [
      'Pasir hitam dengan batu karang besar',
      'Ombak cocok untuk level menengah',
      'Suasana lapang dan jauh dari keramaian',
      'Fotogenik saat matahari sore'
    ],
    tips: 'Gunakan sandal atau sepatu air karena batu karang cukup licin, dan jaga jarak dari bebatuan saat ombak pasang.'
  },
  {
    id: 'walur',
    nama: 'Pantai Walur',
    kategori: 'surfing',
    tagline: 'Pantai landai yang santai untuk surfing dan bersantai',
    deskripsi: 'Pantai Walur menawarkan garis pantai yang panjang dengan ombak yang lebih bersahabat. Pohon kelapa yang rindang dan penginapan tepi pantai menjadikannya tempat ideal untuk menikmati ritme liburan yang lambat.',
    lokasi: 'Pekon Walur, Kec. Pesisir Tengah',
    jamBuka: '24 jam · penginapan buka sepanjang hari',
    harga: 'Gratis · penginapan mulai ±Rp150.000/malam',
    foto: 'assets/images/destinasi-pantai-walur.jpg',
    spot: 'Walur',
    rating: 4.6,
    highlight: [
      'Ombak bersahabat untuk pemula dan longboard',
      'Deretan pohon kelapa di tepi pantai',
      'Penginapan dan warung warga di dekat pantai',
      'Cocok untuk menikmati senja dengan tenang'
    ],
    tips: 'Mampir ke warung warga untuk kopi hangat sambil menunggu pasang surut, dan tanyakan jam ombak terbaik ke pemilik penginapan.'
  }
];


// ---------------------------------------------------------------------
// 2. DESTINASI WISATA (pantai, pulau, ekowisata)
// ---------------------------------------------------------------------
const DESTINASI = [
  {
    id: 'pulau-pisang',
    nama: 'Pulau Pisang',
    kategori: 'pulau',
    tagline: 'Surga tersembunyi dengan air jernih dan lumba-lumba',
    deskripsi: 'Pulau kecil tak berpenghuni di lepas Pantai Tembakak ini punya air laut sebening kristal, terumbu karang dangkal, dan pantai berpasir putih. Dalam perjalanan menyeberang, wisatawan sering disambut lumba-lumba yang melompat di samping perahu.',
    lokasi: 'Laut lepas Pesisir Barat · ±15–20 menit dari Kuala Stabas atau Tembakak',
    jamBuka: '06.00–17.00 WIB (tergantung kondisi cuaca)',
    harga: 'Gratis · jukung PP ±Rp50.000–Rp100.000/orang',
    foto: 'assets/images/destinasi-pulau-pisang.jpg',
    spot: 'Pulau Pisang',
    rating: 4.8,
    highlight: [
      'Snorkeling di terumbu karang dangkal',
      'Pantai pasir putih dengan air toska',
      'Spot melihat lumba-lumba saat penyeberangan',
      'Island hopping singkat yang cocok untuk keluarga'
    ],
    tips: 'Berangkat pagi saat laut lebih tenang, bawa tabir surya ramah terumbu, dan sepakati harga jukung pulang-pergi sebelum naik.'
  },
  {
    id: 'labuhan-jukung',
    nama: 'Pantai Labuhan Jukung',
    kategori: 'pantai',
    tagline: 'Sunset terbaik di pusat kota Krui',
    deskripsi: 'Labuhan Jukung adalah pantai favorit warga dan wisatawan untuk menutup hari. Saat senja, langit di atas Samudra Hindia berubah jingga keemasan, sementara deretan warung ikan bakar mengeluarkan aroma yang menggugah selera.',
    lokasi: 'Pesisir Tengah, dekat pusat kota Krui',
    jamBuka: '24 jam · warung kuliner ±10.00–22.00 WIB',
    harga: 'Gratis · parkir ±Rp5.000',
    foto: 'assets/images/destinasi-labuhan-jukung.jpg',
    spot: 'Labuhan Jukung',
    rating: 4.8,
    highlight: [
      'Pemandangan sunset langsung menghadap Samudra Hindia',
      'Deretan warung ikan bakar dan kuliner laut',
      'Area pantai landai untuk berjalan santai',
      'Dekat dengan pusat kota dan penginapan'
    ],
    tips: 'Datang 30–45 menit sebelum matahari terbenam untuk dapat tempat duduk terbaik, lalu lanjut makan malam ikan bakar di warung tepi pantai.'
  },
  {
    id: 'gigi-hiu',
    nama: 'Gigi Hiu Kelumbayan',
    kategori: 'pantai',
    tagline: 'Formasi batu karang ikonik di bibir pantai',
    deskripsi: 'Tebing dan batu karang berbentuk runcing seperti gigi hiu berdiri gagah di atas teluk berair biru. Dari titik pandang di bukit, wisatawan bisa menikmati panorama laut lepas yang dramatis, terutama saat air surut dan pagi cerah.',
    lokasi: 'Kelumbayan, selatan Pesisir Barat (perbatasan Tanggamus)',
    jamBuka: '06.00–18.00 WIB',
    harga: 'Tiket masuk ±Rp10.000/orang (parkir ±Rp5.000)',
    foto: 'assets/images/destinasi-gigi-hiu.jpg',
    spot: 'Gigi Hiu',
    rating: 4.7,
    highlight: [
      'Formasi karang menyerupai gigi hiu',
      'Teluk dengan air berwarna biru toska',
      'Titik foto di bukit pandang',
      'Perjalanan darat yang indah di sepanjang pesisir'
    ],
    tips: 'Pakai alas kaki yang nyaman untuk naik ke titik pandang, hindari berdiri terlalu dekat tepi karang, dan datang pagi agar cahaya laut paling biru.'
  },
  {
    id: 'tembakak',
    nama: 'Pantai Tembakak',
    kategori: 'pantai',
    tagline: 'Pintu penyeberangan menuju Pulau Pisang',
    deskripsi: 'Pantai Tembakak adalah dermaga alami tempat perahu jukung berangkat menuju Pulau Pisang. Selain jadi titik awal petualangan, pantainya yang tenang dengan perahu warna-warni menarik jadi tempat berfoto dan bersantai di bawah rindang pohon.',
    lokasi: 'Pekon Tembakak, Kec. Pesisir Selatan',
    jamBuka: '24 jam · perahu ke Pulau Pisang 07.00–16.00 WIB',
    harga: 'Gratis · parkir ±Rp5.000 · jukung ke pulau terpisah',
    foto: 'assets/images/destinasi-pantai-tembakak.jpg',
    spot: 'Tembakak',
    rating: 4.6,
    highlight: [
      'Titik keberangkatan jukung ke Pulau Pisang',
      'Perahu nelayan warna-warni di tepi pantai',
      'Ombak tenang untuk bermain air di tepi',
      'Warung warga untuk menunggu jadwal perahu'
    ],
    tips: 'Konfirmasi jadwal dan harga jukung dengan kelompok nelayan setempat, dan bawa uang tunai secukupnya karena sinyal bisa terbatas.'
  },
  {
    id: 'biha',
    nama: 'Pantai Biha',
    kategori: 'pantai',
    tagline: 'Hamparan pasir putih dan ombak yang bersahabat',
    deskripsi: 'Pantai Biha memanjakan mata dengan pasir putih lembut, air laut bergradasi biru, dan deretan pohon kelapa yang melengkung ke arah laut. Ombaknya tenang sehingga aman untuk bermain air bersama keluarga.',
    lokasi: 'Pekon Biha, Kec. Pesisir Selatan',
    jamBuka: '24 jam',
    harga: 'Gratis · parkir ±Rp5.000',
    foto: 'assets/images/destinasi-pantai-biha.jpg',
    spot: 'Biha',
    rating: 4.7,
    highlight: [
      'Pasir putih dan air laut jernih',
      'Ombak tenang untuk keluarga',
      'Pepohonan kelapa yang rindang',
      'Suasana sepi di luar musim liburan'
    ],
    tips: 'Bawa bekal dan kantong sampah sendiri karena fasilitas masih sederhana, serta gunakan tabir surya saat beraktivitas di pantai.'
  },
  {
    id: 'pantai-krui',
    nama: 'Pantai Krui',
    kategori: 'pantai',
    tagline: 'Spot santai dan kuliner laut khas Pesisir Barat',
    deskripsi: 'Berada dekat pusat kota, Pantai Krui jadi tempat mudah untuk menikmati suasana pesisir tanpa perjalanan jauh. Sore hari menjadi waktu terbaik untuk duduk di tepi dermaga, mencicipi camilan laut, dan menunggu lampu-lampu mulai menyala.',
    lokasi: 'Kawasan pesisir pusat Krui, Pesisir Tengah',
    jamBuka: '24 jam · warung & kafe ±10.00–22.00 WIB',
    harga: 'Gratis · kuliner mulai ±Rp15.000',
    foto: 'assets/images/destinasi-pantai-krui.jpg',
    spot: 'Krui',
    rating: 4.6,
    highlight: [
      'Dek dan gazebo tepi laut untuk bersantai',
      'Pilihan warung seafood dan camilan lokal',
      'Akses mudah dari pusat kota dan penginapan',
      'Suasana malam dengan lampu tepi pantai'
    ],
    tips: 'Cocok dijadikan agenda sore setelah check-in; pilih warung yang ramai untuk seafood segar dan tanyakan harga per 100 gram sebelum memesan.'
  },
  {
    id: 'tnbbs',
    nama: 'TNBBS Pesisir Barat',
    kategori: 'ekowisata',
    tagline: 'Ekowisata hutan tropis dan satwa dilindungi',
    deskripsi: 'Taman Nasional Bukit Barisan Selatan menyimpan hutan hujan dataran rendah yang menjadi rumah bagi gajah sumatera, harimau sumatera, dan beragam burung. Trekking bersama pemandu membuka kesempatan melihat kekayaan alam Pesisir Barat dari sisi yang berbeda.',
    lokasi: 'Kawasan TNBBS, Kec. Pesisir Selatan & Bengkunat',
    jamBuka: '08.00–17.00 WIB · wajib dengan pemandu/izin',
    harga: 'Trekking mulai ±Rp150.000/orang (pemandu lokal)',
    foto: 'assets/images/destinasi-tnbbs.jpg',
    spot: 'TNBBS',
    rating: 4.7,
    highlight: [
      'Hutan hujan tropis yang masih asri',
      'Habitat gajah, harimau, dan burung endemik',
      'Jalur trekking bersama pemandu berlisensi',
      'Pengalaman ekowisata yang mendukung warga lokal'
    ],
    tips: 'Gunakan pakaian lari panjang, bawa jas hujan dan air minum, serta jangan memberi makan atau mendekati satwa tanpa arahan pemandu.'
  }
];


// ---------------------------------------------------------------------
// 3. KULINER KHAS KRUI / PESISIR BARAT
// ---------------------------------------------------------------------
const KULINER = [
  {
    id: 'kuliner-seruit',
    nama: 'Seruit Khas Lampung',
    kategori: 'kuliner',
    tagline: 'Sambal khas Lampung dengan ikan bakar segar',
    deskripsi: 'Seruit adalah sambal khas Lampung yang memadukan cabai, terasi, tomat, dan mangga muda, lalu disantap bersama ikan sungai atau ikan laut bakar. Rasanya pedas, segar, dan sedikit asam — makin nikmat dengan nasi hangat.',
    lokasi: 'Warung kuliner Pesisir Barat, Krui & Labuhan Jukung',
    jamBuka: '10.00–21.00 WIB',
    harga: '±Rp25.000–Rp45.000/porsi',
    foto: 'assets/images/kuliner-seruit.jpg',
    spot: 'Krui',
    rating: 4.8,
    highlight: [
      'Sambal segar dari cabai, terasi, dan mangga muda',
      'Disajikan dengan ikan bakar atau ikan goreng',
      'Porsi cukup untuk berbagi dua orang',
      'Pedasnya bisa disesuaikan selera'
    ],
    tips: 'Minta sambal dipisah jika tidak suka pedas, lalu peras sedikit jeruk limau agar rasanya makin segar.'
  },
  {
    id: 'kuliner-pindang',
    nama: 'Pindang Ikan Pesisir',
    kategori: 'kuliner',
    tagline: 'Kuah bening pedas asam yang hangat dan menggugah selera',
    deskripsi: 'Pindang ikan di Pesisir Barat dimasak dengan kuah bening berpadu kunyit, serai, dan asam jawa. Ikan segar dari tangkapan nelayan setempat direbus perlahan hingga bumbu meresap, menghasilkan rasa gurih dan segar yang pas disantap siang atau malam.',
    lokasi: 'Rumah makan & warung warga, Krui dan sekitarnya',
    jamBuka: '09.00–21.00 WIB',
    harga: '±Rp20.000–Rp35.000/porsi',
    foto: 'assets/images/kuliner-pindang.jpg',
    spot: 'Krui',
    rating: 4.7,
    highlight: [
      'Ikan segar tangkapan nelayan lokal',
      'Kuah bening berbumbu kunyit dan serai',
      'Rasa asam-pedas yang menyegarkan',
      'Cocok dinikmati bersama nasi panas'
    ],
    tips: 'Pilih ikan yang matanya masih bening saat memesan, dan tambahkan sambal mangga sebagai pendamping.'
  },
  {
    id: 'kuliner-ikan-bakar',
    nama: 'Ikan Bakar Tepi Pantai',
    kategori: 'kuliner',
    tagline: 'Ikan segar dibakar dengan olesan bumbu khas',
    deskripsi: 'Menjelang senja, aroma ikan bakar mulai memenuhi warung tepi pantai di Labuhan Jukung. Ikan segar dibakar di atas arang dengan olesan bumbu manis-pedas, disajikan bersama nasi, lalapan, dan sambal tomat.',
    lokasi: 'Warung ikan bakar Labuhan Jukung & pesisir Krui',
    jamBuka: '11.00–22.00 WIB',
    harga: '±Rp35.000–Rp75.000/porsi',
    foto: 'assets/images/kuliner-ikan-bakar.jpg',
    spot: 'Labuhan Jukung',
    rating: 4.8,
    highlight: [
      'Ikan segar dibakar di atas arang',
      'Olesan bumbu manis-pedas khas warung lokal',
      'Disajikan dengan nasi, lalapan, dan sambal',
      'Dinikmati sambil menonton senja'
    ],
    tips: 'Tanyakan berat dan harga ikan sebelum dibakar, lalu minta dibakar agak garing jika menyukai tekstur yang lebih renyah.'
  },
  {
    id: 'kuliner-keripik-pisang',
    nama: 'Keripik Pisang Lampung',
    kategori: 'kuliner',
    tagline: 'Camilan renyah khas Lampung untuk oleh-oleh',
    deskripsi: 'Pisang pilihan diiris tipis lalu digoreng hingga kuning keemasan dan renyah. Tersedia aneka rasa, dari original yang gurih hingga balado dan cokelat — camilan yang wajib dibawa pulang setelah liburan di Pesisir Barat.',
    lokasi: 'Toko oleh-oleh & pasar tradisional Krui',
    jamBuka: '08.00–20.00 WIB',
    harga: '±Rp15.000–Rp25.000/pak',
    foto: 'assets/images/kuliner-keripik-pisang.jpg',
    spot: 'Krui',
    rating: 4.7,
    highlight: [
      'Irisan pisang tipis dan renyah',
      'Aneka rasa: original, balado, cokelat, dan keju',
      'Dikemas praktis untuk oleh-oleh',
      'Harga ramah kantong'
    ],
    tips: 'Pilih kemasan yang masih tertutup rapat dan cek tanggal produksi agar keripik tetap renyah sampai rumah.'
  },
  {
    id: 'kuliner-kue-tat',
    nama: 'Kue Tat Tradisional',
    kategori: 'kuliner',
    tagline: 'Kue lapis legit tradisional dengan isian selai nanas',
    deskripsi: 'Kue tat memiliki lapisan pinggir renyah dan bagian tengah legit berisi selai nanas yang manis-asam. Kue beraroma kayu manis dan mentega ini sering disajikan saat acara keluarga dan paling nikmat disantap sambil menyeruput kopi.',
    lokasi: 'Toko kue & oleh-oleh, Krui dan Pesisir Barat',
    jamBuka: '08.00–18.00 WIB',
    harga: '±Rp35.000–Rp60.000/loyang',
    foto: 'assets/images/kuliner-kue-tat.jpg',
    spot: 'Krui',
    rating: 4.6,
    highlight: [
      'Kulit renyah dengan isian selai nanas legit',
      'Aroma kayu manis dan mentega yang khas',
      'Tersedia dalam kemasan loyang untuk oleh-oleh',
      'Pas dinikmati bersama kopi hangat'
    ],
    tips: 'Simpan di wadah kedap udara agar tetap renyah, dan hangatkan sebentar sebelum disajikan bila ingin tekstur lebih lembut.'
  },
  {
    id: 'kuliner-kopi-robusta',
    nama: 'Kopi Robusta Krui',
    kategori: 'kuliner',
    tagline: 'Secangkir kopi pekat dari perbukitan Pesisir Barat',
    deskripsi: 'Pesisir Barat dikenal sebagai salah satu daerah penghasil kopi robusta di Lampung. Biji kopi yang diseduh dengan cara tubruk menghasilkan aroma kuat, rasa pekat dengan sentuhan pahit-manis, cocok menemani pagi di beranda penginapan atau sore di tepi pantai.',
    lokasi: 'Kedai kopi & warung warga, Krui',
    jamBuka: '07.00–22.00 WIB',
    harga: '±Rp10.000–Rp25.000/cangkir',
    foto: 'assets/images/kuliner-kopi-robusta.jpg',
    spot: 'Krui',
    rating: 4.8,
    highlight: [
      'Biji robusta lokal Pesisir Barat',
      'Diseduh tubruk, aroma kuat dan rasa pekat',
      'Pilihan pasangan camilan gorengan atau kue tat',
      'Banyak kedai kecil dengan suasana santai'
    ],
    tips: 'Coba versi tanpa gula terlebih dahulu untuk merasakan karakter bijinya, lalu tambahkan gula batu sesuai selera.'
  },
  {
    id: 'kuliner-rempeyek',
    nama: 'Rempeyek Renyah',
    kategori: 'kuliner',
    tagline: 'Gorengan tipis renyah dengan kacang dan ikan bilis',
    deskripsi: 'Rempeyek dibuat dari adonan tepung berbumbu yang digoreng tipis bersama kacang tanah atau ikan bilis hingga renyah. Gurih dan ringan, camilan ini jadi teman terbaik untuk nasi hangat, soto, ataupun sekadar ngemil sore.',
    lokasi: 'Warung gorengan & pasar tradisional Krui',
    jamBuka: '10.00–20.00 WIB',
    harga: '±Rp5.000–Rp15.000/bungkus',
    foto: 'assets/images/kuliner-rempeyek.jpg',
    spot: 'Labuhan Jukung',
    rating: 4.6,
    highlight: [
      'Tekstur tipis dan renyah',
      'Topping kacang tanah atau ikan bilis',
      'Gurih dan tidak berminyak berlebih',
      'Cocok sebagai pendamping nasi atau camilan'
    ],
    tips: 'Beli di pagi atau sore hari saat baru digoreng, dan simpan dalam toples rapat agar tidak melempem.'
  },
  {
    id: 'kuliner-es-kelapa',
    nama: 'Es Kelapa Muda',
    kategori: 'kuliner',
    tagline: 'Minuman segar pelepas dahaga di tepi pantai',
    deskripsi: 'Sensasi liburan di Pesisir Barat belum lengkap tanpa segelas es kelapa muda. Daging kelapa yang lembut dipadu air kelapa segar, sirup gula, dan es batu menjadi pelepas dahaga paling nikmat setelah bermain di pantai.',
    lokasi: 'Warung minuman Labuhan Jukung & pantai Krui',
    jamBuka: '09.00–18.00 WIB',
    harga: '±Rp10.000–Rp20.000/gelas',
    foto: 'assets/images/kuliner-es-kelapa.jpg',
    spot: 'Labuhan Jukung',
    rating: 4.7,
    highlight: [
      'Kelapa muda segar langsung dari buahnya',
      'Manis alami dengan sirup gula pilihan',
      'Menyegarkan setelah beraktivitas di pantai',
      'Tersedia juga kelapa utuh untuk dibawa pulang'
    ],
    tips: 'Minta es dipisah atau kurangi sirup jika tidak suka terlalu manis, dan pilih kelapa yang dagingnya masih lembut.'
  }
];


// Gabungan kartu destinasi (19 item): 4 surfing + 7 destinasi + 8 kuliner
const WISATA = [...SURF_SPOTS, ...DESTINASI, ...KULINER];

// ---------------------------------------------------------------------
// 4. PAKET TOUR (12 paket: surf & tour)
// Field: id, nama, kategori ('surf'|'tour'), spot, durasi, diskon (%), harga (sebelum diskon),
//        foto, rating, pax, deskripsi, fasilitas[]
// ---------------------------------------------------------------------
const PAKET = [
  {
    id: 'surf-camp-tanjung-setia',
    nama: 'Surf Camp Tanjung Setia',
    kategori: 'surf',
    spot: 'Tanjung Setia',
    durasi: '3 Hari / 2 Malam',
    diskon: 20,
    harga: 1500000,
    foto: 'assets/images/paket-surf-camp.jpg',
    rating: 4.9,
    pax: 'Min. 2 orang',
    deskripsi: 'Tiga hari belajar dan menaklukkan ombak Tanjung Setia bersama instruktur lokal. Paket ini menggabungkan sesi surfing, penginapan tepi pantai, dan suasana surf camp yang hangat.',
    fasilitas: [
      '2 malam penginapan tepi pantai',
      '2 sesi kursus surfing + sewa papan',
      'Sarapan dan makan malam',
      'Transportasi lokal & dokumentasi',
      'Pemandu surfing berpengalaman'
    ]
  },
  {
    id: 'pulau-pisang-escape',
    nama: 'Pulau Pisang Escape',
    kategori: 'tour',
    spot: 'Pulau Pisang',
    durasi: '2 Hari / 1 Malam',
    diskon: 15,
    harga: 1400000,
    foto: 'assets/images/paket-pulau-pisang.jpg',
    rating: 4.8,
    pax: 'Min. 2 orang',
    deskripsi: 'Menyeberang ke Pulau Pisang untuk snorkeling, berjemur, dan mencari lumba-lumba di perjalanan. Menginap semalam di penginapan tepi pantai Krui dengan itinerary santai.',
    fasilitas: [
      '1 malam penginapan + sarapan',
      'Perahu jukung pulang-pergi ke Pulau Pisang',
      'Peralatan snorkeling',
      'Pemandu lokal & dokumentasi',
      'Makan siang di pulau'
    ]
  },
  {
    id: 'krui-beach-holiday',
    nama: 'Krui Beach Holiday',
    kategori: 'tour',
    spot: 'Mandiri',
    durasi: '3 Hari / 2 Malam',
    diskon: 18,
    harga: 1800000,
    foto: 'assets/images/paket-krui-beach.jpg',
    rating: 4.8,
    pax: 'Min. 2 orang',
    deskripsi: 'Perpaduan pantai pasir hitam Mandiri, kuliner seafood Krui, dan sunset Labuhan Jukung dalam satu liburan santai tiga hari yang cocok untuk pasangan maupun keluarga.',
    fasilitas: [
      '2 malam penginapan',
      'Sarapan setiap hari',
      'City tour & kunjungan pantai',
      'Sewa kendaraan lokal + bahan bakar',
      'Rekomendasi kuliner lokal'
    ]
  },
  {
    id: 'sunset-labuhan-jukung',
    nama: 'Sunset Labuhan Jukung',
    kategori: 'tour',
    spot: 'Labuhan Jukung',
    durasi: '2 Hari / 1 Malam',
    diskon: 16,
    harga: 1250000,
    foto: 'assets/images/paket-sunset.jpg',
    rating: 4.7,
    pax: 'Min. 2 orang',
    deskripsi: 'Liburan singkat yang berfokus pada ketenangan pantai dan kuliner laut. Sore hari diisi dengan menikmati sunset di Labuhan Jukung, lalu ditutup makan malam ikan bakar.',
    fasilitas: [
      '1 malam penginapan dekat pantai',
      'Makan malam ikan bakar',
      'Pemandu lokal setengah hari',
      'Dokumentasi sunset',
      'Parkir & tiket masuk'
    ]
  },
  {
    id: 'gigi-hiu-adventure',
    nama: 'Gigi Hiu Adventure',
    kategori: 'tour',
    spot: 'Gigi Hiu',
    durasi: '3 Hari / 2 Malam',
    diskon: 22,
    harga: 1900000,
    foto: 'assets/images/paket-gigi-hiu.jpg',
    rating: 4.8,
    pax: 'Min. 2 orang',
    deskripsi: 'Menjelajah formasi karang Gigi Hiu dan pantai-pantai tersembunyi di selatan Pesisir Barat. Cocok untuk pencinta fotografi alam dan petualangan ringan.',
    fasilitas: [
      '2 malam penginapan',
      'Transportasi pulang-pergi + driver lokal',
      'Tiket masuk & pemandu',
      'Sarapan dan makan siang',
      'Dokumentasi perjalanan'
    ]
  },
  {
    id: 'ekowisata-pesisir-barat',
    nama: 'Ekowisata Pesisir Barat',
    kategori: 'tour',
    spot: 'TNBBS',
    durasi: '4 Hari / 3 Malam',
    diskon: 25,
    harga: 2800000,
    foto: 'assets/images/paket-ekowisata.jpg',
    rating: 4.9,
    pax: 'Min. 2 orang',
    deskripsi: 'Empat hari menyatu dengan alam: trekking di TNBBS, menjelajah pantai selatan, dan belajar konservasi bersama warga setempat.',
    fasilitas: [
      '3 malam penginapan',
      'Trekking TNBBS bersama pemandu',
      'Transportasi lokal selama trip',
      'Makan 3 kali sehari',
      'Kontribusi konservasi & dokumentasi'
    ]
  },

  {
    id: 'jelajah-pantai-walur',
    nama: 'Jelajah Pantai Walur',
    kategori: 'tour',
    spot: 'Walur',
    durasi: '2 Hari / 1 Malam',
    diskon: 12,
    harga: 950000,
    foto: 'assets/images/paket-pantai-walur.jpg',
    rating: 4.6,
    pax: 'Min. 2 orang',
    deskripsi: 'Liburan hemat di Pantai Walur: bersantai di bawah pohon kelapa, bermain air, dan menikmati senja tanpa terburu-buru. Cocok untuk pelancong yang ingin rehat sejenak dari rutinitas.',
    fasilitas: [
      '1 malam penginapan tepi pantai',
      'Sarapan pagi',
      'Sewa papan surfing 2 jam',
      'Pemandu lokal',
      'Parkir kendaraan'
    ]
  },
  {
    id: 'surf-trip-way-jambu',
    nama: 'Surf Trip Way Jambu',
    kategori: 'surf',
    spot: 'Way Jambu',
    durasi: '3 Hari / 2 Malam',
    diskon: 20,
    harga: 1650000,
    foto: 'assets/images/paket-way-jambu.jpg',
    rating: 4.7,
    pax: 'Min. 2 orang',
    deskripsi: 'Trip khusus peselancar berpengalaman untuk menaklukkan ombak besar Way Jambu dengan pendampingan pemandu lokal yang memahami karakter arus dan karang.',
    fasilitas: [
      '2 malam penginapan',
      'Pemandu surfing lokal',
      'Sewa papan harian',
      'Transportasi ke spot',
      'Sarapan & makan malam'
    ]
  },
  {
    id: 'penyeberangan-tembakak',
    nama: 'Penyeberangan & Jelajah Tembakak',
    kategori: 'tour',
    spot: 'Tembakak',
    durasi: '2 Hari / 1 Malam',
    diskon: 15,
    harga: 1100000,
    foto: 'assets/images/paket-pantai-tembakak.jpg',
    rating: 4.6,
    pax: 'Min. 2 orang',
    deskripsi: 'Menikmati pagi di Pantai Tembakak, menyeberang dengan jukung, dan menjelajahi pantai-pantai kecil di sekitarnya bersama pemandu warga setempat.',
    fasilitas: [
      '1 malam penginapan',
      'Perahu jukung lokal',
      'Pemandu lokal',
      'Sarapan pagi',
      'Dokumentasi'
    ]
  },
  {
    id: 'santai-snorkeling-biha',
    nama: 'Santai & Snorkeling Pantai Biha',
    kategori: 'tour',
    spot: 'Biha',
    durasi: '2 Hari / 1 Malam',
    diskon: 15,
    harga: 1200000,
    foto: 'assets/images/paket-pantai-biha.jpg',
    rating: 4.7,
    pax: 'Min. 2 orang',
    deskripsi: 'Dua hari merilekskan diri di Pantai Biha dengan pasir putih dan air jernih, lengkap dengan sesi snorkeling di terumbu sekitar.',
    fasilitas: [
      '1 malam penginapan',
      'Peralatan snorkeling',
      'Perahu ke titik snorkeling',
      'Sarapan & makan siang',
      'Pemandu lokal'
    ]
  },
  {
    id: 'wisata-kuliner-sunset-krui',
    nama: 'Wisata Kuliner & Sunset Krui',
    kategori: 'tour',
    spot: 'Krui',
    durasi: '2 Hari / 1 Malam',
    diskon: 20,
    harga: 1050000,
    foto: 'assets/images/paket-pantai-krui.jpg',
    rating: 4.8,
    pax: 'Min. 2 orang',
    deskripsi: 'Berburu kuliner khas Pesisir Barat dari seruit, ikan bakar, hingga kopi robusta, lalu ditutup dengan sunset di Labuhan Jukung.',
    fasilitas: [
      '1 malam penginapan',
      '5 sesi makan kuliner lokal',
      'Pemandu wisata kuliner',
      'Transportasi lokal',
      'Oleh-oleh keripik pisang'
    ]
  },
  {
    id: 'trekking-ekowisata-tnbbs',
    nama: 'Trekking Ekowisata TNBBS',
    kategori: 'tour',
    spot: 'TNBBS',
    durasi: '3 Hari / 2 Malam',
    diskon: 22,
    harga: 2150000,
    foto: 'assets/images/paket-tnbbs.jpg',
    rating: 4.8,
    pax: 'Min. 2 orang',
    deskripsi: 'Tiga hari menjelajah jalur hutan hujan TNBBS bersama pemandu, mengamati burung, dan belajar tentang satwa dilindungi yang hidup di dalamnya.',
    fasilitas: [
      '2 malam penginapan/pondok',
      'Pemandu hutan berpengalaman',
      'Tiket masuk kawasan',
      'Makan 3 kali sehari',
      'Asuransi perjalanan'
    ]
  }
];

// ---------------------------------------------------------------------
// 5. ULASAN WISATAWAN
// ---------------------------------------------------------------------
const REV = [
  {
    nama: 'Priya Sharma',
    asal: 'Mumbai, India',
    paket: 'Surf Camp Tanjung Setia',
    rating: 5,
    teks: 'Instruktur lokalnya sabar dan hafal karakter ombak Tanjung Setia. Tiga hari terasa kurang — pasti kembali lagi!'
  },
  {
    nama: 'Rohit Verma',
    asal: 'Bengaluru, India',
    paket: 'Krui Beach Holiday',
    rating: 5,
    teks: 'Perjalanan rapi dari penjemputan sampai penginapan. Pulau Pisang benar-benar surga, airnya jernih sekali.'
  },
  {
    nama: 'Anjani Putri',
    asal: 'Bandar Lampung',
    paket: 'Sunset Labuhan Jukung',
    rating: 5,
    teks: 'Sunset-nya juara! Ikan bakar di tepi pantai enak banget dan tim Krui.co responsif saat dihubungi lewat WhatsApp.'
  },
  {
    nama: 'Karan Singh',
    asal: 'New Delhi, India',
    paket: 'Surf Trip Way Jambu',
    rating: 5,
    teks: 'Spot ombak besar yang serius dan pemandu yang paham arus. Pengalaman surfing paling menantang sejauh ini.'
  },
  {
    nama: 'Dimas Pratama',
    asal: 'Bandung, Jawa Barat',
    paket: 'Santai & Snorkeling Pantai Biha',
    rating: 4,
    teks: 'Pantai Biha bersih dan tenang, cocok untuk liburan keluarga. Anak-anak senang sekali bermain air di tepi pantai.'
  },
  {
    nama: 'Nadia Kusuma',
    asal: 'Yogyakarta',
    paket: 'Trekking Ekowisata TNBBS',
    rating: 5,
    teks: 'Trekking ke TNBBS dan sunset Labuhan Jukung jadi highlight perjalanan kami. Rasanya dekat sekali dengan alam.'
  }
];
