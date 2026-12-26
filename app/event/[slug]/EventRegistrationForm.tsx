"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Loader2,
  MapPin,
  QrCode,
  Ticket,
  Users,
} from "lucide-react";
import type { CmsSeatRow, CmsTicketPackage } from "@/lib/cms-types";
import { cn, formatRupiah } from "@/lib/utils";
import { SeatMapPicker } from "./SeatMapPicker";

interface EventRegistrationFormProps {
  eventSlug: string;
  eventJudul: string;
  packages: CmsTicketPackage[];
  soldByPackage: Record<string, number>;
  isClosed: boolean;
  seatMapEnabled: boolean;
  seatMapFrontLabel: string;
  seatMapUnitLabel: string;
  seatMapRows: CmsSeatRow[];
  initialOccupiedPositions: string[];
}

/**
 * Form registrasi peserta dengan pemilihan paket, denah pilih posisi visual (opsional),
 * dan pembuatan QR E-Ticket otomatis.
 */
export function EventRegistrationForm({
  eventSlug,
  eventJudul,
  packages,
  soldByPackage,
  isClosed,
  seatMapEnabled,
  seatMapFrontLabel,
  seatMapUnitLabel,
  seatMapRows,
  initialOccupiedPositions,
}: EventRegistrationFormProps) {
  const router = useRouter();

  const firstAvailablePkg =
    packages.find((pkg) => {
      if (pkg.kuota <= 0) return true;
      return (soldByPackage[pkg.id] || 0) < pkg.kuota;
    }) ?? packages[0];

  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    firstAvailablePkg?.id ?? ""
  );
  const [jumlahTiket, setJumlahTiket] = useState(1);
  const [occupiedPositions, setOccupiedPositions] = useState<string[]>(
    initialOccupiedPositions
  );
  const [selectedPositions, setSelectedPositions] = useState<string[]>([]);

  const [namaPeserta, setNamaPeserta] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [catatan, setCatatan] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedPackage = packages.find((p) => p.id === selectedPackageId);
  const totalHarga = selectedPackage ? selectedPackage.harga * jumlahTiket : 0;
  const hasActiveSeatMap = seatMapEnabled && seatMapRows.length > 0;
  const slotsPerTicket = Math.max(1, selectedPackage?.posisiPerTiket || 1);
  const requiredPositions = hasActiveSeatMap ? jumlahTiket * slotsPerTicket : 0;

  const handleSelectPackage = (pkgId: string) => {
    setSelectedPackageId(pkgId);
    setSelectedPositions([]);
    setError(null);
  };

  const handleQuantityChange = (nextQty: number) => {
    setJumlahTiket(nextQty);
    const nextMax = nextQty * slotsPerTicket;
    setSelectedPositions((prev) => prev.slice(0, nextMax));
  };

  const handleTogglePosition = (code: string) => {
    setError(null);
    setSelectedPositions((prev) => {
      if (prev.includes(code)) {
        return prev.filter((item) => item !== code);
      }
      if (prev.length >= requiredPositions) {
        // Jika hanya butuh 1 posisi, langsung ganti ke pilihan baru agar cepat
        if (requiredPositions === 1) return [code];
        return [...prev.slice(1), code];
      }
      return [...prev, code];
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedPackage) return;

    if (hasActiveSeatMap && selectedPositions.length !== requiredPositions) {
      setError(
        `Silakan pilih ${requiredPositions} ${seatMapUnitLabel.toLowerCase()} pada denah terlebih dahulu.`
      );
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventSlug,
          packageId: selectedPackage.id,
          jumlahTiket,
          namaPeserta,
          whatsapp,
          email,
          catatan,
          selectedPositions: hasActiveSeatMap ? selectedPositions : undefined,
        }),
      });

      const result = (await response.json()) as {
        registration?: { ticketCode: string };
        occupiedPositions?: string[];
        error?: string;
      };

      if (!response.ok || !result.registration?.ticketCode) {
        if (Array.isArray(result.occupiedPositions)) {
          setOccupiedPositions(result.occupiedPositions);
          const taken = new Set(result.occupiedPositions);
          setSelectedPositions((prev) => prev.filter((pos) => !taken.has(pos)));
        }
        throw new Error(result.error || "Gagal memproses pendaftaran.");
      }

      router.push(`/tiket/${result.registration.ticketCode}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat mendaftar."
      );
      setSubmitting(false);
    }
  };

  if (isClosed) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-white p-8 text-center">
        <p className="font-heading text-xl font-bold text-ink">
          Pendaftaran untuk event ini telah ditutup.
        </p>
        <p className="mt-2 text-sm text-muted">
          Pantau halaman Event untuk jadwal acara terbaru dari Kalera
          Production.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Kolom Kiri: Langkah 1 (Pilih Paket) + Langkah 2 (Denah Pilih Posisi) */}
      <div className="space-y-8 lg:col-span-7">
        {/* Langkah 1: Pilih Paket */}
        <div className="space-y-5">
          <div>
            <span className="font-heading text-xs font-bold tracking-[0.16em] text-gold-dark uppercase">
              Langkah 01
            </span>
            <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Pilih Paket Registrasi
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Pilih paket yang sesuai untuk{" "}
              <span className="font-medium text-ink">{eventJudul}</span>.
              {hasActiveSeatMap
                ? ` Zona ${seatMapUnitLabel.toLowerCase()} pada denah di bawah akan menyesuaikan paket pilihan Anda.`
                : ""}
            </p>
          </div>

          <div className="space-y-4">
            {packages.map((pkg) => {
              const sold = soldByPackage[pkg.id] || 0;
              const remaining =
                pkg.kuota > 0 ? Math.max(0, pkg.kuota - sold) : null;
              const isSoldOut = remaining !== null && remaining <= 0;
              const isSelected = pkg.id === selectedPackageId;
              const perTicket = Math.max(1, pkg.posisiPerTiket || 1);

              return (
                <button
                  key={pkg.id}
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => handleSelectPackage(pkg.id)}
                  className={cn(
                    "w-full cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-6",
                    isSoldOut && "cursor-not-allowed opacity-55",
                    isSelected
                      ? "border-accent bg-white ring-2 ring-accent/15"
                      : "border-ink/10 bg-white hover:border-gold/70"
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                          isSelected
                            ? "border-accent bg-accent text-surface"
                            : "border-ink/25 bg-surface"
                        )}
                      >
                        {isSelected ? (
                          <Check className="h-3 w-3" strokeWidth={3} />
                        ) : null}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-lg font-bold text-ink">
                            {pkg.nama}
                          </h3>
                          {pkg.unggulan ? (
                            <span className="rounded-full border border-gold/50 bg-gold-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                              Rekomendasi
                            </span>
                          ) : null}
                          {hasActiveSeatMap && perTicket > 1 ? (
                            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                              {perTicket} {seatMapUnitLabel} / Paket
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {pkg.deskripsi}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-heading text-lg font-extrabold text-accent">
                        {formatRupiah(pkg.harga)}
                      </p>
                      {remaining !== null ? (
                        <p
                          className={cn(
                            "mt-0.5 inline-flex items-center gap-1 text-xs font-medium",
                            isSoldOut ? "text-red-600" : "text-muted"
                          )}
                        >
                          <Users className="h-3 w-3" strokeWidth={1.8} />
                          {isSoldOut ? "Kuota Habis" : `Sisa ${remaining} slot`}
                        </p>
                      ) : (
                        <p className="mt-0.5 text-xs text-muted">
                          Slot Tersedia
                        </p>
                      )}
                    </div>
                  </div>

                  {pkg.fasilitas.length > 0 ? (
                    <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-ink/10 pt-4 sm:grid-cols-2">
                      {pkg.fasilitas.map((fas, idx) => (
                        <li
                          key={`${pkg.id}-f-${idx}`}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink/85"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            strokeWidth={2.4}
                          />
                          <span>{fas}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Langkah 2: Denah Pilih Posisi Visual (tampil jika denahAktif) */}
        {hasActiveSeatMap ? (
          <SeatMapPicker
            frontLabel={seatMapFrontLabel}
            unitLabel={seatMapUnitLabel}
            rows={seatMapRows}
            packages={packages}
            selectedPackageId={selectedPackageId}
            requiredCount={requiredPositions}
            occupiedPositions={occupiedPositions}
            selectedPositions={selectedPositions}
            onTogglePosition={handleTogglePosition}
          />
        ) : null}
      </div>

      {/* Kolom Kanan: Data Peserta & Ringkasan */}
      <div className="lg:col-span-5">
        <form
          onSubmit={handleSubmit}
          className="sticky top-24 rounded-2xl border border-gold/40 bg-white p-6 sm:p-7"
        >
          <span className="font-heading text-xs font-bold tracking-[0.16em] text-gold-dark uppercase">
            {hasActiveSeatMap ? "Langkah 03" : "Langkah 02"}
          </span>
          <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-ink">
            Data Peserta &amp; E-Ticket
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
            Setelah mendaftar, Anda langsung mendapatkan{" "}
            <strong className="text-ink">E-Ticket + QR Code</strong> unik untuk
            absensi masuk di lokasi acara.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="reg-nama"
                className="block text-xs font-semibold tracking-wide text-ink uppercase"
              >
                Nama Lengkap <span className="text-accent">*</span>
              </label>
              <input
                id="reg-nama"
                type="text"
                required
                value={namaPeserta}
                onChange={(e) => setNamaPeserta(e.target.value)}
                placeholder="Nama sesuai identitas"
                className="mt-1.5 w-full rounded-xl border border-ink/15 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </div>

            <div>
              <label
                htmlFor="reg-wa"
                className="block text-xs font-semibold tracking-wide text-ink uppercase"
              >
                Nomor WhatsApp <span className="text-accent">*</span>
              </label>
              <input
                id="reg-wa"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="Contoh: 0812-3456-7890"
                className="mt-1.5 w-full rounded-xl border border-ink/15 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-semibold tracking-wide text-ink uppercase"
                >
                  Email (Opsional)
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@contoh.com"
                  className="mt-1.5 w-full rounded-xl border border-ink/15 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-qty"
                  className="block text-xs font-semibold tracking-wide text-ink uppercase"
                >
                  Jumlah Paket
                </label>
                <select
                  id="reg-qty"
                  value={jumlahTiket}
                  onChange={(e) => handleQuantityChange(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-ink/15 bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} Paket
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-catatan"
                className="block text-xs font-semibold tracking-wide text-ink uppercase"
              >
                Catatan Khusus (Opsional)
              </label>
              <textarea
                id="reg-catatan"
                rows={2}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Misal: pinjam matras, alergi minuman, atau nama teman (untuk Bestie Pass)"
                className="mt-1.5 w-full resize-none rounded-xl border border-ink/15 bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </div>
          </div>

          {/* Ringkasan Pesanan */}
          <div className="mt-6 space-y-2.5 rounded-xl border border-ink/10 bg-surface p-4 text-sm">
            <div className="flex items-center justify-between gap-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Ticket className="h-3.5 w-3.5 text-accent" />
                {selectedPackage ? selectedPackage.nama : "Belum memilih paket"}
              </span>
              <span>× {jumlahTiket}</span>
            </div>

            {hasActiveSeatMap ? (
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <MapPin className="h-3.5 w-3.5 text-gold-dark" />
                  Posisi {seatMapUnitLabel}
                </span>
                <span
                  className={cn(
                    "font-mono font-bold",
                    selectedPositions.length === requiredPositions
                      ? "text-accent"
                      : "text-gold-dark"
                  )}
                >
                  {selectedPositions.length > 0
                    ? selectedPositions.join(", ")
                    : `Belum dipilih (${requiredPositions})`}
                </span>
              </div>
            ) : null}

            <div className="flex items-baseline justify-between border-t border-ink/10 pt-3">
              <span className="text-xs font-semibold tracking-wide text-muted uppercase">
                Total Pembayaran
              </span>
              <span className="font-heading text-xl font-extrabold text-accent">
                {formatRupiah(totalHarga)}
              </span>
            </div>
          </div>

          {error ? (
            <p role="alert" className="mt-4 text-xs font-medium text-red-600">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={
              submitting ||
              !selectedPackage ||
              (hasActiveSeatMap &&
                selectedPositions.length !== requiredPositions)
            }
            className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/50 bg-accent px-6 py-3.5 font-heading text-sm font-semibold text-surface transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Membuat E-Ticket QR...</span>
              </>
            ) : (
              <>
                <QrCode className="h-4 w-4" strokeWidth={2} />
                <span>Daftar &amp; Dapatkan QR Code</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
