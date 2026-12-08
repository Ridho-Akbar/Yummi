import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Download, Trash2 } from "lucide-react";
import { OrderViewTabs } from "@/components/admin/OrderViewTabs";
import { OrderCalendar } from "@/components/admin/OrderCalendar";
import { OrderSearchBar } from "@/components/admin/OrderSearchBar";
import { OrderList } from "@/components/admin/OrderList";
import { Pagination } from "@/components/ui/Pagination";
import {
  AdminOrdersCalendarContentSkeleton,
  AdminOrdersListContentSkeleton,
} from "@/components/ui/PageSkeleton";
import { ICON_SIZE } from "@/lib/icons";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/types";
import {
  getMonthOrders,
  searchAdminOrders,
  type OrderStatus,
  type PaymentStatus,
  type DateFilter,
} from "@/features/orders/queries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Pesanan — Admin" : "Orders — Admin",
  };
}

const VALID_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "done",
  "cancelled",
];

const VALID_PAYMENT_STATUSES: PaymentStatus[] = ["unpaid", "dp", "paid"];

const VALID_DATE_FILTERS: DateFilter[] = ["all", "today", "week", "month"];

const PER_PAGE = 15;

interface OrdersPageProps {
  searchParams: Promise<{
    view?: string;
    year?: string;
    month?: string;
    q?: string;
    status?: string;
    payment?: string;
    date?: string;
    page?: string;
  }>;
}

export default async function AdminOrdersPage({
  searchParams,
}: OrdersPageProps) {
  const [params, locale] = await Promise.all([searchParams, getLocale()]);
  const isId = locale === "id";
  const view = params.view === "list" ? "list" : "calendar";
  const calendarKey = `cal-${params.year ?? ""}-${params.month ?? ""}`;
  const listKey = `list-${params.q ?? ""}-${params.status ?? ""}-${params.payment ?? ""}-${params.date ?? ""}-${params.page ?? "1"}`;

  return (
    <div className="space-y-4 sm:space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
            {isId ? "Pesanan" : "Orders"}
          </h1>
          <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
            {view === "calendar"
              ? isId
                ? "Klik tanggal untuk melihat pesanan di hari itu."
                : "Click a date to inspect orders scheduled for that day."
              : isId
                ? "Cari dan filter pesanan. Klik untuk detail."
                : "Search and filter orders. Select any order for full details."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/orders/deleted"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-yumm border border-border-subtle bg-surface-elevated px-3 py-1.5 font-display text-xs font-semibold text-ink-muted transition-colors hover:border-yumm-pink hover:text-ink sm:py-2"
          >
            <Trash2 size={13} strokeWidth={2.2} />
            {isId ? "Sampah" : "Trash"}
          </Link>
          <OrderViewTabs current={view} />
        </div>
      </header>

      {view === "calendar" ? (
        <Suspense
          key={calendarKey}
          fallback={<AdminOrdersCalendarContentSkeleton />}
        >
          <CalendarView params={params} />
        </Suspense>
      ) : (
        <Suspense key={listKey} fallback={<AdminOrdersListContentSkeleton />}>
          <ListView params={params} locale={locale} />
        </Suspense>
      )}
    </div>
  );
}

async function CalendarView({
  params,
}: {
  params: { year?: string; month?: string };
}) {
  const now = new Date();
  const year = params.year ? Number(params.year) : now.getFullYear();
  const month = params.month ? Number(params.month) : now.getMonth();

  const { summary, ordersByDate, totalRevenue, totalCount } =
    await getMonthOrders(year, month);

  return (
    <OrderCalendar
      year={year}
      month={month}
      summary={summary}
      ordersByDate={ordersByDate}
      totalRevenue={totalRevenue}
      totalCount={totalCount}
    />
  );
}

async function ListView({
  params,
  locale,
}: {
  params: {
    q?: string;
    status?: string;
    payment?: string;
    date?: string;
    page?: string;
  };
  locale: Locale;
}) {
  const isId = locale === "id";
  const query = params.q ?? "";
  const status = VALID_STATUSES.includes(params.status as OrderStatus)
    ? (params.status as OrderStatus)
    : undefined;
  const paymentStatus = VALID_PAYMENT_STATUSES.includes(
    params.payment as PaymentStatus
  )
    ? (params.payment as PaymentStatus)
    : undefined;
  const dateFilter = VALID_DATE_FILTERS.includes(params.date as DateFilter)
    ? (params.date as DateFilter)
    : "all";

  const page = Math.max(1, Number(params.page) || 1);
  const offset = (page - 1) * PER_PAGE;

  const { orders, total } = await searchAdminOrders({
    query,
    status,
    paymentStatus,
    dateFilter,
    limit: PER_PAGE,
    offset,
  });

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  const exportQuery = new URLSearchParams();
  exportQuery.set("period", dateFilter);
  if (status) exportQuery.set("status", status);
  if (paymentStatus) exportQuery.set("payment", paymentStatus);

  return (
    <div className="space-y-5">
      <OrderSearchBar
        initialQuery={query}
        initialStatus={status}
        initialPaymentStatus={paymentStatus}
        initialDateFilter={dateFilter}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink-muted">
          {total === 0
            ? isId
              ? "Tidak ada pesanan untuk filter ini."
              : "No orders match this filter."
            : isId
              ? `${total} pesanan sesuai filter. Export akan mengunduh semua ${total} pesanan, bukan hanya halaman ini.`
              : `${total} matching orders. Export downloads all ${total} matching records across pages.`}
        </p>
        <a
          href={`/api/admin/orders/export?${exportQuery.toString()}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-yumm border border-border-subtle bg-surface-elevated px-4 py-2 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink"
        >
          <Download size={ICON_SIZE.sm} strokeWidth={2.5} />
          Export CSV
        </a>
      </div>

      <OrderList
        orders={orders}
        query={query}
        status={status}
        paymentStatus={paymentStatus}
        dateFilter={dateFilter}
        total={total}
        perPage={PER_PAGE}
      />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        baseUrl="/admin/orders"
        searchParams={{
          view: "list",
          q: params.q,
          status: params.status,
          payment: params.payment,
          date: params.date,
        }}
      />
    </div>
  );
}