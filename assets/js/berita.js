/* Data berita Portal Berita SMK Negeri 08 Bombana (versi statis).
   Semua 8 berita bawaan (2 nyata + 6 contoh) DIHAPUS pada 2026-12-05 atas
   permintaan Muhamad. Cadangannya tersimpan di berkas lokal
   berita-bawaan-backup-2026-12-05.js (tidak di-push ke GitHub).
   Berita baru ditambahkan lewat halaman admin (admin.html) dan tersimpan
   di localStorage peramban, lalu diekspor menjadi berkas ini. */
const BERITA = [];

const KATEGORI = ["Semua", "Pengumuman", "Prestasi", "Kegiatan", "PPDB", "Perpustakaan", "Ekstrakurikuler"];

function formatTanggal(iso) {
  const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const p = iso.split("-");
  return parseInt(p[2], 10) + " " + bulan[parseInt(p[1], 10) - 1] + " " + p[0];
}

/* --- Berita tambahan (diunggah lewat halaman admin, tersimpan di localStorage) ---
   Berita bawaan di atas (id 1-8) TIDAK diubah di sini. Berita yang ditambah
   lewat admin.html disimpan terpisah dengan kunci di bawah, lalu digabung
   saat halaman dimuat. localStorage hanya berlaku di peramban/perangkat
   itu — untuk dilihat semua orang, ekspor lewat admin.html lalu commit. */
const KUNCI_BERITA_TAMBAHAN = "smkn08_berita_tambahan_v1";

function escapeHtml(teks) {
  return String(teks ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function beritaPengguna() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_BERITA_TAMBAHAN) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (e) { return []; }
}

function simpanBeritaPengguna(daftar) {
  localStorage.setItem(KUNCI_BERITA_TAMBAHAN, JSON.stringify(daftar));
}

/* Semua berita: bawaan (status terbit) + tambahan, urut tanggal terbaru. */
function semuaBerita() {
  const bawaan = BERITA.map(function (b) {
    return Object.assign({}, b, { status: b.status || "terbit", gambar: b.gambar || null });
  });
  const tambahan = beritaPengguna().map(function (b) {
    return Object.assign({}, b, { status: b.status || "terbit" });
  });
  return bawaan.concat(tambahan).sort(function (a, b) {
    if (a.tanggal !== b.tanggal) return b.tanggal.localeCompare(a.tanggal);
    return String(b.id).localeCompare(String(a.id));
  });
}

/* Hanya artikel Terbit yang tampil di portal publik. */
function beritaTerbit() {
  return semuaBerita().filter(function (b) { return b.status === "terbit"; });
}
