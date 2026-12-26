"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Users } from "lucide-react";
import { catalogCategories } from "@/data/catalog";
import type {
  CatalogCategory,
  CmsCatalogItem,
  CmsSiteSettings,
} from "@/lib/cms-types";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";

interface CatalogListProps {
  catalog: CmsCatalogItem[];
  site: CmsSiteSettings;
}

/**
 * Daftar katalog interaktif dengan filter kategori.
 */
export function CatalogList({ catalog, site }: CatalogListProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | CatalogCategory
  >("Semua");

  const filteredItems = useMemo(() => {
    if (selectedCategory === "Semua") return catalog;
    return catalog.filter((item) => item.kategori === selectedCategory);
  }, [catalog, selectedCategory]);

  return (
    <div>
      {/* Filter Kategori */}
      <div
        role="tablist"
        aria-label="Filter kategori katalog"
        className="flex flex-wrap items-center gap-2.5"
      >
        {catalogCategories.map((category) => {
          const isActive = selectedCategory === category;
          const count =
            category === "Semua"
              ? catalog.length
              : catalog.filter((item) => item.kategori === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-heading text-xs font-semibold tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:text-sm",
                isActive
                  ? "border-accent bg-accent text-surface"
                  : "border-ink/15 bg-white text-ink hover:border-gold"
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "text-[11px]",
                  isActive ? "text-surface/75" : "text-muted"
                )}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid Item Katalog */}
      <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
        {filteredItems.map((item) => {
          const hasImage = Boolean(
            item.imageUrl && item.imageUrl.trim().length > 0
          );
          const waUrl = buildWhatsAppUrl(
            site.kontak.whatsappNumber,
            `Halo Tim ${site.namaPerusahaan}, saya ingin meminta penawaran & rincian RAB untuk "${item.judul}".`
          );

          return (
            <article
              key={item.id}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 transition-colors duration-200 hover:border-gold/75 sm:p-7"
            >
              {!hasImage ? (
                <span
                  aria-hidden="true"
                  className="gold-hairline pointer-events-none absolute top-0 right-8 left-8 h-[2px] opacity-75"
                />
              ) : null}

              {hasImage ? (
                <div className="mb-5">
                  <Placeholder
                    ratio="16/9"
                    label={item.imageLabel}
                    sublabel={item.kategori}
                    tone={item.tone}
                    src={item.imageUrl}
                  />
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-gold/40 bg-gold-soft/60 px-3 py-1 text-xs font-semibold text-accent">
                    {item.kategori}
                  </span>
                  {item.unggulan ? (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-surface">
                      Populer
                    </span>
                  ) : null}
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                  <Users
                    className="h-3.5 w-3.5 text-gold-dark"
                    strokeWidth={1.8}
                  />
                  {item.kapasitas}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-ink">
                {item.judul}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {item.deskripsi}
              </p>

              <div className="mt-6 flex-1 border-t border-ink/10 pt-5">
                <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                  Cakupan Fasilitas
                </p>
                <ul className="mt-3 space-y-2.5">
                  {item.fasilitas.map((fas, idx) => (
                    <li
                      key={`${item.id}-fas-${idx}`}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        strokeWidth={2.2}
                      />
                      <span>{fas}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col justify-between gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Penawaran
                  </p>
                  <p className="mt-0.5 font-heading text-sm font-bold text-accent">
                    {item.estimasiHarga && item.estimasiHarga.trim()
                      ? item.estimasiHarga
                      : "Estimasi RAB Sesuai Kebutuhan"}
                  </p>
                </div>

                <Button href={waUrl} external variant="accent" size="md">
                  <span>Minta RAB Paket Ini</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      {filteredItems.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-ink/10 bg-white p-10 text-center">
          <p className="font-heading text-base font-semibold text-ink">
            Belum ada paket pada kategori ini.
          </p>
          <p className="mt-2 text-sm text-muted">
            Hubungi tim {site.namaPerusahaan} untuk paket custom sesuai
            kebutuhan acara Anda.
          </p>
        </div>
      ) : null}
    </div>
  );
}
