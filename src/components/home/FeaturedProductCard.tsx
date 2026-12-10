"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Expand, UtensilsCrossed } from "lucide-react";
import { ImageViewerModal } from "@/components/ui/ImageViewerModal";
import type { HomepageProduct } from "@/features/homepage/types";

interface FeaturedProductCardProps {
  product: HomepageProduct;
  orderLabel: string;
  minOrderLabel: string;
}

export function FeaturedProductCard({
  product,
  orderLabel,
  minOrderLabel,
}: FeaturedProductCardProps) {
  const [viewerOpen, setViewerOpen] = useState(false);

  return (
    <>
      <div className="group flex min-w-0 items-center gap-3 rounded-xl border border-border-subtle bg-surface-elevated p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-yumm-pink/40 hover:shadow-md sm:p-2.5">
        {product.imageUrl ? (
          <button
            type="button"
            onClick={() => setViewerOpen(true)}
            aria-label={`Lihat gambar ${product.name}`}
            className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-surface-muted focus-visible:outline-2 focus-visible:outline-yumm-pink sm:h-[68px] sm:w-[68px]"
          >
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="68px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-md bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100"
            >
              <Expand size={10} strokeWidth={2.5} />
            </span>
          </button>
        ) : (
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-muted text-ink-muted/60 sm:h-[68px] sm:w-[68px]">
            <UtensilsCrossed size={18} strokeWidth={1.6} />
          </div>
        )}

        <Link
          href={`/order?product=${product.id}`}
          className="flex min-w-0 flex-1 flex-col justify-center"
        >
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
                  · {minOrderLabel} {product.minOrderQty}
                </span>
              )}
            </div>
            <span className="shrink-0 rounded-md bg-yumm-pink/10 px-2 py-0.5 font-display text-[10px] font-semibold text-yumm-pink transition-colors group-hover:bg-yumm-pink group-hover:text-white dark:text-[#F07A56]">
              {orderLabel}
            </span>
          </div>
        </Link>
      </div>

      {viewerOpen && product.imageUrl && (
        <ImageViewerModal
          items={[
            {
              src: product.imageUrl,
              alt: product.name,
              title: product.name,
              subtitle: `Rp${product.price.toLocaleString("id-ID")}`,
            },
          ]}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </>
  );
}
