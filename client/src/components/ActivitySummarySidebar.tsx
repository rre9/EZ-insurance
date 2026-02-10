import React from "react";
import { MOCK_EVENTS_BY_ACTION } from "@/lib/activityTypes";
import { cn } from "@/lib/utils";

export interface ActivitySummarySidebarProps {
  className?: string;
}

export default function ActivitySummarySidebar({ className }: ActivitySummarySidebarProps): React.JSX.Element {
  return (
    <div
      className={cn(
        "bg-white border border-gray-200 rounded-xl p-5 shrink-0 w-full lg:w-60 shadow-sm",
        "flex flex-col",
        className
      )}
      aria-label="Events by type"
    >
      <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Events by type
      </h2>
      <ul className="space-y-3 text-sm">
        {MOCK_EVENTS_BY_ACTION.map(({ name, value, color }) => (
          <li key={name} className="flex items-center gap-3">
            <span
              className="w-2 h-5 rounded-sm shrink-0"
              style={{ backgroundColor: color }}
              aria-hidden
            />
            <span className="text-gray-700 truncate flex-1">{name}</span>
            <span className="tabular-nums font-semibold text-gray-900 shrink-0">{value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
