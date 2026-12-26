# Kalera Production

Website resmi **Kalera Production** (*Event Organizer & Production House*) dengan tema **Hijau Emerald, Off-White, dan aksen Gold**, dibangun dengan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Supabase** (Postgres + Storage) agar siap di-deploy ke **Vercel**.

## Fitur Utama
- **Halaman Publik:** `/` (Beranda), `/katalog`, `/event`, `/event/[slug]` (Paket Tiket + Denah Pilih Posisi Matras/Kursi), `/tiket/[code]` (E-Ticket QR + Upload Bukti Bayar), `/portofolio`, `/kontak`.
- **Panel Admin (`/admin`):** Sidebar menu & sub-menu, pengaturan Layout Beranda, Katalog Paket, Event Mendatang & Denah Posisi, Data Peserta (Export CSV), Verifikasi Bukti Pembayaran, dan Meja Absensi Alat 2D QR Scanner (USB/Bluetooth).

## Panduan Setup Supabase + Deploy ke Vercel

### 1. Setup Supabase (Gratis)
1. Buat project baru di [supabase.com](https://supabase.com).
2. Buka menu **SQL Editor → New Query**, salin seluruh isi file `supabase/schema.sql`, lalu klik **Run**.
3. Buka **Project Settings → API**, salin:
   - **Project URL** → untuk `SUPABASE_URL`
   - **service_role key** (rahasia, hanya di server) → untuk `SUPABASE_SERVICE_ROLE_KEY`

### 2. Deploy ke Vercel (Gratis)
1. Push repository ini ke GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repo GitHub Anda.
3. Di bagian **Environment Variables**, tambahkan 5 variabel berikut:
   - `ADMIN_PASSWORD` = sandi kuat pilihan Anda
   - `ADMIN_SESSION_SECRET` = string acak panjang (min. 32 karakter)
   - `SUPABASE_URL` = Project URL Supabase
   - `SUPABASE_SERVICE_ROLE_KEY` = service_role key Supabase
   - `SUPABASE_STORAGE_BUCKET` = `kalera-media`
4. Klik **Deploy** — selesai!

## Menjalankan Secara Lokal
```bash
cp .env.example .env.local
# Isi ADMIN_PASSWORD (dan opsional SUPABASE_* di .env.local)
npm install
npm run dev
```
