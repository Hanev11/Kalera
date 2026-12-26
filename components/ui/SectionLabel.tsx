import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: string;
  className?: string;
  inverted?: boolean;
}

/**
 * Label section editorial huruf kapital kecil dengan goresan garis emas.
 */
export function SectionLabel({
  children,
  className,
  inverted = false,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase",
        inverted ? "text-gold" : "text-accent",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-[2px] w-8 shrink-0 rounded-full bg-gradient-to-r from-gold via-[#E0C17E] to-gold/50"
      />
      <span>{children}</span>
    </div>
  );
}
