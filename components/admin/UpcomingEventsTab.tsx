"use client";

import Link from "next/link";
import {
  ArrowRightCircle,
  ArrowUpRight,
  Grid2x2,
  Plus,
  QrCode,
  Ticket,
  Trash2,
} from "lucide-react";
import type { PlaceholderTone } from "@/components/ui/Placeholder";
import type {
  CmsSeatRow,
  CmsTicketPackage,
  CmsUpcomingEvent,
  UpcomingEventStatus,
} from "@/lib/cms-types";
import { formatRupiah, slugify } from "@/lib/utils";
import { ImageUploadField } from "./ImageUploadField";

const statusOptions: UpcomingEventStatus[] = [
  "Segera Hadir",
  "Open Tenant",
  "Pendaftaran Dibuka",
  "Ditutup",
];

const toneOptions: { value: PlaceholderTone; label: string }[] = [
  { value: "accent", label: "Hijau Emerald Lembut" },
  { value: "ink", label: "Emerald Gelap & Emas" },
  { value: "sand", label: "Off-White & Emas" },
];

const inputClass =
  "mt-1.5 w-full rounded-xl border border-ink/15 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30";
const labelClass =
  "block text-xs font-semibold tracking-wide text-ink uppercase";

interface UpcomingEventsTabProps {
  upcomingEvents: CmsUpcomingEvent[];
  onChange: (nextEvents: CmsUpcomingEvent[]) => void;
  onMoveToPortfolio: (eventIndex: number) => void;
}

/**
 * Tab pengelolaan Event Mendatang + Pengaturan Paket Tiket & Registrasi QR per event.
 */
export function UpcomingEventsTab({
  upcomingEvents,
  onChange,
  onMoveToPortfolio,
}: UpcomingEventsTabProps) {
  const handleAdd = () => {
    const num = upcomingEvents.length + 1;
    const newItem: CmsUpcomingEvent = {
      id: `upcoming-${Date.now()}`,
      slug: `event-mendatang-${num}`,
      judul: `Nama Event Mendatang ${num}`,
      kategori: "Wellness / Yoga / Release",
      status: "Pendaftaran Dibuka",
      tanggal: "Segera Diumumkan",
      waktu: "07.00 – 10.30 WIB",
      lokasi: "Madiun / Surabaya, Jawa Timur",
      deskripsi:
        "Jelaskan konsep acara, rangkaian kegiatan, dan pengalaman yang akan didapatkan peserta.",
      ctaLabel: "Daftar & Pilih Paket",
      ctaUrl: "",
      tone: "accent",
      posterLabel: `Poster — Event Mendatang ${num}`,
      posterImageUrl: "",
      registrasiAktif: true,
      instruksiPembayaran:
        "Transfer ke rekening resmi Kalera Production, lalu kirim bukti pembayaran melalui tombol WhatsApp.",
      paketTiket: [
        {
          id: `pkg-${Date.now()}-1`,
          nama: "Reguler Pass",
          harga: 0,
          kuota: 30,
          posisiPerTiket: 1,
          deskripsi: "Akses penuh seluruh sesi acara.",
          fasilitas: [
            "Akses seluruh sesi utama",
            "E-Ticket QR Code check-in",
          ],
        },
      ],
      denahAktif: false,
      denahLabelDepan: "Area Instruktur & Panggung",
      denahLabelUnit: "Matras",
      denahBaris: [
        {
          id: `row-${Date.now()}-a`,
          label: "A",
          jumlahKursi: 8,
          packageId: "all",
          zonaLabel: "Baris Depan",
        },
      ],
    };
    onChange([...upcomingEvents, newItem]);
  };

  const updateItem = (
    idx: number,
    updater: (item: CmsUpcomingEvent) => CmsUpcomingEvent
  ) => {
    onChange(upcomingEvents.map((item, i) => (i === idx ? updater(item) : item)));
  };

  const handleDelete = (idx: number) => {
    const target = upcomingEvents[idx];
    if (!window.confirm(`Hapus agenda "${target.judul}"?`)) return;
    onChange(upcomingEvents.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-ink/10 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              Event yang Akan Diselenggarakan ({upcomingEvents.length})
            </h2>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Setiap event memiliki pengaturan registrasi &amp; paket tiket
              masing-masing (fleksibel untuk Yoga/Wellness, Seminar, Bazar, atau
              Corporate).
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-heading text-xs font-semibold text-surface transition-colors hover:bg-accent-dark"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Tambah Event Mendatang</span>
          </button>
        </div>
      </section>

      {upcomingEvents.length === 0 ? (
        <div className="rounded-2xl border border-ink/10 bg-white p-10 text-center">
          <p className="font-heading text-base font-bold text-ink">
            Belum ada agenda event mendatang.
          </p>
          <p className="mt-1 text-sm text-muted">
            Klik &ldquo;Tambah Event Mendatang&rdquo; untuk membuat halaman
            event lengkap dengan paket tiket dan QR Code registrasi.
          </p>
        </div>
      ) : (
        <div className="space-y-7">
          {upcomingEvents.map((ev, idx) => (
            <section
              key={ev.id}
              className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-ink">
                    {ev.judul}
                  </h3>
                  <Link
                    href={`/event/${ev.slug}`}
                    target="_blank"
                    className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                  >
                    <span>/event/{ev.slug}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onMoveToPortfolio(idx)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/60 bg-gold-soft/70 px-3.5 py-1.5 font-heading text-xs font-semibold text-accent transition-colors hover:bg-gold-soft"
                  >
                    <ArrowRightCircle className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Selesai → Pindahkan ke Portofolio</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(idx)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>

              {/* Detail Dasar Event */}
              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <ImageUploadField
                    label="Poster / Banner Event"
                    value={ev.posterImageUrl}
                    onChange={(url) =>
                      updateItem(idx, (cur) => ({ ...cur, posterImageUrl: url }))
                    }
                    aspectClass="aspect-[4/3]"
                  />
                  <div>
                    <label className={labelClass}>Label / Alt Poster</label>
                    <input
                      type="text"
                      value={ev.posterLabel}
                      onChange={(e) =>
                        updateItem(idx, (cur) => ({
                          ...cur,
                          posterLabel: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      Warna Placeholder (Jika Poster Kosong)
                    </label>
                    <select
                      value={ev.tone}
                      onChange={(e) =>
                        updateItem(idx, (cur) => ({
                          ...cur,
                          tone: e.target.value as PlaceholderTone,
                        }))
                      }
                      className={inputClass}
                    >
                      {toneOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nama Event</label>
                      <input
                        type="text"
                        value={ev.judul}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            judul: e.target.value,
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Slug URL (/event/...)</label>
                      <input
                        type="text"
                        value={ev.slug}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            slug: slugify(e.target.value, cur.slug),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Status</label>
                      <select
                        value={ev.status}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            status: e.target.value as UpcomingEventStatus,
                          }))
                        }
                        className={inputClass}
                      >
                        {statusOptions.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Kategori Acara</label>
                      <input
                        type="text"
                        value={ev.kategori}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            kategori: e.target.value,
                          }))
                        }
                        placeholder="Wellness, Yoga, Seminar, Bazar..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Tanggal Pelaksanaan</label>
                      <input
                        type="text"
                        value={ev.tanggal}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            tanggal: e.target.value,
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Waktu / Jam</label>
                      <input
                        type="text"
                        value={ev.waktu}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            waktu: e.target.value,
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Lokasi / Venue</label>
                      <input
                        type="text"
                        value={ev.lokasi}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            lokasi: e.target.value,
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Deskripsi Event</label>
                    <textarea
                      rows={3}
                      value={ev.deskripsi}
                      onChange={(e) =>
                        updateItem(idx, (cur) => ({
                          ...cur,
                          deskripsi: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* PENGATURAN REGISTRASI & PAKET TIKET QR */}
              <div className="mt-7 rounded-2xl border border-gold/40 bg-surface/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-surface">
                      <QrCode className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div>
                      <h4 className="font-heading text-base font-bold text-ink">
                        Form Registrasi &amp; E-Ticket QR Code
                      </h4>
                      <p className="text-xs text-muted">
                        Aktifkan jika peserta dapat memilih paket dan menerima
                        QR Code masuk. Matikan untuk event privat/tanpa tiket.
                      </p>
                    </div>
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-ink/15 bg-white px-4 py-2 text-xs font-semibold text-ink">
                    <input
                      type="checkbox"
                      checked={ev.registrasiAktif}
                      onChange={(e) =>
                        updateItem(idx, (cur) => ({
                          ...cur,
                          registrasiAktif: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-accent"
                    />
                    <span>
                      {ev.registrasiAktif
                        ? "Registrasi QR Aktif"
                        : "Registrasi Nonaktif"}
                    </span>
                  </label>
                </div>

                {ev.registrasiAktif ? (
                  <div className="mt-5 space-y-5 border-t border-ink/10 pt-5">
                    <div>
                      <label className={labelClass}>
                        Instruksi Pembayaran (Tampil di E-Ticket)
                      </label>
                      <textarea
                        rows={2}
                        value={ev.instruksiPembayaran}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            instruksiPembayaran: e.target.value,
                          }))
                        }
                        placeholder="Contoh: Transfer BCA 1234567890 a.n. Kalera Production lalu kirim bukti via WhatsApp."
                        className={inputClass}
                      />
                    </div>

                    {/* Daftar Paket Tiket */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-ink">
                          <Ticket className="h-4 w-4 text-accent" />
                          <span>
                            Pilihan Paket Pembelian ({ev.paketTiket.length}{" "}
                            Paket)
                          </span>
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            const newPkg: CmsTicketPackage = {
                              id: `pkg-${Date.now()}`,
                              nama: `Paket Baru ${ev.paketTiket.length + 1}`,
                              harga: 0,
                              kuota: 30,
                              deskripsi: "Deskripsi singkat paket tiket.",
                              fasilitas: ["Akses penuh sesi acara"],
                            };
                            updateItem(idx, (cur) => ({
                              ...cur,
                              paketTiket: [...cur.paketTiket, newPkg],
                            }));
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-accent px-3.5 py-1.5 font-heading text-xs font-semibold text-surface hover:bg-accent-dark"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Tambah Paket Tiket</span>
                        </button>
                      </div>

                      <div className="mt-4 space-y-4">
                        {ev.paketTiket.map((pkg, pIdx) => (
                          <div
                            key={pkg.id}
                            className="space-y-3 rounded-xl border border-ink/10 bg-white p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-bold text-gold-dark">
                                Paket #{pIdx + 1} • {formatRupiah(pkg.harga)}
                              </span>
                              <div className="flex items-center gap-3">
                                <label className="inline-flex items-center gap-1.5 text-xs text-muted">
                                  <input
                                    type="checkbox"
                                    checked={Boolean(pkg.unggulan)}
                                    onChange={(e) =>
                                      updateItem(idx, (cur) => ({
                                        ...cur,
                                        paketTiket: cur.paketTiket.map((p, i) =>
                                          i === pIdx
                                            ? {
                                                ...p,
                                                unggulan: e.target.checked,
                                              }
                                            : p
                                        ),
                                      }))
                                    }
                                  />
                                  <span>Rekomendasi</span>
                                </label>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateItem(idx, (cur) => ({
                                      ...cur,
                                      paketTiket: cur.paketTiket.filter(
                                        (_, i) => i !== pIdx
                                      ),
                                    }))
                                  }
                                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Hapus</span>
                                </button>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                              <div>
                                <label className={labelClass}>Nama Paket</label>
                                <input
                                  type="text"
                                  value={pkg.nama}
                                  onChange={(e) =>
                                    updateItem(idx, (cur) => ({
                                      ...cur,
                                      paketTiket: cur.paketTiket.map((p, i) =>
                                        i === pIdx
                                          ? { ...p, nama: e.target.value }
                                          : p
                                      ),
                                    }))
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>
                                  Harga (Rp, 0 = Gratis)
                                </label>
                                <input
                                  type="number"
                                  min={0}
                                  step={5000}
                                  value={pkg.harga}
                                  onChange={(e) =>
                                    updateItem(idx, (cur) => ({
                                      ...cur,
                                      paketTiket: cur.paketTiket.map((p, i) =>
                                        i === pIdx
                                          ? {
                                              ...p,
                                              harga: Math.max(
                                                0,
                                                Number(e.target.value) || 0
                                              ),
                                            }
                                          : p
                                      ),
                                    }))
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>
                                  Kuota (0 = Bebas)
                                </label>
                                <input
                                  type="number"
                                  min={0}
                                  value={pkg.kuota}
                                  onChange={(e) =>
                                    updateItem(idx, (cur) => ({
                                      ...cur,
                                      paketTiket: cur.paketTiket.map((p, i) =>
                                        i === pIdx
                                          ? {
                                              ...p,
                                              kuota: Math.max(
                                                0,
                                                Number(e.target.value) || 0
                                              ),
                                            }
                                          : p
                                      ),
                                    }))
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>
                                  Posisi / Paket
                                </label>
                                <input
                                  type="number"
                                  min={1}
                                  max={6}
                                  value={pkg.posisiPerTiket || 1}
                                  onChange={(e) =>
                                    updateItem(idx, (cur) => ({
                                      ...cur,
                                      paketTiket: cur.paketTiket.map((p, i) =>
                                        i === pIdx
                                          ? {
                                              ...p,
                                              posisiPerTiket: Math.max(
                                                1,
                                                Math.min(
                                                  6,
                                                  Number(e.target.value) || 1
                                                )
                                              ),
                                            }
                                          : p
                                      ),
                                    }))
                                  }
                                  className={inputClass}
                                />
                              </div>
                            </div>

                            <div>
                              <label className={labelClass}>
                                Deskripsi Singkat Paket
                              </label>
                              <input
                                type="text"
                                value={pkg.deskripsi}
                                onChange={(e) =>
                                  updateItem(idx, (cur) => ({
                                    ...cur,
                                    paketTiket: cur.paketTiket.map((p, i) =>
                                      i === pIdx
                                        ? { ...p, deskripsi: e.target.value }
                                        : p
                                    ),
                                  }))
                                }
                                className={inputClass}
                              />
                            </div>

                            <div>
                              <label className={labelClass}>
                                Fasilitas / Benefit (1 baris = 1 poin)
                              </label>
                              <textarea
                                rows={3}
                                value={pkg.fasilitas.join("\n")}
                                onChange={(e) =>
                                  updateItem(idx, (cur) => ({
                                    ...cur,
                                    paketTiket: cur.paketTiket.map((p, i) =>
                                      i === pIdx
                                        ? {
                                            ...p,
                                            fasilitas: e.target.value
                                              .split("\n")
                                              .map((line) => line.trim())
                                              .filter(Boolean),
                                          }
                                        : p
                                    ),
                                  }))
                                }
                                className={inputClass}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PENGATURAN DENAH PILIH POSISI VISUAL (MATRAS / KURSI / BOOTH) */}
                    <div className="rounded-2xl border border-ink/10 bg-white p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/50 bg-gold-soft/60 text-accent">
                            <Grid2x2 className="h-4 w-4" />
                          </span>
                          <div>
                            <h5 className="font-heading text-sm font-bold text-ink">
                              Denah Pilih Posisi Visual (Matras / Kursi / Booth)
                            </h5>
                            <p className="text-xs text-muted">
                              Aktifkan jika peserta dapat memilih nomor posisi
                              sesuai paketnya di halaman registrasi.
                            </p>
                          </div>
                        </div>

                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/15 bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink">
                          <input
                            type="checkbox"
                            checked={Boolean(ev.denahAktif)}
                            onChange={(e) =>
                              updateItem(idx, (cur) => ({
                                ...cur,
                                denahAktif: e.target.checked,
                              }))
                            }
                            className="h-4 w-4 accent-accent"
                          />
                          <span>
                            {ev.denahAktif ? "Denah Aktif" : "Denah Nonaktif"}
                          </span>
                        </label>
                      </div>

                      {ev.denahAktif ? (
                        <div className="mt-5 space-y-4 border-t border-ink/10 pt-4">
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className={labelClass}>
                                Label Area Depan
                              </label>
                              <input
                                type="text"
                                value={
                                  ev.denahLabelDepan ||
                                  "Area Instruktur & Panggung"
                                }
                                onChange={(e) =>
                                  updateItem(idx, (cur) => ({
                                    ...cur,
                                    denahLabelDepan: e.target.value,
                                  }))
                                }
                                placeholder="Contoh: Area Instruktur & Panggung"
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className={labelClass}>
                                Nama Satuan Posisi
                              </label>
                              <input
                                type="text"
                                value={ev.denahLabelUnit || "Matras"}
                                onChange={(e) =>
                                  updateItem(idx, (cur) => ({
                                    ...cur,
                                    denahLabelUnit: e.target.value,
                                  }))
                                }
                                placeholder="Contoh: Matras, Kursi, atau Booth"
                                className={inputClass}
                              />
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <span className="text-xs font-bold tracking-wide text-ink uppercase">
                              Susunan Baris &amp; Zona Paket (
                              {(ev.denahBaris || []).length} Baris)
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const rows = ev.denahBaris || [];
                                const nextChar = String.fromCharCode(
                                  65 + (rows.length % 26)
                                );
                                const newRow: CmsSeatRow = {
                                  id: `row-${Date.now()}`,
                                  label: nextChar,
                                  jumlahKursi: 8,
                                  packageId: "all",
                                  zonaLabel: `Baris ${nextChar}`,
                                };
                                updateItem(idx, (cur) => ({
                                  ...cur,
                                  denahBaris: [...(cur.denahBaris || []), newRow],
                                }));
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-ink/15 bg-surface px-3 py-1 text-xs font-semibold text-ink hover:border-gold"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Tambah Baris</span>
                            </button>
                          </div>

                          <div className="space-y-2.5">
                            {(ev.denahBaris || []).map((row, rIdx) => (
                              <div
                                key={row.id}
                                className="grid grid-cols-1 gap-2.5 rounded-xl border border-ink/10 bg-surface/60 p-3 sm:grid-cols-12 sm:items-end"
                              >
                                <div className="sm:col-span-2">
                                  <label className={labelClass}>Baris</label>
                                  <input
                                    type="text"
                                    maxLength={4}
                                    value={row.label}
                                    onChange={(e) =>
                                      updateItem(idx, (cur) => ({
                                        ...cur,
                                        denahBaris: (cur.denahBaris || []).map(
                                          (r, i) =>
                                            i === rIdx
                                              ? {
                                                  ...r,
                                                  label:
                                                    e.target.value.toUpperCase(),
                                                }
                                              : r
                                        ),
                                      }))
                                    }
                                    className={inputClass}
                                  />
                                </div>

                                <div className="sm:col-span-2">
                                  <label className={labelClass}>Jumlah</label>
                                  <input
                                    type="number"
                                    min={1}
                                    max={24}
                                    value={row.jumlahKursi}
                                    onChange={(e) =>
                                      updateItem(idx, (cur) => ({
                                        ...cur,
                                        denahBaris: (cur.denahBaris || []).map(
                                          (r, i) =>
                                            i === rIdx
                                              ? {
                                                  ...r,
                                                  jumlahKursi: Math.max(
                                                    1,
                                                    Math.min(
                                                      24,
                                                      Number(e.target.value) ||
                                                        1
                                                    )
                                                  ),
                                                }
                                              : r
                                        ),
                                      }))
                                    }
                                    className={inputClass}
                                  />
                                </div>

                                <div className="sm:col-span-4">
                                  <label className={labelClass}>
                                    Khusus Paket
                                  </label>
                                  <select
                                    value={row.packageId}
                                    onChange={(e) =>
                                      updateItem(idx, (cur) => ({
                                        ...cur,
                                        denahBaris: (cur.denahBaris || []).map(
                                          (r, i) =>
                                            i === rIdx
                                              ? {
                                                  ...r,
                                                  packageId: e.target.value,
                                                }
                                              : r
                                        ),
                                      }))
                                    }
                                    className={inputClass}
                                  >
                                    <option value="all">Semua Paket</option>
                                    {ev.paketTiket.map((pkg) => (
                                      <option key={pkg.id} value={pkg.id}>
                                        {pkg.nama}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="sm:col-span-3">
                                  <label className={labelClass}>
                                    Label Zona
                                  </label>
                                  <input
                                    type="text"
                                    value={row.zonaLabel || ""}
                                    onChange={(e) =>
                                      updateItem(idx, (cur) => ({
                                        ...cur,
                                        denahBaris: (cur.denahBaris || []).map(
                                          (r, i) =>
                                            i === rIdx
                                              ? {
                                                  ...r,
                                                  zonaLabel: e.target.value,
                                                }
                                              : r
                                        ),
                                      }))
                                    }
                                    placeholder="Zona Depan"
                                    className={inputClass}
                                  />
                                </div>

                                <div className="flex justify-end sm:col-span-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateItem(idx, (cur) => ({
                                        ...cur,
                                        denahBaris: (
                                          cur.denahBaris || []
                                        ).filter((_, i) => i !== rIdx),
                                      }))
                                    }
                                    aria-label="Hapus baris denah"
                                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-ink/15 bg-white text-muted hover:border-red-500 hover:text-red-600"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
