import React from 'react';
import { RefreshCw, Download, Filter, List } from "lucide-react";
import { cn } from "@/lib/utils";

// Type definitions
export interface ActionButton {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  bgColor: string;
  description?: string;
  disabled?: boolean;
}

export interface QuickActionsProps {
  className?: string;
  onActionClick?: (actionId: string) => void;
}

// Action configuration – CRM Activity
const ACTIONS: ActionButton[] = [
  {
    id: "refresh",
    label: "Refresh Data",
    icon: RefreshCw,
    bgColor: "bg-indigo-600",
    description: "Reload activity from CRM API",
  },
  {
    id: "export",
    label: "Export Logs",
    icon: Download,
    bgColor: "bg-green-600",
    description: "Export activity logs (CSV/JSON)",
  },
  {
    id: "filter",
    label: "Filter by User",
    icon: Filter,
    bgColor: "bg-blue-600",
    description: "Filter activity by user",
  },
  {
    id: "full-log",
    label: "View Full Log",
    icon: List,
    bgColor: "bg-purple-600",
    description: "Open full activity log",
  },
] as const;

export default function QuickActions({ 
  className, 
  onActionClick 
}: QuickActionsProps): React.JSX.Element {
  const handleActionClick = (actionId: string) => {
    onActionClick?.(actionId);
    console.log(`Action clicked: ${actionId}`);
  };

  return (
    <section 
      className={cn(
        "bg-white rounded-lg border border-gray-200 p-3 sm:p-4 md:p-6",
        className
      )}
      aria-label="Quick Actions"
    >
      <header className="mb-3 sm:mb-4">
        <h2 className="text-base sm:text-lg font-bold text-gray-900">
          Quick Actions
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          CRM activity and log actions
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {ACTIONS.map((action) => (
          <button
            key={action.id}
            onClick={() => handleActionClick(action.id)}
            disabled={action.disabled}
            className={cn(
              "flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg border border-gray-200",
              "transition-all duration-200 min-h-[60px] sm:min-h-[70px]",
              "bg-white hover:bg-gray-50 hover:shadow-md hover:scale-[1.02]",
              "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
              action.disabled && "cursor-not-allowed"
            )}
            aria-label={`${action.label}${action.description ? ` - ${action.description}` : ''}`}
            title={action.description}
          >
            <div 
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                action.bgColor
              )}
            >
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-xs sm:text-sm text-left text-gray-900">
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

