import "server-only";
import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { db, seoMeta } from "./db";
import { site } from "./site";

/** Đường dẫn chuẩn có dấu "/" cuối, giống WordPress cũ. */
export function canonicalPath(slug?: string) {
  return slug ? `/${slug}/` : "/";
}

/**
 * Metadata cho một đường dẫn: ưu tiên tiêu đề / mô tả / robots chép từ website cũ (bảng seo_meta),
 * thiếu thì dùng giá trị mặc định truyền vào.
 */
export async function seoMetadata(path: string, fallback: { title: string; description?: string; noindex?: boolean } & Metadata): Promise<Metadata> {
  const [row] = await db.select().from(seoMeta).where(eq(seoMeta.path, path)).limit(1);
  const { title, description, noindex, ...rest } = fallback;
  const noIndex = row?.robots ? /noindex/i.test(row.robots) : noindex;
  // Bỏ mô tả mặc định vô nghĩa của WordPress (vd. "Sản phẩm Archive")
  // …và mô tả chép y nguyên tiêu đề (vd. "Hoa Khai Trương - Biển Xanh - KT120") hoặc đoạn khuyến mãi chung của web cũ
  const oldDesc =
    row?.description && !/\barchive\b/i.test(row.description) && row.description.trim() !== row.title?.trim() && !/^ưu đãi đặc biệt/i.test(row.description.trim())
      ? row.description
      : null;
  const desc = shortDescription(oldDesc || description);
  // Chuẩn hóa Title 45–60 ký tự theo Google SEO Starter Guide:
  // 1) Bỏ đuôi " | Hoa Thanh Nhã" bị lặp khi tiêu đề đã chứa tên thương hiệu "Thanh Nhã" và vượt 60 ký tự.
  // 2) Nếu fallback title đã dài (> 44 ký tự) và đã có "Thanh Nhã" thì dùng nguyên văn không nối đuôi làm quá 60 ký tự.
  const brandSuffix = ` | ${site.name}`;
  const cleanBrandRepeat = (raw: string) => {
    const t = raw.trim();
    if (t.length > 60 && t.endsWith(brandSuffix)) {
      const base = t.slice(0, -brandSuffix.length).trim();
      if (/thanh nhã/i.test(base)) return base;
    }
    return t;
  };
  const rawCustomTitle = row?.title ? cleanBrandRepeat(row.title) : null;
  // Nếu tiêu đề cũ trong seo_meta quá ngắn (< 36 ký tự, thường là SP chỉ có mã như "Hoa Giỏ - HG001 | Hoa Thanh Nhã")
  // trong khi tiêu đề tự tạo đã giàu thông tin loại/dịp hơn thì ưu tiên bản giàu thông tin (chuẩn 45–60 ký tự).
  const customTitle =
    rawCustomTitle && rawCustomTitle.length < 36 && title.length + brandSuffix.length <= 60 && title.length > rawCustomTitle.replace(brandSuffix, "").length + 4
      ? null
      : rawCustomTitle;
  const useAbsoluteFallback = !customTitle && title.length > 44 && /thanh nhã/i.test(title);
  const fullTitle = customTitle || (useAbsoluteFallback ? title : `${title}${brandSuffix}`);
  return {
    ...rest,
    title: customTitle ? { absolute: customTitle } : useAbsoluteFallback ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path, ...rest.alternates },
    // Ghi đầy đủ thẻ chia sẻ (Facebook, Zalo…) cho mọi trang; openGraph của trang con thay thế hoàn toàn của layout
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: site.name,
      images: [DEFAULT_OG_IMAGE],
      ...rest.openGraph,
      title: fullTitle,
      description: desc,
      url: path,
    } as Metadata["openGraph"],
    twitter: { card: "summary_large_image", title: fullTitle, description: desc },
    robots: noIndex ? { index: false, follow: true } : rest.robots,
  };
}

const DEFAULT_OG_IMAGE = "/brand/banner2.webp";

/** Google chỉ hiển thị ~160 ký tự mô tả: cắt gọn tại ranh giới từ (mô tả cũ của một số trang dài hơn 3.000 ký tự). */
function shortDescription(text: string | null | undefined, max = 160) {
  const t = (text ?? "").replace(/\s+/g, " ").trim();
  if (!t) return undefined;
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const i = cut.lastIndexOf(" ");
  return `${(i > 100 ? cut.slice(0, i) : cut).replace(/[\s,.;:–-]+$/, "")}…`;
}

/**
 * Trang phân trang (?page=2…): canonical trỏ về chính trang đó và tiêu đề có " - Trang N",
 * để Google index được sản phẩm ở các trang sau và không báo trùng tiêu đề với trang 1.
 */
export function paginated(meta: Metadata, path: string, page: number): Metadata {
  if (page <= 1) return meta;
  const label = ` - Trang ${page}`;
  const t = meta.title;
  let title = meta.title;
  if (typeof t === "string") title = t + label;
  else if (t && typeof t === "object" && "absolute" in t) {
    const i = t.absolute.lastIndexOf(" | ");
    title = { absolute: i > 0 ? t.absolute.slice(0, i) + label + t.absolute.slice(i) : t.absolute + label };
  }
  return { ...meta, title, alternates: { ...meta.alternates, canonical: `${path}?page=${page}` } };
}
