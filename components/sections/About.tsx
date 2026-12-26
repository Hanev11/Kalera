import { ArrowRight } from "lucide-react";
import type { CmsSiteSettings } from "@/lib/cms-types";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface AboutProps {
  site: CmsSiteSettings;
  totalEvents: number;
}

/**
 * Section Tentang Kami.
 * Jika belum ada foto tim di /admin, tampil dalam tata letak editorial 2 kolom berbasis tipografi.
 * Begitu foto diunggah, otomatis menampilkan layout teks + foto.
 */
export function About({ site, totalEvents }: AboutProps) {
  const hasImage = Boolean(
    site.aboutImageUrl && site.aboutImageUrl.trim().length > 0
  );

  return (
    <section id="tentang" className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {hasImage ? (
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionLabel>Tentang Kami</SectionLabel>

              <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
                {site.aboutTitle}
              </h2>

              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                {site.aboutParagraph1}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {site.aboutParagraph2}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/kontak" variant="primary" size="md">
                  <span>Kenali Tim Kami</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Button>
                {totalEvents > 0 ? (
                  <Button href="/portofolio" variant="outline" size="md">
                    <span>Lihat {totalEvents} Proyek Kami</span>
                  </Button>
                ) : (
                  <Button href="/katalog" variant="outline" size="md">
                    <span>Jelajahi Katalog Paket</span>
                  </Button>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <Placeholder
                ratio="4/3"
                label={site.aboutImageLabel}
                sublabel={site.aboutImageSublabel}
                tone="sand"
                src={site.aboutImageUrl}
              />
            </Reveal>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <SectionLabel>Tentang Kami</SectionLabel>

              <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
                {site.aboutTitle}
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="/kontak" variant="primary" size="md">
                  <span>Kenali Tim Kami</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Button>
                {totalEvents > 0 ? (
                  <Button href="/portofolio" variant="outline" size="md">
                    <span>Lihat {totalEvents} Proyek Kami</span>
                  </Button>
                ) : (
                  <Button href="/katalog" variant="outline" size="md">
                    <span>Jelajahi Katalog Paket</span>
                  </Button>
                )}
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="border-l-2 border-gold/50 pl-6 sm:pl-8 lg:col-span-7"
            >
              <p className="text-base leading-relaxed text-ink/90 sm:text-xl sm:leading-relaxed">
                {site.aboutParagraph1}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                {site.aboutParagraph2}
              </p>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
