require('dotenv').config({ path: require('path').join(__dirname, '..', 'backend', '.env') });
const pool = require('./db');

/*
  ══════════════════════════════════════════════════════════
  BARIS PAKET 8 — "Tes Kemampuanmu Gratis" (gratis, nama publik paket diagnostik)
  ══════════════════════════════════════════════════════════

  Menambahkan / memperbarui baris paket_tryout untuk tryout_id = 8:
    45 soal · 40 menit · harga 0 (gratis) · aktif.

  Wajib dijalankan SEBELUM config/seed-soal-paket8.js, karena
  soal.tryout_id punya foreign key ke paket_tryout(tryout_id).

  Aman dijalankan berulang (ON CONFLICT ... DO UPDATE).
  Tidak menghapus data apa pun.

  Jalankan:  node config/seed-paket8-paket.js
  ══════════════════════════════════════════════════════════
*/

async function seedPaket8() {
  try {
    await pool.query(`
      INSERT INTO paket_tryout
        (tryout_id, nama_paket, deskripsi, jumlah_soal, waktu_menit,
         harga, harga_asli, stripe_color, is_baru, is_aktif)
      VALUES
         (8, 'Tes Kemampuanmu Gratis',
         'Diagnostik 45 soal (TWK, TIU, TKP) untuk memetakan posisi dan titik lemah sebelum belajar.',
         45, 40, 0, 0, '#0EA5E9', true, true)
      ON CONFLICT (tryout_id) DO UPDATE SET
        nama_paket   = EXCLUDED.nama_paket,
        deskripsi    = EXCLUDED.deskripsi,
        jumlah_soal  = EXCLUDED.jumlah_soal,
        waktu_menit  = EXCLUDED.waktu_menit,
        harga        = EXCLUDED.harga,
        harga_asli   = EXCLUDED.harga_asli,
        stripe_color = EXCLUDED.stripe_color,
        is_baru      = EXCLUDED.is_baru,
        is_aktif     = EXCLUDED.is_aktif;
    `);

    const cek = await pool.query(
      `SELECT tryout_id, nama_paket, jumlah_soal, waktu_menit, harga, is_aktif
       FROM paket_tryout WHERE tryout_id = 8`
    );
    console.log('Paket 8 tersimpan:');
    console.log(' ', cek.rows[0]);
  } catch (err) {
    console.error('Gagal menyimpan baris paket 8:', err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedPaket8();
