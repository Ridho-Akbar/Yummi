import { Suspense } from "react";
import { SmartLink } from "@/components/navigation/SmartLink";
import { getDashboardStats } from "@/features/admin/queries";
import { getAvailableProducts } from "@/features/orders/queries";
import { TodayOrdersPanel } from "@/components/admin/TodayOrdersPanel";
import { CapacityAlertPanel } from "@/components/admin/CapacityAlertPanel";
import { AdminDashboardContentSkeleton } from "@/components/ui/PageSkeleton";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";

export default async function AdminDashboardPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const isId = locale === "id";

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
          {dict.admin.nav.dashboard}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId ? "Ringkasan aktivitas hari ini." : "Today's kitchen activity summary."}
        </p>
      </header>

      <Suspense fallback={<AdminDashboardContentSkeleton />}>
        <AdminDashboardContent locale={locale} />
      </Suspense>
    </div>
  );
}

async function AdminDashboardContent({ locale }: { locale: Locale }) {
  const [stats, products] = await Promise.all([
    getDashboardStats(),
    getAvailableProducts(),
  ]);
  const dict = getDictionary(locale);
  const isId = locale === "id";
  const now = new Date();
  const monthLabel = dict.calendar.months[now.getMonth()];

  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <StatCard
          href="/admin/orders?view=list"
          label={isId ? "Total pesanan" : "Total orders"}
          value={stats.totalOrders}
          color="bg-yumm-pink/10 text-yumm-pink dark:text-[#F07A56]"
        />
        <StatCard
          href="/admin/orders?view=list&status=pending"
          label={isId ? "Menunggu konfirmasi" : "Awaiting confirmation"}
          value={stats.pendingOrders}
          color="bg-yumm-coral/10 text-yumm-coral"
        />
        <StatCard
          href="/admin/orders?view=list&status=confirmed"
          label={isId ? "Sudah dikonfirmasi" : "Confirmed"}
          value={stats.confirmedOrders}
          color="bg-yumm-lilac/10 text-yumm-lilac"
        />
        <StatCard
          href="/admin/orders?view=list&date=today"
          label={isId ? "Masuk hari ini" : "Incoming today"}
          value={stats.todayOrders}
          color="bg-yumm-mint/20 text-emerald-700 dark:text-emerald-300"
        />
      </div>

      <TodayOrdersPanel orders={stats.todayOrdersList} />

      <CapacityAlertPanel groups={stats.capacityAlerts} products={products} />

      <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
              {isId ? `Pendapatan ${monthLabel} ${now.getFullYear()}` : `Revenue · ${monthLabel} ${now.getFullYear()}`}
            </p>
            <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-yumm-pink sm:mt-2 sm:text-3xl dark:text-[#F07A56]">
              Rp{stats.revenue.thisMonth.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              {isId
                ? `Dari ${stats.revenue.thisMonthCount} pesanan yang dikonfirmasi atau selesai.`
                : `From ${stats.revenue.thisMonthCount} confirmed or completed orders.`}
            </p>
          </div>

          <div className="sm:text-right">
            {stats.revenue.growthPercent !== null ? (
              <GrowthBadge percent={stats.revenue.growthPercent} isId={isId} />
            ) : (
              <span className="inline-block rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-semibold text-ink-muted sm:px-3 sm:text-xs">
                {isId ? "Belum ada data bulan lalu" : "No prior month data yet"}
              </span>
            )}
            <p className="mt-1.5 font-mono text-[11px] tabular-nums text-ink-muted sm:mt-2 sm:text-xs">
              {isId ? "Bulan lalu" : "Last month"}: Rp
              {stats.revenue.lastMonth.toLocaleString("id-ID")}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
        <h2 className="mb-3 font-display text-sm font-bold text-ink sm:mb-4 sm:text-base">
          {isId ? "Aksi cepat" : "Quick actions"}
        </h2>
        <div className="flex flex-wrap gap-2">
          <QuickLink
            href="/admin/orders?view=list&status=pending"
            label={isId ? "Pesanan pending" : "Pending orders"}
          />
          <QuickLink
            href="/admin/products"
            label={isId ? "Kelola produk" : "Manage products"}
          />
          <QuickLink
            href="/admin/schedule"
            label={isId ? "Atur jadwal" : "Edit schedule"}
          />
          <QuickLink
            href="/admin/orders/deleted"
            label={isId ? "Sampah pesanan" : "Deleted orders"}
          />
        </div>
      </div>
    </>
  );
}

function GrowthBadge({ percent, isId }: { percent: number; isId: boolean }) {
  const isPositive = percent >= 0;
  return (
    <span
      className={
        isPositive
          ? "inline-block rounded-full bg-yumm-mint/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 sm:px-3 sm:text-xs dark:text-emerald-300"
          : "inline-block rounded-full bg-yumm-coral/15 px-2.5 py-1 text-[11px] font-semibold text-yumm-coral sm:px-3 sm:text-xs"
      }
    >
      {isPositive ? "↑" : "↓"} {Math.abs(percent).toFixed(1)}%{" "}
      {isId ? "dari bulan lalu" : "vs last month"}
    </span>
  );
}

function StatCard({
  href,
  label,
  value,
  color,
}: {
  href: string;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <SmartLink
      href={href}
      className="min-w-0 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-yumm-pink/40 hover:shadow-md sm:p-4"
    >
      <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-ink-muted sm:text-[11px]">
        {label}
      </p>
      <p
        className={`mt-1.5 inline-block rounded-yumm px-2.5 py-0.5 font-mono text-xl font-bold tabular-nums sm:mt-2 sm:px-3 sm:py-1 sm:text-2xl ${color}`}
      >
        {value}
      </p>
    </SmartLink>
  );
}

function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <SmartLink
      href={href}
      className="whitespace-nowrap rounded-yumm border border-border-subtle px-3.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink sm:px-4 sm:py-2 sm:text-sm dark:hover:text-[#F07A56]"
    >
      {label}
    </SmartLink>
  );
}