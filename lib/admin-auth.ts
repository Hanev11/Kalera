import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "kalera_admin_session";

function getAdminPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured) return configured;

  // Di produksi wajib mengisi ADMIN_PASSWORD melalui Environment Variables
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return null;
}

function getSessionSecret(): string | null {
  const explicitSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicitSecret) return explicitSecret;

  const password = getAdminPassword();
  if (!password) return null;

  return `kalera-session-${password}`;
}

/**
 * Membuat token sesi bertanda tangan HMAC-SHA256.
 */
export function createSessionToken(): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error(
      "ADMIN_PASSWORD belum diatur di Environment Variables / .env.local."
    );
  }

  const issuedAt = Date.now().toString();
  const signature = crypto
    .createHmac("sha256", secret)
    .update(issuedAt)
    .digest("hex");
  return `${issuedAt}.${signature}`;
}

/**
 * Memverifikasi token sesi (masa berlaku 7 hari).
 */
export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [issuedAt, providedSig] = parts;
  const issuedMs = Number(issuedAt);
  if (!Number.isFinite(issuedMs)) return false;

  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  if (Date.now() - issuedMs > sevenDaysMs) return false;

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(issuedAt)
    .digest("hex");

  const providedBuf = Buffer.from(providedSig);
  const expectedBuf = Buffer.from(expectedSig);
  if (providedBuf.length !== expectedBuf.length) return false;

  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export function verifyAdminPassword(inputPassword: string): boolean {
  const expected = getAdminPassword();
  if (!expected) return false;

  const a = Buffer.from(inputPassword);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function isUsingDefaultPassword(): boolean {
  return !process.env.ADMIN_PASSWORD?.trim();
}
