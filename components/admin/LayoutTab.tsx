"use client";

import { ArrowDown, ArrowUp, Eye, EyeOff, RotateCcw } from "lucide-react";
import type { HomeSectionConfig } from "@/lib/cms-types";
import { cn } from "@/lib/utils";

interface LayoutTabProps {
  layout: HomeSectionConfig[];
  onChange: (nextLayout: HomeSectionConfig[]) => void;
  onResetDefault: () => void;
}

/**
 * Pengaturan tampilan & urutan section di Landing Page (Beranda).
 */
export function LayoutTab({
  layout,
  onChange,
  onResetDefault,
}: LayoutTabProps) {
  const toggleSection = (index: number) => {
    onChange(
      layout.map((section, idx) =>
        idx === index ? { ...section, enabled: !section.enabled } : section
      )
    );
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= layout.length) return;
    const next = [...layout];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  const activeCount = layout.filter((s) => s.enabled).length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-ink/10 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              Pengaturan Layout Landing Page
            </h2>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Atur section mana saja yang tampil di Beranda (
              <strong className="text-ink">
                {activeCount} dari {layout.length} aktif
              </strong>
              ) dan geser panah atas/bawah untuk mengubah urutannya. Jangan lupa
              klik <strong>Simpan Perubahan</strong> di kanan atas.
            </p>
          </div>

          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/15 bg-surface px-3.5 py-2 font-heading text-xs font-semibold text-ink transition-colors hover:border-gold"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Reset Urutan Default</span>
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-ink/10 bg-white p-4 sm:p-6">
        <div className="space-y-2.5">
          {layout.map((section, idx) => (
            <div
              key={section.id}
              className={cn(
                "flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center",
                section.enabled
                  ? "border-ink/10 bg-surface/50"
                  : "border-dashed border-ink/15 bg-surface/20 opacity-65"
              )}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-gold/40 bg-gold-soft/60 font-heading text-xs font-bold text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-ink">
                    {section.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {section.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSection(idx, -1)}
                  aria-label={`Pindahkan ${section.label} ke atas`}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-ink/15 bg-white text-ink hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowUp className="h-4 w-4" strokeWidth={1.8} />
                </button>

                <button
                  type="button"
                  disabled={idx === layout.length - 1}
                  onClick={() => moveSection(idx, 1)}
                  aria-label={`Pindahkan ${section.label} ke bawah`}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-ink/15 bg-white text-ink hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowDown className="h-4 w-4" strokeWidth={1.8} />
                </button>

                <button
                  type="button"
                  onClick={() => toggleSection(idx)}
                  className={cn(
                    "inline-flex min-w-[110px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-1.5 font-heading text-xs font-semibold transition-colors",
                    section.enabled
                      ? "border-accent bg-accent text-surface hover:bg-accent-dark"
                      : "border-ink/20 bg-white text-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {section.enabled ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Tampil</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Disembunyikan</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
