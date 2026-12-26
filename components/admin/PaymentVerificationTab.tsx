"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Receipt,
  RefreshCw,
  X,
  XCircle,
} from "lucide-react";
import type { EventRegistration } from "@/lib/cms-types";
import { buildWhatsAppUrl, cn, formatRupiah } from "@/lib/utils";

interface PaymentVerificationTabProps {
  registrations: EventRegistration[];
  loading: boolean;
  onRefresh: () => Promise<void>;
}

/**
 * Antrean khusus Verifikasi Bukti Pembayaran peserta di /admin.
 * Menampilkan foto bukti transfer yang diunggah peserta beserta tombol Setujui / Tolak.
 */
export function PaymentVerificationTab({
  registrations,
  loading,
  onRefresh,
}: PaymentVerificationTabProps) {
  const [filter, setFilter] = useState<
    "menunggu_verifikasi" | "menunggu_bayar" | "ditolak" | "lunas"
  >("menunggu_verifikasi");
  const [busyCode, setBusyCode] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const counts = useMemo(
    () => ({
      menunggu_verifikasi: registrations.filter(
        (r) => r.paymentStatus === "menunggu_verifikasi"
      ).length,
      menunggu_bayar: registrations.filter(
        (r) => r.paymentStatus === "menunggu_bayar"
      ).length,
      ditolak: registrations.filter((r) => r.paymentStatus === "ditolak")
        .length,
      lunas: registrations.filter((r) => r.paymentStatus === "lunas").length,
    }),
    [registrations]
  );

  const filtered = useMemo(
    () => registrations.filter((r) => r.paymentStatus === filter),
    [registrations, filter]
  );

  const handleApprove = async (code: string) => {
    setBusyCode(code);
    try {
      await fetch(`/api/registrations/${code}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus: "lunas" }),
      });
      await onRefresh();
    } finally {
      setBusyCode(null);
    }
  };

  const handleReject = async (code: string) => {
    const reason = window.prompt(
      "Masukkan alasan penolakan (akan tampil di halaman E-Ticket peserta):",
      "Foto bukti transfer kurang jelas atau nominal belum sesuai. Mohon unggah ulang."
    );
    if (reason === null) return;

    setBusyCode(code);
    try {
      await fetch(`/api/registrations/${code}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentStatus: "ditolak",
          paymentNote: reason,
        }),
      });
      await onRefresh();
    } finally {
      setBusyCode(null);
    }
  };

  const filterTabs: Array<{
    id: "menunggu_verifikasi" | "menunggu_bayar" | "ditolak" | "lunas";
    label: string;
    count: number;
  }> = [
    {
      id: "menunggu_verifikasi",
      label: "Perlu Verifikasi Bukti",
      count: counts.menunggu_verifikasi,
    },
    {
      id: "menunggu_bayar",
      label: "Belum Upload Bukti",
      count: counts.menunggu_bayar,
    },
    { id: "ditolak", label: "Ditolak", count: counts.ditolak },
    { id: "lunas", label: "Lunas", count: counts.lunas },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-ink/10 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 font-heading text-xl font-bold text-ink">
              <Receipt className="h-5 w-5 text-accent" />
              <span>Verifikasi Bukti Pembayaran</span>
            </h2>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Tinjau foto/screenshot bukti transfer yang diunggah peserta di
              halaman E-Ticket, lalu setujui agar QR Code aktif untuk absensi.
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-2 text-xs font-semibold text-ink hover:border-gold"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
            <span>Muat Ulang</span>
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-heading text-xs font-semibold transition-colors",
                filter === tab.id
                  ? "border-accent bg-accent text-surface"
                  : "border-ink/15 bg-surface text-ink hover:border-gold"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px]",
                  filter === tab.id
                    ? "bg-white/20 text-surface"
                    : "bg-white text-muted"
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-ink/10 bg-white p-10 text-center">
          <p className="font-heading text-base font-bold text-ink">
            Tidak ada data pada status ini.
          </p>
          <p className="mt-1 text-sm text-muted">
            Saat peserta mengunggah bukti transfer di halaman E-Ticket, fotonya
            akan otomatis masuk ke tab &ldquo;Perlu Verifikasi Bukti&rdquo;.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((reg) => {
            const isBusy = busyCode === reg.ticketCode;
            const waGuestUrl = buildWhatsAppUrl(
              reg.whatsapp,
              `Halo Kak ${reg.namaPeserta}, kami dari tim Kalera Production terkait tiket ${reg.ticketCode} (${reg.eventJudul}).`
            );

            return (
              <article
                key={reg.id}
                className="grid grid-cols-1 gap-5 rounded-2xl border border-ink/10 bg-white p-5 sm:p-6 md:grid-cols-12 md:items-center"
              >
                {/* Thumbnail Bukti Transfer */}
                <div className="md:col-span-3">
                  {reg.paymentProofUrl ? (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          url: reg.paymentProofUrl!,
                          title: `Bukti Bayar ${reg.ticketCode} — ${reg.namaPeserta}`,
                        })
                      }
                      className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-gold/40 bg-surface"
                    >
                      <Image
                        src={reg.paymentProofUrl}
                        alt={`Bukti transfer ${reg.namaPeserta}`}
                        fill
                        sizes="240px"
                        className="object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                      <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-semibold text-white">
                        <ExternalLink className="h-3 w-3" />
                        Perbesar
                      </span>
                    </button>
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border border-dashed border-ink/20 bg-surface p-3 text-center text-xs text-muted">
                      <Receipt className="mb-1.5 h-5 w-5 opacity-50" />
                      <span>Belum upload bukti</span>
                    </div>
                  )}
                </div>

                {/* Info Peserta */}
                <div className="space-y-1.5 md:col-span-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-accent">
                      {reg.ticketCode}
                    </span>
                    <span className="text-xs text-muted">•</span>
                    <span className="text-xs font-medium text-muted">
                      {reg.eventJudul}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-ink">
                    {reg.namaPeserta}
                  </h3>

                  <p className="text-xs text-muted">
                    WA: <strong className="text-ink">{reg.whatsapp}</strong> •{" "}
                    Paket: <strong className="text-ink">{reg.packageNama}</strong>{" "}
                    (×{reg.jumlahTiket})
                    {reg.selectedPositions &&
                    reg.selectedPositions.length > 0 ? (
                      <>
                        {" "}
                        • Posisi:{" "}
                        <strong className="font-mono text-accent">
                          {reg.selectedPositions.join(", ")}
                        </strong>
                      </>
                    ) : null}
                  </p>

                  <p className="font-heading text-base font-extrabold text-accent">
                    Total: {formatRupiah(reg.totalHarga)}
                  </p>

                  {reg.paymentNote ? (
                    <p className="rounded-lg bg-surface px-3 py-1.5 text-xs text-ink">
                      Catatan: {reg.paymentNote}
                    </p>
                  ) : null}
                </div>

                {/* Tombol Aksi */}
                <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
                  {reg.paymentStatus !== "lunas" ? (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleApprove(reg.ticketCode)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-heading text-xs font-semibold text-surface hover:bg-accent-dark disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Setujui &amp; Lunas</span>
                    </button>
                  ) : null}

                  {reg.paymentStatus === "menunggu_verifikasi" ? (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleReject(reg.ticketCode)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-2 font-heading text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Tolak</span>
                    </button>
                  ) : null}

                  <a
                    href={waGuestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-gold"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-accent" />
                    <span>Chat WA</span>
                  </a>

                  <Link
                    href={`/tiket/${reg.ticketCode}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-surface px-3 py-2 text-xs font-semibold text-ink hover:border-gold"
                  >
                    <span>Tiket</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Lightbox Perbesar Bukti Transfer */}
      {previewImage ? (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="font-heading text-sm font-bold text-ink">
                {previewImage.title}
              </p>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                aria-label="Tutup pratinjau"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-ink/15 text-ink hover:border-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative h-[70vh] w-full overflow-hidden rounded-xl bg-surface">
              <Image
                src={previewImage.url}
                alt={previewImage.title}
                fill
                sizes="800px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
