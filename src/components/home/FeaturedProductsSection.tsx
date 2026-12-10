import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { FeaturedProductCard } from "./FeaturedProductCard";
import type {
  HomepageProduct,
  HomepageData,
  HomepageCategory,
} from "@/features/homepage/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";

interface FeaturedProductsSectionProps {
  data: HomepageData;
  dict: Dictionary;
  locale: Locale;
}

const DESKTOP_ORDER: HomepageCategory[] = ["latest", "best_seller", "terlaris"];

export function FeaturedProductsSection({
  data,
  dict,
  locale,
}: FeaturedProductsSectionProps) {
  const categoryMap: Record<HomepageCategory, HomepageProduct[]> = {
    latest: data.latest,
    best_seller: data.bestSeller,
    terlaris: data.terlaris,
  };

  const activeCategories = DESKTOP_ORDER.filter(
    (cat) => categoryMap[cat].length > 0
  );
  if (activeCategories.length === 0) return null;

  return (
    <section className="overflow-x-clip bg-surface px-4 py-8 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-col gap-2.5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-accent sm:text-xs">
              {dict.featured.kicker}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
              {dict.featured.title}
            </h2>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm md:text-base">
              {dict.featured.subtitle}
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex shrink-0 items-center gap-1.5 self-start font-display text-xs font-semibold text-yumm-pink transition-colors hover:text-yumm-hover dark:text-yumm-accent dark:hover:text-yumm-accent sm:self-auto sm:text-sm"
          >
            {dict.featured.viewAllMenu}
            <ArrowRight size={15} strokeWidth={2.2} />
          </Link>
        </div>

        <div
          className={cn(
            "grid items-start gap-3.5 sm:gap-5",
            activeCategories.length === 1
              ? "grid-cols-1"
              : activeCategories.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
          )}
        >
          {activeCategories.map((category) => (
            <CategoryColumn
              key={category}
              category={category}
              products={categoryMap[category]}
              dict={dict}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CategoryColumnProps {
  category: HomepageCategory;
  products: HomepageProduct[];
  dict: Dictionary;
  locale: Locale;
}

function CategoryColumn({
  category,
  products,
  dict,
  locale,
}: CategoryColumnProps) {
  const info = dict.featured.categories[category];
  const isFeatured = category === "best_seller";

  return (
    <div
      className={cn(
        "min-w-0 rounded-2xl border p-3.5 sm:p-5",
        isFeatured
          ? "border-yumm-pink/35 bg-yumm-pink/[0.04] dark:bg-yumm-pink/[0.08]"
          : "border-border-subtle bg-surface-elevated"
      )}
    >
      <header className="mb-3 border-b border-border-subtle pb-2.5">
        <h3
          className={cn(
            "font-display text-sm font-bold tracking-tight sm:text-lg",
            isFeatured ? "text-yumm-accent" : "text-ink"
          )}
        >
          {info.label}
        </h3>
        <p className="mt-0.5 text-[11px] text-ink-muted sm:text-xs">
          {info.description}
        </p>
      </header>

      <div className="space-y-2">
        {products.map((product) => (
          <FeaturedProductCard
            key={product.id}
            product={product}
            orderLabel={dict.featured.orderItem}
            minOrderLabel={dict.common.minOrder}
            locale={locale}
          />
        ))}
      </div>
    </div>
  );
}