import { getCurrentUser } from "@/lib/auth";
import { getAvailableProducts, getProductCapacitiesForDate } from "@/features/orders/queries";
import { getSiteSettings } from "@/features/site/queries";
import { OrderForm } from "@/components/order/OrderForm";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { toDateString } from "@/lib/calendar";

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return { title: `Pesan — ${settings.storeInfo.name}` };
}

interface OrderPageProps {
  searchParams: Promise<{ date?: string; product?: string; items?: string }>;
}

export default async function OrderPage({ searchParams }: OrderPageProps) {
  const params = await searchParams;
  const [user, settings] = await Promise.all([getCurrentUser(), getSiteSettings()]);
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";

  let minDate = undefined;
  let maxDate = undefined;
  if (!isAdmin) {
    const today = new Date();
    const max = new Date();
    max.setMonth(today.getMonth() + 2);
    minDate = toDateString(today);
    maxDate = toDateString(max);
  }

  let initialDate = params.date && /^\d{4}-\d{2}-\d{2}$/.test(params.date) ? params.date : "";
  if (!isAdmin && initialDate) {
    if (initialDate < minDate! || initialDate > maxDate!) {
      initialDate = "";
    }
  }

  let initialItems: { productId: string; qty: number }[] | undefined;
  if (params.items) {
    initialItems = params.items
      .split(",")
      .map((pair) => {
        const [id, qty] = pair.split(":");
        return { productId: id, qty: parseInt(qty, 10) || 1 };
      })
      .filter((i) => i.productId);
  }

  const initialProductId =
    params.product && /^[0-9a-f-]{36}$/i.test(params.product) ? params.product : undefined;

  const products = await getAvailableProducts();
  const capacities = initialDate ? await getProductCapacitiesForDate(initialDate) : {};

  return (
    <main className="min-h-dvh overflow-x-clip bg-surface">
      <PublicHeader
        storeName={settings.storeInfo.name}
        backUrl="/menu"
        backLabel="Menu"
      />

      <div className="mx-auto mt-3 max-w-5xl px-4 py-4 sm:mt-6 sm:px-6 sm:py-10">
        <div className="mb-5 text-center sm:mb-7">
          <h1 className="font-display text-xl font-bold text-ink sm:text-3xl">
            Selesaikan pesananmu
          </h1>
          <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
            {user
              ? `Hai ${user.displayName ?? "kamu"}! Cek kembali pesananmu.`
              : "Kamu belum login. Isi sandi akses dari admin untuk lanjut."}
          </p>
        </div>

        <OrderForm
          products={products}
          initialDate={initialDate}
          initialProductId={initialProductId}
          initialItems={initialItems}
          isLoggedIn={!!user}
          initialCapacities={capacities}
          minDate={minDate}
          maxDate={maxDate}
        />
      </div>
    </main>
  );
}