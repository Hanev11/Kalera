import { siteConfig } from "@/data/site";
import { Card } from "@/components/ui/Card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Section Kenapa Kalera Production — 6 poin nilai kerja yang konkret dan jujur.
 */
export function WhyUs({ companyShortName = "Kalera" }: { companyShortName?: string }) {
  return (
    <section className="border-y border-ink/10 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel>{`Kenapa ${companyShortName}`}</SectionLabel>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              Keunggulan bekerja bersama tim yang gesit dan terukur.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Enam prinsip kerja yang selalu kami pegang dalam setiap kolaborasi
              agar acara berjalan tenang dan terkendali.
            </p>
          </Reveal>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.kenapaKami.map((poin) => (
            <StaggerItem key={poin.nomor} className="h-full">
              <Card className="h-full bg-surface/40 hover:bg-white">
                <span className="inline-flex items-center gap-2 font-heading text-xs font-bold tracking-[0.18em] text-gold-dark">
                  <span>{poin.nomor}</span>
                  <span aria-hidden="true" className="h-[1.5px] w-5 bg-gold/60" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-ink sm:text-xl">
                  {poin.judul}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {poin.deskripsi}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
