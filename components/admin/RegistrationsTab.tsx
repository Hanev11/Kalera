"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import type { CmsUpcomingEvent, EventRegistration } from "@/lib/cms-types";
import { cn, formatRupiah } from "@/lib/utils";

interface RegistrationsTabProps {
  upcomingEvents: CmsUpcomingEvent[];
  registrations: EventRegistration[];
  loading: boolean;
  onRefresh: () => Promise<void>;
}

/**
 * Sub-menu Data Peserta — daftar lengkap pendaftar dengan filter, pencarian, dan Export CSV.
 */
export function RegistrationsTab({
  upcomingEvents,
  registrations,
  loading,
  onRefresh,
}: RegistrationsTabProps) {
  const [eventFilter, setEventFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<
    | "all"
    | "menunggu_bayar"
    | "menunggu_verifikasi"
    | "lunas"
    | "ditolak"
    | "checked_in"
  >("all");
  const [search, setSearch] = useState("");
  const [busyCode, setBusyCode] = useState<string | null>(null);

  const handlePaymentUpdate = async (
    code: string,
    paymentStatus: "lunas" | "menunggu_bayar" | "dibatalkan"
  ) => {
    setBusyCode(code);
    try {
      await fetch(`/api/registrations/${code}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus }),
      });
      await onRefresh();
    } finally {
      setBusyCode(null);
    }
  };

  const handleQuickCheckIn = async (code: string) => {
    setBusyCode(code);
    try {
      await fetch(`/api/registrations/${code}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "checkin" }),
      });
      await onRefresh();
    } finally {
      setBusyCode(null);
    }
  };

  const handleDelete = async (code: string, name: string) => {
    if (!window.confirm(`Hapus data pendaftaran ${name} (${code})?`)) return;
    setBusyCode(code);
    try {
      await fetch(`/api/registrations/${code}`, { method: "DELETE" });
      await onRefresh();
    } finally {
      setBusyCode(null);
    }
  };

  const filtered = useMemo(() => {
    return registrations.filter((reg) => {
      if (eventFilter !== "all" && reg.eventId !== eventFilter) return false;
      if (
        statusFilter === "menunggu_bayar" &&
        reg.paymentStatus !== "menunggu_bayar"
      )
        return false;
      if (
        statusFilter === "menunggu_verifikasi" &&
        reg.paymentStatus !== "menunggu_verifikasi"
      )
        return false;
      if (statusFilter === "lunas" && reg.paymentStatus !== "lunas")
        return false;
      if (statusFilter === "ditolak" && reg.paymentStatus !== "ditolak")
        return false;
      if (statusFilter === "checked_in" && !reg.checkedIn) return false;

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay =
          `${reg.ticketCode} ${reg.namaPeserta} ${reg.whatsapp} ${reg.email} ${reg.packageNama}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [registrations, eventFilter, statusFilter, search]);

  const handleExportCsv = () => {
    const header = [
      "Kode Tiket",
      "Event",
      "Nama Peserta",
      "WhatsApp",
      "Email",
      "Paket",
      "Posisi Matras/Kursi",
      "Jumlah Tiket",
      "Total (Rp)",
      "Status Bayar",
      "Bukti Bayar",
      "Check-in",
      "Jam Check-in",
      "Catatan",
      "Waktu Daftar",
    ];
    const rows = filtered.map((r) => [
      r.ticketCode,
      r.eventJudul,
      r.namaPeserta,
      r.whatsapp,
      r.email,
      r.packageNama,
      r.selectedPositions && r.selectedPositions.length > 0
        ? r.selectedPositions.join(" | ")
        : "-",
      String(r.jumlahTiket),
      String(r.totalHarga),
      r.paymentStatus,
      r.paymentProofUrl || "-",
      r.checkedIn ? "Sudah" : "Belum",
      r.checkedInAt || "-",
      r.catatan,
      r.createdAt,
    ]);

    const csv = [header, ...rows]
      .map((cols) =>
        cols.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `data-peserta-kalera-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="rounded-2xl border border-ink/10 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="inline-flex items-center gap-2 font-heading text-xl font-bold text-ink">
            <Users className="h-5 w-5 text-accent" />
            <span>Data Peserta ({filtered.length})</span>
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            Kelola seluruh peserta yang mendaftar melalui formulir event,
            pantau status pembayaran, atau unduh laporan CSV/Excel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-2 text-xs font-semibold text-ink hover:border-gold"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
            <span>Muat Ulang</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filtered.length === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-heading text-xs font-semibold text-surface hover:bg-accent-dark disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter & Pencarian */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, WA, email, atau kode..."
            className="w-full rounded-xl border border-ink/15 bg-surface py-2.5 pr-3 pl-9 text-xs text-ink focus:border-ink focus:bg-white focus:outline-none sm:text-sm"
          />
        </div>

        <select
          value={eventFilter}
          onChange={(e) => setEventFilter(e.target.value)}
          className="rounded-xl border border-ink/15 bg-surface px-3 py-2.5 text-xs text-ink focus:border-ink focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">Semua Event</option>
          {upcomingEvents.map((ev) => (
            <option key={ev.id} value={ev.id}>
              {ev.judul}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value as
                | "all"
                | "menunggu_bayar"
                | "menunggu_verifikasi"
                | "lunas"
                | "ditolak"
                | "checked_in"
            )
          }
          className="rounded-xl border border-ink/15 bg-surface px-3 py-2.5 text-xs text-ink focus:border-ink focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="all">Semua Status</option>
          <option value="menunggu_verifikasi">Perlu Verifikasi Bukti</option>
          <option value="menunggu_bayar">Belum Upload Bukti</option>
          <option value="lunas">Lunas</option>
          <option value="ditolak">Ditolak</option>
          <option value="checked_in">Sudah Check-in</option>
        </select>
      </div>

      {/* Daftar Peserta */}
      {loading ? (
        <div className="flex items-center justify-center py-12 text-sm text-muted">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-accent" />
          Memuat data peserta...
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-ink/10 bg-surface p-8 text-center">
          <p className="font-heading text-sm font-bold text-ink">
            Belum ada peserta yang sesuai filter.
          </p>
          <p className="mt-1 text-xs text-muted">
            Peserta yang mendaftar melalui /event/[slug] akan otomatis tercatat
            di sini.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {filtered.map((reg) => {
            const isBusy = busyCode === reg.ticketCode;
            return (
              <div
                key={reg.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-ink/10 bg-surface/50 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-accent">
                      {reg.ticketCode}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                        reg.checkedIn
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : reg.paymentStatus === "lunas"
                            ? "border-accent/30 bg-accent/10 text-accent"
                            : reg.paymentStatus === "menunggu_verifikasi"
                              ? "border-amber-200 bg-amber-50 text-amber-900"
                              : reg.paymentStatus === "ditolak" ||
                                  reg.paymentStatus === "dibatalkan"
                                ? "border-red-200 bg-red-50 text-red-700"
                                : "border-gold/50 bg-gold-soft text-gold-dark"
                      )}
                    >
                      {reg.checkedIn
                        ? "Sudah Check-in"
                        : reg.paymentStatus === "lunas"
                          ? "Lunas"
                          : reg.paymentStatus === "menunggu_verifikasi"
                            ? "Perlu Verifikasi Bukti"
                            : reg.paymentStatus === "ditolak"
                              ? "Bukti Ditolak"
                              : reg.paymentStatus === "dibatalkan"
                                ? "Dibatalkan"
                                : "Menunggu Bayar"}
                    </span>
                  </div>

                  <p className="font-heading text-sm font-bold text-ink">
                    {reg.namaPeserta}{" "}
                    <span className="font-sans text-xs font-normal text-muted">
                      • {reg.whatsapp}
                      {reg.email ? ` • ${reg.email}` : ""}
                    </span>
                  </p>

                  <p className="text-xs text-muted">
                    {reg.eventJudul} —{" "}
                    <strong className="text-ink">{reg.packageNama}</strong> (×
                    {reg.jumlahTiket}) • {formatRupiah(reg.totalHarga)}
                    {reg.selectedPositions &&
                    reg.selectedPositions.length > 0 ? (
                      <span className="ml-2 inline-flex rounded-md border border-gold/45 bg-gold-soft/60 px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
                        Posisi: {reg.selectedPositions.join(", ")}
                      </span>
                    ) : null}
                  </p>

                  {reg.catatan ? (
                    <p className="text-xs italic text-muted">
                      Catatan: {reg.catatan}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {reg.paymentStatus !== "lunas" &&
                  reg.paymentStatus !== "dibatalkan" ? (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        handlePaymentUpdate(reg.ticketCode, "lunas")
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-gold px-3 py-1.5 font-heading text-xs font-bold text-ink hover:bg-[#D5B26E] disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Setujui Lunas</span>
                    </button>
                  ) : null}

                  {!reg.checkedIn && reg.paymentStatus === "lunas" ? (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleQuickCheckIn(reg.ticketCode)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-accent px-3 py-1.5 font-heading text-xs font-semibold text-surface hover:bg-accent-dark disabled:opacity-50"
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>Check-in</span>
                    </button>
                  ) : null}

                  <Link
                    href={`/tiket/${reg.ticketCode}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-gold"
                  >
                    <span>E-Ticket</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleDelete(reg.ticketCode, reg.namaPeserta)}
                    aria-label="Hapus peserta"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-white text-muted hover:border-red-500 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
