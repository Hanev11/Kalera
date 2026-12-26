"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import QRCode from "qrcode";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Loader2,
  MapPin,
  MessageCircle,
  Printer,
  ShieldCheck,
  Ticket,
  Upload,
  UserCheck,
} from "lucide-react";
import type { CmsSiteSettings, EventRegistration } from "@/lib/cms-types";
import { buildWhatsAppUrl, cn, formatRupiah } from "@/lib/utils";

interface TicketViewProps {
  initialRegistration: EventRegistration;
  site: CmsSiteSettings;
  paymentInstructions: string;
  isAdmin: boolean;
}

/**
 * Tampilan E-Ticket digital dengan QR Code, fitur Upload Bukti Pembayaran langsung,
 * cadangan konfirmasi WhatsApp, dan Panel Cepat Panitia untuk admin yang login.
 */
export function TicketView({
  initialRegistration,
  site,
  paymentInstructions,
  isAdmin,
}: TicketViewProps) {
  const [reg, setReg] = useState<EventRegistration>(initialRegistration);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const [adminMessage, setAdminMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // State Upload Bukti Pembayaran
  const proofInputRef = useRef<HTMLInputElement>(null);
  const [senderNote, setSenderNote] = useState(initialRegistration.paymentNote || "");
  const [uploadingProof, setUploadingProof] = useState(false);
  const [proofFeedback, setProofFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const ticketUrl = `${window.location.origin}/tiket/${reg.ticketCode}`;
    QRCode.toDataURL(ticketUrl, {
      width: 360,
      margin: 2,
      color: {
        dark: "#064E3B",
        light: "#FFFFFF",
      },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [reg.ticketCode]);

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `eticket-${reg.ticketCode}.png`;
    link.click();
  };

  const handleProofFileSelected = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingProof(true);
    setProofFeedback(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("senderNote", senderNote);

      const response = await fetch(
        `/api/registrations/${reg.ticketCode}/proof`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = (await response.json()) as {
        registration?: EventRegistration;
        error?: string;
      };

      if (!response.ok || !result.registration) {
        throw new Error(result.error || "Gagal mengunggah bukti pembayaran.");
      }

      setReg(result.registration);
      setProofFeedback({
        type: "success",
        text: "Bukti pembayaran berhasil diunggah! Admin akan segera memverifikasi tiket Anda.",
      });
    } catch (err) {
      setProofFeedback({
        type: "error",
        text:
          err instanceof Error ? err.message : "Terjadi kesalahan saat upload.",
      });
    } finally {
      setUploadingProof(false);
      if (proofInputRef.current) {
        proofInputRef.current.value = "";
      }
    }
  };

  const handleAdminAction = async (
    payload:
      | {
          paymentStatus: "lunas" | "menunggu_bayar" | "ditolak" | "dibatalkan";
          paymentNote?: string;
        }
      | { action: "checkin" | "undo_checkin"; forceCheckIn?: boolean }
  ) => {
    setBusy(true);
    setAdminMessage(null);
    try {
      const response = await fetch(`/api/registrations/${reg.ticketCode}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        registration?: EventRegistration;
        error?: string;
      };
      if (!response.ok || !result.registration) {
        throw new Error(result.error || "Gagal memperbarui status tiket.");
      }
      setReg(result.registration);
      setAdminMessage({
        type: "success",
        text: "Status tiket berhasil diperbarui.",
      });
    } catch (err) {
      setAdminMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setBusy(false);
    }
  };

  const waConfirmMessage = [
    `Halo Tim ${site.namaPerusahaan}, saya ingin mengonfirmasi pembayaran tiket:`,
    "",
    `• Kode Tiket: ${reg.ticketCode}`,
    `• Event: ${reg.eventJudul}`,
    `• Nama: ${reg.namaPeserta}`,
    `• Paket: ${reg.packageNama} (×${reg.jumlahTiket})`,
    ...(reg.selectedPositions && reg.selectedPositions.length > 0
      ? [`• Posisi: ${reg.selectedPositions.join(", ")}`]
      : []),
    `• Total: ${formatRupiah(reg.totalHarga)}`,
    reg.paymentProofUrl
      ? "• Status: Bukti bayar sudah saya unggah di halaman E-Ticket."
      : "• Berikut saya lampirkan bukti transfer.",
  ].join("\n");

  const waConfirmUrl = buildWhatsAppUrl(
    site.kontak.whatsappNumber,
    waConfirmMessage
  );

  const statusConfig =
    reg.paymentStatus === "dibatalkan"
      ? {
          badge: "Dibatalkan",
          classes: "border-red-200 bg-red-50 text-red-700",
        }
      : reg.paymentStatus === "ditolak"
        ? {
            badge: "Bukti Bayar Perlu Diunggah Ulang",
            classes: "border-red-200 bg-red-50 text-red-700",
          }
        : reg.checkedIn
          ? {
              badge: "Sudah Check-in",
              classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
            }
          : reg.paymentStatus === "lunas"
            ? {
                badge: "Tiket Aktif — Lunas",
                classes: "border-accent bg-accent text-surface",
              }
            : reg.paymentStatus === "menunggu_verifikasi"
              ? {
                  badge: "Bukti Terkirim — Menunggu Verifikasi",
                  classes: "border-amber-200 bg-amber-50 text-amber-900",
                }
              : {
                  badge: "Menunggu Pembayaran",
                  classes: "border-gold/60 bg-gold-soft text-gold-dark",
                };

  const showPaymentSection =
    reg.totalHarga > 0 &&
    reg.paymentStatus !== "lunas" &&
    reg.paymentStatus !== "dibatalkan";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href={`/event/${reg.eventSlug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          <span>Kembali ke Halaman Event</span>
        </Link>

        {isAdmin ? (
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold-soft/70 px-3.5 py-1.5 font-heading text-xs font-semibold text-accent"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Buka Panel Admin</span>
          </Link>
        ) : null}
      </div>

      {/* PANEL CEPAT PANITIA */}
      {isAdmin ? (
        <div className="mb-6 rounded-2xl border border-gold/60 bg-gradient-to-r from-[#065F46] to-[#044735] p-5 text-surface print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>Mode Panitia Aktif (Scan Check-in)</span>
              </p>
              <p className="mt-1 text-sm text-surface/85">
                Verifikasi pembayaran atau lakukan check-in peserta{" "}
                <strong>{reg.namaPeserta}</strong> langsung dari halaman ini.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {reg.paymentStatus !== "lunas" &&
              reg.paymentStatus !== "dibatalkan" ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleAdminAction({ paymentStatus: "lunas" })}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-4 py-2 font-heading text-xs font-bold text-ink hover:bg-[#D5B26E] disabled:opacity-50"
                >
                  {busy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  <span>Setujui &amp; Lunas</span>
                </button>
              ) : null}

              {!reg.checkedIn && reg.paymentStatus !== "dibatalkan" ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    handleAdminAction({ action: "checkin", forceCheckIn: true })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 font-heading text-xs font-bold text-accent hover:bg-surface disabled:opacity-50"
                >
                  {busy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <UserCheck className="h-3.5 w-3.5" />
                  )}
                  <span>Check-in Sekarang</span>
                </button>
              ) : reg.checkedIn ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleAdminAction({ action: "undo_checkin" })}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-surface/30 px-3.5 py-2 text-xs font-semibold text-surface hover:bg-white/10 disabled:opacity-50"
                >
                  <span>Batalkan Check-in</span>
                </button>
              ) : null}
            </div>
          </div>

          {adminMessage ? (
            <p
              className={cn(
                "mt-3 rounded-xl px-3 py-2 text-xs font-semibold",
                adminMessage.type === "success"
                  ? "bg-white/15 text-surface"
                  : "bg-red-500/20 text-red-100"
              )}
            >
              {adminMessage.text}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* KARTU E-TICKET UTAMA */}
      <div className="overflow-hidden rounded-3xl border border-gold/45 bg-white">
        <div className="relative bg-gradient-to-br from-[#065F46] via-[#054E3A] to-[#043729] px-6 py-7 text-surface sm:px-8">
          <div
            aria-hidden="true"
            className="gold-hairline pointer-events-none absolute top-0 right-8 left-8 h-[2px]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-heading text-xs font-bold tracking-[0.18em] text-gold uppercase">
              <Ticket className="h-4 w-4" strokeWidth={2} />
              <span>E-Ticket • {site.namaPerusahaan}</span>
            </span>

            <span
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold",
                statusConfig.classes
              )}
            >
              {statusConfig.badge}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-surface sm:text-3xl">
            {reg.eventJudul}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-surface/85 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold" />
              {reg.eventTanggal}
            </span>
            {reg.eventWaktu ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" />
                {reg.eventWaktu}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              {reg.eventLokasi}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 sm:grid-cols-12 sm:p-8">
          <div className="space-y-5 sm:col-span-7">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                Kode Tiket
              </p>
              <p className="mt-1 font-heading text-2xl font-extrabold tracking-wider text-accent">
                {reg.ticketCode}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-ink/10 pt-4 text-sm">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                  Nama Peserta
                </p>
                <p className="mt-1 font-semibold text-ink">{reg.namaPeserta}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                  WhatsApp
                </p>
                <p className="mt-1 font-medium text-ink">{reg.whatsapp}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                  Paket Dipilih
                </p>
                <p className="mt-1 font-semibold text-ink">{reg.packageNama}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                  Jumlah &amp; Total
                </p>
                <p className="mt-1 font-bold text-accent">
                  {reg.jumlahTiket} Tiket • {formatRupiah(reg.totalHarga)}
                </p>
              </div>
            </div>

            {reg.selectedPositions && reg.selectedPositions.length > 0 ? (
              <div className="flex items-center justify-between rounded-xl border border-gold/45 bg-gold-soft/50 px-4 py-3">
                <span className="text-xs font-semibold tracking-wider text-gold-dark uppercase">
                  Posisi Terpilih
                </span>
                <span className="font-mono text-base font-extrabold text-accent">
                  {reg.selectedPositions.join(", ")}
                </span>
              </div>
            ) : null}

            {reg.catatan ? (
              <div className="rounded-xl border border-ink/10 bg-surface p-3.5 text-xs">
                <p className="font-semibold text-muted uppercase">Catatan</p>
                <p className="mt-1 text-ink">{reg.catatan}</p>
              </div>
            ) : null}

            {reg.checkedIn && reg.checkedInAt ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <p className="font-bold">Peserta telah Check-in</p>
                <p className="mt-0.5">
                  Waktu masuk:{" "}
                  {new Date(reg.checkedInAt).toLocaleString("id-ID", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gold/60 bg-surface p-5 text-center sm:col-span-5">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt={`QR Code Check-in ${reg.ticketCode}`}
                className="h-48 w-48 rounded-xl border border-ink/10 bg-white p-2"
              />
            ) : (
              <div className="flex h-48 w-48 items-center justify-center rounded-xl border border-ink/10 bg-white">
                <Loader2 className="h-6 w-6 animate-spin text-accent" />
              </div>
            )}

            <p className="mt-3 font-heading text-xs font-bold tracking-wider text-ink uppercase">
              Tunjukkan QR saat absensi datang
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              QR Code ini dapat dipindai langsung menggunakan alat QR scanner di
              meja registrasi.
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handleDownloadQr}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3.5 py-2 font-heading text-xs font-semibold text-surface hover:bg-accent-dark"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh QR</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 font-heading text-xs font-semibold text-ink hover:border-gold"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Cetak</span>
              </button>
            </div>
          </div>
        </div>

        {/* BAGIAN PEMBAYARAN & UPLOAD BUKTI BAYAR */}
        {showPaymentSection ? (
          <div className="border-t border-gold/35 bg-gold-soft/40 px-6 py-6 sm:px-8 print:hidden">
            <h2 className="font-heading text-lg font-bold text-ink">
              Konfirmasi &amp; Upload Bukti Pembayaran
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
              {paymentInstructions}
            </p>

            {reg.paymentStatus === "ditolak" ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <div>
                  <p className="font-bold">Bukti pembayaran sebelumnya ditolak</p>
                  <p className="mt-0.5">
                    {reg.paymentNote ||
                      "Mohon unggah ulang foto/screenshot bukti transfer yang jelas."}
                  </p>
                </div>
              </div>
            ) : null}

            {reg.paymentProofUrl ? (
              <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-4 sm:flex-row sm:items-center">
                <a
                  href={reg.paymentProofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-ink/15 bg-surface"
                >
                  <Image
                    src={reg.paymentProofUrl}
                    alt="Bukti pembayaran"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </a>
                <div className="flex-1 text-xs sm:text-sm">
                  <p className="inline-flex items-center gap-1.5 font-heading font-bold text-accent">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Bukti Pembayaran Telah Diunggah</span>
                  </p>
                  <p className="mt-1 text-muted">
                    Tim admin {site.namaPerusahaan} sedang memverifikasi bukti
                    transfer Anda. Status tiket di halaman ini akan otomatis
                    berubah menjadi <strong>Lunas</strong> setelah disetujui.
                  </p>
                  {reg.paymentNote ? (
                    <p className="mt-1 text-xs font-medium text-ink">
                      Info pengirim: {reg.paymentNote}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}

            {/* Form Upload Bukti Transfer */}
            <div className="mt-5 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
                <div className="sm:col-span-7">
                  <label
                    htmlFor="proof-sender"
                    className="block text-[11px] font-semibold tracking-wide text-ink uppercase"
                  >
                    Nama Pengirim / Bank (Opsional)
                  </label>
                  <input
                    id="proof-sender"
                    type="text"
                    value={senderNote}
                    onChange={(e) => setSenderNote(e.target.value)}
                    placeholder="Contoh: BCA a.n. Rina Putri"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-5">
                  <input
                    ref={proofInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleProofFileSelected}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploadingProof}
                    onClick={() => proofInputRef.current?.click()}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-heading text-xs font-semibold text-surface transition-colors hover:bg-accent-dark disabled:opacity-50 sm:text-sm"
                  >
                    {uploadingProof ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Mengunggah...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" strokeWidth={2} />
                        <span>
                          {reg.paymentProofUrl
                            ? "Ganti Bukti Bayar"
                            : "Upload Bukti Bayar"}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {proofFeedback ? (
                <p
                  role="status"
                  className={cn(
                    "mt-3 text-xs font-semibold",
                    proofFeedback.type === "success"
                      ? "text-emerald-700"
                      : "text-red-600"
                  )}
                >
                  {proofFeedback.text}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-3.5 text-xs text-muted">
                <span>Atau ingin konfirmasi langsung ke admin?</span>
                <a
                  href={waConfirmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-heading font-semibold text-accent hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Hubungi Admin via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
