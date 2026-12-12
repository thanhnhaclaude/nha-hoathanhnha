import { NextResponse } from "next/server";
import { count } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { db, pages, products, seoMeta } from "@/lib/db";
import { dbConnection } from "@/lib/db/config";
import { lastMaintenance } from "@/lib/maintenance/run";

export const dynamic = "force-dynamic";

/**
 * Kiểm tra tình trạng website trên máy chủ:
 * - Bản công khai: chỉ trả về trạng thái kết nối CSDL (ok/error), KHÔNG lộ phiên bản Node, biến môi trường hay host CSDL.
 * - Khi đã đăng nhập quản trị (/admin): trả đủ thông số chẩn đoán (vẫn không bao giờ trả mật khẩu/khóa).
 */
export async function GET() {
  let database: Record<string, unknown>;
  let dbOk = false;
  try {
    const [[p], [g], [s]] = await Promise.all([
      db.select({ n: count() }).from(products),
      db.select({ n: count() }).from(pages),
      db.select({ n: count() }).from(seoMeta),
    ]);
    dbOk = true;
    database = { status: "ok", products: p.n, pagesAndPosts: g.n, seoRows: s.n };
  } catch (e) {
    const err = e as { code?: string; errno?: number; cause?: { code?: string; errno?: number } };
    database = { status: "error", code: err.cause?.code ?? err.code ?? "UNKNOWN", errno: err.cause?.errno ?? err.errno ?? null };
  }

  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ status: dbOk ? "ok" : "error" }, { status: dbOk ? 200 : 503, headers });
  }

  const env = Object.fromEntries(
    [
      "DATABASE_URL",
      "DB_HOST",
      "DB_PORT",
      "DB_USER",
      "DB_PASSWORD",
      "DB_NAME",
      "NEXT_PUBLIC_SITE_URL",
      "ADMIN_USERNAME",
      "ADMIN_PASSWORD_HASH",
      "AUTH_SECRET",
      "CF_ACCESS_TEAM_DOMAIN",
      "CF_ACCESS_AUD",
      "ADMIN_EMAILS",
      "TURNSTILE_SECRET_KEY",
      "VIETQR_BANK_ID",
      "VIETQR_ACCOUNT_NO",
      "VIETQR_ACCOUNT_NAME",
      "UPLOAD_DIR",
      "SEPAY_API_KEY",
      "SMTP_HOST",
      "SMTP_USER",
      "SMTP_PASS",
      "SHOP_EMAIL",
    ].map((k) => [k, Boolean(process.env[k]?.trim())]),
  );

  // Cách khai báo CSDL đang dùng + host (chỉ hiện cho admin đã đăng nhập)
  let dbConfig: Record<string, unknown>;
  try {
    const c = dbConnection();
    if (c.mode === "parts") {
      dbConfig = { mode: "DB_HOST/DB_USER/DB_PASSWORD/DB_NAME", valid: true, host: `${c.host}:${c.port}`, hasPassword: Boolean(c.password) };
    } else {
      try {
        const u = new URL(c.uri);
        const ok = u.protocol === "mysql:" && Boolean(u.username) && u.pathname.length > 1 && !/[<>]/.test(decodeURIComponent(u.href));
        dbConfig = { mode: "DATABASE_URL", valid: ok, host: `${u.hostname}:${u.port || "3306"}` };
      } catch {
        dbConfig = { mode: "DATABASE_URL", valid: false, host: null, hint: "Chuỗi không hợp lệ: thiếu mysql://, có dấu cách, hoặc mật khẩu có ký tự đặc biệt. Hãy dùng DB_HOST/DB_USER/DB_PASSWORD/DB_NAME." };
      }
    }
  } catch (e) {
    dbConfig = { mode: null, valid: false, error: (e as Error).message };
  }

  return NextResponse.json(
    { status: dbOk ? "ok" : "error", node: process.version, env, dbConfig, database, maintenance: lastMaintenance() },
    { status: dbOk ? 200 : 503, headers },
  );
}
