const Q = (topic, q, o, a, e) => ({ topic, q, o, a, e });

export const QUIZ_TOPICS = [
  { id: 'tidur', t: 'Tidur nyenyak, hati tenang', i: 'Kebiasaan tidur yang teratur membantu suasana hati dan fokus.' },
  { id: 'napas', t: 'Napas pelan, pikiran lega', i: 'Latihan napas singkat bisa membantu meredakan tegang.' },
  { id: 'stres', t: 'Langkah kecil saat kewalahan', i: 'Memecah tugas membuat beban terasa lebih ringan.' },
  { id: 'emosi', t: 'Kenali rasa, rawat diri', i: 'Mengenali dan menerima emosi membantu kita merespons dengan lebih baik.' },
  { id: 'sosial', t: 'Terhubung, tidak sendiri', i: 'Dukungan sosial yang sehat bisa membantu menjaga kesehatan mental.' },
  { id: 'batasan', t: 'Batas sehat, komunikasi jelas', i: 'Batasan dan komunikasi asertif membantu menjaga energi dan hubungan.' },
  { id: 'gerak', t: 'Gerak kecil, tubuh lebih segar', i: 'Aktivitas fisik ringan bisa membantu mood dan energi.' },
  { id: 'makan', t: 'Bahan bakar harian', i: 'Makan teratur dan cukup air membantu tubuh serta fokus.' },
  { id: 'fokus', t: 'Fokus satu langkah', i: 'Rutinitas sederhana dan jeda membantu menjaga fokus.' },
  { id: 'selfcare', t: 'Rawat diri, bukan sempurna', i: 'Self-care adalah merawat kebutuhan dasar secara realistis.' },
  { id: 'digital', t: 'Layar secukupnya', i: 'Mengatur waktu layar membantu keseimbangan istirahat dan aktivitas.' },
  { id: 'bantuan', t: 'Minta bantuan itu wajar', i: 'Bantuan profesional dan dukungan sosial adalah langkah yang sah.' },
];

export const QUIZ_BANK = [
  Q('tidur', 'Berapa lama tidur yang dianjurkan untuk orang dewasa?', ['7-9 jam', '3-4 jam', '12 jam'], 0, 'Umumnya 7 jam atau lebih.'),
  Q('tidur', 'Apa yang membantu tidur lebih nyenyak?', ['Main HP di kasur', 'Rutinitas jam tidur tetap', 'Kopi malam hari'], 1, 'Rutinitas membantu jam biologis.'),
  Q('tidur', 'Sebelum tidur sebaiknya...', ['Meredupkan lampu', 'Lembur', 'Makan berat'], 0, 'Cahaya redup memberi sinyal istirahat.'),
  Q('tidur', 'Kafein sebaiknya dihindari berapa jam sebelum tidur?', ['1 jam', '4-6 jam', 'Tidak masalah'], 1, 'Kafein bisa bertahan beberapa jam di tubuh.'),
  Q('tidur', 'Jika sulit tidur, sebaiknya...', ['Bangun sejenak dan lakukan aktivitas tenang', 'Berbaring sambil cemas', 'Main game sampai mengantuk'], 0, 'Aktivitas tenang membantu pikiran rileks.'),
  Q('tidur', 'Kamar tidur idealnya...', ['Terang dan ramai', 'Sejuk, gelap, dan tenang', 'Panas'], 1, 'Lingkungan nyaman mendukung tidur.'),
  Q('tidur', 'Tidur siang terlalu lama bisa...', ['Mengganggu tidur malam', 'Membuat tidur malam lebih nyenyak', 'Tidak berpengaruh'], 0, 'Tidur siang panjang bisa menggeser jam tidur.'),
  Q('tidur', 'Rutinitas sebelum tidur yang konsisten disebut...', ['Sleep debt', 'Power nap', 'Sleep hygiene'], 2, 'Sleep hygiene adalah kebiasaan yang mendukung tidur sehat.'),
  Q('tidur', 'Bangun pada jam yang sama setiap hari membantu...', ['Jam biologis', 'Rasa kantuk sepanjang hari', 'Insomnia'], 0, 'Jadwal tetap membantu tubuh mengenali ritme tidur.'),

  Q('napas', 'Saat tegang, coba...', ['Menahan napas lama', 'Napas pelan dan dalam', 'Napas secepatnya'], 1, 'Napas pelan menenangkan tubuh.'),
  Q('napas', 'Latihan napas bisa dilakukan...', ['Hanya di klinik', 'Di mana saja', 'Hanya malam'], 1, 'Tidak perlu alat khusus.'),
  Q('napas', 'Jika cemas terus mengganggu, sebaiknya...', ['Dipendam', 'Diabaikan', 'Cari bantuan profesional'], 2, 'Mencari bantuan itu wajar.'),
  Q('napas', 'Pernapasan diafragma melibatkan...', ['Dada saja', 'Bahu', 'Perut'], 2, 'Napas perut membantu memperlambat ritme napas.'),
  Q('napas', 'Pola napas 4-4-4 berarti...', ['Tarik 4 detik, tahan 4, buang 4', 'Tarik 4 jam', 'Tahan 4 menit'], 0, 'Hitungan membuat napas lebih teratur.'),
  Q('napas', 'Relaksasi otot progresif dilakukan dengan...', ['Menegangkan lalu melemaskan otot', 'Menahan tegang terus', 'Mengabaikan tubuh'], 0, 'Ketegangan dilepas bertahap.'),
  Q('napas', 'Saat panik, grounding bisa membantu dengan...', ['Memikirkan semua masalah', 'Fokus pada hal yang terlihat dan terasa', 'Menahan napas'], 1, 'Grounding mengembalikan perhatian ke saat ini.'),
  Q('napas', 'Mendengarkan musik tenang dapat...', ['Membantu relaksasi', 'Memperburuk semua orang', 'Menggantikan semua bantuan'], 0, 'Musik bisa menjadi alat relaksasi.'),
  Q('napas', 'Latihan napas sebaiknya dilakukan...', ['Dengan paksa', 'Sampai pusing', 'Sesuai kenyamanan'], 2, 'Berhenti jika terasa tidak nyaman.'),

  Q('stres', 'Tugas menumpuk, mulai dari...', ['Semua sekaligus', 'Satu langkah kecil', 'Tidak usah'], 1, 'Satu langkah membangun momentum.'),
  Q('stres', 'Istirahat singkat itu...', ['Buang waktu', 'Bagian dari self-care', 'Dilarang'], 1, 'Jeda membantu fokus.'),
  Q('stres', 'Cerita ke teman tepercaya bisa...', ['Memberi dukungan', 'Selalu memperburuk', 'Tidak ada gunanya'], 0, 'Dukungan sosial itu penting.'),
  Q('stres', 'Memecah tugas besar menjadi kecil membantu...', ['Menambah tugas', 'Mengurangi beban', 'Memperlambat'], 1, 'Langkah kecil lebih mudah dimulai.'),
  Q('stres', 'Saat kewalahan, tuliskan...', ['Prioritas yang bisa dikendalikan', 'Semua kekhawatiran tanpa henti', 'Hal yang tidak bisa diubah'], 0, 'Fokus pada hal yang bisa dilakukan.'),
  Q('stres', 'Stres sesekali adalah...', ['Bagian hidup', 'Selalu gangguan', 'Tanda lemah'], 0, 'Stres adalah respons yang wajar.'),
  Q('stres', 'Teknik brain dump berarti...', ['Menulis semua pikiran di kertas', 'Menahan semua pikiran', 'Menghindari masalah'], 0, 'Menulis membantu mengeluarkan isi kepala.'),
  Q('stres', 'Menetapkan prioritas membantu...', ['Fokus pada hal penting', 'Menambah konflik', 'Menghindari tidur'], 0, 'Prioritas memberi arah.'),
  Q('stres', 'Jika stres mengganggu fungsi sehari-hari, sebaiknya...', ['Cari bantuan', 'Pura-pura baik', 'Mengisolasi diri'], 0, 'Bantuan bisa mencegah beban menumpuk.'),

  Q('emosi', 'Mengenali emosi disebut...', ['Kesadaran emosi', 'Penolakan', 'Pengabaian'], 0, 'Kesadaran emosi adalah langkah awal memahami diri.'),
  Q('emosi', 'Semua emosi...', ['Tidak pernah wajar', 'Wajar, termasuk sedih dan marah', 'Harus ditekan'], 1, 'Emosi memberi informasi tentang kebutuhan.'),
  Q('emosi', 'Menulis perasaan dapat...', ['Membantu memahami diri', 'Selalu memperburuk', 'Tidak berguna'], 0, 'Menulis bisa membantu memproses perasaan.'),
  Q('emosi', 'Saat marah, sebaiknya...', ['Menyerang', 'Beri jeda sebelum merespons', 'Melampiaskan ke orang lain'], 1, 'Jeda membantu memilih respons yang lebih baik.'),
  Q('emosi', 'Menangis bisa...', ['Membantu melepas ketegangan', 'Selalu tanda lemah', 'Dilarang'], 0, 'Menangis adalah respons tubuh yang wajar.'),
  Q('emosi', 'Menerima perasaan tidak berarti...', ['Menyerah', 'Membiarkan semuanya', 'Mengakui tanpa menghakimi'], 2, 'Menerima bukan berarti pasif.'),
  Q('emosi', 'Bicara pada diri sendiri sebaiknya...', ['Kasar', 'Seperti teman yang mendukung', 'Menghina'], 1, 'Self-talk yang ramah membantu ketenangan.'),
  Q('emosi', 'Mood bisa dipengaruhi...', ['Tidur, gerak, sosial, dan makanan', 'Hanya cuaca', 'Hanya keberuntungan'], 0, 'Banyak faktor sehari-hari memengaruhi mood.'),
  Q('emosi', 'Jika sedih berkepanjangan, sebaiknya...', ['Menyalahkan diri', 'Cari dukungan profesional', 'Diam saja'], 1, 'Dukungan profesional bisa membantu.'),

  Q('sosial', 'Dukungan sosial dapat...', ['Membantu kesehatan mental', 'Selalu memperburuk', 'Tidak penting'], 0, 'Koneksi sosial adalah kebutuhan dasar.'),
  Q('sosial', 'Saat teman curhat, sebaiknya...', ['Mendengarkan', 'Langsung menghakimi', 'Mengalihkan pembicaraan'], 0, 'Mendengar tanpa menghakimi membantu.'),
  Q('sosial', 'Meminta bantuan adalah...', ['Tanda lemah', 'Tanda keberanian', 'Tidak perlu'], 1, 'Meminta bantuan adalah langkah bertanggung jawab.'),
  Q('sosial', 'Menjaga hubungan baik bisa dilakukan dengan...', ['Hadir dan mendengarkan', 'Hanya saat butuh', 'Mengabaikan'], 0, 'Kehadiran konsisten membangun hubungan.'),
  Q('sosial', 'Batasan sehat dalam pertemanan...', ['Penting', 'Salah', 'Hanya untuk orang dewasa'], 0, 'Batasan melindungi kedua pihak.'),
  Q('sosial', 'Jika merasa kesepian, sebaiknya...', ['Mengisolasi diri', 'Menghubungi orang tepercaya', 'Membandingkan diri'], 1, 'Koneksi kecil bisa membantu.'),
  Q('sosial', 'Mendukung teman tidak berarti...', ['Menggantikan profesional', 'Mendengarkan', 'Menemani'], 0, 'Dukungan teman punya batas yang sehat.'),
  Q('sosial', 'Konflik sehat dapat diselesaikan dengan...', ['Diam selamanya', 'Kekerasan', 'Komunikasi terbuka'], 2, 'Komunikasi membantu mencari solusi.'),
  Q('sosial', 'Berbagi perasaan dengan orang aman bisa...', ['Mempermalukan', 'Mengurangi beban', 'Membuat masalah hilang semua'], 1, 'Berbagi bisa memberi rasa lega.'),

  Q('batasan', 'Mengatakan tidak pada hal yang berlebihan adalah...', ['Batasan sehat', 'Egois selalu', 'Kesalahan'], 0, 'Batasan membantu menjaga kapasitas diri.'),
  Q('batasan', 'Komunikasi asertif berarti...', ['Menyampaikan kebutuhan dengan jelas dan hormat', 'Menyerang', 'Diam'], 0, 'Asertif menghargai diri dan orang lain.'),
  Q('batasan', 'Batasan membantu...', ['Menjauhkan semua orang', 'Melindungi energi', 'Menghindari tanggung jawab'], 1, 'Batasan menjaga energi dan hubungan sehat.'),
  Q('batasan', 'Saat lelah, sebaiknya...', ['Mengenali batas', 'Memaksakan diri', 'Mengabaikan tubuh'], 0, 'Mengenali batas mencegah kelelahan berlebih.'),
  Q('batasan', 'Meminta waktu untuk mempertimbangkan permintaan adalah...', ['Tidak sopan', 'Wajar', 'Dilarang'], 1, 'Jeda membantu memberi jawaban yang tepat.'),
  Q('batasan', 'Mendengarkan aktif melibatkan...', ['Memperhatikan dan bertanya', 'Menyela', 'Menghakimi'], 0, 'Dengarkan dulu sebelum merespons.'),
  Q('batasan', 'Kritik bisa disampaikan dengan...', ['Merendahkan', 'Fokus pada perilaku, bukan pribadi', 'Mempermalukan'], 1, 'Fokus perilaku lebih konstruktif.'),
  Q('batasan', 'Jika seseorang melanggar batasan, sebaiknya...', ['Membalas dengan kekerasan', 'Diam', 'Menyampaikan dengan tenang'], 2, 'Sampaikan batasan dengan jelas dan tenang.'),
  Q('batasan', 'Batasan bisa berubah...', ['Tidak pernah', 'Hanya sekali', 'Sesuai kebutuhan dan konteks'], 2, 'Batasan menyesuaikan situasi dan kapasitas.'),

  Q('gerak', 'Gerak ringan dapat membantu...', ['Suasana hati', 'Hanya otot', 'Tidak ada'], 0, 'Gerak memicu perubahan suasana hati yang positif.'),
  Q('gerak', 'Olahraga yang menyenangkan lebih mudah...', ['Dijalani rutin', 'Membosankan', 'Berbahaya'], 0, 'Kegiatan yang disukai lebih berkelanjutan.'),
  Q('gerak', 'Peregangan singkat saat duduk lama...', ['Berbahaya', 'Membantu', 'Tidak perlu'], 1, 'Peregangan membantu mengurangi kaku.'),
  Q('gerak', 'Jalan kaki 10 menit bisa...', ['Menggantikan semua olahraga', 'Memberi jeda dan gerak', 'Memperburuk'], 1, 'Gerak singkat tetap bermanfaat.'),
  Q('gerak', 'Mendengarkan tubuh saat lelah berarti...', ['Beristirahat sesuai kebutuhan', 'Memaksa terus', 'Mengabaikan'], 0, 'Tubuh memberi sinyal yang perlu direspons.'),
  Q('gerak', 'Postur saat duduk sebaiknya...', ['Membungkuk ekstrem', 'Nyaman dan tegak', 'Tidak penting'], 1, 'Postur nyaman membantu mengurangi ketegangan.'),
  Q('gerak', 'Gerak rutin bisa membantu tidur...', ['Lebih baik', 'Lebih buruk', 'Tidak berpengaruh'], 0, 'Aktivitas fisik mendukung tidur sehat.'),
  Q('gerak', 'Jika cedera, sebaiknya...', ['Lanjut memaksa', 'Konsultasi profesional', 'Abaikan'], 1, 'Cedera perlu penanganan yang tepat.'),
  Q('gerak', 'Mulai bergerak sebaiknya...', ['Dari target kecil', 'Langsung ekstrem', 'Tanpa pemanasan'], 0, 'Target kecil lebih aman dan realistis.'),

  Q('makan', 'Minum air cukup membantu...', ['Hanya rasa haus', 'Tubuh dan fokus', 'Tidak penting'], 1, 'Hidrasi mendukung fungsi tubuh.'),
  Q('makan', 'Makan teratur dapat...', ['Menjaga energi', 'Memperburuk selalu', 'Menggantikan tidur'], 0, 'Pola makan teratur membantu energi stabil.'),
  Q('makan', 'Melewatkan sarapan bagi sebagian orang bisa...', ['Selalu baik', 'Mengganggu fokus', 'Tidak berpengaruh'], 1, 'Respons setiap orang berbeda.'),
  Q('makan', 'Kafein berlebihan bisa...', ['Menyehatkan tidur', 'Mengganggu tidur', 'Tidak berpengaruh'], 1, 'Kafein dapat mengganggu istirahat.'),
  Q('makan', 'Makan buah dan sayur membantu...', ['Asupan gizi', 'Hanya rasa', 'Tidak perlu'], 0, 'Buah dan sayur memberi nutrisi penting.'),
  Q('makan', 'Makan sambil terburu-buru bisa...', ['Membantu pencernaan', 'Mengganggu sinyal kenyang', 'Dianjurkan'], 1, 'Makan pelan membantu mengenali rasa kenyang.'),
  Q('makan', 'Rasa haus bisa...', ['Tanda dehidrasi', 'Selalu tanda lapar', 'Tidak penting'], 0, 'Haus adalah sinyal tubuh membutuhkan cairan.'),
  Q('makan', 'Pola makan sebaiknya...', ['Mengikuti tren tanpa pikir', 'Sama untuk semua', 'Disesuaikan kebutuhan'], 2, 'Kebutuhan tiap orang berbeda.'),
  Q('makan', 'Jika punya kondisi medis, pola makan sebaiknya...', ['Diubah sendiri', 'Dikonsultasikan', 'Diabaikan'], 1, 'Konsultasi membantu memilih pola yang aman.'),

  Q('fokus', 'Notifikasi yang terlalu banyak bisa...', ['Mengganggu fokus', 'Membantu selalu', 'Tidak berpengaruh'], 0, 'Notifikasi memecah perhatian.'),
  Q('fokus', 'Teknik pomodoro menggunakan...', ['Interval fokus dan istirahat', 'Tidur seharian', 'Multitasking'], 0, 'Jeda teratur membantu menjaga fokus.'),
  Q('fokus', 'Multitasking berlebihan bisa...', ['Meningkatkan fokus', 'Menurunkan kualitas', 'Selalu baik'], 1, 'Berganti tugas terus-menerus menguras perhatian.'),
  Q('fokus', 'Menyiapkan rencana sederhana dapat...', ['Menambah stres selalu', 'Mengurangi kebingungan', 'Tidak perlu'], 1, 'Rencana sederhana memberi arah.'),
  Q('fokus', 'Lingkungan kerja rapi bisa...', ['Membantu fokus', 'Menggantikan istirahat', 'Menjamin sukses'], 0, 'Lingkungan yang rapi mengurangi gangguan.'),
  Q('fokus', 'Istirahat mata dari layar disarankan...', ['Tidak perlu', 'Setelah 12 jam', 'Setiap beberapa waktu'], 2, 'Jeda mata membantu mengurangi ketegangan.'),
  Q('fokus', 'Tujuan kecil dan spesifik lebih mudah...', ['Dicapai', 'Diabaikan', 'Membingungkan'], 0, 'Target kecil lebih mudah dievaluasi.'),
  Q('fokus', 'Rasa bosan sesekali...', ['Selalu penyakit', 'Normal', 'Harus dihindari'], 1, 'Bosan adalah pengalaman yang wajar.'),
  Q('fokus', 'Jika sulit fokus terus-menerus, sebaiknya...', ['Memaksa', 'Menyalahkan diri', 'Evaluasi kebutuhan dan cari bantuan bila perlu'], 2, 'Kesulitan fokus bisa punya banyak penyebab.'),

  Q('selfcare', 'Self-care bukan berarti...', ['Memanjakan diri tanpa batas', 'Merawat kebutuhan dasar', 'Istirahat cukup'], 0, 'Self-care bukan pelarian dari tanggung jawab.'),
  Q('selfcare', 'Istirahat cukup membantu...', ['Hanya fisik', 'Energi dan mood', 'Tidak penting'], 1, 'Istirahat mendukung tubuh dan pikiran.'),
  Q('selfcare', 'Hobi ringan bisa...', ['Memberi rasa senang', 'Membuang waktu selalu', 'Berbahaya'], 0, 'Hobi bisa menjadi sumber pemulihan.'),
  Q('selfcare', 'Menetapkan waktu tanpa layar bisa...', ['Memperburuk selalu', 'Membantu relaksasi', 'Tidak perlu'], 1, 'Jeda layar memberi ruang untuk tenang.'),
  Q('selfcare', 'Merawat diri saat sakit berarti...', ['Memaksa kerja', 'Mengabaikan', 'Beristirahat dan mencari bantuan bila perlu'], 2, 'Sakit butuh perhatian dan istirahat.'),
  Q('selfcare', 'Self-care sebaiknya...', ['Mahal dan sempurna', 'Realistis dan berkelanjutan', 'Sama untuk semua'], 1, 'Yang penting bisa dilakukan secara konsisten.'),
  Q('selfcare', 'Mengatakan cukup pada aktivitas yang melelahkan adalah...', ['Bentuk self-care', 'Egois', 'Salah'], 0, 'Mengenali batas adalah bagian merawat diri.'),
  Q('selfcare', 'Rutinitas kecil yang konsisten lebih baik daripada...', ['Perubahan ekstrem sesaat', 'Istirahat', 'Dukungan'], 0, 'Konsistensi kecil lebih berkelanjutan.'),
  Q('selfcare', 'Jika merasa burnout, sebaiknya...', ['Tambah beban', 'Kurangi beban dan cari dukungan', 'Diam'], 1, 'Burnout perlu ditangani dengan mengurangi beban.'),

  Q('digital', 'Cahaya layar terang sebelum tidur bisa...', ['Membantu tidur', 'Mengganggu tidur', 'Tidak berpengaruh'], 1, 'Cahaya terang bisa menunda rasa kantuk.'),
  Q('digital', 'Istirahat dari media sosial bisa...', ['Membantu mengurangi perbandingan diri', 'Memperburuk selalu', 'Tidak perlu'], 0, 'Jeda membantu melihat penggunaan secara sadar.'),
  Q('digital', 'Notifikasi malam sebaiknya...', ['Dibatasi', 'Dibiarkan', 'Ditambah'], 0, 'Notifikasi malam bisa mengganggu istirahat.'),
  Q('digital', 'Membandingkan hidup dengan unggahan orang lain bisa...', ['Selalu memotivasi', 'Netral', 'Menurunkan mood'], 2, 'Unggahan media sosial sering tidak menampilkan keseluruhan.'),
  Q('digital', 'Waktu layar sebelum tidur sebaiknya...', ['Ditambah', 'Dikurangi', 'Tidak penting'], 1, 'Mengurangi layar membantu transisi tidur.'),
  Q('digital', 'Detox digital tidak harus...', ['Menghapus semua akun', 'Mengurangi penggunaan', 'Mengatur batas'], 0, 'Detox bisa dimulai dari batas kecil.'),
  Q('digital', 'Mengatur waktu layar bisa...', ['Menggantikan tidur', 'Membantu keseimbangan', 'Tidak berguna'], 1, 'Batas membantu menjaga keseimbangan.'),
  Q('digital', 'Jika media sosial membuat cemas, sebaiknya...', ['Terus scroll', 'Abaikan perasaan', 'Kurangi dan evaluasi'], 2, 'Perhatikan dampak penggunaan pada mood.'),
  Q('digital', 'Berhenti sejenak dari layar bisa...', ['Membuat bosan selalu', 'Memberi ruang untuk istirahat', 'Berbahaya'], 1, 'Jeda membantu menyegarkan perhatian.'),

  Q('bantuan', 'Mencari bantuan profesional adalah...', ['Langkah wajar', 'Tanda gagal', 'Tidak perlu'], 0, 'Meminta bantuan adalah langkah yang sah.'),
  Q('bantuan', 'Jika memiliki pikiran menyakiti diri, sebaiknya...', ['Diam', 'Menunggu sendirian', 'Segera cari bantuan darurat'], 2, 'Keselamatan adalah prioritas utama.'),
  Q('bantuan', 'Konselor atau psikolog dapat...', ['Membantu memahami masalah', 'Menggantikan semua dukungan', 'Memberi diagnosis instan'], 0, 'Profesional membantu proses pemahaman dan coping.'),
  Q('bantuan', 'Bantuan profesional tidak harus...', ['Ditunggu sampai parah', 'Dicari lebih awal', 'Dipertimbangkan'], 0, 'Bantuan bisa dicari sebelum kondisi memburuk.'),
  Q('bantuan', 'Saat mendampingi teman berisiko, sebaiknya...', ['Menjanjikan rahasia mutlak', 'Bantu menghubungi bantuan', 'Meninggalkan'], 1, 'Keselamatan lebih penting daripada janji kerahasiaan mutlak.'),
  Q('bantuan', 'Layanan darurat 119 bisa...', ['Dihubungi saat krisis', 'Hanya untuk fisik', 'Tidak berguna'], 0, 'Layanan darurat bisa menjadi jalur bantuan saat krisis.'),
  Q('bantuan', 'Mengonsumsi obat sebaiknya...', ['Sembarangan', 'Mengikuti teman', 'Sesuai anjuran profesional'], 2, 'Obat perlu sesuai anjuran tenaga profesional.'),
  Q('bantuan', 'Terapi bisa membantu...', ['Menghilangkan semua masalah instan', 'Mengembangkan strategi coping', 'Menggantikan usaha'], 1, 'Terapi membantu membangun strategi yang sehat.'),
  Q('bantuan', 'Jika ragu mencari bantuan, sebaiknya...', ['Menunda selamanya', 'Menyalahkan diri', 'Mulai dari orang tepercaya atau layanan konseling'], 2, 'Langkah kecil menuju bantuan tetap berarti.'),
];

const DAY_MS = 864e5;

export const dayIndex = date => Math.floor(Date.parse(date) / DAY_MS);

function mulberry32(seed) {
  let value = seed + 0x6D2B79F5;
  return () => {
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

function shuffle(items, random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function dailyQuiz(date) {
  const seed = dayIndex(date);
  const random = mulberry32(seed);
  const topic = QUIZ_TOPICS[((seed % QUIZ_TOPICS.length) + QUIZ_TOPICS.length) % QUIZ_TOPICS.length];
  const pool = shuffle(QUIZ_BANK.filter(question => question.topic === topic.id), random);
  const questions = pool.slice(0, 3).map(question => {
    const options = shuffle(question.o.map((text, index) => ({ text, index })), random);
    return {
      q: question.q,
      o: options.map(option => option.text),
      a: options.findIndex(option => option.index === question.a),
      e: question.e,
    };
  });
  return { t: topic.t, i: topic.i, s: questions };
}
