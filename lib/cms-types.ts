import type { PlaceholderTone } from "@/components/ui/Placeholder";
import type { EventCategory } from "@/data/events";
import type { ServiceItem } from "@/data/services";
import type { TestimonialItem } from "@/data/testimonials";

export type CatalogCategory =
  | "Corporate"
  | "Seminar & Workshop"
  | "Festival & Bazar"
  | "Produksi & Stage";

export type UpcomingEventStatus =
  | "Segera Hadir"
  | "Open Tenant"
  | "Pendaftaran Dibuka"
  | "Ditutup";

export type HomeSectionId =
  | "hero"
  | "stats"
  | "about"
  | "catalog"
  | "upcoming"
  | "services"
  | "portfolio"
  | "whyUs"
  | "process"
  | "testimonials"
  | "cta";

export interface HomeSectionConfig {
  id: HomeSectionId;
  label: string;
  description: string;
  enabled: boolean;
}

export interface CmsHeroImage {
  id: string;
  label: string;
  sublabel: string;
  tone: PlaceholderTone;
  imageUrl?: string;
}

export interface CmsStatItem {
  nilai: number;
  suffix: string;
  label: string;
  keterangan: string;
}

export interface CmsSocialLink {
  label: string;
  href: string;
}

export interface CmsSiteSettings {
  namaPerusahaan: string;
  namaSingkat: string;
  logoUrl?: string;
  tagline: string;
  deskripsi: string;
  url: string;
  heroHeadingLine1: string;
  heroHeadingAccent: string;
  heroSubtitle: string;
  heroImages: CmsHeroImage[];
  aboutTitle: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  aboutImageLabel: string;
  aboutImageSublabel: string;
  aboutImageUrl?: string;
  kontak: {
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappDefaultMessage: string;
    email: string;
    alamat: string;
    jamOperasional: string;
  };
  sosialMedia: CmsSocialLink[];
  statistik: CmsStatItem[];
}

export interface CmsCatalogItem {
  id: string;
  judul: string;
  kategori: CatalogCategory;
  kapasitas: string;
  /** Kosongkan jika estimasi harga belum dikonfirmasi — otomatis tampil "Estimasi RAB Sesuai Kebutuhan" */
  estimasiHarga?: string;
  deskripsi: string;
  fasilitas: string[];
  tone: PlaceholderTone;
  imageLabel: string;
  imageUrl?: string;
  unggulan?: boolean;
}

export interface CmsTicketPackage {
  id: string;
  nama: string;
  /** Harga per tiket dalam Rupiah (0 = Gratis) */
  harga: number;
  /** Kuota maksimal tiket (0 = tanpa batas) */
  kuota: number;
  /** Jumlah posisi/matras yang dipilih per 1 tiket (default 1; mis. Couple Pass = 2) */
  posisiPerTiket?: number;
  deskripsi: string;
  fasilitas: string[];
  unggulan?: boolean;
}

export interface CmsSeatRow {
  id: string;
  /** Label baris, misalnya "A", "B", "C", "D" */
  label: string;
  /** Jumlah matras / kursi / booth dalam baris ini */
  jumlahKursi: number;
  /** ID paket yang boleh memilih baris ini, atau "all" untuk semua paket */
  packageId: string;
  /** Keterangan zona opsional, mis. "Zona Depan — Dekat Instruktur" */
  zonaLabel?: string;
}

export interface CmsUpcomingEvent {
  id: string;
  slug: string;
  judul: string;
  kategori: string;
  status: UpcomingEventStatus;
  tanggal: string;
  waktu: string;
  lokasi: string;
  deskripsi: string;
  ctaLabel: string;
  /** Jika registrasi nonaktif & ctaUrl kosong, tombol otomatis mengarah ke WhatsApp */
  ctaUrl?: string;
  tone: PlaceholderTone;
  posterLabel: string;
  posterImageUrl?: string;
  /** Aktifkan form registrasi + pilihan paket tiket + QR Code E-Ticket */
  registrasiAktif: boolean;
  instruksiPembayaran: string;
  paketTiket: CmsTicketPackage[];
  /** Aktifkan denah visual pemilihan posisi (matras/kursi/booth) per paket */
  denahAktif?: boolean;
  denahLabelDepan?: string;
  denahLabelUnit?: string;
  denahBaris?: CmsSeatRow[];
}

export type RegistrationPaymentStatus =
  | "menunggu_bayar"
  | "menunggu_verifikasi"
  | "lunas"
  | "ditolak"
  | "dibatalkan";

export interface EventRegistration {
  id: string;
  ticketCode: string;
  eventId: string;
  eventSlug: string;
  eventJudul: string;
  eventTanggal: string;
  eventWaktu: string;
  eventLokasi: string;
  packageId: string;
  packageNama: string;
  hargaSatuan: number;
  jumlahTiket: number;
  totalHarga: number;
  namaPeserta: string;
  whatsapp: string;
  email: string;
  catatan: string;
  /** Daftar kode posisi yang dipilih peserta, mis. ["A3", "A4"] */
  selectedPositions?: string[];
  paymentStatus: RegistrationPaymentStatus;
  paymentProofUrl?: string;
  paymentProofUploadedAt?: string;
  paymentNote?: string;
  checkedIn: boolean;
  checkedInAt?: string;
  createdAt: string;
}

export interface CmsEventGalleryItem {
  id: string;
  label: string;
  keterangan: string;
  tone: PlaceholderTone;
  imageUrl?: string;
}

export interface CmsEventItem {
  slug: string;
  judul: string;
  kategori: EventCategory;
  klien: string;
  lokasi: string;
  tanggal: string;
  skala: string;
  tone: PlaceholderTone;
  coverLabel: string;
  coverImageUrl?: string;
  deskripsiSingkat: string;
  deskripsi: string;
  peran: string[];
  galeri: CmsEventGalleryItem[];
}

export interface CmsData {
  updatedAt: string;
  site: CmsSiteSettings;
  homeLayout: HomeSectionConfig[];
  catalog: CmsCatalogItem[];
  upcomingEvents: CmsUpcomingEvent[];
  events: CmsEventItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
}
