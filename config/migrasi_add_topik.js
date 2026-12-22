require('dotenv').config({ path: require('path').join(__dirname, '..', 'backend', '.env') });
const pool = require('./db');

/*
  ══════════════════════════════════════════════════════════
  MIGRASI KOLOM `topik` PADA TABEL soal
  ══════════════════════════════════════════════════════════

  Kolom `topik` dipakai mesin laporan ("Peta Titik Tajam") untuk
  menghitung kelemahan per topik, bukan hanya per subtes.

  Nama topik mengikuti services/taksonomi.js — jangan membuat
  nama baru di luar daftar itu.

  Aman dijalankan berulang (ADD COLUMN IF NOT EXISTS).

  Jalankan:  node config/migrasi_add_topik.js
  ══════════════════════════════════════════════════════════
*/

async function migrasi() {
  console.log('Menambahkan kolom topik ke tabel soal...');
  await pool.query(
    `ALTER TABLE soal
     ADD COLUMN IF NOT EXISTS topik VARCHAR(60)`
  );
  console.log(' Kolom topik berhasil ditambahkan');

  const cek = await pool.query(
    `SELECT column_name, data_type
     FROM information_schema.columns
     WHERE table_name = 'soal' AND column_name = 'topik'`
  );
  console.log(' Hasil cek:', cek.rows);

  const kosong = await pool.query(
    `SELECT tryout_id, COUNT(*) AS soal_tanpa_topik
     FROM soal WHERE topik IS NULL GROUP BY tryout_id ORDER BY tryout_id`
  );
  if (kosong.rows.length > 0) {
    console.log(' Soal tanpa topik (belum bisa dilaporkan per topik):');
    kosong.rows.forEach((r) => console.log('   tryout_id ' + r.tryout_id + ': ' + r.soal_tanpa_topik + ' soal'));
    console.log(' Jalankan seed paket yang sudah punya topik untuk mengisinya.');
  } else {
    console.log(' Semua soal sudah punya topik.');
  }

  await pool.end();
}

migrasi().catch(err => {
  console.error(' Gagal migrasi:', err.message);
  process.exit(1);
});
