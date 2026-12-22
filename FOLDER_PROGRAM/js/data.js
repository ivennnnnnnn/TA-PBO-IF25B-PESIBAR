// Data konten: nomor WA, video, destinasi, paket, testimoni
const WA='6281234567890', VIDEO_URL=''; // isi dengan URL embed YouTube, mis. https://www.youtube.com/embed/XXXXX
const HERO=['hero-1','hero-2','hero-3','hero-4'];
const DEST=[
  ['Pantai Tanjung Setia','Ombak Surfing Kelas Dunia','destinasi-tanjung-setia','Tanjung Setia'],
  ['Pulau Pisang','Surga Tersembunyi & Lumba-lumba','destinasi-pulau-pisang','Pulau Pisang'],
  ['Pantai Labuhan Jukung','Sunset Terbaik di Pusat Krui','destinasi-labuhan-jukung','Labuhan Jukung'],
  ['Pantai Mandiri','Pasir Hitam & Ombak Eksotis','destinasi-mandiri','Mandiri'],
  ['Gigi Hiu Kelumbayan','Formasi Batu Karang Ikonik','destinasi-gigi-hiu','Gigi Hiu'],
  ['Pantai Walur','Pantai landai dengan suasana pesisir yang tenang','destinasi-pantai-walur','Walur'],
  ['Pantai Way Jambu','Garis pantai dan ombak khas Pesisir Barat','destinasi-way-jambu','Way Jambu'],
  ['Pantai Tembakak','Pintu penyeberangan menuju Pulau Pisang','destinasi-pantai-tembakak','Tembakak'],
  ['Pantai Biha','Hamparan pasir putih & ombak bersahabat','destinasi-pantai-biha','Biha'],
  ['Pantai Krui','Spot santai & kuliner laut khas Pesisir Barat','destinasi-pantai-krui','Krui'],
  ['TNBBS Pesibar','Ekowisata hutan tropis & satwa dilindungi','destinasi-tnbbs','TNBBS']
];
const PKG=[
  ['Surf Camp Tanjung Setia','3 Hari / 2 Malam',20,1500000,'paket-surf-camp','Tanjung Setia','surf'],
  ['Pulau Pisang Escape','2 Hari / 1 Malam',15,1400000,'paket-pulau-pisang','Pulau Pisang','tour'],
  ['Krui Beach Holiday','3 Hari / 2 Malam',18,1800000,'paket-krui-beach','Mandiri','tour'],
  ['Sunset Labuhan Jukung','2 Hari / 1 Malam',16,1250000,'paket-sunset','Labuhan Jukung','tour'],
  ['Gigi Hiu Adventure','3 Hari / 2 Malam',22,1900000,'paket-gigi-hiu','Gigi Hiu','tour'],
  ['Ekowisata Pesisir Barat','4 Hari / 3 Malam',25,2800000,'paket-ekowisata','Pulau Pisang','tour'],
  ['Jelajah Pantai Walur','2 Hari / 1 Malam',12,950000,'paket-pantai-walur','Walur','tour'],
  ['Surf Trip Way Jambu','3 Hari / 2 Malam',20,1650000,'paket-way-jambu','Way Jambu','surf'],
  ['Penyeberangan & Jelajah Tembakak','2 Hari / 1 Malam',15,1100000,'paket-pantai-tembakak','Tembakak','tour'],
  ['Santai & Snorkeling Pantai Biha','2 Hari / 1 Malam',15,1200000,'paket-pantai-biha','Biha','tour'],
  ['Wisata Kuliner & Sunset Krui','2 Hari / 1 Malam',20,1050000,'paket-pantai-krui','Krui','tour'],
  ['Trekking Ekowisata TNBBS','3 Hari / 2 Malam',22,2150000,'paket-tnbbs','TNBBS','tour']
];
const REV=[
  ['Priya Sharma','Pengalaman surfing di Tanjung Setia luar biasa. Instruktur lokal sangat sabar dan semuanya terorganisir!'],
  ['Rohit Verma','Liburan terbaik kami. Pelayanan ramah dan momen di Pulau Pisang tak terlupakan.'],
  ['Anjani Putri','Sangat direkomendasikan! Pasti pesan lagi untuk liburan berikutnya bersama Krui.co.'],
  ['Karan Singh','Dukungan luar biasa sepanjang perjalanan. Bebas repot dan menyenangkan.'],
  ['Dimas Pratama','Pantai Biha dan Krui sangat bersih dan tenang. Cocok untuk liburan keluarga!'],
  ['Nadia Kusuma','Trekking ke TNBBS dan sunset Labuhan Jukung jadi highlight perjalanan kami di Pesisir Barat.']
];
