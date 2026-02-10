import React from "react";
import { MOCK_ACTIVITY_SUMMARY } from "@/lib/activityTypes";
import type { ActivitySummary } from "@/lib/activityTypes";
import { cn } from "@/lib/utils";

export interface CompactStatsRowProps {
  className?: string;
  summary?: ActivitySummary | null;
}

const STAT_LABELS: Record<string, string> = {
  today: "Today",
  week: "This week",
  users: "Active users",
  total: "Total (period)",
};

export default function CompactStatsRow({ className, summary }: CompactStatsRowProps): React.JSX.Element {
  const s = summary ?? MOCK_ACTIVITY_SUMMARY;
  const items = [
    { key: "today", label: STAT_LABELS.today, value: s.eventsToday },
    { key: "week", label: STAT_LABELS.week, value: s.eventsThisWeek },
    { key: "users", label: STAT_LABELS.users, value: s.activeUsersCount },
    { key: "total", label: STAT_LABELS.total, value: s.totalEvents },
  ];

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-6 gap-y-2 py-3 px-3 sm:gap-x-8 sm:gap-y-3 sm:py-4 sm:px-4 rounded-lg bg-gray-50/80 border border-gray-100",
        className
      )}
      aria-label="Activity summary"
    >
      {items.map(({ key, label, value }) => (
        <div key={key} className="flex items-baseline gap-2">
          <span className="text-sm text-gray-500">{label}</span>
          <span className="text-base font-semibold text-gray-900 tabular-nums">{value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}
