"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { CmsStatItem } from "@/lib/cms-types";
import { Reveal } from "@/components/ui/Reveal";

interface AnimatedNumberProps {
  target: number;
  suffix?: string;
}

function AnimatedNumber({ target, suffix = "" }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const duration = target > 20 ? 1100 : 650;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

interface StatsProps {
  statistik: CmsStatItem[];
}

/**
 * Statistik jujur dengan animasi count-up yang dapat diperbarui dari /admin.
 */
export function Stats({ statistik }: StatsProps) {
  return (
    <section
      aria-label="Ringkasan pencapaian"
      className="border-y border-ink/10 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/10">
          {statistik.map((item, index) => (
            <Reveal
              key={`${item.label}-${index}`}
              delay={index * 0.08}
              className="md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <p className="font-heading text-5xl font-extrabold tracking-[-0.04em] text-accent sm:text-6xl">
                <AnimatedNumber target={item.nilai} suffix={item.suffix} />
              </p>
              <span
                aria-hidden="true"
                className="mt-3 block h-[2px] w-10 rounded-full bg-gradient-to-r from-gold to-gold/25"
              />
              <p className="mt-3 font-heading text-base font-bold text-ink">
                {item.label}
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {item.keterangan}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
