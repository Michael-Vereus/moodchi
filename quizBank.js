const Q = (topic, q, o, a, e) => ({ topic, q, o, a, e });

export const QUIZ_TOPICS = [
  { id: 'tidur', t: 'Tidur cukup, mood aman', i: 'Jam tidur yang teratur bikin mood dan fokusmu lebih stabil, bestie.' },
  { id: 'napas', t: 'Tarik napas dulu, jangan panik', i: 'Latihan napas singkat bisa bantu nurunin tegang. Gampang banget dan gratis.' },
  { id: 'stres', t: 'Lagi overwhelmed? Pelan-pelan aja', i: 'Tugas dipecah-pecah biar bebannya kerasa lebih ringan.' },
  { id: 'emosi', t: 'Kenalan sama perasaanmu', i: 'Ngerti dan nerima emosi bikin kita lebih bijak pas ngerespons sesuatu.' },
  { id: 'sosial', t: 'Gak harus jalan sendirian', i: 'Support system yang sehat bisa bantu jaga kesehatan mentalmu.' },
  { id: 'batasan', t: 'Boundaries itu valid', i: 'Punya batasan dan komunikasi yang asertif bantu jaga energi dan hubunganmu.' },
  { id: 'gerak', t: 'Gerak dikit, badan fresh', i: 'Aktivitas fisik ringan bisa bantu mood dan energimu naik.' },
  { id: 'makan', t: 'Isi tenaga dulu, bestie', i: 'Makan teratur dan cukup minum bikin badan dan fokusmu on terus.' },
  { id: 'fokus', t: 'Fokus satu-satu, gak usah rusuh', i: 'Rutinitas simpel dan jeda yang cukup bantu jaga fokusmu.' },
  { id: 'selfcare', t: 'Self-care gak harus perfect', i: 'Self-care itu ngerawat kebutuhan dasar dengan cara yang realistis, bukan yang aesthetic doang.' },
  { id: 'digital', t: 'Scroll secukupnya', i: 'Ngatur screen time bantu bikin istirahat dan aktivitasmu lebih seimbang.' },
  { id: 'bantuan', t: 'Minta bantuan itu keren, bukan lemah', i: 'Bantuan profesional dan dukungan orang terdekat itu langkah yang valid banget.' },
];

export const QUIZ_BANK = [
  Q('tidur', 'Orang dewasa idealnya tidur berapa lama sih?', ['7-9 jam', '3-4 jam', '12 jam'], 0, 'Umumnya minimal 7 jam biar badan dan otak ke-charge penuh.'),
  Q('tidur', 'Apa yang bikin tidur lebih nyenyak?', ['Scroll HP di kasur', 'Jam tidur yang konsisten', 'Ngopi tengah malam'], 1, 'Rutinitas bikin jam biologismu lebih teratur.'),
  Q('tidur', 'Sebelum tidur, mending...', ['Redupin lampu', 'Lembur sampai pagi', 'Makan berat'], 0, 'Cahaya redup ngasih sinyal ke otak kalau udah waktunya istirahat.'),
  Q('tidur', 'Kafein sebaiknya disetop berapa jam sebelum tidur?', ['1 jam', '4-6 jam', 'Gak masalah, bebas'], 1, 'Kafein bisa nempel di tubuh sampai beberapa jam.'),
  Q('tidur', 'Kalau susah tidur, mending...', ['Bangun dulu terus ngelakuin hal yang tenang', 'Rebahan sambil overthinking', 'Push rank sampai ngantuk'], 0, 'Aktivitas santai bantu pikiranmu lebih rileks.'),
  Q('tidur', 'Kamar tidur yang ideal tuh...', ['Terang dan rame', 'Adem, gelap, dan tenang', 'Panas dan pengap'], 1, 'Lingkungan yang nyaman bikin tidur lebih berkualitas.'),
  Q('tidur', 'Tidur siang kelamaan bisa...', ['Bikin tidur malam berantakan', 'Bikin tidur malam makin nyenyak', 'Gak ngaruh sama sekali'], 0, 'Tidur siang yang panjang bisa menggeser jam tidurmu.'),
  Q('tidur', 'Kebiasaan yang mendukung tidur sehat disebut...', ['Sleep debt', 'Power nap', 'Sleep hygiene'], 2, 'Sleep hygiene itu kebiasaan-kebiasaan yang bikin tidurmu lebih sehat.'),
  Q('tidur', 'Bangun di jam yang sama tiap hari bantu...', ['Jam biologis', 'Ngantuk seharian', 'Insomnia'], 0, 'Jadwal tetap bikin tubuh hafal ritme tidurmu.'),

  Q('napas', 'Pas lagi tegang, coba...', ['Nahan napas lama-lama', 'Napas pelan dan dalam', 'Napas ngebut'], 1, 'Napas pelan bikin tubuh ikut tenang.'),
  Q('napas', 'Latihan napas bisa dilakuin...', ['Cuma di klinik', 'Di mana aja', 'Cuma malam hari'], 1, 'Gak butuh alat apa-apa, tinggal napas.'),
  Q('napas', 'Kalau cemas terus-terusan ganggu hidupmu, mending...', ['Dipendam sendiri', 'Di-skip aja', 'Cari bantuan profesional'], 2, 'Minta bantuan itu wajar dan valid banget.'),
  Q('napas', 'Pernapasan diafragma tuh pakai...', ['Dada doang', 'Bahu', 'Perut'], 2, 'Napas perut bantu memperlambat ritme napasmu.'),
  Q('napas', 'Pola napas 4-4-4 artinya...', ['Tarik 4 detik, tahan 4, buang 4', 'Tarik 4 jam', 'Tahan 4 menit'], 0, 'Pakai hitungan bikin napasmu lebih teratur.'),
  Q('napas', 'Relaksasi otot progresif dilakuin dengan...', ['Tegangin lalu lemesin otot', 'Tegang terus tanpa henti', 'Cuekin badan'], 0, 'Ketegangan dilepas pelan-pelan, bagian demi bagian.'),
  Q('napas', 'Pas lagi panik, grounding bisa bantu dengan...', ['Mikirin semua masalah sekaligus', 'Fokus ke hal yang kelihatan dan kerasa', 'Nahan napas'], 1, 'Grounding narik perhatianmu balik ke saat ini.'),
  Q('napas', 'Dengerin musik yang tenang bisa...', ['Bantu rileks', 'Bikin semua orang bete', 'Gantiin semua bantuan lain'], 0, 'Musik bisa jadi salah satu cara buat rileks.'),
  Q('napas', 'Latihan napas sebaiknya...', ['Dipaksa', 'Sampai pusing', 'Sesuai kenyamananmu'], 2, 'Kalau mulai gak nyaman, berhenti dulu aja.'),

  Q('stres', 'Tugas numpuk, mulai dari...', ['Semuanya sekaligus', 'Satu langkah kecil', 'Gak usah dikerjain'], 1, 'Satu langkah kecil bikin momentum jalan.'),
  Q('stres', 'Istirahat sebentar itu...', ['Buang-buang waktu', 'Bagian dari self-care', 'Dilarang'], 1, 'Jeda bikin fokusmu balik lagi.'),
  Q('stres', 'Cerita ke teman yang bisa dipercaya bisa...', ['Ngasih dukungan', 'Selalu bikin makin parah', 'Gak ada gunanya'], 0, 'Dukungan dari orang terdekat tuh penting banget.'),
  Q('stres', 'Mecah tugas gede jadi bagian kecil bantu...', ['Nambah-nambahin kerjaan', 'Ngurangin beban', 'Bikin makin lama'], 1, 'Langkah kecil lebih gampang dimulai.'),
  Q('stres', 'Pas lagi overwhelmed, coba tulis...', ['Prioritas yang bisa kamu kendalikan', 'Semua kekhawatiran tanpa henti', 'Hal-hal yang gak bisa diubah'], 0, 'Fokus ke hal yang memang bisa kamu lakuin.'),
  Q('stres', 'Stres sesekali itu...', ['Bagian dari hidup', 'Selalu bahaya', 'Tanda kamu lemah'], 0, 'Stres adalah respons yang wajar.'),
  Q('stres', 'Teknik brain dump artinya...', ['Nulis semua isi kepala di kertas', 'Nahan semua pikiran', 'Ngehindarin masalah'], 0, 'Nulis bantu ngeluarin isi kepala yang berisik.'),
  Q('stres', 'Bikin skala prioritas bantu...', ['Fokus ke hal yang penting', 'Nambah konflik', 'Bikin begadang'], 0, 'Prioritas ngasih arah biar kamu gak bingung.'),
  Q('stres', 'Kalau stres udah ganggu aktivitas harian, mending...', ['Cari bantuan', 'Pura-pura baik-baik aja', 'Ngurung diri'], 0, 'Bantuan bisa cegah bebanmu numpuk.'),

  Q('emosi', 'Kemampuan buat ngenalin emosi sendiri disebut...', ['Kesadaran emosi', 'Denial', 'Cuek'], 0, 'Kesadaran emosi itu langkah awal buat ngerti diri sendiri.'),
  Q('emosi', 'Semua emosi itu...', ['Gak pernah wajar', 'Wajar, termasuk sedih dan marah', 'Harus ditekan'], 1, 'Emosi ngasih tahu apa yang lagi kamu butuhin.'),
  Q('emosi', 'Nulis perasaan bisa...', ['Bantu kamu ngerti diri sendiri', 'Selalu bikin makin parah', 'Gak ada gunanya'], 0, 'Nulis bantu kamu memproses perasaan.'),
  Q('emosi', 'Pas lagi marah, mending...', ['Nyerang orang', 'Kasih jeda dulu sebelum ngerespons', 'Lampiasin ke orang lain'], 1, 'Jeda bantu kamu milih respons yang lebih baik.'),
  Q('emosi', 'Nangis bisa...', ['Bantu ngelepas tegang', 'Selalu tanda lemah', 'Dilarang'], 0, 'Nangis itu respons tubuh yang wajar, gak usah malu.'),
  Q('emosi', 'Nerima perasaan bukan berarti...', ['Nyerah', 'Ngebiarin semuanya gitu aja', 'Ngakuin tanpa menghakimi'], 2, 'Nerima gak sama dengan pasrah.'),
  Q('emosi', 'Self-talk yang sehat tuh...', ['Kasar', 'Kayak temen yang suportif', 'Ngehina diri sendiri'], 1, 'Ngomong baik ke diri sendiri bantu bikin tenang.'),
  Q('emosi', 'Mood bisa dipengaruhi oleh...', ['Tidur, gerak, sosial, dan makanan', 'Cuma cuaca', 'Cuma hoki'], 0, 'Banyak hal sehari-hari yang ikut ngaruh ke mood.'),
  Q('emosi', 'Kalau sedih berlarut-larut, mending...', ['Nyalahin diri sendiri', 'Cari dukungan profesional', 'Diem aja'], 1, 'Dukungan profesional bisa bantu banget.'),

  Q('sosial', 'Dukungan sosial bisa...', ['Bantu kesehatan mental', 'Selalu bikin makin parah', 'Gak penting'], 0, 'Koneksi sama orang lain itu kebutuhan dasar.'),
  Q('sosial', 'Pas temen lagi curhat, mending...', ['Dengerin', 'Langsung ngejudge', 'Ngalihin topik'], 0, 'Dengerin tanpa menghakimi tuh bantu banget.'),
  Q('sosial', 'Minta bantuan itu...', ['Tanda lemah', 'Tanda berani', 'Gak perlu'], 1, 'Minta bantuan adalah langkah yang bertanggung jawab.'),
  Q('sosial', 'Jaga hubungan baik bisa dengan...', ['Hadir dan dengerin', 'Muncul pas butuh doang', 'Cuekin'], 0, 'Kehadiran yang konsisten bangun hubungan yang kuat.'),
  Q('sosial', 'Boundaries dalam pertemanan itu...', ['Penting', 'Salah', 'Cuma buat orang dewasa'], 0, 'Batasan ngelindungin kedua belah pihak.'),
  Q('sosial', 'Kalau lagi ngerasa kesepian, mending...', ['Ngurung diri', 'Hubungin orang yang kamu percaya', 'Bandingin diri sama orang lain'], 1, 'Koneksi kecil aja bisa bantu.'),
  Q('sosial', 'Mendukung teman bukan berarti...', ['Gantiin peran profesional', 'Dengerin dia', 'Nemenin dia'], 0, 'Dukungan dari teman ada batas sehatnya.'),
  Q('sosial', 'Konflik sehat bisa diselesein dengan...', ['Diem selamanya', 'Kekerasan', 'Komunikasi terbuka'], 2, 'Ngobrol terbuka bantu nemuin solusi.'),
  Q('sosial', 'Berbagi perasaan ke orang yang aman bisa...', ['Bikin malu', 'Ngurangin beban', 'Bikin semua masalah langsung ilang'], 1, 'Cerita bisa bikin hati lebih lega.'),

  Q('batasan', 'Bilang tidak ke hal yang kelewat batas itu...', ['Boundaries yang sehat', 'Selalu egois', 'Sebuah kesalahan'], 0, 'Batasan bantu jaga kapasitas dirimu.'),
  Q('batasan', 'Komunikasi asertif artinya...', ['Nyampein kebutuhan dengan jelas dan sopan', 'Nyerang', 'Diem aja'], 0, 'Asertif itu menghargai diri sendiri dan orang lain.'),
  Q('batasan', 'Boundaries bantu...', ['Ngejauhin semua orang', 'Ngelindungin energimu', 'Ngehindarin tanggung jawab'], 1, 'Batasan jaga energi dan hubunganmu tetap sehat.'),
  Q('batasan', 'Pas lagi capek banget, mending...', ['Kenali batasmu', 'Maksain diri', 'Cuekin badan'], 0, 'Ngenalin batas cegah kamu kecapekan parah.'),
  Q('batasan', 'Minta waktu buat mikirin sebuah permintaan itu...', ['Gak sopan', 'Wajar', 'Dilarang'], 1, 'Jeda bantu kamu ngasih jawaban yang tepat.'),
  Q('batasan', 'Active listening itu melibatkan...', ['Merhatiin dan nanya', 'Nyela omongan', 'Ngehakimi'], 0, 'Dengerin dulu sebelum ngerespons.'),
  Q('batasan', 'Kritik bisa disampein dengan...', ['Ngerendahin', 'Fokus ke perilakunya, bukan orangnya', 'Mempermalukan'], 1, 'Fokus ke perilaku lebih membangun.'),
  Q('batasan', 'Kalau ada yang ngelanggar batasanmu, mending...', ['Bales dengan kekerasan', 'Diem aja', 'Sampein dengan tenang'], 2, 'Jelasin batasanmu dengan jelas dan tenang.'),
  Q('batasan', 'Batasan bisa berubah...', ['Gak pernah', 'Cuma sekali', 'Sesuai kebutuhan dan situasi'], 2, 'Batasan menyesuaikan kondisi dan kapasitasmu.'),

  Q('gerak', 'Gerak ringan bisa bantu...', ['Mood kamu', 'Otot doang', 'Gak ada'], 0, 'Gerak bisa bikin mood naik.'),
  Q('gerak', 'Olahraga yang kamu suka bakal lebih gampang...', ['Dijalanin rutin', 'Ngebosenin', 'Bahaya'], 0, 'Kegiatan yang kamu suka lebih awet dilakuin.'),
  Q('gerak', 'Peregangan sebentar pas duduk kelamaan...', ['Bahaya', 'Ngebantu', 'Gak perlu'], 1, 'Peregangan bantu ngurangin badan kaku.'),
  Q('gerak', 'Jalan kaki 10 menit bisa...', ['Gantiin semua jenis olahraga', 'Ngasih jeda dan gerak', 'Bikin makin parah'], 1, 'Gerak sebentar pun tetap ada manfaatnya.'),
  Q('gerak', 'Dengerin tubuh pas lagi capek artinya...', ['Istirahat sesuai kebutuhan', 'Dipaksa terus', 'Dicuekin'], 0, 'Tubuh ngasih sinyal yang perlu direspons.'),
  Q('gerak', 'Postur duduk sebaiknya...', ['Bungkuk ekstrem', 'Nyaman dan tegak', 'Gak penting'], 1, 'Postur yang nyaman bantu ngurangin pegal.'),
  Q('gerak', 'Rutin gerak bisa bikin tidur...', ['Lebih nyenyak', 'Lebih berantakan', 'Gak ngaruh'], 0, 'Aktivitas fisik mendukung tidur yang sehat.'),
  Q('gerak', 'Kalau cedera, mending...', ['Lanjut maksa', 'Konsultasi ke profesional', 'Cuekin'], 1, 'Cedera butuh penanganan yang tepat.'),
  Q('gerak', 'Mulai gerak sebaiknya...', ['Dari target kecil', 'Langsung ekstrem', 'Tanpa pemanasan'], 0, 'Target kecil lebih aman dan realistis.'),

  Q('makan', 'Minum air yang cukup bantu...', ['Cuma ngilangin haus', 'Tubuh dan fokusmu', 'Gak penting'], 1, 'Hidrasi mendukung kerja tubuh.'),
  Q('makan', 'Makan teratur bisa...', ['Jaga energi tetap stabil', 'Selalu bikin masalah', 'Gantiin tidur'], 0, 'Pola makan teratur bikin energimu gak naik-turun.'),
  Q('makan', 'Skip sarapan buat sebagian orang bisa...', ['Selalu bagus', 'Ganggu fokus', 'Gak ngaruh'], 1, 'Tiap orang responsnya beda-beda.'),
  Q('makan', 'Kafein kebanyakan bisa...', ['Bikin tidur sehat', 'Ganggu tidur', 'Gak ngaruh'], 1, 'Kafein bisa ngacauin waktu istirahatmu.'),
  Q('makan', 'Makan buah dan sayur bantu...', ['Asupan gizi', 'Cuma soal rasa', 'Gak perlu'], 0, 'Buah dan sayur ngasih nutrisi penting.'),
  Q('makan', 'Makan sambil buru-buru bisa...', ['Bantu pencernaan', 'Ganggu sinyal kenyang', 'Dianjurkan'], 1, 'Makan pelan bantu kamu sadar kapan udah kenyang.'),
  Q('makan', 'Rasa haus bisa jadi...', ['Tanda dehidrasi', 'Selalu tanda lapar', 'Gak penting'], 0, 'Haus itu sinyal tubuh butuh cairan.'),
  Q('makan', 'Pola makan sebaiknya...', ['Ikut-ikutan tren tanpa mikir', 'Sama buat semua orang', 'Disesuaikan kebutuhanmu'], 2, 'Kebutuhan tiap orang beda-beda.'),
  Q('makan', 'Kalau punya kondisi medis, pola makan sebaiknya...', ['Diubah sendiri', 'Dikonsultasiin dulu', 'Dicuekin'], 1, 'Konsultasi bantu milih pola yang aman buat kamu.'),

  Q('fokus', 'Notif yang kebanyakan bisa...', ['Ganggu fokus', 'Selalu membantu', 'Gak ngaruh'], 0, 'Notif bikin perhatianmu kepecah-pecah.'),
  Q('fokus', 'Teknik pomodoro tuh pakai...', ['Interval fokus dan istirahat', 'Tidur seharian', 'Multitasking'], 0, 'Jeda yang teratur bantu jaga fokus.'),
  Q('fokus', 'Multitasking berlebihan bisa...', ['Naikin fokus', 'Nurunin kualitas kerjaan', 'Selalu bagus'], 1, 'Gonta-ganti tugas terus bikin perhatian cepat habis.'),
  Q('fokus', 'Bikin rencana sederhana bisa...', ['Selalu nambah stres', 'Ngurangin kebingungan', 'Gak perlu'], 1, 'Rencana simpel ngasih arah.'),
  Q('fokus', 'Area kerja yang rapi bisa...', ['Bantu fokus', 'Gantiin istirahat', 'Jamin sukses'], 0, 'Tempat yang rapi ngurangin distraksi.'),
  Q('fokus', 'Istirahatin mata dari layar disaranin...', ['Gak perlu', 'Setelah 12 jam', 'Tiap beberapa waktu sekali'], 2, 'Jeda buat mata bantu ngurangin tegang.'),
  Q('fokus', 'Target kecil dan spesifik lebih gampang...', ['Dicapai', 'Dicuekin', 'Bikin bingung'], 0, 'Target kecil lebih gampang dievaluasi.'),
  Q('fokus', 'Rasa bosan sesekali itu...', ['Selalu penyakit', 'Normal', 'Harus dihindari'], 1, 'Bosan itu pengalaman yang wajar.'),
  Q('fokus', 'Kalau susah fokus terus-terusan, mending...', ['Maksain diri', 'Nyalahin diri sendiri', 'Evaluasi kebutuhanmu dan cari bantuan kalau perlu'], 2, 'Susah fokus bisa punya banyak penyebab.'),

  Q('selfcare', 'Self-care bukan berarti...', ['Manjain diri tanpa batas', 'Ngerawat kebutuhan dasar', 'Istirahat cukup'], 0, 'Self-care bukan kabur dari tanggung jawab.'),
  Q('selfcare', 'Istirahat cukup bantu...', ['Fisik doang', 'Energi dan mood', 'Gak penting'], 1, 'Istirahat bikin badan dan pikiran sama-sama pulih.'),
  Q('selfcare', 'Hobi ringan bisa...', ['Bikin seneng', 'Selalu buang waktu', 'Berbahaya'], 0, 'Hobi bisa jadi sumber recharge.'),
  Q('selfcare', 'Bikin waktu bebas layar bisa...', ['Selalu bikin makin parah', 'Bantu rileks', 'Gak perlu'], 1, 'Jeda dari layar ngasih ruang buat tenang.'),
  Q('selfcare', 'Ngerawat diri pas lagi sakit artinya...', ['Maksa tetap kerja', 'Cuekin', 'Istirahat dan cari bantuan kalau perlu'], 2, 'Sakit butuh perhatian dan istirahat.'),
  Q('selfcare', 'Self-care sebaiknya...', ['Mahal dan perfect', 'Realistis dan bisa dijalanin terus', 'Sama buat semua orang'], 1, 'Yang penting bisa kamu lakuin secara konsisten.'),
  Q('selfcare', 'Bilang cukup ke aktivitas yang bikin capek itu...', ['Bentuk self-care', 'Egois', 'Salah'], 0, 'Ngenalin batas itu bagian dari ngerawat diri.'),
  Q('selfcare', 'Rutinitas kecil yang konsisten lebih baik daripada...', ['Perubahan ekstrem sesaat', 'Istirahat', 'Dukungan'], 0, 'Konsisten dikit-dikit lebih awet.'),
  Q('selfcare', 'Kalau ngerasa burnout, mending...', ['Nambah beban', 'Ngurangin beban dan cari dukungan', 'Diem aja'], 1, 'Burnout perlu ditangani dengan ngurangin beban.'),

  Q('digital', 'Cahaya layar yang terang sebelum tidur bisa...', ['Bantu tidur', 'Ganggu tidur', 'Gak ngaruh'], 1, 'Cahaya terang bisa nunda rasa ngantuk.'),
  Q('digital', 'Rehat dari media sosial bisa...', ['Bantu ngurangin bandingin diri sama orang lain', 'Selalu bikin makin parah', 'Gak perlu'], 0, 'Jeda bantu kamu lebih sadar sama cara pakai medsos.'),
  Q('digital', 'Notif malam hari sebaiknya...', ['Dibatasi', 'Dibiarin', 'Ditambah'], 0, 'Notif malam bisa ganggu istirahatmu.'),
  Q('digital', 'Bandingin hidupmu sama postingan orang lain bisa...', ['Selalu bikin termotivasi', 'Netral aja', 'Nurunin mood'], 2, 'Postingan medsos sering gak nunjukin cerita lengkapnya.'),
  Q('digital', 'Waktu layar sebelum tidur sebaiknya...', ['Ditambah', 'Dikurangi', 'Gak penting'], 1, 'Ngurangin layar bantu transisi ke tidur.'),
  Q('digital', 'Digital detox gak harus...', ['Hapus semua akun', 'Ngurangin pemakaian', 'Bikin batasan'], 0, 'Detox bisa dimulai dari batas-batas kecil.'),
  Q('digital', 'Ngatur screen time bisa...', ['Gantiin tidur', 'Bantu keseimbangan hidupmu', 'Gak berguna'], 1, 'Batasan bantu jaga keseimbangan.'),
  Q('digital', 'Kalau medsos bikin kamu cemas, mending...', ['Terus scroll', 'Cuekin perasaannya', 'Kurangin dan evaluasi'], 2, 'Perhatiin dampak medsos ke mood kamu.'),
  Q('digital', 'Berhenti sebentar dari layar bisa...', ['Selalu bikin bosan', 'Ngasih ruang buat istirahat', 'Berbahaya'], 1, 'Jeda bikin perhatianmu fresh lagi.'),

  Q('bantuan', 'Cari bantuan profesional itu...', ['Langkah yang wajar', 'Tanda gagal', 'Gak perlu'], 0, 'Minta bantuan itu langkah yang valid.'),
  Q('bantuan', 'Kalau punya pikiran buat nyakitin diri sendiri, mending...', ['Diem aja', 'Nunggu sendirian', 'Segera cari bantuan darurat'], 2, 'Keselamatanmu adalah prioritas utama.'),
  Q('bantuan', 'Konselor atau psikolog bisa...', ['Bantu kamu ngerti masalahmu', 'Gantiin semua dukungan lain', 'Ngasih diagnosis instan'], 0, 'Profesional bantu proses memahami dan ngadepin masalah.'),
  Q('bantuan', 'Bantuan profesional gak harus...', ['Nunggu sampai parah', 'Dicari lebih awal', 'Dipertimbangkan'], 0, 'Bantuan bisa dicari sebelum kondisi makin berat.'),
  Q('bantuan', 'Pas nemenin temen yang lagi berisiko, mending...', ['Janji bakal rahasiain semuanya', 'Bantu dia hubungin bantuan', 'Ninggalin dia'], 1, 'Keselamatan lebih penting daripada janji rahasia mutlak.'),
  Q('bantuan', 'Layanan darurat 119 bisa...', ['Dihubungi pas lagi krisis', 'Cuma buat masalah fisik', 'Gak berguna'], 0, 'Layanan darurat bisa jadi jalur bantuan saat krisis.'),
  Q('bantuan', 'Minum obat sebaiknya...', ['Sembarangan', 'Ikut-ikutan temen', 'Sesuai anjuran profesional'], 2, 'Obat harus sesuai anjuran tenaga profesional.'),
  Q('bantuan', 'Terapi bisa bantu...', ['Ngilangin semua masalah secara instan', 'Ngembangin strategi coping', 'Gantiin usahamu'], 1, 'Terapi bantu bangun strategi yang sehat.'),
  Q('bantuan', 'Kalau ragu buat cari bantuan, mending...', ['Nunda selamanya', 'Nyalahin diri sendiri', 'Mulai dari orang tepercaya atau layanan konseling'], 2, 'Langkah kecil menuju bantuan tetap berarti.'),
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
