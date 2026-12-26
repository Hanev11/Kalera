export interface TestimonialItem {
  id: string;
  kutipan: string;
  nama: string;
  jabatan: string;
  acara: string;
  isPlaceholder: boolean;
}

/**
 * Daftar testimoni klien Kalera Production.
 * Dimulai kosong (section testimoni otomatis tersembunyi di beranda sampai
 * testimoni asli ditambahkan melalui panel /admin).
 */
export const testimonials: TestimonialItem[] = [];
