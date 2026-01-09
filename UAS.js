/* =========================
   FUNGSI JAM & TANGGAL
   ========================= */
function tampilWaktu() {
  const now = new Date();

  let hari = now.getDate();
  let bulan = now.getMonth() + 1;
  let tahun = now.getFullYear();

  let jam = now.getHours();
  let menit = now.getMinutes();
  let detik = now.getSeconds();

  function duaDigit(angka) {
    return angka < 10 ? "0" + angka : angka;
  }

  const waktuLengkap =
    duaDigit(hari) + "/" +
    duaDigit(bulan) + "/" +
    tahun + " " +
    duaDigit(jam) + ":" +
    duaDigit(menit) + ":" +
    duaDigit(detik);

  const elemenWaktu = document.getElementById("waktu");
  if (elemenWaktu) {
    elemenWaktu.innerHTML = "Waktu sekarang: " + waktuLengkap;
  }
}

/* =========================
   SCROLL HALUS SAAT LOAD
   ========================= */
window.onload = function () {
  tampilWaktu();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

/* =========================
   TOMBOL SCROLL KE ATAS
   ========================= */
window.onscroll = function () {
  const btn = document.getElementById("scrollTopBtn");
  if (btn) {
    if (document.documentElement.scrollTop > 200) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  }
};

function scrollKeAtas() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* =========================
   UPDATE JAM SETIAP DETIK
   ========================= */
setInterval(tampilWaktu, 1000);