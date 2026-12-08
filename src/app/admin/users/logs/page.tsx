import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getRoleChangeLogs } from "@/features/users/queries";
import { RoleChangeLogList } from "@/components/admin/RoleChangeLogList";
import { RoleLogsFilter } from "@/components/admin/RoleLogsFilter";
import { Pagination } from "@/components/ui/Pagination";
import { AdminTableContentSkeleton } from "@/components/ui/PageSkeleton";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/types";
import type { LogDaysFilter } from "@/features/users/types";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Riwayat Role — Admin" : "Role Logs — Admin",
  };
}

const PER_PAGE = 20;

interface LogsPageProps {
  searchParams: Promise<{ days?: string; page?: string }>;
}

export default async function AdminUsersLogsPage({
  searchParams,
}: LogsPageProps) {
  const [params, locale] = await Promise.all([searchParams, getLocale()]);
  const isId = locale === "id";

  const days: LogDaysFilter =
    params.days === "7" ? 7 : params.days === "30" ? 30 : null;

  const page = Math.max(1, Number(params.page) || 1);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <Link
          href="/admin/users"
          className="text-xs text-ink-muted underline-offset-4 hover:text-yumm-pink hover:underline"
        >
          {isId ? "← Daftar Pengguna" : "← Users List"}
        </Link>
        <h1 className="mt-1.5 font-display text-xl font-bold text-ink sm:mt-2 sm:text-2xl">
          {isId ? "Riwayat Perubahan Role" : "Role Change History"}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId
            ? "Catatan perubahan hak akses akun admin & user."
            : "Audit log of account permission updates."}
        </p>
      </div>

      <RoleLogsFilter current={days} />

      <Suspense
        key={`${days ?? "all"}-${page}`}
        fallback={<AdminTableContentSkeleton rows={5} />}
      >
        <RoleLogsContent
          days={days}
          rawDays={params.days}
          page={page}
          locale={locale}
        />
      </Suspense>
    </div>
  );
}

async function RoleLogsContent({
  days,
  rawDays,
  page,
  locale,
}: {
  days: LogDaysFilter;
  rawDays?: string;
  page: number;
  locale: Locale;
}) {
  const isId = locale === "id";
  const offset = (page - 1) * PER_PAGE;

  const { logs, total } = await getRoleChangeLogs({
    limit: PER_PAGE,
    offset,
    days,
  });

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  return (
    <div className="space-y-4">
      <p className="text-xs text-ink-muted sm:text-sm">
        {total} {isId ? "entri" : "entries"}
        {days
          ? isId
            ? ` dalam ${days} hari terakhir`
            : ` in the last ${days} days`
          : " total"}
        .
      </p>

      {logs.length === 0 ? (
        <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-6 text-center shadow-sm sm:p-8">
          <p className="text-xs text-ink-muted sm:text-sm">
            {isId
              ? "Belum ada perubahan role pada periode ini."
              : "No role changes in this period."}
          </p>
        </div>
      ) : (
        <>
          <RoleChangeLogList logs={logs} />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            baseUrl="/admin/users/logs"
            searchParams={{
              days: rawDays,
            }}
          />
        </>
      )}
    </div>
  );
}
