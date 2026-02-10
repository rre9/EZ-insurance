/**
 * CRM Activity API client for EZ insurance.
 * Set VITE_CRM_API_URL in .env to point to your backend (e.g. https://api.example.com).
 * When unset or on error, mock data is used.
 */

import type { ActivityEvent, ActivitySummary } from "./activityTypes";
import {
  MOCK_ACTIVITY_EVENTS,
  MOCK_ACTIVITY_SUMMARY,
} from "./activityTypes";

const getBaseUrl = (): string => {
  const url = import.meta.env.VITE_CRM_API_URL;
  return typeof url === "string" && url.trim() ? url.replace(/\/$/, "") : "";
};

export interface ActivityLogsParams {
  dateRange?: string; // "7d" | "30d" | "90d" | "1y"
  eventType?: string; // "all" | "create" | "update" | ...
  userId?: string;    // "all" or user id
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface ActivityLogsResponse {
  data: ActivityEvent[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ActivitySummaryParams {
  dateRange?: string;
  eventType?: string;
  userId?: string;
}

function getDateRangeBounds(dateRange: string): { from: string; to: string } {
  const to = new Date();
  const from = new Date();
  switch (dateRange) {
    case "7d":
      from.setDate(from.getDate() - 7);
      break;
    case "30d":
      from.setDate(from.getDate() - 30);
      break;
    case "90d":
      from.setDate(from.getDate() - 90);
      break;
    case "1y":
      from.setFullYear(from.getFullYear() - 1);
      break;
    case "month":
      from.setDate(1);
      from.setHours(0, 0, 0, 0);
      break;
    default:
      from.setDate(from.getDate() - 30);
  }
  return {
    from: from.toISOString(),
    to: to.toISOString(),
  };
}

function buildQuery(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== "all") {
      search.set(key, String(value));
    }
  });
  const q = search.toString();
  return q ? `?${q}` : "";
}

/**
 * Fetch activity logs from CRM API.
 * Falls back to mock data when API is not configured or request fails.
 */
export async function fetchActivityLogs(
  params: ActivityLogsParams = {}
): Promise<ActivityLogsResponse> {
  const base = getBaseUrl();
  const { from, to } = getDateRangeBounds(params.dateRange ?? "30d");
  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 50;

  if (!base) {
    return mockActivityLogsResponse(params);
  }

  const query = buildQuery({
    from,
    to,
    action: params.eventType,
    userId: params.userId,
    q: params.search,
    page,
    limit: pageSize,
  });

  try {
    const res = await fetch(`${base}/api/crm/activity${query}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      throw new Error(`API ${res.status}`);
    }

    const json = await res.json();

    // Support both { data, total, page, pageSize } and { events, total } shapes
    const data: ActivityEvent[] = Array.isArray(json.data)
      ? json.data
      : Array.isArray(json.events)
        ? json.events
        : [];
    const total = typeof json.total === "number" ? json.total : data.length;
    return {
      data,
      total,
      page: typeof json.page === "number" ? json.page : page,
      pageSize: typeof json.pageSize === "number" ? json.pageSize : pageSize,
    };
  } catch {
    return mockActivityLogsResponse(params);
  }
}

/**
 * Fetch activity summary from CRM API.
 * Falls back to mock when API is not configured or request fails.
 */
export async function fetchActivitySummary(
  params: ActivitySummaryParams = {}
): Promise<ActivitySummary> {
  const base = getBaseUrl();
  const { from, to } = getDateRangeBounds(params.dateRange ?? "30d");

  if (!base) {
    return MOCK_ACTIVITY_SUMMARY;
  }

  const query = buildQuery({
    from,
    to,
    action: params.eventType,
    userId: params.userId,
  });

  try {
    const res = await fetch(`${base}/api/crm/activity/summary${query}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      throw new Error(`API ${res.status}`);
    }

    const json = await res.json();
    return json as ActivitySummary;
  } catch {
    return MOCK_ACTIVITY_SUMMARY;
  }
}

function mockActivityLogsResponse(params: ActivityLogsParams): ActivityLogsResponse {
  let list = [...MOCK_ACTIVITY_EVENTS];
  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 50;

  if (params.eventType && params.eventType !== "all") {
    list = list.filter((e) => e.action === params.eventType);
  }
  if (params.userId && params.userId !== "all") {
    list = list.filter((e) => e.userId === params.userId);
  }
  if (params.search && params.search.trim()) {
    const q = params.search.trim().toLowerCase();
    list = list.filter(
      (e) =>
        e.description.toLowerCase().includes(q) ||
        e.userName.toLowerCase().includes(q) ||
        (e.entityLabel?.toLowerCase().includes(q) ?? false)
    );
  }

  const total = list.length;
  const start = (page - 1) * pageSize;
  const data = list.slice(start, start + pageSize);

  return { data, total, page, pageSize };
}
