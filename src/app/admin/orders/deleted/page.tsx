import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getDeletedOrders } from "@/features/orders/queries";
import { RestoreOrderButton } from "@/components/admin/RestoreOrderButton";
import { AdminTableContentSkeleton } from "@/components/ui/PageSkeleton";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/types";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Pesanan Dihapus — Admin" : "Deleted Orders — Admin",
  };
}

export default async function DeletedOrdersPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <Link
          href="/admin/orders"
          className="mb-1.5 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-yumm-pink hover:underline"
        >
          {isId ? "← Daftar Pesanan" : "← Orders List"}
        </Link>
        <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
          {isId ? "Sampah Pesanan" : "Deleted Orders"}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId
            ? "Daftar pesanan yang telah dihapus. Kamu bisa memulihkannya kembali."
            : "Orders moved to trash. You can restore them at any time."}
        </p>
      </header>

      <Suspense fallback={<AdminTableContentSkeleton rows={4} />}>
        <DeletedOrdersContent locale={locale} />
      </Suspense>
    </div>
  );
}

async function DeletedOrdersContent({ locale }: { locale: Locale }) {
  const orders = await getDeletedOrders();
  const isId = locale === "id";
  const dateFmt = isId ? "id-ID" : "en-US";

  if (orders.length === 0) {
    return (
      <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-6 text-center shadow-sm sm:p-8">
        <p className="text-xs text-ink-muted sm:text-sm">
          {isId ? "Tidak ada pesanan yang dihapus." : "Trash is empty."}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-2.5 md:hidden">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex items-center justify-between gap-3 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-3.5 shadow-sm"
          >
            <div className="min-w-0 flex-1">
              <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-semibold text-ink">
                {order.orderCode}
              </span>
              <p className="mt-1.5 truncate font-display text-xs font-semibold text-ink">
                {order.customerName}
              </p>
              <p className="truncate text-[11px] text-ink-muted">
                {order.customerPhone} ·{" "}
                {new Date(order.orderDate).toLocaleDateString(dateFmt)}
              </p>
            </div>
            <div className="shrink-0">
              <RestoreOrderButton orderId={order.id} />
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-yumm-lg border border-border-subtle bg-surface-elevated shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-muted">
              <tr className="text-left text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                <th className="px-4 py-3">{isId ? "Kode" : "Code"}</th>
                <th className="px-4 py-3">
                  {isId ? "Pelanggan" : "Customer"}
                </th>
                <th className="px-4 py-3">
                  {isId ? "Tanggal Acara" : "Event Date"}
                </th>
                <th className="px-4 py-3 text-right">
                  {isId ? "Aksi" : "Actions"}
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-border-subtle">
                  <td className="px-4 py-3">
                    <span className="rounded-md bg-surface-muted px-2 py-1 font-mono text-[11px] font-semibold text-ink">
                      {order.orderCode}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-display font-semibold text-ink">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {order.customerPhone}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    {new Date(order.orderDate).toLocaleDateString(dateFmt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <RestoreOrderButton orderId={order.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
