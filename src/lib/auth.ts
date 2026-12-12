import "server-only";
import { timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createRemoteJWKSet, SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

export const SESSION_COOKIE = "htn_admin";
const MAX_AGE = 60 * 60 * 12; // 12 giờ

let cachedJwks: { url: string; fn: ReturnType<typeof createRemoteJWKSet> } | null = null;

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET phải dài ít nhất 32 ký tự");
  return new TextEncoder().encode(s);
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

/**
 * Xác thực Cloudflare Zero Trust Access JWT (giống wherecanifindthis.com 1.05).
 * Chỉ kích hoạt khi cấu hình đủ CF_ACCESS_TEAM_DOMAIN, CF_ACCESS_AUD và ADMIN_EMAILS.
 */
async function verifyCloudflareAccess(): Promise<{ username: string } | null> {
  const team = process.env.CF_ACCESS_TEAM_DOMAIN?.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const aud = process.env.CF_ACCESS_AUD?.trim();
  const allowedEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (!team || !aud || allowedEmails.length === 0) return null;

  const h = await headers();
  const token = h.get("cf-access-jwt-assertion") ?? (await cookies()).get("CF_Authorization")?.value;
  if (!token) return null;

  const jwksUrl = `https://${team}/cdn-cgi/access/certs`;
  if (!cachedJwks || cachedJwks.url !== jwksUrl) {
    cachedJwks = { url: jwksUrl, fn: createRemoteJWKSet(new URL(jwksUrl)) };
  }

  try {
    const { payload } = await jwtVerify(token, cachedJwks.fn, {
      audience: aud,
      issuer: `https://${team}`,
    });
    const email = String(payload.email ?? "").trim().toLowerCase();
    if (!email || !allowedEmails.includes(email)) return null;
    return { username: email };
  } catch {
    return null;
  }
}

/**
 * ADMIN_PASSWORD_HASH được lưu dạng base64 của chuỗi bcrypt, vì ký tự `$` trong bcrypt
 * bị hiểu nhầm là biến khi Next.js đọc file .env. Vẫn chấp nhận chuỗi bcrypt gốc.
 */
function passwordHash() {
  const raw = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (!raw) return null;
  return raw.startsWith("$2") ? raw : Buffer.from(raw, "base64").toString("utf8");
}

export async function verifyCredentials(username: string, password: string) {
  const expectedUser = process.env.ADMIN_USERNAME || "admin";
  const hash = passwordHash();
  if (!hash) return false;
  const passOk = await bcrypt.compare(password, hash);
  return passOk && safeEqual(username, expectedUser);
}

export async function createSession(username: string) {
  const token = await new SignJWT({ sub: username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getSession() {
  // Ưu tiên Cloudflare Zero Trust Access khi đã bật cấu hình
  const cfUser = await verifyCloudflareAccess();
  if (cfUser) return cfUser;

  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { username: String(payload.sub) };
  } catch {
    return null;
  }
}

/** Gọi ở đầu mọi trang/action quản trị. */
export async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login/");
  return session;
}
