# Paket 0 — "Tes Kemampuanmu Gratis"
### Rancangan produk: taksonomi topik, alokasi soal, dan bentuk laporan

Dokumen rancangan. Semua angka di sini adalah usulan kerja, bukan keputusan final.

**Status pengerjaan.** `config/seed-soal-paket8.js` **lengkap 45/45 (tryout_id 8)** dan lolos `verify_seed.js` tanpa masalah: TWK 1–12, TIU 13–27 (silogisme 4, deret 3, kesamaan hasil 2, kecukupan data 2, penalaran induktif 2, figural 2), TKP 28–45 (6 aspek × 3). Gambar: 6 tabel deret (17–19) + 4 panel figural (26–27). Audit `audit_tkp.js` dan `audit_tiu_numerik.js` bersih. **Mesin laporan "Peta Titik Tajam" sudah dibuat** (`services/taksonomi.js` + `services/laporan.js` + `GET /api/tryout/laporan/:tryout_id` + halaman `frontend/laporan.html`). Laporan berisi: posisi (jarak ke ambang per subtes, berlabel estimasi), peta titik tajam per topik dengan status Temuan/Indikasi/Kecenderungan, profil kecepatan, tiga titik prioritas beserta langkah kecil, dan rencana 14 hari. Kolom `soal.topik` ditambahkan lewat `config/migrasi_add_topik.js`; `sisa_waktu` sekarang ikut tersimpan per jawaban supaya kecepatan bisa dihitung.

**Sudah tayang (22 Des 2026)**: baris `paket_tryout` tryout_id 8, kolom `soal.topik`, dan 45 soal sudah masuk database; kode ter-push ke GitHub (commit 940d3de) dan GitHub Pages sudah menayangkan `frontend/laporan.*` di `skd-academy.my.id`. API live mengembalikan paket 8 (45 soal, Rp0) dan endpoint `/api/tryout/laporan/8` hidup.

---

## 1. Keputusan yang sudah dikunci

| Keputusan | Isi |
|---|---|
| Segmen | Calon peserta seleksi yang butuh tahu posisi dan kemampuannya |
| Bentuk rilis v1 | 45 soal, satu sesi, ±40 menit |
| Bentuk final (v2) | Dua tahap: skrining 20 soal → konfirmasi 25 soal pada topik terlemah |
| Nama publik | **Tes Kemampuanmu Gratis** (jangan "Paket 0" — terdengar versi murahan) |
| Nama internal | tryout_id 8 (lihat §8: jangan pakai 0) |
| Sumber TWK & TKP | Model dari Try Out Paket 5 |
| Sumber TIU | Model dari Try Out Paket 7 (penalaran induktif, silogisme, analitis, kesamaan hasil, kecukupan data, deret, perbandingan kuantitatif, figural) |

Prinsip yang dipakai: **tiru model soal, jangan salin soal.** Paket 0 harus soal baru dengan tingkat kesulitan dan gaya yang setara, bukan variasi dari 770 soal yang sudah ada.

---

## 2. Batasan aritmetika: kenapa 45 soal tidak bisa memberi granularity penuh

Ini bagian yang menentukan janji apa yang boleh diucapkan ke calon pembeli.

Kamu ingin laporan sampai tingkat **silogisme** (topik halus TIU) dan **jejaring kerja** (aspek TKP), tapi ada 11 topik halus di TIU sendiri. Ambang supaya sebuah topik bisa disebut "temuan" adalah **≥4 soal**.

11 topik × 4 soal = 44 soal — hanya untuk TIU.

Jadi di dalam satu sesi 45 soal, granularity halus hanya bisa dipertahankan untuk **satu topik**. Ini bukan kelemahan desain, ini matematika. Karena itu bentuk final (v2) memakai dua tahap: topik yang terdeteksi lemah baru dikonfirmasi dengan 5–6 soal. Dengan begitu jumlah soal tetap 45, tetapi granularitas tajam justru di tempat yang perlu.

**Konsekuensi untuk v1:** laporan boleh menyebut "silogisme perlu dipertajam" (4 soal), tapi belum boleh menyebut "kecukupan data perlu dipertajam" (3 soal) sebagai temuan — hanya sebagai indikasi.

---

## 3. Taksonomi topik (3 tingkat)

Struktur mengikuti kisi-kisi yang sudah kamu pakai di Paket 7, supaya laporan konsisten antar produk.

```
SUBTES
└── AREA / KLASTASTER
    └── TOPIK HALUS
```

### TWK — 5 area
| Area | Topik halus |
|---|---|
| Nasionalisme | — |
| Integritas | — |
| Bela Negara | — |
| Empat Konsensus Kebangsaan | Pancasila · UUD 1945 · NKRI · Bhinneka Tunggal Ika |
| Bahasa Indonesia | — |

Catatan: **4 konsensus kebangsaan tidak dilaporkan sebagai 4 angka terpisah di v1.** Pada alokasi 45 soal, masing-masing hanya mendapat ±1 soal. Yang dilaporkan: "Empat Konsensus Kebangsaan: 2 dari 3 benar". Sub-pillar baru boleh dilaporkan di v2 (dua tahap) atau di paket berbayar 110 soal (6 soal per area → 1–2 per pilar, tetap tipis).

### TIU — 4 klaster, 11 topik halus
| Klaster | Topik halus |
|---|---|
| Penalaran verbal/induktif | Generalisasi · Penjelasan sebab · Perkiraan/tren · Memperkuat & memperlemah argumen |
| Penalaran deduktif | **Silogisme** · Penalaran analitis (urutan/posisi) |
| Kuantitatif | Deret angka · Perbandingan kuantitatif · **Kesamaan hasil** · **Kecukupan data** |
| Figural | Analogi/serial figural · Ketidaksamaan |

Aturan laporan TIU: **klaster selalu dilaporkan, topik halus hanya kalau ≥4 soal.** Jadi peserta tetap mendapat kalimat yang berguna ("Kuantitatif: 3 dari 8 benar") meski topik halusnya belum cukup.

### TKP — 6 aspek
Pelayanan Publik · Jejaring Kerja · Sosial Budaya · Adaptasi TIK · Profesionalisme · Anti Radikalisme

Sama seperti Paket 7: tiap soal memakai poin 1–5, kunci = poin 5.

---

## 4. Alokasi 45 soal

Proporsi mengikuti ujian asli (TWK 30/110 = 27%, TIU 35/110 = 32%, TKP 45/110 = 41%) supaya perkiraan posisinya tidak menyesatkan.

### TWK — 12 soal (27%)
| Area | Jumlah | Status laporan |
|---|---|---|
| Nasionalisme | 3 | Indikasi |
| Integritas | 2 | Indikasi |
| Bela Negara | 2 | Indikasi |
| Empat Konsensus Kebangsaan | 3 | Indikasi (tidak dipecah per pilar) |
| Bahasa Indonesia | 2 | Indikasi |

### TIU — 15 soal (33%)
| Topik | Jumlah | Status laporan |
|---|---|---|
| **Silogisme** | **4** | **Temuan** (satu-satunya di v1) |
| Deret angka | 3 | Indikasi |
| Kesamaan hasil | 2 | Indikasi |
| Kecukupan data | 2 | Indikasi |
| Penalaran induktif/analitis | 2 | Indikasi |
| Figural | 2 | Indikasi |

### TKP — 18 soal (40%)
| Aspek | Jumlah | Status laporan |
|---|---|---|
| Pelayanan Publik | 3 | Kecenderungan pola |
| Jejaring Kerja | 3 | Kecenderungan pola |
| Sosial Budaya | 3 | Kecenderungan pola |
| Adaptasi TIK | 3 | Kecenderungan pola |
| Profesionalisme | 3 | Kecenderungan pola |
| Anti Radikalisme | 3 | Kecenderungan pola |

Total 45 soal · 40 menit · ±54 detik per soal (samadengan tekanan waktu ujian asli).

**Yang perlu kamu sadari:** di v1 hanya satu topik yang naik jadi "temuan". Sisanya indikasi. Itu konsekuensi jujur dari 45 soal — dan justru alasan bentuk v2 (dua tahap) dibuat.

---

## 5. Sumber model per subtes

### TWK & TKP → model Paket 5
- TWK Paket 5 bertema keberagaman, Bhinneka Tunggal Ika, persatuan, toleransi — gaya soal situasi/kenyataan bernegara.
- TKP Paket 5 berlatih situasi kerja dinas dengan pilihan berpoin.
- Yang ditiru: jenis stimulus, panjang teks, tingkat kesulitan, cara pilihan jawaban dibedakan.
- Yang tidak ditiru: kalimat, konteks, dan urutan.

### TIU → model Paket 7
Ikuti konvensi struktural Paket 7 supaya peserta tidak kebingungan:
- **Kecukupan data**: tabel Tim A (diketahui) dan Tim B (p, q), satu pertanyaan ya/tidak, dua pernyataan (1) dan (2), lima opsi baku A–E (A = 1 saja, B = 2 saja, C = keduanya, D = masing-masing, E = keduanya tidak cukup).
- **Kesamaan hasil**: lima opsi berisi pasangan pembagian "a ÷ b sama dengan c ÷ d"; pengecoh berselisih 0,5 / 1 / 1,5 / 2.
- **Penalaran induktif**: stimulus data beberapa entri, opsi paling berpeluang benar (bukan paling pasti) — pengecoh berupa klaim mutlak ("menjamin", "satu-satunya").
- **Silogisme**: 3 premis atau 2 premis + kesimpulan, tipe klasik (modus ponens/tollens, silogisme transitif).
- **Deret angka**: bentuk tabel, termasuk deret bergambar.
- **Figural**: wajib gambar — lihat §8.

---

## 6. Bentuk laporan: "Peta Titik Tajam"

Bagian 1 — Posisi
- Skor TWK / TIU / TKP dan total estimasi.
- Jarak ke ambang, misal: "TIU 65, ambang siklus ini 80, akurasi kamu 60% → butuh ±5 jawaban benar lagi per subtes."
- Fase awal pakai **jarak ke ambang**, bukan peringkat. Peringkat/persentil ditahan sampai jumlah peserta cukup (dan jangan pernah menampilkan "peringkat 3 dari 5").

Bagian 2 — Peta titik tajam
- Per subtes: area/klaster/aspek dengan hitungan mentah + status (Temuan / Indikasi / Kecenderungan) + satu kalimat makna.
- TKP dilaporkan sebagai **pola**, bukan benar/salah. Contoh: "Jejaring Kerja: dari 3 soal, kamu 2 kali memilih opsi poin 2 dan tidak pernah poin 5. Kamu cenderung menghindari inisiatif — aman, tapi tidak menonjol."

Bagian 3 — Profil kecepatan
- Rata-rata detik per soal per klaster.
- Berapa soal yang kosong karena waktu habis, dan di menit ke berapa.
- Ini pembeda yang mahal: SKD adalah perang waktu (±54 detik/soal), dan sebagian besar yang gagal bukan karena tidak tahu. Datanya sudah kamu simpan (`sisa_waktu` per jawaban), cuma belum diolah.

Bagian 4 — Tiga titik yang perlu dipertajam
- Dipilih berdasarkan: (a) jumlah soal yang cukup, (b) bobot subtes ke ambang, (c) topik yang paling sering muncul di SKD.
- Tiap titik wajib membawa **satu langkah perbaikan kecil** (misal: silogisme → hafalkan modus tollens, kerjakan 3 soal latihan ini). Laporan yang hanya menunjuk sakit tanpa satu pun langkah kecil terasa seperti jualan.

Bagian 5 — Rencana 14 hari + ukur ulang
- Titik lemah → jadwal latihan.
- Ajakan ukur ulang dua minggu kemudian. Ini alasan orang kembali tanpa perlu mencari pembeli baru.

### Batas gratis vs berbayar
- Gratis: peta titik tajam, profil kecepatan, **1 contoh pembahasan** per titik lemah, rencana 14 hari.
- Berbayar: pemetaan soal-per-soal, pembahasan lengkap, latihan bertarget pada titik lemah, pengukuran ulang.

---

## 7. Aturan bahasa dan kejujuran laporan

1. Laporkan **hitungan mentah**, bukan kata sifat. "Nasionalisme: 1 dari 5 benar" dipercaya orang. "Nasionalisme Anda lemah" membuat orang defensif dan menyalahkan soalmu.
2. Ambang status: **≥4 soal → Temuan**; 2–3 soal → Indikasi; 1 soal → digabung ke induknya atau tidak ditampilkan.
3. Untuk TWK pakai bahasa kisi-kisi, jangan menilai paham ideologis orang.
4. Ambang kelulusan **selalu diberi label tahun dan sumber**. Lihat §8.

---

## 8. Temuan teknis yang harus dibereskan dulu

Ditemukan saat memeriksa repo; status tiap butir diperbarui ketika dibereskan:

1. **`tryout_id` tidak boleh 0.** `routes/tryout.js` memvalidasi `if (!tryout_id || !nama_paket)` — angka 0 bersifat *falsy*, jadi paket 0 akan ditolak API. Pakai **tryout_id 8** dan nama publik "Tes Kemampuanmu Gratis".
2. **Ambang kelulusan.** Sebelumnya di-hardcode (`frontend/soal1.js`, `home.js`) dengan TKP ≥ 156 tanpa label. Sudah dipindah ke konstanta `PG_TWK = 65`, `PG_TIU = 80`, `PG_TKP = 166` di kedua berkas, mengacu KepmenPANRB No. 674 Tahun 2026 (siklus CPNS 2026). Angka ini tetap perlu diverifikasi ke dokumen resmi di menpan.go.id sebelum dijadikan dasar laporan posisi.
3. **Kolom `soal.topik` — sudah ditambahkan.** Migrasi `config/migrasi_add_topik.js`; seed Paket 8 sekarang menulis `topik` per soal. Nama topik bersumber dari `services/taksonomi.js` (satu-satunya daftar yang sah). Paket 2–7 belum punya topik → lapangannya menampilkan catatan bahwa laporan per topik belum tersedia, bukan angka kosong.
4. **Alur paket gratis — sudah disesuaikan.** `home.js`: kartu harga 0 kini hanya menampilkan "Gratis" tanpa harga coret/badge diskon; tombol "Klaim Gratis" memang memanggil `apiBeli` (`POST /api/tryout/beli`), bukan Midtrans. `soal1.js`: durasi diambil dari `waktu_menit` paket lewat `apiGetPaket()` (`api.js`) sehingga Paket 8 berjalan 40 menit, dan `durasi_detik` dihitung dari `totalDetik` — untuk paket 2–7 hasilnya tetap 6000 detik.
5. **Figural butuh gambar.** 2 soal figural wajib punya aset gambar di `frontend/gambarsoal/`. Kalau gambar belum siap, alternatifnya TIU v1 non-figural — tapi perkiraan posisinya jadi bias, jadi harus diberi label.
6. **Voucher global `suksesskd`** memberi akses gratis ke semua paket berbayar. Ini kebocoran pendapatan yang harus ditutup sebelum produk gratis dilepas, kalau tidak kode itu akan dipakai untuk membocorkan katalog.
7. **Baris `paket_tryout` untuk tryout_id 8 — siap.** `config/seed-paket8-paket.js` (upsert: "Tes Kemampuanmu Gratis", 45 soal, 40 menit, harga 0, aktif) dan blok yang sama di `config/initDB.js`. Wajib dijalankan sebelum `seed-soal-paket8.js`. Database tidak terjangkau dari mesin ini (ENETUNREACH), jadi belum dijalankan.
8. **Halaman hasil diagnostik — sudah diskalakan.** `hitungSkorDetail()` (`soal1.js`) kini mengonversi tiap subtes ke skala resmi — TWK 150, TIU 175, TKP 225 — dari jumlah soal paket (untuk paket 2–7, 30/35/45, angkanya identik dengan perilaku lama). Paket yang komposisinya bukan 30/35/45 ditandai `paketPenuh: false`: judul menjadi "ESTIMASI LOLOS/BELUM LOLOS AMBANG SKD" dan muncul catatan bahwa skor adalah estimasi posisi. `home.js` (`lihatNilai`) memakai aturan yang sama berdasarkan `tryouts[].soal`. Diuji dengan `~/skd-work/paket0/uji_skor.js`: 6 kasus (paket 110 & 45) lulus semua.

---

## 9. Bentuk final (v2): dua tahap

| Tahap | Isi | Waktu |
|---|---|---|
| 1 — Skrining | 20 soal, semua topik disentuh 1–2 soal | ±18 menit |
| 2 — Konfirmasi | 25 soal, diambil dari 3–4 topik paling bolong, 5–6 soal per topik | ±22 menit |

Total tetap 45 soal, tapi tiap topik yang perlu dikonfirmasi mendapat ≥5 soal — jadi semua topik halus bisa dilaporkan sebagai temuan, bukan indikasi.

Nilai extras yang tidak bisa ditiru PDF atau akun Instagram: tahap 2 terasa personal karena soalnya dipilih dari hasil tahap 1, dan setiap pengerjaan menambah bank data pembanding milikmu sendiri.

---

## 10. Urutan kerja kalau rancangan ini di-ACC

1. Kolom `topik` + tabel taksonomi (migrasi kecil).
2. Tabel alokasi & penulisan 45 soal Paket 0 (TWK 12 dari model Paket 5, TKP 18 dari model Paket 5, TIU 15 dari model Paket 7) + pembahasan tiap soal.
3. Gambar figural (2 aset).
4. Seed + aktivasi paket (harga 0, tryout_id 8).
5. Mesin laporan: peta titik tajam + profil kecepatan + rencana 14 hari.
6. Halaman hasil yang bisa dibagikan.
7. Voucher per kampanye (menutup `suksesskd`).