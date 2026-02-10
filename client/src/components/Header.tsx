import React from "react";
import { ChevronDown, HelpCircle, Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/constants";

export interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps): React.JSX.Element {
  return (
    <header
      className={cn(
        "relative bg-white border-b border-gray-200 shadow-sm shrink-0",
        className
      )}
    >
      <div className="px-3 sm:px-6 py-3 sm:py-4 md:pl-16 flex items-center justify-between">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
            CRM Activity &amp; Logs
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor and audit system events from your CRM
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0" role="navigation">
          <div className="hidden md:flex items-center gap-2 px-3 py-2.5 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-gray-200">
            <span className="text-sm font-semibold" style={{ color: BRAND.gray }}>EZ</span>
            <span className="text-sm font-semibold" style={{ color: BRAND.blue }}>insurance</span>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
          <button
            className="p-2.5 hover:bg-gray-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
            aria-label="Help"
          >
            <HelpCircle size={20} className="text-gray-600" />
          </button>
          <button
            className="relative p-2.5 hover:bg-gray-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
            aria-label="Notifications"
          >
            <Bell size={20} className="text-gray-600" />
            <span
              className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: BRAND.blue }}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
