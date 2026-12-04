import Image from "next/image";
import Link from "next/link";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  HomepageProduct,
  HomepageData,
  HomepageCategory,
} from "@/features/homepage/types";
import { HOMEPAGE_CATEGORY_INFO } from "@/features/homepage/types";

interface FeaturedProductsSectionProps {
  data: HomepageData;
}

const DESKTOP_ORDER: HomepageCategory[] = ["latest", "best_seller", "terlaris"];

export function FeaturedProductsSection({
  data,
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
    <section className="overflow-x-clip bg-surface px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
              Kurasi Dapur
            </p>
            <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
              Pilihan Menu Favorit
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-ink-muted sm:text-sm md:text-base">
              Hidangan yang paling sering diulang pesan untuk makan siang tim, syukuran, dan santap keluarga.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex shrink-0 items-center gap-1.5 self-start font-display text-xs font-semibold text-yumm-pink transition-colors hover:text-[#a83415] dark:text-[#F07A56] dark:hover:text-[#f79476] sm:self-auto sm:text-sm"
          >
            Lihat semua menu
            <ArrowRight size={15} strokeWidth={2.2} />
          </Link>
        </div>

        <div
          className={cn(
            "grid items-start gap-4 sm:gap-5",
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
}

function CategoryColumn({ category, products }: CategoryColumnProps) {
  const info = HOMEPAGE_CATEGORY_INFO[category];
  const isFeatured = category === "best_seller";

  return (
    <div
      className={cn(
        "min-w-0 rounded-2xl border p-4 sm:p-5",
        isFeatured
          ? "border-yumm-pink/35 bg-yumm-pink/[0.04] dark:bg-yumm-pink/[0.08]"
          : "border-border-subtle bg-surface-elevated"
      )}
    >
      <header className="mb-3.5 border-b border-border-subtle pb-3">
        <h3
          className={cn(
            "font-display text-base font-bold tracking-tight sm:text-lg",
            isFeatured ? "text-yumm-pink dark:text-[#F07A56]" : "text-ink"
          )}
        >
          {info.label}
        </h3>
        <p className="mt-0.5 text-[11px] text-ink-muted sm:text-xs">
          {info.description}
        </p>
      </header>

      <div className="space-y-2.5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: HomepageProduct }) {
  return (
    <Link
      href={`/order?product=${product.id}`}
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-border-subtle bg-surface-elevated p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-yumm-pink/40 hover:shadow-md sm:p-3"
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-muted sm:h-[72px] sm:w-[72px]">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="72px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-muted/60">
            <UtensilsCrossed size={20} strokeWidth={1.6} />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <p className="line-clamp-2 break-words font-display text-xs font-bold leading-snug text-ink transition-colors group-hover:text-yumm-pink dark:group-hover:text-[#F07A56] sm:text-sm">
          {product.name}
        </p>

        {product.description && (
          <p className="mt-0.5 line-clamp-1 break-words text-[11px] text-ink-muted sm:text-xs">
            {product.description}
          </p>
        )}

        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <p className="font-mono text-xs font-semibold tabular-nums text-yumm-pink dark:text-[#F07A56] sm:text-sm">
            Rp{product.price.toLocaleString("id-ID")}
          </p>
          {product.minOrderQty > 1 && (
            <span className="text-[11px] text-ink-muted">
              · min. {product.minOrderQty} porsi
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}