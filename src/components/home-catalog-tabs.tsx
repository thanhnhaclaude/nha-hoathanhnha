"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "./product-card";
import { effectivePrice } from "@/lib/format";
import type { ProductCardData } from "@/lib/queries";

export type HomeTabSection = {
  slug: string;
  title: string;
  items: ProductCardData[];
};

type BudgetKey = "all" | "under600" | "600to1200" | "over1200";

const BUDGETS: { key: BudgetKey; label: string }[] = [
  { key: "all", label: "Tất cả tầm giá" },
  { key: "under600", label: "Dưới 600K" },
  { key: "600to1200", label: "600K – 1,2 triệu" },
  { key: "over1200", label: "Trên 1,2 triệu" },
];

function matchBudget(p: ProductCardData, b: BudgetKey) {
  if (b === "all") return true;
  const price = effectivePrice(p);
  if (price <= 0) return false;
  if (b === "under600") return price < 600_000;
  if (b === "600to1200") return price >= 600_000 && price <= 1_200_000;
  return price > 1_200_000;
}

export function HomeCatalogTabs({ sections }: { sections: HomeTabSection[] }) {
  const [activeSlug, setActiveSlug] = useState(sections[0]?.slug ?? "");
  const [budget, setBudget] = useState<BudgetKey>("all");

  const current = useMemo(() => {
    const found = sections.find((s) => s.slug === activeSlug) ?? sections[0];
    if (!found) return null;
    return {
      ...found,
      items: found.items.filter((p) => matchBudget(p, budget)).slice(0, 8),
    };
  }, [sections, activeSlug, budget]);

  if (!current) return null;

  return (
    <section id="chon-nhanh" aria-labelledby="chon-nhanh-h" className="container-x mt-8 scroll-mt-36">
      <div className="rounded-2xl border border-[#e5e7eb] bg-surface p-3 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] pb-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#e8590c]">Chọn mẫu nhanh</p>
            <h2 id="chon-nhanh-h" className="heading-display mt-0.5 text-2xl sm:text-3xl">
              Mẫu hoa bán chạy theo dịp &amp; ngân sách
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BUDGETS.map((b) => (
              <button
                key={b.key}
                type="button"
                onClick={() => setBudget(b.key)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  budget === b.key ? "bg-[#e8590c] text-white shadow-xs" : "bg-[#f3f4f6] text-[#374151] hover:bg-[#fee2d5] hover:text-[#c94a07]"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Danh mục hoa nổi bật">
            {sections.map((s) => (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={activeSlug === s.slug}
                onClick={() => setActiveSlug(s.slug)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  activeSlug === s.slug ? "bg-[#111827] text-white shadow-xs" : "bg-[#f3f4f6] text-[#374151] hover:bg-[#e5e7eb]"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
          <Link href={`/${current.slug}/`} className="inline-flex items-center gap-1 text-xs font-bold text-[#c94a07] hover:underline sm:text-sm">
            Xem tất cả {current.title} <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        {current.items.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-[#d1d5db] p-8 text-center text-sm text-muted">
            Chưa có mẫu nào trong khoảng giá này ở mục {current.title}. Bấm <strong>Tất cả tầm giá</strong> hoặc{" "}
            <Link href={`/${current.slug}/`} className="font-bold text-[#c94a07] underline">
              xem toàn bộ danh mục
            </Link>
            .
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-5 md:grid-cols-4">
            {current.items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
