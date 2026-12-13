"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/google";

/** Trang cần tải gtag.js ngay (sự kiện mua hàng gửi lúc tải trang). */
const IMMEDIATE = /^\/thanh-toan\/don-hang-da-nhan\//;
const EVENTS = ["pointerdown", "keydown", "touchstart", "scroll", "wheel", "mousemove"] as const;

type W = Window & { __htnTagsLoaded?: boolean };

function inject(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/**
 * Tải gtag.js khi khách thao tác lần đầu (chạm, cuộn, di chuột, gõ phím) hoặc sau 3,5 giây kể từ khi trang tải xong
 * (tránh mất phiên GA4 khi khách đọc số hotline rồi gọi luôn mà không cuộn/bấm, đồng thời vẫn giữ nguyên điểm LCP).
 * Các lệnh gtag/dataLayer gọi trước đó đã nằm trong hàng đợi và được gửi đủ khi file tải xong.
 */
export function DeferredTagLoader({ gaId }: { gaId: string }) {
  useEffect(() => {
    const w = window as W;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = () => {
      if (w.__htnTagsLoaded) return;
      w.__htnTagsLoaded = true;
      if (timer) clearTimeout(timer);
      inject(`https://www.googletagmanager.com/gtag/js?id=${gaId}`);
      EVENTS.forEach((e) => window.removeEventListener(e, load));
      window.removeEventListener("load", scheduleIdle);
    };
    const scheduleIdle = () => {
      if (w.__htnTagsLoaded || timer) return;
      timer = setTimeout(load, 3500);
    };
    // GA4 "generate_lead" khi khách bấm Gọi / Zalo / Messenger (đa số đơn đặt qua kênh này, không qua giỏ hàng)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      const href = a?.getAttribute("href") ?? "";
      const method = href.startsWith("tel:") ? "phone" : /zalo\.me/.test(href) ? "zalo" : /m\.me\/|messenger\.com/.test(href) ? "messenger" : "";
      if (method) {
        load();
        trackEvent("generate_lead", { method, page_path: location.pathname, transport_type: "beacon" });
      }
    };
    document.addEventListener("click", onClick, true);
    if (!w.__htnTagsLoaded) {
      if (IMMEDIATE.test(location.pathname)) {
        load();
      } else {
        EVENTS.forEach((e) => window.addEventListener(e, load, { passive: true, once: true }));
        if (document.readyState === "complete") scheduleIdle();
        else window.addEventListener("load", scheduleIdle, { once: true });
      }
    }
    return () => {
      document.removeEventListener("click", onClick, true);
      if (timer) clearTimeout(timer);
      EVENTS.forEach((e) => window.removeEventListener(e, load));
      window.removeEventListener("load", scheduleIdle);
    };
  }, [gaId]);
  return null;
}
