import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";

type Bucket = { count: number; resetAt: number };

// Bộ nhớ giới hạn theo cửa sổ cố định, tự dọn rác để tránh phình RAM trên Hostinger Node.js
const store = new Map<string, Bucket>();
const MAX_ENTRIES = 5_000;

function cleanup(now: number) {
  if (store.size < MAX_ENTRIES) return;
  for (const [key, bucket] of store) {
    if (bucket.resetAt <= now) store.delete(key);
  }
  if (store.size >= MAX_ENTRIES) {
    const excess = store.size - Math.floor(MAX_ENTRIES * 0.7);
    let removed = 0;
    for (const key of store.keys()) {
      store.delete(key);
      if (++removed >= excess) break;
    }
  }
}

/**
 * Lấy IP khách theo thứ tự ưu tiên an toàn:
 * 1) cf-connecting-ip (khi đi qua Cloudflare Proxy — tin cậy nhất)
 * 2) x-forwarded-for (IP đầu tiên, dùng trên Hostinger hCDN)
 * 3) x-real-ip
 */
export async function getClientIpHash(scope: string): Promise<string> {
  const h = await headers();
  const raw =
    h.get("cf-connecting-ip") ??
    h.get("x-forwarded-for")?.split(",")[0] ??
    h.get("x-real-ip") ??
    "local";
  const ip = raw.trim().toLowerCase() || "local";
  const salt = process.env.AUTH_SECRET?.slice(0, 16) || "hoathanhnha-rl";
  return createHash("sha256").update(`${scope}:${salt}:${ip}`).digest("hex").slice(0, 24);
}

export async function checkRateLimit(
  scope: string,
  maxAttempts: number,
  windowMs: number,
): Promise<{ allowed: boolean; remaining: number; retryAfterSec: number; key: string }> {
  const now = Date.now();
  cleanup(now);
  const key = `${scope}:${await getClientIpHash(scope)}`;
  const existing = store.get(key);

  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: Math.max(0, maxAttempts - 1), retryAfterSec: 0, key };
  }

  if (existing.count >= maxAttempts) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      key,
    };
  }

  existing.count += 1;
  return { allowed: true, remaining: Math.max(0, maxAttempts - existing.count), retryAfterSec: 0, key };
}

export function resetRateLimit(key: string) {
  store.delete(key);
}

/**
 * Xác thực Cloudflare Turnstile ở máy chủ (chỉ kích hoạt khi đã khai báo TURNSTILE_SECRET_KEY).
 * Trả về true nếu chưa bật Turnstile hoặc token hợp lệ.
 */
export async function verifyTurnstile(token: string | null | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  const trimmed = token?.trim();
  if (!trimmed) return false;
  try {
    const h = await headers();
    const ip = h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim();
    const form = new URLSearchParams({ secret, response: trimmed });
    if (ip) form.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}
