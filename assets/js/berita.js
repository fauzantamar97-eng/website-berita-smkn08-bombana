/* Data berita Portal Berita SMK Negeri 08 Bombana (versi statis).
   Artikel 1-2 = berita nyata (terverifikasi). Artikel 3-8 = CONTOH BERITA,
   wajib diganti dengan berita asli sekolah sebelum dipublikasikan. */
const BERITA = [
  {
    id: 1,
    judul: "Perpustakaan SMK Negeri 08 Bombana Disetujui Verifikasi Pendaftarannya oleh Perpusnas",
    kategori: "Perpustakaan",
    tanggal: "2026-11-30",
    penulis: "Redaksi Portal Berita",
    status: "terbit",
    gambar: null,
    contoh: false,
    ringkas: "Perpustakaan Nasional Republik Indonesia (Perpusnas) menyetujui permohonan verifikasi pendaftaran Perpustakaan SMK Negeri 08 Bombana.",
    isi: [
      "Perpustakaan Nasional Republik Indonesia (Perpusnas) menyetujui permohonan verifikasi pendaftaran Perpustakaan SMK Negeri 08 Bombana. Persetujuan tersebut diterima sekolah melalui surat elektronik pada 30 November 2026.",
      "Persetujuan ini adalah persetujuan verifikasi pendaftaran perpustakaan, bukan akreditasi perpustakaan. Sekolah belum menerima nomor NPP (Nomor Pokok Perpustakaan) dalam pemberitahuan tersebut, sehingga nomor tersebut tidak dicantumkan di sini.",
      "Pihak sekolah akan mengumumkan langkah selanjutnya terkait layanan perpustakaan setelah ada pemberitahuan resmi berikutnya. Siswa dan guru dapat mengikuti perkembangannya melalui portal berita ini."
    ]
  },
  {
    id: 2,
    judul: "Informasi PPDB SMK Negeri 08 Bombana Segera Diumumkan",
    kategori: "PPDB",
    tanggal: "2026-12-05",
    penulis: "Redaksi Portal Berita",
    status: "terbit",
    gambar: null,
    contoh: false,
    ringkas: "Informasi resmi Penerimaan Peserta Didik Baru (PPDB) SMK Negeri 08 Bombana akan segera diumumkan melalui portal ini dan Tata Usaha sekolah.",
    isi: [
      "Informasi resmi Penerimaan Peserta Didik Baru (PPDB) SMK Negeri 08 Bombana akan segera diumumkan.",
      "Tanggal pendaftaran, kuota, dan syarat pendaftaran belum diumumkan secara resmi, sehingga belum dapat dicantumkan di portal ini. Calon peserta didik dan orang tua diminta menunggu pengumuman resmi sekolah.",
      "Pengumuman resmi akan disampaikan melalui portal berita ini dan dapat ditanyakan langsung ke Tata Usaha SMK Negeri 08 Bombana."
    ]
  },
  {
    id: 3,
    judul: "Siswa Mengikuti Kegiatan Pramuka di Lingkungan Sekolah",
    kategori: "Kegiatan",
    tanggal: "2026-11-28",
    penulis: "Redaksi Portal Berita",
    status: "terbit",
    gambar: null,
    contoh: true,
    ringkas: "Kegiatan pramuka menjadi salah satu kegiatan pembinaan karakter siswa di sekolah.",
    isi: [
      "CONTOH BERITA — ganti dengan berita asli sekolah. Artikel ini hanya contoh isi dan format berita kegiatan sekolah.",
      "Kegiatan pramuka di sekolah melatih kedisiplinan, kerja sama, dan kemandirian siswa melalui berbagai kegiatan di lingkungan sekolah.",
      "Ganti seluruh isi artikel ini dengan laporan kegiatan pramuka yang sebenarnya terjadi di SMK Negeri 08 Bombana, lengkap dengan tanggal, tempat, dan nama kegiatan yang benar."
    ]
  },
  {
    id: 4,
    judul: "Pentas Seni Menampilkan Kreativitas Siswa",
    kategori: "Kegiatan",
    tanggal: "2026-11-25",
    penulis: "Redaksi Portal Berita",
    status: "terbit",
    gambar: null,
    contoh: true,
    ringkas: "Pentas seni menjadi wadah bagi siswa untuk menampilkan bakat seni dan budaya.",
    isi: [
      "CONTOH BERITA — ganti dengan berita asli sekolah. Artikel ini hanya contoh isi dan format berita kegiatan sekolah.",
      "Pentas seni menampilkan berbagai pertunjukan siswa, mulai dari musik, tari, hingga drama, sebagai bentuk apresiasi terhadap kreativitas siswa.",
      "Ganti seluruh isi artikel ini dengan laporan pentas seni yang sebenarnya di SMK Negeri 08 Bombana, lengkap dengan tanggal, tempat, dan jenis pertunjukan yang benar."
    ]
  },
  {
    id: 5,
    judul: "Siswa SMK Negeri 08 Bombana Meraih Prestasi",
    kategori: "Prestasi",
    tanggal: "2026-11-20",
    penulis: "Redaksi Portal Berita",
    status: "terbit",
    gambar: null,
    contoh: true,
    ringkas: "Prestasi siswa menjadi kebanggaan sekolah dan motivasi bagi siswa lainnya.",
    isi: [
      "CONTOH BERITA — ganti dengan berita asli sekolah. Artikel ini hanya contoh isi dan format berita prestasi siswa.",
      "Prestasi yang diraih siswa menunjukkan hasil pembinaan dan kerja keras siswa bersama guru pembimbing di sekolah.",
      "Ganti seluruh isi artikel ini dengan prestasi yang benar-benar diraih, lengkap dengan nama siswa, nama lomba atau kegiatan, tingkat lomba, dan tanggal perolehan prestasi. Jangan memublikasikan nama siswa tanpa data yang benar."
    ]
  },
  {
    id: 6,
    judul: "Ekstrakurikuler Olahraga Melatih Kerja Sama Tim",
    kategori: "Ekstrakurikuler",
    tanggal: "2026-11-18",
    penulis: "Redaksi Portal Berita",
    status: "terbit",
    gambar: null,
    contoh: true,
    ringkas: "Kegiatan ekstrakurikuler olahraga melatih kerja sama, sportivitas, dan kebugaran siswa.",
    isi: [
      "CONTOH BERITA — ganti dengan berita asli sekolah. Artikel ini hanya contoh isi dan format berita ekstrakurikuler.",
      "Melalui ekstrakurikuler olahraga, siswa berlatih secara rutin, belajar kerja sama dalam tim, dan menjaga kebugaran.",
      "Ganti seluruh isi artikel ini dengan laporan ekstrakurikuler yang sebenarnya di SMK Negeri 08 Bombana, lengkap dengan nama ekstrakurikuler, jadwal latihan, dan pembina yang benar."
    ]
  },
  {
    id: 7,
    judul: "Perpustakaan Sekolah Mendorong Budaya Literasi",
    kategori: "Perpustakaan",
    tanggal: "2026-11-15",
    penulis: "Redaksi Portal Berita",
    status: "terbit",
    gambar: null,
    contoh: true,
    ringkas: "Perpustakaan sekolah menjadi tempat siswa membaca, belajar, dan mengembangkan budaya literasi.",
    isi: [
      "CONTOH BERITA — ganti dengan berita asli sekolah. Artikel ini hanya contoh isi dan format berita perpustakaan.",
      "Perpustakaan menyediakan koleksi bacaan dan ruang belajar bagi siswa untuk membaca dan mengerjakan tugas.",
      "Ganti seluruh isi artikel ini dengan kegiatan literasi yang sebenarnya di Perpustakaan SMK Negeri 08 Bombana. Perlu diingat: persetujuan verifikasi pendaftaran perpustakaan oleh Perpusnas pada 30 November 2026 bukan akreditasi perpustakaan."
    ]
  },
  {
    id: 8,
    judul: "Pengumuman Kegiatan Sekolah",
    kategori: "Pengumuman",
    tanggal: "2026-11-12",
    penulis: "Redaksi Portal Berita",
    status: "terbit",
    gambar: null,
    contoh: true,
    ringkas: "Pengumuman resmi sekolah disampaikan melalui portal berita ini dan Tata Usaha.",
    isi: [
      "CONTOH BERITA — ganti dengan berita asli sekolah. Artikel ini hanya contoh format pengumuman sekolah.",
      "Pengumuman resmi sekolah berisi informasi kegiatan, jadwal, dan hal-hal yang perlu diketahui siswa, guru, dan orang tua.",
      "Ganti seluruh isi artikel ini dengan pengumuman resmi yang benar dari SMK Negeri 08 Bombana. Jangan mencantumkan tanggal, kuota, atau nomor kontak yang belum dikonfirmasi sekolah."
    ]
  }
];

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
