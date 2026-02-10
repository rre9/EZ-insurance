/**
 * Export activity logs to Excel (.xlsx).
 * Uses current filter period (date range) or optional custom from/to.
 */

import * as XLSX from "xlsx";
import type { ActivityEvent } from "./activityTypes";

const EXPORT_PAGE_SIZE = 5000;

function formatCellTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

/**
 * Build rows for the sheet: header row + one row per event.
 */
export function buildExportRows(events: ActivityEvent[]): unknown[][] {
  const header = ["Time", "User", "Action", "Entity", "Entity ID", "Description"];
  const rows: unknown[][] = [header];
  for (const e of events) {
    rows.push([
      formatCellTime(e.timestamp),
      e.userName,
      e.action,
      e.entity,
      e.entityId ?? "",
      e.description,
    ]);
  }
  return rows;
}

/**
 * Trigger download of an Excel file with the given events.
 * fileName can include period info (e.g. "activity-logs-2025-02.xlsx").
 */
export function downloadActivityExcel(events: ActivityEvent[], fileName?: string): void {
  const rows = buildExportRows(events);
  const ws = XLSX.utils.aoa_to_sheet(rows);

  // Column widths for readability
  ws["!cols"] = [
    { wch: 20 },
    { wch: 18 },
    { wch: 10 },
    { wch: 10 },
    { wch: 14 },
    { wch: 50 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Activity Logs");

  const name = fileName ?? `activity-logs-${new Date().toISOString().slice(0, 10)}.xlsx`;
  XLSX.writeFile(wb, name);
}

/**
 * Max number of records to fetch for a single export (avoid huge responses).
 */
export { EXPORT_PAGE_SIZE };
