/* ══════════════════════════════════════════════════════════════════
   LAPORAN.JS — render "Peta Titik Tajam" dari /api/tryout/laporan/:id
   ══════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  var overlay = document.getElementById("overlay");
  var overlayBox = document.getElementById("overlayBox");

  function tampilkanPesan(teks, error) {
    overlayBox.innerHTML = escapeHTML(teks);
    overlayBox.style.color = error ? "#C0392B" : "";
  }
  function tutupOverlay() { overlay.classList.add("tersembunyi"); }

  if (!isLoggedIn()) {
    tampilkanPesan("Silakan login terlebih dahulu untuk melihat laporan posisi kamu.");
    setTimeout(function () { window.location.href = "login.html"; }, 1800);
    return;
  }

  var params = new URLSearchParams(window.location.search);
  var tryoutId = parseInt(params.get("id") || sessionStorage.getItem("skd_tryout_id"), 10);
  if (!tryoutId) {
    tampilkanPesan("Pilih try out dulu di beranda.");
    return;
  }

  muat();

  async function muat() {
    try {
      var laporan = await apiGetLaporan(tryoutId);
      render(laporan);
      tutupOverlay();
    } catch (err) {
      tampilkanPesan(err.message || "Gagal memuat laporan.", true);
    }
  }

  function render(l) {
    document.getElementById("lapJudul").textContent = l.paket || "Peta Titik Tajam";
    document.getElementById("lapSub").textContent =
      l.jumlah_soal + " soal" + (l.paket_penuh ? "" : " · skor adalah estimasi posisi");

    /* 1. posisi */
    document.getElementById("posisiCatatan").textContent = l.posisi.catatan;
    document.getElementById("posisiCatatan").innerHTML +=
      " <small>(ambang: " + escapeHTML(l.sumber_ambang) + ")</small>";
    document.getElementById("posisiGrid").innerHTML = l.posisi.subtes.map(function (s) {
      var persentase = Math.min(100, Math.round((s.skor / s.ambang) * 100));
      var melewati = s.lolos;
      return '<div class="subtes-kotak">' +
        '<div class="subtes-nama">' + s.kode + '</div>' +
        '<div class="subtes-skor">' + s.skor + ' <small>/ ' + s.ambang + '</small></div>' +
        '<div class="subtes-bar"><span class="' + (melewati ? "melewati" : "") + '" style="width:' + persentase + '%"></span></div>' +
        '<div class="subtes-teks">' + (melewati
          ? "Sudah melewati ambang (+ " + s.jarak + ")"
          : "Kurang " + Math.abs(s.jarak) + " dari ambang") + '</div>' +
        '</div>';
    }).join("");

    /* 2. peta */
    var peta = document.getElementById("petaList");
    if (!l.topik_tersedia) {
      peta.innerHTML = '<div class="sembunyi">Laporan per topik belum tersedia untuk paket ini — soal-soalnya belum diberi label topik. Laporan posisi di atas tetap berlaku.</div>';
    } else if (!l.peta.length) {
      peta.innerHTML = '<div class="sembunyi">Belum ada cukup jawaban untuk memetakan titik tajam.</div>';
    } else {
      peta.innerHTML = l.peta.map(function (p) {
        var kelas = p.status === "Temuan" ? "status-temuan"
          : p.status === "Kecenderungan" ? "status-kecenderungan" : "status-indikasi";
        return '<div class="baris-topik">' +
          '<div class="topik-nama">' + escapeHTML(p.kelompok) + '</div>' +
          '<div class="topik-angka">' + p.benar + " dari " + p.jumlah + '</div>' +
          '<span class="status ' + kelas + '">' + p.status + '</span>' +
          '</div>';
      }).join("");
    }
    var sembunyi = document.getElementById("petaSembunyi");
    sembunyi.textContent = l.sembunyi.length
      ? "Disembunyikan (kurang dari 2 soal, belum bisa disimpulkan): " + l.sembunyi.join(", ")
      : "";

    /* 3. kecepatan */
    var k = l.kecepatan;
    var bodies = document.getElementById("kecepatanBody");
    if (k.cukup_data) {
      bodies.innerHTML = '<div class="kecepatan-kotak">Rata-rata <b>' + k.rata_detik_per_soal +
        ' detik per soal</b> · soal kosong <b>' + k.soal_kosong + '</b>' +
        '<div class="kecepatan-catatan">Sumber: ' + escapeHTML(k.sumber) +
        (k.catatan ? " — " + escapeHTML(k.catatan) : "") + '</div></div>';
    } else {
      bodies.innerHTML = '<div class="kecepatan-kotak">' + escapeHTML(k.catatan) + '</div>';
    }

    /* 4. prioritas */
    document.getElementById("prioritasList").innerHTML = l.prioritas.length
      ? l.prioritas.map(function (p) {
          return '<div class="prioritas-item">' +
            '<div class="prioritas-judul">' + escapeHTML(p.topik) + " · " + p.subtes + '</div>' +
            '<div class="prioritas-kalimat">' + escapeHTML(p.kalimat) + " (" + escapeHTML(p.status) + ")</div>" +
            '<div class="prioritas-langkah"><strong>Langkah kecil:</strong> ' + escapeHTML(p.langkah) + '</div>' +
            '</div>';
        }).join("")
      : '<div class="sembunyi">Belum ada titik yang bisa disimpulkan dari jawaban kamu.</div>';

    /* 5. rencana */
    document.getElementById("rencanaList").innerHTML = l.rencana.blok.map(function (b) {
      return '<div class="blok-hari"><span>' + escapeHTML(b.hari) + '</span><span>' + escapeHTML(b.fokus) + '</span></div>';
    }).join("");
    document.getElementById("retestBox").textContent = l.rencana.retest;

    document.getElementById("lapSumber").textContent =
      "Ambang kelulusan: " + l.sumber_ambang + " · " + l.paket;
  }
})();
