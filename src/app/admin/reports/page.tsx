import { Suspense } from "react";
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { getReportData } from "@/features/reports/queries";
import { ReportsPeriodFilter } from "@/components/admin/ReportsPeriodFilter";
import { MonthlyRevenueChart } from "@/components/admin/MonthlyRevenueChart";
import { AdminReportsContentSkeleton } from "@/components/ui/PageSkeleton";
import { ICON_SIZE } from "@/lib/icons";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";
import type { TopProduct, TopCustomer } from "@/features/reports/types";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Laporan — Admin" : "Reports — Admin",
  };
}

interface ReportsPageProps {
  searchParams: Promise<{ year?: string; month?: string }>;
}

export default async function AdminReportsPage({
  searchParams,
}: ReportsPageProps) {
  const [params, locale] = await Promise.all([searchParams, getLocale()]);
  const isId = locale === "id";
  const dict = getDictionary(locale);
  const now = new Date();
  const year = params.year ? Number(params.year) : now.getFullYear();
  const month =
    params.month !== undefined ? Number(params.month) : now.getMonth();

  const periodLabel = `${dict.calendar.months[month] ?? ""} ${year}`;
  const exportHref = `/api/admin/reports/export?year=${year}&month=${month}`;

  return (
    <div className="space-y-4 sm:space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
            {isId ? "Laporan" : "Reports"}
          </h1>
          <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
            {isId
              ? `Ringkasan performa bisnis periode ${periodLabel}.`
              : `Business performance overview for ${periodLabel}.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ReportsPeriodFilter year={year} month={month} />
          <a
            href={exportHref}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-yumm border border-border-subtle bg-surface-elevated px-3.5 py-2 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Download size={ICON_SIZE.sm} strokeWidth={2.5} />
            Export CSV
          </a>
        </div>
      </header>

      <Suspense
        key={`${year}-${month}`}
        fallback={<AdminReportsContentSkeleton />}
      >
        <ReportsContent year={year} month={month} locale={locale} />
      </Suspense>
    </div>
  );
}

async function ReportsContent({
  year,
  month,
  locale,
}: {
  year: number;
  month: number;
  locale: Locale;
}) {
  const isId = locale === "id";
  const data = await getReportData(year, month, locale);
  const currentMonthKey = `${year}-${String(month + 1).padStart(2, "0")}`;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
            {isId ? `Pendapatan ${data.periodLabel}` : `Revenue · ${data.periodLabel}`}
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-yumm-pink sm:mt-2 sm:text-3xl dark:text-[#F07A56]">
            Rp{data.periodRevenue.toLocaleString("id-ID")}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "Dari pesanan yang dikonfirmasi atau selesai."
              : "From confirmed or completed orders."}
          </p>
        </div>

        <div className="min-w-0 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
            {isId ? "Produk terjual" : "Items sold"}
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-yumm-lilac sm:mt-2 sm:text-3xl">
            {data.topProducts
              .reduce((sum, p) => sum + p.totalQty, 0)
              .toLocaleString("id-ID")}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? `Total kuantitas dari ${data.topProducts.length} produk teratas.`
              : `Total quantity across top ${data.topProducts.length} dishes.`}
          </p>
        </div>
      </div>

      <div className="min-w-0 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
        <h2 className="mb-3 font-display text-sm font-bold text-ink sm:mb-4 sm:text-base">
          {isId ? "Tren Pendapatan" : "Revenue Trend"}
        </h2>
        <MonthlyRevenueChart
          data={data.monthlyRevenue}
          highlightMonthKey={currentMonthKey}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
          <h2 className="mb-3 font-display text-sm font-bold text-ink sm:mb-4 sm:text-base">
            {isId ? "Produk Terlaris" : "Top Dishes"} — {data.periodLabel}
          </h2>
          <TopProductsTable products={data.topProducts} isId={isId} />
        </div>

        <div className="min-w-0 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
          <h2 className="mb-3 font-display text-sm font-bold text-ink sm:mb-4 sm:text-base">
            {isId ? "Pelanggan Teratas" : "Top Customers"} — {data.periodLabel}
          </h2>
          <TopCustomersTable customers={data.topCustomers} isId={isId} />
        </div>
      </div>
    </div>
  );
}

function TopProductsTable({
  products,
  isId,
}: {
  products: TopProduct[];
  isId: boolean;
}) {
  if (products.length === 0) {
    return (
      <p className="text-sm text-ink-muted">
        {isId
          ? "Belum ada produk terjual di periode ini."
          : "No dishes sold during this period."}
      </p>
    );
  }

  const maxQty = Math.max(...products.map((p) => p.totalQty), 1);

  return (
    <div className="space-y-3">
      {products.map((product, index) => {
        const percent = (product.totalQty / maxQty) * 100;
        return (
          <div key={`${product.productId}-${index}`} className="space-y-1.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yumm-pink/10 font-display text-xs font-bold text-yumm-pink">
                  {index + 1}
                </span>
                <p className="truncate font-display text-sm font-semibold text-ink">
                  {product.productName}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-display text-sm font-semibold text-ink">
                  {product.totalQty}×
                </p>
                <p className="text-[11px] text-ink-muted">
                  Rp{product.totalRevenue.toLocaleString("id-ID")}
                </p>
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
              <div
                className="h-full rounded-full bg-yumm-pink transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TopCustomersTable({
  customers,
  isId,
}: {
  customers: TopCustomer[];
  isId: boolean;
}) {
  if (customers.length === 0) {
    return (
      <p className="text-sm text-ink-muted">
        {isId
          ? "Belum ada pelanggan di periode ini."
          : "No customers in this period yet."}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {customers.map((customer, index) => (
        <div
          key={customer.customerPhone}
          className="flex items-center justify-between gap-3 rounded-yumm border border-border-subtle px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-yumm-lilac/15 font-display text-xs font-bold text-yumm-lilac">
              {index + 1}
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-ink">
                {customer.customerName}
              </p>
              <p className="truncate text-xs text-ink-muted">
                {customer.customerPhone} · {customer.orderCount}{" "}
                {isId ? "pesanan" : "orders"}
              </p>
            </div>
          </div>
          <p className="shrink-0 font-display text-sm font-semibold text-yumm-pink">
            Rp{customer.totalSpent.toLocaleString("id-ID")}
          </p>
        </div>
      ))}
    </div>
  );
}