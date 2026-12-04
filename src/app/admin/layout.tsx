import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { NotificationBell } from "@/components/admin/NotificationBell";
import {
  getAdminReminders,
  countReminders,
} from "@/features/reminders/queries";
import { getAdminNotifications } from "@/features/notifications/queries";
import { getSiteSettings } from "@/features/site/queries";

export const metadata = {
  title: "Dashboard Admin",
};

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

  const [reminders, notificationsResult, settings] = await Promise.all([
    getAdminReminders(),
    getAdminNotifications(),
    getSiteSettings(),
  ]);

  const reminderCount = countReminders(reminders);

  return (
    <div className="flex min-h-dvh flex-col bg-surface-muted lg:flex-row">
      <AdminSidebar
        user={user}
        reminderCount={reminderCount}
        storeName={settings.storeInfo.name}
        logoUrl={settings.storeInfo.logoUrl}
      />
      <main className="min-w-0 flex-1 overflow-x-clip">
        <div className="mx-auto max-w-6xl px-3.5 py-4 sm:px-6 sm:py-6 lg:px-8 lg:pb-8 lg:pt-14">
          {children}
        </div>
      </main>
      <NotificationBell
        notifications={notificationsResult.notifications}
        unreadCount={notificationsResult.unreadCount}
        buttonClassName="fixed right-3 top-2.5 z-30 lg:right-8 lg:top-6"
      />
    </div>
  );
}