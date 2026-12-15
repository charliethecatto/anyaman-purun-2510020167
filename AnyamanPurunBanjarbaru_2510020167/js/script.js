// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
  hamburger.addEventListener("click", function () {
    menu.classList.toggle("tampil");
  });
}

// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total & ongkir otomatis (Latihan 4.2 + Langkah 5) =====
const form = document.getElementById("formPesan");

if (form) {
  const produk = document.getElementById("produk");
  const jumlah = document.getElementById("jumlah");
  const rincianTotal = document.getElementById("total");

  function hitungTotal() {
    const harga = parseInt(produk.value);
    const qty = parseInt(jumlah.value) || 0;
    const subtotal = harga * qty;
    const ongkir = subtotal > 0 && subtotal < 100000 ? 10000 : 0;
    const totalAkhir = subtotal + ongkir;

    rincianTotal.innerHTML =
      "Subtotal: " + formatRupiah(subtotal) +
      " | Ongkir: " + formatRupiah(ongkir) +
      "<br>Total Bayar: " + formatRupiah(totalAkhir);

    return { subtotal: subtotal, ongkir: ongkir, total: totalAkhir };
  }

  produk.addEventListener("change", hitungTotal);
  jumlah.addEventListener("input", hitungTotal);
  hitungTotal();

  // ===== 4. Validasi & ringkasan pesanan (Langkah 6 + Latihan 4.3) =====
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const wa = document.getElementById("wa").value.trim();
    const tanggalInput = document.getElementById("tanggal").value;
    const error = document.getElementById("pesanError");

    if (nama.length < 3) {
      error.textContent = "Nama minimal 3 huruf.";
      return;
    }

    if (!/^08[0-9]{8,11}$/.test(wa)) {
      error.textContent = "Nomor WhatsApp harus diawali 08 dan berisi 10-13 angka.";
      return;
    }

    // Validasi tanggal antar minimal besok (Latihan 4.3)
    const besok = new Date();
    besok.setHours(0, 0, 0, 0);
    besok.setDate(besok.getDate() + 1);
    const tglPilih = new Date(tanggalInput);

    if (!tanggalInput || tglPilih < besok) {
      error.textContent = "Tanggal antar wajib diisi minimal besok.";
      return;
    }

    error.textContent = "";

    const namaProduk = produk.options[produk.selectedIndex].text.split(" - ")[0];
    const hasil = hitungTotal();
    const ringkasan = document.getElementById("ringkasan");

    ringkasan.innerHTML =
      "<h3>Terima kasih, " + nama + "!</h3>" +
      "<p>Pesanan: " + jumlah.value + " x " + namaProduk + "</p>" +
      "<p>Subtotal: " + formatRupiah(hasil.subtotal) + " | Ongkir: " + formatRupiah(hasil.ongkir) + "</p>" +
      "<p>Total bayar: <strong>" + formatRupiah(hasil.total) + "</strong></p>" +
      "<p>Tanggal antar: " + tanggalInput + "</p>" +
      "<p>Konfirmasi akan dikirim ke WhatsApp " + wa + ".</p>";
    ringkasan.style.display = "block";
  });
}

// ===== 5. Tombol "Ke Atas" (Latihan 4.4) =====
const btnKeAtas = document.getElementById("btnKeAtas");

if (btnKeAtas) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      btnKeAtas.style.display = "block";
    } else {
      btnKeAtas.style.display = "none";
    }
  });

  btnKeAtas.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== 6. Pencarian produk di tabel (Fitur Tambahan Tugas 4) =====
const inputCari = document.getElementById("cariProduk");

if (inputCari) {
  inputCari.addEventListener("input", function () {
    const kataKunci = inputCari.value.toLowerCase();
    const baris = document.querySelectorAll(".tabel-produk tbody tr");

    baris.forEach(function (tr) {
      const teksBaris = tr.textContent.toLowerCase();
      tr.style.display = teksBaris.includes(kataKunci) ? "" : "none";
    });
  });
}
