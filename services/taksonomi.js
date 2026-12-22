/* ══════════════════════════════════════════════════════════════════
   TAKSONOMI TOPIK — satu-satunya sumber nama topik di seluruh produk
   Dipakai oleh seed soal (kolom `soal.topik`) dan mesin laporan.
   Jangan membuat nama topik baru di tempat lain; kalau perlu berubah,
   ubah di sini dan cek konsistensinya dengan `node scripts/cocok_topik.js`.
   ══════════════════════════════════════════════════════════════════ */

/* TIU: klaster → topik halus (nama persis seperti yang dipakai di seed) */
const KLASTER_TIU = {
  "Silogisme":          "Penalaran Deduktif",
  "Penalaran Analitis": "Penalaran Deduktif",
  "Penalaran Induktif": "Penalaran Verbal",
  "Analogi Verbal":     "Penalaran Verbal",
  "Deret Angka":        "Kuantitatif",
  "Perbandingan Kuantitatif": "Kuantitatif",
  "Kesamaan Hasil":     "Kuantitatif",
  "Kecukupan Data":     "Kuantitatif",
  "Berhitung":          "Kuantitatif",
  "Soal Cerita":        "Kuantitatif",
  "Figural":            "Figural",
  "Figural — Serial":          "Figural",
  "Figural — Ketidaksamaan":   "Figural",
};

/* Nama klaster TIU untuk tampilan laporan */
const LABEL_KLASTER = {
  "Penalaran Verbal":    "Penalaran Verbal",
  "Penalaran Deduktif":  "Penalaran Deduktif",
  "Kuantitatif":         "Kuantitatif",
  "Figural":             "Figural",
};

/* Langkah perbaikan kecil (micro-fix) per topik.
   Satu topik = satu kalimat taktis, bukan materi panjang. */
const LANGKAH = {
  // TWK
  "Nasionalisme": "Latih soal yang mengukur sikap terhadap bangsa sendiri: pilih opsi yang mengutamakan kepentingan bangsa tanpa merendahkan pihak lain.",
  "Integritas": "Hafalkan pola jawaban integritas: sesuai fakta, menolak gratifikasi, dan melaporkan ke saluran resmi.",
  "Bela Negara": "Ingat bahwa bela negara versi sipil adalah taat prosedur, menjaga kerukunan, dan melapor ke aparat — bukan bertindak sendiri.",
  "Empat Konsensus Kebangsaan": "Hafalkan rumusan Pancasila, pasal-pasal pokok UUD 1945, dan fakta dasar NKRI serta Bhinneka Tunggal Ika.",
  "Bahasa Indonesia": "Latih kalimat efektif dan kata baku (praktik, analisis, sistem, objek); periksa pemborosan kata.",
  // TIU
  "Silogisme": "Gamarkan setiap premis sebagai himpunan; pastikan kesimpulan tidak melampaui premis.",
  "Penalaran Analitis": "Susun urutan/posisi dalam tabel kecil sebelum menjawab.",
  "Penalaran Induktif": "Pilih opsi yang paling berhati-hati (“berkaitan”, “paling berpeluang”), bukan yang mutlak (“menjamin”, “satu-satunya”).",
  "Analogi Verbal": "Tentukan dulu hubungan antar kata pada soal, baru cari opsi dengan hubungan sejenis.",
  "Deret Angka": "Cek selisih, rasio, dan selisih bertingkat berurutan sebelum menebak.",
  "Perbandingan Kuantitatif": "Hitung kedua kuantitas; jika belum pasti, cari pasangan nilai ekstrem yang mengubah kesimpulan.",
  "Kesamaan Hasil": "Jangan menebak: hitung hasil tiap pasangan pembagian, lalu bandingkan.",
  "Kecukupan Data": "Uji tiap pernyataan sendirian dengan nilai ekstrem; gabungkan hanya bila keduanya belum cukup.",
  "Berhitung": "Latih operasi campuran, pecahan, dan persen tanpa kalkulator dalam 30–60 detik.",
  "Soal Cerita": "Tulis diketahui → ditanya → rumus sebelum menghitung.",
  "Figural": "Pisahkan atribut yang berubah (sisi, titik, rotasi, arah) dan lacak satu per satu.",
  "Figural — Serial": "Tuliskan aturan polanya (sisi/titik/rotasi bertambah berapa tiap langkah) sebelum melihat opsi.",
  "Figural — Ketidaksamaan": "Bandingkan atribut yang sama di semua opsi; cari yang menyimpang dari pola yang lain.",
  // TKP
  "Pelayanan Publik": "Pilih tindakan yang tetap berpihak pada warga sekaligus tertib prosedur; hindari yang mengorbankan hak warga lain.",
  "Jejaring Kerja": "Libatkan pihak yang berwenang dan tawarkan data yang memudahkan mitra, bukan saling menyalahkan.",
  "Sosial Budaya": "Hormati kebiasaan setempat tanpa mengorbankan tujuan kegiatan; cari jalan tengah yang bisa dijelaskan.",
  "Adaptasi TIK": "Pakai teknologi baru, bantu orang lain menyesuaikan diri, dan laporkan kendalanya ke pengelola.",
  "Profesionalisme": "Akui kesalahan, laporkan, perbaiki, dan catat langkah pencegahannya.",
  "Anti Radikalisme": "Dekati secara pribadi, luruskan dengan dialog, dan laporkan bila ajakan terus berlanjut.",
};

/* Fallback kalau ada topik di DB yang belum terdaftar di atas */
const LANGKAH_DEFAULT = "Tandai topik ini, kerjakan 5 soal lagi tentangnya, lalu baca pembahasannya satu per satu.";

function klasterTiU(topik) {
  return KLASTER_TIU[topik] || null;
}

function langkah(topik) {
  return LANGKAH[topik] || LANGKAH_DEFAULT;
}

/* Cek konsistensi: semua topik yang dipakai harus terdaftar di taksonomi. */
function topikTidakDikenal(listTopik) {
  return (listTopik || []).filter(function (t) {
    return !!t && !KLASTER_TIU[t] && !LANGKAH[t];
  });
}

module.exports = {
  KLASTER_TIU,
  LABEL_KLASTER,
  LANGKAH,
  LANGKAH_DEFAULT,
  klasterTiU,
  langkah,
  topikTidakDikenal,
};
