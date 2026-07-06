import "server-only";
import crypto from "crypto";
import { cookies } from "next/headers";

/**
 * Minimal single-admin auth. The password lives in the backend environment
 * (ADMIN_PASSWORD in .env); a successful login sets an httpOnly cookie
 * containing an HMAC-signed expiry timestamp.
 */

const COOKIE_NAME = "admin_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7; // one week

function secret(): string {
  return process.env.AUTH_SECRET ?? "dev-only-secret-change-me";
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function verifyPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  return expected.length > 0 && safeEqual(input, expected);
}

export async function createSession(): Promise<void> {
  const expiresAt = String(Date.now() + SESSION_SECONDS * 1000);
  const store = await cookies();
  store.set(COOKIE_NAME, `${expiresAt}.${sign(expiresAt)}`, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const value = (await cookies()).get(COOKIE_NAME)?.value;
  if (!value) return false;
  const [expiresAt, signature] = value.split(".");
  if (!expiresAt || !signature) return false;
  if (!safeEqual(signature, sign(expiresAt))) return false;
  return Number(expiresAt) > Date.now();
}
