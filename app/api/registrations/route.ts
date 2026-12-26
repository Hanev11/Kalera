import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { findUpcomingEventBySlug, getCmsData } from "@/lib/cms";
import {
  createRegistration,
  getAllRegistrations,
  getOccupiedPositions,
  getSoldCountByPackage,
} from "@/lib/registrations";

export async function GET(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Akses ditolak. Silakan login sebagai admin." },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get("eventId")?.trim();
  const code = searchParams.get("code")?.trim().toUpperCase();

  let list = await getAllRegistrations();
  if (eventId && eventId !== "all") {
    list = list.filter((item) => item.eventId === eventId);
  }
  if (code) {
    list = list.filter((item) =>
      item.ticketCode.toUpperCase().includes(code)
    );
  }

  return NextResponse.json({
    registrations: list,
    summary: {
      totalPendaftar: list.length,
      totalTiket: list
        .filter((i) => i.paymentStatus !== "dibatalkan")
        .reduce((sum, i) => sum + i.jumlahTiket, 0),
      lunas: list.filter((i) => i.paymentStatus === "lunas").length,
      menungguBayar: list.filter((i) => i.paymentStatus === "menunggu_bayar")
        .length,
      checkedIn: list.filter((i) => i.checkedIn).length,
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      eventSlug?: string;
      packageId?: string;
      jumlahTiket?: number;
      namaPeserta?: string;
      whatsapp?: string;
      email?: string;
      catatan?: string;
      selectedPositions?: string[];
    };

    const eventSlug = (body.eventSlug || "").trim();
    const packageId = (body.packageId || "").trim();
    const namaPeserta = (body.namaPeserta || "").trim();
    const whatsapp = (body.whatsapp || "").trim();
    const email = (body.email || "").trim();
    const catatan = (body.catatan || "").trim().slice(0, 400);
    const jumlahTiket = Math.min(
      10,
      Math.max(1, Math.floor(Number(body.jumlahTiket) || 1))
    );

    if (!eventSlug || !packageId || !namaPeserta || !whatsapp) {
      return NextResponse.json(
        { error: "Mohon lengkapi nama, nomor WhatsApp, dan pilihan paket." },
        { status: 400 }
      );
    }

    const cms = await getCmsData();
    const event = findUpcomingEventBySlug(cms.upcomingEvents, eventSlug);

    if (!event) {
      return NextResponse.json(
        { error: "Event tidak ditemukan." },
        { status: 404 }
      );
    }

    if (!event.registrasiAktif || event.status === "Ditutup") {
      return NextResponse.json(
        { error: "Pendaftaran untuk event ini sedang ditutup." },
        { status: 400 }
      );
    }

    const pkg = event.paketTiket.find((p) => p.id === packageId);
    if (!pkg) {
      return NextResponse.json(
        { error: "Paket tiket yang dipilih tidak tersedia." },
        { status: 400 }
      );
    }

    const existing = await getAllRegistrations();
    const soldMap = getSoldCountByPackage(existing, event.id);
    const alreadySold = soldMap[pkg.id] || 0;

    if (pkg.kuota > 0 && alreadySold + jumlahTiket > pkg.kuota) {
      const remaining = Math.max(0, pkg.kuota - alreadySold);
      return NextResponse.json(
        {
          error:
            remaining === 0
              ? `Maaf, kuota untuk paket "${pkg.nama}" sudah habis.`
              : `Kuota tersisa untuk paket "${pkg.nama}" tinggal ${remaining} tiket.`,
        },
        { status: 409 }
      );
    }

    // Validasi pemilihan posisi/matras jika denah aktif
    let normalizedPositions: string[] = [];
    if (event.denahAktif && event.denahBaris && event.denahBaris.length > 0) {
      const perTicket = Math.max(1, pkg.posisiPerTiket || 1);
      const requiredCount = jumlahTiket * perTicket;
      const rawPositions = Array.isArray(body.selectedPositions)
        ? body.selectedPositions
        : [];
      const uniquePositions = Array.from(
        new Set(rawPositions.map((p) => String(p).trim().toUpperCase()).filter(Boolean))
      );

      if (uniquePositions.length !== requiredCount) {
        const unitLabel = event.denahLabelUnit || "posisi";
        return NextResponse.json(
          {
            error: `Silakan pilih tepat ${requiredCount} ${unitLabel.toLowerCase()} pada denah sesuai paket yang dipilih.`,
          },
          { status: 400 }
        );
      }

      // Bangun daftar posisi yang diizinkan untuk paket ini
      const allowedForPackage = new Set<string>();
      for (const row of event.denahBaris) {
        if (row.packageId === "all" || row.packageId === pkg.id) {
          for (let col = 1; col <= row.jumlahKursi; col++) {
            allowedForPackage.add(`${row.label.toUpperCase()}${col}`);
          }
        }
      }

      for (const pos of uniquePositions) {
        if (!allowedForPackage.has(pos)) {
          return NextResponse.json(
            {
              error: `Posisi ${pos} tidak termasuk dalam zona paket "${pkg.nama}".`,
            },
            { status: 400 }
          );
        }
      }

      const occupied = new Set(getOccupiedPositions(existing, event.id));
      const conflicts = uniquePositions.filter((pos) => occupied.has(pos));
      if (conflicts.length > 0) {
        return NextResponse.json(
          {
            error: `Posisi ${conflicts.join(", ")} baru saja dipilih oleh peserta lain. Silakan pilih posisi yang masih tersedia.`,
            occupiedPositions: Array.from(occupied),
          },
          { status: 409 }
        );
      }

      normalizedPositions = uniquePositions;
    }

    const registration = await createRegistration({
      eventId: event.id,
      eventSlug: event.slug,
      eventJudul: event.judul,
      eventTanggal: event.tanggal,
      eventWaktu: event.waktu,
      eventLokasi: event.lokasi,
      packageId: pkg.id,
      packageNama: pkg.nama,
      hargaSatuan: pkg.harga,
      jumlahTiket,
      namaPeserta,
      whatsapp,
      email,
      catatan,
      selectedPositions:
        normalizedPositions.length > 0 ? normalizedPositions : undefined,
    });

    revalidatePath(`/event/${event.slug}`);

    return NextResponse.json({ registration }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal memproses registrasi.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
