import Image from "next/image";
import Link from "next/link";
import { Clock, MessageCircle, Phone, Search, Zap } from "lucide-react";
import { site } from "@/lib/site";
import { mainMenu } from "@/lib/menu";
import { CartButton } from "./cart-button";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 shadow-xs backdrop-blur">
      <div className="bg-gradient-to-r from-[#d9480f] via-[#e8590c] to-[#c92a2a] text-white">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-xs font-semibold sm:text-[13px]">
          <p className="truncate">Đặt trước 19:00 giao hôm nay · Miễn phí giao nội thành 60–90p · Luôn gửi ảnh Zalo trước giao</p>
          <div className="hidden shrink-0 items-center gap-5 md:flex">
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <Zap className="size-3.5" aria-hidden /> 34 tỉnh thành
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden /> {site.hours}
            </span>
            <a href={`tel:${site.phone}`} className="inline-flex items-center gap-1.5 hover:underline">
              <Phone className="size-3.5" aria-hidden /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="container-x flex h-16 items-center gap-2 min-[360px]:gap-3 sm:h-20 sm:gap-5">
        <MobileMenu menu={mainMenu} />
        <Link href="/" className="shrink-0" aria-label={`${site.name} – trang chủ`}>
          <Image src="/brand/logo-thanh-nha.webp" alt={site.name} width={957} height={213} loading="eager" sizes="216px" className="h-7 w-auto min-[360px]:h-9 sm:h-11" />
        </Link>

        <form action="/tim-kiem/" className="relative mx-auto hidden w-full max-w-xl md:block" role="search">
          <label htmlFor="q" className="sr-only">
            Tìm kiếm sản phẩm
          </label>
          <input
            id="q"
            name="q"
            type="search"
            placeholder="Tìm nhanh: kệ hoa khai trương, bó hoa sinh nhật, lan hồ điệp…"
            className="h-11 w-full rounded-xl border-2 border-[#e8590c] bg-surface pl-4 pr-24 text-sm text-foreground placeholder:text-muted/80 focus:outline-none focus:ring-2 focus:ring-[#e8590c]/20"
          />
          <button
            type="submit"
            aria-label="Tìm kiếm"
            className="absolute right-1 top-1 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#e8590c] px-4 text-xs font-bold text-white transition-colors hover:bg-[#c94a07]"
          >
            <Search className="size-3.5" aria-hidden /> Tìm
          </button>
        </form>

        <div className="ml-auto flex items-center gap-2 sm:gap-3 md:ml-0">
          <a
            href={`tel:${site.phone}`}
            className="hidden h-11 items-center gap-2 rounded-xl bg-[#fff4ec] px-3.5 text-sm font-bold text-[#c94a07] ring-1 ring-[#e8590c]/25 transition-colors hover:bg-[#fdeee3] lg:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            <span className="leading-tight">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">Đặt hoa {site.hours}</span>
              <span className="block text-sm font-extrabold text-[#c94a07]">{site.phoneDisplay}</span>
            </span>
          </a>
          <a
            href={site.zalo}
            target="_blank"
            rel="noopener"
            className="hidden h-11 items-center gap-2 rounded-xl bg-[#0068ff] px-4 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#0055d4] xl:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden /> Chat Zalo
          </a>
          <Link href="/tim-kiem/" className="grid size-11 place-items-center rounded-xl text-foreground hover:bg-surface-muted md:hidden" aria-label="Tìm kiếm">
            <Search className="size-5" aria-hidden />
          </Link>
          <CartButton />
        </div>
      </div>

      <nav aria-label="Danh mục chính" className="hidden border-t border-border bg-surface lg:block">
        <ul className="container-x flex items-center justify-between">
          {mainMenu.map((group, i) => (
            <li key={group.slug} className="group relative">
              {group.noPage ? (
                <span tabIndex={0} className="relative flex h-11 cursor-default items-center px-2 text-[13px] font-bold uppercase tracking-wide text-foreground transition-colors after:absolute after:inset-x-2 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-[#e8590c] after:transition-transform after:duration-200 hover:text-[#c94a07] group-hover:after:scale-x-100 group-focus-within:after:scale-x-100 xl:px-3">
                  {group.label}
                </span>
              ) : (
                <Link href={`/${group.slug}/`} className="relative flex h-11 items-center px-2 text-[13px] font-bold uppercase tracking-wide text-foreground transition-colors after:absolute after:inset-x-2 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-[#e8590c] after:transition-transform after:duration-200 hover:text-[#c94a07] group-hover:after:scale-x-100 group-focus-within:after:scale-x-100 xl:px-3">
                  {group.label}
                </Link>
              )}
              <div className={`invisible absolute ${i >= mainMenu.length - 2 ? "right-0" : "left-0"} top-full z-50 w-64 translate-y-1 rounded-2xl border border-border bg-surface p-2 opacity-0 shadow-[0_18px_40px_-16px_rgba(31,26,23,0.3)] transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100`}>
                <ul className="max-h-[70vh] overflow-auto">
                  {group.children.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/${item.slug}/`} className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-[#fff4ec] hover:text-[#c94a07]">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
