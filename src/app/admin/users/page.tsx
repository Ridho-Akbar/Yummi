import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/types";
import {
  getAllUsers,
  getRecentRoleChanges,
} from "@/features/users/queries";
import { UserRoleButton } from "@/components/admin/UserRoleButton";
import { UserSearchBar } from "@/components/admin/UserSearchBar";
import { RoleChangeLogList } from "@/components/admin/RoleChangeLogList";
import { AdminTableContentSkeleton } from "@/components/ui/PageSkeleton";
import type { UserRole } from "@/features/users/types";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Pengguna — Admin" : "Users — Admin",
  };
}

const VALID_ROLES: UserRole[] = ["user", "admin", "superadmin"];

interface UsersPageProps {
  searchParams: Promise<{ q?: string; role?: string }>;
}

export default async function AdminUsersPage({
  searchParams,
}: UsersPageProps) {
  const [params, locale] = await Promise.all([searchParams, getLocale()]);
  const isId = locale === "id";
  const query = params.q ?? "";
  const role = VALID_ROLES.includes(params.role as UserRole)
    ? (params.role as UserRole)
    : undefined;

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
          {isId ? "Pengguna" : "Users"}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId
            ? "Kelola akun terdaftar, peran admin, dan riwayat perubahan hak akses."
            : "Manage registered accounts, admin roles, and access history."}
        </p>
      </header>

      <UserSearchBar initialQuery={query} initialRole={role} />

      <Suspense
        key={`${query}-${role ?? ""}`}
        fallback={<AdminTableContentSkeleton rows={5} />}
      >
        <UsersContent query={query} role={role} locale={locale} />
      </Suspense>
    </div>
  );
}

async function UsersContent({
  query,
  role,
  locale,
}: {
  query: string;
  role: UserRole | undefined;
  locale: Locale;
}) {
  const isId = locale === "id";
  const [currentUser, users, recentChanges] = await Promise.all([
    getCurrentUser(),
    getAllUsers({ query, role }),
    getRecentRoleChanges(5),
  ]);

  if (!currentUser) return null;

  const isFiltered = query.trim() !== "" || role !== undefined;
  const superadminCount = users.filter(
    (u) => u.role === "superadmin"
  ).length;
  const adminCount = users.filter((u) => u.role === "admin").length;
  const dateFmt = isId ? "id-ID" : "en-US";

  return (
    <>
      <p className="text-xs text-ink-muted sm:text-sm">
        {isFiltered
          ? isId
            ? `${users.length} pengguna cocok dengan filter`
            : `${users.length} matching user(s)`
          : isId
            ? `${users.length} pengguna terdaftar · ${superadminCount} superadmin · ${adminCount} admin`
            : `${users.length} registered users · ${superadminCount} superadmin · ${adminCount} admin`}
      </p>

      {users.length === 0 ? (
        <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-6 text-center shadow-sm sm:p-8">
          <p className="text-xs text-ink-muted sm:text-sm">
            {isFiltered
              ? isId
                ? "Tidak ada pengguna yang cocok dengan pencarian."
                : "No users match your search."
              : isId
                ? "Belum ada pengguna terdaftar."
                : "No registered users yet."}
          </p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-yumm-lg border border-border-subtle bg-surface-elevated shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-surface-muted">
                  <tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    <th className="px-4 py-3">{isId ? "Nama" : "Name"}</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">{isId ? "Daftar" : "Joined"}</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3 text-right">
                      {isId ? "Aksi" : "Actions"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => {
                    const isSelf = user.id === currentUser.id;
                    return (
                      <tr
                        key={user.id}
                        className="border-t border-border-subtle transition-colors hover:bg-surface-muted/50"
                      >
                        <td className="px-4 py-3">
                          <p className="font-display font-semibold text-ink">
                            {user.displayName ?? (isId ? "Tanpa nama" : "Unnamed")}
                            {isSelf && (
                              <span className="ml-2 rounded-full bg-yumm-pink/15 px-2 py-0.5 text-[10px] font-semibold uppercase text-yumm-pink">
                                {isId ? "Kamu" : "You"}
                              </span>
                            )}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-ink-muted">
                          {user.email}
                        </td>
                        <td className="px-4 py-3 text-ink-muted">
                          {new Date(user.createdAt).toLocaleDateString(dateFmt, {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-4 py-3">
                          <RoleBadge role={user.role} />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <UserRoleButton
                            userId={user.id}
                            currentRole={user.role}
                            viewerRole={currentUser.role}
                            isSelf={isSelf}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-2 md:hidden">
            {users.map((user) => {
              const isSelf = user.id === currentUser.id;
              return (
                <div
                  key={user.id}
                  className="min-w-0 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-3.5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-xs font-semibold text-ink sm:text-sm">
                        {user.displayName ?? (isId ? "Tanpa nama" : "Unnamed")}
                        {isSelf && (
                          <span className="ml-1.5 rounded-full bg-yumm-pink/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-yumm-pink">
                            {isId ? "Kamu" : "You"}
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 break-all text-[11px] text-ink-muted">
                        {user.email}
                      </p>
                      <p className="mt-1 text-[10px] text-ink-muted">
                        {isId ? "Daftar" : "Joined"}{" "}
                        {new Date(user.createdAt).toLocaleDateString(dateFmt, {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <RoleBadge role={user.role} />
                  </div>
                  <div className="mt-2.5 flex justify-end border-t border-border-subtle pt-2.5">
                    <UserRoleButton
                      userId={user.id}
                      currentRole={user.role}
                      viewerRole={currentUser.role}
                      isSelf={isSelf}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2 sm:mb-4">
          <h2 className="font-display text-sm font-bold text-ink sm:text-base">
            {isId ? "Riwayat perubahan role" : "Role change history"}
          </h2>
          <Link
            href="/admin/users/logs"
            className="shrink-0 whitespace-nowrap text-xs font-semibold text-yumm-pink underline-offset-4 hover:underline dark:text-[#F07A56]"
          >
            {isId ? "Lihat semua →" : "View all →"}
          </Link>
        </div>
        <RoleChangeLogList logs={recentChanges} />
      </div>
    </>
  );
}

function RoleBadge({ role }: { role: UserRole }) {
  if (role === "superadmin") {
    return (
      <span className="inline-block shrink-0 rounded-full bg-yumm-coral px-3 py-1 text-xs font-semibold text-white">
        Superadmin
      </span>
    );
  }

  if (role === "admin") {
    return (
      <span className="inline-block shrink-0 rounded-full bg-yumm-lilac/20 px-3 py-1 text-xs font-semibold text-yumm-lilac">
        Admin
      </span>
    );
  }

  return (
    <span className="inline-block shrink-0 rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink-muted">
      User
    </span>
  );
}