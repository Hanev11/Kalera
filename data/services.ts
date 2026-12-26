export type ServiceIconKey =
  | "Users"
  | "Presentation"
  | "Store"
  | "Sliders"
  | "Sparkles"
  | "ClipboardCheck";

export interface ServiceItem {
  id: string;
  nomor: string;
  icon: ServiceIconKey;
  judul: string;
  deskripsi: string;
}

/**
 * Daftar 6 layanan utama Kalera Production.
 * Ubah atau sesuaikan daftar layanan di file ini tanpa menyentuh komponen UI.
 */
export const services: ServiceItem[] = [
  {
    id: "corporate-gathering",
    nomor: "01",
    icon: "Users",
    judul: "Corporate Gathering & Outing",
    deskripsi:
      "Perencanaan acara internal perusahaan, makan malam apresiasi, hingga outing yang terarah untuk memperkuat kekompakan tim.",
  },
  {
    id: "seminar-workshop",
    nomor: "02",
    icon: "Presentation",
    judul: "Seminar, Talkshow & Workshop",
    deskripsi:
      "Pengelolaan acara edukatif dan konferensi skala kecil hingga menengah dengan alur registrasi, pembicara, dan waktu yang disiplin.",
  },
  {
    id: "festival-bazar",
    nomor: "03",
    icon: "Store",
    judul: "Festival, Bazar & Komunitas",
    deskripsi:
      "Penataan layout tenant, alur pengunjung, panggung hiburan, dan koordinasi operasional lapangan untuk acara publik maupun komunitas.",
  },
  {
    id: "product-launching",
    nomor: "04",
    icon: "Sparkles",
    judul: "Product Launching & Aktivasi",
    deskripsi:
      "Merancang momen perkenalan produk atau aktivasi merek yang berkesan dengan tampilan visual bersih dan pengalaman tamu yang rapi.",
  },
  {
    id: "produksi-panggung",
    nomor: "05",
    icon: "Sliders",
    judul: "Produksi Panggung & Audio-Visual",
    deskripsi:
      "Dukungan teknis panggung, tata suara, pencahayaan, backdrop, dan multimedia yang disiapkan melalui gladi bersih terukur.",
  },
  {
    id: "manajemen-acara",
    nomor: "06",
    icon: "ClipboardCheck",
    judul: "Event Management & Show Calling",
    deskripsi:
      "Tim lapangan dan show director yang menjaga setiap detail rundown, koordinasi vendor, serta kenyamanan tamu di hari pelaksanaan.",
  },
];
