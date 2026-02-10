import React from "react";
import {
  Plus,
  Pencil,
  Trash2,
  LogIn,
  Download,
  Eye,
  Inbox,
  type LucideIcon,
} from "lucide-react";
import { MOCK_ACTIVITY_EVENTS } from "@/lib/activityTypes";
import type { ActivityAction, ActivityEvent } from "@/lib/activityTypes";
import { cn } from "@/lib/utils";

const actionConfig: Record<
  ActivityAction,
  { label: string; icon: LucideIcon; className: string }
> = {
  create: { label: "Created", icon: Plus, className: "bg-emerald-500/10 text-emerald-700 border-emerald-200" },
  update: { label: "Updated", icon: Pencil, className: "bg-blue-500/10 text-blue-700 border-blue-200" },
  delete: { label: "Deleted", icon: Trash2, className: "bg-red-500/10 text-red-700 border-red-200" },
  login: { label: "Login", icon: LogIn, className: "bg-violet-500/10 text-violet-700 border-violet-200" },
  export: { label: "Exported", icon: Download, className: "bg-amber-500/10 text-amber-700 border-amber-200" },
  view: { label: "Viewed", icon: Eye, className: "bg-gray-500/10 text-gray-700 border-gray-200" },
};

function formatTimestamp(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  const dateStr = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const timeStr = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  return sameDay ? timeStr : `${dateStr} ${timeStr}`;
}

function formatRelative(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffM = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMs / 3600000);
  const diffD = Math.floor(diffMs / 86400000);
  if (diffM < 1) return "Just now";
  if (diffM < 60) return `${diffM}m ago`;
  if (diffH < 24) return `${diffH}h ago`;
  if (diffD === 1) return "Yesterday";
  return formatTimestamp(iso);
}

function EventRow({ event }: { event: ActivityEvent }) {
  const config = actionConfig[event.action];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex gap-3 py-3 px-3 sm:gap-4 sm:py-3.5 sm:px-4 border-b border-gray-100 last:border-b-0",
        "hover:bg-gray-50/80 transition-colors"
      )}
      role="row"
    >
      <div className="flex flex-col items-center shrink-0 pt-0.5">
        <div
          className={cn(
            "w-9 h-9 rounded-full border flex items-center justify-center shrink-0",
            config.className
          )}
        >
          <Icon className="w-4 h-4" aria-hidden />
        </div>
        <div className="w-px flex-1 min-h-[6px] bg-gray-200 mt-2" aria-hidden />
      </div>

      <div className="flex-1 min-w-0 py-0.5">
        <p className="text-sm font-medium text-gray-900">{event.description}</p>
        <p className="text-xs text-gray-500 mt-1.5">
          <span className="font-medium text-gray-700">{event.userName}</span>
          {" · "}
          <span title={event.timestamp}>{formatRelative(event.timestamp)}</span>
          {event.entityLabel && (
            <>
              {" · "}
              <span className="text-gray-500">{event.entityLabel}</span>
            </>
          )}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <time
          dateTime={event.timestamp}
          className="text-xs text-gray-400 tabular-nums"
          title={event.timestamp}
        >
          {formatTimestamp(event.timestamp)}
        </time>
      </div>
    </div>
  );
}

function TimelineSkeleton() {
  return (
    <div className="animate-pulse space-y-0">
      <div className="grid grid-cols-[auto_1fr_auto] gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-3.5 border-b border-gray-100">
        <div className="w-9 h-4 rounded bg-gray-200" />
        <div className="h-4 rounded bg-gray-200 w-3/4" />
        <div className="h-4 rounded bg-gray-200 w-20 ml-auto" />
      </div>
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div key={i} className="flex gap-3 py-3 px-3 sm:gap-4 sm:py-3.5 sm:px-4 border-b border-gray-50">
          <div className="w-9 h-9 rounded-full bg-gray-200 shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 rounded bg-gray-200 w-full max-w-md" />
            <div className="h-3 rounded bg-gray-100 w-2/3" />
          </div>
          <div className="h-3 rounded bg-gray-100 w-16 shrink-0" />
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <Inbox className="w-7 h-7 text-gray-400" aria-hidden />
      </div>
      <p className="text-sm font-medium text-gray-900 mb-1">No events found</p>
      <p className="text-sm text-gray-500 max-w-xs">
        No activity matches the current filters. Try a different date range or event type.
      </p>
    </div>
  );
}

export interface ActivityTimelineProps {
  className?: string;
  events?: ActivityEvent[];
  loading?: boolean;
}

export default function ActivityTimeline({
  className,
  events = MOCK_ACTIVITY_EVENTS,
  loading = false,
}: ActivityTimelineProps): React.JSX.Element {
  return (
    <div
      className={cn(
        "bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm",
        "flex flex-col",
        className
      )}
      role="table"
      aria-label="Activity log"
    >
      <div
        className="grid grid-cols-[auto_1fr_auto] gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-3.5 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider"
        role="row"
      >
        <div className="w-9" aria-hidden />
        <span>Event</span>
        <span className="text-right">Time</span>
      </div>

      <div className="overflow-y-auto max-h-[calc(100vh-340px)] min-h-[300px]">
        {loading ? (
          <TimelineSkeleton />
        ) : events.length === 0 ? (
          <EmptyState />
        ) : (
          events.map((event) => <EventRow key={event.id} event={event} />)
        )}
      </div>
    </div>
  );
}
