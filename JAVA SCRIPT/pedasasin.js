function updateHargaPedasAsin() {
  const kemasan = document.getElementById("kemasan");
  const harga = kemasan.value;

  document.getElementById("harga").innerText =
    harga ? "Rp " + harga : "Rp 0";
}

function pesanWAPedasAsin() {
  const kemasan = document.getElementById("kemasan");

  if (kemasan.value === "") {
    alert("Silakan pilih kemasan terlebih dahulu!");
    return;
  }

  const namaKemasan = kemasan.options[kemasan.selectedIndex].text;
  const harga = kemasan.value;

  const pesan =
    "Halo, saya ingin pesan Basreng Pedas Asin 🧂\n" +
    "Kemasan: " + namaKemasan + "\n" +
    "Harga: Rp " + harga;

  const nomorWA = "6285800509081"; // GANTI NOMOR WA
  const url = "https://wa.me/" + nomorWA + "?text=" + encodeURIComponent(pesan);

  window.open(url, "_blank");
}

function fadeOutAndGo(url) {
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = url;
  }, 600);
}
