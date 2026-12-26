"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type PlaceholderRatio = "16/9" | "4/3" | "3/2" | "4/5" | "1/1" | "21/9";
export type PlaceholderTone = "accent" | "ink" | "sand";

export interface PlaceholderProps {
  ratio?: PlaceholderRatio;
  label: string;
  tone?: PlaceholderTone;
  sublabel?: string;
  src?: string;
  interactive?: boolean;
  className?: string;
}

const ratioClassMap: Record<PlaceholderRatio, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "21/9": "aspect-[21/9]",
};

const toneStyleMap: Record<
  PlaceholderTone,
  {
    bg: string;
    border: string;
    pattern: string;
    iconWrap: string;
    label: string;
    sublabel: string;
    corner: string;
  }
> = {
  accent: {
    bg: "bg-gradient-to-br from-[#ECF6F2] via-[#DCF0E8] to-[#CBE6DC]",
    border: "border-accent/25",
    pattern: "placeholder-pattern-dots",
    iconWrap: "bg-white/85 text-accent ring-1 ring-gold/45",
    label: "text-ink",
    sublabel: "text-accent/80",
    corner: "border-gold/45",
  },
  ink: {
    bg: "bg-gradient-to-br from-[#0B3B2E] via-[#072B21] to-[#051F18]",
    border: "border-gold/30",
    pattern: "placeholder-pattern-dots-light",
    iconWrap: "bg-white/10 text-gold ring-1 ring-gold/35",
    label: "text-surface",
    sublabel: "text-surface/70",
    corner: "border-gold/30",
  },
  sand: {
    bg: "bg-gradient-to-br from-[#FAF8F2] via-[#F1EDE2] to-[#E6E0D0]",
    border: "border-gold/35",
    pattern: "placeholder-pattern-dots",
    iconWrap: "bg-white/90 text-accent ring-1 ring-gold/35",
    label: "text-ink",
    sublabel: "text-muted",
    corner: "border-gold/35",
  },
};

/**
 * Komponen visual adaptif:
 * - Jika `src` diisi (hasil upload dari /admin), menampilkan foto asli dengan next/image.
 * - Jika `src` kosong, menampilkan kotak placeholder bernuansa Emerald, Off-White, dan goresan Gold.
 */
export function Placeholder({
  ratio = "16/9",
  label,
  tone = "sand",
  sublabel,
  src,
  interactive = true,
  className,
}: PlaceholderProps) {
  const prefersReducedMotion = useReducedMotion();
  const styles = toneStyleMap[tone];
  const hasImage = Boolean(src && src.trim().length > 0);

  return (
    <div
      role={hasImage ? undefined : "img"}
      aria-label={hasImage ? undefined : label}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border",
        hasImage ? "border-ink/10 bg-sand" : styles.border,
        ratioClassMap[ratio],
        className
      )}
    >
      <motion.div
        whileHover={
          interactive && !prefersReducedMotion ? { scale: 1.03 } : undefined
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative flex h-full w-full flex-col items-center justify-center",
          !hasImage && "p-5 text-center",
          !hasImage && styles.bg
        )}
      >
        {hasImage && src ? (
          <Image
            src={src}
            alt={label}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover"
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 opacity-85",
                styles.pattern
              )}
            />

            {/* Frame tipis bernuansa emas di dalam kotak */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-3 rounded-xl border border-dashed",
                styles.corner
              )}
            />

            {/* Goresan emas halus di sisi atas */}
            <span
              aria-hidden="true"
              className="gold-hairline pointer-events-none absolute top-0 right-10 left-10 h-[2px] opacity-80"
            />

            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute top-4 left-4 text-[10px] font-semibold tracking-[0.14em] uppercase",
                styles.sublabel
              )}
            >
              {ratio}
            </span>

            <div className="relative z-10 flex max-w-[85%] flex-col items-center">
              <span
                className={cn(
                  "mb-3 flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-xs",
                  styles.iconWrap
                )}
              >
                <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
              </span>

              <span
                className={cn(
                  "font-heading text-xs font-semibold tracking-tight sm:text-sm",
                  styles.label
                )}
              >
                {label}
              </span>

              {sublabel ? (
                <span
                  className={cn("mt-1 text-[11px] leading-snug", styles.sublabel)}
                >
                  {sublabel}
                </span>
              ) : null}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
