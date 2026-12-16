import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  Check,
  Flower2,
  HandCoins,
  MessageCircle,
  Phone,
  Receipt,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { upcomingOccasion } from "@/lib/occasions";
import { ProductCard } from "@/components/product-card";
import { HomeCatalogTabs } from "@/components/home-catalog-tabs";
import { homeSections } from "@/lib/menu";
import { ReadMore } from "@/components/read-more";
import { getCategoryBySlug, getHomeSeo, getProductsInCategory } from "@/lib/queries";
import { cleanHtml } from "@/lib/sanitize";
import { site, storeAreas } from "@/lib/site";

// Khách tìm hoa theo dịp tặng, không theo kiểu cắm: đưa thẳng tới đúng danh mục
const occasions = [
  { href: "/hoa-khai-truong/", title: "Hoa Khai Trương", text: "Kệ, giỏ từ 450K", icon: "/brand/cat-khai-truong.webp" },
  { href: "/hoa-sinh-nhat/", title: "Hoa Sinh Nhật", text: "Bó, giỏ tặng đẹp", icon: "/brand/cat-sinh-nhat.webp" },
  { href: "/hoa-chia-buon/", title: "Hoa Chia Buồn", text: "Vòng hoa giao gấp", icon: "/brand/cat-chia-buon.webp" },
  { href: "/lan-ho-diep/", title: "Lan Hồ Điệp", text: "Quà biếu sang trọng", icon: "/brand/cat-lan-ho-diep.webp" },
  { href: "/hoa-tinh-yeu/", title: "Hoa Tình Yêu", text: "Hồng đỏ, tulip, baby", icon: "/brand/cat-tinh-yeu.webp" },
  { href: "/hoa-gio/", title: "Giỏ Hoa Bàn", text: "Gọn đẹp, tiện trưng", icon: "/brand/cat-hoa-gio.webp" },
];

const quickBudgetLinks = [
  { href: "/gio-hoa-khai-truong-200k/", label: "Giỏ giá rẻ" },
  { href: "/gio-hoa-khai-truong-300k/", label: "Dưới 1 triệu" },
  { href: "/lang-hoa-khai-truong-500k/", label: "Lẵng khai trương" },
  { href: "/hoa-tang-me/", label: "Tặng mẹ" },
  { href: "/hoa-tang-sep/", label: "Tặng sếp" },
  { href: "/hoa-mung-tot-nghiep/", label: "Tốt nghiệp" },
];

const trustCards = [
  { icon: Camera, title: "Gửi ảnh thật qua Zalo", desc: "Duyệt ảnh hoa & băng rôn trước giao" },
  { icon: Zap, title: "Giao nhanh 60–90 phút", desc: "Miễn phí nội thành · đặt trước 19:00" },
  { icon: ShieldCheck, title: "Đổi trả 100% trong 24h", desc: "Giống mẫu ~95%, hoàn tiền nếu héo" },
  { icon: Receipt, title: "Xuất hóa đơn đỏ VAT", desc: "VietQR/COD · giá chưa gồm VAT 8–10%" },
];

const reasons = [
  { icon: Flower2, title: "Hoa tươi mỗi ngày", text: "Nhập hoa mới hằng ngày từ nhà vườn, cam kết tươi lâu." },
  { icon: BadgeCheck, title: "Đúng mẫu ~95%, gửi ảnh trước", text: "Thợ cắm hoa trực tiếp và gửi ảnh thật qua Zalo duyệt trước khi giao." },
  { icon: Users, title: "Thợ cắm hoa tay nghề cao", text: "Đội ngũ florist giàu kinh nghiệm tại hơn 20 cửa hàng, tư vấn tận tâm." },
  { icon: Wallet, title: "Thanh toán VietQR & COD", text: "Chuyển khoản mã VietQR hoặc tiền mặt khi nhận hoa, có xuất hóa đơn VAT." },
  { icon: HandCoins, title: "Giá minh bạch quanh năm", text: "Nguồn hoa ổn định giúp giữ mức giá rõ ràng, miễn phí thiệp & băng rôn." },
  { icon: Truck, title: "Giao hoa toàn quốc", text: "Mạng lưới cửa hàng và đối tác trên khắp 34 tỉnh thành (63 tỉnh cũ)." },
];

/** Link Google Maps tìm theo tên + địa chỉ */
const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

function homeJsonLd() {
  const org = `${site.url}/#organization`;
  const contact = { telephone: "+84" + site.phone.replace(/^0/, ""), openingHours: "Mo-Su 06:00-21:00", priceRange: "300.000₫ - 5.000.000₫" };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, alternateName: ["Shop hoa tươi Thanh Nhã", "Hoa Thanh Nhã"], inLanguage: "vi-VN", publisher: { "@id": org } },
      {
        "@type": "Florist",
        "@id": org,
        name: site.name,
        url: `${site.url}/`,
        logo: `${site.url}/brand/logo-thanh-nha.png`,
        image: `${site.url}/brand/banner2.webp`,
        description: site.description,
        email: site.email,
        sameAs: [site.zalo, ...site.socials.map((s) => s.href)],
        areaServed: { "@type": "Country", name: "Việt Nam" },
        ...contact,
        address: { "@type": "PostalAddress", streetAddress: site.stores[0].addresses[0], addressLocality: site.stores[0].city, addressCountry: "VN" },
      },
      ...site.stores.flatMap((store) =>
        store.addresses.map((a) => {
          const [city, street] = a.includes(": ") ? a.split(": ") : [store.city, a];
          const areaSlug = Object.entries(storeAreas).find(([, v]) => v.street === street)?.[0];
          return {
            "@type": "Florist",
            name: `${site.name} – ${street}`,
            parentOrganization: { "@id": org },
            url: areaSlug ? `${site.url}/${areaSlug}/` : `${site.url}/dia-diem/`,
            image: `${site.url}/brand/banner2.webp`,
            ...contact,
            address: { "@type": "PostalAddress", streetAddress: street, addressLocality: city, addressCountry: "VN" },
            hasMap: mapUrl(`${site.name} ${street}, ${city}`),
          };
        }),
      ),
    ],
  };
}

/** Hero Chuyển đổi cao (Phiên bản 3): Trái = Banner cam kết & ảnh LCP, Phải = Hộp chọn dịp & ngân sách trong 5 giây */
function HeroConversion() {
  return (
    <section aria-labelledby="hero-h" className="container-x pt-4 sm:pt-5">
      <div className="grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1f2937] via-[#111827] to-[#1f3a32] p-5 text-white shadow-lg sm:p-8">
          <div className="grid items-center gap-6 sm:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#e8590c] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
                <Zap className="size-3.5" aria-hidden /> Giao siêu tốc 60–90 phút
              </span>
              <h1 id="hero-h" className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Đặt Hoa Tươi Online — Xem Ảnh Thật Trước Khi Giao
              </h1>
              <ul className="mt-4 space-y-2 text-sm text-white/90">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#34d399]" aria-hidden />
                  <span>Miễn phí giao nội thành · 20+ chi nhánh, phủ 34 tỉnh thành</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#34d399]" aria-hidden />
                  <span>Miễn phí thiệp &amp; băng rôn · Có xuất hóa đơn đỏ VAT 8–10%</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#34d399]" aria-hidden />
                  <span>Đổi trả / hoàn 100% trong 24h nếu hoa héo hoặc sai mẫu</span>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="#chon-nhanh"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#e8590c] px-5 text-sm font-bold text-white shadow transition-colors hover:bg-[#c94a07]"
                >
                  Chọn mẫu ngay <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href={site.zalo}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0068ff] px-5 text-sm font-bold text-white shadow transition-colors hover:bg-[#0055d4]"
                >
                  <MessageCircle className="size-4" aria-hidden /> Gửi mẫu thật qua Zalo
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border-2 border-white/15">
              {/* Ảnh lớn nhất màn hình đầu (LCP): tải ngay, giải mã đồng bộ */}
              <Image
                src="/brand/hero-gio-hoa.webp"
                alt="Giỏ hoa hồng phấn, cẩm tú cầu và cúc tana của Hoa Thanh Nhã"
                width={880}
                height={833}
                preload
                fetchPriority="high"
                decoding="sync"
                sizes="(min-width: 1024px) 340px, 88vw"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Hộp Chọn Dịp + Nhu Cầu Nhanh trong 5 giây */}
        <div id="dip" className="flex scroll-mt-36 flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-surface p-5 shadow-xs">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#e8590c]">Tìm mẫu nhanh trong 5 giây</p>
            <h2 className="mt-1 font-display text-xl font-bold text-foreground">Bạn tặng hoa cho dịp nào?</h2>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {occasions.map((o) => (
                <li key={o.href} className="h-full">
                  <Link
                    href={o.href}
                    className="flex h-full items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-2 text-xs font-bold text-foreground transition hover:border-[#e8590c] hover:bg-[#fff4ec] hover:text-[#c94a07]"
                  >
                    <Image src={o.icon} alt={`${o.title} – ${o.text}`} width={40} height={40} className="size-9 shrink-0 rounded-lg object-cover" />
                    <span className="min-w-0 leading-tight">
                      <span className="block truncate">{o.title.replace("Hoa ", "")}</span>
                      <span className="mt-0.5 block truncate text-[11px] font-normal text-muted">{o.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 border-t border-[#f0f1f3] pt-3.5">
            <p className="text-xs font-bold text-muted">Xem nhanh theo nhu cầu:</p>
            <ul className="mt-2 grid grid-cols-3 gap-1.5">
              {quickBudgetLinks.map((q) => (
                <li key={q.href}>
                  <Link
                    href={q.href}
                    className="flex h-8 items-center justify-center truncate rounded-lg bg-[#f3f4f6] px-2 text-center text-[11px] font-semibold text-[#374151] transition hover:bg-[#fee2d5] hover:text-[#c94a07] sm:text-xs"
                  >
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Nội dung trang chủ */
export async function HomeView() {
  const seoHtmlPromise = getHomeSeo().catch(() => null);
  const rawSections = await Promise.all(
    homeSections.map(async (s) => {
      const category = await getCategoryBySlug(s.slug);
      if (!category) return null;
      const { items } = await getProductsInCategory(category, { perPage: 16 });
      return { ...s, items };
    }),
  ).catch(() => [] as null[]);

  // Khử trùng mẫu giữa các danh mục; giữ 8 mẫu/nhóm cho bộ lọc nhanh & 4 mẫu cho các mục chi tiết bên dưới
  const shown = new Set<number>();
  const allSections: { slug: string; title: string; items: Awaited<ReturnType<typeof getProductsInCategory>>["items"] }[] = [];
  for (const s of rawSections) {
    if (!s) continue;
    const unique = s.items.filter((p) => !shown.has(p.id)).slice(0, 8);
    unique.forEach((p) => shown.add(p.id));
    if (unique.length > 0) allSections.push({ slug: s.slug, title: s.title, items: unique });
  }

  const seoHtml = await seoHtmlPromise;
  const occasion = upcomingOccasion();

  return (
    <div className="bg-[#f5f6f8]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd()).replace(/</g, "\\u003c") }} />
      <HeroConversion />

      {/* 4 Cam kết nổi bật ngay dưới Hero */}
      <section aria-label="Cam kết dịch vụ Hoa Thanh Nhã" className="container-x mt-5">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {trustCards.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="flex h-full items-start gap-2.5 rounded-xl border border-[#e5e7eb] bg-surface p-3.5 shadow-2xs sm:gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#fff4ec] text-[#e8590c]">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-foreground sm:text-sm">{title}</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-muted sm:text-xs">{desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {occasion && (
        <section aria-label="Dịp tặng hoa sắp tới" className="container-x mt-5">
          <Link href={occasion.href} className="group flex items-center justify-between gap-4 rounded-xl border border-[#e8590c]/25 bg-[#fff4ec] px-5 py-3.5 transition hover:border-[#e8590c]">
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-[#c94a07]">Dịp sắp tới</span>
              <span className="mt-0.5 block font-bold text-foreground">{occasion.label}</span>
              <span className="block text-sm text-muted">{occasion.text}</span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-[#c94a07] transition group-hover:translate-x-1" aria-hidden />
          </Link>
        </section>
      )}

      {/* Bộ lọc nhanh theo Dịp + Ngân sách */}
      {allSections.length > 0 && <HomeCatalogTabs sections={allSections.slice(0, 4)} />}

      {/* Các khối danh mục đầy đủ bên dưới (giữ 100% link nội bộ & sản phẩm crawlable cho SEO) */}
      {allSections.map((s, i) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="container-x defer-render mt-12 scroll-mt-36">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#e8590c]">Cắm mới mỗi ngày</p>
              <h2 id={`${s.slug}-h`} className="heading-display mt-0.5 text-2xl sm:text-3xl">
                {s.title}
              </h2>
            </div>
            <Link
              href={`/${s.slug}/`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#d1d5db] bg-surface px-4 py-2 text-xs font-bold text-foreground transition hover:border-[#e8590c] hover:text-[#c94a07] sm:text-sm"
            >
              Xem tất cả <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {s.items.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {i === 1 && (
            <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#0f766e] to-[#115e59] p-6 text-white shadow-md sm:flex-row sm:p-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#fde047]">Cần đặt hoa gấp giao ngay trong 60–90 phút?</p>
                <p className="mt-1 font-display text-2xl font-bold sm:text-3xl">Nhắn Zalo nhận ngay 5 ảnh mẫu thật sẵn hoa tại chi nhánh gần bạn</p>
                <p className="mt-1.5 text-sm text-white/85">Có cửa hàng tại TP.HCM (24 CN), Hà Nội (12 CN), Đà Nẵng, Đồng Nai và 34 tỉnh thành.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <a
                  href={site.zalo}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#0068ff] px-6 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#0055d4]"
                >
                  <MessageCircle className="size-4" aria-hidden /> Chat Zalo ngay
                </a>
                <a
                  href={`tel:${site.phone}`}
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-extrabold text-[#0f766e] shadow-lg transition hover:bg-white/90"
                >
                  <Phone className="size-4" aria-hidden /> {site.phoneDisplay}
                </a>
              </div>
            </div>
          )}
        </section>
      ))}

      <section aria-labelledby="why-h" className="defer-render mt-14 border-t border-[#e5e7eb] bg-surface py-14">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#e8590c]">Vì sao chọn Thanh Nhã</p>
            <h2 id="why-h" className="heading-display mt-2 text-3xl sm:text-4xl">
              Hơn 10 năm trao gửi yêu thương
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Thành lập từ tháng 10/2012, Hoa Thanh Nhã đã mở rộng hệ thống chi nhánh ra toàn quốc với cam kết ảnh hoa thật qua Zalo trước khi giao và đổi trả minh bạch trong 24 giờ.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-5">
                <span className="grid size-10 place-items-center rounded-lg bg-[#fff4ec] text-[#e8590c]">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-3 font-bold text-foreground">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {seoHtml && (
        <section aria-label="Về chúng tôi" className="bg-surface pb-14">
          <div className="container-x max-w-4xl">
            <ReadMore html={cleanHtml(seoHtml)} collapsedHeight={260} />
          </div>
        </section>
      )}
    </div>
  );
}
