import { User } from "lucide-react";
import { MOCK_TOP_USERS } from "@/lib/activityTypes";

export default function TopUsersByActivity() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4 md:p-6">
      <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">
        Top Users by Activity
      </h2>
      <div className="space-y-3 sm:space-y-4">
        {MOCK_TOP_USERS.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between p-3 sm:p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                  {user.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500">{user.role}</p>
              </div>
            </div>
            <div className="text-right ml-2 flex-shrink-0">
              <p className="font-bold text-gray-900 text-sm sm:text-base">{user.events}</p>
              <p className="text-xs text-gray-500">events</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
