import React, { useState, useEffect, useCallback, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import CompactStatsRow from "@/components/CompactStatsRow";
import ActivityTimeline from "@/components/ActivityTimeline";
import ActivitySummarySidebar from "@/components/ActivitySummarySidebar";
import { fetchActivityLogs, fetchActivitySummary } from "@/lib/crmApi";
import { downloadActivityExcel, EXPORT_PAGE_SIZE } from "@/lib/exportLogs";
import type { ActivityEvent, ActivitySummary } from "@/lib/activityTypes";

const PAGE_SIZE = 50;
const SEARCH_DEBOUNCE_MS = 400;

export default function Home(): React.JSX.Element {
  const [dateRange, setDateRange] = useState("30d");
  const [eventType, setEventType] = useState("all");
  const [userId, setUserId] = useState("all");
  const [search, setSearch] = useState("");
  const [searchDebounced, setSearchDebounced] = useState("");
  const [page, setPage] = useState(1);

  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [total, setTotal] = useState(0);
  const [summary, setSummary] = useState<ActivitySummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setSearchDebounced(search);
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [search]);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [logsRes, summaryRes] = await Promise.all([
        fetchActivityLogs({
          dateRange,
          eventType: eventType === "all" ? undefined : eventType,
          userId: userId === "all" ? undefined : userId,
          search: searchDebounced.trim() || undefined,
          page,
          pageSize: PAGE_SIZE,
        }),
        fetchActivitySummary({
          dateRange,
          eventType: eventType === "all" ? undefined : eventType,
          userId: userId === "all" ? undefined : userId,
        }),
      ]);
      setEvents(logsRes.data);
      setTotal(logsRes.total);
      setSummary(summaryRes);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load activity");
      setEvents([]);
      setTotal(0);
      setSummary(null);
    } finally {
      setLoading(false);
    }
  }, [dateRange, eventType, userId, searchDebounced, page]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  const resetPage = useCallback(() => setPage(1), []);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  const showToast = useCallback((message: string) => {
    if (toastRef.current) clearTimeout(toastRef.current);
    setToast(message);
    toastRef.current = setTimeout(() => {
      setToast(null);
      toastRef.current = null;
    }, 3000);
  }, []);

  const handleExportClick = useCallback(async () => {
    setExporting(true);
    try {
      const res = await fetchActivityLogs({
        dateRange,
        eventType: eventType === "all" ? undefined : eventType,
        userId: userId === "all" ? undefined : userId,
        search: searchDebounced.trim() || undefined,
        page: 1,
        pageSize: EXPORT_PAGE_SIZE,
      });
      const fileName = `activity-logs-${dateRange}-${new Date().toISOString().slice(0, 10)}.xlsx`;
      downloadActivityExcel(res.data, fileName);
      showToast("Export completed. File downloaded.");
    } catch (e) {
      showToast("Export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  }, [dateRange, eventType, userId, searchDebounced, showToast]);

  return (
    <DashboardLayout>
      <Header />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg shadow-xl bg-gray-900 text-white text-sm font-medium"
        >
          {toast}
        </div>
      )}

      <main className="flex-1 flex flex-col min-h-0">
        <FilterBar
          dateRange={dateRange}
          eventType={eventType}
          userId={userId}
          search={search}
          onDateRangeChange={(v) => { setDateRange(v); resetPage(); }}
          onEventTypeChange={(v) => { setEventType(v); resetPage(); }}
          onUserChange={(v) => { setUserId(v); resetPage(); }}
          onSearchChange={setSearch}
          onExportClick={handleExportClick}
          exportDisabled={loading || exporting}
          exportLabel={exporting ? "Exporting…" : "Export"}
        />

        <div className="flex-1 overflow-auto">
          <div className="px-3 py-4 sm:px-6 sm:py-5">
            {error && (
              <div className="mb-4 py-3 px-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800 flex items-center gap-2">
                <span className="font-medium">Error:</span>
                {error}
              </div>
            )}
            <CompactStatsRow summary={summary} />

            <div className="pt-5 flex gap-5 flex-col lg:flex-row">
              <section className="flex-1 min-w-0" aria-label="Activity log">
                <ActivityTimeline events={events} loading={loading && events.length === 0} />
                {totalPages > 1 && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <p className="text-gray-500">
                      Page <span className="font-semibold text-gray-700">{page}</span> of{" "}
                      <span className="font-semibold text-gray-700">{totalPages}</span>
                      {" · "}
                      <span className="tabular-nums">{total.toLocaleString()}</span> total
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={!hasPrev}
                        className="px-4 py-2 border border-gray-200 rounded-lg font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={!hasNext}
                        className="px-4 py-2 border border-gray-200 rounded-lg font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </section>
              <aside className="lg:w-60 shrink-0">
                <ActivitySummarySidebar />
              </aside>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}
