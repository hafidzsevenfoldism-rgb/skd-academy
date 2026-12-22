require('dotenv').config({ path: require('path').join(__dirname, '..', 'backend', '.env') });
const pool = require('./db');

/*
  ══════════════════════════════════════════════════════════
  SEED SOAL — TES POSISI AWAL (PAKET 8)
  45 soal diagnostik, tryout_id = 8
  ══════════════════════════════════════════════════════════

  Alokasi (mengikuti proporsi SKD: TWK 27% / TIU 33% / TKP 40%)
    TWK  1-12  : Nasionalisme 1-3, Integritas 4-5, Bela Negara 6-7,
                 Empat Konsensus Kebangsaan 8-10, Bahasa Indonesia 11-12
    TIU 13-27  : Silogisme 13-16, Deret Angka 17-19, Kesamaan Hasil 20-21,
                 Kecukupan Data 22-23, Penalaran Induktif 24-25,
                 Figural 26-27 (SUDAH TERISI)
    TKP 28-45  : Pelayanan Publik 28-30, Jejaring Kerja 31-33, Sosial Budaya 34-36,
                 Adaptasi TIK 37-39, Profesionalisme 40-42, Anti Radikalisme 43-45

  Sumber model: TWK & TKP mengikuti gaya Paket 5; TIU mengikuti gaya Paket 7.
  Setiap soal wajib punya field `topik` (dipakai laporan diagnosis per topik).

  Format: id, kategori, topik (jenis untuk TKP), teks, pilihan[5], kunci, pembahasan.
  Soal TKP: tiap pilihan wajib punya poin 1-5, kunci = poin 5.
  Gambar: frontend/gambarsoal/tryout8/<nomor>.jpeg dan
          frontend/gambarpembahasan/tryout8/<nomor>.jpeg

  Seed ini DESTRUKTIF untuk tryout_id 8. Jalankan hanya setelah semua slot
  terisi dan pemilik memberi izin.
  ══════════════════════════════════════════════════════════
*/

const soalData = [
  // ─── Soal 1 · TWK — Nasionalisme ───
  {
    id: 1, kategori: "TWK", topik: "Nasionalisme",
    teks: "Seorang pegawai dinas pariwisata ditugasi mempromosikan wisata daerahnya. Ia membuat konten yang menarik, tetapi menyisipkan kalimat yang merendahkan objek wisata negara tetangga agar wisata daerahnya terlihat lebih unggul.<br><br>Sikap yang paling tepat berkaitan dengan nilai nasionalisme adalah ...",
    pilihan: [
      { huruf: "A", teks: "Mempertahankan konten itu karena terbukti menarik wisatawan." },
      { huruf: "B", teks: "Menghapus konten, mengoreksi narasinya, dan menonjolkan keunggulan daerah tanpa merendahkan bangsa lain." },
      { huruf: "C", teks: "Menghapus konten, lalu membuat konten baru yang menyindir negara tetangga lebih keras." },
      { huruf: "D", teks: "Membiarkan konten itu berjalan karena yang disaingi bukan negara sendiri." },
      { huruf: "E", teks: "Berhenti membuat konten sama sekali agar tidak menimbulkan persoalan." }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Nasionalisme bersifat terbuka dan membangun: mengutamakan serta mempromosikan keunggulan bangsa sendiri tanpa merendahkan bangsa lain. Konten yang merendahkan negara tetangga adalah chauvinisme dan bukan cerminan nasionalisme.<br><br>A salah karena mempertahankan konten yang merendahkan bangsa lain.<br>C salah karena mengganti dengan sindiran yang lebih keras, sehingga kesalahannya berulang.<br>D salah karena merendahkan bangsa lain tetap salah meski bukan pesaing langsung.<br>E salah karena berhenti berkontribusi sama sekali bukan jalan keluar; yang perlu diperbaiki adalah caranya."
  },
  // ─── Soal 2 · TWK — Nasionalisme ───
  {
    id: 2, kategori: "TWK", topik: "Nasionalisme",
    teks: "Sebuah kelompok menyerukan agar seluruh warga memboikot produk dari negara tertentu, lalu menuduh warga yang masih membeli produk itu sebagai “kurang nasionalis”. Mereka juga menyebarkan pesan kebencian terhadap warga negara tersebut.<br><br>Penilaian yang paling tepat terhadap sikap kelompok itu adalah ...",
    pilihan: [
      { huruf: "A", teks: "Tepat, karena memboikot produk asing adalah satu-satunya wujud nyata nasionalisme." },
      { huruf: "B", teks: "Tepat, karena warga yang tidak ikut memboikot berarti tidak nasionalis." },
      { huruf: "C", teks: "Tidak tepat, karena nasionalisme semestinya ditunjukkan secara positif dengan mengutamakan produk lokal, tanpa memaksa dan tanpa menyebarkan kebencian." },
      { huruf: "D", teks: "Tidak tepat, karena produk asing sama sekali tidak boleh ditanggapi." },
      { huruf: "E", teks: "Tidak tepat, tetapi pesan kebencian tetap boleh disebarkan agar warga sadar." }
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Mengutamakan produk lokal adalah hal yang baik, tetapi memaksa warga lain dan menyebarkan kebencian terhadap bangsa lain adalah chauvinisme yang bertentangan dengan nasionalisme terbuka.<br><br>A salah karena pemboikotan bukan satu-satunya wujud nasionalisme.<br>B salah karena menuduh warga lain tidak nasionalis hanya karena berbeda pilihan konsumsi.<br>D salah karena produk asing tidak harus bebas dari tanggapan; yang keliru adalah cara menanggapinya.<br>E salah karena pesan kebencian tetap tidak boleh disebarkan."
  },
  // ─── Soal 3 · TWK — Nasionalisme ───
  {
    id: 3, kategori: "TWK", topik: "Nasionalisme",
    teks: "Ikrar Kongres Pemuda II pada 28 Oktober 1928 menegaskan tiga hal: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan, bahasa Indonesia.<br><br>Makna paling tepat dari ikrar ketiga bagi kehidupan berbangsa saat ini adalah ...",
    pilihan: [
      { huruf: "A", teks: "Bahasa Indonesia berperan sebagai pemersatu suku bangsa yang beragam tanpa menghapus bahasa daerah." },
      { huruf: "B", teks: "Bahasa Indonesia menjadi satu-satunya bahasa yang boleh digunakan di seluruh wilayah Indonesia." },
      { huruf: "C", teks: "Bahasa daerah harus ditinggalkan agar persatuan bangsa terjaga." },
      { huruf: "D", teks: "Bahasa Indonesia hanya dipakai dalam upacara resmi kenegaraan." },
      { huruf: "E", teks: "Setiap daerah berhak menolak penggunaan bahasa Indonesia di ruang publik." }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Sumpah Pemuda menempatkan bahasa Indonesia sebagai bahasa persatuan yang mempersatukan suku bangsa beragam, sementara bahasa daerah tetap hidup sebagai bahasa ibu di berbagai wilayah.<br><br>B salah karena bahasa daerah dan bahasa asing tetap dapat digunakan dalam konteks tertentu.<br>C salah karena bertentangan dengan semangat melestarikan bahasa daerah.<br>D salah karena bahasa Indonesia digunakan dalam berbagai ranah, bukan hanya upacara resmi.<br>E salah karena bahasa Indonesia adalah bahasa negara sehingga tidak dapat ditolak di ruang publik."
  },
  // ─── Soal 4 · TWK — Integritas ───
  {
    id: 4, kategori: "TWK", topik: "Integritas",
    teks: "Seorang pengelola program melihat laporan capaian kegiatan rekannya diisi berlebihan: tercatat 40 peserta, padahal hanya 25 orang yang benar-benar hadir. Laporan itu akan diterbitkan sebagai dokumen pertanggungjawaban.<br><br>Tindakan yang paling tepat adalah ...",
    pilihan: [
      { huruf: "A", teks: "Membiarkan laporan rekannya karena itu bukan laporan miliknya sendiri." },
      { huruf: "B", teks: "Mengikuti cara rekannya agar laporannya juga tampak memenuhi target." },
      { huruf: "C", teks: "Menyebarkan laporan itu di media sosial agar segera diperbaiki." },
      { huruf: "D", teks: "Meminta rekannya memperbaiki laporan sesuai jumlah peserta sebenarnya, dan melaporkannya melalui saluran resmi bila tidak diperbaiki." },
      { huruf: "E", teks: "Mengunggah laporan itu di grup kantor agar menjadi pelajaran bersama." }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Integritas menuntut laporan sesuai fakta. Langkah paling tepat adalah mengingatkan penyusunnya untuk memperbaiki data, lalu menempuh saluran resmi bila tidak diperbaiki.<br><br>A salah karena membiarkan ketidaksesuaian data.<br>B salah karena meniru kekeliruan justru memperluas ketidakjujuran.<br>C salah karena melemparkan persoalan ke media sosial, bukan ke saluran yang berwenang.<br>E salah karena menyebarkan di grup kantor bukan mekanisme perbaikan dan dapat merendahkan orang tanpa prosedur."
  },
  // ─── Soal 5 · TWK — Integritas ───
  {
    id: 5, kategori: "TWK", topik: "Integritas",
    teks: "Seorang pemohon izin mengirim bingkisan ke rumah petugas yang sedang memproses berkasnya. Petugas itu diminta keluarganya untuk menerima saja agar tidak menyinggung pemohon.<br><br>Tindakan yang paling tepat bagi petugas tersebut adalah ...",
    pilihan: [
      { huruf: "A", teks: "Menerima bingkisan karena nilainya kecil dan sudah menjadi kebiasaan." },
      { huruf: "B", teks: "Menerima agar tidak menyinggung warga, lalu membagikan isinya kepada rekan kerja." },
      { huruf: "C", teks: "Menolak dengan santun, menjelaskan larangan menerima pemberian dari pemohon, dan melaporkannya kepada atasan atau unit pengendalian gratifikasi." },
      { huruf: "D", teks: "Menerima, tetapi menggantinya dengan hadiah senilai sama agar seimbang." },
      { huruf: "E", teks: "Menerima, lalu mengembalikannya setelah izin selesai diproses." }
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Menerima pemberian dari pemohon yang berkasnya sedang diproses berpotensi menjadi konflik kepentingan. Menolak dengan santun, menjelaskan larangannya, dan melaporkannya adalah pilihan paling tepat.<br><br>A salah karena nilai kecil tidak menghapus potensi konflik kepentingan.<br>B salah karena menerima lalu membagikan tetap berarti menerima.<br>D salah karena mengganti dengan nilai yang sama tetap berarti menerima pemberian.<br>E salah karena mengembalikan setelah proses selesai berarti tetap menerima selama proses berjalan."
  },
  // ─── Soal 6 · TWK — Bela Negara ───
  {
    id: 6, kategori: "TWK", topik: "Bela Negara",
    teks: "Seorang nelayan melihat sejumlah kapal asing menangkap ikan di perairan yang termasuk wilayah Indonesia. Ia mencatat posisi dan ciri kapal-kapal itu.<br><br>Tindakan paling tepat yang dapat dilakukan nelayan tersebut sebagai warga negara adalah ...",
    pilihan: [
      { huruf: "A", teks: "Melaporkan catatannya kepada aparat untuk ditindaklanjuti." },
      { huruf: "B", teks: "Mendekati kapal itu dan meminta awaknya pergi dengan cara apa pun." },
      { huruf: "C", teks: "Membiarkannya karena penjagaan wilayah bukan tugas warga sipil." },
      { huruf: "D", teks: "Menyebarkan kabar itu ke media sosial tanpa bukti agar cepat viral." },
      { huruf: "E", teks: "Menunggu nelayan lain melapor lebih dahulu." }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Bela negara tidak selalu berarti bersenjata. Menjaga wilayah perairan dari penangkapan ikan liar adalah kepentingan negara, dan warga sipil berkontribusi dengan melapor kepada aparat, bukan bertindak sendiri.<br><br>B salah karena bertindak sendiri dapat membahayakan keselamatan dan melanggar hukum.<br>C salah karena menjaga kedaulatan wilayah adalah hak sekaligus kewajiban warga, bukan hanya aparat.<br>D salah karena menyebarkan kabar tanpa bukti berpotensi menjadi hoaks.<br>E salah karena menunggu orang lain melapor sama dengan membiarkan pelanggaran berlanjut."
  },
  // ─── Soal 7 · TWK — Bela Negara ───
  {
    id: 7, kategori: "TWK", topik: "Bela Negara",
    teks: "Beredar pesan berantai yang menyebut bahwa kelompok warga tertentu akan menyerang kampung pada malam hari. Pesan itu tidak mencantumkan sumber yang jelas, tetapi warga sudah mulai panik dan saling menuduh.<br><br>Tindakan yang paling tepat adalah ...",
    pilihan: [
      { huruf: "A", teks: "Meneruskan pesan agar seluruh warga bersiap." },
      { huruf: "B", teks: "Menyiapkan ronda untuk mengawasi rumah warga kelompok tersebut." },
      { huruf: "C", teks: "Mendiamkan pesan itu dan berharap keadaan reda dengan sendirinya." },
      { huruf: "D", teks: "Menghapus pesan itu tanpa memberi tahu pengirimnya." },
      { huruf: "E", teks: "Memeriksa ke aparat desa atau polsek, mengumumkan bahwa berita itu belum terverifikasi, dan melaporkan penyebarnya." }
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Pesan yang memicu ketegangan antarwarga harus diverifikasi ke sumber resmi, diluruskan kepada warga, dan dilaporkan kepada pihak berwenang.<br><br>A salah karena meneruskan pesan yang belum terverifikasi justru memperluas kepanikan.<br>B salah karena mengawasi kelompok tertentu dapat memicu konflik.<br>C salah karena diam membiarkan pesan beredar.<br>D salah karena menghapus tanpa meluruskan membiarkan pengirim menyebarkan pesan serupa."
  },
  // ─── Soal 8 · TWK — Empat Konsensus Kebangsaan ───
  {
    id: 8, kategori: "TWK", topik: "Empat Konsensus Kebangsaan",
    teks: "Panitia Persiapan Kemerdekaan Indonesia (PPKI) mengadakan sidang pada 18 Agustus 1945. Salah satu keputusan penting sidang tersebut adalah ...",
    pilihan: [
      { huruf: "A", teks: "Membentuk Komisi Pemilihan Umum pertama." },
      { huruf: "B", teks: "Menetapkan sistem pemerintahan parlementer." },
      { huruf: "C", teks: "Membentuk Dewan Perwakilan Daerah." },
      { huruf: "D", teks: "Mengesahkan UUD 1945 sebagai konstitusi negara serta memilih Soekarno dan Hatta sebagai presiden dan wakil presiden." },
      { huruf: "E", teks: "Mengubah bentuk negara Indonesia menjadi negara serikat." }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Pada 18 Agustus 1945 PPKI mengesahkan UUD 1945 sebagai konstitusi negara dan memilih Soekarno serta Hatta sebagai presiden dan wakil presiden. Pada sidang itu pula rumusan sila pertama Piagam Jakarta diubah menjadi “Ketuhanan Yang Maha Esa”.<br><br>A salah karena KPU bukan hasil keputusan sidang PPKI 18 Agustus 1945.<br>B salah karena sistem parlementer bukan keputusan sidang tersebut.<br>C salah karena DPD bukan lembaga yang dibentuk sidang PPKI.<br>E salah karena bentuk negara serikat tidak pernah ditetapkan oleh PPKI."
  },
  // ─── Soal 9 · TWK — Empat Konsensus Kebangsaan ───
  {
    id: 9, kategori: "TWK", topik: "Empat Konsensus Kebangsaan",
    teks: "Dalam sebuah diskusi, seorang pembicara mengusulkan agar Indonesia kembali ke bentuk negara serikat karena dianggap lebih sesuai dengan keberagaman daerah.<br><br>Penilaian yang paling tepat terhadap usulan tersebut adalah ...",
    pilihan: [
      { huruf: "A", teks: "Dapat dilakukan asalkan disetujui sekurang-kurangnya 2/3 anggota MPR." },
      { huruf: "B", teks: "Tidak dapat dilakukan karena Pasal 37 ayat (5) UUD NRI Tahun 1945 mengecualikan bentuk NKRI dari perubahan UUD." },
      { huruf: "C", teks: "Dapat dilakukan melalui referendum yang disetujui Presiden." },
      { huruf: "D", teks: "Dapat dilakukan bila diusulkan oleh Dewan Perwakilan Daerah." },
      { huruf: "E", teks: "Tidak dapat dilakukan karena perubahan UUD hanya boleh dilakukan oleh PPKI." }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Pasal 37 ayat (5) UUD NRI Tahun 1945 menyatakan bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan, sehingga usulan kembali ke bentuk serikat bertentangan dengan ketentuan itu.<br><br>A salah karena persetujuan 2/3 anggota MPR pun tidak membuka jalan bagi perubahan bentuk NKRI.<br>C salah karena referendum tidak diatur untuk mengubah bentuk negara.<br>D salah karena DPD tidak berwenang mengusulkan perubahan bentuk negara.<br>E salah karena PPKI sudah dibubarkan dan bukan lembaga perubahan UUD."
  },
  // ─── Soal 10 · TWK — Empat Konsensus Kebangsaan ───
  {
    id: 10, kategori: "TWK", topik: "Empat Konsensus Kebangsaan",
    teks: "Pada 13 Desember 1957 pemerintah Indonesia mengeluarkan deklarasi yang menyatakan bahwa laut di antara dan di sekitar pulau-pulau Indonesia merupakan bagian dari wilayah NKRI.<br><br>Pengakuan masyarakat internasional atas konsep negara kepulauan Indonesia akhirnya diperoleh melalui ...",
    pilihan: [
      { huruf: "A", teks: "Perjanjian Linggarjati 1946." },
      { huruf: "B", teks: "Konferensi Asia-Afrika 1955." },
      { huruf: "C", teks: "Konvensi Hukum Laut 1958." },
      { huruf: "D", teks: "Konferensi Meja Bundar 1949." },
      { huruf: "E", teks: "Konvensi Hukum Laut PBB 1982 (UNCLOS), yang diratifikasi Indonesia dengan UU No. 17 Tahun 1985." }
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Deklarasi Juanda 13 Desember 1957 menyatakan laut antarpulau sebagai satu kesatuan wilayah, tetapi pengakuan internasional baru diperoleh setelah Konvensi Hukum Laut PBB 1982 (UNCLOS) mengakui konsep negara kepulauan; Indonesia meratifikasinya melalui UU No. 17 Tahun 1985.<br><br>A salah karena Perjanjian Linggarjati 1946 mengatur pengakuan de facto RI atas Jawa, Madura, dan Sumatera, bukan wilayah laut.<br>B salah karena Konferensi Asia-Afrika 1955 membahas kerja sama bangsa Asia-Afrika, bukan hukum laut.<br>C salah karena Konvensi Hukum Laut 1958 belum mengakui konsep negara kepulauan.<br>D salah karena Konferensi Meja Bundar 1949 mengatur pengakuan kedaulatan, bukan batas laut antarpulau."
  },
  // ─── Soal 11 · TWK — Bahasa Indonesia ───
  {
    id: 11, kategori: "TWK", topik: "Bahasa Indonesia",
    teks: "Sebuah perusahaan menamai gedungnya dengan nama berbahasa asing, padahal gedung itu berkedudukan di Indonesia dan dimiliki warga negara Indonesia.<br><br>Menurut ketentuan kebahasaan yang berlaku, penilaian yang paling tepat adalah ...",
    pilihan: [
      { huruf: "A", teks: "Tidak sesuai, karena Pasal 36 ayat (3) UU No. 24 Tahun 2009 mewajibkan penggunaan bahasa Indonesia untuk nama bangunan atau gedung." },
      { huruf: "B", teks: "Tidak sesuai, karena perusahaan dilarang memakai bahasa asing sama sekali." },
      { huruf: "C", teks: "Sesuai, karena nama berbahasa asing memberi kesan internasional." },
      { huruf: "D", teks: "Sesuai, karena perusahaan bebas memilih bahasa untuk kepentingan usahanya." },
      { huruf: "E", teks: "Sesuai, selama pengunjung dapat menanyakan arti nama itu." }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Pasal 36 ayat (3) UU No. 24 Tahun 2009 mewajibkan penggunaan bahasa Indonesia untuk nama bangunan atau gedung, jalan, apartemen atau permukiman, perkantoran, kompleks perdagangan, serta organisasi yang didirikan atau dimiliki warga negara Indonesia atau badan hukum Indonesia.<br><br>B salah karena yang diatur adalah kewajiban bahasa Indonesia sebagai yang utama, bukan larangan total bahasa asing.<br>C salah karena kesan internasional bukan dasar untuk menafikan kewajiban itu.<br>D salah karena kebebasan usaha tidak menghapus kewajiban berbahasa Indonesia untuk nama bangunan.<br>E salah karena kewajiban itu tidak bergantung pada apakah pengunjung dapat bertanya."
  },
  // ─── Soal 12 · TWK — Bahasa Indonesia ───
  {
    id: 12, kategori: "TWK", topik: "Bahasa Indonesia",
    teks: "Kelompok kata berikut yang seluruhnya baku adalah ...",
    pilihan: [
      { huruf: "A", teks: "praktek, analisis, sistem, objek" },
      { huruf: "B", teks: "praktik, analisis, sistem, objek" },
      { huruf: "C", teks: "praktik, analisa, sistem, obyek" },
      { huruf: "D", teks: "praktek, analisa, sistim, objek" },
      { huruf: "E", teks: "praktik, analisis, sistim, objek" }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Bentuk baku: praktik (bukan praktek), analisis (bukan analisa), sistem (bukan sistim), dan objek (bukan obyek).<br><br>A salah karena praktek tidak baku.<br>C salah karena analisa dan obyek tidak baku.<br>D salah karena praktek, analisa, dan sistim tidak baku.<br>E salah karena sistim tidak baku."
  },
  // ─── Soal 13 · TIU — Silogisme ───
  {
    id: 13, kategori: "TIU", topik: "Silogisme",
    teks: "Semua pegawai yang bertugas di loket menerima pelatihan komunikasi. Semua pegawai yang menerima pelatihan komunikasi memahami alur pengaduan.<br><br>Simpulan yang pasti benar berdasarkan premis tersebut adalah ...",
    pilihan: [
      { huruf: "A", teks: "Semua pegawai yang bertugas di loket memahami alur pengaduan." },
      { huruf: "B", teks: "Semua pegawai yang memahami alur pengaduan bertugas di loket." },
      { huruf: "C", teks: "Sebagian pegawai yang bertugas di loket belum memahami alur pengaduan." },
      { huruf: "D", teks: "Tidak ada pegawai loket yang memahami alur pengaduan." },
      { huruf: "E", teks: "Sebagian pegawai yang memahami alur pengaduan tidak menerima pelatihan komunikasi." }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Kedua premis bersifat umum sehingga dapat dirangkai: pegawai loket → pelatihan komunikasi → memahami alur pengaduan. Karena itu semua pegawai loket pasti memahami alur pengaduan.<br><br>B salah karena membalik arah: yang memahami alur pengaduan belum tentu bertugas di loket.<br>C salah karena bertentangan dengan rantai premis yang sudah pasti.<br>D salah karena bertentangan langsung dengan premis pertama.<br>E tidak dapat dipastikan: premis hanya menjamin bahwa yang menerima pelatihan memahami alur, bukan sebaliknya."
  },
  // ─── Soal 14 · TIU — Silogisme ───
  {
    id: 14, kategori: "TIU", topik: "Silogisme",
    teks: "Jika berkas pendaftaran diterima sebelum pukul 15.00, berkas itu diproses pada hari yang sama. Jika berkas diproses pada hari yang sama, pemohon menerima nomor antrean digital pada hari itu juga. Berkas pendaftar R diterima pukul 13.20.<br><br>Simpulan yang pasti benar adalah ...",
    pilihan: [
      { huruf: "A", teks: "Pemohon R menerima nomor antrean digital pada hari berikutnya." },
      { huruf: "B", teks: "Pemohon R tidak menerima nomor antrean digital pada hari itu." },
      { huruf: "C", teks: "Semua pemohon yang menerima nomor antrean digital pada hari itu berkasnya diterima sebelum pukul 15.00." },
      { huruf: "D", teks: "Pemohon R menerima nomor antrean digital pada hari itu juga." },
      { huruf: "E", teks: "Pemohon R menerima nomor antrean digital meskipun berkasnya diterima setelah pukul 15.00." }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Kedua premis membentuk rantai: diterima sebelum pukul 15.00 → diproses hari itu → menerima nomor antrean digital hari itu. Berkas R diterima pukul 13.20, yaitu sebelum pukul 15.00, sehingga rantai itu berlaku untuk R (modus ponens).<br><br>A salah karena bertentangan dengan akibat yang sudah pasti.<br>B salah karena menyangkal akibat yang justru dijamin premis.<br>C salah karena membalik arah: yang menerima nomor antrean hari itu belum tentu berkasnya masuk sebelum pukul 15.00.<br>E salah karena berkas R diterima pukul 13.20, bukan setelah pukul 15.00."
  },
  // ─── Soal 15 · TIU — Silogisme ───
  {
    id: 15, kategori: "TIU", topik: "Silogisme",
    teks: "Jika sebuah desa masuk daftar prioritas, desa itu menerima alokasi dana tahap pertama. Desa Sukamaju tidak menerima alokasi dana tahap pertama.<br><br>Simpulan yang pasti benar adalah ...",
    pilihan: [
      { huruf: "A", teks: "Desa Sukamaju masuk daftar prioritas, tetapi alokasinya tertunda." },
      { huruf: "B", teks: "Desa Sukamaju tidak masuk daftar prioritas." },
      { huruf: "C", teks: "Semua desa yang tidak masuk daftar prioritas tidak menerima alokasi dana tahap pertama." },
      { huruf: "D", teks: "Desa Sukamaju menerima alokasi dana tahap kedua." },
      { huruf: "E", teks: "Semua desa yang menerima alokasi dana tahap pertama masuk daftar prioritas." }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Premisnya berbentuk implikasi: masuk daftar prioritas → menerima alokasi tahap pertama. Premis kedua menyangkal akibat (tidak menerima alokasi). Modus tollens: penolakan akibat membenarkan penolakan sebab, sehingga Sukamaju tidak masuk daftar prioritas.<br><br>A salah karena bertentangan dengan premis kedua.<br>C salah karena membalik implikasi (invers): desa yang tidak masuk daftar prioritas belum tentu tidak menerima alokasi dari jalur lain.<br>D menambah informasi tahap kedua yang tidak ada dalam premis.<br>E salah karena bentuk konvers: yang menerima alokasi tahap pertama belum tentu masuk daftar prioritas."
  },
  // ─── Soal 16 · TIU — Silogisme ───
  {
    id: 16, kategori: "TIU", topik: "Silogisme",
    teks: "Semua mahasiswa yang mengikuti lomba karya tulis adalah penerima beasiswa. Tidak ada penerima beasiswa yang berasal dari kelas malam.<br><br>Simpulan yang pasti benar adalah ...",
    pilihan: [
      { huruf: "A", teks: "Semua mahasiswa kelas malam adalah peserta lomba karya tulis." },
      { huruf: "B", teks: "Sebagian mahasiswa kelas malam adalah penerima beasiswa." },
      { huruf: "C", teks: "Tidak ada penerima beasiswa yang mengikuti lomba karya tulis." },
      { huruf: "D", teks: "Sebagian peserta lomba karya tulis berasal dari kelas malam." },
      { huruf: "E", teks: "Tidak ada peserta lomba karya tulis yang berasal dari kelas malam." }
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Premis pertama menempatkan seluruh peserta lomba di dalam himpunan penerima beasiswa. Premis kedua menyatakan himpunan penerima beasiswa tidak beririsan dengan mahasiswa kelas malam. Karena peserta lomba berada di dalam penerima beasiswa, tidak ada peserta lomba yang berasal dari kelas malam.<br><br>A salah karena justru bertentangan dengan premis kedua.<br>B salah karena bertentangan langsung dengan premis kedua.<br>C salah karena bertentangan dengan premis pertama: semua peserta lomba adalah penerima beasiswa.<br>D salah karena bertentangan dengan simpulan yang sudah terkunci oleh kedua premis."
  },
  // ─── Soal 17 · TIU — Deret Angka ───
  {
    id: 17, kategori: "TIU", topik: "Deret Angka",
    teks: "Perhatikan tabel berikut!<br><br><img src='gambarsoal/tryout8/17.jpeg'></img><br><br>Nilai yang tepat untuk menggantikan tanda tanya adalah ...",
    pilihan: [
      { huruf: "A", teks: "63" },
      { huruf: "B", teks: "72" },
      { huruf: "C", teks: "80" },
      { huruf: "D", teks: "82" },
      { huruf: "E", teks: "88" }
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Pola: nilai = urutan × (urutan + 2). Periksa: 1 × 3 = 3; 2 × 4 = 8; 3 × 5 = 15; 4 × 6 = 24; 5 × 7 = 35. Untuk urutan 8: 8 × 10 = 80.<br><br><img src='gambarpembahasan/tryout8/17.jpeg'></img><br>A muncul bila pola diterapkan pada urutan 7 (7 × 9 = 63), bukan 8.<br>B muncul bila yang dipakai urutan × (urutan + 1).<br>D muncul bila 8 × 10 salah dihitung menjadi 82.<br>E muncul bila yang dipakai urutan × (urutan + 3)."
  },
  // ─── Soal 18 · TIU — Deret Angka ───
  {
    id: 18, kategori: "TIU", topik: "Deret Angka",
    teks: "Perhatikan tabel berikut!<br><br><img src='gambarsoal/tryout8/18.jpeg'></img><br><br>Nilai P yang tepat adalah ...",
    pilihan: [
      { huruf: "A", teks: "67" },
      { huruf: "B", teks: "66" },
      { huruf: "C", teks: "72" },
      { huruf: "D", teks: "60" },
      { huruf: "E", teks: "77" }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Pola tiap kolom: baris ketiga = baris pertama × baris kedua + 1. Kolom pertama 7 × 4 + 1 = 29 dan kolom kedua 9 × 5 + 1 = 46 keduanya cocok. Kolom ketiga: 11 × 6 + 1 = 67.<br><br><img src='gambarpembahasan/tryout8/18.jpeg'></img><br>B muncul bila angka 1 lupa ditambahkan (11 × 6 = 66).<br>C muncul bila baris pertama dianggap 12 (12 × 6 = 72).<br>D muncul bila baris pertama dikurangi satu (10 × 6 = 60).<br>E muncul bila baris kedua yang dipakai 7, bukan 6 (11 × 7 = 77)."
  },
  // ─── Soal 19 · TIU — Deret Angka ───
  {
    id: 19, kategori: "TIU", topik: "Deret Angka",
    teks: "Perhatikan tabel berikut!<br><br><img src='gambarsoal/tryout8/19.jpeg'></img><br><br>Nilai yang tepat untuk menggantikan tanda tanya adalah ...",
    pilihan: [
      { huruf: "A", teks: "45" },
      { huruf: "B", teks: "46" },
      { huruf: "C", teks: "48" },
      { huruf: "D", teks: "47" },
      { huruf: "E", teks: "49" }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Pola: setiap nilai dikali 2, lalu ditambah 1. Periksa: 2 × 2 + 1 = 5; 5 × 2 + 1 = 11; 11 × 2 + 1 = 23. Lanjutan: 23 × 2 + 1 = 47.<br><br><img src='gambarpembahasan/tryout8/19.jpeg'></img><br>A muncul bila hasil kali dikurangi 1 (23 × 2 − 1 = 45).<br>B muncul bila angka 1 lupa ditambahkan (23 × 2 = 46).<br>C muncul bila ditambah 2 (23 × 2 + 2 = 48).<br>E muncul bila urutan 23 dibaca 24 (24 × 2 + 1 = 49)."
  },
  // ─── Soal 20 · TIU — Kesamaan Hasil ───
  {
    id: 20, kategori: "TIU", topik: "Kesamaan Hasil",
    teks: "Dinas sosial membagi paket sembako ke sejumlah posko. Kombinasi yang menghasilkan jumlah paket per posko yang sama adalah ....",
    pilihan: [
      { huruf: "A", teks: "1.008 ÷ 28 sama dengan 1.295 ÷ 35" },
      { huruf: "B", teks: "888 ÷ 24 sama dengan 994 ÷ 28" },
      { huruf: "C", teks: "875 ÷ 25 sama dengan 740 ÷ 20" },
      { huruf: "D", teks: "864 ÷ 24 sama dengan 1.460 ÷ 40" },
      { huruf: "E", teks: "1.332 ÷ 36 sama dengan 925 ÷ 25" }
    ],
    kunci: "E",
    pembahasan: "Kunci: E.<br>Hitung hasil tiap pasangan pembagian, lalu bandingkan. Hanya satu pasangan yang hasilnya sama.<br>E: 1.332 ÷ 36 = 37 dan 925 ÷ 25 = 37 → sama.<br>A: 1.008 ÷ 28 = 36 sedangkan 1.295 ÷ 35 = 37 (beda 1).<br>B: 888 ÷ 24 = 37 sedangkan 994 ÷ 28 = 35,5 (beda 1,5).<br>C: 875 ÷ 25 = 35 sedangkan 740 ÷ 20 = 37 (beda 2).<br>D: 864 ÷ 24 = 36 sedangkan 1.460 ÷ 40 = 36,5 (beda 0,5)."
  },
  // ─── Soal 21 · TIU — Kesamaan Hasil ───
  {
    id: 21, kategori: "TIU", topik: "Kesamaan Hasil",
    teks: "Koperasi menyalurkan beras ke sejumlah karung. Kombinasi yang menghasilkan jumlah kilogram per karung yang sama adalah ....",
    pilihan: [
      { huruf: "A", teks: "1.230 ÷ 30 sama dengan 1.134 ÷ 27" },
      { huruf: "B", teks: "1.176 ÷ 28 sama dengan 2.016 ÷ 48" },
      { huruf: "C", teks: "1.620 ÷ 40 sama dengan 924 ÷ 22" },
      { huruf: "D", teks: "1.100 ÷ 25 sama dengan 756 ÷ 18" },
      { huruf: "E", teks: "1.020 ÷ 24 sama dengan 798 ÷ 19" }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Hitung hasil tiap pasangan pembagian, lalu bandingkan. Hanya satu pasangan yang hasilnya sama.<br>B: 1.176 ÷ 28 = 42 dan 2.016 ÷ 48 = 42 → sama.<br>A: 1.230 ÷ 30 = 41 sedangkan 1.134 ÷ 27 = 42 (beda 1).<br>C: 1.620 ÷ 40 = 40,5 sedangkan 924 ÷ 22 = 42 (beda 1,5).<br>D: 1.100 ÷ 25 = 44 sedangkan 756 ÷ 18 = 42 (beda 2).<br>E: 1.020 ÷ 24 = 42,5 sedangkan 798 ÷ 19 = 42 (beda 0,5)."
  },
  // ─── Soal 22 · TIU — Kecukupan Data ───
  {
    id: 22, kategori: "TIU", topik: "Kecukupan Data",
    teks: "Tim A dan Tim B ditugaskan memetik buah di kebun. Data kapasitas kedua tim tercatat pada tabel berikut.<br><br><table style='border-collapse:collapse;margin:12px auto;'><thead><tr><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Tim</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Jumlah pekerja</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Hasil per hari (kg)</th></tr></thead><tbody><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>A</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>4</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>240</td></tr><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>B</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>p</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>q</td></tr></tbody></table><br><br>Setiap pekerja Tim A memetik jumlah yang sama setiap hari.<br><br>Apakah Tim B dapat memetik sekurang-kurangnya 600 kg per hari?<br><br>(1) Setiap pekerja Tim B memetik 10 kg lebih banyak per hari daripada setiap pekerja Tim A.<br>(2) Tim B memiliki 8 pekerja.<br><br>Berdasarkan informasi tersebut, pernyataan yang paling tepat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup." },
      { huruf: "B", teks: "Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup." },
      { huruf: "C", teks: "Pernyataan (1) dan (2) bersama-sama cukup untuk menjawab pertanyaan, tetapi masing-masing saja tidak cukup." },
      { huruf: "D", teks: "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup." },
      { huruf: "E", teks: "Pernyataan (1) dan (2) bersama-sama tidak cukup untuk menjawab pertanyaan." }
    ],
    kunci: "C",
    pembahasan: "Kunci: C.<br>Dari data Tim A: 240 : 4 = 60 kg per pekerja per hari. Untuk mencapai 600 kg, Tim B membutuhkan sekurang-kurangnya 10 pekerja bila lajunya tetap 60 kg (10 × 60 = 600).<br>Pernyataan (1) saja: laju pekerja Tim B = 60 + 10 = 70 kg, tetapi jumlah pekerja Tim B (p) belum diketahui. Dengan p = 8 hasilnya 560 kg (tidak); dengan p = 10 hasilnya 700 kg (ya). Jawabannya bisa ya atau tidak, jadi belum cukup.<br>Pernyataan (2) saja: p = 8, tetapi laju pekerja Tim B belum diketahui sehingga q tidak dapat dihitung. Belum cukup.<br>Dengan (1) dan (2): q = 70 × 8 = 560 kg, kurang dari 600 sehingga jawabannya pasti tidak → cukup.<br>A, B, dan D salah karena (1) saja maupun (2) saja belum cukup. E salah karena (1) dan (2) bersama-sama sudah cukup."
  },
  // ─── Soal 23 · TIU — Kecukupan Data ───
  {
    id: 23, kategori: "TIU", topik: "Kecukupan Data",
    teks: "Tim A dan Tim B ditugaskan memeriksa sampel air. Data kapasitas kedua tim tercatat pada tabel berikut.<br><br><table style='border-collapse:collapse;margin:12px auto;'><thead><tr><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Tim</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Jumlah pekerja</th><th style='border:2px solid #333;padding:10px 18px;text-align:center;background:#f0f0f0;'>Sampel per hari</th></tr></thead><tbody><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>A</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>5</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>400</td></tr><tr><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>B</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>p</td><td style='border:2px solid #333;padding:10px 18px;text-align:center;'>q</td></tr></tbody></table><br><br>Setiap pekerja Tim A memeriksa jumlah sampel yang sama setiap hari.<br><br>Apakah Tim B dapat memeriksa sekurang-kurangnya 800 sampel per hari?<br><br>(1) Tim B memiliki 11 pekerja, dan setiap pekerja Tim B memeriksa 80 sampel per hari.<br>(2) Setiap pekerja Tim B memeriksa 80 sampel per hari.<br><br>Berdasarkan informasi tersebut, pernyataan yang paling tepat adalah ....",
    pilihan: [
      { huruf: "A", teks: "Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup." },
      { huruf: "B", teks: "Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup." },
      { huruf: "C", teks: "Pernyataan (1) dan (2) bersama-sama cukup untuk menjawab pertanyaan, tetapi masing-masing saja tidak cukup." },
      { huruf: "D", teks: "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup." },
      { huruf: "E", teks: "Pernyataan (1) dan (2) bersama-sama tidak cukup untuk menjawab pertanyaan." }
    ],
    kunci: "A",
    pembahasan: "Kunci: A.<br>Dari data Tim A: 400 : 5 = 80 sampel per pekerja per hari. Untuk 800 sampel, Tim B membutuhkan sekurang-kurangnya 10 pekerja.<br>Pernyataan (1) saja: 11 pekerja × 80 sampel = 880 sampel, pasti mencapai 800 → cukup.<br>Pernyataan (2) saja: laju per pekerja memang 80, tetapi jumlah pekerja Tim B (p) belum diketahui. Dengan p = 9 hasilnya 720 (tidak); dengan p = 11 hasilnya 880 (ya) → belum cukup.<br>Jadi pernyataan (1) saja cukup, pernyataan (2) saja tidak cukup → A.<br>B dan D salah karena (2) saja belum menjawab. C salah karena (1) sudah cukup tanpa (2). E salah karena (1) saja sudah cukup."
  },
  // ─── Soal 24 · TIU — Penalaran Induktif ───
  {
    id: 24, kategori: "TIU", topik: "Penalaran Induktif",
    teks: "Tiga puskesmas di Kabupaten X telah menerapkan pendaftaran daring. Waktu tunggu pasien berubah sebagai berikut: Puskesmas A dari 95 menit menjadi 40 menit; Puskesmas B dari 110 menit menjadi 52 menit; Puskesmas C dari 80 menit menjadi 35 menit. Dua puskesmas lain di kabupaten yang sama belum menerapkan pendaftaran daring, dan waktu tunggunya masih di atas 85 menit.<br><br>Simpulan yang paling berpeluang benar berdasarkan data tersebut adalah ...",
    pilihan: [
      { huruf: "A", teks: "Pendaftaran daring menjamin waktu tunggu pasien di semua puskesmas di bawah 40 menit." },
      { huruf: "B", teks: "Puskesmas yang belum menerapkan pendaftaran daring tidak akan memperbaiki waktu tunggunya." },
      { huruf: "C", teks: "Waktu tunggu pasien hanya dipengaruhi oleh penerapan pendaftaran daring." },
      { huruf: "D", teks: "Penerapan pendaftaran daring berkaitan dengan waktu tunggu pasien yang lebih singkat dibandingkan puskesmas yang belum menerapkannya." },
      { huruf: "E", teks: "Setiap puskesmas yang menerapkan pendaftaran daring pasti mengalami penurunan waktu tunggu lebih dari 40 menit." }
    ],
    kunci: "D",
    pembahasan: "Kunci: D.<br>Data menunjukkan pola yang konsisten: tiga puskesmas yang menerapkan pendaftaran daring turun 55, 58, dan 45 menit, sedangkan dua puskesmas pembanding tetap di atas 85 menit. Simpulan yang dapat ditarik harus berhati-hati (“berkaitan”), karena jumlahnya sedikit dan faktor lain belum diuji.<br><br>A salah karena “menjamin” dan “semua” merupakan klaim pasti yang tidak didukung data.<br>B salah karena dua puskesmas pembanding hanya menunjukkan keadaan saat ini, bukan ramalan.<br>C salah karena data tidak menguji faktor lain seperti jumlah dokter atau jam layanan.<br>E salah karena “pasti” dan “lebih dari 40 menit” terlalu mutlak untuk tiga puskesmas."
  },
  // ─── Soal 25 · TIU — Penalaran Induktif ───
  {
    id: 25, kategori: "TIU", topik: "Penalaran Induktif",
    teks: "Argumen: “Penurunan tarif angkutan umum akan mengurangi kemacetan kota karena lebih banyak warga beralih dari kendaraan pribadi ke angkutan umum.”<br><br>Pernyataan yang paling memperkuat argumen tersebut adalah ...",
    pilihan: [
      { huruf: "A", teks: "Sebagian warga menilai tarif angkutan umum saat ini sudah terlalu murah." },
      { huruf: "B", teks: "Survei menunjukkan 68% pengguna kendaraan pribadi bersedia beralih ke angkutan umum bila tarifnya turun." },
      { huruf: "C", teks: "Jumlah kendaraan pribadi di kota itu meningkat 20% dalam dua tahun terakhir." },
      { huruf: "D", teks: "Kemacetan di kota itu hanya terjadi pada jam sibuk pagi dan sore." },
      { huruf: "E", teks: "Banjir tahunan merupakan penyebab kemacetan yang paling sering dikeluhkan warga." }
    ],
    kunci: "B",
    pembahasan: "Kunci: B.<br>Argumen bertumpu pada satu mata rantai: tarif turun → warga beralih → kemacetan berkurang. Pernyataan B menguatkan mata rantai itu dengan data kesediaan beralih.<br><br>A justru melemahkan: bila tarif sudah dianggap murah, penurunan tarif tidak lagi menjadi pemicu.<br>C tidak menghubungkan penurunan tarif dengan peralihan moda; data itu hanya menunjukkan tekanan kendaraan pribadi yang makin besar.<br>D tidak relevan dengan hubungan tarif dan peralihan moda.<br>E menyodorkan sebab kemacetan yang lain sehingga melemahkan penjelasan dalam argumen."
  },
  // ─── Soal 26 · TIU — Figural — Serial ───
  {
    id: 26, kategori: "TIU", topik: "Figural — Serial",
    teks: "Carilah gambar yang tepat untuk melanjutkan pola berikut!<br><br><img src='gambarsoal/tryout8/26.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "C",
    pembahasan: "<img src='gambarpembahasan/tryout8/26.jpeg'></img><br>Pola berjalan pada dua hal sekaligus: jumlah sisi bertambah satu (3 → 4 → 5) dan jumlah titik di dalamnya bertambah satu (1 → 2 → 3). Panel berikutnya karena itu harus memiliki 6 sisi dan 4 titik.<br><br>A salah: sisinya sudah 6, tetapi titiknya tetap 3 sehingga pola titik terputus. B salah: sisinya 8, bukan 6. D salah: sisinya 4, bukan 6, walaupun titiknya sudah 4. E salah: sisinya 6, tetapi titiknya 5, bukan 4."
  },
  // ─── Soal 27 · TIU — Figural — Ketidaksamaan ───
  {
    id: 27, kategori: "TIU", topik: "Figural — Ketidaksamaan",
    teks: "Manakah gambar yang berbeda dari gambar lainnya?<br><br><img src='gambarsoal/tryout8/27.jpeg'></img>",
    pilihan: [
      { huruf: "A", teks: "A" },
      { huruf: "B", teks: "B" },
      { huruf: "C", teks: "C" },
      { huruf: "D", teks: "D" },
      { huruf: "E", teks: "E" }
    ],
    kunci: "E",
    pembahasan: "<img src='gambarpembahasan/tryout8/27.jpeg'></img><br>Empat gambar mengikuti hubungan yang sama: jumlah titik selalu satu lebih sedikit daripada jumlah sisi (A: 3 sisi, 2 titik; B: 4 sisi, 3 titik; C: 5 sisi, 4 titik; D: 6 sisi, 5 titik). Gambar E memiliki 5 sisi, tetapi hanya 3 titik, sehingga tidak mengikuti pola.<br><br>Karena itu gambar yang berbeda adalah E."
  },
  // ─── Soal 28 · TKP — Pelayanan Publik ───
  {
    id: 28, kategori: "TKP", topik: "Pelayanan Publik", jenis: "Pelayanan Publik",
    teks: "Seorang ibu datang pukul 14.45 membawa berkas permohonan untuk anaknya yang sedang dirawat. Layanan tutup pukul 15.00, antrean masih 12 orang, dan satu surat persyaratan belum dibawa.<br><br>Tindakan yang paling tepat Anda lakukan sebagai petugas loket adalah ...",
    pilihan: [
      { huruf: "A", teks: "Meminta ibu itu menunggu sebentar, menyiapkan daftar kekurangan berkas, lalu melayaninya setelah antrean selesai agar warga lain tetap terlayani.", poin: 5 },
      { huruf: "B", teks: "Mendahulukan ibu itu tanpa memberi tahu warga lain yang menunggu karena anaknya sedang dirawat di rumah sakit.", poin: 2 },
      { huruf: "C", teks: "Membantu ibu itu melengkapi formulir, lalu meminta ia kembali besok dengan berkas lengkap karena layanan segera tutup.", poin: 4 },
      { huruf: "D", teks: "Meminta ibu itu pulang untuk melengkapi berkasnya dan mengambil nomor antrean baru pada hari berikutnya.", poin: 1 },
      { huruf: "E", teks: "Mengembalikan berkas kepada ibu itu karena tidak lengkap, lalu melayani warga lain sesuai nomor antrean.", poin: 3 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 5, B = 2, C = 4, D = 1, E = 3<br>Petugas yang baik membantu warga tanpa melanggar hak antrean warga lain: siapkan kekurangan berkas, lalu tetap melayani sesuai giliran.<br>Memberi prioritas tanpa penjelasan menimbulkan ketidakadilan di mata warga lain. Membantu mengisi formulir tetapi menyuruh pulang tetap membebani warga yang anaknya dirawat. Menyuruh pulang untuk melengkapi berkas mengabaikan keadaan darurat. Mengembalikan berkas tanpa bantuan sama sekali tidak memberi layanan."
  },
  // ─── Soal 29 · TKP — Pelayanan Publik ───
  {
    id: 29, kategori: "TKP", topik: "Pelayanan Publik", jenis: "Pelayanan Publik",
    teks: "Seorang warga mengunggah keluhan di media sosial instansi: pelayanan lambat dan persyaratan tidak dijelaskan dengan rinci. Unggahan itu mulai dibagikan puluhan orang.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Menghapus unggahan itu karena dianggap mencemarkan nama baik instansi dan isinya tidak benar.", poin: 2 },
      { huruf: "B", teks: "Membalas di kolom komentar dengan menjelaskan prosedur resmi dan meminta warga datang langsung ke kantor dengan berkas yang diperlukan.", poin: 4 },
      { huruf: "C", teks: "Membalas dengan permohonan maaf dan penjelasan singkat, lalu menghubungi warga lewat pesan pribadi untuk menindaklanjuti keluhannya.", poin: 5 },
      { huruf: "D", teks: "Melaporkan unggahan itu kepada atasan dan menunggu arahan sebelum memberi tanggapan apa pun.", poin: 1 },
      { huruf: "E", teks: "Membiarkan unggahan itu beredar karena setiap warga bebas menyampaikan pendapat di media sosial.", poin: 3 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 2, B = 4, C = 5, D = 1, E = 3<br>Keluhan publik harus ditanggapi terbuka: minta maaf, jelaskan langkah perbaikan, lalu tindak lanjuti secara pribadi agar masalah selesai, bukan sekadar menjawab di kolom komentar.<br>Membalas di kolom komentar sudah baik, tetapi tidak menindaklanjuti keluhan warga. Menunggu arahan atasan membuat keluhan terus dibagikan. Menghapus unggahan tidak menyelesaikan masalah dan dapat memperbesar kemarahan publik. Membiarkan keluhan berarti tidak memberi layanan."
  },
  // ─── Soal 30 · TKP — Pelayanan Publik ───
  {
    id: 30, kategori: "TKP", topik: "Pelayanan Publik", jenis: "Pelayanan Publik",
    teks: "Seorang warga mengeluh berkasnya dikembalikan tiga kali karena setiap petugas menyebut persyaratan yang berbeda. Ia menyampaikan keluhan dengan nada tinggi di depan loket.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Mendengarkan keluhannya, lalu menjelaskan bahwa kesalahan informasi sebelumnya bukan tanggung jawab Anda.", poin: 3 },
      { huruf: "B", teks: "Mendengarkan keluhannya, memeriksa berkas, menuliskan persyaratan yang benar secara tertulis, dan meminta maaf atas ketidakpastian sebelumnya.", poin: 5 },
      { huruf: "C", teks: "Mendengarkan keluhannya, memeriksa berkas, lalu meminta rekan lain yang lebih senior untuk menjelaskan ulang persyaratan yang benar kepada warga.", poin: 4 },
      { huruf: "D", teks: "Meminta warga menenangkan diri sebab loket masih melayani warga lain dan suaranya mengganggu.", poin: 1 },
      { huruf: "E", teks: "Menyarankan warga menulis keluhan tertulis ke bagian pengaduan agar diproses dengan prosedur.", poin: 2 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Pelayanan Publik<br>A = 3, B = 5, C = 4, D = 1, E = 2<br>Akar masalahnya adalah informasi persyaratan yang berubah-ubah, sehingga petugas perlu mengakui kekeliruan, memberi informasi yang pasti secara tertulis, dan minta maaf.<br>Meminta bantuan rekan senior membantu, tetapi tidak mengoreksi ketidakpastian informasi. Menyalahkan petugas sebelumnya tidak menyelesaikan masalah warga. Menyuruh tenang justru mengabaikan keluhan. Menyuruh menulis pengaduan formal menambah beban warga yang sudah berulang bolak-balik."
  },
  // ─── Soal 31 · TKP — Jejaring Kerja ───
  {
    id: 31, kategori: "TKP", topik: "Jejaring Kerja", jenis: "Jejaring Kerja",
    teks: "Untuk menyelesaikan program bersama, dinas Anda membutuhkan data dari instansi lain. Permintaan sudah dikirim dua minggu lalu, tetapi belum ada jawaban, sedangkan tenggat laporan makin dekat.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Mengirim surat permintaan ulang dengan bahasa yang lebih tegas agar instansi itu segera menjawab.", poin: 2 },
      { huruf: "B", teks: "Melaporkan kepada atasan bahwa program terhambat karena instansi lain tidak kooperatif dalam memberi data.", poin: 4 },
      { huruf: "C", teks: "Menghubungi pejabat berwenang, menjelaskan kebutuhan dan tenggat, menawarkan bantuan menyusun tabel data, lalu mengirim draf surat resmi.", poin: 3 },
      { huruf: "D", teks: "Menghubungi pejabat yang berwenang, menjelaskan kebutuhan dan tenggat, menanyakan kendala, serta menawarkan surat resmi yang memudahkan.", poin: 5 },
      { huruf: "E", teks: "Mengolah data yang sudah ada saja karena menunggu instansi lain berisiko melewati tenggat.", poin: 1 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 2, B = 4, C = 3, D = 5, E = 1<br>Membangun jejaring berarti menjemput kebutuhan mitra: hubungi pejabat yang berwenang, tanyakan kendala, dan siapkan syarat administratif yang memudahkan mereka, bukan hanya menagih.<br>Menyiapkan draf surat dan tabel sudah membantu, tetapi belum menanyakan kendala yang dihadapi mitra. Mengirim surat ulang yang lebih tegas belum menyentuh kendala mitra. Melapor ke atasan memindahkan masalah tanpa usaha. Mengolah data seadanya menghasilkan laporan yang tidak sahih."
  },
  // ─── Soal 32 · TKP — Jejaring Kerja ───
  {
    id: 32, kategori: "TKP", topik: "Jejaring Kerja", jenis: "Jejaring Kerja",
    teks: "Rekan dari unit lain meminta bantuan mengolah data untuk acara besok. Anda sedang mengejar laporan yang tenggatnya hari ini, sedangkan rekan itu baru pertama kali meminta tolong.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Menolak dengan halus karena pekerjaan Anda lebih mendesak dan tidak ada kewajiban membantu.", poin: 4 },
      { huruf: "B", teks: "Mengatakan bisa membantu besok setelah laporan selesai, lalu melanjutkan pekerjaan sendiri.", poin: 2 },
      { huruf: "C", teks: "Membantu sebagian data sekarang, lalu menyampaikan bahwa sisanya belum bisa dibantu karena laporan Anda harus selesai hari ini juga.", poin: 3 },
      { huruf: "D", teks: "Menerima permintaan itu seketika dan menunda laporan sendiri meskipun tenggatnya hari ini.", poin: 1 },
      { huruf: "E", teks: "Menjelaskan tenggat laporan, menawarkan bantuan singkat untuk bagian tersulit, dan menunjukkan cara mengolah sisanya.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 4, B = 2, C = 3, D = 1, E = 5<br>Membina jejaring kerja berarti tetap membantu tanpa mengorbankan tanggung jawab sendiri: jelaskan tenggat, bantu bagian tersulit secara singkat, dan tunjukkan jalan keluar bagi sisanya.<br>Membantu sebagian tanpa menjelaskan alasan mengecewakan mitra. Menunda bantuan sampai besok tidak menyelesaikan kebutuhan untuk acara besok. Menolak karena tidak ada kewajiban merusak hubungan kerja. Menerima semuanya berisiko melanggar tenggat laporan sendiri."
  },
  // ─── Soal 33 · TKP — Jejaring Kerja ───
  {
    id: 33, kategori: "TKP", topik: "Jejaring Kerja", jenis: "Jejaring Kerja",
    teks: "Program bersama tiga instansi berjalan macet karena masing-masing menilai tugas pihak lain belum selesai. Atasan menunjuk Anda menjadi penghubung.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Mempertemukan ketiga pihak, memetakan tugas dan tenggat yang sudah disepakati, lalu menyusun kesepakatan tertulis tentang langkah berikutnya.", poin: 5 },
      { huruf: "B", teks: "Menghubungi tiap instansi untuk menanyakan kendala masing-masing, mencatat yang sudah dan belum selesai, lalu melaporkan hasilnya kepada atasan.", poin: 3 },
      { huruf: "C", teks: "Mengirim pesan ke grup bersama agar masing-masing instansi menjelaskan sendiri kendalanya.", poin: 2 },
      { huruf: "D", teks: "Mengerjakan sendiri bagian yang dianggap belum selesai agar program dapat berjalan kembali meski di luar tugas sendiri.", poin: 4 },
      { huruf: "E", teks: "Melaporkan kepada atasan bahwa program macet karena ketiga instansi belum saling percaya.", poin: 1 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Jejaring Kerja<br>A = 5, B = 3, C = 2, D = 4, E = 1<br>Kemacetan lintas lembaga diselesaikan dengan mempertemukan pihak, memetakan tugas dan tenggat, lalu menuangkan kesepakatan secara tertulis agar peran masing-masing jelas.<br>Menanyakan kendala satu per satu memberi gambaran, tetapi tidak menyatukan kesepakatan. Meminta penjelasan di grup biasanya berakhir saling menunggu. Mengerjakan sendiri tugas pihak lain mengaburkan peran dan menambah beban. Melapor bahwa penyebabnya ketidakpercayaan tidak menawarkan langkah perbaikan."
  },
  // ─── Soal 34 · TKP — Sosial Budaya ───
  {
    id: 34, kategori: "TKP", topik: "Sosial Budaya", jenis: "Sosial Budaya",
    teks: "Tim kerja Anda baru dibentuk dan anggotanya berasal dari berbagai daerah. Di rapat kedua, seorang anggota tersinggung karena gurauan rekan yang berbeda daerah dianggap merendahkan sukunya. Rapat menjadi canggung.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Mengalihkan pembicaraan ke agenda rapat agar suasana tidak rusak dan pembahasan kembali menjadi fokus.", poin: 2 },
      { huruf: "B", teks: "Menjelaskan kepada anggota yang tersinggung bahwa gurauan itu bukan bermaksud menghina.", poin: 3 },
      { huruf: "C", teks: "Menghentikan rapat sejenak, menegaskan bahwa gurauan berbasis latar suku tidak pantas, membuka dialog, dan menyepakati aturan bertindak bersama.", poin: 5 },
      { huruf: "D", teks: "Menegur pemberi gurauan di depan tim, lalu melanjutkan rapat dan membicarakan masalah itu secara pribadi setelahnya.", poin: 4 },
      { huruf: "E", teks: "Membiarkan karena setiap orang berbeda pendapat dan suasana akan membaik dengan sendirinya.", poin: 1 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Sosial Budaya<br>A = 2, B = 3, C = 5, D = 4, E = 1<br>Konflik latar budaya harus ditangani terbuka: hentikan, tegaskan bahwa gurauan bernuansa suku tidak pantas, dialog singkat, lalu sepakati aturan bekerja bersama agar kejadian tidak terulang.<br>Menegur di depan tim lalu membicarakan pribadi sudah tegas, tetapi belum memberi kesepakatan bersama. Mengalihkan pembicaraan membiarkan masalah mengendap. Menjelaskan maksud pemberi gurauan mengabaikan perasaan yang tersinggung. Membiarkan berisiko memicu konflik yang lebih besar."
  },
  // ─── Soal 35 · TKP — Sosial Budaya ───
  {
    id: 35, kategori: "TKP", topik: "Sosial Budaya", jenis: "Sosial Budaya",
    teks: "Anda bertugas di daerah dengan adat yang kuat. Tokoh adat setempat meminta acara sosialisasi dimulai dengan upacara adat, padahal jadwal dari kantor sangat ketat dan sebagian peserta dari luar daerah belum paham adat itu.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Menjalankan acara sesuai jadwal kantor dan menjelaskan kepada tokoh adat bahwa waktu sangat terbatas.", poin: 4 },
      { huruf: "B", teks: "Menyediakan waktu singkat untuk upacara adat, menjelaskan maknanya kepada peserta luar, lalu menyesuaikan susunan acara agar tetap selesai tepat waktu.", poin: 5 },
      { huruf: "C", teks: "Menyetujui upacara adat tanpa menyesuaikan jadwal, lalu meminta setiap pembicara mempercepat penyampaian agar acara selesai tepat waktu.", poin: 2 },
      { huruf: "D", teks: "Menolak upacara adat karena acara resmi harus mengikuti ketentuan kantor dan waktu sudah tertulis.", poin: 3 },
      { huruf: "E", teks: "Menyerahkan keputusan kepada ketua panitia lokal dan membiarkan acara berjalan sesuai keinginan tokoh adat.", poin: 1 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Sosial Budaya<br>A = 4, B = 5, C = 2, D = 3, E = 1<br>Menghormati adat setempat tanpa mengorbankan tujuan kegiatan: beri ruang singkat untuk upacara adat, jelaskan maknanya bagi peserta luar, dan sesuaikan susunan acara agar tenggat tetap terpenuhi.<br>Menyetujui upacara tetapi tidak menyesuaikan jadwal membuat acara kacau. Menjalankan acara tanpa ruang adat bisa dianggap tidak menghormati tuan rumah. Menolak langsung berpotensi menyinggung masyarakat setempat. Menyerahkan keputusan sepenuhnya berarti lepas dari tanggung jawab panitia."
  },
  // ─── Soal 36 · TKP — Sosial Budaya ───
  {
    id: 36, kategori: "TKP", topik: "Sosial Budaya", jenis: "Sosial Budaya",
    teks: "Anda diminta mewakili kantor dalam rapat warga yang dihadiri tokoh dari beberapa latar belakang agama dan suku. Salah satu tokoh mengusulkan agar bantuan hanya diberikan kepada kelompoknya karena dianggap paling membutuhkan.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Menyetujui usulan itu karena tokoh tersebut paling memahami kondisi warganya sendiri di lapangan.", poin: 2 },
      { huruf: "B", teks: "Mendengarkan usulan itu dan mencatatnya sebagai masukan tanpa memberi tanggapan di forum.", poin: 3 },
      { huruf: "C", teks: "Menyampaikan bahwa bantuan disalurkan berdasarkan data, lalu meminta tokoh tersebut mendata warganya untuk diverifikasi bersama petugas.", poin: 4 },
      { huruf: "D", teks: "Menegaskan bantuan diberikan berdasarkan kriteria dan data yang sama untuk semua warga, lalu mengajak semua pihak mendata calon penerima.", poin: 5 },
      { huruf: "E", teks: "Menunda pembahasan usulan itu sampai rapat berikutnya agar tidak menyinggung pihak mana pun.", poin: 1 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Sosial Budaya<br>A = 2, B = 3, C = 4, D = 5, E = 1<br>Penyaluran bantuan harus netral: tegaskan kriteria yang sama untuk semua warga dan ajak semua pihak mendata calon penerima agar keputusan dapat dipertanggungjawabkan.<br>Meminta tokoh mendata warganya sudah adil, tetapi belum menegaskan kriteria bagi yang lain. Menyetujui usulan melanggar keadilan. Mencatat masukan tanpa tanggapan membiarkan kesan diskriminasi. Menunda pembahasan membiarkan ketegangan berlanjut."
  },
  // ─── Soal 37 · TKP — Adaptasi TIK ───
  {
    id: 37, kategori: "TKP", topik: "Adaptasi TIK", jenis: "Adaptasi TIK",
    teks: "Kantor Anda mulai menggunakan aplikasi persuratan baru. Seorang rekan senior menolak memakainya karena merasa cara lama lebih cepat, sementara tenggat laporan sudah dekat.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Melaporkan penolakan itu kepada atasan agar kebijakan penggunaan aplikasi dapat ditegakkan.", poin: 2 },
      { huruf: "B", teks: "Membiarkan saja karena setiap pegawai punya cara kerja masing-masing yang nyaman.", poin: 4 },
      { huruf: "C", teks: "Menggunakan aplikasi baru untuk pekerjaan sendiri sambil terus mengingatkan rekan itu bahwa aplikasi itu wajib dipakai oleh setiap pegawai.", poin: 3 },
      { huruf: "D", teks: "Ikut memakai cara lama agar rekan senior tidak merasa ditinggalkan dan pekerjaan cepat selesai.", poin: 1 },
      { huruf: "E", teks: "Menawarkan mendampingi rekan itu mencoba aplikasi, menunjukkan manfaatnya, lalu meminta masukan kendalanya kepada pengelola aplikasi.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 2, B = 4, C = 3, D = 1, E = 5<br>Pegawai yang adaptif tidak hanya bisa memakai teknologi baru, tetapi juga membantu orang lain menyesuaikan diri: dampingi, tunjukkan manfaatnya, dan sampaikan kendalanya kepada pengelola.<br>Mengingatkan kewajiban saja belum menyelesaikan hambatan teknis rekan. Melaporkan ke atasan menutup ruang pendampingan. Membiarkan berarti kebijakan tidak berjalan. Ikut memakai cara lama menghambat penerapan aplikasi."
  },
  // ─── Soal 38 · TKP — Adaptasi TIK ───
  {
    id: 38, kategori: "TKP", topik: "Adaptasi TIK", jenis: "Adaptasi TIK",
    teks: "Sistem antrean daring instansi mengalami gangguan pada jam sibuk. Warga sedang memadati ruang tunggu, dan aplikasi belum bisa dipastikan kapan pulih.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Mengumumkan gangguan secara terbuka, melayani warga dengan pencatatan manual sementara, lalu memindahkan datanya ke sistem setelah pulih.", poin: 5 },
      { huruf: "B", teks: "Mengumumkan gangguan kepada warga dan meminta mereka kembali setelah sistem pulih.", poin: 3 },
      { huruf: "C", teks: "Mencatat antrean secara manual tetapi tidak mengumumkan kepada warga agar tidak terjadi kepanikan.", poin: 4 },
      { huruf: "D", teks: "Meminta warga bersabar menunggu sambil sesekali mencoba sistem dan berharap segera pulih.", poin: 2 },
      { huruf: "E", teks: "Menutup layanan hari ini karena sistem tidak dapat digunakan dan membuka kembali esok hari.", poin: 1 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 5, B = 3, C = 4, D = 2, E = 1<br>Gangguan sistem tidak boleh menghentikan layanan: umumkan keadaan secara terbuka, gunakan prosedur manual, lalu pindahkan data setelah sistem pulih.<br>Mengumumkan lalu menyuruh pulang menunda layanan. Mencatat manual tanpa memberi tahu warga memicu kebingungan. Meminta warga menunggu tanpa solusi membuang waktu mereka. Menutup layanan menambah beban kepada warga."
  },
  // ─── Soal 39 · TKP — Adaptasi TIK ───
  {
    id: 39, kategori: "TKP", topik: "Adaptasi TIK", jenis: "Adaptasi TIK",
    teks: "Seorang rekan mengirim berkas berisi data pribadi warga ke grup percakapan kantor agar mudah diakses. Padahal berkas itu hanya diperlukan satu bagian saja.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Memindahkan berkas itu ke folder bersama yang aksesnya hanya untuk pegawai yang menanganinya.", poin: 3 },
      { huruf: "B", teks: "Mengingatkan rekan itu secara pribadi agar lebih berhati-hati mengirim berkas berisi data warga.", poin: 1 },
      { huruf: "C", teks: "Meminta berkas itu dihapus dari grup, menjelaskan larangan menyebar data pribadi, dan mengusulkan folder terbatas untuk pengelolaannya.", poin: 5 },
      { huruf: "D", teks: "Melaporkan peristiwa itu kepada atasan agar menjadi dasar aturan baru tentang pengelolaan data pribadi, tanpa meminta berkasnya ditarik dari grup.", poin: 4 },
      { huruf: "E", teks: "Membiarkan saja karena pesan di grup internal kantor aman dan hanya dibaca oleh rekan kerja sendiri.", poin: 2 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Adaptasi TIK<br>A = 3, B = 1, C = 5, D = 4, E = 2<br>Data pribadi harus dikelola dengan prinsip pelindungan: minta berkas dihapus dari grup, jelaskan aturannya, dan usulkan kanal berbagi yang aksesnya terbatas.<br>Melapor ke atasan penting untuk pembelajaran, tetapi berkasnya masih tersebar di grup. Memindahkan ke folder bersama belum menarik berkas dari percakapan. Mengingatkan secara pribadi lembut tetapi tidak menghentikan penyebaran. Membiarkan membuka risiko kebocoran data warga."
  },
  // ─── Soal 40 · TKP — Profesionalisme ───
  {
    id: 40, kategori: "TKP", topik: "Profesionalisme", jenis: "Profesionalisme",
    teks: "Pada hari yang sama, atasan memberi tugas mendesak ke Anda, sementara dua pekerjaan lain sudah hampir tenggat. Anda diminta menyelesaikannya secepatnya.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Menerima semua tugas dan mengerjakannya bergantian sampai selesai walau harus lembur.", poin: 4 },
      { huruf: "B", teks: "Menyusun prioritas berdasarkan tenggat dan dampak, mengonfirmasi urutan kepada atasan, lalu melaporkan perkembangan secara berkala.", poin: 5 },
      { huruf: "C", teks: "Menerima tugas baru, lalu meminta rekan lain mengambil alih salah satu pekerjaan yang tenggatnya paling dekat.", poin: 2 },
      { huruf: "D", teks: "Menyampaikan kepada atasan bahwa Anda tidak sanggup menyelesaikannya tepat waktu.", poin: 3 },
      { huruf: "E", teks: "Menunda tugas baru sampai pekerjaan lain selesai tanpa memberi tahu atasan maupun rekan satu tim.", poin: 1 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Profesionalisme<br>A = 4, B = 5, C = 2, D = 3, E = 1<br>Profesional berarti mengelola tanggung jawab secara terbuka: susun prioritas, konfirmasi urutan kepada atasan, lalu laporkan perkembangan agar ekspektasi sesuai kemampuan.<br>Menerima semua tanpa perencanaan berisiko semua tenggat terlewat. Meminta rekan mengambil alih tanggung jawab sendiri kurang etis. Menyatakan tidak sanggup tanpa solusi menutup kemungkinan pengaturan prioritas. Menunda tanpa memberi tahu membuat atasan kehilangan kendali atas pekerjaan."
  },
  // ─── Soal 41 · TKP — Profesionalisme ───
  {
    id: 41, kategori: "TKP", topik: "Profesionalisme", jenis: "Profesionalisme",
    teks: "Anda menyadari ada kesalahan angka pada laporan yang sudah dikirim ke atasan kemarin. Atasan belum memberi tanggapan.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Menunggu sampai atasan menanyakan atau memberi catatan atas laporan tersebut.", poin: 1 },
      { huruf: "B", teks: "Memperbaiki sendiri laporan itu dan mengirim ulang tanpa menyebutkan kesalahannya.", poin: 2 },
      { huruf: "C", teks: "Menyampaikan kesalahan itu kepada atasan, meminta maaf, lalu segera mengirim laporan yang sudah diperbaiki tanpa menjelaskan penyebabnya.", poin: 4 },
      { huruf: "D", teks: "Melaporkan kesalahan itu secepatnya, menjelaskan penyebabnya, mengirim versi yang sudah diperbaiki, dan mencatat langkah pencegahan.", poin: 5 },
      { huruf: "E", teks: "Mengganti berkas laporan di ruang kerja atasan tanpa memberitahunya agar tidak menimbulkan keributan.", poin: 3 }
    ],
    kunci: "D",
    pembahasan: "Jenis: Profesionalisme<br>A = 1, B = 2, C = 4, D = 5, E = 3<br>Profesionalisme menuntut kejujuran atas kesalahan: segera laporkan, jelaskan penyebabnya, kirim perbaikan, dan tetapkan langkah pencegahan agar tidak terulang.<br>Meminta maaf dan mengirim perbaikan sudah baik, tetapi belum menjelaskan penyebab dan pencegahannya. Menunggu ditanya berarti membiarkan laporan yang salah dipakai lebih lama. Mengirim ulang tanpa pemberitahuan membuat atasan tidak tahu ada perubahan. Mengganti berkas diam-diam justru tidak jujur."
  },
  // ─── Soal 42 · TKP — Profesionalisme ───
  {
    id: 42, kategori: "TKP", topik: "Profesionalisme", jenis: "Profesionalisme",
    teks: "Seorang rekan satu tim sering datang terlambat dan menyelesaikan bagiannya lebih lambat, sehingga anggota lain harus menutup kekurangannya.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Melaporkan kebiasaan rekan itu kepada atasan agar ada tindakan tegas dari pimpinan.", poin: 3 },
      { huruf: "B", teks: "Menutup kekurangan pekerjaannya tanpa membicarakannya agar tim tetap selesai tepat waktu.", poin: 4 },
      { huruf: "C", teks: "Mengingatkan rekan itu di depan tim saat rapat agar seluruh anggota mengetahuinya.", poin: 2 },
      { huruf: "D", teks: "Menyampaikan keluhan kepada anggota tim lain agar bersama-sama menegurnya.", poin: 1 },
      { huruf: "E", teks: "Mengajaknya bicara secara pribadi untuk menanyakan kendalanya, lalu menyepakati pembagian tugas dan tenggat yang lebih jelas.", poin: 5 }
    ],
    kunci: "E",
    pembahasan: "Jenis: Profesionalisme<br>A = 3, B = 4, C = 2, D = 1, E = 5<br>Masalah kinerja sebaiknya dibicarakan langsung secara pribadi: cari tahu kendalanya, lalu sepakati pembagian tugas dan tenggat yang jelas agar tim berjalan.<br>Mengingatkan di depan tim dapat merendahkan rekannya. Melapor ke atasan berarti melewati jalan dialog. Menutup kekurangan tanpa membicarakannya membuat masalah berulang. Mengajak anggota lain menegur justru memperkuat konflik di dalam tim."
  },
  // ─── Soal 43 · TKP — Anti Radikalisme ───
  {
    id: 43, kategori: "TKP", topik: "Anti Radikalisme", jenis: "Anti Radikalisme",
    teks: "Seorang rekan kantor mulai mengikuti pengajian daring yang mengajarkan bahwa pemeluk agama lain harus dijauhi dan diperlakukan sebagai musuh. Ia mulai mengajak rekan lain bergabung.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Mengajaknya berdiskusi secara pribadi, mengingatkan nilai kerukunan, lalu melapor ke atasan atau pihak berwenang bila ajakan itu berlanjut.", poin: 5 },
      { huruf: "B", teks: "Mengingatkan rekan itu di grup kantor agar seluruh pegawai tahu bahwa ajaran itu keliru dan menyesatkan.", poin: 2 },
      { huruf: "C", teks: "Menolak ajakannya dan meminta rekan lain tidak bergabung, tetapi tidak memberitahukan hal itu kepada atasan maupun pihak lain karena merasa cukup.", poin: 4 },
      { huruf: "D", teks: "Mendengarkan ajarannya dulu agar dapat menilai sendiri apakah benar-benar menyimpang dari ajaran agama.", poin: 3 },
      { huruf: "E", teks: "Menjauh darinya dan tidak peduli karena keyakinan seseorang adalah urusan pribadinya sendiri.", poin: 1 }
    ],
    kunci: "A",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 5, B = 2, C = 4, D = 3, E = 1<br>Ajaran yang memusuhi pemeluk agama lain harus dilawan dengan dialog dan pelaporan: dekati secara pribadi, ingatkan kerukunan, lalu laporkan bila masih berlanjut.<br>Menolak dan mengingatkan rekan lain sudah baik, tetapi tidak mengoreksi akar ajaran. Mengingatkan di grup dapat mempermalukan dan memicu pembelaan diri. Mendengarkan untuk menilai sendiri tidak menghentikan penyebaran. Menjauhkan diri membiarkan ajakan terus berjalan."
  },
  // ─── Soal 44 · TKP — Anti Radikalisme ───
  {
    id: 44, kategori: "TKP", topik: "Anti Radikalisme", jenis: "Anti Radikalisme",
    teks: "Di grup alumni, seorang teman menyebarkan video yang mengajak mahasiswa tidak menghormati bendera dan menyebut negara ini bagian dari kelompok yang harus dilawan.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Keluar dari grup agar tidak ikut terpengaruh dan tidak dianggap menyetujui ajakan itu.", poin: 2 },
      { huruf: "B", teks: "Membalas video itu dengan sindiran keras agar penyebarnya tahu pandangannya keliru.", poin: 1 },
      { huruf: "C", teks: "Mendata bukti ajakan itu, menegaskan di grup bahwa ajakan itu bertentangan dengan dasar negara, lalu melaporkan ke pihak berwenang.", poin: 5 },
      { huruf: "D", teks: "Menegaskan di grup bahwa ajakan itu keliru dan mengingatkan teman-teman agar tidak menyebarluaskannya.", poin: 4 },
      { huruf: "E", teks: "Mendiamkan saja karena grup alumni bukan tempat untuk membahas urusan politik.", poin: 3 }
    ],
    kunci: "C",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 2, B = 1, C = 5, D = 4, E = 3<br>Ajakan yang menolak dasar negara harus diluruskan sekaligus dilaporkan; bukti disimpan agar penanganan oleh pihak berwenang dapat berjalan.<br>Menegaskan di grup sudah benar, tetapi tanpa bukti dan laporan persoalan berhenti di percakapan. Keluar grup menghindari konfrontasi tetapi ajakan tetap beredar. Membalas dengan sindiran memicu perdebatan, bukan perbaikan. Diam membiarkan ajakan menyebar."
  },
  // ─── Soal 45 · TKP — Anti Radikalisme ───
  {
    id: 45, kategori: "TKP", topik: "Anti Radikalisme", jenis: "Anti Radikalisme",
    teks: "Seorang pemuda di lingkungan Anda mengaku diajak bergabung dengan kelompok yang mendorong ia pergi ke luar negeri untuk ikut berperang atas nama agama.<br><br>Tindakan yang paling tepat Anda lakukan adalah ...",
    pilihan: [
      { huruf: "A", teks: "Mengingatkan pemuda itu tentang risiko hukum dan bahaya kegiatannya, lalu memantau pergaulannya setiap hari agar tidak terjerumus lebih jauh.", poin: 4 },
      { huruf: "B", teks: "Mengajaknya berdiskusi, memberi pemahaman bahwa perang bukan jalan membela agama, lalu melaporkan ajakan itu ke aparat atau tokoh setempat.", poin: 5 },
      { huruf: "C", teks: "Memberi tahu orang tua pemuda itu agar mereka melarangnya pergi tanpa melaporkan ajakan tadi.", poin: 3 },
      { huruf: "D", teks: "Menyebarkan cerita itu di lingkungan agar warga mewaspadai kelompok tersebut dan melaporkannya kepada pengurus setempat.", poin: 2 },
      { huruf: "E", teks: "Membiarkan karena keputusan pergi atau tidak sepenuhnya menjadi hak pemuda itu dan keluarganya.", poin: 1 }
    ],
    kunci: "B",
    pembahasan: "Jenis: Anti Radikalisme<br>A = 4, B = 5, C = 3, D = 2, E = 1<br>Ajakan berangkat untuk berperang atas nama agama harus dicegah sekaligus dilaporkan: dekati pemuda itu, luruskan pemahamannya, dan sampaikan informasi kepada aparat atau tokoh setempat.<br>Memberi tahu orang tua membantu, tetapi tanpa laporan jaringan perekrutnya tetap berjalan. Mengingatkan risiko sambil memantau belum menyentuh ajaran yang keliru. Menyebarkan cerita berisiko menjadi gosip dan tidak menolong langsung. Membiarkan membuka peluang pemuda itu berangkat."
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
async function seedSoalPaket8() {
  const masalah = validasiSoal(soalData);
  if (masalah.length > 0) {
    console.error('Seed dibatalkan: ' + masalah.length + ' masalah pada data soal Tes Posisi Awal (Paket 8).');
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

    // Hapus data lama untuk tryout_id = 8
    await client.query(`DELETE FROM pilihan_jawaban WHERE soal_id IN (SELECT id FROM soal WHERE tryout_id = 8)`);
    await client.query(`DELETE FROM soal WHERE tryout_id = 8`);

    for (const soal of soalData) {
      const result = await client.query(
        `INSERT INTO soal (tryout_id, nomor_soal, kategori, topik, teks, kunci, pembahasan)
         VALUES (8, $1, $2, $3, $4, $5, $6)
         RETURNING id`,
        [soal.id, soal.kategori, soal.topik, soal.teks, soal.kunci, soal.pembahasan]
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
    console.log('Seed soal Paket 8 berhasil: ' + soalData.length + ' soal');

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Gagal seed soal Paket 8:', err.message);
    throw err;
  } finally {
    client.release();
    pool.end();
  }
}

seedSoalPaket8().catch(() => process.exit(1));
