# Kalera Production

Website resmi **Kalera Production** (*Event Organizer & Production House*) dengan arah desain editorial-modern (**Hijau Emerald, Off-White, dan aksen Gold**), dibangun dengan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React**.

## Fitur Utama
- **Halaman Publik:**
  - `/` — Beranda (*Hero typography-first, Sorotan Kesiapan, Tentang Kami, Katalog Paket, Event Mendatang, Layanan, Portofolio, Kenapa Kalera, Alur Kerja, CTA*)
  - `/katalog` — Katalog paket layanan dengan filter kategori dan tombol permintaan RAB via WhatsApp
  - `/event` & `/event/[slug]` — Jadwal event mendatang, pilihan paket tiket, **denah pilih posisi visual (matras/kursi/booth)**, dan formulir registrasi
  - `/tiket/[code]` — E-Ticket digital ber-QR Code dan fitur unggah bukti pembayaran
  - `/portofolio` & `/portofolio/[slug]` — Arsip dokumentasi event terlaksana
  - `/kontak` — Informasi kontak dan formulir konsultasi langsung ke WhatsApp
- **Panel Admin (`/admin`):**
  - Sidebar navigasi dengan menu & sub-menu
  - Pengaturan identitas, logo, foto, dan urutan/visibilitas section Beranda
  - Pengelolaan Katalog Paket, Event Mendatang, Paket Tiket, Denah Posisi, dan Portofolio
  - Data Peserta (export CSV), Verifikasi Bukti Pembayaran, dan Meja Absensi Alat 2D QR Scanner (USB/Bluetooth)

## Persiapan Environment
Salin `.env.example` menjadi `.env.local` (file `.env.local` otomatis diabaikan oleh Git):

```bash
cp .env.example .env.local
```

Isi variabel berikut di `.env.local` (serta di *Environment Variables* hosting saat deploy):
- `ADMIN_PASSWORD` — Kata sandi login panel admin
- `ADMIN_SESSION_SECRET` — String acak panjang untuk menandatangani cookie sesi admin

## Menjalankan Proyek Secara Lokal
```bash
npm install
npm run dev
```

Buka `http://localhost:3000` untuk halaman publik dan `http://localhost:3000/admin` untuk panel admin.
