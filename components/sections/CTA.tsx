import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CmsSiteSettings } from "@/lib/cms-types";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface CTAProps {
  site: CmsSiteSettings;
}

/**
 * Section CTA penutup bergaya editorial kontras tinggi.
 */
export function CTA({ site }: CTAProps) {
  const waUrl = buildWhatsAppUrl(
    site.kontak.whatsappNumber,
    site.kontak.whatsappDefaultMessage
  );

  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-[#065F46] via-[#054E3A] to-[#043729] px-6 py-16 text-surface sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            {/* Goresan emas halus di bagian atas & bawah kartu CTA */}
            <div
              aria-hidden="true"
              className="gold-hairline pointer-events-none absolute top-0 right-12 left-12 h-[2px]"
            />
            <div
              aria-hidden="true"
              className="placeholder-pattern-dots-light pointer-events-none absolute inset-0 opacity-55"
            />

            <div className="relative z-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <SectionLabel inverted>Mulai Diskusi</SectionLabel>
                <h2 className="mt-6 font-heading text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-surface sm:text-5xl lg:text-6xl">
                  Punya rencana event dalam waktu dekat? Mari bicarakan.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-surface/80 sm:text-base">
                  Ceritakan gambaran singkat acara Anda—mulai dari corporate
                  gathering, seminar, hingga festival. Tim {site.namaPerusahaan}{" "}
                  siap membantu menyusun rencana awal tanpa komitmen awal.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                <Button
                  href={waUrl}
                  external
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto lg:w-full"
                >
                  <span>Chat WhatsApp Sekarang</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Button>

                <Button
                  href="/kontak"
                  variant="outline"
                  size="lg"
                  className="w-full border-gold/40 text-surface hover:border-gold hover:bg-white/10 hover:text-surface sm:w-auto lg:w-full"
                >
                  <span>Isi Form Kontak</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
