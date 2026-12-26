import { promises as fs } from "fs";
import path from "path";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  getRegistrationByCode,
  updateRegistrationByCode,
} from "@/lib/registrations";
import { isSupabaseConfigured, uploadToSupabaseStorage } from "@/lib/supabase";

const MAX_PROOF_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB

const ALLOWED_PROOF_MIMES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

interface RouteContext {
  params: Promise<{ code: string }>;
}

/**
 * Mengunggah bukti pembayaran dari halaman E-Ticket peserta (/tiket/[code])
 * ke Supabase Storage (jika aktif) atau folder lokal public/uploads/proofs/.
 */
export async function POST(request: Request, { params }: RouteContext) {
  const { code } = await params;
  const existing = await getRegistrationByCode(code);

  if (!existing) {
    return NextResponse.json(
      { error: "Kode tiket tidak ditemukan." },
      { status: 404 }
    );
  }

  if (existing.paymentStatus === "dibatalkan") {
    return NextResponse.json(
      { error: "Tiket ini sudah dibatalkan." },
      { status: 400 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const senderNote = String(formData.get("senderNote") ?? "")
      .trim()
      .slice(0, 200);

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Silakan pilih foto atau screenshot bukti pembayaran." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_PROOF_MIMES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Format file harus JPG, PNG, atau WEBP." },
        { status: 400 }
      );
    }

    if (file.size > MAX_PROOF_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Ukuran gambar bukti bayar maksimal 8 MB." },
        { status: 400 }
      );
    }

    const safeCode = existing.ticketCode.replace(/[^A-Z0-9-]/gi, "");
    const fileName = `${safeCode}-${Date.now()}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    let proofUrl: string;
    if (isSupabaseConfigured()) {
      proofUrl = await uploadToSupabaseStorage(
        `proofs/${fileName}`,
        buffer,
        file.type
      );
    } else {
      const proofsDir = path.join(process.cwd(), "public", "uploads", "proofs");
      await fs.mkdir(proofsDir, { recursive: true });
      await fs.writeFile(path.join(proofsDir, fileName), buffer);
      proofUrl = `/uploads/proofs/${fileName}`;
    }

    const updated = await updateRegistrationByCode(code, (current) => ({
      ...current,
      paymentProofUrl: proofUrl,
      paymentProofUploadedAt: new Date().toISOString(),
      paymentNote: senderNote || current.paymentNote,
      paymentStatus:
        current.paymentStatus === "lunas" ? "lunas" : "menunggu_verifikasi",
    }));

    revalidatePath(`/tiket/${existing.ticketCode}`);

    return NextResponse.json({
      success: true,
      registration: updated,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal mengunggah bukti bayar.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
