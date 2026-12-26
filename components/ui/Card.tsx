import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

/**
 * Kartu editorial dengan border tipis dan sorotan emas halus saat hover.
 */
export function Card({ children, className, hoverable = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-ink/10 bg-white p-6 transition-colors duration-200 sm:p-7",
        hoverable && "hover:border-gold/65",
        className
      )}
    >
      {children}
    </div>
  );
}
