import type { RoleChangeLog } from "@/features/users/types";

interface RoleChangeLogListProps {
  logs: RoleChangeLog[];
}

export function RoleChangeLogList({ logs }: RoleChangeLogListProps) {
  if (logs.length === 0) {
    return (
      <p className="text-sm text-ink-muted">
        Belum ada perubahan role yang tercatat.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {logs.map((log) => (
        <div
          key={log.id}
          className="min-w-0 rounded-yumm border border-border-subtle px-3.5 py-2.5 sm:px-4 sm:py-3"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-xs font-semibold text-ink sm:text-sm">
                {log.userDisplayName ?? log.userEmail ?? "Tanpa nama"}
              </p>
              <p className="mt-0.5 break-words text-[11px] text-ink-muted sm:text-xs">
                {log.newRole === "admin"
                  ? "Dijadikan admin"
                  : "Akses admin dicabut"}{" "}
                oleh {log.changedByDisplayName ?? log.changedByEmail ?? "sistem"}
              </p>
            </div>
            <span className="shrink-0 text-[10px] text-ink-muted sm:text-[11px]">
              {new Date(log.createdAt).toLocaleString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}