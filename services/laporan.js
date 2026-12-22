/* ══════════════════════════════════════════════════════════════════
   MESIN LAPORAN — "Peta Titik Tajam" (Tes Posisi Awal)
   Modul MURNI: tidak menyentuh database, DOM, atau HTTP.
   Input: data soal + jawaban + hasil. Output: struktur laporan JSON.
   Diuji dengan fixtures di ~/skd-work/paket0/uji_laporan.js.
   ══════════════════════════════════════════════════════════════════ */

const taksonomi = require("./taksonomi");

/* Ambang kelulusan SKD CPNS 2026 — KepmenPANRB No. 674 Tahun 2026.
   Samai dengan konstanta PG_* di frontend. */
const AMBANG = { TWK: 65, TIU: 80, TKP: 166 };
const AMBANG_SUMBER = "KepmenPANRB No. 674 Tahun 2026";

/* Skor maksimum tiap subtes pada skala resmi */
const SKALA = { TWK: 150, TIU: 175, TKP: 225 };

/* Ambang jumlah item untuk menyebut sebuah temuan (lihat docs §2) */
const ITEM_TEMUAN = 4;
const ITEM_INDIKASI = 2;

const NAMA_SUBTES = { TWK: "TWK", TIU: "TIU", TKP: "TKP" };

function hitungLaporan(data) {
  const paket = data.paket || {};
  const soal = (data.soal || []).filter(function (s) { return s.nomor_soal; });
  const jawaban = (data.jawaban || []).filter(function (j) { return j.soal_id !== 0; });
  const pilihan = data.pilihan || [];

  /* ── peta poin TKP: (nomor_soal, huruf) → poin ───────────────── */
  const poinMap = {};
  pilihan.forEach(function (p) {
    if (p.nomor_soal) poinMap[p.nomor_soal + ":" + p.huruf] = p.poin;
  });

  const jawabMap = {};
  jawaban.forEach(function (j) { jawabMap[j.soal_id] = j; });

  /* ── status tiap soal: benar / salah / kosong ────────────────── */
  const detail = soal.map(function (s) {
    const j = jawabMap[s.nomor_soal];
    const jawab = j ? j.jawaban : null;
    let status;
    if (!jawab) status = "kosong";
    else if (s.kategori === "TKP") status = (jawab === s.kunci) ? "benar" : "poin";
    else status = (jawab === s.kunci) ? "benar" : "salah";
    return {
      nomor_soal: s.nomor_soal,
      kategori: s.kategori,
      topik: s.topik || null,
      status: status,
      poin: jawab ? (poinMap[s.nomor_soal + ":" + jawab] || null) : null,
      sisa_waktu: j ? j.sisa_waktu : null,
      updated_at: j ? j.updated_at : null,
    };
  });

  const paketPenuh = soal.length >= 110;

  /* ── 1. POSISI ───────────────────────────────────────────────── */
  const posisi = { estimasi: !paketPenuh, subtes: [] };
  ["TWK", "TIU", "TKP"].forEach(function (kode) {
    const item = detail.filter(function (d) { return d.kategori === kode; });
    const benar = item.filter(function (d) { return d.status === "benar"; }).length;
    const kosong = item.filter(function (d) { return d.status === "kosong"; }).length;
    const salah = item.length - benar - kosong;
    const skor = item.length ? Math.round((benar / item.length) * SKALA[kode]) : 0;
    posisi.subtes.push({
      kode: kode,
      jumlah: item.length,
      benar: benar,
      salah: salah,
      kosong: kosong,
      skor: skor,
      ambang: AMBANG[kode],
      jarak: skor - AMBANG[kode],
      lolos: skor >= AMBANG[kode],
    });
  });
  posisi.total = posisi.subtes.reduce(function (a, s) { return a + s.skor; }, 0);
  posisi.sumber = AMBANG_SUMBER;
  posisi.catatan = paketPenuh
    ? "Skor per subtes pada skala resmi (TWK 150, TIU 175, TKP 225)."
    : "Skor dikonversi ke skala resmi — ini estimasi posisi, bukan skor ujian sebenarnya.";

  /* ── 2. PETA TITIK TAJAM ─────────────────────────────────────── */
  const peta = [];
  const sembunyi = [];

  /* TWK & TIU: hitung per topik; TIU juga diringkas per klaster */
  const klasterTIU = {};
  detail.forEach(function (d) {
    if (d.kategori !== "TIU" || !d.topik) return;
    const k = taksonomi.klasterTiU(d.topik);
    if (!k) return;
    klasterTIU[k] = klasterTIU[k] || { jumlah: 0, benar: 0 };
    klasterTIU[k].jumlah++;
    if (d.status === "benar") klasterTIU[k].benar++;
  });

  Object.keys(klasterTIU).sort().forEach(function (k) {
    const v = klasterTIU[k];
    if (v.jumlah < ITEM_INDIKASI) {
      sembunyi.push("Klaster " + k + " (" + v.jumlah + " soal)");
      return;
    }
    peta.push({
      subtes: "TIU",
      kelompok: k,
      jenis: "klaster",
      jumlah: v.jumlah,
      benar: v.benar,
      status: v.jumlah >= ITEM_TEMUAN ? "Temuan" : "Indikasi",
      kalimat: "Klaster " + k + ": " + v.benar + " dari " + v.jumlah + " benar.",
    });
  });

  const perTopik = {};
  detail.forEach(function (d) {
    if (!d.topik) return;
    perTopik[d.topik] = perTopik[d.topik] || { kategori: d.kategori, jumlah: 0, benar: 0, poin: [] };
    perTopik[d.topik].jumlah++;
    if (d.status === "benar") perTopik[d.topik].benar++;
    if (d.poin !== null && d.poin !== undefined) perTopik[d.topik].poin.push(d.poin);
  });

  Object.keys(perTopik).sort().forEach(function (t) {
    const v = perTopik[t];
    if (v.jumlah < ITEM_INDIKASI) {
      sembunyi.push(t + " (" + v.jumlah + " soal)");
      return;
    }
    if (v.kategori === "TKP") {
      /* TKP tidak punya benar/salah — laporkan POLA POIN */
      const tinggi = v.poin.filter(function (p) { return p === 5; }).length;
      const status = v.jumlah >= ITEM_INDIKASI ? "Kecenderungan" : "Indikasi";
      peta.push({
        subtes: "TKP",
        kelompok: t,
        jenis: "aspek",
        jumlah: v.jumlah,
        benar: tinggi,
        status: status,
        kalimat: "Aspek " + t + ": poin tertinggi (5) pada " + tinggi + " dari " + v.jumlah + " soal.",
      });
      return;
    }
    peta.push({
      subtes: v.kategori,
      kelompok: t,
      jenis: (v.kategori === "TIU" && taksonomi.klasterTiU(t)) ? "topik" : "area",
      jumlah: v.jumlah,
      benar: v.benar,
      status: v.jumlah >= ITEM_TEMUAN ? "Temuan" : "Indikasi",
      kalimat: t + ": " + v.benar + " dari " + v.jumlah + " benar.",
    });
  });

  /* ── 3. KECEPATAN ────────────────────────────────────────────── */
  const kecepatan = hitungKecepatan(detail, paket);

  /* ── 4. TITIK YANG PERLU DIPERTAJAM ──────────────────────────── */
  const prioritas = pilihPrioritas(peta);

  /* ── 5. RENCANA 14 HARI ──────────────────────────────────────── */
  const rencana = susunRencana(prioritas, paketPenuh);

  return {
    paket: paket.nama_paket || null,
    jumlah_soal: soal.length,
    paket_penuh: paketPenuh,
    posisi: posisi,
    peta: peta,
    sembunyi: sembunyi,
    kecepatan: kecepatan,
    prioritas: prioritas,
    rencana: rencana,
    sumber_ambang: AMBANG_SUMBER,
  };
}

/* Rata-rata detik per soal.
   Sumber utama: sisa_waktu per jawaban (dikirim saat memilih jawaban),
   dihitung sebagai selisih sisa waktu antar jawaban berurutan.
   Kalau itu belum ada, pakai selisih updated_at sebagai perkiraan. */
function hitungKecepatan(detail, paket) {
  const waktuTotal = (paket.waktu_menit || 0) * 60;
  const terjawab = detail.filter(function (d) { return d.status !== "kosong"; });

  /* urutan pengerjaan: pakai updated_at bila ada, kalau tidak urut nomor soal */
  function urutkan(arr) {
    const adaWaktu = arr.every(function (d) { return d.updated_at; });
    if (!adaWaktu) return arr.slice().sort(function (a, b) { return a.nomor_soal - b.nomor_soal; });
    return arr.slice().sort(function (a, b) { return new Date(a.updated_at) - new Date(b.updated_at); });
  }

  /* 1) sisa_waktu per jawaban → selisih antar jawaban berurutan */
  const denganSisa = terjawab.filter(function (d) { return typeof d.sisa_waktu === "number"; });
  if (denganSisa.length >= 3 && waktuTotal > 0) {
    const urut = urutkan(denganSisa);
    const durasi = [];
    for (let i = 1; i < urut.length; i++) {
      const selisih = urut[i - 1].sisa_waktu - urut[i].sisa_waktu;
      if (selisih > 0 && selisih <= waktuTotal) durasi.push(selisih);
    }
    if (durasi.length >= 2) {
      const rata = durasi.reduce(function (a, b) { return a + b; }, 0) / durasi.length;
      return {
        sumber: "sisa_waktu per jawaban",
        cukup_data: true,
        durasi_detik: Math.round(waktuTotal - urut[urut.length - 1].sisa_waktu),
        rata_detik_per_soal: Math.round(rata),
        soal_kosong: detail.filter(function (d) { return d.status === "kosong"; }).length,
      };
    }
  }

  /* 2) fallback: selisih updated_at antar jawaban */
  const urut = urutkan(terjawab.filter(function (d) { return d.updated_at; }));
  if (urut.length < 3) {
    return {
      sumber: "belum ada",
      cukup_data: false,
      catatan: "Jawaban tersimpan " + urut.length + " dari " + detail.length +
        " — terlalu sedikit untuk membaca kecepatan. Selesaikan try out sampai terkumpul.",
    };
  }

  const selisih = [];
  for (let i = 1; i < urut.length; i++) {
    selisih.push((new Date(urut[i].updated_at) - new Date(urut[i - 1].updated_at)) / 1000);
  }
  const rata = selisih.reduce(function (a, b) { return a + b; }, 0) / selisih.length;

  return {
    sumber: "selisih waktu antar jawaban (perkiraan)",
    cukup_data: true,
    rata_detik_per_soal: Math.round(rata),
    soal_kosong: detail.filter(function (d) { return d.status === "kosong"; }).length,
    catatan: "Perkiraan dari urutan waktu penyimpanan jawaban, bukan waktu per soal yang sebenarnya.",
  };
}

/* Tiga titik terlemah. Urutan: titik dengan jumlah item cukup dulu
   (bisa dipertanggungjawabkan), lalu akurasi terendah. */
function pilihPrioritas(peta) {
  const kandidat = peta
    .filter(function (p) { return p.jumlah >= ITEM_INDIKASI; })
    .map(function (p) {
      const akurasi = p.subtes === "TKP"
        ? (p.benar / p.jumlah)                 // proporsi poin 5
        : (p.benar / p.jumlah);
      return { p: p, akurasi: akurasi };
    })
    .sort(function (a, b) {
      if (b.p.jumlah !== a.p.jumlah) return b.p.jumlah - a.p.jumlah;
      return a.akurasi - b.akurasi;
    });

  return kandidat.slice(0, 3).map(function (k) {
    return {
      subtes: k.p.subtes,
      topik: k.p.kelompok,
      status: k.p.status,
      benar: k.p.benar,
      dari: k.p.jumlah,
      kalimat: k.p.kalimat,
      langkah: taksonomi.langkah(k.p.kelompok),
    };
  });
}

function susunRencana(prioritas, paketPenuh) {
  const blok = [
    { hari: "Hari 1–3", fokus: prioritas[0] ? prioritas[0].topik : "latihan campuran" },
    { hari: "Hari 4–6", fokus: prioritas[1] ? prioritas[1].topik : "latihan campuran" },
    { hari: "Hari 7–9", fokus: prioritas[2] ? prioritas[2].topik : "latihan campuran" },
    { hari: "Hari 10–12", fokus: "latihan campuran + ulang titik di atas" },
    { hari: "Hari 13–14", fokus: "ukur ulang posisi (retest)" },
  ];
  return {
    durasi_hari: 14,
    blok: blok,
    retest: paketPenuh
      ? "Ukur ulang dengan paket yang sama setelah 14 hari; bandingkan skor per subtes."
      : "Ukur ulang dengan Tes Posisi Awal setelah 14 hari; bandingkan jarak ke ambang per subtes.",
  };
}

module.exports = {
  hitungLaporan,
  AMBANG,
  AMBANG_SUMBER,
  SKALA,
  ITEM_TEMUAN,
};
