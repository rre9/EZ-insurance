import React from "react";
import { FileText, TrendingUp, User, Settings, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  reports: FileText,
  analytics: TrendingUp,
  profile: User,
  settings: Settings,
  notifications: Bell,
} as const;

export interface PlaceholderPageProps {
  title: string;
  description?: string;
  iconKey?: keyof typeof iconMap;
  className?: string;
}

export default function PlaceholderPage({
  title,
  description = "هذه الواجهة توضيحية فقط ولم يتم ربطها بالبيانات أو الخدمات بعد.",
  iconKey = "reports",
  className,
}: PlaceholderPageProps): React.JSX.Element {
  const Icon = iconMap[iconKey];

  return (
    <div className={cn("flex-1 flex flex-col min-h-0", className)}>
      <header className="relative bg-white border-b border-gray-200 shadow-sm px-3 sm:px-6 py-4 shrink-0">
        <div className="pl-12 sm:pl-0 min-w-0">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight">{title}</h1>
          {description && (
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          )}
        </div>
      </header>
      <main className="flex-1 overflow-auto">
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-3 sm:px-6 py-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
            <Icon className="w-8 h-8 text-gray-400" aria-hidden />
          </div>
          <p className="text-lg font-medium text-gray-900 mb-2">واجهة توضيحية فقط</p>
          <p className="text-sm text-gray-500 max-w-sm">
            لم يتم ربط هذه الصفحة ببيانات أو APIs. يمكن تطويرها لاحقاً عند الحاجة.
          </p>
        </div>
      </main>
    </div>
  );
}
