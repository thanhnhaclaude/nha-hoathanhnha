import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { ZaloIcon } from "./icons";

export function FloatingContact() {
  return (
    <>
      {/* Nút nổi trên máy tính (góc phải dưới) */}
      <div className="fixed bottom-6 right-6 z-30 hidden flex-col gap-3 lg:flex">
        <a
          href={site.zalo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Zalo với shop"
          className="size-12 overflow-hidden rounded-2xl shadow-lg transition-transform hover:scale-105"
        >
          <ZaloIcon className="size-12" />
        </a>
        <a
          href={`tel:${site.phone}`}
          aria-label={`Gọi ${site.phoneDisplay}`}
          className="relative grid size-12 place-items-center rounded-full bg-[#e8590c] text-white shadow-lg transition-transform hover:scale-105"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#e8590c]/40 motion-reduce:hidden" aria-hidden />
          <Phone className="relative size-5" aria-hidden />
        </a>
      </div>

      {/* Thanh chốt đơn dính đáy trên điện thoại (tăng tỷ lệ Gọi / Chat Zalo) */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#e5e7eb] bg-surface/95 p-2 shadow-[0_-8px_24px_-10px_rgba(17,24,39,0.2)] backdrop-blur lg:hidden">
        <a
          href={`tel:${site.phone}`}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#e8590c] text-sm font-extrabold text-white transition-colors hover:bg-[#c94a07]"
        >
          <Phone className="size-4" aria-hidden /> Gọi {site.phoneDisplay}
        </a>
        <a
          href={site.zalo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0068ff] text-sm font-extrabold text-white transition-colors hover:bg-[#0055d4]"
        >
          <MessageCircle className="size-4" aria-hidden /> Chat Zalo ngay
        </a>
      </div>
    </>
  );
}
