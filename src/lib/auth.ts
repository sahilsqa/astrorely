import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "astrorely_admin";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "astrorely-dev-secret";
}

export function verifyAdminPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return password === "admin123";
  if (password.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(password), Buffer.from(expected));
}

function signSession(expiresAt: number): string {
  const sig = crypto.createHmac("sha256", getSecret()).update(String(expiresAt)).digest("hex");
  return `${expiresAt}.${sig}`;
}

function parseSession(token: string): boolean {
  const [expiresRaw, sig] = token.split(".");
  if (!expiresRaw || !sig) return false;

  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;

  const expected = crypto.createHmac("sha256", getSecret()).update(expiresRaw).digest("hex");
  if (sig.length !== expected.length) return false;

  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

export async function createAdminSession(): Promise<void> {
  const expiresAt = Date.now() + SESSION_MS;
  const token = signSession(expiresAt);
  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MS / 1000,
  });
}

export async function destroyAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return parseSession(token);
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
}
