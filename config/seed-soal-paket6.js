require('dotenv').config({ path: require('path').join(__dirname, '..', 'backend', '.env') });
const pool = require('./db');

/*
  ══════════════════════════════════════════════════════════
  TEMPLATE SOAL TRY OUT SKD PAKET 6
  Isi manual: teks, pilihan[], kunci, pembahasan

  — TWK (soal 1-30): Tes Wawasan Kebangsaan
  — TIU (soal 31-65): Tes Inteligensia Umum
  — TKP (soal 66-110): Tes Karakteristik Pribadi

  Format:
    id        = nomor soal (1-110)
    kategori  = "TWK" | "TIU" | "TKP"
    teks      = HTML string (bisa pakai <br>, <table>, <img>, <sup>, <math>, dll)
    pilihan[] = array { huruf: "A"–"E", teks: string, poin: (hanya TKP) }
    kunci     = huruf kunci jawaban ("A"–"E")
    pembahasan = HTML string penjelasan kunci jawaban

  Contoh soal ber-gambar (TIU):
    teks: "Carilah gambar yang sesuai untuk melengkapi gambar berikut!<br><br> <img src='gambarsoal/tryout6/54.jpeg'></img>"
    pembahasan: "Penjelasan teks sesuai kunci gambar."
    (letakkan file gambar di frontend/gambarsoal/tryout6/)

  Catatan TKP: setiap pilihan WAJIB punya poin (1-5). Kunci berisi huruf
  pilihan dengan poin tertinggi. Tulis di pembahasan urutan poin, misal:
    pembahasan: "A = 3, B = 2, C = 5, D = 1, E = 4<br>Penjelasan..."

  Cara menjalankan setelah semua soal diisi:
    node config/seed-soal-paket6.js
  (Data lama tryout_id = 6 akan otomatis dihapus lalu diganti yang baru)
  ══════════════════════════════════════════════════════════
*/

const soalData = [
  // ════════════════════════════════════════════
  // TWK — SOAL 1-30
  // ════════════════════════════════════════════

  // ─── Soal 1 ───
  {
    id: 1, kategori: "TWK",
    teks: "Di desa wisata Sumber Rejo hidup warga dari suku Jawa, Sunda, Bugis, dan Papua. Dalam beberapa bulan terakhir muncul perbedaan pendapat tentang pengelolaan pasar desa yang memicu ketegangan. Upaya yang paling tepat untuk menjaga persatuan dan kesatuan di desa tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Musyawarahkan perbedaan dan mengutamakan kepentingan bersama warga desa" },
      { huruf: "B", teks: "Ikut serta dalam kegiatan kemanusiaan di daerah bencana" },
      { huruf: "C", teks: "Menjunjung tinggi hak asasi manusia di lingkungan sekolah" },
      { huruf: "D", teks: "Memberikan kebebasan beribadah sesuai keyakinan masing-masing" },
      { huruf: "E", teks: "Bersikap adil kepada setiap pengunjung pasar desa" }
    ],
    kunci: "A",
    pembahasan: "Di desa wisata dengan banyak suku, menjaga persatuan paling tepat dilakukan dengan musyawarah dan mengutamakan kepentingan bersama. Pilihan lain seperti kegiatan kemanusiaan atau toleransi beribadah bersifat baik, tetapi tidak langsung mengatasi perbedaan kepentingan antarwarga."
  },

  // ─── Soal 2 ───
  {
    id: 2, kategori: "TWK",
    teks: "Bahasa daerah dituturkan secara turun-temurun di suatu wilayah dan menjadi bagian dari kekayaan bangsa Indonesia. Upaya melestarikannya perlu terus dilakukan karena...",
    pilihan: [
      { huruf: "A", teks: "Bahasa daerah lebih mudah dipahami oleh seluruh warga Indonesia" },
      { huruf: "B", teks: "Bahasa daerah menjadi ciri khas bagi daerah yang menggunakannya" },
      { huruf: "C", teks: "Bahasa daerah dapat menimbulkan kekaraban saat berkomunikasi" },
      { huruf: "D", teks: "Bahasa daerah merupakan kata serapan dari bahasa nasional" },
      { huruf: "E", teks: "Bahasa daerah berperan sebagai identitas, ciri khas, alat komunikasi, dan warisan budaya turun-temurun" }
    ],
    kunci: "E",
    pembahasan: "Bahasa daerah perlu dilestarikan karena menjadi identitas, ciri khas, alat komunikasi, dan warisan budaya yang diwariskan turun-temurun lewat lisan maupun tulisan. Pilihan lainnya hanya menyebut satu aspek atau justru keliru."
  },

  // ─── Soal 3 ───
  {
    id: 3, kategori: "TWK",
    teks: "Seorang camat di Kecamatan Lindu melarang diskriminasi agama di lingkungan kantor dan memberi pelayanan yang sama kepada setiap pemeluk agama. Warga yang meneladani sikap camat tersebut menunjukkan...",
    pilihan: [
      { huruf: "A", teks: "Menghormati dan melindungi hak asasi manusia antarwarga" },
      { huruf: "B", teks: "Memiliki toleransi antarumat beragama sehingga komunitas hidup berdampingan dengan damai" },
      { huruf: "C", teks: "Menjaga persatuan meskipun wilayahnya terdiri dari berbagai suku" },
      { huruf: "D", teks: "Berpartisipasi dalam pelestarian budaya lokal" },
      { huruf: "E", teks: "Bekerja sama dengan siapa saja tanpa membedakan latar belakang" }
    ],
    kunci: "B",
    pembahasan: "Camat memberi contoh menghargai keberagaman agama di lingkungan kantor, sehingga warga meneladani toleransi antarumat beragama dan hidup berdampingan. Pilihan lain lebih mengarah pada HAM, persatuan suku, atau pelestarian budaya."
  },

  // ─── Soal 4 ───
  {
    id: 4, kategori: "TWK",
    teks: "Semboyan Bhinneka Tunggal Ika mengajarkan persatuan dalam keberagaman. Kesadaran akan keberagaman suku paling tepat diwujudkan dengan...",
    pilihan: [
      { huruf: "A", teks: "Mempelajari pendidikan Pancasila dan kewarganegaraan" },
      { huruf: "B", teks: "Berteman dengan siapa pun tanpa membedakan status sosial" },
      { huruf: "C", teks: "Memberikan pelayanan yang sama tanpa membedakan suku dan daerah asal" },
      { huruf: "D", teks: "Berpartisipasi dalam kegiatan kemanusiaan sebagai relawan" },
      { huruf: "E", teks: "Mengikuti upacara bendera setiap hari Senin" }
    ],
    kunci: "C",
    pembahasan: "Kesadaran keberagaman suku dalam Bhinneka Tunggal Ika diwujudkan dengan memberi pelayanan yang sama tanpa membedakan daerah asal. Pilihan lain berkaitan dengan pendidikan, status sosial, kegiatan sosial, atau upacara, bukan langsung pada kesetaraan suku."
  },

  // ─── Soal 5 ───
  {
    id: 5, kategori: "TWK",
    teks: "Di grup komunikasi warga beredar pesan yang menyebutkan suatu daerah akan ditutup karena wabah penyakit. Pesan itu ternyata tidak benar dan membuat warga panik. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Tidak menyontek saat mengikuti ujian di sekolah" },
      { huruf: "B", teks: "Memanfaatkan perkembangan media sosial untuk hiburan" },
      { huruf: "C", teks: "Ikut berpartisipasi dalam kegiatan ronda malam" },
      { huruf: "D", teks: "Memverifikasi kebenaran informasi sebelum membagikannya" },
      { huruf: "E", teks: "Melindungi privasi data pribadi warga" }
    ],
    kunci: "D",
    pembahasan: "Hoaks mudah memecah belah masyarakat, jadi warga harus memverifikasi kebenaran informasi sebelum membagikannya dalam grup komunikasi. Pilihan lain merupakan sikap baik, tetapi tidak berkaitan langsung dengan menjaga persatuan dari hoaks."
  },

  // ─── Soal 6 ───
  {
    id: 6, kategori: "TWK",
    teks: "Toleransi terhadap perbedaan ras, bahasa, etnik, dan budaya perlu ditunjukkan secara nyata, terutama di daerah perbatasan yang majemuk. Bentuk toleransi tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Menghormati adat istiadat dan tradisi daerah lain" },
      { huruf: "B", teks: "Menjaga persatuan dan kesatuan bangsa" },
      { huruf: "C", teks: "Memberi kebebasan beribadah sesuai keyakinan" },
      { huruf: "D", teks: "Mendukung upaya pertahanan negara" },
      { huruf: "E", teks: "Bersikap jujur dalam pengelolaan administrasi" }
    ],
    kunci: "A",
    pembahasan: "Toleransi terhadap perbedaan budaya paling konkret ditunjukkan dengan menghormati adat istiadat dan tradisi daerah lain. Pilihan lain lebih berkaitan dengan persatuan, kebebasan ibadah, pertahanan, atau integritas."
  },

  // ─── Soal 7 ───
  {
    id: 7, kategori: "TWK",
    teks: "Nasionalisme tidak hanya ditunjukkan dengan upacara bendera, tetapi juga dengan menjaga identitas bangsa. Sikap yang mencerminkan nasionalisme adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengikuti kegiatan olahraga antarwarga" },
      { huruf: "B", teks: "Membeli barang impor karena harganya lebih murah" },
      { huruf: "C", teks: "Menjaga dan memperkenalkan bahasa daerah sebagai identitas nasional" },
      { huruf: "D", teks: "Menolak kritik yang datang dari orang lain" },
      { huruf: "E", teks: "Menggunakan media sosial hanya untuk hiburan" }
    ],
    kunci: "C",
    pembahasan: "Nasionalisme berarti setia pada identitas bangsa. Menjaga dan memperkenalkan bahasa daerah sebagai bagian dari kekayaan identitas nasional merupakan wujud langsungnya. Pilihan lain hanya kegiatan pendukung."
  },

  // ─── Soal 8 ───
  {
    id: 8, kategori: "TWK",
    teks: "Rasa cinta tanah air dapat diwujudkan dalam berbagai cara. Di tengah gencarnya produk luar negeri, sikap yang paling mendukung perekonomian lokal adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengikuti upacara bendera setiap Senin" },
      { huruf: "B", teks: "Memakai dan menganjurkan produk UMKM lokal" },
      { huruf: "C", teks: "Mempelajari sejarah perang kemerdekaan" },
      { huruf: "D", teks: "Membeli produk impor karena kualitasnya" },
      { huruf: "E", teks: "Menonton film luar negeri" }
    ],
    kunci: "B",
    pembahasan: "Cinta tanah air tercermin dari kebanggaan pada hasil karya bangsa. Memakai dan menganjurkan produk UMKM lokal menunjukkan dukungan nyata terhadap perekonomian dan budaya Indonesia."
  },

  // ─── Soal 9 ───
  {
    id: 9, kategori: "TWK",
    teks: "Media massa memiliki peran strategis dalam menumbuhkan rasa cinta tanah air. Peran tersebut paling tepat dijalankan dengan...",
    pilihan: [
      { huruf: "A", teks: "Menayangkan iklan produk luar negeri" },
      { huruf: "B", teks: "Melaporkan berita kriminal saja" },
      { huruf: "C", teks: "Menyiarkan prestasi dan karya anak bangsa dengan sumber yang jelas" },
      { huruf: "D", teks: "Menghindari pemberitaan tentang budaya" },
      { huruf: "E", teks: "Menyajikan opini tanpa disertai data" }
    ],
    kunci: "C",
    pembahasan: "Media massa berperan menyampaikan informasi yang dapat dipertanggungjawabkan. Menyiarkan prestasi dan karya anak bangsa dengan sumber yang jelas menumbuhkan rasa bangga dan cinta tanah air."
  },

  // ─── Soal 10 ───
  {
    id: 10, kategori: "TWK",
    teks: "Cinta tanah air yang dewasa ditandai dengan sikap kritis yang membangun. Hal itu berarti...",
    pilihan: [
      { huruf: "A", teks: "Menolak semua perubahan yang terjadi" },
      { huruf: "B", teks: "Menghindari diskusi di ruang publik" },
      { huruf: "C", teks: "Mengikuti semua kebijakan tanpa pertanyaan" },
      { huruf: "D", teks: "Mengutamakan kepentingan pribadi di atas kepentingan umum" },
      { huruf: "E", teks: "Menerima masukan membangun untuk perbaikan bersama" }
    ],
    kunci: "E",
    pembahasan: "Cinta tanah air yang dewasa tidak berarti menolak kritik. Menerima masukan membangun untuk perbaikan bersama justru menunjukkan kepedulian dan tanggung jawab terhadap kemajuan bangsa."
  },

  // ─── Soal 11 ───
  {
    id: 11, kategori: "TWK",
    teks: "Kebiasaan menggunakan kantong plastik sekali pakai di pasar tradisional menyebabkan tumpukan sampah. Sebagai warga yang peduli lingkungan, tindakan paling sederhana yang dapat dilakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Membawa botol minum dan tas belanja sendiri" },
      { huruf: "B", teks: "Mengikuti kegiatan ronda malam" },
      { huruf: "C", teks: "Menambah jumlah tempat sampah di pasar" },
      { huruf: "D", teks: "Menuliskan keluhan di media sosial" },
      { huruf: "E", teks: "Membeli kantong plastik lebih banyak" }
    ],
    kunci: "A",
    pembahasan: "Kepedulian terhadap lingkungan paling sederhana diwujudkan dengan mengurangi sampah plastik, misalnya membawa botol minum sendiri. Pilihan lain belum menunjukkan tindakan nyata menjaga kelestarian alam."
  },

  // ─── Soal 12 ───
  {
    id: 12, kategori: "TWK",
    teks: "Dalam rapat warga, pendapat tentang jadwal kebersihan lingkungan terbelah. Sikap yang menjaga persatuan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menerima pendapat mayoritas tanpa diskusi" },
      { huruf: "B", teks: "Menyerahkan sepenuhnya kepada ketua warga" },
      { huruf: "C", teks: "Membiarkan perbedaan berlarut" },
      { huruf: "D", teks: "Menyelesaikan perbedaan lewat musyawarah" },
      { huruf: "E", teks: "Menghindari rapat berikutnya" }
    ],
    kunci: "D",
    pembahasan: "Persatuan tidak berarti menyeragamkan pendapat. Menyelesaikan perbedaan pendapat lewat musyawarah menjaga kerukunan sekaligus menghargai keberagaman pandangan."
  },

  // ─── Soal 13 ───
  {
    id: 13, kategori: "TWK",
    teks: "Ayah mengakui kepada anaknya bahwa ia salah telah menyalahkan anak tersebut tanpa mengecek fakta. Sikap anak yang meneladani integritas ayah adalah...",
    pilihan: [
      { huruf: "A", teks: "Menyimpan perasaan kecewa" },
      { huruf: "B", teks: "Membalas kesalahan ayah dengan cara yang sama" },
      { huruf: "C", teks: "Meminta ayah mengganti janjinya" },
      { huruf: "D", teks: "Mengaku saat melakukan kesalahan dan memperbaikinya" },
      { huruf: "E", teks: "Menceritakan kejadian itu kepada tetangga" }
    ],
    kunci: "D",
    pembahasan: "Ayah mencontohkan kejujuran dengan mengakui kesalahannya. Anak yang meneladani integritas tersebut akan mengaku ketika berbuat salah dan bersedia memperbaikinya, bukan menyembunyikannya."
  },

  // ─── Soal 14 ───
  {
    id: 14, kategori: "TWK",
    teks: "Integritas membuat seseorang lebih bijaksana memaknai pengalaman hidup. Manfaat tersebut paling kuat terasa dalam bidang...",
    pilihan: [
      { huruf: "A", teks: "Ekonomi" },
      { huruf: "B", teks: "Spiritual" },
      { huruf: "C", teks: "Teknologi" },
      { huruf: "D", teks: "Olahraga" },
      { huruf: "E", teks: "Transportasi" }
    ],
    kunci: "B",
    pembahasan: "Integritas membantu seseorang memaknai pengalaman hidup secara lebih dalam. Dalam bidang spiritual, hal itu tampak dari upaya meningkatkan kualitas keimanan dan ketakwaan, bukan sekadar mengikuti ritual tanpa makna."
  },

  // ─── Soal 15 ───
  {
    id: 15, kategori: "TWK",
    teks: "Pak Dagang mengajukan bantuan subsidi pupuk padahal luas lahannya tidak memenuhi syarat. Ia berharap mendapat harga pupuk lebih murah. Pelanggaran integritas terjadi karena...",
    pilihan: [
      { huruf: "A", teks: "Ia memanfaatkan fasilitas negara di luar ketentuan demi keuntungan sesaat" },
      { huruf: "B", teks: "Ia terlalu sibuk mengurus lahan" },
      { huruf: "C", teks: "Ia tidak memiliki kartu tani" },
      { huruf: "D", teks: "Ia menunda pengajuan bantuan" },
      { huruf: "E", teks: "Ia menggunakan pupuk dengan dosis berlebihan" }
    ],
    kunci: "A",
    pembahasan: "Pak Dagang mengajukan subsidi pupuk padahal lahannya tidak memenuhi syarat hanya untuk mendapat harga murah. Ini memanfaatkan fasilitas negara di luar ketentuan demi keuntungan sesaat, sehingga melanggar integritas."
  },

  // ─── Soal 16 ───
  {
    id: 16, kategori: "TWK",
    teks: "Menjelang Pemilu, banyak warga yang acuh karena menganggap suara mereka tidak penting. Sikap yang mendukung Pemilu berintegritas adalah...",
    pilihan: [
      { huruf: "A", teks: "Menunggu hasil pemilu tanpa berpartisipasi" },
      { huruf: "B", teks: "Hanya mengikuti kampanye" },
      { huruf: "C", teks: "Menyerahkan seluruhnya kepada panitia" },
      { huruf: "D", teks: "Menggunakan hak pilih dan mengawasi jalannya pemungutan suara" },
      { huruf: "E", teks: "Menghindari perbincangan tentang pemilu" }
    ],
    kunci: "D",
    pembahasan: "Pemilu yang berintegritas memerlukan partisipasi warga. Menggunakan hak pilih dan mengawasi jalannya pemungutan suara adalah sikap paling langsung dari masyarakat, sedangkan pilihan lain lebih merupakan kewajiban penyelenggara."
  },

  // ─── Soal 17 ───
  {
    id: 17, kategori: "TWK",
    teks: "Seorang pegawai baru sering mendapat koreksi dari atasannya. Sikap yang menunjukkan integritas adalah...",
    pilihan: [
      { huruf: "A", teks: "Menghindari atasan agar tidak dikoreksi" },
      { huruf: "B", teks: "Menerima masukan dan memperbaiki kelemahan diri" },
      { huruf: "C", teks: "Menyalahkan rekan kerja" },
      { huruf: "D", teks: "Menganggap koreksi sebagai serangan pribadi" },
      { huruf: "E", teks: "Menunggu pujian sebelum bekerja lebih baik" }
    ],
    kunci: "B",
    pembahasan: "Sikap terbuka belajar tampak dari kesediaan menerima masukan dan memperbaiki kelemahan diri. Ini bagian dari integritas karena mengakui keterbatasan dan berkomitmen menjadi lebih baik."
  },

  // ─── Soal 18 ───
  {
    id: 18, kategori: "TWK",
    teks: "Kepala sekolah menetapkan aturan bahwa setiap keterlambatan pengumpulan nilai dicatat tanpa kecuali. Sikap staf yang konsisten dengan aturan itu adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengecualikan guru tertentu" },
      { huruf: "B", teks: "Menunda pencatatan sampai akhir bulan" },
      { huruf: "C", teks: "Menerapkan prosedur yang sama bagi semua tanpa pengecualian" },
      { huruf: "D", teks: "Menanyakan alasan keterlambatan hanya kepada sebagian guru" },
      { huruf: "E", teks: "Mengubah aturan sesuai suasana hati" }
    ],
    kunci: "C",
    pembahasan: "Konsistensi berarti menerapkan aturan yang sama bagi semua orang tanpa pengecualian. Staf yang meneladani kepala sekolah akan menjalankan prosedur secara seragam dalam setiap penanganan dokumen."
  },

  // ─── Soal 19 ───
  {
    id: 19, kategori: "TWK",
    teks: "Bela negara merupakan hak dan kewajiban seluruh warga Indonesia. Pernyataan yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Warga memiliki hak dan kewajiban yang sama, antara lain melalui kegiatan sosial kemasyarakatan" },
      { huruf: "B", teks: "Bela negara hanya kewajiban aparat keamanan" },
      { huruf: "C", teks: "Warga tidak memiliki hak dalam bela negara" },
      { huruf: "D", teks: "Bela negara hanya dilakukan saat perang" },
      { huruf: "E", teks: "Kegiatan sosial tidak termasuk bela negara" }
    ],
    kunci: "A",
    pembahasan: "Bela negara adalah hak sekaligus kewajiban seluruh warga. Pernyataan yang benar adalah warga memiliki hak dan kewajiban yang sama, serta dapat berpartisipasi melalui kegiatan sosial kemasyarakatan."
  },

  // ─── Soal 20 ───
  {
    id: 20, kategori: "TWK",
    teks: "Radikalisme dapat merusak persatuan bangsa. Pancasila menjadi penangkalan yang tepat karena...",
    pilihan: [
      { huruf: "A", teks: "Nilainya mengandung kemanusiaan, keadilan, dan perdamaian" },
      { huruf: "B", teks: "Pancasila merupakan sumber hukum tertulis" },
      { huruf: "C", teks: "Pancasila hanya berlaku di lingkungan pemerintah" },
      { huruf: "D", teks: "Pancasila menggantikan semua aturan agama" },
      { huruf: "E", teks: "Pancasila ditetapkan setelah kemerdekaan" }
    ],
    kunci: "A",
    pembahasan: "Nilai Pancasila mengandung kemanusiaan yang adil dan beradab, keadilan, serta perdamaian, sehingga menjadi tameng terhadap paham yang mengabaikan martabat manusia. Pilihan lain ada yang keliru menyebutnya sebagai sumber hukum tertulis."
  },

  // ─── Soal 21 ───
  {
    id: 21, kategori: "TWK",
    teks: "Ketahanan nasional dimulai dari kewaspadaan setiap warga. Bentuk kewaspadaan yang pertama kali dapat dilakukan seluruh lapisan masyarakat adalah...",
    pilihan: [
      { huruf: "A", teks: "Membangun hubungan baik dengan negara lain" },
      { huruf: "B", teks: "Mengawasi diri dan keluarga dari perilaku yang merusak persatuan" },
      { huruf: "C", teks: "Memperbanyak senjata sebagai antisipasi serangan" },
      { huruf: "D", teks: "Menegakkan pemerintahan yang bersih" },
      { huruf: "E", teks: "Mendukung semua kebijakan pemerintah" }
    ],
    kunci: "B",
    pembahasan: "Kewaspadaan nasional dimulai dari diri sendiri dan keluarga, misalnya tidak ikut menyebarkan paham destruktif dan mengawasi lingkungan terdekat. Pilihan lain bersifat kelembagaan atau berlebihan."
  },

  // ─── Soal 22 ───
  {
    id: 22, kategori: "TWK",
    teks: "Upaya bela negara berakar pada kecintaan pada Negara Kesatuan Republik Indonesia. Perwujudan yang paling mendasar adalah...",
    pilihan: [
      { huruf: "A", teks: "Kesiapan berkorban mempertahankan kemerdekaan, persatuan, dan kesatuan bangsa" },
      { huruf: "B", teks: "Mengikuti kegiatan olahraga antarwarga" },
      { huruf: "C", teks: "Mencintai sesama manusia" },
      { huruf: "D", teks: "Mengutamakan musyawarah" },
      { huruf: "E", teks: "Belajar rajin di sekolah" }
    ],
    kunci: "A",
    pembahasan: "Perwujudan paling mendasar bela negara adalah kesiapan setiap warga berkorban mempertahankan kemerdekaan, persatuan, dan kesatuan bangsa. Kegiatan sosial dan belajar termasuk pendukung, bukan yang paling utama."
  },

  // ─── Soal 23 ───
  {
    id: 23, kategori: "TWK",
    teks: "Riri adalah pelajar SMA yang ingin mulai melakukan upaya bela negara. Langkah pertama yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Mempelajari Pancasila dan Pendidikan Kewarganegaraan" },
      { huruf: "B", teks: "Mengikuti kegiatan ekstrakurikuler" },
      { huruf: "C", teks: "Berprestasi di bidang olahraga" },
      { huruf: "D", teks: "Tidak ikut tawuran" },
      { huruf: "E", teks: "Menghargai perbedaan di lingkungan sekolah" }
    ],
    kunci: "A",
    pembahasan: "Bagi pelajar, langkah pertama bela negara adalah memahami dasar negara dan kewarganegaraan melalui Pancasila serta PPKn. Kegiatan ekstrakurikuler dan olahraga mendukung, tetapi bukan langkah awal."
  },

  // ─── Soal 24 ───
  {
    id: 24, kategori: "TWK",
    teks: "Seorang pekerja Indonesia di luar negeri ingin tetap membela negara. Cara yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Ikut memajukan perekonomian lingkungan tempat tinggal" },
      { huruf: "B", teks: "Beradaptasi dengan budaya setempat" },
      { huruf: "C", teks: "Menyebarkan informasi kehidupan luar negeri" },
      { huruf: "D", teks: "Memperkenalkan budaya dan kuliner Indonesia lewat media sosial atau acara komunitas" },
      { huruf: "E", teks: "Menolak semua budaya asing" }
    ],
    kunci: "D",
    pembahasan: "Warga di luar negeri tetap bisa membela negara dengan memperkenalkan budaya dan kuliner Indonesia melalui media sosial atau acara komunitas. Pilihan lain lebih berorientasi pada adaptasi pribadi."
  },

  // ─── Soal 25 ───
  {
    id: 25, kategori: "TWK",
    teks: "Kebun Raya Bogor terus melakukan konservasi tumbuhan langka. Kegiatan ini meliputi pengumpulan benih, pembibitan, dan penanaman kembali di habitat asalnya. Selain itu, pihak kebun raya bekerja sama dengan sekolah untuk meningkatkan kesadaran siswa akan pentingnya keanekaragaman hayati.<br>Gagasan utama teks di atas adalah...",
    pilihan: [
      { huruf: "A", teks: "Upaya konservasi tumbuhan di Kebun Raya Bogor" },
      { huruf: "B", teks: "Pengumpulan benih tumbuhan langka" },
      { huruf: "C", teks: "Kerja sama dengan sekolah" },
      { huruf: "D", teks: "Kesadaran siswa akan keanekaragaman hayati" },
      { huruf: "E", teks: "Kebun Raya Bogor sebagai tempat wisata" }
    ],
    kunci: "A",
    pembahasan: "Paragraf bersifat deduktif: kalimat utama di awal menyatakan Kebun Raya Bogor melakukan konservasi tumbuhan, lalu kalimat berikutnya menjelaskan kegiatannya. Jadi gagasan utamanya adalah upaya konservasi di Kebun Raya Bogor."
  },

  // ─── Soal 26 ───
  {
    id: 26, kategori: "TWK",
    teks: "Program pertukaran pelajar memberi banyak manfaat. Siswa yang mengikutinya menjadi lebih percaya diri, mampu berbahasa asing, dan menghargai budaya lain. Mereka juga pulang dengan kemandirian yang lebih besar.<br>Gagasan utama teks di atas adalah...",
    pilihan: [
      { huruf: "A", teks: "Kepercayaan diri siswa" },
      { huruf: "B", teks: "Manfaat program pertukaran pelajar bagi siswa" },
      { huruf: "C", teks: "Kemampuan berbahasa asing" },
      { huruf: "D", teks: "Penghargaan terhadap budaya lain" },
      { huruf: "E", teks: "Kemandirian siswa" }
    ],
    kunci: "B",
    pembahasan: "Seluruh kalimat menjelaskan manfaat yang diperoleh siswa dari program pertukaran, mulai dari bahasa, budaya, hingga kemandirian. Jadi gagasan utamanya adalah manfaat program pertukaran pelajar."
  },

  // ─── Soal 27 ───
  {
    id: 27, kategori: "TWK",
    teks: "(1) Tidur yang cukup memberi waktu bagi tubuh untuk memulihkan sel. (2) Kurang tidur membuat konsentrasi menurun. (3) Sistem kekebalan tubuh juga melemah jika istirahat tidak cukup. (4) Demikianlah pentingnya tidur cukup bagi kesehatan.<br>Kalimat utama paragraf di atas terletak pada nomor...",
    pilihan: [
      { huruf: "A", teks: "4" },
      { huruf: "B", teks: "2" },
      { huruf: "C", teks: "1" },
      { huruf: "D", teks: "5" },
      { huruf: "E", teks: "3" }
    ],
    kunci: "A",
    pembahasan: "Kalimat (4) berisi simpulan umum bahwa tidur cukup penting bagi kesehatan, sedangkan kalimat (1) sampai (3) merupakan penjelasnya. Karena kalimat utama di akhir, paragraf bersifat induktif."
  },

  // ─── Soal 28 ───
  {
    id: 28, kategori: "TWK",
    teks: "(1) Rani sedang menyiapkan diri untuk lomba pidato tingkat kabupaten. (2) Ia melatih intonasi di depan cermin setiap malam. (3) Kopi Gayo merupakan salah satu komoditas unggul Aceh. (4) Selain itu, ia menghafal naskah yang sudah disusunnya. (5) Guru pembimbingnya memberi masukan setiap akhir pekan.<br>Kalimat yang tidak koheren ditunjukkan dengan nomor...",
    pilihan: [
      { huruf: "A", teks: "1" },
      { huruf: "B", teks: "2" },
      { huruf: "C", teks: "3" },
      { huruf: "D", teks: "4" },
      { huruf: "E", teks: "5" }
    ],
    kunci: "C",
    pembahasan: "Kalimat (3) membahas kopi Gayo sehingga keluar dari topik paragraf tentang persiapan Rani mengikuti lomba pidato. Kalimat itu tidak koheren dengan kalimat lainnya."
  },

  // ─── Soal 29 ───
  {
    id: 29, kategori: "TWK",
    teks: "Kegiatan membaca secara rutin dapat .... wawasan siswa dan memperluas pengetahuan mereka.<br>Kata berimbuhan yang tepat untuk mengisi kekosongan ialah...",
    pilihan: [
      { huruf: "A", teks: "Ditambah" },
      { huruf: "B", teks: "Menambahi" },
      { huruf: "C", teks: "Menambah" },
      { huruf: "D", teks: "Ditambahkan" },
      { huruf: "E", teks: "Ditambahi" }
    ],
    kunci: "C",
    pembahasan: "Kata menambah adalah bentuk aktif yang tepat setelah subjek kegiatannya, yaitu Kegiatan membaca dapat menambah wawasan. Pilihan berimbuhan me plus i atau bentuk pasif tidak sesuai kalimat."
  },

  // ─── Soal 30 ───
  {
    id: 30, kategori: "TWK",
    teks: "Para siswa-siswa semua wajib hadir tepat waktu di upacara bendera.<br>Kata yang perlu dihilangkan agar kalimat menjadi efektif adalah...",
    pilihan: [
      { huruf: "A", teks: "Para, semua" },
      { huruf: "B", teks: "Wajib, hadir" },
      { huruf: "C", teks: "Tepat, waktu" },
      { huruf: "D", teks: "Upacara, bendera" },
      { huruf: "E", teks: "Siswa-siswa, wajib" }
    ],
    kunci: "A",
    pembahasan: "Kata para dan semua memiliki makna yang sama sehingga merupakan pemborosan kata. Kalimat efektifnya menjadi Siswa wajib hadir tepat waktu."
  },
  // ════════════════════════════════════════════
  // TIU — SOAL 31-57
  // ════════════════════════════════════════════


  // ─── Soal 31 ───
  {
    id: 31, kategori: "TIU",
    teks: "Setiap petugas yang tersertifikasi wajib mengikuti penyegaran. Sebagian petugas di Pos A tersertifikasi.<br><br>Kesimpulan yang pasti benar adalah ....",
    pilihan: [
      { huruf: "A", teks: "Semua petugas di Pos A wajib mengikuti penyegaran." },
      { huruf: "B", teks: "Tidak ada petugas di Pos A yang wajib mengikuti penyegaran." },
      { huruf: "C", teks: "Sebagian petugas di Pos A wajib mengikuti penyegaran." },
      { huruf: "D", teks: "Petugas yang mengikuti penyegaran pasti tersertifikasi." },
      { huruf: "E", teks: "Tidak ada petugas di Pos A yang tersertifikasi." }
    ],
    kunci: "C",
    pembahasan: "Semua petugas tersertifikasi wajib mengikuti penyegaran, dan sebagian petugas Pos A tersertifikasi. Karena sebagian petugas Pos A termasuk kelompok yang tersertifikasi, maka sebagian petugas Pos A wajib mengikuti penyegaran (C). Pernyataan lain mengubah jumlah menjadi semua atau membalik arah implikasi."
  },

  // ─── Soal 32 ───
  {
    id: 32, kategori: "TIU",
    teks: "Setiap wisatawan yang mengumpulkan formulir pendaftaran mendapat kartu peserta. Setiap pemegang kartu peserta dapat mengakses ruang ujian. Rani mengumpulkan formulir pendaftaran.<br><br>Kesimpulan yang pasti benar adalah ....",
    pilihan: [
      { huruf: "A", teks: "Rani dapat mengakses ruang ujian." },
      { huruf: "B", teks: "Rani belum tentu mendapat kartu peserta." },
      { huruf: "C", teks: "Semua pemegang kartu peserta bernama Rani." },
      { huruf: "D", teks: "Kartu peserta hanya diberikan kepada Rani." },
      { huruf: "E", teks: "Rani tidak perlu mengikuti ujian." }
    ],
    kunci: "A",
    pembahasan: "Rani mengumpulkan formulir, sehingga ia mendapat kartu peserta. Setiap pemegang kartu peserta dapat mengakses ruang ujian. Dengan demikian, Rani dapat mengakses ruang ujian (A). Pilihan lain merupakan kebalikan dari informasi yang diberikan."
  },

  // ─── Soal 33 ───
  {
    id: 33, kategori: "TIU",
    teks: "Setiap produk yang lolos uji laboratorium diberi label mutu. Setiap produk berlabel mutu masuk ke dalam daftar rekomendasi toko.<br><br>Kesimpulan yang pasti benar adalah ....",
    pilihan: [
      { huruf: "A", teks: "Produk yang masuk daftar rekomendasi pasti lolos uji laboratorium." },
      { huruf: "B", teks: "Produk yang tidak lolos uji laboratorium pasti tidak masuk rekomendasi." },
      { huruf: "C", teks: "Produk yang lolos uji laboratorium menjamin perolehan tempat dalam daftar rekomendasi." },
      { huruf: "D", teks: "Label mutu hanya diberikan kepada produk yang sudah direkomendasikan." },
      { huruf: "E", teks: "Produk tanpa label mutu pasti tidak lolos uji laboratorium." }
    ],
    kunci: "C",
    pembahasan: "Lolos uji lab menjamin mendapat label mutu, dan label mutu menjamin masuk daftar rekomendasi toko. Jadi kelulusan dalam uji lab menjamin perolehan tempat dalam daftar rekomendasi (C). Pilihan A, D, dan E membalik hubungan sebab-akibat."
  },

  // ─── Soal 34 ───
  {
    id: 34, kategori: "TIU",
    teks: "Dalam penyelenggaraan bazar, setiap stand yang memperoleh persetujuan penggunaan dicantumkan dalam denah lokasi. Setiap stand yang tercantum dalam denah mendapat titik listrik.<br><br>Kesimpulan yang pasti benar adalah ....",
    pilihan: [
      { huruf: "A", teks: "Titik listrik hanya diperoleh stand yang tercantum dalam denah." },
      { huruf: "B", teks: "Tanpa persetujuan penggunaan, stand pasti tidak mendapat titik listrik." },
      { huruf: "C", teks: "Stand yang tercantum dalam denah pasti telah memperoleh persetujuan." },
      { huruf: "D", teks: "Persetujuan penggunaan stand menjamin perolehan titik listrik." },
      { huruf: "E", teks: "Stand yang mendapat titik listrik pasti memperoleh persetujuan lebih dulu." }
    ],
    kunci: "D",
    pembahasan: "Persetujuan stand menjamin pencantuman dalam denah, dan pencantuman dalam denah menjamin titik listrik. Jadi persetujuan penggunaan stand menjamin perolehan titik listrik (D). Pernyataan A, B, dan E mengandaikan hubungan sebaliknya yang tidak dinyatakan."
  },

  // ─── Soal 35 ───
  {
    id: 35, kategori: "TIU",
    teks: "Setiap atlet yang mengikuti tes fisik menjalani pengukuran. Setiap atlet yang menjalani pengukuran memperoleh program nutrisi.<br><br>Kesimpulan yang pasti benar adalah ....",
    pilihan: [
      { huruf: "A", teks: "Atlet yang menjalani pengukuran pasti mengikuti tes fisik." },
      { huruf: "B", teks: "Atlet yang mengikuti tes fisik memperoleh program nutrisi." },
      { huruf: "C", teks: "Program nutrisi hanya diberikan kepada atlet yang diukur." },
      { huruf: "D", teks: "Atlet yang tidak mengikuti tes fisik tidak mendapat program nutrisi." },
      { huruf: "E", teks: "Pengukuran menjamin atlet mengikuti tes fisik." }
    ],
    kunci: "B",
    pembahasan: "Atlet yang mengikuti tes fisik menjalani pengukuran, lalu setiap atlet yang diukur mendapat program nutrisi. Jadi atlet yang mengikuti tes fisik memperoleh program nutrisi (B). Pilihan lain membalik urutan atau menambah syarat yang tidak ada."
  },

  // ─── Soal 36 ───
  {
    id: 36, kategori: "TIU",
    teks: "Pemantulan memiliki makna yang sama dengan refleksi. Pasangan kata yang memiliki hubungan serupa adalah ....",
    pilihan: [
      { huruf: "A", teks: "Pemotongan : segitiga" },
      { huruf: "B", teks: "Penjumlahan : adisi" },
      { huruf: "C", teks: "Pengurangan : pembagian" },
      { huruf: "D", teks: "Pembagian : perkalian" },
      { huruf: "E", teks: "Pencerminan : bayangan" }
    ],
    kunci: "B",
    pembahasan: "Pemantulan adalah istilah sehari-hari untuk refleksi. Hubungan yang sama ditunjukkan oleh penjumlahan dan adisi, yaitu istilah awam dengan padanan teknisnya. Pilihan lain bukan pasangan sinonim yang sejajar."
  },

  // ─── Soal 37 ───
  {
    id: 37, kategori: "TIU",
    teks: "Pengelola perpustakaan menyatakan bahwa pemasangan label warna pada rak membuat buku lebih cepat dikembalikan ke rak yang tepat. Bukti yang paling kuat mendukung pernyataan tersebut adalah ....",
    pilihan: [
      { huruf: "A", teks: "Jumlah pengunjung perpustakaan meningkat setelah label dipasang." },
      { huruf: "B", teks: "Jumlah buku salah rak menurun setelah label dipasang, sementara jumlah pengunjung dan buku yang dipinjam relatif sama." },
      { huruf: "C", teks: "Petugas perpustakaan menambah jam kerja." },
      { huruf: "D", teks: "Buku yang dikembalikan tanpa label tetap ditempatkan di rak terdekat." },
      { huruf: "E", teks: "Pengunjung mengaku lebih suka meminjam buku bergambar." }
    ],
    kunci: "B",
    pembahasan: "Dugaan pengelola adalah tempat sampah berlabel membuat sampah organik berkurang. Bukti B menunjukkan penurunan sampah organik setelah label dipasang, dengan jumlah pengunjung kantin yang relatif sama, sehingga faktor lain dapat dikendalikan."
  },

  // ─── Soal 38 ───
  {
    id: 38, kategori: "TIU",
    teks: "Kepala desa menyatakan bahwa penyuluhan pemilahan sampah, bukan penambahan tempat sampah, yang menyebabkan warga lebih rapi memilah sampah. Bukti yang paling melemahkan pernyataan tersebut adalah ....",
    pilihan: [
      { huruf: "A", teks: "Desa tanpa penyuluhan tetapi dengan tempat sampah baru juga mengalami peningkatan pemilahan." },
      { huruf: "B", teks: "Warga yang mengikuti penyuluhan memilah sampah lebih rapi." },
      { huruf: "C", teks: "Jumlah tempat sampah di desa itu bertambah dua unit." },
      { huruf: "D", teks: "Kepala desa mengulang penyuluhan bulan berikutnya." },
      { huruf: "E", teks: "Beberapa warga tetap mencampur sampah organik dan anorganik." }
    ],
    kunci: "A",
    pembahasan: "Kepala desa menyatakan penyuluhan yang menyebabkan warga memilah sampah, bukan tambahan tempat sampah. Bukti A menunjukkan desa tanpa penyuluhan tetapi dengan tempat sampah baru juga mengalami peningkatan pemilahan, sehingga klaim tersebut melemah."
  },

  // ─── Soal 39 ───
  {
    id: 39, kategori: "TIU",
    teks: "Seorang instruktur menyatakan bahwa umpan balik langsung membantu staf lebih cepat menguasai aplikasi pengolahan data. Bukti yang paling kuat menunjukkan mekanisme tersebut benar adalah ....",
    pilihan: [
      { huruf: "A", teks: "Staf mengikuti pelatihan selama dua hari penuh." },
      { huruf: "B", teks: "Staf merasa pelatihan menyenangkan." },
      { huruf: "C", teks: "Aplikasi pengolahan data terus diperbarui." },
      { huruf: "D", teks: "Staf yang menerima koreksi langsung melakukan lebih sedikit kesalahan pada percobaan berikutnya tanpa pelatihan tambahan." },
      { huruf: "E", teks: "Sebagian staf sudah pernah menggunakan aplikasi serupa." }
    ],
    kunci: "D",
    pembahasan: "Mekanisme argumen adalah koreksi langsung membantu staf memperbaiki kesalahan. Bukti D menunjukkan staf yang mendapat koreksi melakukan kesalahan lebih sedikit pada percobaan berikutnya tanpa pelatihan tambahan, sehingga mekanismenya benar-benar bekerja."
  },

  // ─── Soal 40 ───
  {
    id: 40, kategori: "TIU",
    teks: "Enam peserta duduk berurutan dari kiri ke kanan: Fitri, Galih, Hana, Ilham, Joko, dan Kiki. Fitri duduk paling kiri dan Kiki paling kanan. Galih tepat di kanan Fitri. Hana tepat di kiri Joko. Ilham berada di antara Galih dan Hana.<br><br>Susunan yang memenuhi semua syarat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Fitri, Galih, Hana, Ilham, Joko, Kiki" },
      { huruf: "B", teks: "Fitri, Galih, Hana, Joko, Ilham, Kiki" },
      { huruf: "C", teks: "Fitri, Ilham, Galih, Hana, Joko, Kiki" },
      { huruf: "D", teks: "Fitri, Galih, Ilham, Hana, Joko, Kiki" },
      { huruf: "E", teks: "Fitri, Galih, Ilham, Joko, Hana, Kiki" }
    ],
    kunci: "D",
    pembahasan: "Fitri di ujung kiri dan Kiki di ujung kanan. Galih tepat di kanan Fitri sehingga berposisi 2. Hana tepat di kiri Joko, dan Ilham berada di antara Galih dan Hana. Tidak ada ruang antara posisi 2 dan 3, maka Hana di posisi 4, Joko di 5, dan Ilham di 3. Susunannya Fitri, Galih, Ilham, Hana, Joko, Kiki (D)."
  },

  // ─── Soal 41 ───
  {
    id: 41, kategori: "TIU",
    teks: "Ani, Budi, Citra, Dedi, Eka, dan Fajar duduk berurutan dari kiri ke kanan. Ani di ujung kiri dan Fajar di ujung kanan. Dedi tepat di kanan Ani. Budi tepat di kiri Citra. Eka berada di antara Citra dan Fajar.<br><br>Susunan yang memenuhi semua syarat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Ani, Dedi, Budi, Eka, Citra, Fajar" },
      { huruf: "B", teks: "Ani, Budi, Dedi, Citra, Eka, Fajar" },
      { huruf: "C", teks: "Ani, Dedi, Budi, Citra, Eka, Fajar" },
      { huruf: "D", teks: "Ani, Dedi, Eka, Budi, Citra, Fajar" },
      { huruf: "E", teks: "Ani, Budi, Citra, Dedi, Eka, Fajar" }
    ],
    kunci: "C",
    pembahasan: "Ani di ujung kiri dan Fajar di ujung kanan. Dedi tepat di kanan Ani sehingga di posisi 2. Budi tepat di kiri Citra, dan Eka berada di antara Citra dan Fajar. Pasangan Budi Citra harus di posisi 3 dan 4, sehingga Eka di posisi 5. Susunannya Ani, Dedi, Budi, Citra, Eka, Fajar (C)."
  },

  // ─── Soal 42 ───
  {
    id: 42, kategori: "TIU",
    teks: "Hasil dari 0,24 + 0,0024 + 0,000024 + dan seterusnya adalah ....",
    pilihan: [
      { huruf: "A", teks: "2 per 9" },
      { huruf: "B", teks: "8 per 33" },
      { huruf: "C", teks: "24 per 101" },
      { huruf: "D", teks: "6 per 25" },
      { huruf: "E", teks: "12 per 49" }
    ],
    kunci: "B",
    pembahasan: "0,24 adalah 24 per 100, 0,0024 adalah 24 per 10.000, dan 0,000024 adalah 24 per 1.000.000. Jumlahnya 0,242424 dan seterusnya, yaitu pecahan berulang 24 per 99 yang disederhanakan menjadi 8 per 33 (B)."
  },

  // ─── Soal 43 ───
  {
    id: 43, kategori: "TIU",
    teks: "Nilai yang sama dengan hasil 1320 dibagi 22 adalah ....",
    pilihan: [
      { huruf: "A", teks: "1800 dibagi 24" },
      { huruf: "B", teks: "1800 dibagi 28" },
      { huruf: "C", teks: "1800 dibagi 30" },
      { huruf: "D", teks: "1800 dibagi 32" },
      { huruf: "E", teks: "1800 dibagi 36" }
    ],
    kunci: "C",
    pembahasan: "1320 dibagi 22 hasilnya 60. Agar hasil bagi tetap 60, nilai 1800 harus dibagi 30. Jadi pernyataan yang benar adalah 1320 dibagi 22 sama dengan 1800 dibagi 30 (C)."
  },

  // ─── Soal 44 ───
  {
    id: 44, kategori: "TIU",
    teks: "Hasil dari 0,72 dibagi 0,08 adalah ....",
    pilihan: [
      { huruf: "A", teks: "0,9" },
      { huruf: "B", teks: "9" },
      { huruf: "C", teks: "90" },
      { huruf: "D", teks: "0,09" },
      { huruf: "E", teks: "900" }
    ],
    kunci: "B",
    pembahasan: "Pembagian 0,72 oleh 0,08 dapat ditulis sebagai 72 dibagi 8, sehingga hasilnya 9 (B)."
  },

  // ─── Soal 45 ───
  {
    id: 45, kategori: "TIU",
    teks: "Diketahui a dikurangi b sama dengan 5 dan a ditambah b sama dengan 12. Nilai a kuadrat dikurangi b kuadrat adalah ....",
    pilihan: [
      { huruf: "A", teks: "48" },
      { huruf: "B", teks: "54" },
      { huruf: "C", teks: "60" },
      { huruf: "D", teks: "66" },
      { huruf: "E", teks: "72" }
    ],
    kunci: "C",
    pembahasan: "Selisih kuadrat a kuadrat dikurangi b kuadrat dapat difaktorkan menjadi (a dikurangi b) kali (a ditambah b). Dengan nilai 5 dan 12, hasilnya 5 dikali 12 sama dengan 60 (C)."
  },

  // ─── Soal 46 ───
  {
    id: 46, kategori: "TIU",
    teks: "Jika x ditambah y sama dengan 9, nilai x kuadrat ditambah 2xy ditambah y kuadrat adalah ....",
    pilihan: [
      { huruf: "A", teks: "45" },
      { huruf: "B", teks: "81" },
      { huruf: "C", teks: "90" },
      { huruf: "D", teks: "99" },
      { huruf: "E", teks: "108" }
    ],
    kunci: "B",
    pembahasan: "Kuadrat dari jumlah x dan y adalah x kuadrat ditambah 2xy ditambah y kuadrat. Karena x ditambah y sama dengan 9, nilainya 9 dikali 9 sama dengan 81 (B)."
  },

  // ─── Soal 47 ───
  {
    id: 47, kategori: "TIU",
    teks: "n adalah bilangan bulat lebih dari 1. Apakah n merupakan bilangan prima?<br>(1) n habis dibagi 3.<br>(2) n kurang dari 10.<br><br>Jawaban yang tepat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Pernyataan (1) saja cukup, pernyataan (2) saja tidak cukup." },
      { huruf: "B", teks: "Pernyataan (2) saja cukup, pernyataan (1) saja tidak cukup." },
      { huruf: "C", teks: "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup." },
      { huruf: "D", teks: "Masing-masing pernyataan cukup." },
      { huruf: "E", teks: "Kedua pernyataan bersama-sama masih tidak cukup." }
    ],
    kunci: "E",
    pembahasan: "Dari pernyataan satu, n habis dibagi 3 sehingga bisa 3 yang prima atau 6 yang bukan prima. Dari pernyataan dua, n kurang dari 10 masih memungkinkan 3, 5, 7, atau 9. Gabungan keduanya menghasilkan 3, 6, dan 9, yang dapat prima maupun bukan, sehingga kedua pernyataan tidak cukup (E)."
  },

  // ─── Soal 48 ───
  {
    id: 48, kategori: "TIU",
    teks: "Usia Rani 6 tahun lebih tua daripada Dika. Jumlah usia mereka berdua adalah 38 tahun. Usia Rani adalah ....",
    pilihan: [
      { huruf: "A", teks: "20 tahun" },
      { huruf: "B", teks: "21 tahun" },
      { huruf: "C", teks: "22 tahun" },
      { huruf: "D", teks: "23 tahun" },
      { huruf: "E", teks: "24 tahun" }
    ],
    kunci: "C",
    pembahasan: "Misalkan usia Rani R dan Dika D. R = D + 6 dan R + D = 38, sehingga 2D + 6 = 38 dan D = 16. Usia Rani adalah 16 + 6 = 22 tahun (C)."
  },

  // ─── Soal 49 ───
  {
    id: 49, kategori: "TIU",
    teks: "Setiap kardus dapat memuat 15 botol minuman. Tersedia 188 botol yang harus dikemas seluruhnya. Jumlah kardus minimal yang dibutuhkan adalah ....",
    pilihan: [
      { huruf: "A", teks: "12" },
      { huruf: "B", teks: "13" },
      { huruf: "C", teks: "14" },
      { huruf: "D", teks: "15" },
      { huruf: "E", teks: "16" }
    ],
    kunci: "B",
    pembahasan: "Setiap kardus memuat 15 botol. Karena 12 kardus hanya menampung 180 botol, sedangkan 13 kardus menampung 195 botol, maka dibutuhkan minimal 13 kardus untuk 188 botol (B)."
  },

  // ─── Soal 50 ───
  {
    id: 50, kategori: "TIU",
    teks: "Panitia menjual 120 tiket konser. Tiket dewasa harga Rp40.000,00 dan tiket anak harga Rp20.000,00. Total pendapatan Rp3.920.000,00. Jumlah tiket dewasa yang terjual adalah ....",
    pilihan: [
      { huruf: "A", teks: "70" },
      { huruf: "B", teks: "72" },
      { huruf: "C", teks: "74" },
      { huruf: "D", teks: "76" },
      { huruf: "E", teks: "78" }
    ],
    kunci: "D",
    pembahasan: "Misalkan tiket dewasa sebanyak D, sehingga tiket anak 120 dikurangi D. Pendapatan adalah 40.000D + 20.000(120 dikurangi D) = 3.920.000. Diperoleh 20.000D = 1.520.000, sehingga D = 76 (D)."
  },

  // ─── Soal 51 ───
  {
    id: 51, kategori: "TIU",
    teks: "Perhatikan barisan bilangan berikut.<br>3, 8, 15, 24, 35, ....<br>Bilangan berikutnya adalah ....",
    pilihan: [
      { huruf: "A", teks: "46" },
      { huruf: "B", teks: "47" },
      { huruf: "C", teks: "48" },
      { huruf: "D", teks: "49" },
      { huruf: "E", teks: "50" }
    ],
    kunci: "C",
    pembahasan: "Selisih antarsuku bertambah 2, yaitu 5, 7, 9, 11. Selisih berikutnya 13, sehingga suku berikutnya 35 + 13 = 48 (C)."
  },

  // ─── Soal 52 ───
  {
    id: 52, kategori: "TIU",
    teks: "Perhatikan pola tiga kolom berikut.<br>6 11 20<br>10 17 28<br>14 23 x<br>Nilai x adalah ....",
    pilihan: [
      { huruf: "A", teks: "32" },
      { huruf: "B", teks: "34" },
      { huruf: "C", teks: "36" },
      { huruf: "D", teks: "38" },
      { huruf: "E", teks: "40" }
    ],
    kunci: "C",
    pembahasan: "Kolom pertama bertambah 4, kolom kedua bertambah 6, dan kolom ketiga bertambah 8. Nilai pada kolom ketiga baris tiga adalah 20 + 8 + 8 = 36 (C)."
  },

  // ─── Soal 53 ───
  {
    id: 53, kategori: "TIU",
    teks: "Perhatikan pola tiga kolom berikut.<br>-20 12 30<br>-14 9 25<br>-8 x 20<br>Nilai x adalah ....",
    pilihan: [
      { huruf: "A", teks: "4" },
      { huruf: "B", teks: "5" },
      { huruf: "C", teks: "6" },
      { huruf: "D", teks: "7" },
      { huruf: "E", teks: "8" }
    ],
    kunci: "C",
    pembahasan: "Kolom pertama bertambah 6, kolom ketiga berkurang 5, dan kolom kedua berkurang 3 setiap baris. Nilai kolom kedua baris tiga adalah 12 dikurangi 3 dikurangi 3 sama dengan 6 (C)."
  },

  // ─── Soal 54 ───
  {
    id: 54, kategori: "TIU",
    teks: "Nilai suatu pola mengikuti aturan 5n + 4. Jika n = 2 hasilnya 14, n = 6 hasilnya 34, n = 11 hasilnya 59, dan n = 25 hasilnya 129. Nilai untuk n = 18 adalah ....",
    pilihan: [
      { huruf: "A", teks: "88" },
      { huruf: "B", teks: "90" },
      { huruf: "C", teks: "94" },
      { huruf: "D", teks: "96" },
      { huruf: "E", teks: "98" }
    ],
    kunci: "C",
    pembahasan: "Pola nilainya 5n + 4. Untuk n = 18, nilainya 5 dikali 18 ditambah 4 sama dengan 94 (C)."
  },

  // ─── Soal 55 ───
  {
    id: 55, kategori: "TIU",
    teks: "Nilai suatu pola mengikuti aturan 6n dikurangi 5. Jika n = 3 hasilnya 13, n = 7 hasilnya 37, n = 12 hasilnya 67, dan n = 20 hasilnya 115. Nilai untuk n = 15 adalah ....",
    pilihan: [
      { huruf: "A", teks: "79" },
      { huruf: "B", teks: "81" },
      { huruf: "C", teks: "85" },
      { huruf: "D", teks: "87" },
      { huruf: "E", teks: "91" }
    ],
    kunci: "C",
    pembahasan: "Pola nilainya 6n dikurangi 5. Untuk n = 15, nilainya 6 dikali 15 dikurangi 5 sama dengan 85 (C)."
  },

  // ─── Soal 56 ───
  {
    id: 56, kategori: "TIU",
    teks: "Di sebuah toko, harga pensil Rp5.000,00, buku Rp12.000,00, penggaris Rp4.000,00, dan spidol Rp9.000,00.<br>(1) Dua buku dan satu spidol berharga Rp33.000,00.<br>(2) Tiga pensil dan dua penggaris berharga Rp22.000,00.<br>(3) Satu buku dan dua spidol berharga Rp30.000,00.<br>(4) Empat penggaris dan satu pensil berharga Rp20.000,00.<br>Pernyataan yang benar adalah ....",
    pilihan: [
      { huruf: "A", teks: "(1) dan (2)" },
      { huruf: "B", teks: "(1) dan (3)" },
      { huruf: "C", teks: "(2) dan (3)" },
      { huruf: "D", teks: "(2) dan (4)" },
      { huruf: "E", teks: "(3) dan (4)" }
    ],
    kunci: "B",
    pembahasan: "Harga pensil 5 ribu, buku 12 ribu, penggaris 4 ribu, dan spidol 9 ribu. Pernyataan satu bernilai 24 ribu ditambah 9 ribu sama dengan 33 ribu, benar. Pernyataan dua bernilai 23 ribu, salah. Pernyataan tiga bernilai 30 ribu, benar. Pernyataan empat bernilai 21 ribu, salah. Jadi yang benar adalah satu dan tiga (B)."
  },

  // ─── Soal 57 ───
  {
    id: 57, kategori: "TIU",
    teks: "Panitia mengangkut 210 peserta dengan bus A berkapasitas 45 kursi dan bus B berkapasitas 60 kursi. Agar sisa kursi tidak lebih dari 8, kombinasi bus yang paling tepat adalah ....",
    pilihan: [
      { huruf: "A", teks: "3 bus A dan 1 bus B" },
      { huruf: "B", teks: "2 bus A dan 2 bus B" },
      { huruf: "C", teks: "4 bus A" },
      { huruf: "D", teks: "1 bus A dan 3 bus B" },
      { huruf: "E", teks: "3 bus A dan 2 bus B" }
    ],
    kunci: "B",
    pembahasan: "Kapasitas harus antara 210 dan 218 kursi agar sisa tidak lebih dari 8. Kombinasi 2 bus A dan 2 bus B memberikan 90 ditambah 120 sama dengan 210 kursi, tepat sesuai kebutuhan (B). Kombinasi lain kekurangan atau kelebihan kapasitas."
  },

  // ════════════════════════════════════════════
  // TIU — SOAL 58-65 (BERGAMBAR)
  // ════════════════════════════════════════════


  // ─── Soal 58 ───
  {
    id: 58, kategori: "TIU",
    teks: "Tentukan gambar yang tepat untuk menggantikan tanda '?', sehingga kedua pasangan gambar di bawah ini memiliki hubungan yang serupa.<br><br><img src='gambarsoal/tryout6/58.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "A",
    pembahasan: "Pada pasangan pertama terjadi pembalikan warna: hitam menjadi putih dan putih menjadi hitam, tanpa mengubah bentuk maupun ukuran. Maka pada pasangan kedua, kotak besar hitam menjadi putih dan lingkaran kecil putih menjadi hitam (A)."
  },

  // ─── Soal 59 ───
  {
    id: 59, kategori: "TIU",
    teks: "Tentukan gambar yang tepat untuk menggantikan tanda '?', sehingga kedua pasangan gambar di bawah ini memiliki hubungan yang serupa.<br><br><img src='gambarsoal/tryout6/59.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "D",
    pembahasan: "Pada pasangan pertama kedua bangun bertukar posisi, sedangkan warna tetap mengikuti bentuknya. Maka pada pasangan kedua, pentagon putih berpindah ke kiri dan kotak hitam ke kanan (D)."
  },

  // ─── Soal 60 ───
  {
    id: 60, kategori: "TIU",
    teks: "Manakah gambar yang memiliki prinsip, pola, atau karakteristik yang berbeda dibandingkan gambar lainnya?<br><br><img src='gambarsoal/tryout6/60.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "E",
    pembahasan: "Gambar A, B, C, dan D tersusun atas tiga garis, sedangkan gambar E tersusun atas empat garis. Jadi gambar E memiliki karakteristik yang berbeda."
  },

  // ─── Soal 61 ───
  {
    id: 61, kategori: "TIU",
    teks: "Manakah gambar yang memiliki prinsip, pola, atau karakteristik yang berbeda dibandingkan gambar lainnya?<br><br><img src='gambarsoal/tryout6/61.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "C",
    pembahasan: "Pada gambar A, B, D, dan E titik hitam berada di bagian atas, sedangkan pada gambar C titik hitam berada di bagian bawah. Jadi gambar C yang berbeda."
  },

  // ─── Soal 62 ───
  {
    id: 62, kategori: "TIU",
    teks: "Tentukan gambar yang tepat untuk melengkapi pola berikut.<br><br><img src='gambarsoal/tryout6/62.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "A",
    pembahasan: "Kotak hitam bergerak searah jarum jam pada petak dua kali dua, yaitu kiri atas, kanan atas, kanan bawah, lalu kiri bawah. Gambar berikutnya kembali ke posisi kiri atas, sesuai pilihan A."
  },

  // ─── Soal 63 ───
  {
    id: 63, kategori: "TIU",
    teks: "Tentukan gambar yang tepat untuk melengkapi pola berikut.<br><br><img src='gambarsoal/tryout6/63.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "B",
    pembahasan: "Titik hitam bergerak searah jarum jam mengelilingi sisi kotak, sementara segitiga bergantian menghadap atas dan bawah. Setelah titik di bawah dengan segitiga menghadap bawah, berikutnya titik di kiri dengan segitiga menghadap atas (B)."
  },

  // ─── Soal 64 ───
  {
    id: 64, kategori: "TIU",
    teks: "Tentukan gambar yang tepat untuk menggantikan tanda '?' pada matriks berikut.<br><br><img src='gambarsoal/tryout6/64.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "D",
    pembahasan: "Pada setiap baris jumlah lingkaran bertambah satu dari kiri ke kanan, sedangkan pada setiap kolom jumlah kotak bertambah satu dari atas ke bawah. Sel yang kosong memerlukan tiga lingkaran dan tiga kotak, sesuai pilihan D."
  },

  // ─── Soal 65 ───
  {
    id: 65, kategori: "TIU",
    teks: "Tentukan gambar yang tepat untuk menggantikan tanda '?' pada matriks berikut.<br><br><img src='gambarsoal/tryout6/65.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "C",
    pembahasan: "Bentuk kecil pada satu sel adalah bentuk besar pada sel berikutnya. Bentuk kecil di sel baris tiga kolom dua adalah pentagon, sehingga bentuk besar pada sel kosong adalah pentagon. Bentuk kecilnya mengikuti bentuk besar setelahnya, yaitu segi enam, sehingga pilihan C paling sesuai."
  },

  // ════════════════════════════════════════════
  // TKP — SOAL 66-110
  // ════════════════════════════════════════════


  // ─── Soal 66 ───
  {
    id: 66, kategori: "TKP",
    teks: "Di kantor kelurahan, seorang warga mengeluh karena berkasnya belum selesai setelah menunggu lama. Petugas menjelaskan bahwa sistem sedang gangguan. Sebagai petugas yang bertanggung jawab, apa yang sebaiknya Anda lakukan?",
    pilihan: [
      { huruf: "A", teks: "Menyuruh warga kembali besok saja.", poin: 1 },
      { huruf: "B", teks: "Memeriksa status berkas dan menjelaskan estimasi penyelesaian sambil membantu melengkapi data.", poin: 5 },
      { huruf: "C", teks: "Menjelaskan gangguan sistem tanpa melakukan pengecekan.", poin: 3 },
      { huruf: "D", teks: "Memindahkan antrean warga ke petugas lain.", poin: 2 },
      { huruf: "E", teks: "Memahami kekesalan warga tanpa tindakan lebih lanjut.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 3, D = 2, E = 4<br>Memeriksa status berkas dan memberi estimasi sambil membantu melengkapi data (B) paling solutif karena menangani akar keluhan. Memahami kekesalan (E) bersifat empati tetapi pasif, menjelaskan gangguan (C) hanya informatif, memindahkan antrean (D) melempar masalah, dan menyuruh warga kembali besok saja (A) paling tidak membantu."
  },

  // ─── Soal 67 ───
  {
    id: 67, kategori: "TKP",
    teks: "Seorang kepala sekolah meminta staf menemani tamu yang akan menuju ruang rapat. Staf saat itu sedang menyelesaikan laporan yang harus segera dikirim. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Menolak karena sedang menyelesaikan tugas.", poin: 1 },
      { huruf: "B", teks: "Menunjukkan arah ruang rapat tanpa menemani.", poin: 3 },
      { huruf: "C", teks: "Menyerahkan tamu kepada resepsionis.", poin: 2 },
      { huruf: "D", teks: "Menemani tamu sambil membawa berkas laporan.", poin: 4 },
      { huruf: "E", teks: "Mengantar tamu ke ruang rapat dengan sopan, lalu kembali menyelesaikan laporan.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "A = 1, B = 3, C = 2, D = 4, E = 5<br>Mengantar tamu dengan sopan lalu kembali menyelesaikan laporan (E) memenuhi kedua kewajiban. Menemani sambil membawa berkas (D) kurang profesional, menunjukkan arah (B) dan menyerahkan ke resepsionis (C) menurunkan kualitas layanan, sedangkan menolak (A) tidak menghormati permintaan atasan."
  },

  // ─── Soal 68 ───
  {
    id: 68, kategori: "TKP",
    teks: "Harga bahan bangunan naik mendadak. Vendor meminta penyesuaian harga, padahal anggaran pengadaan sudah ditetapkan. Sebagai pengelola pengadaan, langkah yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengajak vendor dan bendahara mendiskusikan penyesuaian sesuai ketentuan yang berlaku.", poin: 5 },
      { huruf: "B", teks: "Memahami kesulitan vendor tanpa tindakan.", poin: 3 },
      { huruf: "C", teks: "Menolak permintaan vendor tanpa penjelasan.", poin: 1 },
      { huruf: "D", teks: "Menerima harga baru tanpa koordinasi.", poin: 2 },
      { huruf: "E", teks: "Melaporkan kondisi kepada atasan tanpa usulan solusi.", poin: 4 }
    ],
    kunci: "A",
    pembahasan: "A = 5, B = 3, C = 1, D = 2, E = 4<br>Mendiskusikan penyesuaian dengan vendor dan bendahara sesuai ketentuan (A) paling konstruktif dan akuntabel. Melaporkan tanpa solusi (E) dan memahami kondisi vendor (B) belum menyelesaikan masalah, menerima harga baru (D) melanggar prosedur, dan menolak tanpa penjelasan (C) tidak profesional."
  },

  // ─── Soal 69 ───
  {
    id: 69, kategori: "TKP",
    teks: "Seorang warga mengeluh karena jumlah bantuan yang diterimanya lebih kecil daripada tetangganya. Ia meminta penjelasan. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Menyuruh warga menerima karena keputusan sudah final.", poin: 1 },
      { huruf: "B", teks: "Menjelaskan perbedaan data tanpa menawarkan klarifikasi.", poin: 3 },
      { huruf: "C", teks: "Mengabaikan keluhan karena dianggap mengganggu.", poin: 2 },
      { huruf: "D", teks: "Menunjukkan dasar penilaian dan mengajukan klarifikasi data yang bersangkutan.", poin: 5 },
      { huruf: "E", teks: "Menanyakan alasan keberatan lalu tidak menindaklanjuti.", poin: 4 }
    ],
    kunci: "D",
    pembahasan: "A = 1, B = 3, C = 2, D = 5, E = 4<br>Menunjukkan dasar penilaian sekaligus mengajukan klarifikasi (D) paling tepat karena transparan dan solutif. Menanyakan alasan (E) dan menjelaskan data (B) baru merupakan langkah awal, sedangkan mengabaikan (C) dan menyuruh menerima (A) tidak memberikan keadilan."
  },

  // ─── Soal 70 ───
  {
    id: 70, kategori: "TKP",
    teks: "Parkir liar di depan pasar mengganggu mobilitas warga dan sering menyebabkan kemacetan. Tindakan yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Menyadari bahwa parkir liar menjadi masalah.", poin: 1 },
      { huruf: "B", teks: "Mengimbau warga agar tertib parkir.", poin: 3 },
      { huruf: "C", teks: "Berkoordinasi dengan pihak terkait untuk menata dan menertibkan parkir di titik yang paling mengganggu.", poin: 5 },
      { huruf: "D", teks: "Menutup jalan agar warga tidak parkir.", poin: 2 },
      { huruf: "E", teks: "Menunggu laporan warga sebelum bertindak.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 1, B = 3, C = 5, D = 2, E = 4<br>Koordinasi penataan dan penertiban di titik terdampak (C) menyelesaikan akar masalah. Menunggu laporan (E) dan mengimbau (B) bersifat pasif, menutup jalan (D) berlebihan, dan sekadar menyadari (A) tidak menghasilkan tindakan."
  },

  // ─── Soal 71 ───
  {
    id: 71, kategori: "TKP",
    teks: "Anda sedang melayani pelanggan di loket, ketika datang tamu penting yang harus segera diterima pimpinan. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Memprioritaskan tamu tanpa memberi tahu pelanggan.", poin: 1 },
      { huruf: "B", teks: "Meminta izin kepada pelanggan dengan sopan untuk mendahulukan tamu, lalu melanjutkan pelayanan.", poin: 5 },
      { huruf: "C", teks: "Menyuruh tamu menunggu tanpa penjelasan.", poin: 3 },
      { huruf: "D", teks: "Mengalihkan pelanggan ke loket lain tanpa alasan.", poin: 4 },
      { huruf: "E", teks: "Membiarkan antrean berjalan seperti biasa.", poin: 2 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 3, D = 4, E = 2<br>Meminta izin dengan sopan sembari menjelaskan kebutuhan tamu (B) menghormati pelanggan sekaligus menyelesaikan urusan penting. Mengalihkan pelanggan (D) dan menyuruh tamu menunggu (C) kurang bijak, membiarkan antrean (E) berisiko, dan memprioritaskan tanpa pemberitahuan (A) paling tidak sopan."
  },

  // ─── Soal 72 ───
  {
    id: 72, kategori: "TKP",
    teks: "Di fasilitas kesehatan, seorang ibu membawa balita dan ingin segera diperiksa. Bersamaan itu ada pasien gawat darurat yang harus ditangani. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Menyuruh ibu menunggu tanpa penjelasan.", poin: 1 },
      { huruf: "B", teks: "Memprioritaskan ibu dan balita daripada pasien gawat darurat.", poin: 2 },
      { huruf: "C", teks: "Memberikan estimasi waktu tanpa menenangkan ibu.", poin: 4 },
      { huruf: "D", teks: "Membiarkan situasi berjalan tanpa penjelasan.", poin: 3 },
      { huruf: "E", teks: "Menjelaskan dengan ramah bahwa pasien gawat darurat didahulukan serta memberi estimasi waktu.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "A = 1, B = 2, C = 4, D = 3, E = 5<br>Menjelaskan prosedur gawat darurat dengan ramah dan memberi estimasi (E) paling tepat karena empatik sekaligus sesuai aturan. Memberi estimasi tanpa menenangkan (C) kurang empati, memprioritaskan ibu (B) melanggar triase, dan pilihan A dan D tidak memberikan kejelasan."
  },

  // ─── Soal 73 ───
  {
    id: 73, kategori: "TKP",
    teks: "Anda sebagai ketua kelompok harus mengikuti presentasi hasil kerja, tetapi bersamaan dengan jadwal piket kelas. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengikuti presentasi dan mengoordinasikan pelaksanaan piket dengan teman.", poin: 5 },
      { huruf: "B", teks: "Menjalankan piket dan tidak mengikuti presentasi.", poin: 3 },
      { huruf: "C", teks: "Menyerahkan presentasi kepada teman tanpa alasan.", poin: 1 },
      { huruf: "D", teks: "Memahami kedua kewajiban tanpa mengambil keputusan.", poin: 4 },
      { huruf: "E", teks: "Menunggu keputusan teman.", poin: 2 }
    ],
    kunci: "A",
    pembahasan: "A = 5, B = 3, C = 1, D = 4, E = 2<br>Mengikuti presentasi sebagai tanggung jawab utama sambil mengoordinasikan piket (A) paling tepat. Memahami kedua kewajiban (D) baru sebatas sikap, menjalankan piket saja (B) mengabaikan peran ketua, dan menyerahkan presentasi (C) menunjukkan ketidakbertanggungjawaban."
  },

  // ─── Soal 74 ───
  {
    id: 74, kategori: "TKP",
    teks: "Seorang rekan kerja sering melewati prosedur agar pekerjaan lebih cepat selesai. Anda mengetahui hal itu. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Membiarkan karena hasilnya tetap cepat.", poin: 1 },
      { huruf: "B", teks: "Memahami alasan rekan tanpa menyampaikan apa pun.", poin: 2 },
      { huruf: "C", teks: "Menjelaskan pentingnya prosedur dan mengajak rekan memperbaiki cara kerjanya.", poin: 5 },
      { huruf: "D", teks: "Menegur rekan dengan keras di depan tim.", poin: 3 },
      { huruf: "E", teks: "Melaporkan ke atasan tanpa berbicara lebih dulu.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 1, B = 2, C = 5, D = 3, E = 4<br>Menjelaskan pentingnya prosedur dan mengajak perbaikan (C) paling konstruktif. Melaporkan tanpa komunikasi (E) terlalu cepat, menegur keras (D) tidak bijak, memahami alasan (B) masih pasif, dan membiarkan (A) mempertahankan pelanggaran."
  },

  // ─── Soal 75 ───
  {
    id: 75, kategori: "TKP",
    teks: "Saat terjadi ancaman banjir, sebuah keluarga menolak dievakuasi karena takut kehilangan barang. Sebagai relawan, apa yang sebaiknya Anda lakukan?",
    pilihan: [
      { huruf: "A", teks: "Menghormati keputusan keluarga meskipun ada risiko.", poin: 1 },
      { huruf: "B", teks: "Menanyakan alasan penolakan untuk dijadikan dasar tindakan.", poin: 4 },
      { huruf: "C", teks: "Menunggu instruksi atasan sebelum bertindak.", poin: 3 },
      { huruf: "D", teks: "Menjelaskan risikonya dan menemani proses evakuasi.", poin: 5 },
      { huruf: "E", teks: "Menyuruh keluarga menghubungi anggota lain.", poin: 2 }
    ],
    kunci: "D",
    pembahasan: "A = 1, B = 4, C = 3, D = 5, E = 2<br>Menjelaskan risiko seraya menemani evakuasi (D) mengutamakan keselamatan. Menanyakan alasan (B) penting sebagai dasar tindakan, menunggu instruksi (C) membuang waktu, menyuruh menghubungi keluarga (E) tidak menyelesaikan risiko, dan menghormati keputusan (A) membahayakan."
  },

  // ─── Soal 76 ───
  {
    id: 76, kategori: "TKP",
    teks: "Atasan menunjuk Anda sebagai pemimpin proyek baru yang belum pernah Anda tangani. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Menolak karena belum berpengalaman.", poin: 1 },
      { huruf: "B", teks: "Menerima tanggung jawab dan mempelajari kebutuhan proyek sebelum memimpin.", poin: 5 },
      { huruf: "C", teks: "Menyerahkan proyek kepada anggota yang lebih berpengalaman.", poin: 2 },
      { huruf: "D", teks: "Menjalankan proyek persis seperti proyek lama.", poin: 4 },
      { huruf: "E", teks: "Menunggu pelatihan resmi sebelum mulai.", poin: 3 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 4, E = 3<br>Menerima tanggung jawab sambil mempelajari kebutuhan proyek (B) menunjukkan profesionalisme dan kesiapan. Mengikuti pola lama (D) kurang adaptif, menunggu pelatihan (E) menunda, menyerahkan proyek (C) menghindar, dan menolak (A) paling tidak mendukung."
  },

  // ─── Soal 77 ───
  {
    id: 77, kategori: "TKP",
    teks: "Beberapa anggota tim tampak kelelahan setelah beberapa hari bekerja di lokasi dengan risiko tinggi. Target provinsi harus tetap tercapai. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengatur ulang pembagian tugas sesuai kondisi anggota dan tingkat risiko lokasi.", poin: 5 },
      { huruf: "B", teks: "Mempertahankan pembagian tugas yang sudah ditetapkan.", poin: 2 },
      { huruf: "C", teks: "Meminta anggota yang masih kuat mengambil alih seluruh pekerjaan.", poin: 4 },
      { huruf: "D", teks: "Menghentikan seluruh kegiatan lapangan.", poin: 1 },
      { huruf: "E", teks: "Memahami kelelahan tanpa mengubah apa pun.", poin: 3 }
    ],
    kunci: "A",
    pembahasan: "A = 5, B = 2, C = 4, D = 1, E = 3<br>Mengatur ulang pembagian tugas berdasarkan kondisi dan risiko (A) menjaga keselamatan sekaligus efektivitas. Meminta sebagian anggota mengambil alih semua (C) memberi beban baru, memahami saja (E) pasif, mempertahankan pembagian lama (B) mengabaikan kondisi, dan menghentikan semua kegiatan (D) berlebihan."
  },

  // ─── Soal 78 ───
  {
    id: 78, kategori: "TKP",
    teks: "Anda harus menghadiri rapat organisasi, tetapi pada waktu yang sama ada jadwal ujian bahasa yang sudah lama dipersiapkan. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Meminta penjadwalan ulang rapat.", poin: 3 },
      { huruf: "B", teks: "Mengabaikan rapat tanpa kabar.", poin: 1 },
      { huruf: "C", teks: "Mengikuti rapat dan menunda ujian.", poin: 2 },
      { huruf: "D", teks: "Datang terlambat ke rapat setelah ujian selesai.", poin: 4 },
      { huruf: "E", teks: "Menyiapkan dokumen rapat dan meminta rekan mewakili kehadiran Anda.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "A = 3, B = 1, C = 2, D = 4, E = 5<br>Menyiapkan dokumen dan meminta rekan mewakili rapat (E) menjaga kedua komitmen. Datang terlambat (D) tetap merugikan, meminta penjadwalan ulang (A) belum tentu memungkinkan, mengikuti rapat dan menunda ujian (C) mengorbankan persiapan, dan mengabaikan rapat (B) tidak profesional."
  },

  // ─── Soal 79 ───
  {
    id: 79, kategori: "TKP",
    teks: "Pimpinan meminta Anda mendampingi seminar penting, sementara tugas kantor dengan tenggat ketat belum selesai. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Menghadiri seminar dan mengerjakan tugas di sela waktu.", poin: 2 },
      { huruf: "B", teks: "Menolak permintaan pimpinan tanpa alasan.", poin: 1 },
      { huruf: "C", teks: "Meminta izin dengan sopan agar seminar diwakili rekan dan fokus menuntaskan tugas.", poin: 5 },
      { huruf: "D", teks: "Menyatakan akan menyelesaikan tugas dulu tanpa konfirmasi.", poin: 4 },
      { huruf: "E", teks: "Menyerahkan tugas kepada rekan tanpa koordinasi.", poin: 3 }
    ],
    kunci: "C",
    pembahasan: "A = 2, B = 1, C = 5, D = 4, E = 3<br>Meminta izin dan mengatur perwakilan (C) paling tepat karena tenggat terjaga dan pimpinan tetap dihormati. Menyatakan akan menyelesaikan tugas tanpa konfirmasi (D) berisiko, menyerahkan tugas (E) tanpa koordinasi tidak baik, menyicil di sela seminar (A) menurunkan kualitas, dan menolak (B) tidak sopan."
  },

  // ─── Soal 80 ───
  {
    id: 80, kategori: "TKP",
    teks: "Dua divisi dalam organisasi berselisih pendapat tentang konsep kampanye. Suasana mulai memanas. Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Memahami alasan masing-masing divisi.", poin: 3 },
      { huruf: "B", teks: "Membiarkan kedua divisi bekerja sendiri-sendiri.", poin: 1 },
      { huruf: "C", teks: "Memilih konsep divisi yang lebih besar.", poin: 4 },
      { huruf: "D", teks: "Mengajak diskusi untuk mencari konsep yang dapat diterima bersama.", poin: 5 },
      { huruf: "E", teks: "Menunggu hingga mereka mencapai kesepakatan sendiri.", poin: 2 }
    ],
    kunci: "D",
    pembahasan: "A = 3, B = 1, C = 4, D = 5, E = 2<br>Mengajak diskusi mencari konsep bersama (D) menyelesaikan akar konflik. Memilih divisi besar (C) menimbulkan ketimpangan, memahami alasan (A) baru langkah awal, menunggu (E) pasif, dan membiarkan (B) memperdalam perpecahan."
  },

  // ─── Soal 81 ───
  {
    id: 81, kategori: "TKP",
    teks: "Seorang rekan baru di tim Anda masih sering bertanya tentang prosedur kerja yang sebenarnya sudah dijelaskan dalam rapat. Sikap Anda adalah... (Jejaring Kerja)",
    pilihan: [
      { huruf: "A", teks: "Menjawab pertanyaan dengan sabar sambil menunjukkan dokumen prosedur agar ia belajar mandiri.", poin: 5 },
      { huruf: "B", teks: "Menjawab singkat agar Ia segera paham.", poin: 3 },
      { huruf: "C", teks: "Menyuruhnya bertanya kepada atasan saja.", poin: 1 },
      { huruf: "D", teks: "Mengabaikan pertanyaan karena dianggap mengganggu pekerjaan.", poin: 2 },
      { huruf: "E", teks: "Menunggu ia menanyakan hal yang sama untuk kesekian kalinya.", poin: 4 }
    ],
    kunci: "A",
    pembahasan: "A = 5, B = 3, C = 1, D = 2, E = 4<br>Menjawab dengan sabar sambil menunjukkan dokumen prosedur (A) paling tepat karena membantu rekan baru belajar mandiri. Menunggu pertanyaan berulang (E) dan menjawab singkat (B) kurang membimbing, mengabaikan (D) tidak mendukung, dan menyuruh ke atasan (C) melempar tanggung jawab."
  },

  // ─── Soal 82 ───
  {
    id: 82, kategori: "TKP",
    teks: "Anda bertugas menyusun laporan yang harus dikumpulkan besok pagi. Pada sore hari atasan meminta Anda menemani kunjungan singkat ke mitra. Sikap Anda adalah... (Profesionalisme)",
    pilihan: [
      { huruf: "A", teks: "Menemani kunjungan dan mengerjakan laporan setelahnya meskipun terlewat tenggat.", poin: 2 },
      { huruf: "B", teks: "Menolak permintaan atasan karena laporan lebih penting.", poin: 1 },
      { huruf: "C", teks: "Menyampaikan kondisi kepada atasan dan menawarkan alternatif waktu kunjungan agar laporan tetap selesai.", poin: 5 },
      { huruf: "D", teks: "Mengerjakan laporan setengah jadi lalu ikut kunjungan.", poin: 3 },
      { huruf: "E", teks: "Menyerahkan laporan kepada rekan tanpa penjelasan.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 2, B = 1, C = 5, D = 3, E = 4<br>Menyampaikan kondisi dan menawarkan alternatif waktu (C) paling tepat karena tenggat dan permintaan atasan tetap dihormati. Menyerahkan laporan tanpa penjelasan (E) berisiko, mengerjakan setengah jadi (D) menurunkan kualitas, ikut kunjungan lalu mengejar tenggat (A) tidak realistis, dan menolak (B) tidak profesional."
  },

  // ─── Soal 83 ───
  {
    id: 83, kategori: "TKP",
    teks: "Di lingkungan rt, seorang warga lansia hidup sendiri dan jarang keluar rumah karena kondisi kesehatan. Sebagai kader lingkungan, sikap Anda adalah... (Kepekaan Sosial)",
    pilihan: [
      { huruf: "A", teks: "Menunggu lansia tersebut meminta bantuan terlebih dahulu.", poin: 1 },
      { huruf: "B", teks: "Menanyakan kondisinya secara berkala dan menghubungkannya dengan layanan kesehatan atau bantuan sosial yang tersedia.", poin: 5 },
      { huruf: "C", teks: "Memberi makan sekali saja tanpa tindak lanjut.", poin: 2 },
      { huruf: "D", teks: "Menyampaikan kondisinya ke ketua rt tanpa melakukan kunjungan.", poin: 3 },
      { huruf: "E", teks: "Mengajak warga lain berdonasi tanpa koordinasi.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Menanyakan kondisi secara berkala sekaligus menghubungkan dengan layanan kesehatan dan bantuan sosial (B) paling tepat karena berkelanjutan. Mengajak donasi tanpa koordinasi (E) belum terarah, hanya melaporkan (D) kurang empati, memberi makan sekali (C) tidak berkelanjutan, dan menunggu diminta (A) pasif."
  },

  // ─── Soal 84 ───
  {
    id: 84, kategori: "TKP",
    teks: "Anda menemukan dompet berisi uang dan kartu identitas di area parkir kantor. Sikap yang paling tepat adalah... (Integritas)",
    pilihan: [
      { huruf: "A", teks: "Mengambil uangnya dan membuang dompetnya.", poin: 1 },
      { huruf: "B", teks: "Menyerahkan dompet beserta isinya ke resepsionis atau pemiliknya setelah diupayakan pelacakan.", poin: 5 },
      { huruf: "C", teks: "Menunggu di tempat kejadian tanpa melakukan identifikasi.", poin: 3 },
      { huruf: "D", teks: "Menyerahkan dompet ke resepsionis tanpa memberi tahu siapa pun.", poin: 4 },
      { huruf: "E", teks: "Mengambil sebagian uang sebagai jasa menemukan.", poin: 2 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 3, D = 4, E = 2<br>Menyerahkan dompet beserta isinya sambil mengupayakan pelacakan pemilik (B) paling tepat karena amanah dijaga penuh. Menyerahkan tanpa pemberitahuan (D) masih kurang optimal, menunggu pasif (C) tidak efektif, mengambil sebagian uang (E) melanggar integritas, dan mengambil semua (A) paling tidak jujur."
  },

  // ─── Soal 85 ───
  {
    id: 85, kategori: "TKP",
    teks: "Acara gotong royong lingkungan melibatkan warga dari berbagai agama. Menjelang acara, muncul usulan agar kegiatan dibatasi hanya untuk satu kelompok. Sikap Anda adalah... (Neo Sosialisme)",
    pilihan: [
      { huruf: "A", teks: "Mendukung usulan tersebut agar tidak menimbulkan perbedaan pendapat.", poin: 1 },
      { huruf: "B", teks: "Menjelaskan bahwa gotong royong justru bertujuan mempererat semua warga tanpa membedakan latar belakang.", poin: 5 },
      { huruf: "C", teks: "Membiarkan warga menentukan sendiri tanpa arahan.", poin: 2 },
      { huruf: "D", teks: "Mengusulkan agar acara ditunda sampai kondisi memungkinkan.", poin: 3 },
      { huruf: "E", teks: "Mengajak hanya warga yang setuju untuk tetap melaksanakan kegiatan.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Menjelaskan tujuan gotong royong yang merangkum seluruh warga (B) paling tepat karena menjaga semangat kebersamaan. Mengajak hanya yang setuju (E) memecah warga, menunda acara (D) menghindari masalah, membiarkan tanpa arahan (C) pasif, dan membatasi kegiatan (A) bertentangan dengan semangat persatuan."
  },

  // ─── Soal 86 ───
  {
    id: 86, kategori: "TKP",
    teks: "Atasan mengoreksi hasil kerja Anda di depan rekan tim. Anda merasa kritiknya terlalu keras. Sikap yang paling tepat adalah... (Jejaring Kerja)",
    pilihan: [
      { huruf: "A", teks: "Membalas kritik tersebut dengan nada yang sama agar tidak dianggap lemah.", poin: 1 },
      { huruf: "B", teks: "Menerima koreksi, mencatat poin perbaikan, dan mendiskusikan detailnya dengan atasan secara pribadi.", poin: 5 },
      { huruf: "C", teks: "Diam dan menyimpan kekecewaan tanpa tindakan.", poin: 2 },
      { huruf: "D", teks: "Menjelaskan kepada rekan tim bahwa kritik atasan tidak tepat.", poin: 3 },
      { huruf: "E", teks: "Menunda perbaikan sampai atasan meminta lagi.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Menerima koreksi serta mendiskusikan detailnya secara pribadi (B) paling profesional karena menjaga hubungan dan memperbaiki hasil. Menunda perbaikan (E) dan menjelaskan ke rekan (D) tidak menyelesaikan akar masalah, diam saja (C) pasif, dan membalas dengan nada keras (A) memperburuk hubungan."
  },

  // ─── Soal 87 ───
  {
    id: 87, kategori: "TKP",
    teks: "Dalam rapat, dua rekan berdebat panjang tentang angka dalam laporan sehingga pembahasan agenda lain terhambat. Sebagai pimpinan rapat, sikap Anda adalah... (Profesionalisme)",
    pilihan: [
      { huruf: "A", teks: "Membiarkan perdebatan berlanjut agar kebenaran angka ditemukan.", poin: 2 },
      { huruf: "B", teks: "Memotong pembicaraan dan langsung memutuskan angka tanpa penjelasan.", poin: 3 },
      { huruf: "C", teks: "Menghentikan perdebatan dan menunda rapat tanpa jadwal lanjutan.", poin: 1 },
      { huruf: "D", teks: "Meminta kedua rekan menunjukkan sumber data, lalu menetapkan angka yang dapat dipertanggungjawabkan sebelum melanjutkan agenda.", poin: 5 },
      { huruf: "E", teks: "Memilih angka dari rekan yang paling vokal.", poin: 4 }
    ],
    kunci: "D",
    pembahasan: "A = 2, B = 3, C = 1, D = 5, E = 4<br>Meminta sumber data lalu menetapkan angka yang dapat dipertanggungjawabkan (D) paling tepat karena menyelesaikan akar perselisihan sekaligus menjaga agenda. Memilih yang paling vokal (E) tidak objektif, memotong tanpa penjelasan (B) sewenang-wenang, membiarkan perdebatan (A) membuang waktu, dan menunda tanpa jadwal (C) tidak profesional."
  },

  // ─── Soal 88 ───
  {
    id: 88, kategori: "TKP",
    teks: "Anda mengetahui seorang anak di lingkungan sekitar berhenti sekolah karena alasan ekonomi. Sikap yang paling tepat adalah... (Kepekaan Sosial)",
    pilihan: [
      { huruf: "A", teks: "Menganggap itu keputusan keluarga yang tidak perlu dicampuri.", poin: 1 },
      { huruf: "B", teks: "Membantu mencari informasi program beasiswa atau bantuan pendidikan dan menyampaikannya kepada keluarga.", poin: 5 },
      { huruf: "C", teks: "Memberi uang sekali tanpa memantau kelanjutan sekolahnya.", poin: 2 },
      { huruf: "D", teks: "Menyampaikan kasus tersebut ke sekolah tanpa mendampingi keluarga.", poin: 3 },
      { huruf: "E", teks: "Mengajak tetangga memberi sumbangan tanpa mengetahui kebutuhan pastinya.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Mencari informasi beasiswa atau bantuan pendidikan lalu menyampaikannya kepada keluarga (B) paling tepat karena membuka jalan solusi berkelanjutan. Mengajak sumbangan tanpa data (E) belum tepat sasaran, hanya melaporkan ke sekolah (D) kurang pendampingan, memberi uang sekali (C) tidak berkelanjutan, dan menganggap urusan pribadi (A) kurang peduli."
  },

  // ─── Soal 89 ───
  {
    id: 89, kategori: "TKP",
    teks: "Anda sebagai bendahara organisasi melihat adanya selisih kecil dalam pembukuan yang tidak diketahui penyebabnya. Sikap yang paling tepat adalah... (Integritas)",
    pilihan: [
      { huruf: "A", teks: "Membiarkan selisih karena jumlahnya sangat kecil.", poin: 1 },
      { huruf: "B", teks: "Menelusuri bukti transaksi, mencocokkan dengan bank, dan melaporkan hasilnya secara transparan.", poin: 5 },
      { huruf: "C", teks: "Menutup selisih dengan uang pribadi agar tidak diketahui orang lain.", poin: 2 },
      { huruf: "D", teks: "Menunggu audit tahunan tanpa melakukan pengecekan.", poin: 3 },
      { huruf: "E", teks: "Menanyakan bendahara sebelumnya tanpa memeriksa bukti.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Menelusuri bukti transaksi dan melaporkan hasilnya secara transparan (B) paling tepat karena menjaga akuntabilitas. Menanyakan bendahara sebelumnya (E) tanpa bukti tidak cukup, menunggu audit (D) menunda, menutup dengan uang pribadi (C) menyembunyikan masalah, dan membiarkan selisih (A) melanggar integritas."
  },

  // ─── Soal 90 ───
  {
    id: 90, kategori: "TKP",
    teks: "Program lingkungan bersih di desa hanya diikuti warga RT tertentu sehingga RT lain tertinggal. Sebagai koordinator, sikap Anda adalah... (Neo Sosialisme)",
    pilihan: [
      { huruf: "A", teks: "Memfokuskan program pada RT yang sudah aktif agar hasilnya maksimal.", poin: 2 },
      { huruf: "B", teks: "Mengundang perwakilan RT lain untuk belajar praktik baik dan menyusun jadwal bergilir bersama.", poin: 5 },
      { huruf: "C", teks: "Menunggu RT lain meminta bantuan secara sukarela.", poin: 1 },
      { huruf: "D", teks: "Menyerahkan pengelolaan program kepada RT masing-masing tanpa koordinasi.", poin: 3 },
      { huruf: "E", teks: "Menambah alat kebersihan hanya di RT yang paling kotor.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 2, B = 5, C = 1, D = 3, E = 4<br>Mengundang perwakilan RT lain belajar praktik baik dan menyusun jadwal bergilir (B) paling tepat karena menyebarkan manfaat secara merata. Menambah alat hanya di satu RT (E) tidak merata, menyerahkan tanpa koordinasi (D) tidak terarah, memfokuskan yang sudah aktif (A) membiarkan yang tertinggal, dan menunggu diminta (C) pasif."
  },

  // ─── Soal 91 ───
  {
    id: 91, kategori: "TKP",
    teks: "Seorang pelanggan datang terlambat dan meminta layanan dipercepat dengan alasan mendesak, sementara antrean lain sudah menunggu lama. Sikap Anda adalah... (Profesionalisme)",
    pilihan: [
      { huruf: "A", teks: "Mendahulukan pelanggan tersebut tanpa memberi tahu yang lain.", poin: 1 },
      { huruf: "B", teks: "Menolak permintaan dengan tegas tanpa penjelasan.", poin: 2 },
      { huruf: "C", teks: "Menjelaskan secara ramah tentang antrean dan menawarkan alternatif seperti pendampingan pengisian formulir sambil menunggu.", poin: 5 },
      { huruf: "D", teks: "Menyuruh pelanggan kembali besok.", poin: 3 },
      { huruf: "E", teks: "Mengabaikan antrean dan tetap melayani sesuai urutan tanpa komunikasi.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 1, B = 2, C = 5, D = 3, E = 4<br>Menjelaskan antrean dengan ramah dan menawarkan bantuan pengisian formulir (C) paling tepat karena adil sekaligus responsif. Melayani urutan tanpa komunikasi (E) kurang empatik, menyuruh kembali (D) tidak membantu, menolak tanpa penjelasan (B) tidak sopan, dan mendahulukan tanpa pemberitahuan (A) tidak adil."
  },

  // ─── Soal 92 ───
  {
    id: 92, kategori: "TKP",
    teks: "Anda mengetahui rekan satu tim menggunakan data yang belum terverifikasi dalam presentasi kepada klien. Sikap Anda adalah... (Integritas)",
    pilihan: [
      { huruf: "A", teks: "Membiarkan karena presentasi sudah disiapkan matang.", poin: 1 },
      { huruf: "B", teks: "Mengingatkan rekan secara pribadi dan mengusulkan pengecekan data sebelum presentasi.", poin: 5 },
      { huruf: "C", teks: "Menegur rekan di depan klien agar segera dikoreksi.", poin: 2 },
      { huruf: "D", teks: "Melaporkan ke atasan tanpa berbicara kepada rekan terlebih dahulu.", poin: 3 },
      { huruf: "E", teks: "Mengganti data sendiri tanpa memberi tahu rekan.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Mengingatkan rekan secara pribadi dan mengusulkan pengecekan data (B) paling tepat karena menjaga akurasi sekaligus hubungan kerja. Mengganti data tanpa pemberitahuan (E) tidak transparan, melaporkan ke atasan (D) terlalu cepat, menegur di depan klien (C) tidak bijak, dan membiarkan (A) membahayakan kredibilitas."
  },

  // ─── Soal 93 ───
  {
    id: 93, kategori: "TKP",
    teks: "Di sekolah, seorang siswa baru tampak menyendiri dan belum memiliki teman. Sebagai ketua kelas, sikap Anda adalah... (Kepekaan Sosial)",
    pilihan: [
      { huruf: "A", teks: "Menunggu siswa tersebut bergabung dengan sendirinya.", poin: 1 },
      { huruf: "B", teks: "Mengajaknya berkenalan, memperkenalkan kepada teman lain, dan melibatkan dalam kegiatan kelas.", poin: 5 },
      { huruf: "C", teks: "Menunjuknya sebagai ketua kelompok tanpa persiapan.", poin: 2 },
      { huruf: "D", teks: "Menyarankan kepada guru agar siswa tersebut pindah kelas.", poin: 3 },
      { huruf: "E", teks: "Memberi tahu teman lain agar mendekatinya tanpa ikut terlibat.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Mengajak berkenalan, memperkenalkan, dan melibatkan siswa baru dalam kegiatan (B) paling tepat karena membantu adaptasi secara nyata. Hanya menyuruh teman mendekat (E) kurang langsung, menyarankan pindah kelas (D) menghindari masalah, menunjuk sebagai ketua kelompok (C) memberi beban, dan menunggu sendiri (A) pasif."
  },

  // ─── Soal 94 ───
  {
    id: 94, kategori: "TKP",
    teks: "Pimpinan meminta Anda menyampaikan hasil evaluasi yang kurang memuaskan kepada sebagian karyawan. Sikap yang paling tepat adalah... (Jejaring Kerja)",
    pilihan: [
      { huruf: "A", teks: "Menyampaikan secara langsung dengan bahasa yang menghakimi agar mereka segera berubah.", poin: 1 },
      { huruf: "B", teks: "Menyampaikan secara pribadi dengan menjelaskan data, mendengarkan tanggapan, dan menawarkan dukungan perbaikan.", poin: 5 },
      { huruf: "C", teks: "Mengirimkan hasil evaluasi lewat pesan singkat tanpa penjelasan.", poin: 2 },
      { huruf: "D", teks: "Menyerahkan penyampaian kepada atasan lain.", poin: 3 },
      { huruf: "E", teks: "Menunda penyampaian sampai ada kesempatan baik.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Menyampaikan secara pribadi dengan data, mendengarkan tanggapan, dan menawarkan dukungan (B) paling tepat karena profesional dan empatis. Menunda (E) kurang bertanggung jawab, menyerahkan ke atasan lain (D) melempar tugas, mengirim pesan singkat (C) tidak manusiawi, dan bahasa menghakimi (A) merusak hubungan."
  },

  // ─── Soal 95 ───
  {
    id: 95, kategori: "TKP",
    teks: "Saat kegiatan bakti sosial, Anda melihat sebagian panitia membiarkan bantuan menumpuk karena belum ada pembagian tugas. Sikap Anda adalah... (Neo Sosialisme)",
    pilihan: [
      { huruf: "A", teks: "Membiarkan karena bukan bagian tugas Anda.", poin: 1 },
      { huruf: "B", teks: "Mengajak panitia berkoordinasi segera membagi tugas dan memastikan bantuan tersalurkan.", poin: 5 },
      { huruf: "C", teks: "Mengambil alih seluruh pembagian bantuan sendirian.", poin: 2 },
      { huruf: "D", teks: "Menunggu koordinator memberikan arahan.", poin: 3 },
      { huruf: "E", teks: "Memotret kondisi tersebut untuk laporan tanpa bertindak.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Mengajak koordinasi dan memastikan bantuan tersalurkan (B) paling tepat karena menyelesaikan hambatan bersama. Memotret tanpa tindakan (E) tidak membantu, menunggu arahan (D) membuang waktu, mengambil alih sendiri (C) tidak berkelanjutan, dan membiarkan (A) mengabaikan tujuan kegiatan."
  },

  // ─── Soal 96 ───
  {
    id: 96, kategori: "TKP",
    teks: "Anda diberi kepercayaan mengelola kas kecil organisasi. Teman dekat meminta pinjaman tanpa prosedur dan berjanji mengembalikan segera. Sikap Anda adalah... (Integritas)",
    pilihan: [
      { huruf: "A", teks: "Mengabaikan prosedur karena sudah janji akan dikembalikan.", poin: 2 },
      { huruf: "B", teks: "Menjelaskan ketentuan pinjaman dengan ramah dan mengarahkan pada prosedur resmi yang berlaku.", poin: 5 },
      { huruf: "C", teks: "Meminjamkan uang diam-diam agar tidak diketahui pengurus lain.", poin: 1 },
      { huruf: "D", teks: "Menolak dengan kasar tanpa penjelasan.", poin: 3 },
      { huruf: "E", teks: "Menyerahkan keputusan kepada bendahara lain.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 2, B = 5, C = 1, D = 3, E = 4<br>Menjelaskan ketentuan dan mengarahkan ke prosedur resmi (B) paling tepat karena menjaga amanah tanpa merusak hubungan. Menyerahkan ke bendahara lain (E) melempar tanggung jawab, menolak kasar (D) tidak empatis, meminjamkan diam-diam (C) melanggar integritas, dan mengabaikan prosedur (A) berisiko."
  },

  // ─── Soal 97 ───
  {
    id: 97, kategori: "TKP",
    teks: "Dua anggota tim memiliki gaya kerja bertolak belakang sehingga sering terjadi salah paham. Sebagai pemimpin, sikap Anda adalah... (Jejaring Kerja)",
    pilihan: [
      { huruf: "A", teks: "Memisahkan mereka ke dalam tugas yang tidak saling berhubungan selamanya.", poin: 2 },
      { huruf: "B", teks: "Memfasilitasi diskusi untuk memahami perbedaan gaya kerja dan menyepakati cara kolaborasi yang saling mendukung.", poin: 5 },
      { huruf: "C", teks: "Memihak pada anggota yang lebih lama bergabung.", poin: 1 },
      { huruf: "D", teks: "Menunggu keduanya mencapai kesepakatan tanpa bantuan.", poin: 3 },
      { huruf: "E", teks: "Menetapkan aturan kerja sepihak tanpa masukan mereka.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 2, B = 5, C = 1, D = 3, E = 4<br>Memfasilitasi diskusi dan menyepakati cara kolaborasi (B) paling tepat karena mengatasi akar salah paham. Menetapkan aturan sepihak (E) kurang partisipatif, menunggu tanpa bantuan (D) pasif, memisahkan selamanya (A) menghindari masalah, dan memihak (C) memperparah ketegangan."
  },

  // ─── Soal 98 ───
  {
    id: 98, kategori: "TKP",
    teks: "Anda mendengar isu bahwa kegiatan organisasi akan dibatalkan karena kendala dana, tetapi belum ada pengumuman resmi. Sikap Anda adalah... (Profesionalisme)",
    pilihan: [
      { huruf: "A", teks: "Menyebarkan isu tersebut kepada anggota agar mereka siap.", poin: 1 },
      { huruf: "B", teks: "Mengabaikan isu karena tidak ada kabar resmi.", poin: 2 },
      { huruf: "C", teks: "Mengklarifikasi ke pengurus lalu menyampaikan informasi yang sudah dapat dipertanggungjawabkan.", poin: 5 },
      { huruf: "D", teks: "Menyampaikan isu hanya kepada teman dekat.", poin: 3 },
      { huruf: "E", teks: "Menunggu pengumuman resmi tanpa melakukan klarifikasi.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 1, B = 2, C = 5, D = 3, E = 4<br>Mengklarifikasi ke pengurus lalu menyampaikan informasi yang dapat dipertanggungjawabkan (C) paling tepat karena mencegah hoaks. Menunggu tanpa klarifikasi (E) kurang proaktif, menyampaikan ke teman dekat (D) tetap menyebarkan isu, mengabaikan (B) tidak bijak, dan menyebarkan ke anggota (A) dapat menimbulkan kepanikan."
  },

  // ─── Soal 99 ───
  {
    id: 99, kategori: "TKP",
    teks: "Seorang warga menolak mengikuti program vaksinasi karena takut efek samping. Sebagai petugas kesehatan lingkungan, sikap Anda adalah... (Kepekaan Sosial)",
    pilihan: [
      { huruf: "A", teks: "Memaksa warga mengikuti vaksinasi demi target program.", poin: 1 },
      { huruf: "B", teks: "Mendengarkan kekhawatirannya, menjelaskan informasi dari sumber resmi, dan menganjurkan konsultasi ke fasilitas kesehatan.", poin: 5 },
      { huruf: "C", teks: "Menyuruh warga pulang tanpa penjelasan.", poin: 2 },
      { huruf: "D", teks: "Mencatat penolakan tanpa tindak lanjut.", poin: 3 },
      { huruf: "E", teks: "Meyakinkan dengan janji bahwa tidak ada efek samping sama sekali.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Mendengarkan kekhawatiran, menjelaskan dari sumber resmi, dan menganjurkan konsultasi (B) paling tepat karena empatis sekaligus berbasis informasi. Menjanjikan tanpa efek samping (E) tidak jujur, hanya mencatat (D) tidak menyelesaikan, menyuruh pulang (C) tidak membantu, dan memaksa (A) melanggar otonomi."
  },

  // ─── Soal 100 ───
  {
    id: 100, kategori: "TKP",
    teks: "Kegiatan Pengabdian Masyarakat hanya terfokus pada satu dusun karena akses yang lebih mudah. Anda sebagai koordinator ingin hasilnya dirasakan lebih merata. Sikap Anda adalah... (Neo Sosialisme)",
    pilihan: [
      { huruf: "A", teks: "Meneruskan fokus pada dusun yang mudah dijangkau agar kegiatan sukses.", poin: 2 },
      { huruf: "B", teks: "Menyusun jadwal kunjungan bergilir dan melibatkan kader dari dusun lain sebagai mitra lokal.", poin: 5 },
      { huruf: "C", teks: "Menunggu dusun lain mengajukan permintaan.", poin: 1 },
      { huruf: "D", teks: "Menyerahkan seluruh kegiatan kepada kader dusun lain tanpa pendampingan.", poin: 3 },
      { huruf: "E", teks: "Menambah kegiatan di dusun yang sama agar dampaknya lebih besar.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 2, B = 5, C = 1, D = 3, E = 4<br>Menyusun kunjungan bergilir dan melibatkan kader lokal (B) paling tepat karena memperluas jangkauan secara berkelanjutan. Menambah kegiatan di dusun yang sama (E) memperlebar ketimpangan, menyerahkan tanpa pendampingan (D) tidak terarah, menunggu permintaan (C) pasif, dan tetap fokus pada yang mudah (A) mengabaikan dusun lain."
  },

  // ─── Soal 101 ───
  {
    id: 101, kategori: "TKP",
    teks: "Anda menjadi penanggung jawab acara dan baru mengetahui bahwa venue yang dipesan ternyata kapasitasnya lebih kecil dari jumlah peserta. Sikap Anda adalah... (Profesionalisme)",
    pilihan: [
      { huruf: "A", teks: "Membiarkan peserta berdesakan agar acara tetap tepat waktu.", poin: 1 },
      { huruf: "B", teks: "Mengumumkan pembatalan tanpa alternatif.", poin: 2 },
      { huruf: "C", teks: "Mencari opsi venue alternatif atau mengatur sistem sesi bergilir dan segera menginformasikan peserta.", poin: 5 },
      { huruf: "D", teks: "Menunggu peserta datang lalu memutuskan di tempat.", poin: 3 },
      { huruf: "E", teks: "Menyalahkan pihak venue di depan peserta.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 1, B = 2, C = 5, D = 3, E = 4<br>Mencari venue alternatif atau mengatur sesi bergilir lalu menginformasikan peserta (C) paling tepat karena mencari solusi nyata. Menyalahkan venue (E) tidak produktif, menunggu di tempat (D) berisiko kacau, membatalkan tanpa alternatif (B) merugikan, dan membiarkan berdesakan (A) membahayakan."
  },

  // ─── Soal 102 ───
  {
    id: 102, kategori: "TKP",
    teks: "Rekan kerja meminta Anda membantu menyelesaikan tugasnya yang sebenarnya menjadi tanggung jawabnya, sementara Anda sendiri memiliki target yang ketat. Sikap Anda adalah... (Jejaring Kerja)",
    pilihan: [
      { huruf: "A", teks: "Mengambil alih tugasnya agar ia tidak mendapat teguran.", poin: 2 },
      { huruf: "B", teks: "Mengabaikan permintaannya tanpa penjelasan.", poin: 1 },
      { huruf: "C", teks: "Mendengarkan kendalanya, lalu menawarkan bantuan terbatas sambil mengingatkan ia tetap bertanggung jawab atas tugasnya.", poin: 5 },
      { huruf: "D", teks: "Menyuruhnya menyelesaikan sendiri tanpa mendengarkan alasan.", poin: 3 },
      { huruf: "E", teks: "Menyerahkan kendala tersebut ke atasan tanpa komunikasi.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 2, B = 1, C = 5, D = 3, E = 4<br>Mendengarkan kendala, membantu secara terbatas, dan mengingatkan tanggung jawab (C) paling seimbang. Menyerahkan ke atasan (E) tanpa komunikasi kurang tepat, menyuruh tanpa mendengar (D) kaku, mengambil alih (A) membatalkan akuntabilitas, dan mengabaikan (B) tidak mendukung."
  },

  // ─── Soal 103 ───
  {
    id: 103, kategori: "TKP",
    teks: "Di media sosial organisasi, seorang anggota menulis komentar yang menyinggung pihak lain. Sebagai admin, sikap Anda adalah... (Integritas)",
    pilihan: [
      { huruf: "A", teks: "Membiarkan komentar karena kebebasan berpendapat.", poin: 2 },
      { huruf: "B", teks: "Menghapus komentar tanpa pemberitahuan dan memblokir akun yang bersangkutan.", poin: 3 },
      { huruf: "C", teks: "Menghubungi anggota tersebut secara pribadi, menjelaskan dampak komentarnya, dan meminta revisi sesuai etika organisasi.", poin: 5 },
      { huruf: "D", teks: "Membalas komentar tersebut dengan sindiran di kolom yang sama.", poin: 1 },
      { huruf: "E", teks: "Menunggu pihak yang tersinggung mengadu.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 2, B = 3, C = 5, D = 1, E = 4<br>Menghubungi secara pribadi, menjelaskan dampak, dan meminta revisi (C) paling tepat karena menjaga etika sekaligus hubungan. Menunggu aduan (E) pasif, menghapus dan memblokir langsung (B) terlalu keras, membiarkan (A) merusak citra, dan membalas dengan sindiran (D) memperparah konflik."
  },

  // ─── Soal 104 ───
  {
    id: 104, kategori: "TKP",
    teks: "Anda melihat tetangga kesulitan memperbaiki atap rumahnya yang bocor menjelang musim hujan. Sikap yang paling tepat adalah... (Kepekaan Sosial)",
    pilihan: [
      { huruf: "A", teks: "Menunggu tetangga meminta bantuan.", poin: 1 },
      { huruf: "B", teks: "Menawarkan bantuan tenaga atau menghubungi tukang yang terpercaya dan mengoordinasikan warga sekitar.", poin: 5 },
      { huruf: "C", teks: "Memberi satu ember air tanpa menangani sumber bocornya.", poin: 2 },
      { huruf: "D", teks: "Menyarankan agar tetangga pindah sementara tanpa solusi perbaikan.", poin: 3 },
      { huruf: "E", teks: "Mengabaikan karena bukan tanggung jawab Anda.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Menawarkan tenaga, menghubungi tukang, dan mengoordinasikan warga (B) paling tepat karena menangani akar masalah. Mengabaikan (E) kurang peduli, menyarankan pindah saja (D) tidak menyelesaikan, memberi ember air (C) hanya sementara, dan menunggu diminta (A) pasif."
  },

  // ─── Soal 105 ───
  {
    id: 105, kategori: "TKP",
    teks: "Program pemberdayaan ekonomi warga hanya menjangkau kelompok yang sudah aktif berwirausaha. Anda ingin jangkauan lebih inklusif. Sikap Anda adalah... (Neo Sosialisme)",
    pilihan: [
      { huruf: "A", teks: "Menambah pelatihan lanjutan bagi kelompok yang sudah aktif.", poin: 2 },
      { huruf: "B", teks: "Menyusun pendampingan bagi warga belum berwirausaha, termasuk kelompok rentan, dengan melibatkan pendamping dari kelompok aktif.", poin: 5 },
      { huruf: "C", teks: "Menunggu warga lain mendaftar sendiri.", poin: 1 },
      { huruf: "D", teks: "Membagikan bantuan secara acak tanpa pendampingan.", poin: 3 },
      { huruf: "E", teks: "Menyerahkan program sepenuhnya kepada kelompok aktif.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 2, B = 5, C = 1, D = 3, E = 4<br>Menyusun pendampingan bagi warga belum berwirausaha dengan melibatkan kelompok aktif (B) paling tepat karena memperluas manfaat secara berkelanjutan. Menyerahkan program sepenuhnya (E) mengabaikan inklusi, membagi bantuan acak (D) tanpa arah, menunggu pendaftaran (C) pasif, dan menambah pelatihan bagi yang sudah aktif (A) memperlebar ketimpangan."
  },

  // ─── Soal 106 ───
  {
    id: 106, kategori: "TKP",
    teks: "Anda diminta memberi masukan terhadap rancangan kebijakan yang masih berupa draf. Anda menemukan satu pasal yang berpotensi merugikan kelompok kecil. Sikap Anda adalah... (Profesionalisme)",
    pilihan: [
      { huruf: "A", teks: "Tidak menyampaikan masukan karena kebijakan masih berupa draf.", poin: 2 },
      { huruf: "B", teks: "Menyampaikan masukan tertulis disertai data dan usulan alternatif rumusan pasal tersebut.", poin: 5 },
      { huruf: "C", teks: "Menyampaikan kritik tanpa data kepada rekan sejawat.", poin: 3 },
      { huruf: "D", teks: "Menunggu draf menjadi final agar tidak dianggap mengganggu.", poin: 1 },
      { huruf: "E", teks: "Mengubah pasal tersebut sendiri tanpa koordinasi.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 2, B = 5, C = 3, D = 1, E = 4<br>Menyampaikan masukan tertulis disertai data dan alternatif rumusan (B) paling tepat karena memperbaiki draf secara konstruktif. Mengubah sendiri (E) tanpa koordinasi tidak prosedural, kritik tanpa data (C) kurang kuat, tidak menyampaikan (A) dan menunggu final (D) menyia-nyiakan kesempatan perbaikan."
  },

  // ─── Soal 107 ───
  {
    id: 107, kategori: "TKP",
    teks: "Seorang anggota tim baru saja mengalami kegagalan dalam tugasnya dan terlihat menurun semangatnya. Sebagai pemimpin, sikap Anda adalah... (Jejaring Kerja)",
    pilihan: [
      { huruf: "A", teks: "Menyalahkan anggota tersebut agar ia lebih berhati-hati.", poin: 1 },
      { huruf: "B", teks: "Mendampinginya membedah penyebab kegagalan, mengapresiasi usahanya, dan menyusun langkah perbaikan bersama.", poin: 5 },
      { huruf: "C", teks: "Menggantinya dengan anggota lain segera.", poin: 2 },
      { huruf: "D", teks: "Memberi tahu tim bahwa kegagalan itu bukan tanggung jawab bersama.", poin: 3 },
      { huruf: "E", teks: "Menunggu ia pulih dengan sendirinya.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Mendampingi membedah penyebab, mengapresiasi usaha, dan menyusun perbaikan bersama (B) paling tepat karena memulihkan semangat sekaligus kinerja. Menunggu pulih sendiri (E) pasif, melempar tanggung jawab ke tim (D) tidak mendukung, mengganti anggota (C) berlebihan, dan menyalahkan (A) memperburuk kondisi."
  },

  // ─── Soal 108 ───
  {
    id: 108, kategori: "TKP",
    teks: "Saat Natal, sekolah menggelar bazaar yang menampilkan produk UMKM lokal dari berbagai daerah. Anda sebagai panitia ingin kegiatan ini bermanfaat luas. Sikap Anda adalah... (Neo Sosialisme)",
    pilihan: [
      { huruf: "A", teks: "Menjual produk hanya dari daerah asal panitia.", poin: 1 },
      { huruf: "B", teks: "Mengundang UMKM dari berbagai daerah dan memastikan warga sekitar mendapat informasi serta kesempatan membeli.", poin: 5 },
      { huruf: "C", teks: "Mengundang UMKM dari berbagai daerah tanpa memberi tahu warga.", poin: 3 },
      { huruf: "D", teks: "Membatasi penjualan hanya untuk warga sekolah.", poin: 2 },
      { huruf: "E", teks: "Fokus pada UMKM dengan produk paling laris saja.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 3, D = 2, E = 4<br>Mengundang UMKM beragam daerah dan menyebarkan informasi ke warga (B) paling tepat karena memperluas manfaat ekonomi. Fokus pada produk laris (E) mengabaikan yang lain, membatasi pembeli (D) mengurangi dampak, mengundang tanpa informasi (C) kurang optimal, dan hanya dari daerah asal (A) tidak inklusif."
  },

  // ─── Soal 109 ───
  {
    id: 109, kategori: "TKP",
    teks: "Anda mendapat kepercayaan menyimpan kunci ruang arsip. Seorang rekan meminta masuk di luar jam kerja tanpa surat izin. Sikap Anda adalah... (Integritas)",
    pilihan: [
      { huruf: "A", teks: "Membuka pintu karena rekan tersebut dipercaya.", poin: 2 },
      { huruf: "B", teks: "Menolak dengan marah tanpa penjelasan.", poin: 3 },
      { huruf: "C", teks: "Menjelaskan ketentuan akses arsip dan mengarahkan rekan mengajukan izin resmi sesuai prosedur.", poin: 5 },
      { huruf: "D", teks: "Membuka pintu dan menemani tanpa mencatat.", poin: 1 },
      { huruf: "E", teks: "Menyerahkan kunci kepada rekan tersebut tanpa syarat.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "A = 2, B = 3, C = 5, D = 1, E = 4<br>Menjelaskan ketentuan akses dan mengarahkan ke izin resmi (C) paling tepat karena menjaga amanah arsip. Menyerahkan kunci tanpa syarat (E) melanggar prosedur, menolak marah (B) tidak profesional, membuka tanpa catatan (D) tidak akuntabel, dan membuka karena dipercaya (A) mengabaikan aturan."
  },

  // ─── Soal 110 ───
  {
    id: 110, kategori: "TKP",
    teks: "Sebuah posko bencana menerima bantuan makanan lebih dari kapasitas penyimpanan. Anda sebagai koordinator logistik harus bertindak. Sikap Anda adalah... (Profesionalisme)",
    pilihan: [
      { huruf: "A", teks: "Membiarkan bantuan menumpuk di luar ruangan.", poin: 1 },
      { huruf: "B", teks: "Mendistribusikan sebagian bantuan kepada posko lain yang kekurangan setelah mendata kebutuhan dan kapasitas penyimpanan.", poin: 5 },
      { huruf: "C", teks: "Menolak bantuan yang datang berikutnya tanpa alasan.", poin: 2 },
      { huruf: "D", teks: "Memprioritaskan bantuan yang paling mudah disimpan saja.", poin: 3 },
      { huruf: "E", teks: "Menunggu instruksi dari pusat tanpa mengelola stok.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "A = 1, B = 5, C = 2, D = 3, E = 4<br>Mendata kebutuhan dan kapasitas lalu mendistribusikan ke posko lain yang kekurangan (B) paling tepat karena mengelola sumber daya secara efektif. Menunggu instruksi tanpa mengelola stok (E) pasif, memprioritaskan yang mudah disimpan (D) tidak adil, menolak bantuan (C) merugikan, dan membiarkan menumpuk (A) berisiko merusak bantuan."
  }

];

// ════════════════════════════════════════════
// FUNGSI SEED KE DATABASE
// ════════════════════════════════════════════
async function seedSoalPaket6() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Hapus data lama untuk tryout_id = 6
    await client.query(`DELETE FROM pilihan_jawaban WHERE soal_id IN (SELECT id FROM soal WHERE tryout_id = 6)`);
    await client.query(`DELETE FROM soal WHERE tryout_id = 6`);

    for (const soal of soalData) {
      const result = await client.query(
        `INSERT INTO soal (tryout_id, nomor_soal, kategori, teks, kunci, pembahasan)
         VALUES (6, $1, $2, $3, $4, $5)
         RETURNING id`,
        [soal.id, soal.kategori, soal.teks, soal.kunci, soal.pembahasan]
      );
      const soalId = result.rows[0].id;

      for (const p of soal.pilihan) {
        await client.query(
          `INSERT INTO pilihan_jawaban (soal_id, huruf, teks, poin)
           VALUES ($1, $2, $3, $4)`,
          [soalId, p.huruf, p.teks, p.poin || null]
        );
      }
    }

    await client.query('COMMIT');
    console.log('Seed soal Paket 6 berhasil: ' + soalData.length + ' soal');

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Gagal seed soal Paket 6:', err.message);
    throw err;
  } finally {
    client.release();
    pool.end();
  }
}

seedSoalPaket6().catch(() => process.exit(1));
