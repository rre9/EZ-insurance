import { Menu, X, ChevronDown, HelpCircle, Bell, Activity, FileText, TrendingUp, User, Settings, Bell as BellIcon } from "lucide-react";
import clsx from "clsx";
import { useLocation, Link } from "wouter";
import { BRAND } from "@/lib/constants";

interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: "activity", label: "Activity Logs", path: "/", icon: Activity },
  { id: "reports", label: "Reports", path: "/reports", icon: FileText },
  { id: "analytics", label: "Analytics", path: "/analytics", icon: TrendingUp },
  { id: "profile", label: "Profile", path: "/profile", icon: User },
  { id: "settings", label: "Settings", path: "/settings", icon: Settings },
  { id: "notifications", label: "Notifications", path: "/notifications", icon: BellIcon, badge: 8 },
];

export default function Sidebar({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}) {
  const [location] = useLocation();

  const handleNavClick = () => {
    setIsOpen(false);
  };
  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-50 p-2.5 bg-white rounded-lg shadow-md border border-gray-200 hover:bg-gray-50"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
      )}

      <aside
        className={clsx(
          "fixed top-0 left-0 w-80 h-screen z-40 flex flex-col overflow-y-auto md:overflow-visible",
          "bg-white text-gray-900",
          "transition-transform duration-300 will-change-transform",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 p-2 bg-white/90 rounded-lg shadow hover:bg-white transition"
          aria-label="Close sidebar"
        >
          <X size={20} className="text-gray-900" />
        </button>
        <div className="p-6 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight" style={{ color: BRAND.gray }}>EZ</span>
            <span className="font-bold text-lg tracking-tight" style={{ color: BRAND.blue }}>insurance</span>
          </div>
        </div>

        
        <div className="px-6 py-3 border-b border-gray-200 sm:hidden">
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
              <div className="w-9 h-4 bg-gray-300 rounded-full relative">
                <div className="w-3.5 h-3.5 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm" />
              </div>
              <span className="text-gray-900 font-medium">العربية</span>
            </div>

            {/* Help */}
            <button className="p-2.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
              <HelpCircle size={16} />
            </button>

            {/* Notifications */}
            <button className="relative p-2.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
              <Bell size={16} />
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: BRAND.blue }} />
            </button>
          </div>
        </div>


        {/* Company Selector للجوال فقط */}
        <div className="px-6 py-3 border-b border-gray-200 sm:hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 rounded-lg">
            <span className="text-lg">🏢</span>
            <div className="flex-1">
              <div className="text-sm text-gray-500">Organization</div>
              <div className="font-medium">
                <span style={{ color: BRAND.gray }}>EZ</span> <span style={{ color: BRAND.blue }}>insurance</span>
              </div>
            </div>
            <ChevronDown size={14} className="text-gray-500" />
          </div>
        </div>

        {/* CRM Activity filters (mobile) */}
        <div className="px-6 py-3 border-b border-gray-200 sm:hidden">
          <h3 className="text-lg font-bold text-gray-900 mb-4">CRM Activity</h3>
          
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 rounded-lg">
              <span className="text-lg">📅</span>
              <div className="flex-1">
                <div className="text-sm text-gray-500">Date Range</div>
                <div className="text-gray-900 font-medium">Last 30 Days</div>
              </div>
              <ChevronDown size={14} className="text-gray-500" />
            </div>
            
            <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 rounded-lg">
              <span className="text-lg">🔽</span>
              <div className="flex-1">
                <div className="text-sm text-gray-500">Event Type</div>
                <div className="text-gray-900 font-medium">All Events</div>
              </div>
              <ChevronDown size={14} className="text-gray-500" />
            </div>
          </div>
        </div>

        {/* عناصر التنقل */}
        <nav className="flex-1 px-6 py-2 overflow-y-auto" aria-label="Main navigation">
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = location === item.path;
              return (
                <Link
                  key={item.id}
                  href={item.path}
                  onClick={handleNavClick}
                  className={clsx(
                    "w-full flex items-center justify-between px-5 py-3.5 rounded-lg transition-all duration-200 group",
                    "active:scale-[0.98] touch-manipulation",
                    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200",
                    isActive ? "text-white" : "text-gray-700 hover:bg-gray-50"
                  )}
                  style={isActive ? { backgroundColor: BRAND.blue } : undefined}
                  onMouseEnter={isActive ? (e) => { e.currentTarget.style.backgroundColor = BRAND.blueHover; } : undefined}
                  onMouseLeave={isActive ? (e) => { e.currentTarget.style.backgroundColor = BRAND.blue; } : undefined}
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <item.icon
                      className={clsx(
                        "w-5 h-5 transition-colors shrink-0",
                        isActive ? "text-white" : "text-gray-500 group-hover:text-gray-700"
                      )}
                    />
                    <span className="font-medium text-base whitespace-nowrap truncate">
                      {item.label}
                    </span>
                  </div>
                  {item.badge != null && (
                    <span
                      className={clsx(
                        "text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center min-w-[20px] shrink-0",
                        isActive ? "bg-white/30 text-white" : "text-white"
                      )}
                      style={isActive ? undefined : { backgroundColor: BRAND.blue }}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* الملف الشخصي */}
        <div className="p-6 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
              HA
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm font-semibold text-gray-900">Hashem Alhadad</div>
              <div className="text-xs text-gray-500">CRM Admin</div>
            </div>
          </div>
          <button className="w-full mt-3 flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
            <span>→</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay للجوال فقط */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
