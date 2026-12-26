import {
  ClipboardCheck,
  Presentation,
  Sliders,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
import type { ServiceIconKey, ServiceItem } from "@/data/services";
import { Card } from "@/components/ui/Card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

function renderServiceIcon(icon: ServiceIconKey) {
  const props = {
    className:
      "h-5 w-5 text-accent transition-colors duration-200 group-hover:text-gold-dark",
    strokeWidth: 1.75,
  };

  switch (icon) {
    case "Users":
      return <Users {...props} />;
    case "Presentation":
      return <Presentation {...props} />;
    case "Store":
      return <Store {...props} />;
    case "Sparkles":
      return <Sparkles {...props} />;
    case "Sliders":
      return <Sliders {...props} />;
    case "ClipboardCheck":
      return <ClipboardCheck {...props} />;
  }
}

interface ServicesProps {
  services: ServiceItem[];
}

/**
 * Section Layanan — Grid 6 kartu dengan ikon lucide-react dan border tipis.
 */
export function Services({ services }: ServicesProps) {
  return (
    <section
      id="layanan"
      className="border-y border-ink/10 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel>Layanan Kami</SectionLabel>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              Cakupan layanan yang rapi dari konsep hingga panggung.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Pilih paket pengelolaan menyeluruh atau dukungan produksi spesifik
              sesuai skala dan tujuan acara Anda.
            </p>
          </Reveal>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <Card className="group flex h-full flex-col justify-between bg-surface/50 hover:bg-white">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/35 bg-white transition-colors duration-200 group-hover:border-gold group-hover:bg-gold-soft/50">
                      {renderServiceIcon(service.icon)}
                    </span>
                    <span className="font-heading text-xs font-semibold tracking-widest text-gold-dark">
                      {service.nomor}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-ink">
                    {service.judul}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.deskripsi}
                  </p>
                </div>

                <div className="mt-6 h-[1.5px] w-full bg-ink/8 transition-colors duration-200 group-hover:bg-gradient-to-r group-hover:from-gold group-hover:via-[#E4C684] group-hover:to-transparent" />
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
