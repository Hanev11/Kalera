import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, FolderOpen, MapPin } from "lucide-react";
import type { CmsEventItem, CmsSiteSettings } from "@/lib/cms-types";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface PortfolioPreviewProps {
  events: CmsEventItem[];
  site: CmsSiteSettings;
}

/**
 * Pratinjau Portofolio di Beranda.
 * Saat belum ada event selesai (0 event), menampilkan undangan kolaborasi perdana yang elegan.
 */
export function PortfolioPreview({ events, site }: PortfolioPreviewProps) {
  const previewEvents = events.slice(0, 6);
  const waUrl = buildWhatsAppUrl(
    site.kontak.whatsappNumber,
    `Halo Tim ${site.namaPerusahaan}, saya ingin berdiskusi untuk merencanakan event bersama.`
  );

  return (
    <section id="portofolio" className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <SectionLabel>Portofolio Event</SectionLabel>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              {events.length > 0
                ? "Langkah nyata yang telah kami wujudkan bersama klien."
                : "Ruang dokumentasi untuk event yang akan kita wujudkan bersama."}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Button href="/portofolio" variant="outline" size="md">
              <span>
                {events.length > 0
                  ? `Semua Portofolio (${events.length})`
                  : "Halaman Portofolio"}
              </span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Button>
          </Reveal>
        </div>

        {previewEvents.length > 0 ? (
          <StaggerGrid className="mt-14 space-y-8">
            {previewEvents.map((event, index) => {
              const hasCover = Boolean(
                event.coverImageUrl && event.coverImageUrl.trim().length > 0
              );

              return (
                <StaggerItem key={event.slug}>
                  <Link
                    href={`/portofolio/${event.slug}`}
                    className="group relative grid grid-cols-1 items-center gap-7 overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 transition-colors duration-200 hover:border-gold/70 sm:p-7 lg:grid-cols-12 lg:gap-10"
                  >
                    {!hasCover ? (
                      <span
                        aria-hidden="true"
                        className="gold-hairline pointer-events-none absolute top-0 right-10 left-10 h-[2px]"
                      />
                    ) : null}

                    {hasCover ? (
                      <div className="lg:col-span-6">
                        <Placeholder
                          ratio="16/9"
                          label={event.coverLabel}
                          sublabel={`${event.kategori} • ${event.lokasi}`}
                          tone={event.tone}
                          src={event.coverImageUrl}
                        />
                      </div>
                    ) : null}

                    <div
                      className={`flex flex-col justify-between ${hasCover ? "lg:col-span-6" : "lg:col-span-12"}`}
                    >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-heading text-xs font-bold tracking-widest text-gold-dark">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="rounded-full border border-gold/40 bg-gold-soft/50 px-3 py-1 text-xs font-medium text-accent">
                          {event.kategori}
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-accent sm:text-3xl">
                        {event.judul}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                        {event.deskripsiSingkat}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="h-3.5 w-3.5 text-ink/60"
                            strokeWidth={1.8}
                          />
                          {event.lokasi}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar
                            className="h-3.5 w-3.5 text-ink/60"
                            strokeWidth={1.8}
                          />
                          {event.tanggal}
                        </span>
                      </div>
                    </div>

                    <div className="mt-7 inline-flex items-center gap-2 font-heading text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      <span>Lihat Detail Event</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                      />
                    </div>
                  </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        ) : (
          <Reveal delay={0.12} className="mt-12">
            <div className="rounded-2xl border border-ink/10 bg-white p-8 sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold/40 bg-gold-soft/60 text-accent">
                    <FolderOpen className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    Mulai dari nol, siap memberikan perhatian penuh untuk acara
                    Anda.
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    Kami menjaga transparansi dengan hanya menampilkan
                    dokumentasi event yang benar-benar telah terlaksana. Arsip
                    portofolio {site.namaPerusahaan} akan terus diperbarui
                    seiring proyek yang kami selesaikan bersama klien.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button href={waUrl} external variant="accent" size="md">
                    <span>Wujudkan Event Pertama</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
