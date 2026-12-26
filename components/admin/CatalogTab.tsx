"use client";

import { Plus, Trash2 } from "lucide-react";
import type { PlaceholderTone } from "@/components/ui/Placeholder";
import type { CatalogCategory, CmsCatalogItem } from "@/lib/cms-types";
import { ImageUploadField } from "./ImageUploadField";

const catalogCategoryOptions: CatalogCategory[] = [
  "Corporate",
  "Seminar & Workshop",
  "Festival & Bazar",
  "Produksi & Stage",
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

interface CatalogTabProps {
  catalog: CmsCatalogItem[];
  onChange: (nextCatalog: CmsCatalogItem[]) => void;
}

/**
 * Tab pengelolaan Katalog Paket di halaman /admin.
 */
export function CatalogTab({ catalog, onChange }: CatalogTabProps) {
  const handleAdd = () => {
    const nextNum = catalog.length + 1;
    const newItem: CmsCatalogItem = {
      id: `paket-${Date.now()}`,
      judul: `Paket Event Baru ${nextNum}`,
      kategori: "Corporate",
      kapasitas: "50 – 200 Peserta",
      estimasiHarga: "",
      deskripsi: "Tulis ringkasan singkat mengenai paket layanan ini.",
      fasilitas: [
        "Perencanaan konsep & rundown acara",
        "Koordinasi teknis dan tim lapangan",
      ],
      tone: "accent",
      imageLabel: `Visual Katalog — Paket ${nextNum}`,
      imageUrl: "",
      unggulan: false,
    };
    onChange([...catalog, newItem]);
  };

  const updateItem = (
    idx: number,
    updater: (item: CmsCatalogItem) => CmsCatalogItem
  ) => {
    onChange(catalog.map((item, i) => (i === idx ? updater(item) : item)));
  };

  const handleDelete = (idx: number) => {
    const target = catalog[idx];
    if (!window.confirm(`Hapus "${target.judul}" dari katalog?`)) return;
    onChange(catalog.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-ink/10 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              Katalog Paket Event ({catalog.length})
            </h2>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Kelola paket layanan yang tampil di beranda dan halaman{" "}
              <code className="font-mono text-ink">/katalog</code>. Kosongkan
              kolom estimasi harga jika belum dikonfirmasi (otomatis tampil
              &ldquo;Estimasi RAB Sesuai Kebutuhan&rdquo;).
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-heading text-xs font-semibold text-surface transition-colors hover:bg-accent-dark"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Tambah Paket Katalog</span>
          </button>
        </div>
      </section>

      {catalog.length === 0 ? (
        <div className="rounded-2xl border border-ink/10 bg-white p-10 text-center">
          <p className="font-heading text-base font-bold text-ink">
            Belum ada item katalog.
          </p>
          <p className="mt-1 text-sm text-muted">
            Klik tombol &ldquo;Tambah Paket Katalog&rdquo; di atas untuk mulai
            mengisi.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {catalog.map((item, idx) => (
            <section
              key={item.id}
              className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-heading text-xs font-bold text-gold-dark">
                    #{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-ink">
                    {item.judul}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-muted">
                    <input
                      type="checkbox"
                      checked={Boolean(item.unggulan)}
                      onChange={(e) =>
                        updateItem(idx, (cur) => ({
                          ...cur,
                          unggulan: e.target.checked,
                        }))
                      }
                      className="rounded border-ink/20"
                    />
                    <span>Badge Populer</span>
                  </label>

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

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-5">
                  <ImageUploadField
                    label="Foto / Visual Paket"
                    value={item.imageUrl}
                    onChange={(url) =>
                      updateItem(idx, (cur) => ({ ...cur, imageUrl: url }))
                    }
                    aspectClass="aspect-video"
                  />
                  <div>
                    <label className={labelClass}>Label / Alt Gambar</label>
                    <input
                      type="text"
                      value={item.imageLabel}
                      onChange={(e) =>
                        updateItem(idx, (cur) => ({
                          ...cur,
                          imageLabel: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      Warna Placeholder (Jika Foto Kosong)
                    </label>
                    <select
                      value={item.tone}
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
                      <label className={labelClass}>Nama Paket</label>
                      <input
                        type="text"
                        value={item.judul}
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
                      <label className={labelClass}>Kategori</label>
                      <select
                        value={item.kategori}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            kategori: e.target.value as CatalogCategory,
                          }))
                        }
                        className={inputClass}
                      >
                        {catalogCategoryOptions.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Estimasi Kapasitas</label>
                      <input
                        type="text"
                        value={item.kapasitas}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            kapasitas: e.target.value,
                          }))
                        }
                        placeholder="Contoh: 50 – 300 Peserta"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>
                        Estimasi Harga (Opsional)
                      </label>
                      <input
                        type="text"
                        value={item.estimasiHarga ?? ""}
                        onChange={(e) =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            estimasiHarga: e.target.value,
                          }))
                        }
                        placeholder="Kosongkan jika belum dikonfirmasi"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Deskripsi Paket</label>
                    <textarea
                      rows={3}
                      value={item.deskripsi}
                      onChange={(e) =>
                        updateItem(idx, (cur) => ({
                          ...cur,
                          deskripsi: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>

                  {/* Checklist Fasilitas */}
                  <div className="border-t border-ink/10 pt-4">
                    <div className="flex items-center justify-between">
                      <span className={labelClass}>
                        Daftar Fasilitas (Include)
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateItem(idx, (cur) => ({
                            ...cur,
                            fasilitas: [
                              ...cur.fasilitas,
                              "Fasilitas tambahan...",
                            ],
                          }))
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-ink/15 px-3 py-1 text-xs font-semibold text-ink hover:border-gold"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Tambah Fasilitas</span>
                      </button>
                    </div>

                    <div className="mt-3 space-y-2">
                      {item.fasilitas.map((fas, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={fas}
                            onChange={(e) =>
                              updateItem(idx, (cur) => ({
                                ...cur,
                                fasilitas: cur.fasilitas.map((f, i) =>
                                  i === fIdx ? e.target.value : f
                                ),
                              }))
                            }
                            className="w-full rounded-xl border border-ink/15 bg-surface px-3.5 py-2 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateItem(idx, (cur) => ({
                                ...cur,
                                fasilitas: cur.fasilitas.filter(
                                  (_, i) => i !== fIdx
                                ),
                              }))
                            }
                            aria-label="Hapus fasilitas"
                            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-ink/15 text-muted hover:border-red-500 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.8} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
