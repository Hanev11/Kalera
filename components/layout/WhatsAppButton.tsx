"use client";

import { MessageCircle } from "lucide-react";
import type { CmsSiteSettings } from "@/lib/cms-types";
import { buildWhatsAppUrl } from "@/lib/utils";

interface WhatsAppButtonProps {
  site: CmsSiteSettings;
}

/**
 * Tombol WhatsApp melayang di pojok kanan bawah untuk konsultasi cepat.
 */
export function WhatsAppButton({ site }: WhatsAppButtonProps) {
  const waUrl = buildWhatsAppUrl(
    site.kontak.whatsappNumber,
    site.kontak.whatsappDefaultMessage
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Konsultasi event melalui WhatsApp ${site.namaPerusahaan}`}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-accent px-4 py-3 font-heading text-xs font-semibold tracking-tight text-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:right-6 sm:bottom-6 sm:px-5 sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
      <span className="hidden sm:inline">WhatsApp Kami</span>
    </a>
  );
}
