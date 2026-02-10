import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import Header from "@/components/Header";
import { FileText, Download, Percent, TrendingUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/constants";

const DUMMY_RATES = [
  { label: "نسبة إتمام المطالبات", value: "94.2%", sub: "آخر 30 يوم", trend: "+2.1%", positive: true, highlight: false },
  { label: "نسبة الاستجابة", value: "98.5%", sub: "خلال 24 ساعة", trend: "+0.5%", positive: true, highlight: false },
  { label: "نسبة رضا العملاء", value: "4.6/5", sub: "متوسط التقييم", trend: "مستقر", positive: null, highlight: false },
  { label: "نسبة تفعيل البوليصات", value: "87%", sub: "هذا الشهر", trend: "+3%", positive: true, highlight: true },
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
      <Header
        title="Reports"
        description="تقارير النشاط والتقارير الدورية من الـ CRM."
      />
      <div className="flex-1 flex flex-col min-h-0 bg-gray-50">
        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
            {/* النسب الرئيسية */}
            <section aria-label="النسب الرئيسية" className="space-y-4">
              <div className="flex items-center gap-2">
                <span
                  className="w-1 h-6 rounded-full shrink-0"
                  style={{ backgroundColor: BRAND.blue }}
                />
                <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider flex items-center gap-2">
                  <Percent className="w-4 h-4 opacity-70" style={{ color: BRAND.blue }} />
                  النسب الرئيسية
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {DUMMY_RATES.map((r) => (
                  <div
                    key={r.label}
                    className={cn(
                      "rounded-xl p-6 shadow-sm border transition-all duration-200",
                      r.highlight
                        ? "hover:shadow-md border-transparent"
                        : "bg-white border-gray-200 hover:shadow-md hover:border-gray-300"
                    )}
                    style={r.highlight ? { backgroundColor: BRAND.blue, borderColor: BRAND.blueHover } : undefined}
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <p className={cn(
                        "text-xs font-medium uppercase tracking-wider leading-tight",
                        r.highlight ? "text-white/90" : "text-gray-500"
                      )}>
                        {r.label}
                      </p>
                      {r.positive === true && (
                        <span
                          className={cn(
                            "inline-flex items-center gap-0.5 text-xs font-semibold shrink-0",
                            r.highlight ? "text-white" : ""
                          )}
                          style={!r.highlight ? { color: BRAND.blue } : undefined}
                        >
                          <TrendingUp className="w-3.5 h-3.5" />
                          {r.trend}
                        </span>
                      )}
                      {r.positive === null && (
                        <span className={cn(
                          "inline-flex items-center gap-0.5 text-xs font-medium shrink-0",
                          r.highlight ? "text-white/90" : "text-gray-500"
                        )}>
                          <Minus className="w-3.5 h-3.5" />
                          {r.trend}
                        </span>
                      )}
                    </div>
                    <p className={cn(
                      "text-2xl sm:text-3xl font-bold tracking-tight tabular-nums",
                      r.highlight ? "text-white" : "text-gray-900"
                    )}>
                      {r.value}
                    </p>
                    <p className={cn(
                      "text-xs mt-1.5",
                      r.highlight ? "text-white/90" : "text-gray-500"
                    )}>
                      {r.sub}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* التقارير المتاحة */}
            <section aria-label="التقارير المتاحة" className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span
                    className="w-1 h-6 rounded-full shrink-0"
                    style={{ backgroundColor: BRAND.blue }}
                  />
                  <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4 opacity-70" style={{ color: BRAND.blue }} />
                    التقارير المتاحة
                  </h2>
                </div>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl shadow-sm hover:shadow transition-all duration-200 w-full sm:w-auto"
                  style={{
                    backgroundColor: BRAND.blue,
                    boxShadow: `0 1px 2px rgba(0,0,0,0.05), 0 0 0 1px ${BRAND.blue}20`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = BRAND.blueHover;
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = BRAND.blue;
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Download className="w-4 h-4" />
                  تصدير الكل
                </button>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-right min-w-[640px]">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-5 py-4 font-semibold text-gray-700">التقرير</th>
                        <th className="px-5 py-4 font-semibold text-gray-700">الفترة</th>
                        <th className="px-5 py-4 font-semibold text-gray-700">النوع</th>
                        <th className="px-5 py-4 font-semibold text-gray-700">الحالة</th>
                        <th className="px-5 py-4 font-semibold text-gray-700">التاريخ</th>
                        <th className="px-5 py-4 w-14 text-center">إجراء</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DUMMY_REPORTS.map((row, i) => (
                        <tr
                          key={row.id}
                          className={cn(
                            "border-b border-gray-100 last:border-b-0 transition-colors",
                            i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                          )}
                        >
                          <td className="px-5 py-4 font-medium text-gray-900">{row.name}</td>
                          <td className="px-5 py-4 text-gray-600">{row.period}</td>
                          <td className="px-5 py-4 text-gray-600">{row.type}</td>
                          <td className="px-5 py-4">
                            <span
                              className={cn(
                                "inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold",
                                row.status === "Ready"
                                  ? "text-white"
                                  : "bg-amber-50 text-amber-800 border border-amber-200/80"
                              )}
                              style={row.status === "Ready" ? { backgroundColor: BRAND.blue } : undefined}
                            >
                              {row.status === "Ready" ? "جاهز" : "قيد المعالجة"}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-gray-500 tabular-nums">{row.date}</td>
                          <td className="px-5 py-4 text-center">
                            <button
                              type="button"
                              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white transition-all duration-200"
                              style={{
                                backgroundColor: "transparent",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = BRAND.blue;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "transparent";
                              }}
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

            <p className="text-xs text-gray-400 text-center py-6">
              بيانات توضيحية فقط — غير مرتبطة بـ API
            </p>
          </div>
        </main>
      </div>
    </DashboardLayout>
  );
}
