"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SettingsTabs } from "./SettingsTabs";
import { SettingsPanelSkeleton } from "@/components/ui/PageSkeleton";

interface SettingsTabContainerProps {
  current: string;
  children: React.ReactNode;
}

export function SettingsTabContainer({
  current,
  children,
}: SettingsTabContainerProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pendingTab, setPendingTab] = useState<string | null>(null);

  const activeTab = isPending && pendingTab ? pendingTab : current;
  const showSwitchingSkeleton = isPending && pendingTab !== null && pendingTab !== current;

  const handleSelectTab = (tabKey: string) => {
    if (tabKey === activeTab) return;
    setPendingTab(tabKey);
    startTransition(() => {
      router.push(`/admin/settings?tab=${tabKey}`, { scroll: false });
    });
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
      <SettingsTabs
        current={activeTab}
        pendingTab={showSwitchingSkeleton ? pendingTab : null}
        onSelectTab={handleSelectTab}
      />
      <div className="min-w-0 flex-1">
        {showSwitchingSkeleton ? <SettingsPanelSkeleton /> : children}
      </div>
    </div>
  );
}
