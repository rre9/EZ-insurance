import React from "react";
import { Calendar, Filter, User, Download, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_USER_OPTIONS } from "@/lib/activityTypes";
import { BRAND } from "@/lib/constants";

export const DATE_RANGE_OPTIONS = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "month", label: "This month" },
  { value: "1y", label: "Last year" },
];

export const EVENT_TYPE_OPTIONS = [
  { value: "all", label: "All events" },
  { value: "create", label: "Created" },
  { value: "update", label: "Updated" },
  { value: "delete", label: "Deleted" },
  { value: "login", label: "Login" },
  { value: "export", label: "Export" },
  { value: "view", label: "Viewed" },
];

const inputClass =
  "h-10 px-3.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:border-transparent focus:ring-[#32ACE2]/30 hover:border-gray-300";

export interface FilterBarProps {
  className?: string;
  dateRange: string;
  eventType: string;
  userId: string;
  search: string;
  onDateRangeChange: (value: string) => void;
  onEventTypeChange: (value: string) => void;
  onUserChange: (value: string) => void;
  onSearchChange: (value: string) => void;
  onExportClick: () => void;
  exportDisabled?: boolean;
  exportLabel?: string;
}

export default function FilterBar({
  className,
  dateRange,
  eventType,
  userId,
  search,
  onDateRangeChange,
  onEventTypeChange,
  onUserChange,
  onSearchChange,
  onExportClick,
  exportDisabled = false,
  exportLabel = "Export",
}: FilterBarProps): React.JSX.Element {
  return (
    <div
      className={cn(
        "sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm",
        "pl-16 pr-3 py-3 sm:px-6 sm:py-4",
        "flex flex-wrap items-center gap-2 sm:gap-4",
        className
      )}
      role="search"
      aria-label="Filter activity logs"
    >
      <span className="sr-only">Filters</span>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4 flex-1">
        <div className="flex items-center gap-2.5">
          <Calendar className="w-4 h-4 text-gray-400 shrink-0" aria-hidden />
          <select
            value={dateRange}
            onChange={(e) => onDateRangeChange(e.target.value)}
            className={cn(inputClass, "cursor-pointer min-w-[140px]")}
            aria-label="Date range"
          >
            {DATE_RANGE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <Filter className="w-4 h-4 text-gray-400 shrink-0" aria-hidden />
          <select
            value={eventType}
            onChange={(e) => onEventTypeChange(e.target.value)}
            className={cn(inputClass, "cursor-pointer min-w-[130px]")}
            aria-label="Event type"
          >
            {EVENT_TYPE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <User className="w-4 h-4 text-gray-400 shrink-0" aria-hidden />
          <select
            value={userId}
            onChange={(e) => onUserChange(e.target.value)}
            className={cn(inputClass, "cursor-pointer min-w-[130px]")}
            aria-label="User"
          >
            {MOCK_USER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <div className="flex-1 min-w-[160px] max-w-sm">
          <label className="sr-only" htmlFor="activity-search">Search logs</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" aria-hidden />
            <input
              id="activity-search"
              type="search"
              placeholder="Search description, user..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className={cn(inputClass, "w-full pl-10")}
              aria-label="Search activity logs"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onExportClick}
        disabled={exportDisabled}
        className="flex items-center gap-2 h-10 px-5 text-white rounded-lg text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ backgroundColor: BRAND.blue }}
        onMouseEnter={(e) => {
          if (!exportDisabled) {
            e.currentTarget.style.backgroundColor = BRAND.blueHover;
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = BRAND.blue;
        }}
        aria-label="Export logs"
      >
        <Download className="w-4 h-4" />
        {exportLabel}
      </button>
    </div>
  );
}
