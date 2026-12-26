import { Quote } from "lucide-react";
import type { TestimonialItem } from "@/data/testimonials";
import { Card } from "@/components/ui/Card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface TestimonialsProps {
  testimonials: TestimonialItem[];
}

/**
 * Section Testimoni — dapat dikelola dan diganti dari panel /admin.
 */
export function Testimonials({ testimonials }: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  const hasPlaceholder = testimonials.some((item) => item.isPlaceholder);

  return (
    <section className="border-t border-ink/10 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <SectionLabel>Testimoni Klien</SectionLabel>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              Catatan kolaborasi dari klien yang pernah bekerja bersama kami.
            </h2>
          </Reveal>

          {hasPlaceholder ? (
            <Reveal delay={0.1}>
              <p className="rounded-full border border-ink/15 bg-surface px-4 py-1.5 text-xs font-medium text-muted">
                Slot Placeholder — Dapat Diganti di /admin
              </p>
            </Reveal>
          ) : null}
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <Card className="flex h-full flex-col justify-between bg-surface/50">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote className="h-5 w-5 text-gold" strokeWidth={1.75} />
                    <span className="text-[11px] font-medium text-muted">
                      {item.acara}
                    </span>
                  </div>

                  <blockquote className="mt-5 text-sm leading-relaxed text-ink/85">
                    &ldquo;{item.kutipan}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 border-t border-ink/10 pt-4">
                  <p className="font-heading text-sm font-bold text-ink">
                    {item.nama}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{item.jabatan}</p>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
