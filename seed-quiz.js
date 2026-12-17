import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const Q = (topic, q, o, a, e) => ({ topic, q, o, a, e });

export const QUIZ_TOPICS = [
  { id: 'tidur', t: 'Tidur cukup, mood aman', i: 'Tidur teratur bikin mood dan fokusmu lebih stabil, bestie.' },
  { id: 'napas', t: 'Tarik napas dulu, jangan panik', i: 'Napas pelan-pelan bisa bantu nurunin tegang. Gampang dan gratis!' },
  { id: 'stres', t: 'Lagi pusing banget? Pelan-pelan aja', i: 'Tugas dipecah kecil-kecil biar gak kerasa berat.' },
  { id: 'emosi', t: 'Kenalan sama perasaanmu', i: 'Ngerti dan nerima perasaan bikin kamu lebih santai pas ngadepin sesuatu.' },
  { id: 'sosial', t: 'Gak harus jalan sendirian', i: 'Punya temen atau orang yang support itu bantu banget buat jaga kesehatan mentalmu.' },
  { id: 'batasan', t: 'Berani bilang "cukup"', i: 'Tau batasmu dan ngomong jujur dengan sopan bikin tenaga dan hubunganmu tetap aman.' },
  { id: 'gerak', t: 'Gerak dikit, badan fresh', i: 'Gerak santai aja bisa bikin mood dan tenagamu naik.' },
  { id: 'makan', t: 'Isi tenaga dulu, bestie', i: 'Makan teratur dan cukup minum bikin badan dan fokusmu on terus.' },
  { id: 'fokus', t: 'Fokus satu-satu, gak usah rusuh', i: 'Rutinitas simpel dan rehat sebentar bantu kamu tetap fokus.' },
  { id: 'selfcare', t: 'Self-care gak harus perfect', i: 'Self-care itu ngurus kebutuhan dasar dengan cara yang realistis, bukan yang estetik doang.' },
  { id: 'digital', t: 'Scroll secukupnya', i: 'Ngatur waktu main HP bikin istirahat dan aktivitasmu lebih seimbang.' },
  { id: 'bantuan', t: 'Minta bantuan itu keren, bukan lemah', i: 'Minta tolong ke ahli atau orang terdekat itu langkah yang valid banget.' },
];

export const QUIZ_BANK = [
  Q('tidur', 'Orang dewasa idealnya tidur berapa jam sih?', ['7-9 jam', '3-4 jam', '12 jam'], 0, 'Minimal 7 jam biar badan dan otak ke-charge penuh.'),
  Q('tidur', 'Apa yang bikin tidur lebih nyenyak?', ['Scroll HP di kasur', 'Tidur di jam yang sama tiap hari', 'Ngopi tengah malam'], 1, 'Jam tidur yang tetap bikin badan hafal kapan waktunya istirahat.'),
  Q('tidur', 'Sebelum tidur, mending...', ['Redupin lampu', 'Lembur sampai pagi', 'Makan banyak banget'], 0, 'Lampu redup ngasih tau otak kalau udah waktunya santai.'),
  Q('tidur', 'Kopi sebaiknya disetop berapa jam sebelum tidur?', ['1 jam', '4-6 jam', 'Bebas, gak masalah'], 1, 'Efek kopi bisa nempel di badan sampai beberapa jam.'),
  Q('tidur', 'Kalau susah tidur, mending...', ['Bangun dulu, terus ngelakuin hal yang santai', 'Rebahan sambil overthinking', 'Main game sampai ngantuk'], 0, 'Kegiatan santai bikin pikiranmu lebih adem.'),
  Q('tidur', 'Kamar tidur yang enak tuh...', ['Terang dan rame', 'Adem, gelap, dan tenang', 'Panas dan pengap'], 1, 'Kamar yang nyaman bikin tidurmu lebih puas.'),
  Q('tidur', 'Tidur siang kelamaan bisa...', ['Bikin tidur malam berantakan', 'Bikin tidur malam makin nyenyak', 'Gak ngaruh sama sekali'], 0, 'Tidur siang yang kepanjangan bikin jam tidurmu geser.'),
  Q('tidur', 'Mana kebiasaan yang bikin tidurmu lebih enak?', ['Begadang tiap malam', 'Tidur siang 5 jam', 'Rutin ngelakuin hal santai sebelum tidur'], 2, 'Kebiasaan santai sebelum tidur bikin badan lebih gampang ngantuk.'),
  Q('tidur', 'Bangun di jam yang sama tiap hari bikin...', ['Badan hafal jadwal tidurmu', 'Ngantuk seharian', 'Susah tidur'], 0, 'Jadwal yang tetap bikin badanmu ngerti kapan harus tidur dan bangun.'),

  Q('napas', 'Pas lagi tegang, coba...', ['Nahan napas lama-lama', 'Napas pelan dan dalam', 'Napas ngebut'], 1, 'Napas pelan bikin badan ikut tenang.'),
  Q('napas', 'Latihan napas bisa dilakuin...', ['Cuma di klinik', 'Di mana aja', 'Cuma malam hari'], 1, 'Gak butuh alat apa-apa, tinggal napas.'),
  Q('napas', 'Kalau cemas terus-terusan ganggu hidupmu, mending...', ['Dipendam sendiri', 'Di-skip aja', 'Cerita ke psikolog atau konselor'], 2, 'Minta bantuan itu wajar dan valid banget.'),
  Q('napas', 'Napas yang bener tuh yang bikin...', ['Dada naik-turun kenceng', 'Bahu naik', 'Perut ikut kembang-kempis'], 2, 'Napas perut bikin ritme napasmu jadi lebih pelan.'),
  Q('napas', 'Napas 4-4-4 artinya...', ['Tarik 4 detik, tahan 4, buang 4', 'Tarik 4 jam', 'Tahan 4 menit'], 0, 'Pakai hitungan bikin napasmu lebih teratur.'),
  Q('napas', 'Biar badan lemes, otot bisa...', ['Dikencengin dulu, terus dilemesin', 'Ditegangin terus', 'Dicuekin aja'], 0, 'Dikencengin lalu dilemesin bikin ketegangannya lepas pelan-pelan.'),
  Q('napas', 'Pas lagi panik, coba fokus ke...', ['Semua masalah sekaligus', 'Hal yang kelihatan dan kerasa di sekitarmu', 'Nahan napas'], 1, 'Fokus ke sekitar narik pikiranmu balik ke saat ini.'),
  Q('napas', 'Dengerin musik yang kalem bisa...', ['Bantu kamu lebih rileks', 'Bikin semua orang bete', 'Gantiin semua bantuan lain'], 0, 'Musik bisa jadi cara simpel buat nenangin diri.'),
  Q('napas', 'Latihan napas sebaiknya...', ['Dipaksa', 'Sampai pusing', 'Sesuai yang bikin kamu nyaman'], 2, 'Kalau mulai gak enak, berhenti dulu aja.'),

  Q('stres', 'Tugas numpuk, mulai dari...', ['Semuanya sekaligus', 'Satu hal kecil dulu', 'Gak usah dikerjain'], 1, 'Satu langkah kecil bikin kamu mulai jalan.'),
  Q('stres', 'Rehat sebentar itu...', ['Buang-buang waktu', 'Bagian dari self-care', 'Dilarang'], 1, 'Rehat bikin fokusmu balik lagi.'),
  Q('stres', 'Cerita ke temen yang bisa dipercaya bisa...', ['Bikin kamu ngerasa didukung', 'Selalu bikin makin parah', 'Gak ada gunanya'], 0, 'Ada yang dengerin tuh ngelegain banget.'),
  Q('stres', 'Mecah tugas gede jadi bagian kecil bikin...', ['Kerjaan nambah', 'Beban lebih ringan', 'Makin lama kelar'], 1, 'Langkah kecil lebih gampang dimulai.'),
  Q('stres', 'Pas lagi pusing banget, coba tulis...', ['Hal yang masih bisa kamu atur', 'Semua kekhawatiran tanpa henti', 'Hal yang gak bisa diubah'], 0, 'Fokus ke hal yang emang bisa kamu lakuin.'),
  Q('stres', 'Stres sesekali itu...', ['Bagian dari hidup', 'Selalu bahaya', 'Tanda kamu lemah'], 0, 'Stres itu hal yang wajar.'),
  Q('stres', 'Nulis semua isi kepala ke kertas bisa...', ['Bikin kepala lebih ringan', 'Bikin makin pusing', 'Bikin lupa semuanya'], 0, 'Pikiran yang ditulis bikin kepala gak seberisik tadi.'),
  Q('stres', 'Milih mana yang paling penting dulu bikin...', ['Kamu fokus ke yang penting', 'Konflik nambah', 'Begadang'], 0, 'Tau mana yang duluan bikin kamu gak bingung.'),
  Q('stres', 'Kalau stres udah ganggu aktivitas harianmu, mending...', ['Cari bantuan', 'Pura-pura baik-baik aja', 'Ngurung diri'], 0, 'Minta bantuan bisa cegah bebanmu numpuk.'),

  Q('emosi', 'Ngenalin perasaan sendiri itu...', ['Langkah awal buat ngerti diri sendiri', 'Gak ada gunanya', 'Buang-buang waktu'], 0, 'Tau lagi ngerasain apa itu awal buat ngerti diri sendiri.'),
  Q('emosi', 'Semua perasaan itu...', ['Gak pernah wajar', 'Wajar, termasuk sedih dan marah', 'Harus ditahan'], 1, 'Perasaan ngasih tau apa yang lagi kamu butuhin.'),
  Q('emosi', 'Nulis perasaan bisa...', ['Bantu kamu ngerti diri sendiri', 'Selalu bikin makin parah', 'Gak ada gunanya'], 0, 'Nulis bantu kamu nyusun isi hati.'),
  Q('emosi', 'Pas lagi marah, mending...', ['Nyerang orang', 'Diem dulu sebentar sebelum bales', 'Lampiasin ke orang lain'], 1, 'Jeda bantu kamu milih respons yang gak disesali nanti.'),
  Q('emosi', 'Nangis itu...', ['Bantu ngelepas tegang', 'Selalu tanda lemah', 'Dilarang'], 0, 'Nangis itu wajar, gak usah malu.'),
  Q('emosi', 'Nerima perasaan itu artinya...', ['Nyerah', 'Ngebiarin semuanya gitu aja', 'Ngakuin perasaan tanpa nyalahin diri'], 2, 'Nerima gak sama dengan pasrah.'),
  Q('emosi', 'Ngomong ke diri sendiri sebaiknya...', ['Kasar', 'Kayak temen yang suportif', 'Ngejelekin diri'], 1, 'Ngomong baik ke diri sendiri bikin lebih tenang.'),
  Q('emosi', 'Mood bisa dipengaruhi oleh...', ['Tidur, gerak, temen, dan makanan', 'Cuma cuaca', 'Cuma hoki'], 0, 'Banyak hal sehari-hari yang ikut ngaruh ke mood.'),
  Q('emosi', 'Kalau sedih berlarut-larut, mending...', ['Nyalahin diri sendiri', 'Cari bantuan ke ahli', 'Diem aja'], 1, 'Ahli bisa bantu banget.'),

  Q('sosial', 'Punya orang yang support tuh...', ['Bantu jaga kesehatan mental', 'Selalu bikin makin parah', 'Gak penting'], 0, 'Butuh koneksi sama orang lain itu hal yang normal.'),
  Q('sosial', 'Pas temen lagi curhat, mending...', ['Dengerin', 'Langsung ngejudge', 'Ngalihin topik'], 0, 'Dengerin tanpa nge-judge tuh bantu banget.'),
  Q('sosial', 'Minta tolong itu...', ['Tanda lemah', 'Tanda berani', 'Gak perlu'], 1, 'Minta tolong itu langkah yang bertanggung jawab.'),
  Q('sosial', 'Biar pertemanan awet, kamu bisa...', ['Hadir dan dengerin', 'Muncul pas butuh doang', 'Cuekin'], 0, 'Hadir terus bikin hubungan makin kuat.'),
  Q('sosial', 'Punya batasan dalam pertemanan itu...', ['Penting', 'Salah', 'Cuma buat orang dewasa'], 0, 'Batasan ngelindungin kamu dan temenmu.'),
  Q('sosial', 'Kalau lagi ngerasa kesepian, mending...', ['Ngurung diri', 'Chat orang yang kamu percaya', 'Bandingin diri sama orang lain'], 1, 'Ngobrol dikit aja bisa bantu.'),
  Q('sosial', 'Nemenin temen yang lagi susah itu bukan berarti...', ['Gantiin psikolog', 'Dengerin dia', 'Nemenin dia'], 0, 'Bantuan dari temen ada batasnya, dan itu gak apa-apa.'),
  Q('sosial', 'Kalau lagi berantem sama temen, mending...', ['Diem selamanya', 'Pakai kekerasan', 'Ngobrol terbuka'], 2, 'Ngobrol terbuka bantu nemuin jalan keluar.'),
  Q('sosial', 'Cerita ke orang yang aman bisa...', ['Bikin malu', 'Ngurangin beban', 'Bikin semua masalah langsung ilang'], 1, 'Cerita bikin hati lebih lega.'),

  Q('batasan', 'Bilang "gak bisa" ke hal yang udah kelewat batas itu...', ['Hak kamu', 'Selalu egois', 'Sebuah kesalahan'], 0, 'Kamu boleh banget bilang cukup biar tenagamu gak habis.'),
  Q('batasan', 'Cara ngomong yang pas kalau lagi butuh sesuatu...', ['Jelas dan sopan', 'Nyerang', 'Diem aja'], 0, 'Ngomong jelas dan sopan itu menghargai kamu dan orang lain.'),
  Q('batasan', 'Punya batasan bikin...', ['Semua orang menjauh', 'Tenagamu terjaga', 'Kamu lepas tanggung jawab'], 1, 'Batasan jaga tenaga dan hubunganmu tetap sehat.'),
  Q('batasan', 'Pas lagi capek banget, mending...', ['Tau kapan harus berhenti', 'Maksain diri', 'Cuekin badan'], 0, 'Tau kapan harus berhenti nyegah kamu kecapekan parah.'),
  Q('batasan', 'Minta waktu buat mikirin sebuah permintaan itu...', ['Gak sopan', 'Wajar', 'Dilarang'], 1, 'Waktu mikir bantu kamu jawab dengan tepat.'),
  Q('batasan', 'Dengerin dengan bener itu artinya...', ['Merhatiin dan nanya balik', 'Nyela omongan', 'Nge-judge'], 0, 'Dengerin dulu baru bales.'),
  Q('batasan', 'Kalau mau ngasih kritik, mending...', ['Ngerendahin orangnya', 'Bahas perbuatannya, bukan orangnya', 'Mempermalukan'], 1, 'Bahas perbuatannya aja lebih enak diterima.'),
  Q('batasan', 'Kalau ada yang ngelanggar batasanmu, mending...', ['Bales pakai kekerasan', 'Diem aja', 'Bilang dengan tenang'], 2, 'Bilang jelas dan tenang biar pesannya nyampe.'),
  Q('batasan', 'Batasanmu bisa berubah...', ['Gak pernah', 'Cuma sekali', 'Sesuai kondisi dan kebutuhanmu'], 2, 'Batasan boleh disesuaikan sama situasimu.'),

  Q('gerak', 'Gerak santai bisa bikin...', ['Mood naik', 'Cuma otot yang kerja', 'Gak ada efek'], 0, 'Gerak bisa bikin mood naik.'),
  Q('gerak', 'Olahraga yang kamu suka bakal lebih gampang...', ['Dijalanin rutin', 'Ngebosenin', 'Bahaya'], 0, 'Kegiatan yang kamu suka lebih awet dilakuin.'),
  Q('gerak', 'Ngulet sebentar pas duduk kelamaan...', ['Bahaya', 'Ngebantu', 'Gak perlu'], 1, 'Ngulet bantu ngurangin badan kaku.'),
  Q('gerak', 'Jalan kaki 10 menit bisa...', ['Gantiin semua jenis olahraga', 'Ngasih jeda dan bikin badan gerak', 'Bikin makin parah'], 1, 'Gerak sebentar pun tetap ada manfaatnya.'),
  Q('gerak', 'Dengerin badan pas lagi capek artinya...', ['Istirahat sesuai kebutuhan', 'Dipaksa terus', 'Dicuekin'], 0, 'Badan ngasih sinyal yang harus didengerin.'),
  Q('gerak', 'Duduknya sebaiknya...', ['Bungkuk banget', 'Nyaman dan tegak', 'Gak penting'], 1, 'Duduk nyaman bikin badan gak gampang pegal.'),
  Q('gerak', 'Rutin gerak bisa bikin tidur...', ['Lebih nyenyak', 'Lebih berantakan', 'Gak ngaruh'], 0, 'Banyak gerak bikin tidur lebih enak.'),
  Q('gerak', 'Kalau cedera, mending...', ['Lanjut maksa', 'Periksa ke dokter', 'Cuekin'], 1, 'Cedera butuh ditangani dengan bener.'),
  Q('gerak', 'Mulai olahraga sebaiknya...', ['Dari target kecil', 'Langsung ekstrem', 'Tanpa pemanasan'], 0, 'Target kecil lebih aman dan masuk akal.'),

  Q('makan', 'Minum air yang cukup bantu...', ['Cuma ngilangin haus', 'Badan dan fokusmu', 'Gak penting'], 1, 'Cukup minum bikin badan kerja lebih lancar.'),
  Q('makan', 'Makan teratur bisa...', ['Bikin tenagamu stabil', 'Selalu bikin masalah', 'Gantiin tidur'], 0, 'Makan teratur bikin tenagamu gak naik-turun.'),
  Q('makan', 'Skip sarapan buat sebagian orang bisa...', ['Selalu bagus', 'Bikin susah fokus', 'Gak ngaruh'], 1, 'Tiap orang beda-beda responsnya.'),
  Q('makan', 'Kopi atau minuman berkafein kebanyakan bisa...', ['Bikin tidur lebih nyenyak', 'Ganggu tidur', 'Gak ngaruh'], 1, 'Kafein bisa ngacauin waktu istirahatmu.'),
  Q('makan', 'Makan buah dan sayur bantu...', ['Badan dapet gizi', 'Cuma soal rasa', 'Gak perlu'], 0, 'Buah dan sayur ngasih nutrisi yang penting.'),
  Q('makan', 'Makan sambil buru-buru bisa...', ['Bantu pencernaan', 'Bikin kamu gak sadar udah kenyang', 'Dianjurkan'], 1, 'Makan pelan bikin kamu sadar kapan udah kenyang.'),
  Q('makan', 'Haus itu bisa jadi tanda...', ['Badan butuh cairan', 'Selalu tanda lapar', 'Gak penting'], 0, 'Haus itu sinyal badan butuh minum.'),
  Q('makan', 'Pola makan sebaiknya...', ['Ikut-ikutan tren tanpa mikir', 'Sama buat semua orang', 'Disesuaikan kebutuhanmu'], 2, 'Kebutuhan tiap orang beda-beda.'),
  Q('makan', 'Kalau punya masalah kesehatan, pola makan sebaiknya...', ['Diubah sendiri', 'Ditanyain dulu ke dokter', 'Dicuekin'], 1, 'Tanya dokter bantu milih pola yang aman buat kamu.'),

  Q('fokus', 'Notif yang kebanyakan bisa...', ['Ganggu fokus', 'Selalu membantu', 'Gak ngaruh'], 0, 'Notif bikin perhatianmu kepecah-pecah.'),
  Q('fokus', 'Metode pomodoro tuh intinya...', ['Fokus sebentar terus rehat sebentar', 'Tidur seharian', 'Ngerjain banyak hal sekaligus'], 0, 'Rehat tiap beberapa saat bantu fokusmu awet.'),
  Q('fokus', 'Ngerjain banyak hal sekaligus bisa...', ['Bikin makin fokus', 'Bikin hasil kerjaan kurang bagus', 'Selalu bagus'], 1, 'Gonta-ganti tugas terus bikin otak cepet capek.'),
  Q('fokus', 'Bikin rencana simpel bisa...', ['Selalu nambah stres', 'Ngurangin bingung', 'Gak perlu'], 1, 'Rencana simpel ngasih arah.'),
  Q('fokus', 'Meja dan ruangan yang rapi bisa...', ['Bantu fokus', 'Gantiin istirahat', 'Jamin sukses'], 0, 'Tempat yang rapi bikin kamu gak gampang keganggu.'),
  Q('fokus', 'Rehatin mata dari layar disaranin...', ['Gak perlu', 'Setelah 12 jam', 'Tiap beberapa saat sekali'], 2, 'Rehat buat mata bantu ngurangin pegal.'),
  Q('fokus', 'Target kecil yang jelas lebih gampang...', ['Dicapai', 'Dicuekin', 'Bikin bingung'], 0, 'Target kecil lebih gampang dicek udah kelar atau belum.'),
  Q('fokus', 'Rasa bosan sesekali itu...', ['Selalu penyakit', 'Normal', 'Harus dihindari'], 1, 'Bosan itu hal yang wajar.'),
  Q('fokus', 'Kalau susah fokus terus-terusan, mending...', ['Maksain diri', 'Nyalahin diri sendiri', 'Cari tau penyebabnya dan minta bantuan kalau perlu'], 2, 'Susah fokus bisa punya banyak penyebab.'),

  Q('selfcare', 'Self-care bukan berarti...', ['Manjain diri tanpa batas', 'Ngurus kebutuhan dasar', 'Istirahat cukup'], 0, 'Self-care bukan kabur dari tanggung jawab.'),
  Q('selfcare', 'Istirahat cukup bantu...', ['Badan doang', 'Tenaga dan mood', 'Gak penting'], 1, 'Istirahat bikin badan dan pikiran sama-sama pulih.'),
  Q('selfcare', 'Hobi santai bisa...', ['Bikin seneng', 'Selalu buang waktu', 'Berbahaya'], 0, 'Hobi bisa jadi tempat ngisi ulang tenaga.'),
  Q('selfcare', 'Punya waktu tanpa HP bisa...', ['Selalu bikin makin parah', 'Bantu kamu rileks', 'Gak perlu'], 1, 'Rehat dari layar ngasih ruang buat tenang.'),
  Q('selfcare', 'Ngurus diri pas lagi sakit artinya...', ['Maksa tetap kerja', 'Cuekin', 'Istirahat dan cari bantuan kalau perlu'], 2, 'Pas sakit, badan butuh diistirahatin.'),
  Q('selfcare', 'Self-care sebaiknya...', ['Mahal dan perfect', 'Realistis dan bisa dijalanin terus', 'Sama buat semua orang'], 1, 'Yang penting bisa kamu lakuin terus.'),
  Q('selfcare', 'Bilang cukup ke kegiatan yang bikin capek itu...', ['Bagian dari self-care', 'Egois', 'Salah'], 0, 'Tau batas itu bagian dari ngurus diri sendiri.'),
  Q('selfcare', 'Kebiasaan kecil yang rutin lebih baik daripada...', ['Berubah drastis sebentar doang', 'Istirahat', 'Dukungan'], 0, 'Dikit-dikit tapi rutin lebih awet.'),
  Q('selfcare', 'Kalau udah capek banget sampai males ngapa-ngapain (burnout), mending...', ['Nambah beban', 'Ngurangin beban dan cari dukungan', 'Diem aja'], 1, 'Kalau burnout, bebanmu perlu dikurangin dulu.'),

  Q('digital', 'Cahaya HP yang terang sebelum tidur bisa...', ['Bantu tidur', 'Bikin susah tidur', 'Gak ngaruh'], 1, 'Cahaya terang bikin ngantuknya telat.'),
  Q('digital', 'Rehat dari medsos bisa...', ['Ngurangin kebiasaan bandingin diri sama orang lain', 'Selalu bikin makin parah', 'Gak perlu'], 0, 'Rehat bikin kamu lebih sadar cara pakai medsos.'),
  Q('digital', 'Notif malam hari sebaiknya...', ['Dibatasin', 'Dibiarin', 'Ditambah'], 0, 'Notif malam bisa ganggu tidurmu.'),
  Q('digital', 'Bandingin hidupmu sama postingan orang bisa...', ['Selalu bikin semangat', 'Biasa aja', 'Bikin mood turun'], 2, 'Postingan medsos sering gak nunjukin cerita lengkapnya.'),
  Q('digital', 'Main HP sebelum tidur sebaiknya...', ['Ditambah', 'Dikurangin', 'Gak penting'], 1, 'Ngurangin HP bikin tidur lebih gampang.'),
  Q('digital', 'Rehat dari HP gak harus...', ['Hapus semua akun', 'Ngurangin waktu pakai', 'Bikin batasan'], 0, 'Bisa mulai dari batasan kecil dulu.'),
  Q('digital', 'Ngatur waktu main HP bisa...', ['Gantiin tidur', 'Bantu hidupmu lebih seimbang', 'Gak berguna'], 1, 'Batasan bantu hidupmu lebih seimbang.'),
  Q('digital', 'Kalau medsos bikin kamu cemas, mending...', ['Terus scroll', 'Cuekin perasaannya', 'Kurangin dan cek lagi dampaknya ke kamu'], 2, 'Perhatiin efek medsos ke mood kamu.'),
  Q('digital', 'Berhenti sebentar dari layar bisa...', ['Selalu bikin bosan', 'Ngasih ruang buat istirahat', 'Berbahaya'], 1, 'Rehat bikin kepalamu fresh lagi.'),

  Q('bantuan', 'Minta bantuan ke psikolog atau konselor itu...', ['Langkah yang wajar', 'Tanda gagal', 'Gak perlu'], 0, 'Minta bantuan itu valid banget.'),
  Q('bantuan', 'Kalau punya pikiran buat nyakitin diri sendiri, mending...', ['Diem aja', 'Nunggu sendirian', 'Segera cari bantuan darurat'], 2, 'Keselamatanmu yang paling penting.'),
  Q('bantuan', 'Psikolog atau konselor bisa...', ['Bantu kamu ngerti masalahmu', 'Gantiin semua dukungan lain', 'Langsung tau kamu kenapa dalam sekali ketemu'], 0, 'Mereka bantu kamu ngerti dan ngadepin masalahmu.'),
  Q('bantuan', 'Minta bantuan ahli gak harus...', ['Nunggu sampai parah', 'Dicari dari awal', 'Dipertimbangin'], 0, 'Bantuan boleh dicari sebelum kondisinya makin berat.'),
  Q('bantuan', 'Pas temenmu lagi dalam bahaya, mending...', ['Janji bakal rahasiain semuanya', 'Bantu dia hubungin bantuan', 'Ninggalin dia'], 1, 'Keselamatan lebih penting daripada janji rahasia.'),
  Q('bantuan', 'Layanan darurat 119 bisa...', ['Dihubungi pas lagi krisis', 'Cuma buat masalah fisik', 'Gak berguna'], 0, 'Kamu bisa telepon 119 saat lagi krisis.'),
  Q('bantuan', 'Minum obat sebaiknya...', ['Sembarangan', 'Ikut-ikutan temen', 'Sesuai anjuran dokter'], 2, 'Obat harus sesuai anjuran dokter.'),
  Q('bantuan', 'Terapi bisa bantu...', ['Ngilangin semua masalah sekejap', 'Nyari cara sehat buat ngadepin masalah', 'Gantiin usahamu sendiri'], 1, 'Terapi bantu kamu nemuin cara yang sehat buat ngadepin masalah.'),
  Q('bantuan', 'Kalau ragu buat minta bantuan, mending...', ['Nunda terus', 'Nyalahin diri sendiri', 'Mulai dari orang yang kamu percaya atau layanan konseling'], 2, 'Langkah kecil menuju bantuan tetap berarti.'),
];

const DAY_MS = 864e5;
export const dayIndex = date => Math.floor(Date.parse(date) / DAY_MS);
function mulberry32(seed) { let value = seed + 0x6D2B79F5; return () => { value = Math.imul(value ^ value >>> 15, value | 1); value ^= value + Math.imul(value ^ value >>> 7, value | 61); return ((value ^ value >>> 14) >>> 0) / 4294967296; }; }
function shuffle(items, random) { const copy = [...items]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; }
export function dailyQuiz(date) {
  const seed = dayIndex(date);
  const random = mulberry32(seed);
  const topic = QUIZ_TOPICS[((seed % QUIZ_TOPICS.length) + QUIZ_TOPICS.length) % QUIZ_TOPICS.length];
  const pool = shuffle(QUIZ_BANK.filter(question => question.topic === topic.id), random);
  const questions = pool.slice(0, 3).map(question => {
    const options = shuffle(question.o.map((text, index) => ({ text, index })), random);
    return { q: question.q, o: options.map(option => option.text), a: options.findIndex(option => option.index === question.a), e: question.e };
  });
  return { t: topic.t, i: topic.i, s: questions };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
const DB_PATH = process.env.DB_PATH || 'moodchi.db';
const db = new DatabaseSync(DB_PATH);
db.exec(`create table if not exists quiz_topics(id text primary key,t text,i text);
create table if not exists quiz_questions(id integer primary key,topic text,q text,o text,a int,e text);`);
const seen = new Set();
for (const q of QUIZ_BANK) {
  if (!q.topic || !q.q || !Array.isArray(q.o) || q.o.length !== 3 || !Number.isInteger(q.a) || q.a < 0 || q.a >= q.o.length || !q.e) throw new Error('Soal tidak valid: ' + q.q);
  if (seen.has(q.q)) throw new Error('Soal duplikat: ' + q.q);
  seen.add(q.q);
}
for (const t of QUIZ_TOPICS) {
  if (QUIZ_BANK.filter(q => q.topic === t.id).length < 3) throw new Error('Topik kurang soal: ' + t.id);
}
db.exec('begin');
try {
  db.exec('delete from quiz_questions; delete from quiz_topics;');
  const it = db.prepare('insert into quiz_topics(id,t,i) values(?,?,?)');
  for (const t of QUIZ_TOPICS) it.run(t.id, t.t, t.i);
  const iq = db.prepare('insert into quiz_questions(topic,q,o,a,e) values(?,?,?,?,?)');
  for (const q of QUIZ_BANK) iq.run(q.topic, q.q, JSON.stringify(q.o), q.a, q.e);
  db.exec('commit');
} catch (e) {
  db.exec('rollback');
  throw e;
}
db.close();
console.log(`Quiz bank seeded: ${QUIZ_TOPICS.length} topik, ${QUIZ_BANK.length} soal -> ${DB_PATH}`);
}
