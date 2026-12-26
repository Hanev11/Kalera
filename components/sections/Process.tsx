import { siteConfig } from "@/data/site";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Section Alur Kerja — 4 langkah terstruktur dari brief hingga evaluasi.
 */
export function Process() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>Alur Kerja</SectionLabel>
          <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
            Empat tahap sederhana untuk memastikan acara berjalan sesuai rencana.
          </h2>
        </Reveal>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.alurKerja.map((tahap) => (
            <StaggerItem key={tahap.langkah}>
              <div className="flex h-full flex-col border-t-2 border-gold/45 pt-6 transition-colors duration-200 hover:border-accent">
                <span className="font-heading text-3xl font-extrabold tracking-tight text-gold-dark/70">
                  {tahap.langkah}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-ink">
                  {tahap.judul}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {tahap.deskripsi}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
