"use server";

import { after } from "next/server";
import { sendNewOrderEmails } from "@/lib/mailer";
import { createOrder } from "@/lib/orders";
import { checkRateLimit, verifyTurnstile } from "@/lib/rate-limit";

export type PlaceOrderResult =
  | { ok: true; code: string; accessToken: string }
  | { ok: false; message: string; errors: Record<string, string[] | undefined> };

export async function placeOrder(input: unknown): Promise<PlaceOrderResult> {
  try {
    const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;

    // 1) Ô ẩn bẫy bot (honeypot): người dùng thật không bao giờ điền trường này
    if (typeof raw.website === "string" && raw.website.trim().length > 0) {
      return { ok: false, message: "Yêu cầu không hợp lệ. Vui lòng tải lại trang và thử lại.", errors: {} };
    }

    // 2) Giới hạn 8 đơn / 15 phút theo IP hash (chống spam đơn và spam gửi email)
    const rl = await checkRateLimit("place-order", 8, 15 * 60 * 1000);
    if (!rl.allowed) {
      return {
        ok: false,
        message: "Bạn vừa gửi quá nhiều yêu cầu đặt hoa. Vui lòng đợi ít phút hoặc gọi hotline 0396.72.73.74 để đặt ngay.",
        errors: {},
      };
    }

    // 3) Xác thực Cloudflare Turnstile khi đã bật TURNSTILE_SECRET_KEY trên máy chủ
    const turnstileToken = typeof raw.turnstileToken === "string" ? raw.turnstileToken : undefined;
    if (!(await verifyTurnstile(turnstileToken))) {
      return { ok: false, message: "Vui lòng xác nhận chống bot trước khi gửi đơn.", errors: {} };
    }

    const res = await createOrder(input);
    if (!res.ok) return { ok: false, message: res.message, errors: res.errors };
    after(() => sendNewOrderEmails(res.orderId));
    return { ok: true, code: res.code, accessToken: res.accessToken };
  } catch (e) {
    console.error("placeOrder", e);
    return { ok: false, message: "Hệ thống đang bận, vui lòng thử lại hoặc gọi hotline để đặt hoa.", errors: {} };
  }
}
