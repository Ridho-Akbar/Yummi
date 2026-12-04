import Image from "next/image";
import Link from "next/link";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  HomepageProduct,
  HomepageData,
  HomepageCategory,
} from "@/features/homepage/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface FeaturedProductsSectionProps {
  data: HomepageData;
  dict: Dictionary;
}

const DESKTOP_ORDER: HomepageCategory[] = ["latest", "best_seller", "terlaris"];

export function FeaturedProductsSection({
  data,
  dict,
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
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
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
            className="inline-flex shrink-0 items-center gap-1.5 self-start font-display text-xs font-semibold text-yumm-pink transition-colors hover:text-[#a83415] dark:text-[#F07A56] dark:hover:text-[#f79476] sm:self-auto sm:text-sm"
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
}

function CategoryColumn({ category, products, dict }: CategoryColumnProps) {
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
            isFeatured ? "text-yumm-pink dark:text-[#F07A56]" : "text-ink"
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
          <ProductCard key={product.id} product={product} dict={dict} />
        ))}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  dict,
}: {
  product: HomepageProduct;
  dict: Dictionary;
}) {
  return (
    <Link
      href={`/order?product=${product.id}`}
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-border-subtle bg-surface-elevated p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-yumm-pink/40 hover:shadow-md sm:p-2.5"
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-surface-muted sm:h-[68px] sm:w-[68px]">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="68px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-muted/60">
            <UtensilsCrossed size={18} strokeWidth={1.6} />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <p className="line-clamp-1 break-words font-display text-xs font-bold leading-snug text-ink transition-colors group-hover:text-yumm-pink dark:group-hover:text-[#F07A56] sm:text-sm">
          {product.name}
        </p>

        {product.description && (
          <p className="mt-0.5 line-clamp-1 break-words text-[11px] text-ink-muted">
            {product.description}
          </p>
        )}

        <div className="mt-1 flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
            <p className="font-mono text-xs font-semibold tabular-nums text-yumm-pink dark:text-[#F07A56] sm:text-sm">
              Rp{product.price.toLocaleString("id-ID")}
            </p>
            {product.minOrderQty > 1 && (
              <span className="text-[10px] text-ink-muted">
                · {dict.common.minOrder} {product.minOrderQty}
              </span>
            )}
          </div>
          <span className="shrink-0 rounded-md bg-yumm-pink/10 px-2 py-0.5 font-display text-[10px] font-semibold text-yumm-pink transition-colors group-hover:bg-yumm-pink group-hover:text-white dark:text-[#F07A56]">
            {dict.featured.orderItem}
          </span>
        </div>
      </div>
    </Link>
  );
}