import Image from "next/image";
import Link from "next/link";
import { Gift } from "lucide-react";
import { effectivePrice, formatVND } from "@/lib/format";
import type { ProductCardData } from "@/lib/queries";
import { site } from "@/lib/site";

export function ProductCard({ product, priority = false }: { product: ProductCardData; priority?: boolean }) {
  const price = effectivePrice(product);
  const onSale = price < product.price;
  const discount = onSale ? Math.round((1 - price / product.price) * 100) : 0;
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-surface transition-all duration-200 hover:border-[#e8590c] hover:shadow-[0_14px_32px_-14px_rgba(232,89,12,0.28)]">
      <Link href={`/${product.slug}/`} className="relative block aspect-[4/5] overflow-hidden bg-surface-muted">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            // Next.js 16: "priority" đã bỏ, dùng preload + fetchPriority cho ảnh nằm ngay màn hình đầu
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
            loading={priority ? "eager" : undefined}
            sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : null}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {onSale && (
            <span className="rounded-md bg-[#dc2626] px-2 py-0.5 text-[11px] font-extrabold text-white shadow">
              -{discount}%
            </span>
          )}
          <span className="rounded-md bg-[#0f766e]/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
            Giao 60–90p
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        {/* Luôn chiếm đủ 2 dòng để mọi thẻ cao bằng nhau, giá thẳng hàng */}
        <h3 className="line-clamp-2 min-h-[2.75em] text-[13px] font-bold leading-snug text-foreground sm:text-[15px]">
          <Link href={`/${product.slug}/`} className="transition-colors hover:text-[#c94a07]">
            {product.name}
          </Link>
        </h3>
        {/* Giá gốc nằm dòng riêng phía trên và luôn chừa chỗ, để thẻ có/không giảm giá cao bằng nhau */}
        <div className="mt-auto flex flex-col pt-2">
          <span className="min-h-4 text-xs leading-4 text-muted line-through" aria-hidden={!onSale || undefined}>
            {onSale ? formatVND(product.price) : ""}
          </span>
          {price > 0 ? (
            <span className="text-[15px] font-extrabold leading-6 text-[#dc2626] sm:text-base">{formatVND(price)}</span>
          ) : (
            <span className="text-sm font-bold leading-6 text-[#0f766e]">Liên hệ báo giá</span>
          )}
          <span className="mt-1 inline-flex items-center gap-1 truncate text-[11px] font-medium text-[#0f766e]">
            <Gift className="size-3 shrink-0" aria-hidden /> Miễn phí thiệp &amp; ảnh Zalo
          </span>
          <div className="mt-2.5 grid grid-cols-[1fr_auto] gap-1.5">
            <Link
              href={`/${product.slug}/`}
              className="flex h-9 items-center justify-center whitespace-nowrap rounded-lg bg-[#e8590c] px-2 text-[11px] font-bold text-white transition-colors hover:bg-[#c94a07] sm:text-xs"
            >
              Đặt ngay
            </Link>
            <a
              href={site.zalo}
              target="_blank"
              rel="noopener"
              aria-label={`Hỏi Zalo mẫu ${product.name}`}
              className="flex h-9 items-center justify-center whitespace-nowrap rounded-lg bg-[#0068ff] px-2 text-[11px] font-bold text-white transition-colors hover:bg-[#0055d4] sm:px-2.5 sm:text-xs"
            >
              Zalo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Lưới sản phẩm. Số cột chọn để hàng luôn đủ: danh mục 24 sản phẩm/trang chia hết cho 2, 3, 4 cột;
 * "four" dành cho khối 4 sản phẩm (2 cột điện thoại, 4 cột từ máy tính bảng).
 */
export function ProductGrid({ products, priorityCount = 0, layout = "default" }: { products: ProductCardData[]; priorityCount?: number; layout?: "default" | "four" }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-5 ${layout === "four" ? "md:grid-cols-4" : "md:grid-cols-3 lg:grid-cols-4"}`}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < priorityCount} />
      ))}
    </div>
  );
}
