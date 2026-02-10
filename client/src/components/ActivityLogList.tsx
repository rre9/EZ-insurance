import { MoreVertical } from "lucide-react";
import { MOCK_ACTIVITY_EVENTS } from "@/lib/activityTypes";
import type { ActivityAction } from "@/lib/activityTypes";

const actionLabels: Record<ActivityAction, string> = {
  create: "Created",
  update: "Updated",
  delete: "Deleted",
  login: "Login",
  export: "Exported",
  view: "Viewed",
};

const actionColors: Record<ActivityAction, string> = {
  create: "bg-green-100 text-green-800",
  update: "bg-blue-100 text-blue-800",
  delete: "bg-red-100 text-red-800",
  login: "bg-purple-100 text-purple-800",
  export: "bg-amber-100 text-amber-800",
  view: "bg-gray-100 text-gray-800",
};

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function formatRelative(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffM = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMs / 3600000);
  if (diffM < 60) return `${diffM}m ago`;
  if (diffH < 24) return `${diffH}h ago`;
  return formatTime(iso);
}

export default function ActivityLogList() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4 md:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h2 className="text-base sm:text-lg font-bold text-gray-900">Recent Activity</h2>
        <button
          className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="More options"
        >
          <MoreVertical size={16} className="text-gray-600 sm:w-5 sm:h-5" />
        </button>
      </div>

      <div className="space-y-3 max-h-[320px] overflow-y-auto">
        {MOCK_ACTIVITY_EVENTS.map((event) => (
          <div
            key={event.id}
            className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0"
          >
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium shrink-0 ${actionColors[event.action]}`}
            >
              {actionLabels[event.action]}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-gray-900 truncate">{event.description}</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {event.userName} · {formatRelative(event.timestamp)}
              </p>
            </div>
            <span className="text-xs text-gray-400 shrink-0" title={event.timestamp}>
              {formatTime(event.timestamp)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
