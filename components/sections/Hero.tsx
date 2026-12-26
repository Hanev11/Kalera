import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CmsSiteSettings } from "@/lib/cms-types";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface HeroProps {
  site: CmsSiteSettings;
}

/**
 * Hero editorial typography-first.
 * Kolase foto hanya tampil jika minimal 1 foto asli sudah diunggah melalui /admin.
 */
export function Hero({ site }: HeroProps) {
  const waUrl = buildWhatsAppUrl(
    site.kontak.whatsappNumber,
    site.kontak.whatsappDefaultMessage
  );

  const uploadedHeroImages = site.heroImages.filter(
    (img) => Boolean(img.imageUrl && img.imageUrl.trim().length > 0)
  );

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-surface pt-16 sm:pt-24 lg:pt-28",
        uploadedHeroImages.length > 0
          ? "pb-24 lg:pb-32"
          : "pb-20 sm:pb-28 lg:pb-32"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bagian Tipografi Utama */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-9">
            <SectionLabel>{`Event Organizer — ${site.namaPerusahaan}`}</SectionLabel>

            <h1 className="mt-6 font-heading text-[clamp(3rem,6.5vw,6.5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-ink">
              {site.heroHeadingLine1}{" "}
              <span className="relative inline-block text-accent">
                <span>{site.heroHeadingAccent}</span>
                {/* Goresan kuas emas halus di bawah kalimat sorotan */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 18"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3 sm:h-4"
                >
                  <path
                    d="M3 13.5C86 4.5 224 2.5 357 10.5"
                    stroke="url(#hero-gold-stroke)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="hero-gold-stroke"
                      x1="0"
                      y1="0"
                      x2="360"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#C6A15B" stopOpacity="0.35" />
                      <stop offset="0.3" stopColor="#C6A15B" />
                      <stop offset="0.65" stopColor="#E4C684" />
                      <stop offset="1" stopColor="#C6A15B" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3 lg:pb-2">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {site.heroSubtitle}
            </p>
          </Reveal>
        </div>

        {/* Baris Aksi + Catatan Singkat */}
        <Reveal
          delay={0.15}
          className="relative mt-11 flex flex-col items-start justify-between gap-6 border-t border-gold/30 pt-8 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button href={waUrl} external variant="accent" size="lg">
              <span>Konsultasi via WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Button>

            <Button href="/katalog" variant="outline" size="lg">
              <span>Lihat Katalog Paket</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Button>
          </div>

          <p className="text-xs font-medium tracking-wide text-muted uppercase">
            Wellness • Corporate • Seminar • Festival &amp; Bazar
          </p>
        </Reveal>

        {/* Kolase Foto Hero: otomatis muncul hanya untuk foto asli yang sudah diunggah */}
        {uploadedHeroImages.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-12 lg:mt-16 lg:gap-5">
            {uploadedHeroImages.map((img, index) => {
              const total = uploadedHeroImages.length;
              const colSpan =
                total === 1
                  ? "sm:col-span-12"
                  : total === 2
                    ? index === 0
                      ? "sm:col-span-7"
                      : "sm:col-span-5"
                    : total === 3
                      ? "sm:col-span-4"
                      : index === 0
                        ? "sm:col-span-7"
                        : index === 1
                          ? "sm:col-span-5"
                          : index === 2
                            ? "sm:col-span-4"
                            : "sm:col-span-8";

              const ratio =
                total === 1
                  ? "21/9"
                  : total === 4 && index === 3
                    ? "16/9"
                    : index === 0
                      ? "16/9"
                      : "4/3";

              return (
                <Reveal
                  key={img.id}
                  delay={0.18 + index * 0.06}
                  className={colSpan}
                >
                  <Placeholder
                    ratio={ratio}
                    label={img.label}
                    sublabel={img.sublabel}
                    tone={img.tone}
                    src={img.imageUrl}
                    className={
                      total === 4 && index === 1
                        ? "sm:h-full"
                        : total === 4 && index === 3
                          ? "sm:aspect-[21/9]"
                          : undefined
                    }
                  />
                </Reveal>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
