import { cn } from "@/lib/utils";

function Block({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-ink/[0.09] dark:bg-ink/[0.12]",
        className
      )}
    />
  );
}

export function PublicHeaderSkeleton() {
  return (
    <div className="sticky top-0 z-30 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <div className="flex items-center gap-2.5">
          <Block className="h-8 w-8 rounded-xl" />
          <Block className="h-5 w-24 rounded-lg" />
        </div>
        <div className="flex items-center gap-2">
          <Block className="h-9 w-16 rounded-xl" />
          <Block className="h-9 w-9 rounded-xl" />
          <Block className="h-9 w-20 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function PublicHomeSkeleton() {
  return (
    <div className="min-h-dvh bg-surface">
      <PublicHeaderSkeleton />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-14">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <Block className="h-3.5 w-44 rounded-md" />
            <Block className="h-10 w-full max-w-md rounded-xl" />
            <Block className="h-10 w-3/4 rounded-xl" />
            <Block className="h-4 w-full max-w-lg rounded-md" />
            <div className="flex gap-3 pt-2">
              <Block className="h-11 w-36 rounded-xl" />
              <Block className="h-11 w-32 rounded-xl" />
            </div>
            <div className="grid grid-cols-3 gap-3 border-t border-border-subtle pt-5">
              <Block className="h-12" />
              <Block className="h-12" />
              <Block className="h-12" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <Block className="aspect-[16/10] w-full rounded-2xl sm:aspect-[4/3]" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Block key={i} className="h-20 rounded-2xl" />
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Block key={i} className="h-64 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function MenuPageSkeleton() {
  return (
    <div className="min-h-dvh bg-surface">
      <PublicHeaderSkeleton />
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <Block className="aspect-[16/9] w-full rounded-2xl sm:aspect-[21/9]" />
        <div className="space-y-2">
          <Block className="h-3 w-28 rounded-md" />
          <Block className="h-8 w-64 rounded-xl" />
          <Block className="h-4 w-full max-w-md rounded-md" />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Block key={i} className="h-9 w-24 rounded-xl" />
            ))}
          </div>
          <Block className="h-10 w-full sm:w-72" />
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated p-2.5 space-y-2"
            >
              <Block className="aspect-[4/3] w-full rounded-lg" />
              <Block className="h-4 w-4/5 rounded-md" />
              <Block className="h-3 w-full rounded-md" />
              <div className="flex justify-between pt-1">
                <Block className="h-4 w-16 rounded-md" />
                <Block className="h-4 w-10 rounded-md" />
              </div>
              <Block className="h-8 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OrderPageSkeleton() {
  return (
    <div className="min-h-dvh bg-surface">
      <PublicHeaderSkeleton />
      <div className="mx-auto mt-4 max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-md space-y-2 text-center">
          <Block className="mx-auto h-8 w-56 rounded-xl" />
          <Block className="mx-auto h-4 w-72 rounded-md" />
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <Block className="h-40 rounded-2xl" />
            <Block className="h-64 rounded-2xl" />
          </div>
          <div className="lg:col-span-5">
            <Block className="h-72 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CenteredCardSkeleton() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-surface px-4 py-12">
      <div className="w-full max-w-md space-y-5 rounded-2xl border border-border-subtle bg-surface-elevated p-6 sm:p-8">
        <Block className="mx-auto h-8 w-32 rounded-xl" />
        <Block className="mx-auto h-14 w-14 rounded-2xl" />
        <Block className="h-6 w-3/4 mx-auto rounded-lg" />
        <Block className="h-4 w-full rounded-md" />
        <Block className="h-11 w-full rounded-xl" />
        <Block className="h-28 w-full rounded-2xl" />
      </div>
    </div>
  );
}

export function EditorialPageSkeleton() {
  return (
    <div className="min-h-dvh bg-surface">
      <PublicHeaderSkeleton />
      <div className="mx-auto max-w-3xl space-y-5 px-4 py-8 sm:px-6 sm:py-14">
        <Block className="h-3.5 w-28 rounded-md" />
        <Block className="h-9 w-64 rounded-xl" />
        <Block className="h-4 w-full max-w-lg rounded-md" />
        <div className="space-y-4 pt-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Block key={i} className="h-36 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

function SkeletonCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function AdminSidebarSkeleton() {
  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 w-full shrink-0 items-center justify-between gap-2 border-b border-border-subtle bg-surface-elevated/95 px-3 pr-14 lg:hidden">
        <div className="flex items-center gap-2">
          <Block className="h-9 w-9 rounded-xl" />
          <Block className="h-6 w-6 rounded-xl" />
          <Block className="h-5 w-24 rounded-lg" />
        </div>
        <div className="flex items-center gap-1.5">
          <Block className="h-8 w-14 rounded-xl" />
          <Block className="h-8 w-8 rounded-xl" />
        </div>
      </header>

      <aside className="hidden w-64 shrink-0 flex-col border-r border-border-subtle bg-surface-elevated lg:sticky lg:top-0 lg:flex lg:h-dvh">
        <div className="border-b border-border-subtle px-5 py-5">
          <div className="flex items-center gap-2.5">
            <Block className="h-8 w-8 rounded-xl" />
            <Block className="h-6 w-28 rounded-lg" />
          </div>
          <Block className="mt-2 h-3 w-32 rounded-md" />
        </div>
        <div className="flex-1 space-y-2 px-3 py-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <Block key={i} className="h-10 w-full rounded-xl" />
          ))}
        </div>
        <div className="space-y-3 border-t border-border-subtle p-4">
          <div className="flex items-center gap-2.5">
            <Block className="h-9 w-9 shrink-0 rounded-full" />
            <div className="flex-1 space-y-1.5">
              <Block className="h-3.5 w-24 rounded-md" />
              <Block className="h-3 w-32 rounded-md" />
            </div>
          </div>
          <Block className="h-9 w-full rounded-xl" />
        </div>
      </aside>
    </>
  );
}

export function AdminDashboardContentSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} className="space-y-2.5 p-3.5 sm:p-4">
            <Block className="h-3 w-24 rounded-md" />
            <Block className="h-8 w-14 rounded-xl" />
          </SkeletonCard>
        ))}
      </div>
      <SkeletonCard className="space-y-3">
        <Block className="h-5 w-44 rounded-lg" />
        <Block className="h-14 w-full rounded-xl" />
        <Block className="h-14 w-full rounded-xl" />
      </SkeletonCard>
      <SkeletonCard className="space-y-3">
        <Block className="h-5 w-40 rounded-lg" />
        <Block className="h-12 w-full rounded-xl" />
        <Block className="h-12 w-full rounded-xl" />
      </SkeletonCard>
      <SkeletonCard className="flex flex-col justify-between gap-3 sm:flex-row">
        <div className="space-y-2">
          <Block className="h-3.5 w-36 rounded-md" />
          <Block className="h-8 w-44 rounded-xl" />
          <Block className="h-3 w-56 rounded-md" />
        </div>
        <Block className="h-7 w-32 rounded-full" />
      </SkeletonCard>
      <SkeletonCard className="space-y-3">
        <Block className="h-4 w-28 rounded-md" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Block key={i} className="h-9 w-32 rounded-yumm" />
          ))}
        </div>
      </SkeletonCard>
    </div>
  );
}

export function AdminDashboardSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-2">
        <Block className="h-7 w-44 rounded-xl" />
        <Block className="h-4 w-72 max-w-full rounded-md" />
      </div>
      <AdminDashboardContentSkeleton />
    </div>
  );
}

export function AdminOrdersCalendarContentSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Block className="h-9 w-48 rounded-xl" />
        <Block className="h-9 w-40 rounded-xl" />
      </div>
      <SkeletonCard className="space-y-4">
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Block key={i} className="h-4 rounded-md" />
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }).map((_, i) => (
            <Block key={i} className="h-14 rounded-xl sm:h-16" />
          ))}
        </div>
      </SkeletonCard>
    </div>
  );
}

export function AdminOrdersListContentSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Block className="h-10 flex-1 rounded-xl" />
        <Block className="h-10 w-36 rounded-xl" />
        <Block className="h-10 w-36 rounded-xl" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <Block className="h-4 w-64 max-w-full rounded-md" />
        <Block className="h-9 w-28 rounded-xl" />
      </div>
      <div className="space-y-2.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} className="flex items-center justify-between gap-3 py-3.5">
            <div className="flex-1 space-y-2">
              <Block className="h-4 w-32 rounded-md" />
              <Block className="h-3.5 w-48 max-w-full rounded-md" />
            </div>
            <Block className="h-7 w-24 rounded-full" />
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}

export function AdminOrdersSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <Block className="h-7 w-32 rounded-xl" />
          <Block className="h-4 w-64 max-w-full rounded-md" />
        </div>
        <div className="flex gap-2">
          <Block className="h-9 w-20 rounded-xl" />
          <Block className="h-9 w-40 rounded-xl" />
        </div>
      </div>
      <AdminOrdersCalendarContentSkeleton />
    </div>
  );
}

export function AdminTableContentSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="space-y-2.5">
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonCard key={i} className="flex items-center justify-between gap-3 py-3.5">
          <div className="flex-1 space-y-2">
            <Block className="h-4 w-40 rounded-md" />
            <Block className="h-3.5 w-56 max-w-full rounded-md" />
          </div>
          <Block className="h-8 w-24 rounded-xl" />
        </SkeletonCard>
      ))}
    </div>
  );
}

export function AdminTablePageSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <Block className="h-7 w-48 rounded-xl" />
          <Block className="h-4 w-64 max-w-full rounded-md" />
        </div>
        <Block className="h-10 w-36 rounded-xl" />
      </div>
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Block key={i} className="h-9 w-24 rounded-xl" />
        ))}
      </div>
      <AdminTableContentSkeleton />
    </div>
  );
}

export function AdminGridContentSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: cards }).map((_, i) => (
        <SkeletonCard key={i} className="space-y-3 p-3.5 sm:p-4">
          <Block className="aspect-[16/10] w-full rounded-xl" />
          <Block className="h-4 w-3/4 rounded-md" />
          <Block className="h-3.5 w-1/2 rounded-md" />
          <div className="flex justify-between pt-1">
            <Block className="h-7 w-20 rounded-lg" />
            <Block className="h-7 w-16 rounded-lg" />
          </div>
        </SkeletonCard>
      ))}
    </div>
  );
}

export function AdminGridPageSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <Block className="h-7 w-44 rounded-xl" />
          <Block className="h-4 w-64 max-w-full rounded-md" />
        </div>
        <Block className="h-10 w-36 rounded-xl" />
      </div>
      <AdminGridContentSkeleton />
    </div>
  );
}

export function AdminCalendarContentSkeleton() {
  return (
    <SkeletonCard className="space-y-4">
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <Block key={i} className="h-4 rounded-md" />
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 35 }).map((_, i) => (
          <Block key={i} className="h-14 rounded-xl sm:h-16" />
        ))}
      </div>
    </SkeletonCard>
  );
}

export function AdminCalendarPageSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Block className="h-8 w-44 rounded-xl" />
        <Block className="h-10 w-36 rounded-xl" />
      </div>
      <AdminCalendarContentSkeleton />
    </div>
  );
}

export function AdminDetailContentSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <SkeletonCard className="space-y-3">
          <Block className="h-5 w-40 rounded-lg" />
          <Block className="h-14 w-full rounded-xl" />
          <Block className="h-14 w-full rounded-xl" />
        </SkeletonCard>
        <SkeletonCard className="space-y-3">
          <Block className="h-5 w-36 rounded-lg" />
          <Block className="h-10 w-full rounded-xl" />
          <Block className="h-10 w-full rounded-xl" />
        </SkeletonCard>
        <SkeletonCard className="space-y-3">
          <Block className="h-5 w-32 rounded-lg" />
          <Block className="h-24 w-full rounded-xl" />
        </SkeletonCard>
      </div>
      <div className="space-y-4">
        <SkeletonCard className="space-y-2.5">
          <Block className="h-5 w-24 rounded-lg" />
          <Block className="h-10 w-full rounded-xl" />
          <Block className="h-10 w-full rounded-xl" />
        </SkeletonCard>
        <SkeletonCard className="space-y-2.5">
          <Block className="h-5 w-28 rounded-lg" />
          <Block className="h-20 w-full rounded-xl" />
        </SkeletonCard>
        <SkeletonCard className="space-y-2.5">
          <Block className="h-5 w-32 rounded-lg" />
          <Block className="h-24 w-full rounded-xl" />
        </SkeletonCard>
      </div>
    </div>
  );
}

export function AdminDetailPageSkeleton() {
  return (
    <div className="space-y-5">
      <Block className="h-4 w-32 rounded-md" />
      <Block className="h-8 w-64 rounded-xl" />
      <AdminDetailContentSkeleton />
    </div>
  );
}

export function AdminReportsContentSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SkeletonCard className="space-y-2.5">
          <Block className="h-3.5 w-36 rounded-md" />
          <Block className="h-8 w-44 rounded-xl" />
          <Block className="h-3 w-48 rounded-md" />
        </SkeletonCard>
        <SkeletonCard className="space-y-2.5">
          <Block className="h-3.5 w-32 rounded-md" />
          <Block className="h-8 w-24 rounded-xl" />
          <Block className="h-3 w-48 rounded-md" />
        </SkeletonCard>
      </div>
      <SkeletonCard className="space-y-3">
        <Block className="h-5 w-36 rounded-lg" />
        <Block className="h-60 w-full rounded-xl" />
      </SkeletonCard>
      <div className="grid gap-4 lg:grid-cols-2">
        <SkeletonCard className="space-y-3">
          <Block className="h-5 w-40 rounded-lg" />
          <Block className="h-12 w-full rounded-xl" />
          <Block className="h-12 w-full rounded-xl" />
          <Block className="h-12 w-full rounded-xl" />
        </SkeletonCard>
        <SkeletonCard className="space-y-3">
          <Block className="h-5 w-40 rounded-lg" />
          <Block className="h-14 w-full rounded-xl" />
          <Block className="h-14 w-full rounded-xl" />
          <Block className="h-14 w-full rounded-xl" />
        </SkeletonCard>
      </div>
    </div>
  );
}

export function AdminReportsSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <Block className="h-7 w-36 rounded-xl" />
          <Block className="h-4 w-64 max-w-full rounded-md" />
        </div>
        <div className="flex gap-2">
          <Block className="h-10 w-36 rounded-xl" />
          <Block className="h-10 w-28 rounded-xl" />
        </div>
      </div>
      <AdminReportsContentSkeleton />
    </div>
  );
}

export function AdminRemindersContentSkeleton() {
  return (
    <div className="space-y-5 sm:space-y-6">
      <SkeletonCard className="space-y-3">
        <Block className="h-6 w-40 rounded-lg" />
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Block className="h-28 rounded-2xl" />
          <Block className="h-28 rounded-2xl" />
        </div>
      </SkeletonCard>
      <div className="space-y-3">
        <Block className="h-5 w-36 rounded-lg" />
        <div className="grid gap-2.5 sm:grid-cols-2">
          <SkeletonCard className="space-y-2">
            <Block className="h-3.5 w-24 rounded-md" />
            <Block className="h-4 w-40 rounded-md" />
            <Block className="h-3 w-48 rounded-md" />
          </SkeletonCard>
          <SkeletonCard className="space-y-2">
            <Block className="h-3.5 w-24 rounded-md" />
            <Block className="h-4 w-40 rounded-md" />
            <Block className="h-3 w-48 rounded-md" />
          </SkeletonCard>
        </div>
      </div>
    </div>
  );
}

export function AdminRemindersSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-2">
        <Block className="h-7 w-40 rounded-xl" />
        <Block className="h-4 w-72 max-w-full rounded-md" />
      </div>
      <AdminRemindersContentSkeleton />
    </div>
  );
}

export function AdminGuideContentSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-5">
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonCard key={i} className="space-y-3">
          <div className="flex items-center gap-3">
            <Block className="h-9 w-9 shrink-0 rounded-xl" />
            <div className="space-y-1.5">
              <Block className="h-4 w-44 rounded-md" />
              <Block className="h-3 w-64 max-w-full rounded-md" />
            </div>
          </div>
          <Block className="h-14 w-full rounded-xl" />
        </SkeletonCard>
      ))}
    </div>
  );
}

export function AdminGuideSkeleton() {
  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="space-y-2">
        <Block className="h-3.5 w-24 rounded-md" />
        <Block className="h-7 w-64 max-w-full rounded-xl" />
        <Block className="h-4 w-80 max-w-full rounded-md" />
      </div>
      <SkeletonCard className="space-y-2.5 p-3.5 sm:p-4">
        <Block className="h-3.5 w-32 rounded-md" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Block key={i} className="h-8 w-24 rounded-xl" />
          ))}
        </div>
      </SkeletonCard>
      <AdminGuideContentSkeleton />
    </div>
  );
}

export function SettingsPanelSkeleton() {
  return (
    <div className="space-y-5 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6">
      <div className="space-y-2 border-b border-border-subtle pb-4">
        <Block className="h-5 w-44 rounded-lg" />
        <Block className="h-3.5 w-72 max-w-full rounded-md" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Block className="h-3.5 w-28 rounded-md" />
          <Block className="h-10 w-full rounded-xl" />
        </div>
        <div className="space-y-2">
          <Block className="h-3.5 w-32 rounded-md" />
          <Block className="h-10 w-full rounded-xl" />
        </div>
      </div>
      <div className="space-y-2">
        <Block className="h-3.5 w-36 rounded-md" />
        <Block className="h-24 w-full rounded-xl" />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Block className="h-10 w-24 rounded-xl" />
        <Block className="h-10 w-32 rounded-xl" />
      </div>
    </div>
  );
}

export function AdminSettingsSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-2">
        <Block className="h-7 w-40 rounded-xl" />
        <Block className="h-4 w-72 max-w-full rounded-md" />
      </div>
      <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <Block key={i} className="h-9 w-28 shrink-0 rounded-xl" />
          ))}
        </div>
        <div className="hidden w-64 shrink-0 space-y-2 lg:block">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} className="p-2.5">
              <Block className="h-7 w-full rounded-lg" />
            </SkeletonCard>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <SettingsPanelSkeleton />
        </div>
      </div>
    </div>
  );
}
