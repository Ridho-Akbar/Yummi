"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SettingsTabs } from "./SettingsTabs";
import { SettingsPanelSkeleton } from "@/components/ui/PageSkeleton";

interface SettingsTabContainerProps {
  current: string;
  children: React.ReactNode;
}

const SKELETON_DELAY_MS = 220;

export function SettingsTabContainer({
  current,
  children,
}: SettingsTabContainerProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pendingTab, setPendingTab] = useState<string | null>(null);
  const [delayedTab, setDelayedTab] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const activeTab = isPending && pendingTab ? pendingTab : current;
  const isSwitching = isPending && pendingTab !== null && pendingTab !== current;
  const showSwitchingSkeleton = isSwitching && delayedTab === pendingTab;

  const handleSelectTab = (tabKey: string) => {
    if (tabKey === activeTab) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setPendingTab(tabKey);
    setDelayedTab(null);
    timerRef.current = setTimeout(() => {
      setDelayedTab(tabKey);
    }, SKELETON_DELAY_MS);
    startTransition(() => {
      router.push(`/admin/settings?tab=${tabKey}`, { scroll: false });
    });
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
      <SettingsTabs
        current={activeTab}
        pendingTab={isSwitching ? pendingTab : null}
        onSelectTab={handleSelectTab}
      />
      <div className="min-w-0 flex-1">
        {showSwitchingSkeleton ? <SettingsPanelSkeleton /> : children}
      </div>
    </div>
  );
}
