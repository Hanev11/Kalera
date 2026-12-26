import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import type {
  EventRegistration,
  RegistrationPaymentStatus,
} from "./cms-types";

const REGISTRATIONS_FILE = path.join(process.cwd(), "data", "registrations.json");

/**
 * Menghasilkan kode tiket unik yang mudah dibaca, misalnya: KLR-7F9A2C.
 */
function generateTicketCode(existingCodes: Set<string>): string {
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  for (let attempt = 0; attempt < 20; attempt++) {
    const bytes = crypto.randomBytes(6);
    let suffix = "";
    for (let i = 0; i < 6; i++) {
      suffix += alphabet[bytes[i] % alphabet.length];
    }
    const candidate = `KLR-${suffix}`;
    if (!existingCodes.has(candidate)) {
      return candidate;
    }
  }
  return `KLR-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

/**
 * Membaca seluruh data registrasi dari data/registrations.json.
 * Catatan: Layer ini dipisahkan agar mudah dipindahkan ke database (Supabase/Postgres) saat perlu.
 */
export async function getAllRegistrations(): Promise<EventRegistration[]> {
  try {
    const raw = await fs.readFile(REGISTRATIONS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed as EventRegistration[];
  } catch {
    return [];
  }
}

async function persistRegistrations(list: EventRegistration[]): Promise<void> {
  await fs.mkdir(path.dirname(REGISTRATIONS_FILE), { recursive: true });
  await fs.writeFile(
    REGISTRATIONS_FILE,
    JSON.stringify(list, null, 2),
    "utf-8"
  );
}

/**
 * Menghitung jumlah tiket terpakai per paket (tidak termasuk yang dibatalkan).
 */
export function getSoldCountByPackage(
  registrations: EventRegistration[],
  eventId: string
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const reg of registrations) {
    if (reg.eventId !== eventId || reg.paymentStatus === "dibatalkan") continue;
    counts[reg.packageId] = (counts[reg.packageId] || 0) + reg.jumlahTiket;
  }
  return counts;
}

export async function getRegistrationByCode(
  code: string
): Promise<EventRegistration | undefined> {
  const normalized = code.trim().toUpperCase();
  const list = await getAllRegistrations();
  return list.find((item) => item.ticketCode.toUpperCase() === normalized);
}

/**
 * Mengembalikan daftar kode posisi yang sudah terisi (tidak termasuk tiket dibatalkan).
 */
export function getOccupiedPositions(
  registrations: EventRegistration[],
  eventId: string
): string[] {
  const taken = new Set<string>();
  for (const reg of registrations) {
    if (reg.eventId !== eventId || reg.paymentStatus === "dibatalkan") continue;
    if (Array.isArray(reg.selectedPositions)) {
      for (const pos of reg.selectedPositions) {
        taken.add(pos.trim().toUpperCase());
      }
    }
  }
  return Array.from(taken);
}

export interface CreateRegistrationInput {
  eventId: string;
  eventSlug: string;
  eventJudul: string;
  eventTanggal: string;
  eventWaktu: string;
  eventLokasi: string;
  packageId: string;
  packageNama: string;
  hargaSatuan: number;
  jumlahTiket: number;
  namaPeserta: string;
  whatsapp: string;
  email: string;
  catatan: string;
  selectedPositions?: string[];
}

export async function createRegistration(
  input: CreateRegistrationInput
): Promise<EventRegistration> {
  const list = await getAllRegistrations();
  const existingCodes = new Set(list.map((r) => r.ticketCode.toUpperCase()));
  const ticketCode = generateTicketCode(existingCodes);
  const totalHarga = Math.max(0, input.hargaSatuan * input.jumlahTiket);

  const created: EventRegistration = {
    id: `reg-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`,
    ticketCode,
    ...input,
    totalHarga,
    // Jika gratis (Rp 0), otomatis berstatus lunas; jika berbayar, menunggu konfirmasi bayar
    paymentStatus: totalHarga === 0 ? "lunas" : "menunggu_bayar",
    checkedIn: false,
    createdAt: new Date().toISOString(),
  };

  await persistRegistrations([created, ...list]);
  return created;
}

export async function updateRegistrationByCode(
  code: string,
  updater: (current: EventRegistration) => EventRegistration
): Promise<EventRegistration | null> {
  const normalized = code.trim().toUpperCase();
  const list = await getAllRegistrations();
  const index = list.findIndex(
    (item) => item.ticketCode.toUpperCase() === normalized
  );
  if (index === -1) return null;

  const updated = updater(list[index]);
  const nextList = [...list];
  nextList[index] = updated;
  await persistRegistrations(nextList);
  return updated;
}

export async function deleteRegistrationByCode(code: string): Promise<boolean> {
  const normalized = code.trim().toUpperCase();
  const list = await getAllRegistrations();
  const filtered = list.filter(
    (item) => item.ticketCode.toUpperCase() !== normalized
  );
  if (filtered.length === list.length) return false;
  await persistRegistrations(filtered);
  return true;
}

export function isValidPaymentStatus(
  value: unknown
): value is RegistrationPaymentStatus {
  return (
    value === "menunggu_bayar" ||
    value === "menunggu_verifikasi" ||
    value === "lunas" ||
    value === "ditolak" ||
    value === "dibatalkan"
  );
}
