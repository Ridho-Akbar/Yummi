import { getCurrentUser } from "@/lib/auth";
import { getAvailableProducts, getProductCapacitiesForDate } from "@/features/orders/queries";
import { getSiteSettings } from "@/features/site/queries";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { OrderForm } from "@/components/order/OrderForm";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { CornerOrbitDecor } from "@/components/decor/SectionDecorations";
import { addMonthsToDateString, getWibTodayString } from "@/lib/calendar";

export async function generateMetadata() {
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  return {
    title: `${locale === "id" ? "Pesan" : "Order"} — ${settings.storeInfo.name}`,
  };
}

interface OrderPageProps {
  searchParams: Promise<{ date?: string; product?: string; items?: string }>;
}

export default async function OrderPage({ searchParams }: OrderPageProps) {
  const [params, user, settings, locale] = await Promise.all([
    searchParams,
    getCurrentUser(),
    getSiteSettings(),
    getLocale(),
  ]);
  const dict = getDictionary(locale);
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";

  let minDate = undefined;
  let maxDate = undefined;
  if (!isAdmin) {
    minDate = getWibTodayString();
    maxDate = addMonthsToDateString(minDate, 2);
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

  const [products, capacities] = await Promise.all([
    getAvailableProducts(),
    initialDate ? getProductCapacitiesForDate(initialDate) : Promise.resolve({}),
  ]);

  return (
    <main className="relative min-h-dvh overflow-x-clip bg-surface bg-pattern-grid">
      <PublicHeader
        storeName={settings.storeInfo.name}
        logoUrl={settings.storeInfo.logoUrl}
        showHomeLink
        showMenuLink
      />

      <div className="relative overflow-hidden">
        <CornerOrbitDecor variant="right" />
        <div className="relative z-10 mx-auto mt-3 max-w-5xl px-4 py-4 sm:mt-6 sm:px-6 sm:py-10">
        <div className="mb-5 text-center sm:mb-7">
          <h1 className="font-display text-xl font-bold text-ink sm:text-3xl">
            {dict.order.title}
          </h1>
          <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
            {user
              ? `${dict.order.loggedInPrefix} ${user.displayName ?? ""}! ${dict.order.loggedInSuffix}`
              : dict.order.guestSubtitle}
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
      </div>
    </main>
  );
}