import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProducts } from "@/features/products/queries";
import { getProductCapacitiesForDate } from "@/features/orders/queries";
import { getWibTodayString } from "@/lib/calendar";
import { ProductModal } from "@/components/admin/ProductModal";
import { AdminProductsClient } from "@/components/admin/AdminProductsClient";
import { AdminGridContentSkeleton } from "@/components/ui/PageSkeleton";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Produk — Admin" : "Products — Admin",
  };
}

export default async function AdminProductsPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <div className="space-y-4 sm:space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
            {isId ? "Produk" : "Products"}
          </h1>
          <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
            {isId
              ? "Kelola daftar menu, stok siap kirim, dan kuota masak harian."
              : "Manage menu dishes, ready stock, and daily cooking quota."}
          </p>
        </div>

        <ProductModal
          trigger={
            <button
              type="button"
              className="whitespace-nowrap rounded-yumm bg-yumm-pink px-4 py-2 font-display text-xs font-semibold text-white transition-colors hover:bg-yumm-coral sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {isId ? "+ Tambah produk" : "+ Add Dish"}
            </button>
          }
        />
      </header>

      <Suspense fallback={<AdminGridContentSkeleton cards={6} />}>
        <ProductsContent isId={isId} />
      </Suspense>
    </div>
  );
}

async function ProductsContent({ isId }: { isId: boolean }) {
  const todayWib = getWibTodayString();
  const [products, todayCapacities] = await Promise.all([
    getAllProducts(),
    getProductCapacitiesForDate(todayWib),
  ]);

  return (
    <div className="space-y-3">
      <p className="text-xs text-ink-muted sm:text-sm">
        {isId
          ? `${products.length} produk terdaftar.`
          : `${products.length} listed dishes.`}
      </p>
      <AdminProductsClient
        products={products}
        todayCapacities={todayCapacities}
      />
    </div>
  );
}