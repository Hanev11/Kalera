# Kalera Production — Company Profile, Katalog, Event & Panel Admin (`/admin`)

Website resmi **Kalera Production** (*Event Organizer & Production House*) dengan tema warna **Hijau Emerald**, **Off-White**, dan **goresan Gold**, dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React**.

## Halaman Publik
- `/` — Beranda (*Hero, Sorotan Kesiapan, Tentang, Preview Katalog, Event Mendatang, Layanan, Portofolio, Kenapa Kalera, Alur Kerja, CTA*)
- `/katalog` — Katalog paket layanan event dengan filter kategori dan tombol permintaan RAB via WhatsApp
- `/event` — Informasi event yang akan diselenggarakan (*Open Tenant / Segera Hadir / Pendaftaran Dibuka*)
- `/portofolio` & `/portofolio/[slug]` — Arsip dokumentasi event terlaksana (dimulai bersih dari 0 event)
- `/kontak` — Info kontak dan formulir konsultasi langsung ke WhatsApp

## Panel Kelola Konten (`/admin`)
- Login default lokal: **`kalera2025`** (ubah via `ADMIN_PASSWORD` di `.env.local`).
- Kelola Logo & Identitas Brand, 4 Foto Hero, Foto Tentang Kami, **Katalog Paket** (termasuk kolom estimasi harga opsional), **Event Mendatang** (dengan tombol 1-klik pindahkan ke Portofolio saat selesai), **Portofolio & Galeri Foto**, Layanan, Testimoni, serta Backup/Restore JSON.

## Menjalankan Proyek
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` (publik) dan `http://localhost:3000/admin` (panel admin).
