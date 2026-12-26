import type { PlaceholderTone } from "@/components/ui/Placeholder";

export type EventCategory = "Corporate Gathering" | "Seminar" | "Festival/Bazar";

export interface EventGalleryItem {
  id: string;
  label: string;
  keterangan: string;
  tone: PlaceholderTone;
}

export interface EventItem {
  slug: string;
  judul: string;
  kategori: EventCategory;
  klien: string;
  lokasi: string;
  tanggal: string;
  skala: string;
  tone: PlaceholderTone;
  coverLabel: string;
  deskripsiSingkat: string;
  deskripsi: string;
  peran: string[];
  galeri: EventGalleryItem[];
}

export const eventCategories: ReadonlyArray<"Semua" | EventCategory> = [
  "Semua",
  "Corporate Gathering",
  "Seminar",
  "Festival/Bazar",
];

/**
 * Daftar portofolio event Kalera Production.
 * Dimulai bersih dari 0 event — tambahkan portofolio melalui panel /admin
 * begitu event telah selesai dilaksanakan.
 */
export const events: EventItem[] = [];
