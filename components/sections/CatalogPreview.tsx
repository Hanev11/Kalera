import { ArrowRight, ArrowUpRight, Check, Users } from "lucide-react";
import type { CmsCatalogItem, CmsSiteSettings } from "@/lib/cms-types";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface CatalogPreviewProps {
  catalog: CmsCatalogItem[];
  site: CmsSiteSettings;
}

/**
 * Pratinjau Katalog Paket Layanan di Beranda.
 * Jika estimasiHarga kosong, menampilkan keterangan "Estimasi RAB Sesuai Kebutuhan".
 */
export function CatalogPreview({ catalog, site }: CatalogPreviewProps) {
  if (catalog.length === 0) return null;

  const previewItems = catalog.slice(0, 4);

  return (
    <section
      id="katalog"
      className="border-y border-ink/10 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <SectionLabel>Katalog Paket Event</SectionLabel>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              Pilihan paket layanan yang siap disesuaikan dengan acara Anda.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Button href="/katalog" variant="outline" size="md">
              <span>Lihat Katalog Lengkap</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Button>
          </Reveal>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {previewItems.map((item) => {
            const hasImage = Boolean(
              item.imageUrl && item.imageUrl.trim().length > 0
            );
            const waUrl = buildWhatsAppUrl(
              site.kontak.whatsappNumber,
              `Halo Tim ${site.namaPerusahaan}, saya ingin menanyakan detail & estimasi RAB untuk "${item.judul}".`
            );

            return (
              <StaggerItem key={item.id} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface/50 p-6 transition-colors duration-200 hover:border-gold/70 hover:bg-white sm:p-7">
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
                    <span className="rounded-full border border-gold/40 bg-gold-soft/60 px-3 py-1 text-xs font-semibold text-accent">
                      {item.kategori}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                      <Users className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.8} />
                      {item.kapasitas}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {item.judul}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.deskripsi}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-ink/10 pt-4">
                    {item.fasilitas.map((fas, idx) => (
                      <li
                        key={`${item.id}-f-${idx}`}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-ink/85 sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          strokeWidth={2.2}
                        />
                        <span>{fas}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col justify-between gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                        Investasi / RAB
                      </p>
                      <p className="mt-0.5 font-heading text-sm font-bold text-accent">
                        {item.estimasiHarga && item.estimasiHarga.trim()
                          ? item.estimasiHarga
                          : "Estimasi RAB Sesuai Kebutuhan"}
                      </p>
                    </div>

                    <Button href={waUrl} external variant="accent" size="sm">
                      <span>Tanya Paket Ini</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </Button>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
