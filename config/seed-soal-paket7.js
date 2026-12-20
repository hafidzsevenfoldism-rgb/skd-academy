require('dotenv').config({ path: require('path').join(__dirname, '..', 'backend', '.env') });
const pool = require('./db');

/*
  ══════════════════════════════════════════════════════════
  TEMPLATE SOAL TRY OUT SKD PAKET 7
  Isi manual: teks, pilihan[], kunci, pembahasan

  STATUS PENGISIAN:
    TWK (1-30)  = SUDAH TERISI, 30 soal HOTS sesuai KepmenPANRB No. 674/2026
    TIU (31-55)= SUDAH TERISI, 25 soal penalaran verbal, silogisme/analitis, deret angka,
                 perbandingan kuantitatif, kesamaan hasil, dan kecukupan data
    TIU (56-65)= SUDAH TERISI, 10 soal figural bergambar
    TKP (66-110)= SUDAH TERISI, 45 soal HOTS (6 aspek kisi-kisi karakteristik pribadi)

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
    teks: "Carilah gambar yang sesuai untuk melengkapi gambar berikut!<br><br> <img src='gambarsoal/tryout7/56.jpeg'></img>"
    pembahasan: "<img src='gambarpembahasan/tryout7/56.jpeg'></img>"
    (letakkan file gambar di frontend/gambarsoal/tryout7/ dan frontend/gambarpembahasan/tryout7/)

  Catatan TKP: setiap pilihan WAJIB punya poin (1-5). Kunci berisi huruf
  pilihan dengan poin tertinggi. Tulis di pembahasan urutan poin, misal:
    pembahasan: "Jenis: Pelayanan Publik<br>A = 3, B = 2, C = 5, D = 1, E = 4<br>Penjelasan..."

  Field jenis (khusus TKP) berisi aspek kisi-kisi: Pelayanan Publik, Jejaring
  Kerja, Sosial Budaya, Adaptasi TIK, Profesionalisme, Anti Radikalisme.
  Nilainya tidak disimpan ke kolom database (tabel soal belum punya kolom
  jenis), tetapi aspek yang sama tercetak di awal pembahasan sehingga tetap
  terbaca pada halaman pembahasan.

  Semua soal (1-110) sudah terisi. Seed tetap memeriksa kelengkapan lewat
  validasiSoal dan akan dibatalkan bila masih ada soal yang belum lengkap
  (lihat fungsi validasiSoal di bagian bawah).

  Cara menjalankan setelah semua soal diisi:
    node config/seed-soal-paket7.js
  (Data lama tryout_id = 7 akan otomatis dihapus lalu diganti yang baru)
  ══════════════════════════════════════════════════════════
*/

const soalData = [
  // ════════════════════════════════════════════
  // TWK — SOAL 1-30
  // Kisi-kisi: KepmenPANRB No. 674 Tahun 2026
  //   1-6   Nasionalisme
  //   7-12  Integritas
  //   13-18 Bela Negara
  //   19-24 Empat Konsensus Kebangsaan (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika)
  //   25-30 Bahasa Indonesia
  // Tingkat kesulitan: seluruh soal HOTS (stimulus kasus/analisis), kunci disebar merata 6 per huruf.
  // ════════════════════════════════════════════

  // ─── Soal 1 · Nasionalisme ───
  {
    id: 1, kategori: "TWK",
    teks: "Dalam diskusi kelas, Dina berpendapat, “Kalau kita benar-benar nasionalis, kita harus menolak semua produk asing, termasuk mesin yang belum bisa dibuat di dalam negeri.” Rina menanggapi bahwa pendapat Dina perlu ditinjau ulang.<br><br>Penilaian yang paling tepat atas pendapat Dina adalah...",
    pilihan: [
      { huruf: "A", teks: "Tepat, karena setiap produk asing pasti merugikan produsen dalam negeri." },
      { huruf: "B", teks: "Tepat, karena cinta tanah air harus ditunjukkan secara total tanpa pengecualian." },
      { huruf: "C", teks: "Kurang tepat, karena nasionalisme diwujudkan dengan mengutamakan produk dalam negeri sambil tetap membuka diri terhadap kerja sama dan teknologi dari luar." },
      { huruf: "D", teks: "Kurang tepat, karena pilihan konsumsi sama sekali tidak berkaitan dengan sikap nasionalisme." },
      { huruf: "E", teks: "Kurang tepat, karena Indonesia wajib mengimpor seluruh kebutuhan mesin dari luar negeri." },
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Nasionalisme bersifat terbuka dan membangun: mengutamakan kemampuan bangsa sendiri, tetapi tidak menutup diri dari kerja sama dan alih teknologi yang belum dimiliki. Menolak seluruh produk asing adalah sikap chauvinistik yang justru menghambat kemajuan.<br><br>A salah karena tidak semua produk asing merugikan produsen lokal.<br>B salah karena nasionalisme tidak menuntut penolakan total; itu chauvinisme.<br>D salah karena pilihan konsumsi tetap bisa mencerminkan keberpihakan pada produk dalam negeri.<br>E salah karena Indonesia tidak diwajibkan mengimpor semuanya; yang tepat adalah terbuka secara selektif."
  },

  // ─── Soal 2 · Nasionalisme ───
  {
    id: 2, kategori: "TWK",
    teks: "Menjelang pemilihan kepala daerah, beredar pesan berantai yang mengatasnamakan Komisi Pemilihan Umum setempat. Pesan itu menyebut jadwal pemungutan suara akan digeser dan meminta warga tidak datang ke tempat pemungutan suara. Pesan tersebut sudah diteruskan ke beberapa grup warga.<br><br>Sikap yang paling tepat ditunjukkan warga yang menerima pesan itu adalah...",
    pilihan: [
      { huruf: "A", teks: "Meneruskan pesan ke lebih banyak grup agar warga tidak salah datang." },
      { huruf: "B", teks: "Memeriksa informasi ke kanal resmi penyelenggara pemilu, lalu meluruskan pesan itu di grup warga." },
      { huruf: "C", teks: "Mengabaikan pesan karena urusan pemilu hanya tanggung jawab penyelenggara." },
      { huruf: "D", teks: "Meyakini pesan itu benar karena mengatasnamakan lembaga resmi." },
      { huruf: "E", teks: "Menghapus akun pengirim pesan tanpa memeriksa isi pesannya." },
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Kesadaran berbangsa dan bernegara salah satunya tampak dari taat pada mekanisme resmi negara dan tidak menyebarkan informasi yang belum terverifikasi. Langkah yang tepat adalah tabayun ke kanal resmi (KPU/Bawaslu) lalu meluruskan informasi di lingkungan terdekat.<br><br>A salah karena justru memperluas disinformasi dan berpotensi mengacaukan jalannya pemilu.<br>C salah karena sikap pasif membiarkan kebohongan menyebar.<br>D salah karena nama lembaga bukan jaminan kebenaran; pesan bisa dipalsukan.<br>E salah karena tindakan sepihak tanpa verifikasi tidak menyelesaikan akar masalah."
  },

  // ─── Soal 3 · Nasionalisme ───
  {
    id: 3, kategori: "TWK",
    teks: "Pemerintah Kota X mewajibkan papan nama toko dan bangunan publik menggunakan bahasa Indonesia, sedangkan bahasa asing hanya boleh menyertai. Sebagian pelaku usaha keberatan karena merasa nama berbahasa asing lebih “bergengsi”.<br><br>Penilaian yang paling tepat atas kebijakan tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Tepat, karena bahasa Indonesia wajib digunakan untuk nama bangunan dan lembaga di ruang publik, sedangkan bahasa asing dapat digunakan sebagai pendamping." },
      { huruf: "B", teks: "Tepat, karena bahasa asing sama sekali dilarang digunakan di ruang publik." },
      { huruf: "C", teks: "Tidak tepat, karena kewajiban berbahasa Indonesia hanya berlaku untuk dokumen resmi negara." },
      { huruf: "D", teks: "Tidak tepat, karena penamaan usaha merupakan hak mutlak pemilik usaha tanpa batasan." },
      { huruf: "E", teks: "Tidak tepat, karena bahasa asing lebih dibutuhkan untuk menarik wisatawan." },
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Kebijakan itu sejalan dengan UU No. 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan yang mewajibkan bahasa Indonesia untuk nama bangunan atau gedung, jalan, perkantoran, kompleks perdagangan, lembaga usaha, dan lembaga pendidikan. Bahasa asing tetap boleh menyertai, sehingga kebijakan ini menjaga identitas nasional tanpa menutup akses internasional.<br><br>B salah karena bahasa asing masih diperbolehkan sebagai pendamping.<br>C salah karena kewajiban itu juga berlaku di ruang publik, bukan hanya dokumen resmi.<br>D salah karena kebebasan berusaha dibatasi oleh kewajiban berbahasa Indonesia di ruang publik.<br>E salah karena kepentingan wisatawan dapat dipenuhi dengan papan dua bahasa, bukan dengan mengesampingkan bahasa Indonesia."
  },

  // ─── Soal 4 · Nasionalisme ───
  {
    id: 4, kategori: "TWK",
    teks: "Di sebuah SMA, sekelompok siswa membuat akun media sosial yang menirukan logat dan gaya bicara siswa dari daerah lain sebagai bahan lelucon. Konten itu ditonton ribuan orang dan beberapa siswa dari daerah tersebut merasa dipermalukan. Guru wali kelas meminta pendapatmu sebagai ketua kelas.<br><br>Tindakan yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Membuat konten serupa tentang daerah asal siswa pembuat akun agar mereka merasakan akibatnya." },
      { huruf: "B", teks: "Melaporkan siswa pembuat akun kepada polisi tanpa lebih dahulu menempuh pembinaan sekolah." },
      { huruf: "C", teks: "Mengeluarkan semua siswa pembuat akun dari kelas." },
      { huruf: "D", teks: "Membiarkan karena kebebasan berekspresi dilindungi undang-undang." },
      { huruf: "E", teks: "Meminta pemilik akun menghentikan dan menghapus konten, lalu mengajak seluruh siswa berdiskusi tentang penghargaan terhadap keberagaman." },
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Penghargaan terhadap keberagaman menuntut sikap menghentikan tindakan yang merendahkan kelompok lain sekaligus memberi pemahaman, bukan sekadar menghukum. Kombinasi penghentian konten dan diskusi sekolah adalah tindakan yang proporsional dan mendidik.<br><br>D salah karena kebebasan berekspresi tidak mencakup ujaran yang merendahkan martabat orang lain.<br>A salah karena membalas dengan cara serupa justru memperpanjang permusuhan.<br>B salah karena berat dan melewatkan upaya pembinaan yang tersedia di sekolah.<br>C salah karena sanksi dikeluarkan tanpa mengukur peran masing-masing siswa dan tanpa edukasi."
  },

  // ─── Soal 5 · Nasionalisme ───
  {
    id: 5, kategori: "TWK",
    teks: "Di sebuah RW, warga terpecah karena berbeda pilihan dalam pemilihan kepala daerah. Pertemuan warga berlangsung tegang, padahal agenda pertemuan adalah persiapan kerja bakti menghadapi musim hujan. Ketua RW meminta masukanku.<br><br>Prinsip yang paling tepat dijadikan dasar masukan tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Keputusan kerja bakti diserahkan sepenuhnya kepada ketua RW tanpa musyawarah agar cepat selesai." },
      { huruf: "B", teks: "Warga cukup diminta tidak membicarakan politik di pertemuan warga dan tidak boleh menyampaikan perbedaan pendapat." },
      { huruf: "C", teks: "Kerja bakti ditunda sampai perbedaan pilihan politik selesai dibicarakan di tingkat kelurahan." },
      { huruf: "D", teks: "Kerja bakti tetap dilaksanakan dengan mengutamakan kesiapan menghadapi musim hujan, sementara perbedaan pilihan politik tetap dihormati sebagai hak setiap warga." },
      { huruf: "E", teks: "Warga yang berbeda pilihan tidak perlu dilibatkan dalam kepanitiaan kerja bakti agar situasi kondusif." },
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Komitmen menjaga persatuan diwujudkan dengan mendahulukan kepentingan bersama (kesiapan menghadapi musim hujan) tanpa menghapus hak warga atas perbedaan pilihan. Persatuan tidak berarti menyeragamkan pendapat.<br><br>C salah karena menunda kepentingan bersama demi konflik politik justru merugikan warga.<br>E salah karena memisahkan warga berdasarkan pilihan politik memperdalam perpecahan.<br>A salah karena mengabaikan musyawarah dan partisipasi warga.<br>B salah karena membungkam perbedaan pendapat bertentangan dengan semangat musyawarah dan hak berpendapat."
  },

  // ─── Soal 6 · Nasionalisme ───
  {
    id: 6, kategori: "TWK",
    teks: "Seorang mahasiswa asal Indonesia yang kuliah di luar negeri diminta menjelaskan identitas bangsanya. Temannya bertanya, “Kamu berasal dari pulau mana? Bukankah pulau-pulau di Indonesia tidak saling terhubung dan penduduknya berbeda-beda?”<br><br>Jawaban yang paling tepat untuk menunjukkan kesadaran berbangsa dan bernegara adalah...",
    pilihan: [
      { huruf: "A", teks: "Ia menegaskan bahwa dirinya terutama bagian dari suku daerah asalnya, bukan bagian dari bangsa Indonesia." },
      { huruf: "B", teks: "Ia menjelaskan bahwa keberagaman itu disatukan oleh tanah air, bahasa Indonesia, dan Pancasila sebagai dasar negara." },
      { huruf: "C", teks: "Ia menyebutkan jumlah pulau dan jumlah penduduk Indonesia tanpa menjelaskan kaitannya dengan persatuan." },
      { huruf: "D", teks: "Ia menyangkal adanya perbedaan dengan mengatakan semua budaya di Indonesia sama." },
      { huruf: "E", teks: "Ia mengutip teks proklamasi tanpa menjelaskan makna persatuan di dalamnya." },
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Kesadaran berbangsa dan bernegara berarti memahami bahwa keberagaman suku, bahasa, dan budaya disatukan oleh kesamaan tanah air, bahasa Indonesia (Sumpah Pemuda 1928), dan Pancasila sebagai dasar negara.<br><br>A salah karena mendahulukan identitas suku di atas identitas kebangsaan justru melemahkan persatuan.<br>C salah karena data tanpa penjelasan tidak menjawab pertanyaan tentang dasar persatuan.<br>D salah karena penyangkalan keberagaman bertentangan dengan kenyataan dan Bhinneka Tunggal Ika.<br>E salah karena kutipan tanpa penjelasan tidak menunjukkan pemahaman."
  },

  // ─── Soal 7 · Integritas ───
  {
    id: 7, kategori: "TWK",
    teks: "Seorang pegawai bagian pengadaan barang di sebuah instansi ditawari imbalan oleh pemasok agar kegiatan pengadaan lolos verifikasi meskipun jumlah barang tidak sesuai dokumen. Pemasok itu menyebut bahwa “hal ini biasa dilakukan”.<br><br>Sikap yang paling tepat sesuai nilai integritas adalah...",
    pilihan: [
      { huruf: "A", teks: "Menolak imbalan, menolak meloloskan verifikasi yang tidak sesuai dokumen, dan melaporkan tawaran itu kepada atasan atau saluran pengaduan resmi." },
      { huruf: "B", teks: "Menolak imbalan, tetapi tetap meloloskan verifikasi agar pekerjaan tidak tertunda." },
      { huruf: "C", teks: "Menerima imbalan lalu menyumbangkannya untuk kegiatan sosial kantor." },
      { huruf: "D", teks: "Menolak imbalan dan memilih diam agar tidak berurusan dengan pemasok." },
      { huruf: "E", teks: "Menerima imbalan karena pegawai tersebut sudah bekerja keras." },
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Integritas menuntut keselarasan pikiran, perkataan, dan tindakan: menolak suap sekaligus menolak memalsukan hasil verifikasi, lalu melaporkan tawaran itu melalui saluran resmi. Dengan begitu kejujuran dan tanggung jawab pada kepentingan negara tetap terjaga.<br><br>E salah karena imbalan itu adalah suap yang merusak keuangan negara.<br>B salah karena tetap memalsukan hasil verifikasi meskipun tidak menerima uang.<br>C salah karena menyumbangkan hasil suap tidak menghapus sifat koruptifnya.<br>D salah karena sikap diam membiarkan praktik itu berlanjut dan berpotensi menimpa pegawai lain."
  },

  // ─── Soal 8 · Integritas ───
  {
    id: 8, kategori: "TWK",
    teks: "Seorang kepala sekolah menerima bingkisan bernilai tinggi dari perusahaan pemasok buku yang sedang mengikuti proses pengadaan. Bingkisan diterima setelah kontrak ditandatangani dan tidak dilaporkan ke mana pun. Dua bulan kemudian, proses pengadaan yang sama akan diulang.<br><br>Analisis yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Bingkisan itu sah karena bentuknya barang, bukan uang." },
      { huruf: "B", teks: "Bingkisan itu semata-mata masalah etika pribadi, bukan persoalan hukum." },
      { huruf: "C", teks: "Bingkisan itu boleh diterima asalkan nilainya disumbangkan kepada sekolah." },
      { huruf: "D", teks: "Bingkisan itu hal biasa karena diterima setelah kontrak ditandatangani, sehingga tidak memengaruhi keputusan." },
      { huruf: "E", teks: "Bingkisan itu tergolong gratifikasi yang berkaitan dengan jabatan; seharusnya ditolak atau dilaporkan paling lambat 30 hari kerja sejak diterima." },
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Menurut UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001, gratifikasi yang berhubungan dengan jabatan dan berlawanan dengan kewajiban tugas dianggap suap, dan penerima wajib melaporkannya kepada KPK paling lambat 30 hari kerja sejak diterima. Kedekatan waktu dengan pengadaan berikutnya juga menimbulkan konflik kepentingan.<br><br>D salah karena waktu penerimaan tidak menghapus kewajiban melapor.<br>A salah karena gratifikasi mencakup barang, bukan hanya uang.<br>B salah karena gratifikasi diatur dalam hukum pidana, bukan sekadar etika.<br>C salah karena menyumbangkan gratifikasi tetap tidak memenuhi kewajiban melapor."
  },

  // ─── Soal 9 · Integritas ───
  {
    id: 9, kategori: "TWK",
    teks: "Rani adalah ketua OSIS yang aktif mengampanyekan budaya antre dan kebersihan kantin. Namun, saat keluarga seorang guru berkunjung, ia meminta petugas kantin melayani keluarga guru itu lebih dulu tanpa antre. Ketika ditegur temannya, Rani berkata, “Sekali ini saja, dia kan orang penting.”<br><br>Nilai integritas yang paling gagal ditunjukkan Rani adalah...",
    pilihan: [
      { huruf: "A", teks: "Keberanian, karena ia tidak berani menegur guru tersebut." },
      { huruf: "B", teks: "Keadilan, karena ia membagi tugas petugas kantin secara tidak merata." },
      { huruf: "C", teks: "Kejujuran, karena ia tidak mengakui kesalahannya." },
      { huruf: "D", teks: "Konsistensi, karena aturan yang ia kampanyekan sendiri dilanggar ketika berhadapan dengan kepentingan orang yang dianggap penting." },
      { huruf: "E", teks: "Tanggung jawab, karena ia lupa tugasnya sebagai ketua OSIS." },
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Integritas berarti keselarasan antara perkataan dan tindakan. Rani mengampanyekan antre, tetapi melanggarnya sendiri saat berhadapan dengan orang yang dianggap berpengaruh. Itu menunjukkan konsistensi dan keteguhan moralnya lemah.<br><br>C salah karena dalam kasus ini Rani memang tidak jujur mengakui kesalahan, tetapi inti utamanya adalah pelanggaran aturan yang ia kampanyekan sendiri.<br>E salah karena ia tetap menjalankan tugasnya; yang gagal adalah konsistensi sikap.<br>A salah karena masalahnya bukan keberanian menegur guru.<br>B salah karena tidak ada pembagian tugas yang dilanggar."
  },

  // ─── Soal 10 · Integritas ───
  {
    id: 10, kategori: "TWK",
    teks: "Seorang staf keuangan diminta atasannya menandatangani laporan perjalanan dinas yang memuat kuitansi hotel untuk malam-malam ketika ia tidak berada di kota tujuan. Atasannya menjanjikan penilaian kerja yang baik bila ia menurut dan mengisyaratkan kontraknya tidak diperpanjang bila menolak.<br><br>Sikap yang paling mencerminkan keteguhan moral adalah...",
    pilihan: [
      { huruf: "A", teks: "Menandatangani seluruh laporan karena perintah atasan merupakan kewajiban bawahan." },
      { huruf: "B", teks: "Menandatangani laporan lalu meminta atasan menanggung risiko bila ada pemeriksaan." },
      { huruf: "C", teks: "Menolak menandatangani laporan yang tidak sesuai fakta dan melaporkan tekanan atasan melalui mekanisme pengaduan resmi." },
      { huruf: "D", teks: "Menandatangani laporan, tetapi mencatat keberatan di kertas terpisah yang disimpan sendiri." },
      { huruf: "E", teks: "Diam-diam menyalin dokumen lalu menyebarkannya ke media sosial agar publik menilai." },
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Keteguhan moral berarti berani menolak pemalsuan meskipun ada ancaman karier, lalu menempuh jalur yang sah: melapor ke atasan yang lebih tinggi, inspektorat, atau saluran pengaduan (whistleblowing) instansi. Jalur resmi juga melindungi pelapor.<br><br>A salah karena perintah atasan yang melanggar hukum bukan kewajiban bawahan.<br>B salah karena tetap menandatangani dokumen palsu berarti ikut melakukan pemalsuan.<br>D salah karena catatan pribadi tidak menghentikan pemalsuan.<br>E salah karena membocorkan dokumen ke media sosial berisiko melanggar kerahasiaan dan bukan mekanisme perlindungan pelapor yang sah."
  },

  // ─── Soal 11 · Integritas ───
  {
    id: 11, kategori: "TWK",
    teks: "Untuk menaikkan peringkat akreditasi, seorang kepala sekolah meminta guru mengubah nilai rapor sejumlah siswa dari 70 menjadi 80 agar memenuhi standar mutu. Ia berargumen, “Ini demi nama baik sekolah.” Seorang guru meminta pertimbanganmu.<br><br>Penilaian yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Usulan itu dapat diterima karena tujuan akhirnya baik bagi sekolah dan siswa." },
      { huruf: "B", teks: "Usulan itu keliru karena integritas menuntut laporan sesuai fakta; perbaikan mutu harus dilakukan melalui pembelajaran, bukan manipulasi data." },
      { huruf: "C", teks: "Usulan itu dapat diterima bila hanya menyangkut sedikit siswa." },
      { huruf: "D", teks: "Usulan itu sah karena kepala sekolah memiliki kewenangan penuh atas nilai." },
      { huruf: "E", teks: "Usulan itu sebaiknya langsung dilaporkan ke polisi tanpa memberi kesempatan klarifikasi kepada kepala sekolah." },
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Integritas berarti laporan harus sesuai fakta. Manipulasi nilai adalah ketidakjujuran yang merusak makna akreditasi dan merugikan siswa. Perbaikan mutu harus melalui pembelajaran dan evaluasi yang jujur.<br><br>A salah karena tujuan baik tidak menghalalkan cara yang curang.<br>C salah karena berapa pun jumlah siswanya, pemalsuan nilai tetap salah.<br>D salah karena kewenangan kepala sekolah tidak mencakup pemalsuan data.<br>E salah karena laporan seharusnya melalui mekanisme internal/dinas terlebih dahulu, bukan langsung pidana."
  },

  // ─── Soal 12 · Integritas ───
  {
    id: 12, kategori: "TWK",
    teks: "Seorang bendahara RT menerima sumbangan warga untuk korban banjir. Karena rekening kas RT sedang bermasalah, ia menyimpan uang itu di rekening pribadinya dan memakai sebagian untuk membayar uang sekolah anaknya, dengan rencana mengembalikannya setelah gajian. Beberapa minggu kemudian ia mengembalikan seluruh uang itu.<br><br>Penilaian yang paling tepat atas tindakan bendahara tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Tetap melanggar integritas karena uang titipan warga dipakai untuk kepentingan pribadi, meskipun akhirnya dikembalikan." },
      { huruf: "B", teks: "Sah karena bendahara memiliki tanggung jawab mengelola dana tersebut." },
      { huruf: "C", teks: "Tidak bermasalah selama tidak ada warga yang mengetahui." },
      { huruf: "D", teks: "Tidak bermasalah karena alasan penggunaannya untuk pendidikan anak." },
      { huruf: "E", teks: "Dapat dimaafkan karena uang sudah dikembalikan dan tidak ada kerugian akhir." },
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Integritas mencakup tanggung jawab dan kejujuran dalam mengelola amanah. Uang sumbangan warga adalah titipan yang tidak boleh dipakai untuk kepentingan pribadi, meskipun akhirnya dikembalikan. Pengembalian tidak menghapus pelanggaran kepercayaan.<br><br>E salah karena kerugian sudah terjadi saat dana tidak sampai kepada korban banjir sesuai waktu.<br>B salah karena tanggung jawab mengelola bukan hak memiliki.<br>C salah karena benar atau salah tidak ditentukan ada tidaknya saksi.<br>D salah karena tujuan penggunaan yang baik tidak mengubah sifat penyalahgunaan amanah."
  },

  // ─── Soal 13 · Bela Negara ───
  {
    id: 13, kategori: "TWK",
    teks: "Seorang pegawai dinas kelautan di daerah perbatasan menemukan kapal asing menangkap ikan secara diam-diam di perairan yang diklaim Indonesia. Ia mendokumentasikan koordinat dan aktivitas kapal itu, lalu melaporkannya kepada instansi berwenang.<br><br>Tindakan pegawai tersebut merupakan wujud...",
    pilihan: [
      { huruf: "A", teks: "Kerelaan berkorban secara fisik karena ia berani mendekati kapal asing." },
      { huruf: "B", teks: "Kesetiaan kepada Pancasila sebagai ideologi negara." },
      { huruf: "C", teks: "Kewaspadaan berlebihan terhadap negara lain yang dapat mengganggu hubungan diplomatik." },
      { huruf: "D", teks: "Pelaksanaan tugas rutin yang tidak termasuk upaya bela negara." },
      { huruf: "E", teks: "Kemampuan awal bela negara melalui pengabdian sesuai profesi untuk menjaga kedaulatan dan kekayaan laut." },
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>UU No. 3 Tahun 2002 tentang Pertahanan Negara Pasal 9 ayat (2) menyebut keikutsertaan warga dalam upaya bela negara salah satunya melalui pengabdian sesuai profesi. Pegawai dinas kelautan yang melaporkan penangkapan ikan ilegal di perairan Indonesia sedang menjalankan peran profesinya untuk menjaga kedaulatan dan sumber daya wilayah.<br><br>A salah karena tidak ada unsur pengorbanan fisik dalam kasus ini.<br>B salah karena tindakan itu lebih tepat dinilai sebagai pengabdian profesi, bukan kesetiaan ideologi.<br>C salah karena pelaporan itu justru sesuai prosedur dan hukum.<br>D salah karena tugas rutin yang mendukung kedaulatan tetap merupakan wujud bela negara."
  },

  // ─── Soal 14 · Bela Negara ───
  {
    id: 14, kategori: "TWK",
    teks: "Ketika banjir melanda, seorang relawan telah bertugas tiga hari. Ia diminta menggantikan rekan di dapur umum, padahal besok ia harus mengikuti ujian seleksi masuk perguruan tinggi negeri. Ia memilih tetap membantu administrasi dapur umum dari rumah dan mengatur jadwal relawan agar pos tetap berjalan.<br><br>Penilaian yang paling tepat atas sikapnya adalah...",
    pilihan: [
      { huruf: "A", teks: "Menunjukkan sikap mementingkan diri sendiri karena tetap mengikuti ujian." },
      { huruf: "B", teks: "Menunjukkan kemampuan awal bela negara di bidang kesehatan, bukan kerelaan berkorban." },
      { huruf: "C", teks: "Tidak menunjukkan rela berkorban karena ia tidak hadir langsung di lokasi." },
      { huruf: "D", teks: "Menunjukkan rela berkorban secara proporsional, yaitu menyumbangkan waktu dan kemampuan tanpa mengorbankan tanggung jawab lain yang juga harus ditunaikan." },
      { huruf: "E", teks: "Menunjukkan rela berkorban, tetapi seharusnya ia melewatkan ujian karena bantuan langsung lebih dibutuhkan." },
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Kerelaan berkorban untuk bangsa dan negara diwujudkan secara proporsional: memberi yang bisa diberikan tanpa merusak tanggung jawab lain. Membantu administrasi dan mengatur jadwal relawan tetap merupakan kontribusi nyata bagi kelancaran pos dapur umum.<br><br>C salah karena kontribusi tidak selalu harus berupa kehadiran fisik.<br>E salah karena pengorbanan tidak menuntut pengabaian masa depan diri secara tidak perlu.<br>A salah karena ia tetap membantu meskipun dari rumah.<br>B salah karena bantuan administrasi bukan ranah kemampuan awal bela negara bidang kesehatan."
  },

  // ─── Soal 15 · Bela Negara ───
  {
    id: 15, kategori: "TWK",
    teks: "Seorang tokoh masyarakat diundang hadir dalam pertemuan tertutup yang ternyata membahas rencana mengganti dasar negara karena dianggap menghambat kemajuan ekonomi. Ia diminta menyumbang dana dan menandatangani pernyataan dukungan.<br><br>Sikap yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Menolak secara pribadi, tetapi membiarkan pertemuan berjalan agar tidak berkonfrontasi." },
      { huruf: "B", teks: "Mendukung rencana itu karena perubahan dasar negara dianggap bagian dari kemajuan." },
      { huruf: "C", teks: "Menolak dengan tegas, tidak menandatangani, dan melaporkan rencana tersebut kepada aparat berwenang." },
      { huruf: "D", teks: "Pura-pura setuju agar tidak dicurigai, lalu tidak pernah hadir lagi." },
      { huruf: "E", teks: "Meminta imbalan lebih dahulu sebelum bersedia menolak." },
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Kesetiaan kepada Pancasila sebagai ideologi negara menuntut sikap tegas menolak upaya mengganti dasar negara, tidak menandatangani apa pun, dan melaporkannya kepada pihak berwenang agar upaya itu tidak berkembang.<br><br>B salah karena Pancasila bukan penghambat kemajuan dan tidak boleh ditukar dengan alasan ekonomi.<br>D salah karena berpura-pura setuju berarti membiarkan rencana berjalan.<br>E salah karena meminta imbalan berarti ikut transaksi atas kepentingan negara.<br>A salah karena sikap pasif justru memberi ruang bagi upaya tersebut."
  },

  // ─── Soal 16 · Bela Negara ───
  {
    id: 16, kategori: "TWK",
    teks: "Di media sosial, sebuah akun menyebarkan video yang mengajak warga di satu daerah menolak upacara bendera karena dianggap “bukan tradisi mereka”. Video itu disertai data yang tidak jelas asalnya dan sudah dibagikan ribuan kali.<br><br>Sebagai warga yang memahami bela negara di era digital, langkah paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Membagikan video itu agar lebih banyak orang menilai sendiri." },
      { huruf: "B", teks: "Membantah dengan komentar kasar di kolom komentar." },
      { huruf: "C", teks: "Memeriksa kebenaran konten, tidak menyebarkannya, melaporkan akun tersebut ke kanal aduan, dan memperkuat literasi warga di lingkungan terdekat." },
      { huruf: "D", teks: "Mengabaikannya karena urusan semacam itu hanya tugas pemerintah." },
      { huruf: "E", teks: "Mengidentifikasi pelaku lalu mengancamnya melalui media sosial." },
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Bela negara di ruang digital dilakukan dengan menjaga warga dari narasi yang memecah belah: verifikasi konten, tidak menyebarkannya, melapor ke kanal aduan, dan mengedukasi lingkungan. Sikap ini menutup penyebaran sekaligus memperkuat ketahanan warga.<br><br>A salah karena ikut menyebarkan konten yang belum terverifikasi.<br>B salah karena perdebatan kasar tidak menghentikan hoaks.<br>D salah karena sikap pasif membiarkan narasi itu terus menyebar.<br>E salah karena ancaman merupakan tindakan melanggar hukum dan bukan cara yang benar."
  },

  // ─── Soal 17 · Bela Negara ───
  {
    id: 17, kategori: "TWK",
    teks: "Insiden pembobolan basis data kependudukan oleh peretas dari luar negeri membuat data ribuan warga diperjualbelikan. Belakangan terungkap bahwa kunci akses salah satu petugas dibagikan kepada rekan kerja melalui pesan singkat.<br><br>Kasus tersebut paling tepat dipahami sebagai...",
    pilihan: [
      { huruf: "A", teks: "Ancaman militer yang hanya dapat ditangani oleh TNI." },
      { huruf: "B", teks: "Ancaman nonmiliter di bidang siber yang penanggapannya menuntut kedisiplinan dan budaya keamanan informasi dari setiap warga, termasuk pegawai." },
      { huruf: "C", teks: "Ancaman ideologi karena masuknya paham dari luar negeri." },
      { huruf: "D", teks: "Pelanggaran etika pegawai yang tidak berkaitan dengan bela negara." },
      { huruf: "E", teks: "Kejahatan siber murni yang cukup ditangani penyedia jasa internet." },
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Ancaman nonmiliter mencakup dimensi ideologi, politik, ekonomi, sosial budaya, teknologi informasi, dan keselamatan umum. Kebocoran data kependudukan adalah ancaman siber; penanggapannya melibatkan lembaga pemerintah terkait dan menuntut kedisiplinan setiap pegawai dalam menjaga keamanan informasi.<br><br>A salah karena tidak melibatkan kekuatan militer bersenjata.<br>C salah karena kasus ini soal keamanan data, bukan penyebaran paham.<br>D salah karena kelalaian menjaga data berdampak pada keselamatan bangsa sehingga terkait bela negara.<br>E salah karena penyedia jasa internet tidak dapat menanggung seluruh tanggung jawab keamanan data instansi."
  },

  // ─── Soal 18 · Bela Negara ───
  {
    id: 18, kategori: "TWK",
    teks: "Dua pernyataan muncul di kelas:<br>(1) “Bela negara hanya tugas TNI dan Polri.”<br>(2) “Bela negara dapat dilakukan setiap warga sesuai profesi, termasuk pelajar.”<br><br>Pernyataan yang tepat beserta alasan yang paling sesuai adalah...",
    pilihan: [
      { huruf: "A", teks: "Pernyataan (2) tepat, karena Pasal 27 ayat (3) UUD NRI Tahun 1945 menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara." },
      { huruf: "B", teks: "Pernyataan (2) tepat, karena bela negara hanya dapat dilakukan melalui pengabdian sesuai profesi." },
      { huruf: "C", teks: "Kedua pernyataan tepat karena TNI bertugas utama di bidang pertahanan, sedangkan pelajar cukup belajar." },
      { huruf: "D", teks: "Pernyataan (1) tepat, karena alat negara utama pertahanan adalah TNI." },
      { huruf: "E", teks: "Pernyataan (1) tepat, karena warga sipil tidak memiliki kemampuan bersenjata." },
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Pasal 27 ayat (3) UUD NRI Tahun 1945 menegaskan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Pasal 30 ayat (1) juga menyebut setiap warga berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara melalui sistem pertahanan dan keamanan rakyat semesta.<br><br>D salah karena TNI memang alat utama, tetapi bukan satu-satunya pihak yang membela negara.<br>E salah karena bela negara tidak selalu berarti bersenjata.<br>B salah karena Pasal 9 ayat (2) UU No. 3 Tahun 2002 menyebut beberapa bentuk keikutsertaan warga, bukan hanya pengabdian profesi.<br>C salah karena belajar saja tidak otomatis berarti bela negara; pernyataan (1) tetap keliru."
  },

  // ─── Soal 19 · Empat Konsensus Kebangsaan — Pancasila ───
  {
    id: 19, kategori: "TWK",
    teks: "Seorang pembicara dalam seminar menyatakan, “Karena Pancasila adalah ideologi bangsa yang sudah final, ide-ide baru dari luar, termasuk temuan ilmu pengetahuan, harus ditolak jika belum sejalan dengan sila-sila Pancasila.”<br><br>Tanggapan yang paling tepat terhadap pernyataan tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Tidak tepat, karena Pancasila harus diubah setiap kali ada temuan baru." },
      { huruf: "B", teks: "Setuju, karena Pancasila hanya berisi nilai dasar yang tidak boleh ditafsirkan." },
      { huruf: "C", teks: "Tidak tepat, karena Pancasila bukan ideologi negara, melainkan pandangan hidup pribadi." },
      { huruf: "D", teks: "Setuju, karena ideologi yang kuat harus menutup diri dari pengaruh asing." },
      { huruf: "E", teks: "Tidak tepat, karena Pancasila sebagai ideologi terbuka mampu menyerap perkembangan baru sepanjang tidak bertentangan dengan nilai dasar sila-silanya." },
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Pancasila sebagai ideologi terbuka bersifat dinamis: nilai dasarnya tetap, tetapi penjabarannya dapat menyesuaikan perkembangan zaman, termasuk ilmu pengetahuan dan teknologi, sepanjang tidak bertentangan dengan sila-silanya. Karena itu menolak semua ide baru adalah kekeliruan.<br><br>D salah karena menutup diri justru membuat ideologi kaku dan tertinggal.<br>A salah karena nilai dasar Pancasila tidak boleh diubah seenaknya mengikuti zaman.<br>B salah karena Pancasila memang perlu ditafsirkan dan dijabarkan dalam kebijakan.<br>C salah karena Pancasila adalah dasar negara dan ideologi negara, bukan sekadar pandangan hidup pribadi."
  },

  // ─── Soal 20 · Empat Konsensus Kebangsaan — Pancasila ───
  {
    id: 20, kategori: "TWK",
    teks: "Pemerintah daerah menetapkan tarif retribusi tempat wisata naik lebih dari dua kali lipat. Pedagang kecil di kawasan itu protes karena tidak pernah diajak bicara dan pendapatan mereka menurun.<br><br>Langkah yang paling sesuai dengan sila keempat Pancasila dalam kasus tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Meminta DPRD memutuskan tarif melalui pemungutan suara tanpa mendengar pedagang." },
      { huruf: "B", teks: "Menambah petugas penertiban agar pedagang menerima kebijakan tersebut." },
      { huruf: "C", teks: "Mengajukan uji materi kebijakan tarif ke Mahkamah Konstitusi karena merugikan pedagang." },
      { huruf: "D", teks: "Membuka ruang musyawarah dengan pedagang melalui perwakilan mereka sebelum tarif ditetapkan kembali." },
      { huruf: "E", teks: "Membiarkan tarif baru karena pemerintah daerah berwenang menetapkan tarif." },
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Sila keempat, “Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan”, menuntut keputusan publik ditempuh melalui musyawarah dengan melibatkan perwakilan warga yang terdampak.<br><br>C salah karena Mahkamah Konstitusi menguji undang-undang terhadap UUD 1945, bukan kebijakan tarif daerah.<br>E salah karena kewenangan pemerintah daerah tetap harus dijalankan dengan partisipasi warga.<br>A salah karena pemungutan suara tanpa mendengar pedagang mengabaikan hikmat kebijaksanaan dan perwakilan.<br>B salah karena penertiban bukan jawaban atas masalah partisipasi."
  },

  // ─── Soal 21 · Empat Konsensus Kebangsaan — UUD 1945 ───
  {
    id: 21, kategori: "TWK",
    teks: "Sebuah peraturan daerah mewajibkan setiap warga pendatang membayar “retribusi keamanan” untuk mengurus surat kependudukan, padahal pengurusan dokumen kependudukan telah diatur dalam undang-undang dan tidak dipungut biaya tersebut. Warga menilai peraturan daerah itu bertentangan dengan undang-undang.<br><br>Lembaga yang paling tepat menguji peraturan daerah tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Mahkamah Konstitusi, karena berwenang menguji peraturan perundang-undangan di bawah undang-undang." },
      { huruf: "B", teks: "Mahkamah Agung, karena berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang." },
      { huruf: "C", teks: "Komisi Yudisial, karena mengawasi perilaku hakim." },
      { huruf: "D", teks: "Dewan Perwakilan Rakyat, karena membentuk undang-undang." },
      { huruf: "E", teks: "Presiden, karena mengesahkan peraturan daerah." },
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Pasal 24A ayat (1) UUD NRI Tahun 1945 menyebut Mahkamah Agung berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang. Peraturan daerah berada di bawah undang-undang (UU No. 12 Tahun 2011 Pasal 7), sehingga pengujiannya ke MA, bukan MK. MK menguji undang-undang terhadap UUD 1945 (Pasal 24C ayat (1)).<br><br>A salah karena kewenangan MK adalah menguji UU terhadap UUD 1945.<br>C salah karena Komisi Yudisial mengusulkan pengangkatan hakim dan mengawasi perilaku hakim, bukan menguji peraturan.<br>D salah karena DPR membentuk undang-undang, bukan menguji perda.<br>E salah karena Presiden tidak berwenang melakukan uji materi."
  },

  // ─── Soal 22 · Empat Konsensus Kebangsaan — UUD 1945 ───
  {
    id: 22, kategori: "TWK",
    teks: "Seorang tokoh publik berpidato agar masa jabatan presiden diperpanjang dengan alasan pembangunan berkelanjutan, melalui musyawarah di MPR.<br><br>Penilaian yang paling tepat berdasarkan UUD NRI Tahun 1945 adalah...",
    pilihan: [
      { huruf: "A", teks: "Tidak dibenarkan karena Pasal 7 ayat (1) membatasi masa jabatan presiden lima tahun dan hanya dapat dipilih kembali untuk satu kali masa jabatan; perubahan hanya melalui prosedur Pasal 37." },
      { huruf: "B", teks: "Dibenarkan selama diperoleh kesepakatan seluruh partai politik." },
      { huruf: "C", teks: "Tidak dibenarkan karena masa jabatan presiden ditetapkan oleh Komisi Pemilihan Umum." },
      { huruf: "D", teks: "Tidak dibenarkan karena presiden dipilih oleh MPR, bukan oleh rakyat." },
      { huruf: "E", teks: "Dibenarkan karena MPR sebagai lembaga tertinggi negara dapat menetapkan perpanjangan jabatan." },
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Pasal 7 ayat (1) UUD NRI Tahun 1945: presiden dan wakil presiden memegang jabatan selama lima tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan. Perubahan ketentuan itu hanya mungkin melalui prosedur Pasal 37 (usul sekurang-kurangnya 1/3 anggota MPR, putusan disetujui sekurang-kurangnya 50%+1 anggota MPR), bukan melalui musyawarah biasa.<br><br>E salah karena MPR bukan lagi lembaga tertinggi negara dan tetap terikat pada UUD.<br>B salah karena kesepakatan partai tidak dapat mengesampingkan konstitusi.<br>C salah karena KPU menyelenggarakan pemilu, bukan menetapkan masa jabatan.<br>D salah karena sejak amandemen presiden dipilih langsung oleh rakyat (Pasal 6A)."
  },

  // ─── Soal 23 · Empat Konsensus Kebangsaan — NKRI ───
  {
    id: 23, kategori: "TWK",
    teks: "Sejumlah kelompok di beberapa daerah mengusulkan Indonesia diubah menjadi negara federal agar daerah kaya dapat mengelola sumber dayanya sendiri.<br><br>Penilaian yang paling tepat berdasarkan UUD NRI Tahun 1945 adalah...",
    pilihan: [
      { huruf: "A", teks: "Dapat dilakukan bila disetujui oleh seluruh gubernur." },
      { huruf: "B", teks: "Tidak dapat dilakukan karena hanya TNI yang berhak menentukan bentuk negara." },
      { huruf: "C", teks: "Tidak dapat dilakukan karena perubahan bentuk negara cukup diputuskan oleh DPR." },
      { huruf: "D", teks: "Dapat dilakukan karena Pasal 37 membuka kemungkinan perubahan seluruh pasal." },
      { huruf: "E", teks: "Tidak dapat dilakukan karena Pasal 37 ayat (5) menetapkan bentuk NKRI tidak dapat diubah; aspirasi daerah disalurkan melalui otonomi daerah dan kelembagaan perwakilan daerah." },
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Pasal 37 ayat (5) UUD NRI Tahun 1945 menyatakan bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan. Aspirasi daerah tetap dapat disalurkan melalui otonomi daerah (Pasal 18), pengakuan kesatuan masyarakat hukum adat (Pasal 18B), dan kelembagaan perwakilan daerah seperti DPD.<br><br>D salah karena Pasal 37 ayat (5) secara tegas mengecualikan bentuk negara.<br>A salah karena persetujuan gubernur bukan prosedur perubahan konstitusi.<br>B salah karena TNI tidak berwenang menentukan bentuk negara.<br>C salah karena perubahan UUD bukan kewenangan DPR semata."
  },

  // ─── Soal 24 · Empat Konsensus Kebangsaan — Bhinneka Tunggal Ika ───
  {
    id: 24, kategori: "TWK",
    teks: "Untuk mempererat persatuan, seorang kepala sekolah melarang penggunaan bahasa daerah di lingkungan sekolah, termasuk dalam kegiatan ekstrakurikuler. Ia beralasan, “Supaya semua siswa merasa sama.”<br><br>Penilaian yang paling tepat atas kebijakan tersebut dikaitkan dengan Bhinneka Tunggal Ika adalah...",
    pilihan: [
      { huruf: "A", teks: "Tidak tepat, karena siswa berhak sepenuhnya menggunakan bahasa asing di sekolah." },
      { huruf: "B", teks: "Tidak tepat, karena kepala sekolah tidak berwenang mengatur kegiatan ekstrakurikuler." },
      { huruf: "C", teks: "Tepat, karena keseragaman bahasa menjamin persatuan." },
      { huruf: "D", teks: "Tidak tepat, karena Bhinneka Tunggal Ika menyatukan keberagaman, dan bahasa daerah merupakan kekayaan budaya yang dihormati serta dipelihara negara." },
      { huruf: "E", teks: "Tepat, karena bahasa daerah tidak memiliki kedudukan dalam dunia pendidikan." },
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Bhinneka Tunggal Ika (dari Kakawin Sutasoma karya Mpu Tantular) berarti persatuan dalam keberagaman: perbedaan suku, bahasa, dan budaya tidak dihapus, melainkan disatukan. Pasal 32 ayat (2) UUD NRI Tahun 1945 juga menegaskan negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional.<br><br>C salah karena persatuan tidak menuntut keseragaman.<br>E salah karena bahasa daerah justru dapat digunakan dalam pendidikan sesuai kaidah.<br>A salah karena kebebasan berbahasa tetap terikat pada konteks dan kaidah sekolah.<br>B salah karena kepala sekolah berwenang mengatur kegiatan sekolah; masalah utamanya adalah kebijakan itu keliru secara nilai."
  },

  // ─── Soal 25 · Bahasa Indonesia ───
  {
    id: 25, kategori: "TWK",
    teks: "Perhatikan kalimat berikut!<br><br><i>“Untuk para hadirin sekalian dimohon untuk hadir tepat waktu pada acara yang akan diselenggarakan pada hari ini.”</i><br><br>Perbaikan yang paling tepat agar kalimat tersebut menjadi efektif adalah...",
    pilihan: [
      { huruf: "A", teks: "Semua para hadirin sekalian wajib hadir tepat waktu di acara hari ini." },
      { huruf: "B", teks: "Untuk hadirin sekalian, mohon kehadirannya tepat waktu pada acara hari ini." },
      { huruf: "C", teks: "Para hadirin dimohon hadir tepat waktu pada acara hari ini." },
      { huruf: "D", teks: "Bagi para hadirin sekalian diharapkan untuk hadir tepat waktu pada acara hari ini." },
      { huruf: "E", teks: "Kepada para hadirin dimohon untuk hadir tepat waktu pada acara hari ini." },
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Kalimat efektif menuntut subjek dan predikat yang jelas serta tidak boros kata. “Para hadirin” sudah bermakna jamak sehingga “sekalian” mubazir; “untuk ... dimohon untuk” berulang; “yang akan diselenggarakan pada hari ini” cukup diganti “hari ini”. Bentuk “Para hadirin dimohon hadir” sudah lugas dan baku.<br><br>D salah karena masih memuat pemborosan “para hadirin sekalian” dan “bagi ... diharapkan untuk”.<br>E salah karena “kepada ... dimohon” mengaburkan subjek dan masih boros “untuk”.<br>A salah karena “semua para hadirin sekalian” berulang dan “di acara” kurang tepat (seharusnya “pada acara”).<br>B salah karena masih tidak efektif dan bermakna ganda."
  },

  // ─── Soal 26 · Bahasa Indonesia ───
  {
    id: 26, kategori: "TWK",
    teks: "Perhatikan kalimat dalam pengumuman resmi berikut!<br><br><i>“Berdasarkan hasil analisa, kami menghimbau warga mempraktekkan protokol kesehatan dan mentaati ketentuan pemerintah.”</i><br><br>Pasangan kata tidak baku beserta perbaikannya yang seluruhnya tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "analisa → analisis; menghimbau → mengimbau; mempraktekkan → mempraktikkan; mentaati → menaati" },
      { huruf: "B", teks: "analisa → analisis; menghimbau → mengimbau; mempraktekkan → mempraktikkan; mentaati → mentaati" },
      { huruf: "C", teks: "analisa → analisis; menghimbau → menghimbau; mempraktekkan → mempraktikkan; mentaati → menaati" },
      { huruf: "D", teks: "analisa → analis; menghimbau → mengimbau; mempraktekkan → mempraktikan; mentaati → menaati" },
      { huruf: "E", teks: "analisa → analisis; menghimbau → mengimbau; mempraktekkan → mempraktekan; mentaati → mentaati" },
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Bentuk baku: <i>analisis</i> (bukan analisa), <i>mengimbau</i> (bukan menghimbau), <i>mempraktikkan</i> (dari praktik, bukan praktek), dan <i>menaati</i> (dari taat, bukan mentaati). Hanya pilihan A yang memperbaiki keempatnya dengan tepat.<br><br>B salah karena “mentaati” dibiarkan tidak baku.<br>C salah karena “menghimbau” dibiarkan tidak baku.<br>D salah karena “analis” berbeda makna (orang yang menganalisis) dan “mempraktikan” tidak baku.<br>E salah karena “mempraktekan” dan “mentaati” masih tidak baku."
  },

  // ─── Soal 27 · Bahasa Indonesia ───
  {
    id: 27, kategori: "TWK",
    teks: "Papan pengumuman sekolah memuat teks berikut!<br><br><i>“Dimohon para siswa untuk hadir di ruangan serbaguna besok pagi pukul 07.00 wib, guna mengikuti kegiatan sosialisasi tentang pentingnya menjaga kebersihan lingkungan sekolah.”</i><br><br>Kritik yang paling tepat atas teks tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "“wib” seharusnya ditulis “WIB”, dan “di ruangan serbaguna” seharusnya ditulis “diruangan serbaguna”." },
      { huruf: "B", teks: "“wib” sudah tepat, dan kalimat pengumuman tersebut sudah efektif." },
      { huruf: "C", teks: "“wib” seharusnya ditulis “WIB”, dan kata “sosialisasi” seharusnya ditulis “sosialiasi”." },
      { huruf: "D", teks: "“wib” seharusnya ditulis “WIB”, dan “pukul 07.00” seharusnya ditulis “jam 7”." },
      { huruf: "E", teks: "“wib” seharusnya ditulis “WIB”, dan “Dimohon para siswa untuk hadir” lebih efektif menjadi “Para siswa dimohon hadir”." },
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Singkatan satuan waktu “WIB” ditulis dengan huruf kapital. Kalimat “Dimohon para siswa untuk hadir” tidak efektif karena subjeknya kabur dan boros kata; bentuk yang lugas adalah “Para siswa dimohon hadir”.<br><br>A salah karena “di ruangan” sudah tepat (di sebagai kata depan ditulis terpisah).<br>B salah karena “wib” harus kapital dan kalimatnya belum efektif.<br>C salah karena “sosialisasi” sudah baku.<br>D salah karena “pukul 07.00” merupakan penulisan waktu yang baku."
  },

  // ─── Soal 28 · Bahasa Indonesia ───
  {
    id: 28, kategori: "TWK",
    teks: "Bacalah paragraf berikut!<br><br><i>Bahasa Indonesia terus menyerap kata dari bahasa daerah dan bahasa asing. Sebagian kalangan menilai penyerapan itu memperkaya kosakata, sebagian lain khawatir kedudukan bahasa Indonesia melemah. Namun, sejarah menunjukkan bahwa bahasa yang hidup selalu menerima unsur baru dan menyesuaikannya dengan kaidah. Yang menentukan kekuatan sebuah bahasa bukan penolakan terhadap unsur baru, melainkan kemampuan penuturnya menggunakan bahasa itu secara tertib dan bangga.</i><br><br>Simpulan yang paling tepat berdasarkan paragraf tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Penyerapan kata asing harus dihentikan agar bahasa Indonesia tetap terjaga." },
      { huruf: "B", teks: "Kekuatan bahasa Indonesia terletak pada sikap penuturnya yang menggunakan bahasa secara tertib dan bangga, bukan pada penolakan terhadap unsur baru." },
      { huruf: "C", teks: "Bahasa daerah merupakan ancaman terbesar bagi keberadaan bahasa Indonesia." },
      { huruf: "D", teks: "Bahasa asing selalu memperkaya bahasa Indonesia tanpa syarat apa pun." },
      { huruf: "E", teks: "Kedudukan bahasa Indonesia tetap kuat karena jumlah penuturnya yang besar." },
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Simpulan harus mengikat gagasan utama paragraf. Paragraf itu menutup dengan penegasan bahwa penentu kekuatan bahasa adalah kemampuan penuturnya menggunakan bahasa secara tertib dan bangga, bukan penolakan terhadap unsur baru.<br><br>A salah karena bertentangan dengan pernyataan bahwa bahasa yang hidup selalu menerima unsur baru.<br>C salah karena paragraf tidak membahas bahasa daerah sebagai ancaman.<br>D salah karena paragraf menyebut penyerapan perlu disesuaikan dengan kaidah, jadi tidak “tanpa syarat”.<br>E salah karena jumlah penutur tidak dibahas dalam paragraf."
  },

  // ─── Soal 29 · Bahasa Indonesia ───
  {
    id: 29, kategori: "TWK",
    teks: "Sebuah instansi pemerintahan di daerah hanya menyediakan formulir dan panduan layanan berbahasa Inggris. Petugas beralasan, “Supaya warga asing mudah memahami.” Seorang warga meminta formulir berbahasa Indonesia, tetapi permintaannya ditolak.<br><br>Penilaian yang paling tepat atas tindakan instansi tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Tidak tepat, karena semua dokumen negara wajib berbahasa Indonesia dan sama sekali dilarang berbahasa asing." },
      { huruf: "B", teks: "Tidak tepat, karena bahasa asing hanya boleh dipakai dalam iklan." },
      { huruf: "C", teks: "Tepat, karena bahasa Inggris memudahkan warga asing mengurus layanan." },
      { huruf: "D", teks: "Tidak tepat, karena pelayanan administrasi publik di instansi pemerintahan wajib menggunakan bahasa Indonesia, sedangkan bahasa asing hanya dapat menjadi pendamping." },
      { huruf: "E", teks: "Tepat, karena setiap instansi bebas memilih bahasa layanan yang dianggap efisien." },
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>UU No. 24 Tahun 2009 Pasal 25 ayat (1) mewajibkan bahasa Indonesia digunakan dalam pelayanan administrasi publik di instansi pemerintahan. Bahasa asing tetap boleh disertakan sebagai pendamping untuk melayani warga asing, tetapi tidak boleh menggantikan bahasa Indonesia.<br><br>C salah karena kenyamanan warga asing tidak menghapus kewajiban berbahasa Indonesia.<br>E salah karena kebebasan instansi dibatasi undang-undang.<br>A salah karena bahasa asing masih diperbolehkan sebagai pendamping.<br>B salah karena kedudukan bahasa Indonesia dalam pelayanan publik diatur khusus, bukan hanya iklan."
  },

  // ─── Soal 30 · Bahasa Indonesia ───
  {
    id: 30, kategori: "TWK",
    teks: "Dalam sebuah diskusi, seorang mahasiswa berkata, “Menulis makalah dengan istilah asing seperti <i>governance</i> atau <i>stakeholder</i> lebih ilmiah daripada memakai istilah Indonesia seperti <i>tata kelola</i> dan <i>pemangku kepentingan</i>.”<br><br>Tanggapan yang paling tepat adalah...",
    pilihan: [
      { huruf: "A", teks: "Pendapat itu tidak tepat karena karya ilmiah harus menggunakan bahasa daerah." },
      { huruf: "B", teks: "Pendapat itu tepat karena istilah asing selalu lebih ilmiah." },
      { huruf: "C", teks: "Pendapat itu tidak tepat karena bahasa Indonesia mampu menjadi bahasa ilmu pengetahuan; istilah asing digunakan bila belum ada padanan dan ditulis sesuai kaidah, misalnya dicetak miring." },
      { huruf: "D", teks: "Pendapat itu tidak tepat karena semua istilah asing dilarang dalam karya ilmiah." },
      { huruf: "E", teks: "Pendapat itu tepat karena padanan istilah Indonesia sulit dipahami pembaca." },
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Bahasa Indonesia berkedudukan sebagai bahasa nasional, bahasa negara, dan bahasa ilmu pengetahuan. Istilah asing dipakai bila belum tersedia padanan yang tepat, dan penulisannya mengikuti kaidah ejaan, antara lain dicetak miring untuk unsur asing. Menganggap istilah asing selalu lebih ilmiah adalah anggapan keliru.<br><br>B salah karena sifat ilmiah ditentukan ketepatan makna dan penalaran, bukan asal bahasa.<br>D salah karena istilah asing masih boleh dipakai dalam kondisi tertentu.<br>E salah karena banyak padanan Indonesia yang sudah baku dan dipahami, seperti tata kelola.<br>A salah karena karya ilmiah di Indonesia menggunakan bahasa Indonesia, bukan bahasa daerah."
  },

  // ════════════════════════════════════════════
  // TIU — SOAL 31-55 (NON-GAMBAR)
  //   31-35 = Penalaran Induktif (kemampuan verbal) — SUDAH TERISI (5 soal)
  //           KepmenPANRB No. 674 Tahun 2026, Lampiran I huruf F angka 1 huruf b:
  //           mengidentifikasi pola hubungan, tren, atau prinsip umum untuk
  //           merumuskan generalisasi, penjelasan, atau perkiraan yang paling
  //           berpeluang benar.
  //           Sebaran bentuk: generalisasi (31), penjelasan sebab (32),
  //           perkiraan/tren (33), memperkuat argumen (34), memperlemah argumen (35).
  //   36-40 = Silogisme (36-38) dan penalaran analitis (39-40) — SUDAH TERISI
  //   41-44 = Kuantitatif: kesamaan hasil (41, 43) dan kecukupan data (42, 44)
  //   45-48 = Deret angka bergambar (tabel), 49-51 = Perbandingan kuantitatif
  //   52-55 = Kuantitatif: kesamaan hasil (52, 54) dan kecukupan data (53, 55)
  //   Catatan model kuantitatif (revisi):
  //     a. Kesamaan hasil  : lima opsi berisi pasangan pembagian "a ÷ b sama dengan
  //        c ÷ d"; dipilih pasangan yang kedua hasilnya sama. Tepat satu opsi sama.
  //        Pengecoh dibuat berselisih 0,5 / 1 / 1,5 / 2 agar menuntut hitungan teliti.
  //     b. Kecukupan data  : tabel Tim A (diketahui) dan Tim B (p, q), satu pertanyaan
  //        ya/tidak, dua pernyataan (1) dan (2), lima opsi baku kecukupan data A-E.
  //        Kunci mengikuti tipe yang benar: A (1 saja), B (2 saja), C (keduanya),
  //        D (masing-masing), E (keduanya tidak cukup).
  //   Sebaran kunci TIU 31-65: tiap huruf 7 soal.
  // ════════════════════════════════════════════

  // ─── Soal 31 · Penalaran Induktif — Generalisasi ───
  {
    id: 31, kategori: "TIU",
    teks: "Sebuah dinas pendidikan mencatat hasil enam bulan penerapan program membaca di lima sekolah dasar.<br><br>• Sekolah A, B, dan C menerapkan membaca terpandu 20 menit setiap hari: kenaikan rata-rata kecepatan membaca berturut-turut 18%, 21%, dan 16%.<br>• Sekolah D dan E tidak menerapkan program khusus: kenaikan rata-rata 2% dan 4%.<br><br>Simpulan yang paling berpeluang benar berdasarkan data tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Program membaca terpandu menjamin setiap siswa mengalami kenaikan kecepatan membaca 16% sampai 21%." },
      { huruf: "B", teks: "Program membaca terpandu 20 menit setiap hari berkaitan dengan kenaikan kecepatan membaca yang lebih besar dibanding sekolah tanpa program khusus." },
      { huruf: "C", teks: "Sekolah yang tidak menerapkan program khusus tidak akan pernah mengalami kenaikan kecepatan membaca." },
      { huruf: "D", teks: "Kecepatan membaca siswa hanya dipengaruhi oleh program yang diadakan sekolah." },
      { huruf: "E", teks: "Program membaca terpandu merupakan satu-satunya cara meningkatkan kecepatan membaca siswa." },
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Data menunjukkan pola yang konsisten: tiga sekolah yang menjalankan program mengalami kenaikan 16–21%, sedangkan dua sekolah pembanding hanya 2–4%. Simpulan yang dibuat harus berhati-hati (“berkaitan”), karena jumlah sekolah hanya lima dan belum tentu bebas dari faktor lain.<br><br>A salah karena “menjamin setiap siswa” merupakan klaim pasti yang tidak didukung data (yang dicatat hanya rata-rata sekolah).<br>C salah karena dua sekolah pembanding tetap mengalami kenaikan 2% dan 4%, bukan nol.<br>D salah karena data tidak menguji faktor lain seperti minat baca atau dukungan orang tua.<br>E salah karena “satu-satunya cara” terlalu mutlak."
  },

  // ─── Soal 32 · Penalaran Induktif — Penjelasan sebab ───
  {
    id: 32, kategori: "TIU",
    teks: "Di sebuah kota, kecelakaan lalu lintas di persimpangan dekat sekolah menurun tajam setelah dipasang pita penggaduh dan rambu batas kecepatan 20 km/jam. Pada bulan yang sama, jumlah siswa yang berjalan kaki ke sekolah juga turun 30% karena libur panjang.<br><br>Kesimpulan tentang penyebab penurunan kecelakaan yang paling berpeluang benar adalah...",
    pilihan: [
      { huruf: "A", teks: "Pita penggaduh dan rambu pasti satu-satunya penyebab penurunan kecelakaan." },
      { huruf: "B", teks: "Berkurangnya siswa yang berjalan kaki pasti satu-satunya penyebab penurunan kecelakaan." },
      { huruf: "C", teks: "Pita penggaduh dan rambu tidak berpengaruh karena jumlah siswa yang berjalan kaki juga turun." },
      { huruf: "D", teks: "Penurunan paling mungkin berkaitan dengan pita penggaduh dan rambu, tetapi berkurangnya siswa yang berjalan kaki juga dapat ikut menjelaskan, sehingga sebab tunggal belum dapat dipastikan." },
      { huruf: "E", teks: "Penurunan terjadi karena musim hujan yang membuat orang lebih memilih diam di rumah." },
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Pada bulan yang sama ada dua perubahan sekaligus: pemasangan pita penggaduh dan rambu (faktor yang diduga menekan kecepatan) serta berkurangnya siswa yang berjalan kaki (faktor yang menekan peluang terlibat kecelakaan). Karena keduanya terjadi bersamaan, data belum cukup untuk memastikan satu sebab saja, sehingga simpulan yang paling tepat adalah yang mengakui kedua kemungkinan.<br><br>A salah karena memakai “pasti” untuk satu sebab padahal ada faktor lain yang ikut berubah.<br>B salah karena alasan yang sama, yaitu menetapkan satu sebab tunggal yang belum dapat dipastikan.<br>C salah karena penurunan tetap dapat berkaitan dengan pita dan rambu; data penurunan siswa tidak membatalkan pengaruh keduanya.<br>E salah karena tidak ada data cuaca yang disebutkan."
  },

  // ─── Soal 33 · Penalaran Induktif — Perkiraan ───
  {
    id: 33, kategori: "TIU",
    teks: "Data penumpang angkutan antarkota di sebuah pulau selama empat tahun terakhir (dalam ribu penumpang):<br>• Kereta api: 200 → 225 → 250 → 275<br>• Bus: 380 → 362 → 344 → 326<br>• Pesawat: 90 → 92 → 95 → 98<br><br>Perkiraan yang paling berpeluang benar untuk tahun kelima adalah...",
    pilihan: [
      { huruf: "A", teks: "Penumpang kereta api kemungkinan terus meningkat sehingga selisihnya dengan bus makin kecil, tetapi belum tentu melampaui bus." },
      { huruf: "B", teks: "Penumpang kereta api pasti melampaui penumpang bus pada tahun kelima." },
      { huruf: "C", teks: "Penumpang pesawat akan melampaui penumpang kereta api pada tahun kelima." },
      { huruf: "D", teks: "Penumpang bus akan meningkat kembali karena sudah menurun tiga tahun berturut-turut." },
      { huruf: "E", teks: "Penumpang kereta api akan turun karena kenaikannya sudah berlangsung lama." },
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Polanya aritmetik: kereta api naik tetap 25 ribu per tahun, bus turun tetap 18 ribu per tahun, pesawat naik perlahan. Selisih bus–kereta menyempit dari 180 → 137 → 94 → 51 ribu, sehingga tahun kelima diperkirakan tinggal sekitar 8 ribu (bus ≈308, kereta ≈300). Karena itu kereta kemungkinan terus naik dan selisihnya mengecil, tetapi belum melampaui bus.<br><br>B salah karena perhitungan polanya justru menunjukkan kereta belum melampaui bus pada tahun kelima, dan “pasti” terlalu mutlak.<br>C salah karena pesawat baru ≈100 ribu, jauh di bawah kereta ≈300 ribu.<br>D salah karena tidak ada tanda tren bus berbalik; pola datanya tetap menurun.<br>E salah karena tidak ada data yang menunjukkan perlambatan pertumbuhan kereta api."
  },

  // ─── Soal 34 · Penalaran Induktif — Memperkuat argumen ───
  {
    id: 34, kategori: "TIU",
    teks: "Seorang kepala dinas berargumen, “Pegawai yang mengikuti pelatihan literasi digital lebih cepat menyelesaikan tugas pelayanan daring, jadi pelatihan itu efektif.”<br><br>Informasi yang paling memperkuat argumen tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Pegawai yang mengikuti pelatihan juga memiliki masa kerja lebih lama dan komputer yang lebih baru." },
      { huruf: "B", teks: "Pelatihan itu diadakan di ruangan yang nyaman dan pesertanya tampak antusias." },
      { huruf: "C", teks: "Peserta pelatihan dan bukan peserta memiliki latar belakang pendidikan, perangkat, dan jenis tugas yang serupa, dan setelah pelatihan waktu penyelesaian tugas peserta jauh lebih singkat." },
      { huruf: "D", teks: "Kepala dinas adalah pejabat yang paling berwenang menilai kinerja pegawai." },
      { huruf: "E", teks: "Banyak instansi lain di daerah lain juga mengadakan pelatihan serupa." },
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Argumen itu ingin menyimpulkan hubungan sebab: pelatihan → tugas lebih cepat. Argumen seperti ini menguat bila faktor lain yang bisa menjelaskan perbedaan waktu penyelesaian dapat disamakan (kelompok pembanding setara), sehingga perbedaan setelah pelatihan lebih mungkin disebabkan pelatihan.<br><br>A salah karena justru menyebut faktor pembeda lain (masa kerja, perangkat) yang melemahkan klaim bahwa pelatihan penyebabnya.<br>B salah karena suasana ruangan dan antusiasme tidak menunjukkan kemampuan menyelesaikan tugas.<br>D salah karena jabatan tidak menambah bukti bahwa pelatihan efektif.<br>E salah karena kebiasaan instansi lain tidak menunjukkan hasil pada pegawai di dinas tersebut."
  },

  // ─── Soal 35 · Penalaran Induktif — Memperlemah argumen ───
  {
    id: 35, kategori: "TIU",
    teks: "Sebuah klinik menyatakan, “Sejak kami menambah dokter malam, keluhan pasien tentang lamanya antre turun 40%. Jadi penambahan dokter malam adalah penyebab utama perbaikan itu.”<br><br>Bukti yang paling melemahkan simpulan tersebut adalah...",
    pilihan: [
      { huruf: "A", teks: "Dokter yang ditugaskan pada malam hari memiliki pengalaman kerja yang panjang." },
      { huruf: "B", teks: "Keluhan pasien tentang kebersihan ruang tunggu juga turun pada periode yang sama." },
      { huruf: "C", teks: "Klinik lain di kota yang sama juga menempatkan dokter pada malam hari." },
      { huruf: "D", teks: "Pasien menyatakan lebih nyaman dilayani pada malam hari." },
      { huruf: "E", teks: "Jumlah pasien yang datang pada bulan yang sama juga turun 35% karena musim libur sekolah." },
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Jika jumlah pasien turun 35%, antrean memang lebih pendek walaupun tidak ada penambahan dokter. Ini adalah penjelasan alternatif yang langsung menggugat klaim “penyebab utama”, sehingga bukti itu paling melemahkan simpulan.<br><br>A salah karena dokter yang berpengalaman justru mendukung perbaikan pelayanan, bukan melemahkan.<br>B salah karena keluhan tentang kebersihan tidak berkaitan langsung dengan lamanya antre.<br>C salah karena praktik klinik lain tidak menjelaskan mengapa klinik ini membaik.<br>D salah karena kenyamanan pasien tidak mengukur lama antre."
  },

  // ─── Soal 36 · Silogisme ───
  {
    id: 36, kategori: "TIU",
    teks: "Semua pegawai yang mengikuti pelatihan digital mampu menyusun laporan otomatis. Sebagian pegawai unit layanan mengikuti pelatihan digital.<br><br>Simpulan yang pasti benar berdasarkan premis tersebut adalah ...",
    pilihan: [
      { huruf: "A", teks: "Semua pegawai unit layanan mampu menyusun laporan otomatis." },
      { huruf: "B", teks: "Sebagian pegawai unit layanan mampu menyusun laporan otomatis." },
      { huruf: "C", teks: "Semua pegawai yang mampu menyusun laporan otomatis mengikuti pelatihan digital." },
      { huruf: "D", teks: "Tidak ada pegawai unit layanan yang mampu menyusun laporan otomatis." },
      { huruf: "E", teks: "Semua peserta pelatihan digital berasal dari unit layanan." }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Premis pertama bersifat umum (semua peserta pelatihan mampu menyusun laporan otomatis), premis kedua bersifat sebagian (sebagian pegawai unit layanan mengikuti pelatihan). Kesimpulan yang sah tetap sebagian: sebagian pegawai unit layanan mampu menyusun laporan otomatis.<br><br>A salah karena premisnya hanya menyebut sebagian, bukan semua pegawai unit layanan.<br>C salah karena membalik arah pernyataan: yang dijamin premis adalah peserta pelatihan mampu menyusun laporan, bukan sebaliknya.<br>D salah karena bertentangan langsung dengan premis kedua.<br>E salah karena menambah informasi asal peserta yang tidak ada dalam premis."
  },

  // ─── Soal 37 · Silogisme (modus tollens) ───
  {
    id: 37, kategori: "TIU",
    teks: "Jika sebuah berkas dikirim melalui kanal resmi, berkas itu memperoleh nomor registrasi. Berkas X tidak memperoleh nomor registrasi.<br><br>Simpulan yang pasti benar adalah ...",
    pilihan: [
      { huruf: "A", teks: "Berkas X dikirim melalui kanal resmi, tetapi nomornya belum diterbitkan." },
      { huruf: "B", teks: "Berkas X memperoleh nomor registrasi setelah diverifikasi." },
      { huruf: "C", teks: "Semua berkas yang tidak dikirim melalui kanal resmi tidak memperoleh nomor registrasi." },
      { huruf: "D", teks: "Berkas X tidak dikirim melalui kanal resmi." },
      { huruf: "E", teks: "Berkas X dikirim melalui kanal tidak resmi." }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Bentuk premisnya implikasi: jika dikirim resmi, maka bernomor. Premis kedua menyangkal akibat (tidak bernomor). Dalam modus tollens, penolakan akibat membenarkan penolakan sebab: berkas X tidak dikirim melalui kanal resmi.<br><br>A salah karena menyangkal premis kedua yang sudah dipastikan.<br>B bertentangan dengan premis kedua.<br>C membalik implikasi (invers), dan itu bukan bentuk yang sah.<br>E menambah asumsi tentang kanal lain yang tidak dibahas premis."
  },

  // ─── Soal 38 · Silogisme (kontraposisi) ───
  {
    id: 38, kategori: "TIU",
    teks: "Semua laporan yang lengkap memiliki tanda tangan pimpinan. Beberapa laporan yang diterima verifikator tidak memiliki tanda tangan pimpinan.<br><br>Simpulan yang pasti benar adalah ...",
    pilihan: [
      { huruf: "A", teks: "Beberapa laporan yang diterima verifikator tidak lengkap." },
      { huruf: "B", teks: "Semua laporan yang diterima verifikator tidak lengkap." },
      { huruf: "C", teks: "Laporan yang tidak lengkap selalu dikembalikan kepada penyusunnya." },
      { huruf: "D", teks: "Semua laporan yang bertanda tangan pimpinan adalah laporan lengkap." },
      { huruf: "E", teks: "Tidak ada laporan yang diterima verifikator yang lengkap." }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Premis pertama: lengkap berarti bertanda tangan pimpinan. Kontraposisinya: tidak bertanda tangan berarti tidak lengkap. Karena sebagian laporan verifikator tidak bertanda tangan, sebagian laporan verifikator tidak lengkap.<br><br>B dan E terlalu kuat: premis hanya menyebut sebagian, sehingga laporan lain masih mungkin lengkap.<br>C menambahkan aturan baru tentang pengembalian laporan yang tidak ada dalam premis.<br>D membalik pernyataan: bertanda tangan tidak otomatis berarti lengkap."
  },

  // ─── Soal 39 · Analitis — penjadwalan ───
  {
    id: 39, kategori: "TIU",
    teks: "Lima pegawai, yaitu Adi, Bima, Citra, Dedi, dan Eka, bertugas pada lima hari kerja Senin sampai Jumat, satu orang setiap hari. Ketentuannya: (1) Bima bertugas sebelum Citra; (2) Dedi bertugas tepat dua hari setelah Adi; (3) Eka bertugas setelah Dedi; (4) Citra bertugas pada hari Rabu.<br><br>Pernyataan yang pasti benar adalah ...",
    pilihan: [
      { huruf: "A", teks: "Adi bertugas pada hari Senin." },
      { huruf: "B", teks: "Bima bertugas pada hari Selasa." },
      { huruf: "C", teks: "Eka bertugas pada hari Jumat." },
      { huruf: "D", teks: "Dedi bertugas sebelum Citra." },
      { huruf: "E", teks: "Citra bertugas setelah Eka." }
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Citra hari Rabu. Karena Dedi tepat dua hari setelah Adi, satu-satunya pasangan yang mungkin adalah Adi hari Selasa dan Dedi hari Kamis (Senin-Rabu bentrok dengan Citra, Rabu-Jumat juga bentrok). Bima harus sebelum Citra, dan Selasa sudah dipakai Adi, sehingga Bima hari Senin. Sisanya Eka hari Jumat, dan itu memenuhi syarat Eka setelah Dedi.<br><br>A salah karena Adi hari Selasa. B salah karena Bima hari Senin. D salah karena Dedi (Kamis) setelah Citra (Rabu). E salah karena Citra (Rabu) sebelum Eka (Jumat)."
  },

  // ─── Soal 40 · Analitis — pengelompokan ───
  {
    id: 40, kategori: "TIU",
    teks: "Enam peserta, yaitu P, Q, R, S, T, dan U, dibagi ke dalam dua tim yang masing-masing beranggotakan tiga orang. Ketentuannya: (1) P dan Q tidak berada dalam satu tim; (2) R harus satu tim dengan S; (3) T tidak satu tim dengan R.<br><br>Jika P berada satu tim dengan R, anggota yang satu tim dengan Q adalah ...",
    pilihan: [
      { huruf: "A", teks: "P dan S" },
      { huruf: "B", teks: "R dan S" },
      { huruf: "C", teks: "P dan T" },
      { huruf: "D", teks: "S dan U" },
      { huruf: "E", teks: "T dan U" }
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Tim P berisi P dan R. Karena R harus bersama S, tim itu menjadi P, R, S. Sisa anggota Q, T, dan U otomatis menempati tim kedua, sehingga Q satu tim dengan T dan U. Syarat T tidak satu tim dengan R juga terpenuhi.<br><br>A, B, dan D salah karena P, R, dan S sudah menempati tim pertama bersama P.<br>C salah karena P berada di tim yang berlawanan dengan Q."
  },

  // ─── Soal 41 · TIU numerik — Kesamaan hasil — pembagian barang ke kotak ───
  {
    id: 41, kategori: "TIU",
    teks: "Sebuah gudang menyiapkan beberapa pilihan pembagian barang ke dalam sejumlah kotak. Kombinasi yang menghasilkan jumlah barang per kotak yang sama adalah ....",
    pilihan: [
      { huruf: "A", teks: "864 ÷ 24 sama dengan 1.260 ÷ 35" },
      { huruf: "B", teks: "936 ÷ 36 sama dengan 700 ÷ 28" },
      { huruf: "C", teks: "600 ÷ 12 sama dengan 1.030 ÷ 20" },
      { huruf: "D", teks: "1.380 ÷ 30 sama dengan 1.100 ÷ 25" },
      { huruf: "E", teks: "1.400 ÷ 40 sama dengan 1.704 ÷ 48" }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Hitung hasil tiap pasangan pembagian, lalu bandingkan. Pasangan yang sama hanya ada satu.<br>A: 864 ÷ 24 = 36 dan 1.260 ÷ 35 = 36 → sama.<br>B: 936 ÷ 36 = 26 sedangkan 700 ÷ 28 = 25 (beda 1).<br>C: 600 ÷ 12 = 50 sedangkan 1.030 ÷ 20 = 51,5 (beda 1,5).<br>D: 1.380 ÷ 30 = 46 sedangkan 1.100 ÷ 25 = 44 (beda 2).<br>E: 1.400 ÷ 40 = 35 sedangkan 1.704 ÷ 48 = 35,5 (beda 0,5)."
  },

  // ─── Soal 42 · TIU numerik — Kecukupan data — kapasitas tim menyortir paket ───
  {
    id: 42, kategori: "TIU",
    teks: "Tim A dan Tim B ditugaskan menyortir paket. Data kapasitas kedua tim tercatat pada tabel berikut.<br><br><table style='border-collapse:collapse;margin:12px auto;'><thead><tr><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Tim</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Jumlah pekerja</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Paket per hari</th></tr></thead><tbody><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>A</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>4</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>480</td></tr><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>B</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>p</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>q</td></tr></tbody></table><br><br>Setiap pekerja pada kedua tim bekerja dengan kecepatan yang sama.<br><br>Apakah Tim B dapat menyortir sekurang-kurangnya 1.200 paket per hari?<br><br>(1) Jumlah pekerja Tim B lebih banyak daripada jumlah pekerja Tim A.<br>(2) Jumlah pekerja Tim B 11 orang.<br><br>Berdasarkan informasi tersebut, pernyataan yang paling tepat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup." },
      { huruf: "B", teks: "Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup." },
      { huruf: "C", teks: "Pernyataan (1) dan (2) bersama-sama cukup untuk menjawab pertanyaan, tetapi masing-masing saja tidak cukup." },
      { huruf: "D", teks: "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup." },
      { huruf: "E", teks: "Pernyataan (1) dan (2) bersama-sama tidak cukup untuk menjawab pertanyaan." }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Laju tiap pekerja = 480 : 4 = 120 paket per hari, dan kemampuannya sama, sehingga banyak paket Tim B = 120 × p. Untuk mencapai 1.200 paket dibutuhkan sekurang-kurangnya 10 pekerja.<br>Pernyataan (1) saja: p paling sedikit 5. Jika p = 5, Tim B hanya 600 paket (belum mencapai 1.200); jika p = 12, Tim B 1.440 paket (mencapai). Jawabannya bisa ya atau tidak, jadi belum cukup.<br>Pernyataan (2) saja: p = 11, sehingga Tim B 11 × 120 = 1.320 paket, pasti mencapai 1.200. Cukup.<br>Jadi pernyataan (2) saja cukup, pernyataan (1) saja tidak cukup → B.<br>A dan D salah karena (1) saja belum menjawab. C salah karena (2) sudah cukup tanpa (1). E salah karena (2) saja sudah cukup."
  },

  // ─── Soal 43 · TIU numerik — Kesamaan hasil — pembagian buku ke kardus ───
  {
    id: 43, kategori: "TIU",
    teks: "Panitia kegiatan menyiapkan beberapa pilihan pembagian buku ke dalam sejumlah kardus. Kombinasi yang menghasilkan jumlah buku per kardus yang sama adalah ....",
    pilihan: [
      { huruf: "A", teks: "1.248 ÷ 48 sama dengan 765 ÷ 30" },
      { huruf: "B", teks: "1.232 ÷ 28 sama dengan 1.584 ÷ 36" },
      { huruf: "C", teks: "740 ÷ 20 sama dengan 975 ÷ 25" },
      { huruf: "D", teks: "1.008 ÷ 21 sama dengan 1.715 ÷ 35" },
      { huruf: "E", teks: "684 ÷ 12 sama dengan 1.404 ÷ 24" }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Hitung hasil tiap pasangan pembagian, lalu bandingkan. Pasangan yang sama hanya ada satu.<br>B: 1.232 ÷ 28 = 44 dan 1.584 ÷ 36 = 44 → sama.<br>A: 1.248 ÷ 48 = 26 sedangkan 765 ÷ 30 = 25,5 (beda 0,5).<br>C: 740 ÷ 20 = 37 sedangkan 975 ÷ 25 = 39 (beda 2).<br>D: 1.008 ÷ 21 = 48 sedangkan 1.715 ÷ 35 = 49 (beda 1).<br>E: 684 ÷ 12 = 57 sedangkan 1.404 ÷ 24 = 58,5 (beda 1,5)."
  },

  // ─── Soal 44 · TIU numerik — Kecukupan data — kapasitas tim mengemas produk ───
  {
    id: 44, kategori: "TIU",
    teks: "Tim A dan Tim B ditugaskan mengemas produk. Data kapasitas kedua tim tercatat pada tabel berikut.<br><br><table style='border-collapse:collapse;margin:12px auto;'><thead><tr><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Tim</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Jumlah pekerja</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Produk per hari</th></tr></thead><tbody><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>A</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>5</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>600</td></tr><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>B</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>p</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>q</td></tr></tbody></table><br><br>Apakah Tim B dapat mengemas sekurang-kurangnya 1.000 produk per hari?<br><br>(1) Semua pekerja pada kedua tim memiliki kemampuan yang sama.<br>(2) Jumlah pekerja Tim A dan Tim B seluruhnya 14 orang.<br><br>Berdasarkan informasi tersebut, pernyataan yang paling tepat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup." },
      { huruf: "B", teks: "Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup." },
      { huruf: "C", teks: "Pernyataan (1) dan (2) bersama-sama cukup untuk menjawab pertanyaan, tetapi masing-masing saja tidak cukup." },
      { huruf: "D", teks: "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup." },
      { huruf: "E", teks: "Pernyataan (1) dan (2) bersama-sama tidak cukup untuk menjawab pertanyaan." }
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Dari Tim A: 600 : 5 = 120 produk per pekerja per hari. Untuk mencapai 1.000 produk dibutuhkan sekurang-kurangnya 9 pekerja (9 × 120 = 1.080), sedangkan 8 pekerja hanya menghasilkan 960.<br>Pernyataan (1) saja: menyatakan kemampuan semua pekerja sama, tetapi jumlah pekerja Tim B (p) belum diketahui. p = 8 memberi 960 (tidak), p = 9 memberi 1.080 (ya). Belum cukup.<br>Pernyataan (2) saja: p = 14 − 5 = 9. Namun tanpa syarat kemampuan sama, banyak produk Tim B (q) tidak dapat dihitung dari data Tim A. Belum cukup.<br>Dengan (1) dan (2): p = 9 dan q = 120 × 9 = 1.080, pasti mencapai 1.000 → C.<br>A, B, dan D salah karena pernyataan (1) saja maupun (2) saja belum cukup. E salah karena (1) dan (2) bersama-sama sudah cukup."
  },

  // ─── Soal 45 · Deret angka — tabel 2 kolom ───
  {
    id: 45, kategori: "TIU",
    teks: "Perhatikan tabel berikut!<br><br><img src='gambarsoal/tryout7/45.jpeg'></img><br><br>Nilai yang tepat untuk menggantikan tanda tanya adalah ...",
    pilihan: [
      { huruf: "A", teks: "54" },
      { huruf: "B", teks: "59" },
      { huruf: "C", teks: "58" },
      { huruf: "D", teks: "61" },
      { huruf: "E", teks: "64" }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Pola: nilai = 5 × urutan − 1. Untuk urutan 12: 5(12) − 1 = 59.<br><br><img src='gambarpembahasan/tryout7/45.jpeg'></img><br>A muncul bila urutan dikurangi satu lebih dahulu: 5(11) − 1 = 54.<br>C muncul bila angka 1 lupa dikurangkan (5 × 12 = 60, lalu salah hitung 58).<br>D muncul bila rumusnya dibalik menjadi 5n + 1.<br>E muncul bila urutan 12 dibaca 13."
  },

  // ─── Soal 46 · Deret angka — tabel 3x3 ───
  {
    id: 46, kategori: "TIU",
    teks: "Perhatikan tabel berikut!<br><br><img src='gambarsoal/tryout7/46.jpeg'></img><br><br>Nilai P yang tepat adalah ...",
    pilihan: [
      { huruf: "A", teks: "15" },
      { huruf: "B", teks: "30" },
      { huruf: "C", teks: "50" },
      { huruf: "D", teks: "45" },
      { huruf: "E", teks: "40" }
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Pola: sel pada baris ketiga = sel baris pertama × sel baris kedua. 6 × 3 = 18 dan 8 × 4 = 32, sehingga 10 × 5 = 50.<br><br><img src='gambarpembahasan/tryout7/46.jpeg'></img><br>A muncul bila kedua sel dijumlahkan (10 + 5). B muncul bila angka baris kedua kolom pertama dipakai untuk semua kolom (10 × 3). D muncul bila hasil 18 + 27 dijumlahkan melintasi kolom. E muncul bila kolom kedua dipakai (8 × 5)."
  },

  // ─── Soal 47 · Deret angka — tabel 3x3 ───
  {
    id: 47, kategori: "TIU",
    teks: "Perhatikan tabel berikut!<br><br><img src='gambarsoal/tryout7/47.jpeg'></img><br><br>Nilai P yang tepat adalah ...",
    pilihan: [
      { huruf: "A", teks: "45" },
      { huruf: "B", teks: "30" },
      { huruf: "C", teks: "40" },
      { huruf: "D", teks: "60" },
      { huruf: "E", teks: "75" }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Pola: setiap sel sama dengan sel di kirinya dikali 3 (2 → 6 → 18 dan 3 → 9 → 27). Maka 15 × 3 = 45.<br><br><img src='gambarpembahasan/tryout7/47.jpeg'></img><br>B muncul bila pengalinya dianggap 2. C muncul bila pola dibaca sebagai penjumlahan antarbaris. D muncul bila pengalinya 4. E muncul bila pengalinya 5."
  },

  // ─── Soal 48 · Deret angka — tabel 2 kolom ───
  {
    id: 48, kategori: "TIU",
    teks: "Perhatikan tabel berikut!<br><br><img src='gambarsoal/tryout7/48.jpeg'></img><br><br>Nilai yang tepat untuk menggantikan tanda tanya adalah ...",
    pilihan: [
      { huruf: "A", teks: "81" },
      { huruf: "B", teks: "79" },
      { huruf: "C", teks: "84" },
      { huruf: "D", teks: "90" },
      { huruf: "E", teks: "82" }
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Pola: nilai = urutan² + 1. Periksa: 1² + 1 = 2; 2² + 1 = 5; 4² + 1 = 17; 6² + 1 = 37. Maka 9² + 1 = 82.<br><br><img src='gambarpembahasan/tryout7/48.jpeg'></img><br>A muncul bila angka 1 lupa ditambahkan (kesalahan paling sering pada pola ini). B muncul bila rumusnya dibaca urutan² − 2. C dan D muncul dari salah hitung 9²."
  },

  // ─── Soal 49 · Perbandingan kuantitatif ───
  {
    id: 49, kategori: "TIU",
    teks: "Diketahui P = 40% dari 250 dan Q = 2/5 dari 240.<br><br>Manakah hubungan yang benar antara kuantitas P dan Q?",
    pilihan: [
      { huruf: "A", teks: "P > Q" },
      { huruf: "B", teks: "P < Q" },
      { huruf: "C", teks: "P = Q" },
      { huruf: "D", teks: "P = 2Q" },
      { huruf: "E", teks: "Hubungan P dan Q tidak dapat ditentukan" }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>P = 40% × 250 = 100 dan Q = 2/5 × 240 = 96, sehingga P > Q.<br><br>B muncul bila 40% × 250 dihitung 90. C muncul bila 40% disamakan dengan 2/5 tanpa menghitung. D muncul bila Q dianggap 50. E tidak tepat karena kedua kuantitas sudah dapat dihitung secara pasti."
  },

  // ─── Soal 50 · Perbandingan kuantitatif ───
  {
    id: 50, kategori: "TIU",
    teks: "Diketahui P = 3/7 dari 210 dan Q = 45% dari 200.<br><br>Manakah hubungan yang benar antara kuantitas P dan Q?",
    pilihan: [
      { huruf: "A", teks: "P > Q" },
      { huruf: "B", teks: "P < Q" },
      { huruf: "C", teks: "P = Q" },
      { huruf: "D", teks: "P = 2Q" },
      { huruf: "E", teks: "Hubungan P dan Q tidak dapat ditentukan" }
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>P = 3/7 × 210 = 90 dan Q = 45% × 200 = 90, sehingga P = Q.<br><br>A dan B muncul bila salah satu perkalian keliru (misalnya 210 : 7 dibaca 30 lalu dikali 3, tetapi sisanya lupa dihitung). D salah karena P tidak dua kali Q. E tidak tepat karena kedua nilai sudah pasti."
  },

  // ─── Soal 51 · Perbandingan kuantitatif ───
  {
    id: 51, kategori: "TIU",
    teks: "Diketahui x dan y adalah bilangan bulat positif. P = x/y dan Q = y/x.<br><br>Manakah hubungan yang benar antara kuantitas P dan Q?",
    pilihan: [
      { huruf: "A", teks: "P > Q" },
      { huruf: "B", teks: "P < Q" },
      { huruf: "C", teks: "P = Q" },
      { huruf: "D", teks: "P = 2Q" },
      { huruf: "E", teks: "Hubungan P dan Q tidak dapat ditentukan" }
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Nilai P dan Q bergantung pada x dan y. Jika x > y, misalnya x = 4 dan y = 2, maka P > Q. Jika x < y, misalnya x = 2 dan y = 4, maka P < Q. Jika x = y, maka P = Q. Karena ketiga kemungkinan terpenuhi, hubungannya tidak dapat ditentukan.<br><br>A, B, dan C hanya benar untuk satu kasus tertentu, sehingga tidak dapat dipertahankan sebagai simpulan umum. D tidak pernah berlaku untuk bilangan positif."
  },

  // ─── Soal 52 · TIU numerik — Kesamaan hasil — pembagian bibit ke kecamatan ───
  {
    id: 52, kategori: "TIU",
    teks: "Dinas pertanian menyiapkan beberapa pilihan pembagian bibit ke sejumlah kecamatan. Kombinasi yang menghasilkan jumlah bibit per kecamatan yang sama adalah ....",
    pilihan: [
      { huruf: "A", teks: "848 ÷ 16 sama dengan 654 ÷ 12" },
      { huruf: "B", teks: "812 ÷ 28 sama dengan 1.200 ÷ 40" },
      { huruf: "C", teks: "1.440 ÷ 36 sama dengan 729 ÷ 18" },
      { huruf: "D", teks: "840 ÷ 30 sama dengan 896 ÷ 32" },
      { huruf: "E", teks: "1.500 ÷ 50 sama dengan 980 ÷ 35" }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Hitung hasil tiap pasangan pembagian, lalu bandingkan. Pasangan yang sama hanya ada satu.<br>D: 840 ÷ 30 = 28 dan 896 ÷ 32 = 28 → sama.<br>A: 848 ÷ 16 = 53 sedangkan 654 ÷ 12 = 54,5 (beda 1,5).<br>B: 812 ÷ 28 = 29 sedangkan 1.200 ÷ 40 = 30 (beda 1).<br>C: 1.440 ÷ 36 = 40 sedangkan 729 ÷ 18 = 40,5 (beda 0,5).<br>E: 1.500 ÷ 50 = 30 sedangkan 980 ÷ 35 = 28 (beda 2)."
  },

  // ─── Soal 53 · TIU numerik — Kecukupan data — kapasitas tim memeriksa berkas ───
  {
    id: 53, kategori: "TIU",
    teks: "Tim A dan Tim B ditugaskan memeriksa berkas. Data kapasitas kedua tim tercatat pada tabel berikut.<br><br><table style='border-collapse:collapse;margin:12px auto;'><thead><tr><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Tim</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Jumlah pekerja</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Berkas per hari</th></tr></thead><tbody><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>A</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>6</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>540</td></tr><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>B</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>p</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>q</td></tr></tbody></table><br><br>Setiap pekerja pada kedua tim bekerja dengan kecepatan yang sama.<br><br>Apakah Tim B dapat memeriksa sekurang-kurangnya 720 berkas per hari?<br><br>(1) Jumlah pekerja Tim B 7 orang.<br>(2) Jumlah pekerja Tim B 3 orang lebih banyak daripada Tim A.<br><br>Berdasarkan informasi tersebut, pernyataan yang paling tepat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup." },
      { huruf: "B", teks: "Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup." },
      { huruf: "C", teks: "Pernyataan (1) dan (2) bersama-sama cukup untuk menjawab pertanyaan, tetapi masing-masing saja tidak cukup." },
      { huruf: "D", teks: "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup." },
      { huruf: "E", teks: "Pernyataan (1) dan (2) bersama-sama tidak cukup untuk menjawab pertanyaan." }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Laju tiap pekerja = 540 : 6 = 90 berkas per hari, dan kemampuannya sama, sehingga banyak berkas Tim B = 90 × p. Target 720 berkas baru tercapai mulai 8 pekerja.<br>Pernyataan (1) saja: p = 7, sehingga Tim B 630 berkas. Jawabannya tidak mencapai 720, tetapi jawaban itu pasti. Pernyataan yang menghasilkan jawaban pasti (ya maupun tidak) tetap cukup untuk menjawab.<br>Pernyataan (2) saja: p = 6 + 3 = 9, sehingga Tim B 810 berkas, pasti mencapai 720. Cukup.<br>Karena pernyataan (1) saja cukup dan pernyataan (2) saja cukup → D.<br>A, B, dan C salah karena masing-masing pernyataan sebenarnya sudah cukup sehingga tidak perlu digabungkan. E salah karena kedua pernyataan justru cukup."
  },

  // ─── Soal 54 · TIU numerik — Kesamaan hasil — pembagian lembaran cetak ke buku ───
  {
    id: 54, kategori: "TIU",
    teks: "Sebuah percetakan menyiapkan beberapa pilihan pembagian lembaran cetak ke dalam sejumlah buku tulis. Kombinasi yang menghasilkan jumlah lembar per buku yang sama adalah ....",
    pilihan: [
      { huruf: "A", teks: "1.120 ÷ 32 sama dengan 1.022 ÷ 28" },
      { huruf: "B", teks: "960 ÷ 24 sama dengan 820 ÷ 20" },
      { huruf: "C", teks: "1.140 ÷ 30 sama dengan 693 ÷ 18" },
      { huruf: "D", teks: "728 ÷ 14 sama dengan 832 ÷ 16" },
      { huruf: "E", teks: "1.548 ÷ 36 sama dengan 1.025 ÷ 25" }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Hitung hasil tiap pasangan pembagian, lalu bandingkan. Pasangan yang sama hanya ada satu.<br>D: 728 ÷ 14 = 52 dan 832 ÷ 16 = 52 → sama.<br>A: 1.120 ÷ 32 = 35 sedangkan 1.022 ÷ 28 = 36,5 (beda 1,5).<br>B: 960 ÷ 24 = 40 sedangkan 820 ÷ 20 = 41 (beda 1).<br>C: 1.140 ÷ 30 = 38 sedangkan 693 ÷ 18 = 38,5 (beda 0,5).<br>E: 1.548 ÷ 36 = 43 sedangkan 1.025 ÷ 25 = 41 (beda 2)."
  },

  // ─── Soal 55 · TIU numerik — Kecukupan data — kapasitas tim mencetak kaus ───
  {
    id: 55, kategori: "TIU",
    teks: "Tim A dan Tim B ditugaskan mencetak kaus. Data kapasitas kedua tim tercatat pada tabel berikut.<br><br><table style='border-collapse:collapse;margin:12px auto;'><thead><tr><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Tim</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Jumlah pekerja</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Kaus per hari</th></tr></thead><tbody><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>A</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>5</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>400</td></tr><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>B</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>p</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>q</td></tr></tbody></table><br><br>Setiap pekerja pada kedua tim bekerja dengan kecepatan yang sama.<br><br>Apakah Tim B dapat mencetak sekurang-kurangnya 900 kaus per hari?<br><br>(1) Jumlah pekerja Tim B paling sedikit 11 orang.<br>(2) Jumlah pekerja Tim B paling banyak 13 orang.<br><br>Berdasarkan informasi tersebut, pernyataan yang paling tepat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup." },
      { huruf: "B", teks: "Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup." },
      { huruf: "C", teks: "Pernyataan (1) dan (2) bersama-sama cukup untuk menjawab pertanyaan, tetapi masing-masing saja tidak cukup." },
      { huruf: "D", teks: "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup." },
      { huruf: "E", teks: "Pernyataan (1) dan (2) bersama-sama tidak cukup untuk menjawab pertanyaan." }
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Laju tiap pekerja = 400 : 5 = 80 kaus per hari, dan kemampuannya sama, sehingga banyak kaus Tim B = 80 × p. Target 900 kaus baru tercapai mulai 12 pekerja (11 pekerja hanya 880).<br>Pernyataan (1) saja: p paling sedikit 11. Jika p = 11, Tim B 880 kaus (belum mencapai 900); jika p = 12, Tim B 960 kaus (mencapai). Belum cukup.<br>Pernyataan (2) saja: p paling banyak 13. Jika p = 10, Tim B 800 kaus (belum mencapai); jika p = 13, Tim B 1.040 kaus (mencapai). Belum cukup.<br>Dengan (1) dan (2): jumlah pekerja 11 sampai 13 orang, sehingga Tim B bisa 880 (belum), 960 (mencapai), atau 1.040 kaus (mencapai). Jawabannya masih belum tentu → E.<br>A, B, C, dan D salah karena pernyataan (1) dan (2), baik sendiri maupun bersama-sama, belum menetapkan apakah Tim B mencapai 900 kaus."
  },

  // ════════════════════════════════════════════
  // TIU — SOAL 56-65 (BERGAMBAR)
  // ════════════════════════════════════════════

  // ─── Soal 56 · Figural — serial ───
  {
    id: 56, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk melanjutkan pola berikut!<br><br><img src='gambarsoal/tryout7/56.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "C",
    pembahasan: "<img src='gambarpembahasan/tryout7/56.jpeg'></img><br>Jumlah sisi bertambah satu setiap panel: 4, 5, 6, 7, sehingga gambar berikutnya memiliki 8 sisi."
  },

  // ─── Soal 57 · Figural — serial ───
  {
    id: 57, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk melanjutkan pola berikut!<br><br><img src='gambarsoal/tryout7/57.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "A",
    pembahasan: "<img src='gambarpembahasan/tryout7/57.jpeg'></img><br>Segitiga berputar 40° berlawanan arah jarum jam dan jumlah titik di luar bertambah satu. Panel berikut: 160° dengan 5 titik."
  },

  // ─── Soal 58 · Figural — serial ───
  {
    id: 58, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk melanjutkan pola berikut!<br><br><img src='gambarsoal/tryout7/58.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "D",
    pembahasan: "<img src='gambarpembahasan/tryout7/58.jpeg'></img><br>Cincin heksagon tetap. Batang di dalam berputar 45° setiap panel dan warnanya berganti navy–abu. Panel berikut: 180° dengan batang navy."
  },

  // ─── Soal 59 · Figural — analogi ───
  {
    id: 59, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk mengisi tanda tanya pada pola berikut!<br><br><img src='gambarsoal/tryout7/59.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "B",
    pembahasan: "<img src='gambarpembahasan/tryout7/59.jpeg'></img><br>Hubungan A ke B: jumlah sisi dikali dua (3 sisi menjadi 6 sisi). Maka 4 sisi menjadi 8 sisi."
  },

  // ─── Soal 60 · Figural — analogi ───
  {
    id: 60, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk mengisi tanda tanya pada pola berikut!<br><br><img src='gambarsoal/tryout7/60.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "E",
    pembahasan: "<img src='gambarpembahasan/tryout7/60.jpeg'></img><br>Hubungan A ke B: bentuk penuh diubah menjadi bentuk berongga dengan jumlah sisi sama. Maka segi lima penuh menjadi segi lima berongga."
  },

  // ─── Soal 61 · Figural — analogi ───
  {
    id: 61, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk mengisi tanda tanya pada pola berikut!<br><br><img src='gambarsoal/tryout7/61.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "C",
    pembahasan: "<img src='gambarpembahasan/tryout7/61.jpeg'></img><br>Hubungan A ke B: jumlah titik di luar bertambah dua (3 menjadi 5). Maka 5 titik pada gambar ketiga menjadi 7 titik, dengan bentuk dalam tetap."
  },

  // ─── Soal 62 · Figural — analogi ───
  {
    id: 62, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk mengisi tanda tanya pada pola berikut!<br><br><img src='gambarsoal/tryout7/62.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "A",
    pembahasan: "<img src='gambarpembahasan/tryout7/62.jpeg'></img><br>Hubungan A ke B: bentuk luar tetap, batang di dalam berputar 45°. Maka batang tegak pada persegi berongga menjadi batang miring 45°."
  },

  // ─── Soal 63 · Figural — penalaran matriks ───
  {
    id: 63, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk melengkapi matriks berikut!<br><br><img src='gambarsoal/tryout7/63.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "D",
    pembahasan: "<img src='gambarpembahasan/tryout7/63.jpeg'></img><br>Baris menentukan jumlah sisi (3, 4, 5), kolom menentukan rotasi (0°, 20°, 40°). Sel yang dicari: segi lima berotasi 40°."
  },

  // ─── Soal 64 · Figural — penalaran matriks ───
  {
    id: 64, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk melengkapi matriks berikut!<br><br><img src='gambarsoal/tryout7/64.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "B",
    pembahasan: "<img src='gambarpembahasan/tryout7/64.jpeg'></img><br>Kolom menentukan bentuk (segi empat, lima, enam), baris menentukan isi (penuh, berongga, berongga dengan satu titik). Sel yang dicari: segi enam berongga bertitik satu."
  },

  // ─── Soal 65 · Figural — penalaran matriks ───
  {
    id: 65, kategori: "TIU",
    teks: "Carilah gambar yang tepat untuk melengkapi matriks berikut!<br><br><img src='gambarsoal/tryout7/65.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "E",
    pembahasan: "<img src='gambarpembahasan/tryout7/65.jpeg'></img><br>Baris menentukan jumlah titik (1, 2, 3), kolom menentukan rotasi (0°, 30°, 60°). Sel yang dicari: segi lima berotasi 60° dengan tiga titik."
  },

  // ════════════════════════════════════════════
  // TKP — SOAL 66-110 · 45 soal HOTS
  // Kisi-kisi: 6 aspek karakteristik pribadi
  //   Pelayanan Publik          : 66-73  (8 soal)
  //   Jejaring Kerja            : 74-81  (8 soal)
  //   Sosial Budaya             : 82-89  (8 soal)
  //   Adaptasi TIK              : 90-96  (7 soal)
  //   Profesionalisme           : 97-103 (7 soal)
  //   Anti Radikalisme          : 104-110 (7 soal)
  // Setiap soal diberi field jenis (nama aspek) dan label yang sama di awal
  // pembahasan, agar dapat ditampilkan pada halaman pembahasan.
  // Skala poin 1-5, tiap soal memakai satu kali setiap nilai poin; kunci = poin 5.
  // Sebaran kunci: A 9, B 9, C 9, D 9, E 9.
  // ════════════════════════════════════════════

  // ─── Soal 66 · Pelayanan Publik ───
  {
    id: 66, kategori: "TKP", jenis: "Pelayanan Publik",
    teks: "Di loket pelayanan kependudukan, seorang warga lanjut usia datang dari desa yang berjarak tiga jam perjalanan. Berkasnya belum lengkap, ia tidak mampu mengisi formulir daring, dan kuota antrean daring baru tersedia dua hari kemudian. Di ruang tunggu masih ada 25 warga lain yang telah menunggu sesuai nomor.<br><br>Tindakan yang paling tepat Anda lakukan sebagai petugas loket adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengembalikan berkas karena belum lengkap dan meminta warga pulang untuk melengkapi sendiri persyaratannya di rumah.", poin: 1 },
      { huruf: "B", teks: "Memproses berkas warga tersebut lebih dahulu tanpa memberi tahu warga lain di ruang tunggu agar ia tidak menunggu lebih lama.", poin: 2 },
      { huruf: "C", teks: "Membantu pengisian formulir dan melayani warga melalui jalur prioritas lansia, sambil menjelaskan kepada antrean bahwa ia memperoleh prioritas.", poin: 5 },
      { huruf: "D", teks: "Membantu pengisian formulir, tetapi meminta warga menunggu sampai semua pemegang nomor antrean selesai dilayani lebih dahulu.", poin: 4 },
      { huruf: "E", teks: "Menjelaskan prosedur antrean daring dan menyarankan warga meminta bantuan keluarganya untuk mendaftar dari rumah sebelum datang kembali.", poin: 3 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 1, B = 2, C = 5, D = 4, E = 3<br>Warga lanjut usia termasuk kelompok yang berhak memperoleh pelayanan khusus, sehingga menempatkannya pada jalur prioritas sambil menjelaskan kepada antrean adalah cara yang sah dan transparan; membantu pengisian formulir menutup hambatan yang bukan kesalahan warga.<br>Opsi yang membantu tetapi membiarkan warga lanjut usia mengantre berjam-jam mengabaikan hak prioritas yang sudah diatur. Menyarankan bantuan keluarga memindahkan beban penyelesaian kepada pihak lain. Menyerobot antrean tanpa dasar berpotensi memicu konflik. Mengembalikan berkas menutup akses layanan sama sekali."
  },

  // ─── Soal 67 · Pelayanan Publik ───
  {
    id: 67, kategori: "TKP", jenis: "Pelayanan Publik",
    teks: "Seorang pengusaha mentransfer uang “terima kasih” ke rekening pribadi Anda setelah berkas izin usahanya selesai diproses. Berkas tersebut memang memenuhi syarat, dan tanpa kiriman itu pun izinnya tetap akan terbit pada waktu yang sama.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengembalikan uang tersebut dan melaporkannya melalui kanal pengendalian gratifikasi instansi agar tercatat resmi.", poin: 5 },
      { huruf: "B", teks: "Mengembalikan uang itu sambil menjelaskan bahwa pelayanan tidak dipungut biaya tambahan apa pun.", poin: 4 },
      { huruf: "C", teks: "Menerima uang itu karena izin memang sudah memenuhi syarat dan tidak ada kelonggaran yang diberikan kepada pengusaha.", poin: 2 },
      { huruf: "D", teks: "Menyimpan uang itu untuk sementara dan menanyakan kepada rekan kerja senior apakah pemberian itu boleh diterima.", poin: 3 },
      { huruf: "E", teks: "Menggunakan uang itu untuk kegiatan sosial unit agar tidak ada pihak yang dirugikan dan pemberian tidak terbuang.", poin: 1 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 5, B = 4, C = 2, D = 3, E = 1<br>Pemberian yang berkaitan dengan jabatan wajib ditolak dan dilaporkan melalui kanal gratifikasi, meskipun tidak ada kelonggaran yang diberikan, karena penerimaan itu tetap menimbulkan utang budi dan merusak kepercayaan publik.<br>Menolak secara lisan sudah benar, tetapi belum terekam dalam pengendalian gratifikasi. Menunda keputusan pada pendapat rekan berarti bersandar pada kebiasaan, bukan aturan. Menerima dengan alasan layanan sudah sesuai prosedur tetap merupakan penerimaan gratifikasi. Mengalihkan pemberian ke kegiatan sosial tidak menghapus asal pemberiannya."
  },

  // ─── Soal 68 · Pelayanan Publik ───
  {
    id: 68, kategori: "TKP", jenis: "Pelayanan Publik",
    teks: "Sebuah video yang menyebut petugas loket instansi Anda meminta biaya tambahan beredar dan telah ditonton puluhan ribu kali. Video itu tidak menyebut nama petugas, belum diverifikasi, dan atasan meminta Anda tidak menanggapi karena dianggap akan memperbesar masalah.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Memeriksa rekaman pelayanan untuk memastikan tuduhan itu benar, lalu menunggu atasan memutuskan langkah berikutnya.", poin: 4 },
      { huruf: "B", teks: "Mengabaikan unggahan itu karena penanganan informasi di media sosial bukan bagian dari tugas layanan Anda.", poin: 1 },
      { huruf: "C", teks: "Menunggu atasan menanggapi karena urusan komunikasi publik sepenuhnya menjadi kewenangan pimpinan instansi.", poin: 3 },
      { huruf: "D", teks: "Membalas unggahan tersebut dengan akun pribadi untuk menegaskan bahwa tuduhan biaya tambahan itu tidak benar.", poin: 2 },
      { huruf: "E", teks: "Menyusun kronologi berbasis bukti, mengusulkan kanal klarifikasi resmi, dan memeriksa apakah praktik itu benar terjadi di unit.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 4, B = 1, C = 3, D = 2, E = 5<br>Menangani krisis reputasi menuntut dua hal sekaligus: memastikan fakta dan menyediakan jalur klarifikasi resmi, tanpa melampaui kewenangan.<br>Memeriksa rekaman sudah tepat, tetapi berhenti sebelum ada tindakan komunikasi. Menyerahkan seluruh persoalan kepada pimpinan kurang tepat karena bukti di tingkat unit justru Anda yang pegang. Membalas dengan akun pribadi memperluas konflik dan menghilangkan bobot resmi. Mengabaikan unggahan membiarkan informasi keliru beredar tanpa koreksi."
  },

  // ─── Soal 69 · Pelayanan Publik ───
  {
    id: 69, kategori: "TKP", jenis: "Pelayanan Publik",
    teks: "Standar layanan menyebut berkas selesai dalam tiga hari kerja. Seorang warga membutuhkan surat keterangan untuk mendaftar beasiswa yang ditutup besok, tetapi satu dokumen persyaratannya masih diurus di kecamatan lain. Atasan Anda sedang di luar kota dan tidak dapat dihubungi.<br><br>Langkah yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Menjelaskan bahwa berkas belum dapat diproses dan menyarankan warga mengejar sendiri dokumen yang masih kurang ke kecamatan lain hari ini.", poin: 3 },
      { huruf: "B", teks: "Memverifikasi kekurangan melalui sistem atau surat keterangan sementara, memproses sebatas kewenangan, dan mencatat kekurangan.", poin: 5 },
      { huruf: "C", teks: "Menghubungi kecamatan terkait untuk mempercepat dokumen, lalu memproses berkas setelah dokumen itu diterima.", poin: 4 },
      { huruf: "D", teks: "Menyarankan warga meminta bantuan orang lain yang punya kenalan di kecamatan agar dokumen cepat selesai.", poin: 1 },
      { huruf: "E", teks: "Memproses berkas meskipun satu dokumen belum ada agar warga tidak kehilangan kesempatan mendaftar beasiswa.", poin: 2 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 3, B = 5, C = 4, D = 1, E = 2<br>Jalan yang sah untuk mempercepat tanpa memalsukan kelengkapan adalah verifikasi melalui sistem atau keterangan sementara, pemrosesan sebatas kewenangan, dan pencatatan kekurangan.<br>Menghubungi kecamatan juga solutif, tetapi bergantung pada kecepatan instansi lain sehingga tidak menjawab tenggat besok. Menyarankan warga mengejar sendiri dokumennya memindahkan seluruh beban kepada warga. Memproses berkas tidak lengkap tanpa dasar melanggar prosedur. Menyarankan jalan pintas personal bukan pelayanan, melainkan perantara."
  },

  // ─── Soal 70 · Pelayanan Publik ───
  {
    id: 70, kategori: "TKP", jenis: "Pelayanan Publik",
    teks: "Rekan satu loket dengan Anda sering meninggalkan meja pelayanan untuk urusan pribadi sehingga antrean warga menumpuk di mejanya. Ia bukan bawahan Anda, dan Anda mengetahui ia sedang menghadapi masalah keluarga.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menegurnya di depan warga yang sedang mengantre agar ia menyadari dampak perilakunya terhadap pelayanan.", poin: 2 },
      { huruf: "B", teks: "Melaporkan persoalan itu kepada atasan agar ada penanganan resmi, tanpa harus menyinggung perasaan rekan tersebut.", poin: 3 },
      { huruf: "C", teks: "Membiarkan keadaan itu karena meja pelayanan tersebut bukan tanggung jawab Anda dan bukan kewenangan Anda.", poin: 1 },
      { huruf: "D", teks: "Melayani sementara warga di meja rekan agar antrean tidak menumpuk, lalu mengajaknya bicara secara pribadi untuk mencari solusi.", poin: 5 },
      { huruf: "E", teks: "Mengajaknya berbicara secara pribadi tentang kesulitannya, tetapi tetap membiarkan antrean di mejanya menunggu sampai ia kembali.", poin: 4 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 2, B = 3, C = 1, D = 5, E = 4<br>Yang dibutuhkan adalah menutup dampak layanan saat ini dan menangani akar masalahnya sekaligus.<br>Mengajak bicara secara pribadi itu baik, tetapi membiarkan warga menunggu berarti dampak layanan dibiarkan. Melapor kepada atasan tanpa mencoba menyelesaikan di tingkat rekan kerja terkesan melepas tanggung jawab. Menegur di depan warga mempermalukan rekan dan memperkeruh keadaan. Membiarkan layanan memburuk dengan alasan batas tanggung jawab adalah pilihan terlemah."
  },

  // ─── Soal 71 · Pelayanan Publik ───
  {
    id: 71, kategori: "TKP", jenis: "Pelayanan Publik",
    teks: "Seorang warga tunanetra datang untuk mengurus dokumen dan tidak dapat membaca formulir yang disediakan. Fasilitas pendampingan bagi penyandang disabilitas di kantor Anda belum tersedia, dan pengadaan sarana pendampingan baru dapat diusulkan pada tahun anggaran berikutnya.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengisikan sendiri data pada formulir tanpa menanyakan keterangan warga agar warga tidak perlu repot menjawab.", poin: 1 },
      { huruf: "B", teks: "Meminta warga datang kembali bersama keluarga yang dapat membantu mengisi formulir agar datanya tidak keliru.", poin: 3 },
      { huruf: "C", teks: "Membacakan formulir, membantu pengisian sesuai keterangan warga, mencatat kebutuhan layanan khusus, dan mengusulkan prosedur pendampingan tetap.", poin: 5 },
      { huruf: "D", teks: "Membacakan dan membantu pengisian formulir, lalu menyerahkan urusan usulan fasilitas pendampingan kepada petugas lain yang menangani sarana kantor.", poin: 4 },
      { huruf: "E", teks: "Menyarankan warga memakai layanan daring di rumah dengan bantuan tetangga karena kantor belum punya fasilitas khusus.", poin: 2 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 1, B = 3, C = 5, D = 4, E = 2<br>Pelayanan ramah disabilitas menuntut penyesuaian yang bisa dilakukan hari itu, tanpa mengisi data atas nama warga.<br>Membantu lalu melepas upaya perbaikan ke petugas lain membuat kebutuhan serupa akan terulang. Meminta warga kembali bersama keluarga menunda layanan yang sebenarnya bisa dibantu. Menyarankan layanan daring mengandalkan akses dan bantuan yang belum tentu ada. Mengisi data tanpa keterangan warga berpotensi menghasilkan data yang salah."
  },

  // ─── Soal 72 · Pelayanan Publik ───
  {
    id: 72, kategori: "TKP", jenis: "Pelayanan Publik",
    teks: "Tanggal lahir seorang warga tercatat salah di sistem sehingga dokumen lain yang sudah ia urus menjadi tidak sinkron. Perbaikan data memerlukan verifikasi dokumen sumber dari instansi lain yang prosesnya memakan waktu, sementara warga menuntut perbaikan hari itu juga dan mengancam menyebarkan pengalamannya di media sosial.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Menjelaskan alasan verifikasi, menunjukkan alur dan perkiraan waktunya, membantu menyiapkan permohonan, dan memberi tiket pantauan.", poin: 5 },
      { huruf: "B", teks: "Mengajukan permohonan verifikasi ke instansi sumber dan menjanjikan warga akan dihubungi setelah prosesnya selesai.", poin: 4 },
      { huruf: "C", teks: "Meminta warga menuliskan keluhannya di buku tamu lalu menunggu arahan atasan pada hari kerja berikutnya.", poin: 1 },
      { huruf: "D", teks: "Mengubah data di sistem agar warga tenang, lalu meminta warga mengurus sendiri verifikasi dokumen sumbernya.", poin: 2 },
      { huruf: "E", teks: "Menjelaskan bahwa sistem tidak dapat diubah dan meminta warga bersabar menunggu hasil verifikasi sesuai urutan permohonan yang masuk.", poin: 3 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 5, B = 4, C = 1, D = 2, E = 3<br>Warga yang marah umumnya membutuhkan kepastian alur dan waktu, bukan janji kosong.<br>Mengajukan verifikasi sudah tepat, tetapi tanpa penjelasan alur dan tanpa bukti yang bisa dipantau warga. Menjelaskan bahwa sistem tidak dapat diubah benar secara prosedur, tetapi tidak membantu warga menyiapkan permohonan. Mengubah data sebelum verifikasi menciptakan data yang tidak sah. Menampung keluhan tanpa tindakan tidak menyelesaikan apa pun."
  },

  // ─── Soal 73 · Pelayanan Publik ───
  {
    id: 73, kategori: "TKP", jenis: "Pelayanan Publik",
    teks: "Lima belas menit sebelum jam layanan berakhir, masih ada enam warga menunggu. Anda sudah berjanji menjemput anak di sekolah, dan tidak ada petugas lain yang dapat menggantikan karena semua sudah pulang sesuai jadwal.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Melayani semua warga meskipun melewati jam layanan, sambil menelepon keluarga agar anak dijemput lebih dahulu oleh tetangga yang bisa dihubungi.", poin: 4 },
      { huruf: "B", teks: "Menutup loket tepat waktu tanpa penjelasan agar tidak terjadi kesalahpahaman soal jam layanan berikutnya.", poin: 1 },
      { huruf: "C", teks: "Meminta warga yang tersisa kembali besok karena jam layanan adalah aturan yang harus dipatuhi semua petugas.", poin: 2 },
      { huruf: "D", teks: "Melayani sampai jam layanan berakhir, lalu meminta warga yang belum terlayani untuk datang kembali besok pagi.", poin: 3 },
      { huruf: "E", teks: "Melayani semua warga yang sudah memegang nomor sambil mengoordinasikan petugas jaga atau penjemputan anak, lalu mencatat kebutuhan petugas.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 4, B = 1, C = 2, D = 3, E = 5<br>Menutup layanan saat warga sudah memegang nomor berarti meninggalkan pekerjaan yang sudah menjadi tanggung jawab hari itu, tetapi mengabaikan urusan keluarga juga bukan pilihan yang baik; yang dibutuhkan adalah koordinasi.<br>Melayani semua warga tetapi menyelesaikan urusan pribadi secara mendadak tanpa koordinasi berisiko pada layanan. Melayani sampai jam habis masih menolak warga yang sudah mengantre. Memakai aturan jam layanan untuk menutup tanggung jawab melemahkan pelayanan. Menutup loket tanpa penjelasan merusak citra instansi."
  },

  // ─── Soal 74 · Jejaring Kerja ───
  {
    id: 74, kategori: "TKP", jenis: "Jejaring Kerja",
    teks: "Program bersama dua instansi harus dilaporkan minggu depan. Instansi mitra belum mengirim data yang diminta meskipun surat resmi sudah dikirim dua kali. Anda mengetahui nomor pribadi salah satu pejabat di instansi itu dari kegiatan sebelumnya.<br><br>Langkah yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengirim surat ketiga dengan tembusan pimpinan kedua instansi agar permintaan data itu segera ditindaklanjuti.", poin: 3 },
      { huruf: "B", teks: "Menghubungi nomor pribadi pejabat tersebut dan memintanya mengirim data secepatnya karena tenggat sudah dekat.", poin: 2 },
      { huruf: "C", teks: "Menghubungi unit lain di instansi mitra untuk menanyakan siapa pejabat yang sebenarnya menangani data tersebut dan meminta nomor kontaknya.", poin: 4 },
      { huruf: "D", teks: "Menghubungi pejabat itu lewat saluran resmi, menanyakan kendala dan menawarkan format ringkas, lalu mengeskalasi lewat jalur kedinasan.", poin: 5 },
      { huruf: "E", teks: "Menyusun laporan dengan data yang ada dan menyebutkan bahwa instansi mitra tidak mengirim data yang diminta.", poin: 1 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 3, B = 2, C = 4, D = 5, E = 1<br>Tenggat bersama menuntut penyelesaian yang mempercepat hasil tanpa meninggalkan jalur kedinasan.<br>Mencari unit lain di instansi mitra masuk akal, tetapi belum menyentuh kendala intinya. Mengirim surat ketiga dengan pendekatan yang sama cenderung menghasilkan jawaban yang sama. Memakai nomor pribadi sebagai jalan utama membuat proses tidak terekam dan sulit dipertanggungjawabkan. Melaporkan kegagalan mitra tanpa upaya penyelamatan berarti menyerahkan hasil kerja bersama."
  },

  // ─── Soal 75 · Jejaring Kerja ───
  {
    id: 75, kategori: "TKP", jenis: "Jejaring Kerja",
    teks: "Sebuah organisasi masyarakat sipil menawarkan kerja sama pendataan warga prasejahtera. Data yang mereka miliki lebih lengkap, tetapi metode pendataannya tidak sepenuhnya sesuai prosedur instansi Anda, dan mereka ingin hasilnya dipublikasikan lebih dahulu.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Menolak kerja sama karena metode pendataannya tidak sesuai prosedur, lalu mencari data dari sumber lain.", poin: 2 },
      { huruf: "B", teks: "Menyepakati ruang lingkup tertulis, memverifikasi data sesuai prosedur, dan menyepakati waktu serta bentuk publikasi bersama.", poin: 5 },
      { huruf: "C", teks: "Menerima kerja sama apa adanya karena data mereka jauh lebih lengkap dan program harus segera berjalan.", poin: 3 },
      { huruf: "D", teks: "Meminta mereka menyerahkan seluruh data tanpa perjanjian tertulis agar instansi tidak terikat kewajiban apa pun.", poin: 1 },
      { huruf: "E", teks: "Menerima data mereka sebagai pembanding, sementara hasil dan waktu publikasi tetap mengikuti prosedur instansi Anda.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 2, B = 5, C = 3, D = 1, E = 4<br>Kerja sama dengan pihak luar dimungkinkan sejauh ada kesepakatan tertulis dan data tetap diverifikasi.<br>Menerima data sebagai pembanding tanpa kesepakatan yang mengikat meninggalkan risiko kepatuhan. Menerima apa adanya berarti membiarkan prosedur dilanggar. Menolak seluruhnya menutup peluang yang sebenarnya bisa ditata. Mengambil data tanpa perjanjian membuat instansi tidak punya dasar perlindungan bila terjadi masalah."
  },

  // ─── Soal 76 · Jejaring Kerja ───
  {
    id: 76, kategori: "TKP", jenis: "Jejaring Kerja",
    teks: "Anda memerlukan data dari unit lain untuk menyusun laporan. Kepala unit tersebut menolak memberi data karena menganggap datanya “wilayah” unitnya, padahal laporan Anda akan digunakan bersama.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Meminta atasan Anda memerintahkan unit tersebut menyerahkan data karena laporan itu akan dipakai bersama.", poin: 3 },
      { huruf: "B", teks: "Mengambil data dari sistem internal tanpa memberi tahu unit pemilik data agar laporan dapat segera selesai.", poin: 1 },
      { huruf: "C", teks: "Menyusun laporan dengan data terbatas dan menjelaskan kepada atasan bahwa unit tersebut menolak memberi data.", poin: 2 },
      { huruf: "D", teks: "Menyampaikan kebutuhan data melalui atasan sambil menyiapkan naskah kerja sama berbagi data agar ada dasar formal.", poin: 4 },
      { huruf: "E", teks: "Mengajak kepala unit membahas tujuan bersama laporan, menanyakan kekhawatirannya, lalu menyepakati cara berbagi data.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 3, B = 1, C = 2, D = 4, E = 5<br>Penolakan berbagi data biasanya berakar pada kekhawatiran kehilangan kewenangan, bukan pada datanya sendiri.<br>Menyiapkan dasar formal melalui atasan sudah benar, tetapi belum menyentuh kekhawatiran kepala unit. Meminta perintah atasan sepenuhnya bergantung pada tekanan. Menyusun laporan dengan data terbatas lalu melaporkan penolakan berarti menyerahkan kegagalan koordinasi ke atas. Mengambil data tanpa izin merusak kepercayaan antars unit."
  },

  // ─── Soal 77 · Jejaring Kerja ───
  {
    id: 77, kategori: "TKP", jenis: "Jejaring Kerja",
    teks: "Instansi Anda akan melatih 50 pelaku usaha mikro. Panitia internal menolak melibatkan asosiasi usaha mikro setempat karena kegiatan itu sudah dianggarkan dan dianggap tidak perlu pihak luar, sementara asosiasi tersebut bersedia menyediakan peserta, tempat, dan pendampingan pascapelatihan tanpa biaya.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengajak panitia menghitung manfaat dan risikonya, lalu mengusulkan kerja sama yang tidak mengubah anggaran.", poin: 5 },
      { huruf: "B", teks: "Mengikuti keputusan panitia karena anggaran kegiatan sudah ditetapkan dan pihak luar dianggap tidak perlu.", poin: 3 },
      { huruf: "C", teks: "Melaporkan panitia kepada atasan karena dianggap menghambat terbangunnya jejaring kerja dengan asosiasi.", poin: 1 },
      { huruf: "D", teks: "Meminta asosiasi menanggung seluruh biaya kegiatan agar anggaran instansi tidak perlu dibahas ulang.", poin: 2 },
      { huruf: "E", teks: "Melibatkan asosiasi secara informal sebagai peserta tanpa perjanjian tertulis agar kegiatan tetap berjalan.", poin: 4 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 5, B = 3, C = 1, D = 2, E = 4<br>Pelibatan pihak luar bisa diterima selama tidak melanggar ketentuan anggaran, dan keberatan panitia lebih baik diuji dengan data daripada diputuskan sepihak.<br>Melibatkan asosiasi secara informal tetap membuka peluang, tetapi tanpa perjanjian sehingga sulit dipertanggungjawabkan. Mengikuti keputusan panitia menutup jejaring hanya karena anggaran sudah ditetapkan. Meminta asosiasi menanggung seluruh biaya memindahkan beban secara tidak wajar. Melaporkan panitia menempuh jalur konflik tanpa mencoba menyelesaikan substansinya."
  },

  // ─── Soal 78 · Jejaring Kerja ───
  {
    id: 78, kategori: "TKP", jenis: "Jejaring Kerja",
    teks: "Anda ditunjuk memimpin tim lintas instansi. Sebagian anggota berusia lebih senior dan sudah dua kali tidak hadir rapat tanpa kabar sehingga keputusan penting tertunda.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengirim ringkasan rapat dan meminta mereka memberi keputusan tertulis di luar rapat agar keputusan tetap jalan tanpa menunggu rapat berikutnya.", poin: 4 },
      { huruf: "B", teks: "Meminta atasan Anda menegur anggota yang tidak hadir agar jadwal rapat berikutnya dipatuhi semua pihak.", poin: 2 },
      { huruf: "C", teks: "Menghubungi mereka secara pribadi untuk menanyakan kendala, menawarkan cara partisipasi lain, dan menyepakati komitmen kehadiran.", poin: 5 },
      { huruf: "D", teks: "Mengganti anggota yang tidak hadir dengan staf lain tanpa berkoordinasi dengan instansi asal mereka.", poin: 1 },
      { huruf: "E", teks: "Melanjutkan rapat dengan anggota yang hadir dan mencatat ketidakhadiran mereka dalam notulen rapat tim.", poin: 3 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 4, B = 2, C = 5, D = 1, E = 3<br>Ketidakhadiran anggota senior sering berkaitan dengan jadwal, kewenangan, atau perasaan tidak dilibatkan, sehingga penyebabnya perlu ditanyakan lebih dahulu.<br>Mengirim ringkasan dan meminta keputusan tertulis menjaga keputusan tetap berjalan, tetapi tidak membangun keterlibatan. Melanjutkan rapat sambil mencatat ketidakhadiran hanya merekam masalah. Meminta atasan menegur adalah eskalasi sebelum ada upaya penyelesaian. Mengganti anggota secara sepihak merusak hubungan antarinstansi."
  },

  // ─── Soal 79 · Jejaring Kerja ───
  {
    id: 79, kategori: "TKP", jenis: "Jejaring Kerja",
    teks: "Vendor yang sudah menjadi mitra selama lima tahun terlambat menyerahkan pekerjaan. Keterlambatan itu membuat jadwal kegiatan bergeser. Vendor mengaku kekurangan tenaga kerja dan meminta toleransi agar tidak dikenai sanksi.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Menutupi keterlambatan itu dalam laporan agar vendor tidak dikenai sanksi dan kerja sama tetap berjalan.", poin: 1 },
      { huruf: "B", teks: "Menerapkan ketentuan sanksi sambil membantu vendor menyusun rencana penyelesaian pekerjaan yang realistis sesuai sisa waktu kontrak.", poin: 4 },
      { huruf: "C", teks: "Memberi toleransi tanpa catatan karena hubungan baik dengan vendor perlu dijaga untuk kegiatan berikutnya.", poin: 3 },
      { huruf: "D", teks: "Mendokumentasikan keterlambatan sesuai ketentuan, menetapkan langkah perbaikan bertenggat, dan tetap membuka komunikasi.", poin: 5 },
      { huruf: "E", teks: "Mengakhiri kontrak segera dan mencari vendor pengganti agar jadwal kegiatan lain tidak ikut terganggu.", poin: 2 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 1, B = 4, C = 3, D = 5, E = 2<br>Menjaga hubungan baik tidak boleh berarti menghapus catatan kinerja mitra.<br>Menerapkan sanksi sambil membantu perbaikan sudah tegas, tetapi kurang menekankan dokumentasi dan evaluasi kerja sama ke depan. Memberi toleransi tanpa catatan membuat masalah tidak terukur dan sulit dipertanggungjawabkan. Mengakhiri kontrak secara tergesa mengganggu kegiatan yang sedang berjalan. Menutupi keterlambatan membuat laporan tidak jujur."
  },

  // ─── Soal 80 · Jejaring Kerja ───
  {
    id: 80, kategori: "TKP", jenis: "Jejaring Kerja",
    teks: "Anda menjadi penghubung program di daerah dengan jaringan internet terbatas. Mitra lokal hanya dapat berkomunikasi melalui pesan singkat pada jam tertentu dan sering terlambat membalas, sementara laporan pusat harus dikirim setiap minggu.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Melaporkan keterbatasan jaringan sebagai alasan resmi keterlambatan laporan mingguan kepada pusat.", poin: 2 },
      { huruf: "B", teks: "Menyepakati jadwal dan format komunikasi sesuai keterbatasan mitra, memakai saluran alternatif, dan menetapkan pengganti.", poin: 5 },
      { huruf: "C", teks: "Menyepakati jadwal komunikasi tetap dengan mitra dan mengirim format laporan singkat yang mudah diisi melalui pesan singkat.", poin: 4 },
      { huruf: "D", teks: "Mengirim pengingat berulang setiap hari agar mitra merasa perlu lebih cepat membalas pesan Anda.", poin: 3 },
      { huruf: "E", teks: "Meminta pusat menurunkan standar pelaporan mingguan agar sesuai dengan kondisi jaringan di daerah.", poin: 1 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 2, B = 5, C = 4, D = 3, E = 1<br>Keterbatasan jaringan harus dijawab dengan kesepakatan kerja, bukan dengan menurunkan mutu laporan atau menambah tekanan.<br>Menyepakati jadwal dan format singkat sudah membantu, tetapi belum menyiapkan pengganti bila mitra tidak terjangkau. Pengingat harian menambah tekanan tanpa memperbaiki cara berkomunikasi. Melaporkan keterbatasan sebagai alasan membuat masalah berulang tiap pekan. Meminta pusat menurunkan standar mengorbankan mutu."
  },

  // ─── Soal 81 · Jejaring Kerja ───
  {
    id: 81, kategori: "TKP", jenis: "Jejaring Kerja",
    teks: "Sebuah lembaga menawarkan dukungan dana dan jaringan luas untuk program literasi digital instansi Anda. Penelusuran Anda menunjukkan lembaga itu pernah terlibat sengketa karena menyalin program mitra lain tanpa izin.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Menerima dukungan dana karena kebutuhan program mendesak, dengan pengawasan internal yang lebih ketat.", poin: 3 },
      { huruf: "B", teks: "Meneruskan tawaran ke atasan tanpa menyampaikan temuan rekam jejak lembaga agar keputusan cepat diambil.", poin: 1 },
      { huruf: "C", teks: "Menerima dukungan dengan perjanjian tertulis yang mengatur kepemilikan program dan penyelesaian sengketa.", poin: 4 },
      { huruf: "D", teks: "Menolak tawaran itu dan memutus komunikasi agar instansi tidak tercemar rekam jejak lembaga itu tanpa perlu pembahasan lanjutan.", poin: 2 },
      { huruf: "E", teks: "Menyampaikan temuan rekam jejak kepada pimpinan, mengusulkan perjanjian yang melindungi hak instansi, dan menetapkan batas.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 3, B = 1, C = 4, D = 2, E = 5<br>Dukungan sumber daya tidak menghapus kebutuhan uji tuntas atas rekam jejak mitra.<br>Menyiapkan perjanjian sudah merupakan pengaman yang baik, tetapi rekam jejak mitra tidak pernah dibahas dengan pimpinan sehingga keputusan diambil tanpa informasi lengkap. Menerima dengan pengawasan internal tetap meninggalkan risiko hukum. Menolak dan memutus komunikasi menutup peluang tanpa kajian. Meneruskan tawaran tanpa menyampaikan temuan menyembunyikan informasi penting dari pengambil keputusan."
  },

  // ─── Soal 82 · Sosial Budaya ───
  {
    id: 82, kategori: "TKP", jenis: "Sosial Budaya",
    teks: "Rekan kerja baru Anda berasal dari daerah dengan kebiasaan berbicara sangat langsung. Beberapa anggota tim merasa tersinggung dan mulai menjauhinya, bahkan ada yang menganggapnya tidak sopan.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menjelaskan bahwa gaya bicara itu dipengaruhi latar budaya, mengajak tim menilai maksudnya, dan membantu rekan baru menyesuaikan diri.", poin: 5 },
      { huruf: "B", teks: "Membiarkan tim menyelesaikan sendiri persoalan itu agar Anda tidak dianggap ikut campur urusan orang lain.", poin: 2 },
      { huruf: "C", teks: "Membela rekan baru di depan tim dengan menyalahkan anggota tim yang tersinggung oleh cara bicaranya.", poin: 1 },
      { huruf: "D", teks: "Menasihati rekan baru agar mengubah cara bicaranya supaya lebih mudah diterima oleh anggota tim yang lain.", poin: 3 },
      { huruf: "E", teks: "Menjadi perantara dengan menyampaikan kepada rekan baru bahwa beberapa anggota tim tersinggung oleh cara bicaranya, tanpa menjelaskan latar budayanya.", poin: 4 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Sosial Budaya<br>A = 5, B = 2, C = 1, D = 3, E = 4<br>Konflik di sini bersumber dari perbedaan cara bicara, bukan dari niat buruk, sehingga yang perlu diluruskan adalah tafsir atas maksudnya.<br>Menjadi perantara sudah membantu, tetapi hanya menyampaikan keluhan sehingga prasangka tim tidak diluruskan. Menasihati rekan baru agar berubah menuntut penyesuaian satu arah. Membiarkan tim menyelesaikan sendiri membuat prasangka mengeras. Membela dengan menyalahkan tim justru memperlebar konflik."
  },

  // ─── Soal 83 · Sosial Budaya ───
  {
    id: 83, kategori: "TKP", jenis: "Sosial Budaya",
    teks: "Anda memimpin rapat dengan peserta dari berbagai latar budaya. Peserta yang lebih muda dan berasal dari daerah berbeda hampir tidak pernah berpendapat, sementara peserta senior mendominasi. Keputusan rapat harus mempertimbangkan semua masukan.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengubah cara pengambilan masukan dengan meminta usulan tertulis sebelum rapat agar peserta kurang vokal punya ruang.", poin: 4 },
      { huruf: "B", teks: "Meminta peserta yang lebih muda menyampaikan pendapat karena semua peserta rapat punya hak yang sama.", poin: 3 },
      { huruf: "C", teks: "Menjelaskan bahwa setiap masukan dibutuhkan, membuka jalur tertulis, dan menanyakan pendapat peserta secara bergilir.", poin: 5 },
      { huruf: "D", teks: "Memutuskan hasil rapat berdasarkan suara terbanyak tanpa memastikan semua pihak sudah memberi masukan.", poin: 1 },
      { huruf: "E", teks: "Mengandalkan masukan peserta senior karena pengalamannya lebih banyak dan pernah menangani program serupa.", poin: 2 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Sosial Budaya<br>A = 4, B = 3, C = 5, D = 1, E = 2<br>Peserta yang diam belum tentu tidak punya pendapat; ia bisa menahan diri karena hierarki atau kebiasaan budaya.<br>Mengubah cara pengambilan masukan sudah tepat arahnya, tetapi belum menangani hambatan hierarki yang membuat peserta muda bungkam. Meminta mereka berbicara secara langsung menempatkan mereka pada posisi yang justru dihindari. Mengandalkan peserta senior mengabaikan masukan yang dibutuhkan. Memutuskan lewat suara terbanyak tanpa memastikan keterwakilan menghasilkan keputusan yang tidak utuh."
  },

  // ─── Soal 84 · Sosial Budaya ───
  {
    id: 84, kategori: "TKP", jenis: "Sosial Budaya",
    teks: "Di sebuah desa, sebagian warga menolak program imunisasi karena meyakini penyakit dapat dicegah dengan cara yang diwariskan leluhur. Tokoh adat setempat belum menentukan sikap, dan tenggat pencapaian program tinggal dua minggu.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menyampaikan bahwa penolakan terhadap program akan berakibat sanksi administratif bagi desa tersebut.", poin: 1 },
      { huruf: "B", teks: "Meminta tokoh adat dan tenaga kesehatan setempat menjelaskan manfaat program kepada warga secara bersama-sama.", poin: 4 },
      { huruf: "C", teks: "Melanjutkan program dengan sasaran warga yang sudah bersedia agar target imunisasi tetap tercapai.", poin: 2 },
      { huruf: "D", teks: "Mengajak tokoh adat dan tenaga kesehatan berdialog, memahami alasan penolakan, lalu menyesuaikan cara penyampaian.", poin: 5 },
      { huruf: "E", teks: "Melaporkan penolakan warga sebagai hambatan program dan meminta perpanjangan tenggat pencapaian sasaran.", poin: 3 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Sosial Budaya<br>A = 1, B = 4, C = 2, D = 5, E = 3<br>Penolakan berbasis kebiasaan lokal paling efektif dijawab dengan dialog yang melibatkan tokoh yang dipercaya warga, bukan dengan tenggat atau sanksi.<br>Melibatkan tokoh dan tenaga kesehatan sudah tepat, tetapi belum menggali alasan penolakan sehingga cara penyampaiannya bisa tetap ditolak. Melaporkan hambatan memindahkan persoalan ke atas. Mengejar target pada kelompok yang mudah membuat warga lain tidak terlayani. Menambah tekanan administratif memperkeras penolakan."
  },

  // ─── Soal 85 · Sosial Budaya ───
  {
    id: 85, kategori: "TKP", jenis: "Sosial Budaya",
    teks: "Jadwal dinas unit Anda berubah mendadak. Seorang rekan yang sedang berpuasa menurut keyakinannya meminta jadwal siang dikurangi, sementara rekan lain yang merayakan hari besar keagamaan meminta libur pada tanggal yang sama. Pekerjaan tidak boleh terhenti.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Meminta keduanya mengalah dan tetap masuk sesuai jadwal awal karena pekerjaan unit lebih penting.", poin: 2 },
      { huruf: "B", teks: "Memetakan kebutuhan ibadah dan hari besar semua anggota, menyusun jadwal bergilir, dan menjaga beban kerja tetap seimbang.", poin: 5 },
      { huruf: "C", teks: "Mengabulkan permintaan yang lebih dahulu diajukan agar adil berdasarkan urutan pengajuan, bukan isi permintaan.", poin: 3 },
      { huruf: "D", teks: "Meminta kesediaan sukarela anggota lain menggantikan, lalu memberikan kompensasi waktu pengganti di lain hari.", poin: 4 },
      { huruf: "E", teks: "Mempertimbangkan permintaan berdasarkan keyakinan mayoritas di unit agar tidak menimbulkan kecemburuan.", poin: 1 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Sosial Budaya<br>A = 2, B = 5, C = 3, D = 4, E = 1<br>Keadilan jadwal di unit yang beragam diukur dari kebutuhan semua anggota, bukan dari urutan permintaan atau jumlah mayoritas.<br>Meminta kesediaan sukarela dengan kompensasi cukup baik, tetapi bergantung pada kebaikan pihak lain dan beban bisa menumpuk pada orang yang sama. Mengabulkan berdasarkan urutan pengajuan bukan dasar yang adil. Meminta keduanya mengalah mengabaikan hak beribadah. Mendahulukan keyakinan mayoritas menimbulkan ketidakadilan yang nyata."
  },

  // ─── Soal 86 · Sosial Budaya ───
  {
    id: 86, kategori: "TKP", jenis: "Sosial Budaya",
    teks: "Sebuah pesan berantai menyebut bahwa sekelompok warga dari suku tertentu akan “menguasai” pasar desa. Ketegangan mulai muncul, beberapa warga memasang spanduk penolakan, dan Anda bertugas di kecamatan tersebut.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menghindari pertemuan warga agar tidak dianggap memihak salah satu kelompok yang berselisih.", poin: 1 },
      { huruf: "B", teks: "Memverifikasi sumber pesan bersama aparat desa dan tokoh masyarakat, lalu menjelaskan hasilnya kepada warga.", poin: 4 },
      { huruf: "C", teks: "Meminta warga menurunkan spanduk penolakan agar situasi tidak memanas dan warga kembali tenang.", poin: 3 },
      { huruf: "D", teks: "Menunggu aparat keamanan bertindak karena urusan ketertiban umum bukan kewenangan petugas kecamatan.", poin: 2 },
      { huruf: "E", teks: "Memverifikasi pesan bersama aparat dan tokoh, memfasilitasi pertemuan lintas kelompok, dan melaporkan potensi konflik.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Sosial Budaya<br>A = 1, B = 4, C = 3, D = 2, E = 5<br>Informasi yang memicu ketegangan harus diverifikasi dan diluruskan melalui forum yang dipercaya warga.<br>Verifikasi dan penjelasan sudah tepat, tetapi tanpa mempertemukan kelompok ketegangan bisa bertahan. Meminta spanduk diturunkan hanya menekan gejala. Menunggu aparat keamanan menyerahkan persoalan yang masih bisa dicegah lebih awal. Menghindari pertemuan membuat ruang informasi dikuasai pesan yang belum terverifikasi."
  },

  // ─── Soal 87 · Sosial Budaya ───
  {
    id: 87, kategori: "TKP", jenis: "Sosial Budaya",
    teks: "Anda dipindahtugaskan ke daerah yang adat dan bahasanya berbeda. Warga setempat menyambut dengan sopan tetapi belum terbuka dalam urusan program, dan beberapa istilah dalam sosialisasi Anda membuat mereka salah paham.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Mempelajari adat dan istilah setempat, melibatkan tokoh atau staf lokal sebagai pendamping, dan menyesuaikan cara sosialisasi.", poin: 5 },
      { huruf: "B", teks: "Menyampaikan salah paham itu kepada pimpinan sebagai kendala adaptasi di daerah penugasan baru.", poin: 3 },
      { huruf: "C", teks: "Menggunakan bahasa resmi dalam semua kegiatan agar tidak terjadi salah tafsir di antara warga.", poin: 2 },
      { huruf: "D", teks: "Melanjutkan program sesuai rencana karena masyarakat akan memahami maksudnya seiring berjalannya waktu dan sosialisasi tidak perlu diubah.", poin: 1 },
      { huruf: "E", teks: "Meminta staf lokal menyampaikan seluruh sosialisasi agar warga lebih mudah memahami isi program.", poin: 4 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Sosial Budaya<br>A = 5, B = 3, C = 2, D = 1, E = 4<br>Adaptasi budaya menuntut kemauan belajar, bukan sekadar memindahkan tugas komunikasi kepada orang lain.<br>Meminta staf lokal menyampaikan seluruh sosialisasi praktis, tetapi membuat Anda tidak pernah membangun pemahaman dan kepercayaan sendiri. Melaporkan kendala tanpa mengatasinya tidak mengubah apa pun. Memakai bahasa resmi sepenuhnya justru menjauhkan warga. Melanjutkan tanpa penyesuaian membiarkan kesalahpahaman berlanjut."
  },

  // ─── Soal 88 · Sosial Budaya ───
  {
    id: 88, kategori: "TKP", jenis: "Sosial Budaya",
    teks: "Seorang rekan kerja pengguna kursi roda harus mengikuti rapat di lantai tiga. Gedung kantor Anda belum memiliki lift, dan rapat itu hanya dapat dilakukan hari ini karena seluruh peserta sudah dijadwalkan hadir.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Meminta dua rekan membantu mengangkat kursi roda ke lantai tiga agar rekan tersebut dapat mengikuti rapat.", poin: 3 },
      { huruf: "B", teks: "Mengikutkan rekan tersebut melalui panggilan video dari lantai dasar agar tidak merepotkan peserta lain.", poin: 2 },
      { huruf: "C", teks: "Mengusulkan rapat dilaksanakan di ruang yang aksesibel hari itu, dan menyampaikan kebutuhan penyesuaian gedung untuk berikutnya.", poin: 5 },
      { huruf: "D", teks: "Memindahkan rapat ke ruang lantai dasar dengan menyampaikan alasan pemindahan kepada seluruh peserta rapat agar semua dapat hadir.", poin: 4 },
      { huruf: "E", teks: "Menyarankan rekan tersebut tidak menghadiri rapat dan cukup membaca notulen yang dibagikan setelah rapat.", poin: 1 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Sosial Budaya<br>A = 3, B = 2, C = 5, D = 4, E = 1<br>Aksesibilitas adalah tanggung jawab penyelenggara kegiatan, bukan beban rekan yang bersangkutan.<br>Memindahkan rapat sudah menyelesaikan hari itu, tetapi tidak menyiapkan perbaikan sehingga persoalan berulang. Mengangkat kursi roda secara manual berisiko dan tidak menjaga martabat. Mengikutkan lewat panggilan video memisahkan rekan dari forum. Menyarankan tidak hadir sama dengan mengeluarkannya dari rapat."
  },

  // ─── Soal 89 · Sosial Budaya ───
  {
    id: 89, kategori: "TKP", jenis: "Sosial Budaya",
    teks: "Unit Anda memiliki target bulanan yang ketat. Sebagian anggota tim meminta waktu untuk menjalankan ibadah pada jam kerja, sementara satu anggota tidak merayakan hari raya apa pun dan merasa selalu menjadi pihak yang mengalah saat pembagian jadwal.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menunda pembahasan jadwal hingga ada keluhan resmi agar tidak menimbulkan perdebatan di dalam tim.", poin: 2 },
      { huruf: "B", teks: "Menetapkan jadwal yang sama untuk semua anggota tanpa mempertimbangkan kebutuhan ibadah masing-masing.", poin: 1 },
      { huruf: "C", teks: "Membuat kesepakatan jadwal yang mempertimbangkan kebutuhan semua anggota, termasuk waktu pengganti bagi yang menutup kekosongan.", poin: 4 },
      { huruf: "D", teks: "Memetakan kebutuhan semua anggota tanpa membedakan keyakinan, menyusun jadwal bergilir, dan membagi beban secara transparan.", poin: 5 },
      { huruf: "E", teks: "Mengabulkan permintaan waktu ibadah bagi yang mengajukan, dengan syarat pekerjaan tetap selesai tepat waktu.", poin: 3 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Sosial Budaya<br>A = 2, B = 1, C = 4, D = 5, E = 3<br>Jadwal yang adil bukan jadwal yang sama rata, melainkan jadwal yang mempertimbangkan kebutuhan semua orang secara transparan.<br>Kesepakatan dengan waktu pengganti sudah baik, tetapi belum menjamin beban dan target terbagi secara transparan. Mengabulkan permintaan yang masuk membuat kekosongan menumpuk pada anggota yang tidak mengajukan. Menunda sampai ada keluhan resmi membiarkan ketidakadilan berjalan. Menetapkan jadwal sama rata mengabaikan keragaman kebutuhan dan justru terasa tidak adil."
  },

  // ─── Soal 90 · Adaptasi TIK ───
  {
    id: 90, kategori: "TKP", jenis: "Adaptasi TIK",
    teks: "Instansi Anda mewajibkan penggunaan aplikasi baru untuk pelaporan. Seorang rekan senior yang sudah 20 tahun bekerja menolak memakainya karena merasa aplikasi lama lebih cepat, dan ia tetap mengirim laporan dalam bentuk berkas cetak.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengerjakan pelaporan rekan tersebut melalui aplikasi agar kewajiban pelaporan unit tetap terpenuhi selama ia belum memakainya sendiri.", poin: 4 },
      { huruf: "B", teks: "Mendampingi rekan tersebut mencoba aplikasi dengan data laporannya sendiri, menunjukkan manfaatnya, dan membantu sampai mandiri.", poin: 5 },
      { huruf: "C", teks: "Mengisi laporan rekan tersebut di aplikasi tanpa memberitahunya agar tidak terjadi konflik di unit.", poin: 1 },
      { huruf: "D", teks: "Melaporkan rekan tersebut kepada atasan karena tidak mematuhi kebijakan penggunaan aplikasi baru.", poin: 3 },
      { huruf: "E", teks: "Membiarkan rekan tersebut memakai cara lama karena penerapan aplikasi bukan tanggung jawab Anda.", poin: 2 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 4, B = 5, C = 1, D = 3, E = 2<br>Penolakan terhadap teknologi baru biasanya berkurang setelah orang merasakan manfaatnya sendiri, bukan setelah diperintah.<br>Mengerjakan laporan rekan tersebut menyelesaikan kewajiban unit, tetapi ia tetap tidak mampu memakai aplikasi. Melaporkan langsung kepada atasan menutup peluang pendampingan. Membiarkan cara lama membuat kebijakan tidak berjalan. Mengisi diam-diam menyembunyikan masalah kompetensi."
  },

  // ─── Soal 91 · Adaptasi TIK ───
  {
    id: 91, kategori: "TKP", jenis: "Adaptasi TIK",
    teks: "Rekan kerja mengirim daftar data pribadi 300 warga melalui aplikasi pesan pribadi kepada Anda agar laporan cepat selesai. Data itu memuat nomor induk, alamat, dan nomor telepon.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Menerima data itu, tetapi menghapus percakapan setelah laporan selesai agar tidak tersimpan di telepon.", poin: 2 },
      { huruf: "B", teks: "Menerima data, lalu meminta rekan tersebut mengirim ulang melalui saluran resmi untuk kelengkapan administrasi.", poin: 4 },
      { huruf: "C", teks: "Meneruskan data itu ke grup tim agar semua anggota dapat mengolahnya dan laporan cepat selesai.", poin: 1 },
      { huruf: "D", teks: "Menerima data itu dan menyimpannya di komputer kerja karena sudah menjadi kebutuhan pekerjaan dan hanya dipakai bulan ini.", poin: 3 },
      { huruf: "E", teks: "Menolak menerima lewat saluran pribadi, meminta data dikirim melalui sistem resmi berakses terbatas, dan menjelaskan risikonya.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 2, B = 4, C = 1, D = 3, E = 5<br>Data pribadi tidak boleh berpindah melalui saluran yang tidak terkendali, sekalipun untuk mempercepat pekerjaan.<br>Menerima lalu meminta kiriman ulang berarti paparan sudah terjadi sebelum diperbaiki. Menyimpan di komputer kerja tetap memakai saluran pribadi, hanya berbeda tempat penyimpanan. Menerima lalu menghapus percakapan tidak menghapus jejak data. Meneruskan ke grup tim melipatgandakan risiko kebocoran."
  },

  // ─── Soal 92 · Adaptasi TIK ───
  {
    id: 92, kategori: "TKP", jenis: "Adaptasi TIK",
    teks: "Saat menguji aplikasi layanan internal, Anda menemukan bahwa siapa pun yang mengganti nomor pada tautan dapat melihat data permohonan orang lain. Belum ada kanal pelaporan kerentanan di instansi Anda.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Melaporkan temuan kepada pengelola aplikasi dan atasan, menyertakan langkah reproduksi, dan mengusulkan penutupan akses sementara.", poin: 5 },
      { huruf: "B", teks: "Mendokumentasikan temuan untuk dilaporkan pada penyusunan laporan tahunan unit pelayanan.", poin: 2 },
      { huruf: "C", teks: "Membagikan temuan di grup internal agar rekan lain berhati-hati saat membuka data permohonan.", poin: 3 },
      { huruf: "D", teks: "Mencoba membuka lebih banyak data untuk memastikan seberapa besar kerentanan aplikasi tersebut.", poin: 1 },
      { huruf: "E", teks: "Melaporkan temuan kepada pengelola aplikasi secara lisan dan menyarankan agar celah itu segera diperbaiki sebelum pengguna lain menemukannya.", poin: 4 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 5, B = 2, C = 3, D = 1, E = 4<br>Kerentanan yang ditemukan harus dilaporkan melalui jalur resmi dan tidak dieksploitasi lebih jauh.<br>Laporan lisan tanpa langkah pengamanan memperlambat perbaikan. Membagikan temuan di grup internal berpotensi menyebarkan celah tersebut. Mendokumentasikan untuk laporan tahunan terlalu lambat untuk risiko yang sedang berjalan. Menguji lebih jauh pada data orang lain justru melanggar hak subjek data."
  },

  // ─── Soal 93 · Adaptasi TIK ───
  {
    id: 93, kategori: "TKP", jenis: "Adaptasi TIK",
    teks: "Untuk mengejar tenggat, seorang anggota tim menyalin seluruh data peserta pelatihan, termasuk catatan kesehatan, ke layanan kecerdasan buatan daring agar laporannya cepat selesai.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Meminta anggota tim menghapus unggahan setelah laporan selesai dan tidak mengulanginya lagi.", poin: 4 },
      { huruf: "B", teks: "Membiarkan karena hasilnya lebih cepat dan data itu hanya dipakai sementara untuk laporan.", poin: 3 },
      { huruf: "C", teks: "Mengingatkan bahwa data pribadi tidak boleh diunggah ke layanan publik, menghentikan prosesnya, dan mengarahkan ke alat resmi.", poin: 5 },
      { huruf: "D", teks: "Meminta anggota tim menyalin hanya sebagian data agar risiko kebocoran bisa dikurangi.", poin: 2 },
      { huruf: "E", teks: "Melaporkan anggota tim tersebut kepada atasan tanpa menghentikan unggahan karena proses itu sudah berjalan dan tidak dapat dihentikan.", poin: 1 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 4, B = 3, C = 5, D = 2, E = 1<br>Data pribadi, apalagi catatan kesehatan, tidak boleh diunggah ke layanan publik yang tidak disetujui instansi.<br>Meminta menghapus setelah selesai berarti unggahan tetap terjadi dan tidak ada jaminan data benar-benar hilang. Menyalin sebagian data mengurangi jumlah, tetapi tidak menghilangkan risiko. Membiarkan dengan alasan kecepatan membenarkan pelanggaran. Melapor tanpa menghentikan proses membiarkan paparan berlanjut."
  },

  // ─── Soal 94 · Adaptasi TIK ───
  {
    id: 94, kategori: "TKP", jenis: "Adaptasi TIK",
    teks: "Anda menerima surel yang tampak berasal dari bagian keuangan, meminta Anda membuka tautan untuk memperbarui data rekening gaji hari itu juga. Surel itu memakai logo instansi dan menyebut nama atasan Anda dengan benar.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Membuka tautan untuk memeriksa isinya, lalu menutupnya jika tampilan halaman mencurigakan dan tidak memasukkan data apa pun.", poin: 3 },
      { huruf: "B", teks: "Mengisi data rekening melalui tautan itu agar gaji bulan ini tidak terlambat dibayarkan.", poin: 1 },
      { huruf: "C", teks: "Tidak membuka tautan dan meneruskan surel itu kepada tim teknologi informasi untuk diperiksa lebih lanjut.", poin: 4 },
      { huruf: "D", teks: "Tidak membuka tautan, memverifikasi ke bagian keuangan lewat saluran resmi, melapor ke tim TI, dan mengingatkan rekan lain.", poin: 5 },
      { huruf: "E", teks: "Meneruskan surel ke rekan kerja untuk menanyakan apakah mereka menerima surel serupa hari itu.", poin: 2 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 3, B = 1, C = 4, D = 5, E = 2<br>Surel yang meminta data sensitif dengan tekanan waktu adalah pola phishing yang khas.<br>Tidak mengklik dan melapor sudah benar, tetapi belum memverifikasi ke bagian keuangan dan belum memperingatkan orang lain. Membuka tautan untuk memeriksa isinya berisiko menjalankan kode berbahaya. Meneruskan ke rekan kerja menyebarkan surel mencurigakan. Mengisi data rekening menyerahkan informasi sensitif kepada pihak yang belum terverifikasi."
  },

  // ─── Soal 95 · Adaptasi TIK ───
  {
    id: 95, kategori: "TKP", jenis: "Adaptasi TIK",
    teks: "Koneksi internet di aula tempat Anda mempresentasikan hasil program terputus total, padahal presentasi memakai data daring dan sebagian besar peserta sudah hadir.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menampilkan data dari ingatan tanpa memberi tahu peserta bahwa angkanya belum terverifikasi dan mungkin berbeda dari data resmi.", poin: 1 },
      { huruf: "B", teks: "Menyampaikan materi dengan bahan yang sudah diunduh, menjelaskan data secara lisan, dan mencatat bagian yang perlu ditunjukkan.", poin: 5 },
      { huruf: "C", teks: "Membatalkan presentasi dan menjadwalkan ulang karena data daring tidak dapat ditampilkan.", poin: 2 },
      { huruf: "D", teks: "Berbagi hotspot dari telepon seluler pribadi agar presentasi tetap berjalan sesuai jadwal.", poin: 4 },
      { huruf: "E", teks: "Menunda presentasi sampai koneksi internet pulih dan meminta peserta menunggu di dalam aula.", poin: 3 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 1, B = 5, C = 2, D = 4, E = 3<br>Presentasi di depan peserta yang sudah hadir tidak boleh berhenti hanya karena koneksi terputus.<br>Berbagi hotspot solutif, tetapi rapuh karena bergantung pada kuota dan kekuatan sinyal. Menunda tanpa batas waktu membuang kesempatan yang sudah tersedia. Membatalkan kegiatan yang sudah berjalan merugikan peserta. Menyampaikan angka dari ingatan tanpa keterangan berisiko menyesatkan."
  },

  // ─── Soal 96 · Adaptasi TIK ───
  {
    id: 96, kategori: "TKP", jenis: "Adaptasi TIK",
    teks: "Anda menemukan cara memakai perangkat otomatisasi untuk menyusun rekap laporan bulanan. Cara itu memotong waktu kerja dari dua hari menjadi dua jam, tetapi berbeda dari prosedur kerja yang berlaku dan belum pernah diuji untuk data resmi.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menggunakan cara itu untuk laporan resmi karena hasilnya lebih cepat dan masih dapat diperiksa ulang.", poin: 2 },
      { huruf: "B", teks: "Memakai cara itu untuk rekap pribadi, tetapi laporan resmi tetap disusun dengan prosedur yang berlaku.", poin: 3 },
      { huruf: "C", teks: "Menguji cara itu pada data lama yang sudah diketahui hasilnya, lalu menyampaikan hasilnya kepada atasan agar ia menilai kelayakannya.", poin: 4 },
      { huruf: "D", teks: "Menyimpan cara itu untuk diri sendiri agar tidak menimbulkan pertanyaan tentang prosedur kerja.", poin: 1 },
      { huruf: "E", teks: "Menguji cara itu pada data lama, mendokumentasikan langkah dan batasannya, lalu mengusulkan perubahan prosedur lewat atasan.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 2, B = 3, C = 4, D = 1, E = 5<br>Otomatisasi yang mengubah cara kerja perlu diuji dan disahkan, bukan hanya cepat.<br>Menguji lalu melapor sudah tepat, tetapi tanpa dokumentasi dan usulan perubahan cara itu tidak akan pernah dipakai resmi. Membatasi pada rekap pribadi menghilangkan manfaat bagi unit. Memakai cara yang belum diuji untuk data resmi berisiko pada keabsahan laporan. Menyembunyikan cara kerja membuat hasilnya tidak dapat diperiksa."
  },

  // ─── Soal 97 · Profesionalisme ───
  {
    id: 97, kategori: "TKP", jenis: "Profesionalisme",
    teks: "Saat memeriksa ulang laporan yang sudah ditandatangani atasan, Anda menemukan satu angka yang salah dan berpotensi memengaruhi keputusan anggaran tahun depan. Laporan itu sudah dikirim kepada pimpinan daerah.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menyampaikan temuan kepada atasan dengan bukti perhitungan, menyiapkan draf perbaikan, dan mengusulkan koreksi resmi.", poin: 5 },
      { huruf: "B", teks: "Menyimpan temuan itu sampai ada pihak lain yang mempersoalkan angka dalam laporan tersebut.", poin: 1 },
      { huruf: "C", teks: "Menunggu atasan menyadari sendiri agar Anda tidak dianggap mencampuri pekerjaan yang bukan tugas Anda.", poin: 2 },
      { huruf: "D", teks: "Memberi tahu atasan secara lisan bahwa ada kemungkinan kesalahan, tanpa menyiapkan draf perbaikan.", poin: 4 },
      { huruf: "E", teks: "Memperbaiki angka itu pada berkas pribadi Anda tanpa memberi tahu siapa pun karena laporan sudah dikirim.", poin: 3 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Profesionalisme<br>A = 5, B = 1, C = 2, D = 4, E = 3<br>Kesalahan yang sudah beredar ke penerima keputusan harus dikoreksi, bukan disembunyikan atau ditunda.<br>Memberi tahu secara lisan sudah jujur, tetapi tanpa bukti dan tanpa draf perbaikan atasan tidak punya dasar untuk bertindak. Memperbaiki berkas pribadi membuat laporan yang salah tetap dipakai. Menunggu atasan menyadari sendiri membiarkan risiko berjalan. Menyimpan temuan sampai dipersoalkan memperbesar kerugian."
  },

  // ─── Soal 98 · Profesionalisme ───
  {
    id: 98, kategori: "TKP", jenis: "Profesionalisme",
    teks: "Seorang vendor yang sedang mengikuti proses pengadaan menawarkan Anda proyek sampingan dengan bayaran besar di bidang yang sama. Ia menyebut tawaran itu tidak berkaitan dengan pengadaan dan tidak akan memengaruhi penilaian Anda.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Menunda jawaban sampai proses pengadaan selesai, lalu mempertimbangkan tawaran itu kembali.", poin: 1 },
      { huruf: "B", teks: "Menerima tawaran itu tetapi tidak memberi tahu siapa pun agar tidak menimbulkan prasangka rekan kerja karena dilakukan di luar jam dinas.", poin: 2 },
      { huruf: "C", teks: "Menolak tawaran itu, menjelaskan potensi benturan kepentingan, dan melaporkannya melalui mekanisme yang berlaku di instansi.", poin: 5 },
      { huruf: "D", teks: "Menerima tawaran itu karena pekerjaannya di luar jam kerja dan tidak terkait penilaian pengadaan.", poin: 3 },
      { huruf: "E", teks: "Menolak tawaran itu secara lisan dan meminta vendor tidak menawarkan hal serupa lagi kepada Anda.", poin: 4 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Profesionalisme<br>A = 1, B = 2, C = 5, D = 3, E = 4<br>Benturan kepentingan tidak hilang hanya karena pekerjaan sampingan dilakukan di luar jam kerja; yang menentukan adalah hubungannya dengan kewenangan Anda.<br>Menolak secara lisan sudah benar, tetapi tanpa pelaporan potensi benturan itu tidak terekam sehingga tidak dapat dinilai. Menerima dengan alasan di luar jam kerja tetap menempatkan Anda pada posisi berutang pada pihak yang Anda nilai. Menerima dan menyembunyikannya menambah pelanggaran. Menunda sampai pengadaan selesai justru menunjukkan kaitan tawaran itu dengan penilaian Anda."
  },

  // ─── Soal 99 · Profesionalisme ───
  {
    id: 99, kategori: "TKP", jenis: "Profesionalisme",
    teks: "Tiga pekerjaan penting jatuh tempo pada hari yang sama: laporan untuk pimpinan, permintaan data dari instansi lain, dan undangan rapat yang tidak dapat diwakilkan. Atasan Anda sedang dinas luar.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengerjakan laporan lebih dahulu karena penerimanya pimpinan, lalu meminta perpanjangan untuk dua pekerjaan lain.", poin: 3 },
      { huruf: "B", teks: "Meminta pendapat rekan kerja tentang prioritas yang sebaiknya diambil, lalu mengerjakan sesuai saran mereka.", poin: 4 },
      { huruf: "C", teks: "Menghadiri rapat karena kehadiran fisik paling terlihat, sementara laporan dan data diselesaikan kemudian.", poin: 1 },
      { huruf: "D", teks: "Menilai dampak dan tenggat tiap pekerjaan, mengoordinasikan penugasan atau perpanjangan resmi, lalu menetapkan urutan.", poin: 5 },
      { huruf: "E", teks: "Mengerjakan semuanya sekaligus sampai larut malam agar tidak ada pekerjaan yang terlambat diselesaikan.", poin: 2 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Profesionalisme<br>A = 3, B = 4, C = 1, D = 5, E = 2<br>Tiga pekerjaan yang bertabrakan bukan soal mana yang lebih dahulu dikerjakan, melainkan bagaimana tenggat dan beban dinegosiasikan secara resmi.<br>Meminta pendapat rekan wajar, tetapi tanggung jawab menetapkan prioritas tetap dilepas. Memilih laporan karena penerimanya pimpinan bukan dasar penilaian dampak. Mengerjakan semuanya sekaligus menempatkan mutu pada risiko. Memilih yang paling terlihat menunjukkan orientasi pada penampilan, bukan pada hasil."
  },

  // ─── Soal 100 · Profesionalisme ───
  {
    id: 100, kategori: "TKP", jenis: "Profesionalisme",
    teks: "Anda dipindahkan ke unit yang bidangnya belum Anda kuasai. Pelatihan dasar tersedia, tetapi jadwalnya bertabrakan dengan tenggat pekerjaan yang harus Anda selesaikan sekarang.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengikuti pelatihan sambil menitipkan sebagian pekerjaan kepada rekan satu unit agar tenggat terpenuhi dan mempelajari sisanya sambil bekerja.", poin: 4 },
      { huruf: "B", teks: "Meminta pimpinan memindahkan Anda kembali ke unit lama karena bidang baru terlalu sulit untuk dikuasai.", poin: 1 },
      { huruf: "C", teks: "Menunda pelatihan sampai semua pekerjaan selesai karena hasil kerja lebih penting daripada pelatihan.", poin: 3 },
      { huruf: "D", teks: "Mengerjakan pekerjaan dengan cara yang Anda kuasai meskipun bukan cara terbaik yang dipakai di unit tersebut.", poin: 2 },
      { huruf: "E", teks: "Menyusun rencana belajar singkat, mengikuti pelatihan yang mendesak, meminta bimbingan mentor, dan terbuka soal batas kemampuan.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Profesionalisme<br>A = 4, B = 1, C = 3, D = 2, E = 5<br>Pindah bidang menuntut pengakuan atas batas kemampuan sekaligus upaya belajar yang terarah.<br>Mengikuti pelatihan sambil menitipkan pekerjaan menyelamatkan tenggat, tetapi tidak membangun kemampuan Anda secara terencana. Menunda pelatihan menunda kompetensi yang justru dibutuhkan sekarang. Memakai cara lama di unit baru menghasilkan pekerjaan yang tidak sesuai standar. Meminta dipindahkan kembali menghindari tantangan, bukan menyelesaikannya."
  },

  // ─── Soal 101 · Profesionalisme ───
  {
    id: 101, kategori: "TKP", jenis: "Profesionalisme",
    teks: "Laporan yang Anda susun dipakai hampir seluruhnya oleh rekan satu tim dalam presentasinya. Dalam presentasi itu ia tidak menyebut kontribusi Anda, dan pimpinan memuji hasil kerjanya.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Mulai sekarang tidak lagi berbagi berkas dengan rekan tersebut agar kejadian serupa tidak terulang.", poin: 3 },
      { huruf: "B", teks: "Membicarakannya dengan rekan tersebut secara pribadi untuk menyepakati cara mencantumkan kontribusi, lalu melapor bila perlu.", poin: 5 },
      { huruf: "C", teks: "Menyampaikan kepada atasan bahwa laporan itu karya Anda tanpa membicarakannya lebih dahulu dengan rekan tersebut.", poin: 4 },
      { huruf: "D", teks: "Mendiamkan karena yang penting pekerjaan selesai dan tim dianggap berhasil oleh pimpinan.", poin: 2 },
      { huruf: "E", teks: "Membalas dengan cara serupa agar rekan tersebut tahu bagaimana rasanya bila karyanya tidak diakui.", poin: 1 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Profesionalisme<br>A = 3, B = 5, C = 4, D = 2, E = 1<br>Kontribusi yang tidak diakui diselesaikan berjenjang: bicara dengan yang bersangkutan lebih dahulu, lalu eskalasi bila tidak ada penyelesaian.<br>Melapor ke atasan tanpa bicara lebih dahulu menyelesaikan masalah secara cepat, tetapi merusak hubungan kerja padahal persoalan mungkin selesai di tingkat tim. Berhenti berbagi berkas menghukum kerja sama tim. Mendiamkan membuat ketidakadilan berulang. Membalas dengan cara yang sama menurunkan standar etika Anda sendiri."
  },

  // ─── Soal 102 · Profesionalisme ───
  {
    id: 102, kategori: "TKP", jenis: "Profesionalisme",
    teks: "Atasan Anda meminta angka capaian unit “disesuaikan” agar terlihat memenuhi target. Data aslinya menunjukkan capaian 78 persen dari target, dan laporan akan disampaikan dalam rapat pimpinan besok.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Menjelaskan data asli beserta penyebabnya, mengusulkan penyajian capaian apa adanya dengan rencana perbaikan, dan menolak mengubah angka.", poin: 5 },
      { huruf: "B", teks: "Mengikuti permintaan atasan karena atasan yang bertanggung jawab penuh atas isi laporan tersebut.", poin: 3 },
      { huruf: "C", teks: "Melaporkan permintaan atasan kepada pihak lain di luar jalur kedinasan tanpa membicarakannya lebih dahulu.", poin: 1 },
      { huruf: "D", teks: "Menyampaikan data asli tetapi menambahkan catatan bahwa angka capaian masih dapat berubah pada bulan berikutnya sehingga tidak perlu dipersoalkan lagi.", poin: 4 },
      { huruf: "E", teks: "Mengubah angka sesuai permintaan, tetapi menyimpan data asli untuk berjaga-jaga bila dipertanyakan.", poin: 2 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Profesionalisme<br>A = 5, B = 3, C = 1, D = 4, E = 2<br>Menyajikan data dengan penjelasan boleh; mengubah angka agar terlihat memenuhi target tidak.<br>Menyampaikan data asli dengan catatan bahwa angka masih dapat berubah tetap memberi ruang tafsir bahwa angka boleh diubah. Mengikuti permintaan berarti menyerahkan tanggung jawab etis kepada atasan. Mengubah angka meski menyimpan data asli tetap merupakan penyajian yang tidak jujur. Melapor ke luar jalur kedinasan tanpa membicarakannya lebih dahulu melanggar tata cara yang seharusnya ditempuh lebih dahulu."
  },

  // ─── Soal 103 · Profesionalisme ───
  {
    id: 103, kategori: "TKP", jenis: "Profesionalisme",
    teks: "Kesalahan pengetikan nomor rekening pada dokumen yang Anda susun menyebabkan pembayaran seorang mitra terlambat tiga hari. Belum ada yang menyadari sumber kesalahan itu, dan mitra sudah menyalahkan bagian keuangan.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Memperbaiki dokumen dan memberi tahu bagian keuangan bahwa ada kesalahan pengetikan nomor rekening.", poin: 4 },
      { huruf: "B", teks: "Menunggu sampai ada yang menanyakan sumber kesalahan agar tidak menimbulkan masalah baru di kantor.", poin: 2 },
      { huruf: "C", teks: "Mengakui kesalahan kepada atasan dan bagian keuangan, membantu mempercepat perbaikan pembayaran, dan mengusulkan pemeriksaan ganda.", poin: 5 },
      { huruf: "D", teks: "Membiarkan bagian keuangan menyelesaikan tuduhan mitra karena kesalahan administratif hal biasa.", poin: 1 },
      { huruf: "E", teks: "Memperbaiki dokumen tanpa memberi tahu siapa pun karena kesalahan sudah terjadi, tidak dapat dibatalkan, dan mitra sudah menerima pembayaran.", poin: 3 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Profesionalisme<br>A = 4, B = 2, C = 5, D = 1, E = 3<br>Kesalahan sendiri harus diakui beserta perbaikannya, bukan hanya diperbaiki diam-diam.<br>Memperbaiki dokumen dan memberi tahu bagian keuangan sudah jujur, tetapi belum menyampaikan kepada atasan dan belum mengusulkan pencegahan. Memperbaiki tanpa memberi tahu membuat sumber kesalahan tetap tidak jelas. Menunggu ditanya membiarkan pihak lain menanggung tuduhan. Membiarkan bagian keuangan menanggung kesalahan adalah pilihan terlemah."
  },

  // ─── Soal 104 · Anti Radikalisme ───
  {
    id: 104, kategori: "TKP", jenis: "Anti Radikalisme",
    teks: "Di grup alumni tempat Anda bergabung, seorang anggota membagikan ceramah yang menyebut sistem negara saat ini “thaghut” dan mengajak anggota meninggalkan pekerjaan negeri karena dianggap haram. Beberapa anggota muda mulai setuju, dan salah satunya adalah peserta magang di kantor Anda.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Membalas dengan argumen keagamaan panjang di grup agar anggota lain tahu pandangan itu keliru.", poin: 2 },
      { huruf: "B", teks: "Menghubungi peserta magang secara pribadi untuk menanyakan pemahamannya dan menjelaskan sudut pandang kenegaraan tanpa melibatkan pembimbing di kantor.", poin: 4 },
      { huruf: "C", teks: "Keluar dari grup alumni agar tidak terpengaruh dan tidak ikut menanggung isi percakapan yang beredar.", poin: 3 },
      { huruf: "D", teks: "Menghubungi peserta magang secara pribadi, menjelaskan duduk persoalannya, mengajak diskusi bersama pembimbing, dan melaporkan konten ajakan itu.", poin: 5 },
      { huruf: "E", teks: "Membiarkan karena pandangan keagamaan pribadi bukan urusan tempat kerja atau lingkungan instansi.", poin: 1 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 2, B = 4, C = 3, D = 5, E = 1<br>Ajakan meninggalkan pekerjaan negeri karena dianggap haram adalah paham yang perlu dijawab dengan penjelasan, bukan dibiarkan.<br>Mendekati peserta magang sudah tepat, tetapi belum menindaklanjuti konten ajakan itu sehingga sumbernya tetap beredar. Keluar dari grup membuat peserta magang kehilangan pendamping. Berdebat panjang di grup membuat diskusi melebar tanpa arah pembinaan. Membiarkan membiarkan paham itu menyebar ke lingkungan kerja."
  },

  // ─── Soal 105 · Anti Radikalisme ───
  {
    id: 105, kategori: "TKP", jenis: "Anti Radikalisme",
    teks: "Seorang rekan kerja mulai menolak mengikuti upacara bendera dan tidak mau berdiri saat lagu kebangsaan dikumandangkan. Ia menyatakan hal itu bertentangan dengan keyakinannya dan meminta Anda menghormati pilihannya.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Melaporkannya kepada atasan tanpa pernah berbicara dengannya lebih dahulu untuk mengetahui alasannya.", poin: 1 },
      { huruf: "B", teks: "Menjelaskan bahwa upacara adalah kewajiban kedinasan, lalu mengajaknya berbicara untuk mengetahui alasan sesungguhnya.", poin: 4 },
      { huruf: "C", teks: "Memaksanya mengikuti upacara agar sikapnya tidak menulari rekan kerja lain di kantor.", poin: 2 },
      { huruf: "D", teks: "Menghormati pilihannya dan tidak membahasnya karena hal itu termasuk urusan keyakinan pribadi.", poin: 3 },
      { huruf: "E", teks: "Mengajaknya bicara secara pribadi, menjelaskan kewajiban kedinasan dan makna upacara, lalu menyampaikan persoalan kepada atasan.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 1, B = 4, C = 2, D = 3, E = 5<br>Penolakan mengikuti upacara perlu dipahami sebabnya, tetapi kewajiban kedinasan tetap harus dijelaskan dan ditindaklanjuti melalui pembinaan.<br>Menjelaskan kewajiban sudah tepat, tetapi tidak menindaklanjuti ke pembinaan sehingga persoalan berlanjut. Menghormati pilihan tanpa menyampaikan kewajiban kedinasan membiarkan pelanggaran disiplin. Memaksa berpotensi menimbulkan konflik terbuka. Melapor tanpa berusaha memahami membuat rekan merasa diadili sebelum didengar."
  },

  // ─── Soal 106 · Anti Radikalisme ───
  {
    id: 106, kategori: "TKP", jenis: "Anti Radikalisme",
    teks: "Dalam kegiatan pelatihan, seorang peserta menolak duduk satu meja dengan peserta lain yang berbeda agama. Ia meminta kehadirannya di ruangan itu dianggap tidak ada karena ia merasa tidak boleh berbaur dengan “orang kafir”.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Membiarkannya duduk sendiri di meja terpisah agar tidak menimbulkan perdebatan dengan peserta lain dan kegiatan tetap berjalan sesuai jadwal.", poin: 3 },
      { huruf: "B", teks: "Menjelaskan bahwa kegiatan menuntut kerja sama lintas latar, menolak permintaan pemisahan, dan mengajaknya tetap mengikuti kegiatan.", poin: 5 },
      { huruf: "C", teks: "Menyetujui permintaannya dan meminta peserta lain tidak mengganggu atau menegurnya.", poin: 1 },
      { huruf: "D", teks: "Memintanya keluar dari kegiatan karena dianggap tidak menghormati peserta lain di ruangan.", poin: 2 },
      { huruf: "E", teks: "Memindahkannya ke meja lain agar kegiatan tetap berjalan, tanpa membahas alasan permintaan itu.", poin: 4 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 3, B = 5, C = 1, D = 2, E = 4<br>Permintaan memisahkan diri dari peserta lain tidak dapat dipenuhi karena kegiatan itu sendiri menuntut kerja sama lintas latar.<br>Memindahkan ke meja lain secara praktis menuruti pemisahan, hanya dengan wajah yang lebih rapi. Membiarkan peserta menyendiri membuat tujuan kegiatan gagal. Mengeluarkan peserta dari kegiatan adalah hukuman yang tidak mendidik. Menyetujui permintaan berarti melegalkan sikap eksklusif di ruang publik."
  },

  // ─── Soal 107 · Anti Radikalisme ───
  {
    id: 107, kategori: "TKP", jenis: "Anti Radikalisme",
    teks: "Seorang rekan di kantor mengajak memboikot karyawan yang berbeda agama karena dianggap “tidak pantas” memperoleh fasilitas kantor yang sama. Ajakan itu disebarkan melalui grup percakapan internal.<br><br>Tindakan yang paling tepat Anda lakukan adalah...",
    pilihan: [
      { huruf: "A", teks: "Menolak ajakan itu di grup, menjelaskan bahwa fasilitas kantor adalah hak semua pegawai, dan menawarkan dialog.", poin: 5 },
      { huruf: "B", teks: "Ikut memboikot sambil berharap persoalannya selesai dengan sendirinya tanpa perlu campur tangan atau pembahasan lebih lanjut.", poin: 1 },
      { huruf: "C", teks: "Diam saja di grup dan tidak ikut memboikot agar tidak dianggap terlibat dalam persoalan itu.", poin: 2 },
      { huruf: "D", teks: "Meneruskan ajakan itu kepada atasan tanpa menanggapi atau mengoreksi isi ajakan di grup.", poin: 3 },
      { huruf: "E", teks: "Menghubungi rekan tersebut secara pribadi untuk meminta ajakan memboikot itu dihentikan.", poin: 4 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 5, B = 1, C = 2, D = 3, E = 4<br>Memboikot rekan karena agamanya adalah perlakuan diskriminatif yang harus ditolak secara terbuka, sekaligus ditangani akar keluhannya.<br>Menghubungi secara pribadi sopan, tetapi ajakan di grup tetap beredar tanpa koreksi. Meneruskan ke atasan tanpa menanggapi membuat ajakan itu tidak terjawab di forum tempat ia disebarkan. Diam membuat ajakan berjalan tanpa perlawanan. Ikut memboikot berarti turut melakukan diskriminasi."
  },

  // ─── Soal 108 · Anti Radikalisme ───
  {
    id: 108, kategori: "TKP", jenis: "Anti Radikalisme",
    teks: "Rekan Anda mengajak mengikuti unjuk rasa menolak kebijakan pemerintah. Dalam pesan ajakannya tertulis bahwa peserta akan “menduduki” kantor dinas dan tidak akan pulang sebelum tuntutan dipenuhi. Anda setuju dengan sebagian isi tuntutan itu.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Mengajak rekan lain memperkuat aksi agar tuntutan terhadap kebijakan pemerintah cepat dipenuhi.", poin: 1 },
      { huruf: "B", teks: "Ikut hadir tetapi menjauh bila aksi mulai melanggar hukum agar tidak ikut dituntut secara pidana.", poin: 3 },
      { huruf: "C", teks: "Menolak ajakan menduduki kantor, menjelaskan risiko hukum dan dampaknya bagi pelayanan publik, serta menawarkan jalur resmi.", poin: 5 },
      { huruf: "D", teks: "Menolak cara yang melanggar hukum, tetapi mengusulkan penyaluran aspirasi melalui mekanisme resmi atau perwakilan.", poin: 4 },
      { huruf: "E", teks: "Ikut hadir untuk menyampaikan pendapat karena menyampaikan aspirasi adalah hak setiap warga negara.", poin: 2 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 1, B = 3, C = 5, D = 4, E = 2<br>Aspirasi boleh disampaikan, tetapi cara yang melanggar hukum tidak dapat diikuti, apalagi dengan menduduki kantor dinas yang melumpuhkan pelayanan.<br>Menolak cara itu dan menawarkan jalur resmi sudah tepat, tetapi risiko hukum dan dampaknya bagi pelayanan tidak dijelaskan sehingga ajakan tetap jalan. Ikut hadir dengan rencana menjauh tetap memperkuat aksi. Ikut hadir karena merasa berhak mengabaikan akibat hukumnya. Memperkuat aksi adalah pilihan terburuk."
  },

  // ─── Soal 109 · Anti Radikalisme ───
  {
    id: 109, kategori: "TKP", jenis: "Anti Radikalisme",
    teks: "Anda menerima pesan berantai berisi “bukti” bahwa sebuah organisasi keagamaan sedang merancang penggantian dasar negara. Pesan itu meminta penerima menyebarkannya ke sepuluh grup agar “rakyat waspada”. Belum ada satu pun sumber resmi yang mengonfirmasi isi pesan.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Memeriksa kebenaran pesan melalui sumber resmi, lalu memberi tahu pengirim bahwa isinya belum terverifikasi agar ia tidak meneruskan pesan serupa.", poin: 4 },
      { huruf: "B", teks: "Meneruskan pesan itu dengan tambahan catatan agar penerima menilai sendiri kebenaran isinya.", poin: 2 },
      { huruf: "C", teks: "Menghapus pesan itu dan tidak menyebarkannya agar tidak menimbulkan keresahan di antara warga.", poin: 3 },
      { huruf: "D", teks: "Memeriksa kebenaran lewat sumber resmi, tidak menyebarkan pesan, menjelaskan hasilnya kepada pengirim dan grup, serta melaporkan bila perlu.", poin: 5 },
      { huruf: "E", teks: "Menyebarkan pesan itu kepada rekan kerja agar mereka dapat bersiap diri menghadapi kemungkinan terburuk.", poin: 1 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 4, B = 2, C = 3, D = 5, E = 1<br>Pesan yang mengancam kerukunan harus diverifikasi, tidak disebarkan, dan diluruskan kepada pengirim maupun penerima lain.<br>Memeriksa dan memberi tahu pengirim sudah baik, tetapi grup lain tetap memegang informasi yang salah. Menghapus tanpa meluruskan membiarkan pesan beredar di tempat lain. Meneruskan dengan catatan “nilai sendiri” tetap menyebarkan informasi yang belum terverifikasi. Menyebarkan pesan itu mempercepat persebaran hoaks."
  },

  // ─── Soal 110 · Anti Radikalisme ───
  {
    id: 110, kategori: "TKP", jenis: "Anti Radikalisme",
    teks: "Seorang tokoh yang sangat dihormati di lingkungan Anda menyampaikan dalam pengajian bahwa hanya kelompoknya yang akan selamat dan mendorong warga memisahkan diri dari kegiatan sosial kampung, termasuk menolak bergotong royong dengan warga lain. Warga mulai mengikuti ajakan itu dan sebagian menolak ikut kerja bakti.<br><br>Sikap yang paling tepat Anda ambil adalah...",
    pilihan: [
      { huruf: "A", teks: "Meminta warga berhenti mengikuti pengajian tokoh tersebut agar tidak terpengaruh ajarannya dan memilih kegiatan keagamaan lain.", poin: 2 },
      { huruf: "B", teks: "Menghormati tokoh itu, menjelaskan bahwa kerja bakti tidak bertentangan dengan agama, mengajak dialog, dan melaporkan bila perlu.", poin: 5 },
      { huruf: "C", teks: "Mengajak warga tetap bergotong royong dan membiarkan persoalan ajaran itu diselesaikan oleh tokoh agama lain.", poin: 4 },
      { huruf: "D", teks: "Melaporkan tokoh tersebut kepada pihak berwenang tanpa terlebih dahulu melakukan dialog atau klarifikasi.", poin: 1 },
      { huruf: "E", teks: "Meminta warga mengabaikan tokoh tersebut tanpa menjelaskan alasannya agar warga kembali ikut kerja bakti.", poin: 3 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 2, B = 5, C = 4, D = 1, E = 3<br>Kewibawaan seorang tokoh tidak menghapus kewajiban meluruskan ajaran yang memecah warga, tetapi pelurusan itu harus dilakukan dengan dialog, bukan dengan konfrontasi buta.<br>Mengajak warga tetap bergotong royong praktis, tetapi sumber ajarannya tidak ditangani. Meminta warga mengabaikan tokoh tanpa penjelasan tidak mengubah keyakinan mereka. Meminta warga berhenti mengikuti pengajian mengambil alih hak warga menentukan sendiri. Melapor tanpa dialog dan klarifikasi lebih dahulu menutup ruang pembinaan yang masih terbuka."
  },
];

// ════════════════════════════════════════════
// VALIDASI DATA SOAL
// ════════════════════════════════════════════
function validasiSoal(data) {
  const masalah = [];
  const hurufValid = ["A", "B", "C", "D", "E"];

  for (const soal of data) {
    const label = "Soal " + soal.id + " (" + soal.kategori + ")";

    if (!soal.teks || !soal.teks.trim()) {
      masalah.push(label + ': teks masih kosong');
    }
    if (!soal.pembahasan || !soal.pembahasan.trim()) {
      masalah.push(label + ': pembahasan masih kosong');
    }

    if (!Array.isArray(soal.pilihan) || soal.pilihan.length !== 5) {
      masalah.push(label + ': pilihan harus berisi 5 opsi (A-E)');
      continue;
    }

    for (const p of soal.pilihan) {
      if (!p.teks || !p.teks.trim()) {
        masalah.push(label + ': pilihan ' + p.huruf + ' masih kosong');
      }
    }

    if (!hurufValid.includes(soal.kunci)) {
      masalah.push(label + ': kunci harus salah satu dari A-E');
    } else if (!soal.pilihan.some((p) => p.huruf === soal.kunci)) {
      masalah.push(label + ': kunci ' + soal.kunci + ' tidak ada pada pilihan');
    }

    if (soal.kategori === "TKP") {
      for (const p of soal.pilihan) {
        if (!Number.isInteger(p.poin) || p.poin < 1 || p.poin > 5) {
          masalah.push(label + ': poin pilihan ' + p.huruf + ' harus bilangan bulat 1-5');
        }
      }
    }
  }

  return masalah;
}

// ════════════════════════════════════════════
// FUNGSI SEED KE DATABASE
// ════════════════════════════════════════════
async function seedSoalPaket7() {
  const masalah = validasiSoal(soalData);
  if (masalah.length > 0) {
    console.error('Seed dibatalkan: ' + masalah.length + ' masalah pada data soal Paket 7.');
    const tampil = masalah.slice(0, 30);
    for (const m of tampil) console.error('  - ' + m);
    if (masalah.length > tampil.length) {
      console.error('  ... dan ' + (masalah.length - tampil.length) + ' masalah lainnya.');
    }
    console.error('Lengkapi semua soal terlebih dahulu, lalu jalankan ulang.');
    process.exitCode = 1;
    await pool.end();
    return;
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Hapus data lama untuk tryout_id = 7
    await client.query(`DELETE FROM pilihan_jawaban WHERE soal_id IN (SELECT id FROM soal WHERE tryout_id = 7)`);
    await client.query(`DELETE FROM soal WHERE tryout_id = 7`);

    for (const soal of soalData) {
      const result = await client.query(
        `INSERT INTO soal (tryout_id, nomor_soal, kategori, teks, kunci, pembahasan)
         VALUES (7, $1, $2, $3, $4, $5)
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
    console.log('Seed soal Paket 7 berhasil: ' + soalData.length + ' soal');

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Gagal seed soal Paket 7:', err.message);
    throw err;
  } finally {
    client.release();
    pool.end();
  }
}

seedSoalPaket7().catch(() => process.exit(1));
