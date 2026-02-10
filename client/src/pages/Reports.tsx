import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { FileText, Download, Percent } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/constants";

const DUMMY_RATES = [
  { label: "نسبة إتمام المطالبات", value: "94.2%", sub: "آخر 30 يوم", trend: "+2.1%" },
  { label: "نسبة الاستجابة", value: "98.5%", sub: "خلال 24 ساعة", trend: "+0.5%" },
  { label: "نسبة رضا العملاء", value: "4.6/5", sub: "متوسط التقييم", trend: "مستقر" },
  { label: "نسبة تفعيل البوليصات", value: "87%", sub: "هذا الشهر", trend: "+3%" },
];

const DUMMY_REPORTS = [
  { id: "1", name: "تقرير النشاط الشهري", period: "يناير 2025", type: "Activity", status: "Ready", date: "01 Feb 2025" },
  { id: "2", name: "تقرير المطالبات", period: "آخر 7 أيام", type: "Claims", status: "Ready", date: "08 Feb 2025" },
  { id: "3", name: "تقرير البوليصات المنتهية", period: "Q4 2024", type: "Policies", status: "Processing", date: "15 Jan 2025" },
  { id: "4", name: "تقرير الأداء حسب الفرع", period: "ديسمبر 2024", type: "Performance", status: "Ready", date: "05 Jan 2025" },
  { id: "5", name: "ملخص العمولات", period: "يناير 2025", type: "Commission", status: "Ready", date: "01 Feb 2025" },
];

export default function Reports(): React.JSX.Element {
  return (
    <DashboardLayout>
      <div className="flex-1 flex flex-col min-h-0 bg-gray-50">
        <header className="relative bg-white border-b border-gray-200 px-3 sm:px-6 py-4 sm:py-5 shrink-0">
          <div className="pl-12 sm:pl-0 min-w-0">
            <h1 className="text-2xl font-bold text-black tracking-tight">Reports</h1>
            <p className="text-sm text-gray-500 mt-1">تقارير النشاط والتقارير الدورية من الـ CRM.</p>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <div className="p-3 sm:p-6 space-y-6 sm:space-y-8">
            {/* النسب الرئيسية */}
            <section aria-label="النسب الرئيسية">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Percent className="w-4 h-4 text-gray-400" />
                النسب الرئيسية
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DUMMY_RATES.map((r) => (
                  <div
                    key={r.label}
                    className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md hover:border-gray-300 transition-all"
                  >
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">{r.label}</p>
                    <p className="text-2xl font-bold text-black tracking-tight">{r.value}</p>
                    <p className="text-xs text-gray-500 mt-2">{r.sub}</p>
                    <span
                      className="inline-block mt-3 text-xs font-semibold"
                      style={{ color: r.trend === "مستقر" ? undefined : BRAND.blue }}
                    >
                      {r.trend}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* التقارير المتاحة */}
            <section aria-label="التقارير المتاحة">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  التقارير المتاحة
                </h2>
                <button
                  type="button"
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white rounded-lg border border-transparent transition-colors"
                  style={{ backgroundColor: BRAND.blue }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = BRAND.blueHover;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = BRAND.blue;
                  }}
                >
                  <Download className="w-4 h-4" />
                  تصدير الكل
                </button>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-right">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-5 py-3.5 font-semibold text-gray-600">التقرير</th>
                        <th className="px-5 py-3.5 font-semibold text-gray-600">الفترة</th>
                        <th className="px-5 py-3.5 font-semibold text-gray-600">النوع</th>
                        <th className="px-5 py-3.5 font-semibold text-gray-600">الحالة</th>
                        <th className="px-5 py-3.5 font-semibold text-gray-600">التاريخ</th>
                        <th className="px-5 py-3.5 w-16" />
                      </tr>
                    </thead>
                    <tbody>
                      {DUMMY_REPORTS.map((row) => (
                        <tr
                          key={row.id}
                          className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors"
                        >
                          <td className="px-5 py-3.5 font-medium text-black">{row.name}</td>
                          <td className="px-5 py-3.5 text-gray-600">{row.period}</td>
                          <td className="px-5 py-3.5 text-gray-600">{row.type}</td>
                          <td className="px-5 py-3.5">
                            <span
                              className={cn(
                                "inline-flex px-2.5 py-1 rounded-md text-xs font-semibold",
                                row.status === "Ready"
                                  ? "text-white"
                                  : "bg-gray-100 text-gray-600"
                              )}
                              style={row.status === "Ready" ? { backgroundColor: BRAND.blue } : undefined}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-gray-500 tabular-nums">{row.date}</td>
                          <td className="px-5 py-3.5">
                            <button
                              type="button"
                              className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-colors"
                              aria-label="تحميل"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <p className="text-xs text-gray-400 text-center py-4">
              بيانات توضيحية فقط — غير مرتبطة بـ API
            </p>
          </div>
        </main>
      </div>
    </DashboardLayout>
  );
}
