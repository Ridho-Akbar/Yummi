import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser, type CurrentUser } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { NotificationBell } from "@/components/admin/NotificationBell";
import { AdminSidebarSkeleton } from "@/components/ui/PageSkeleton";
import {
  getAdminReminders,
  countReminders,
} from "@/features/reminders/queries";
import { getAdminNotifications } from "@/features/notifications/queries";
import { getSiteSettings } from "@/features/site/queries";

export const metadata = {
  title: "Dashboard Admin",
};

async function AdminSidebarStream({ user }: { user: CurrentUser }) {
  const [reminders, settings] = await Promise.all([
    getAdminReminders(),
    getSiteSettings(),
  ]);

  const reminderCount = countReminders(reminders);

  return (
    <AdminSidebar
      user={user}
      reminderCount={reminderCount}
      storeName={settings.storeInfo.name}
      logoUrl={settings.storeInfo.logoUrl}
    />
  );
}

async function NotificationBellStream() {
  const notificationsResult = await getAdminNotifications();
  return (
    <NotificationBell
      notifications={notificationsResult.notifications}
      unreadCount={notificationsResult.unreadCount}
      buttonClassName="fixed right-3 top-2.5 z-30 lg:right-8 lg:top-6"
    />
  );
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?next=/admin");
  }

  if (user.role !== "admin" && user.role !== "superadmin") {
    redirect("/");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-surface-muted lg:flex-row">
      <Suspense fallback={<AdminSidebarSkeleton />}>
        <AdminSidebarStream user={user} />
      </Suspense>
      <main className="min-w-0 flex-1 overflow-x-clip bg-pattern-dots">
        <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 lg:px-8 lg:pb-8 lg:pt-14">
          {children}
        </div>
      </main>
      <Suspense
        fallback={
          <div className="fixed right-3 top-2.5 z-30 h-9 w-9 animate-pulse rounded-xl border border-border-subtle bg-surface-elevated lg:right-8 lg:top-6 lg:h-10 lg:w-10" />
        }
      >
        <NotificationBellStream />
      </Suspense>
    </div>
  );
}