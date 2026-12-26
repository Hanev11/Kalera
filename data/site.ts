/**
 * Konfigurasi utama Kalera Production.
 * Ubah data di file ini atau langsung melalui halaman /admin.
 */

export const siteConfig = {
  namaPerusahaan: "Kalera Production",
  namaSingkat: "Kalera",
  tagline: "Mewujudkan Event yang Berkesan",
  deskripsi:
    "Kalera Production adalah Event Organizer & Production House yang berfokus pada perencanaan rapi, eksekusi terukur, dan perhatian penuh pada setiap detail acara perusahaan, seminar, maupun festival.",
  // TODO: ganti dengan domain resmi Kalera Production sebelum produksi
  url: "https://kalera.co.id",
  accentHex: "#065F46",
  goldHex: "#C6A15B",
  kontak: {
    // TODO: ganti dengan nomor WhatsApp bisnis resmi (format internasional tanpa +)
    whatsappNumber: "6281200001234",
    whatsappDisplay: "+62 812-0000-1234",
    whatsappDefaultMessage:
      "Halo Tim Kalera Production, saya ingin berdiskusi mengenai rencana event kami.",
    email: "halo@kalera.co.id",
    alamat: "Jawa Timur, Indonesia — Melayani Area Madiun, Surabaya & Sekitarnya",
    jamOperasional: "Senin – Jumat, 09.00 – 18.00 WIB",
  },
  sosialMedia: [
    // TODO: ganti dengan tautan akun resmi Kalera Production
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
  navigasi: [
    { label: "Beranda", href: "/" },
    { label: "Katalog", href: "/katalog" },
    { label: "Event", href: "/event" },
    { label: "Portofolio", href: "/portofolio" },
    { label: "Kontak", href: "/kontak" },
  ],
  statistik: [
    {
      nilai: 6,
      suffix: "",
      label: "Layanan Terpadu",
      keterangan:
        "Mencakup konsep acara, manajemen lapangan, hingga produksi panggung & audio-visual.",
    },
    {
      nilai: 100,
      suffix: "%",
      label: "Fokus Tim Inti",
      keterangan:
        "Setiap proyek ditangani langsung oleh tim inti Kalera Production dengan dedikasi penuh.",
    },
    {
      nilai: 24,
      suffix: " Jam",
      label: "Respons Penawaran",
      keterangan:
        "Komunikasi cepat dan penyusunan rancangan konsep serta RAB awal secara transparan.",
    },
  ],
  kenapaKami: [
    {
      nomor: "01",
      judul: "Fokus Penuh di Setiap Event",
      deskripsi:
        "Sebagai tim yang bertumbuh dengan terukur, setiap acara adalah prioritas utama kami—ditangani langsung oleh tim inti dari awal hingga selesai.",
    },
    {
      nomor: "02",
      judul: "Komunikasi Cepat & Transparan",
      deskripsi:
        "Alur koordinasi ringkas dengan satu narahubung utama, progres berkala yang jelas, dan dokumen penawaran yang terbuka.",
    },
    {
      nomor: "03",
      judul: "Anggaran Terukur & Realistis",
      deskripsi:
        "Kami menyusun rincian RAB secara jujur dan proporsional agar kualitas acara tetap optimal sesuai kapasitas anggaran klien.",
    },
    {
      nomor: "04",
      judul: "Detail Teknis yang Disiplin",
      deskripsi:
        "Rundown menit per menit, pengecekan vendor, dan technical rehearsal menjadi standar wajib sebelum hari pelaksanaan.",
    },
    {
      nomor: "05",
      judul: "Konsep Segar & Adaptif",
      deskripsi:
        "Pendekatan desain acara yang bersih dan relevan, disesuaikan dengan karakter audiens serta tujuan komunikasi klien.",
    },
    {
      nomor: "06",
      judul: "Pendampingan Hingga Evaluasi",
      deskripsi:
        "Tanggung jawab kami tidak berhenti saat panggung selesai—kami melampirkan dokumentasi dan ringkasan pasca-acara yang rapi.",
    },
  ],
  alurKerja: [
    {
      langkah: "01",
      judul: "Brief & Diskusi Awal",
      deskripsi:
        "Memahami tujuan acara, profil audiens, tanggal target, serta rentang anggaran Anda secara terbuka.",
    },
    {
      langkah: "02",
      judul: "Konsep & Penawaran RAB",
      deskripsi:
        "Menyusun proposal konsep acara, estimasi alur kegiatan, serta rincian anggaran yang jelas dan fleksibel.",
    },
    {
      langkah: "03",
      judul: "Persiapan & Produksi",
      deskripsi:
        "Koordinasi venue, vendor teknis, materi visual, jadwal kerja, hingga gladi bersih sebelum hari H.",
    },
    {
      langkah: "04",
      judul: "Eksekusi & Laporan",
      deskripsi:
        "Pengendalian acara di lapangan oleh tim show management serta penyerahan dokumentasi pasca-event.",
    },
  ],
} as const;
