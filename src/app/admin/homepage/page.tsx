import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  getAllPins,
  getAllProductsForPin,
} from "@/features/homepage/queries";
import { getSiteSettings } from "@/features/site/queries";
import { getLocale } from "@/lib/i18n/server";
import { HomepagePinManager } from "@/components/admin/homepage/HomepagePinManager";
import { AdminGridContentSkeleton } from "@/components/ui/PageSkeleton";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Produk Unggulan — Admin" : "Featured Dishes — Admin",
  };
}

export default async function AdminHomepagePage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <Link
          href="/admin/settings?tab=homepage"
          className="inline-flex items-center gap-1.5 text-xs text-ink-muted underline-offset-4 hover:text-yumm-pink hover:underline"
        >
          {isId ? "Pengaturan Beranda" : "Homepage Settings"}
        </Link>
        <h1 className="mt-1.5 font-display text-xl font-bold text-ink sm:mt-2 sm:text-2xl">
          {isId ? "Produk Unggulan" : "Featured Dishes"}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId
            ? "Pin produk tertentu untuk tampil di homepage. Slot yang dikosongkan diisi otomatis oleh sistem."
            : "Pin specific dishes on the homepage. Empty slots fill automatically."}
        </p>
      </header>

      <Suspense fallback={<AdminGridContentSkeleton cards={3} />}>
        <HomepagePinsContent isId={isId} />
      </Suspense>
    </div>
  );
}

async function HomepagePinsContent({ isId }: { isId: boolean }) {
  const [pins, products, settings] = await Promise.all([
    getAllPins(),
    getAllProductsForPin(),
    getSiteSettings(),
  ]);

  const counts = {
    latest: settings.homepageConfig.latestCount,
    terlaris: settings.homepageConfig.terlarisCount,
    best_seller: settings.homepageConfig.bestSellerCount,
  };

  if (products.length === 0) {
    return (
      <div className="rounded-yumm-lg border border-dashed border-border-subtle bg-surface-elevated px-4 py-12 text-center">
        <p className="text-sm text-ink-muted">
          {isId
            ? "Belum ada produk aktif. Tambahkan produk dulu di "
            : "No active dishes yet. Add dishes in "}
          <Link
            href="/admin/products"
            className="font-semibold text-yumm-pink underline-offset-4 hover:underline"
          >
            {isId ? "Kelola Produk" : "Products"}
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <HomepagePinManager
      initialPins={pins}
      products={products}
      categoryCounts={counts}
    />
  );
}
