/**
 * Activity / Logs types and mock data for EZ insurance CRM.
 * In production, these would come from an API (e.g. GET /api/crm/activity).
 */

export type ActivityAction = "create" | "update" | "delete" | "login" | "export" | "view";
export type ActivityEntity = "policy" | "claim" | "user" | "contact" | "lead" | "system";

export interface ActivityEvent {
  id: string;
  action: ActivityAction;
  entity: ActivityEntity;
  entityId?: string;
  entityLabel?: string;
  userId: string;
  userName: string;
  userEmail?: string;
  timestamp: string; // ISO
  description: string;
  metadata?: Record<string, unknown>;
}

export interface ActivitySummary {
  totalEvents: number;
  eventsToday: number;
  eventsThisWeek: number;
  activeUsersCount: number;
  byAction: Record<ActivityAction, number>;
  byEntity: Record<ActivityEntity, number>;
}

/** Mock: single activity events (for list / feed) */
export const MOCK_ACTIVITY_EVENTS: ActivityEvent[] = [
  { id: "1", action: "create", entity: "policy", entityId: "POL-1024", entityLabel: "Policy POL-1024", userId: "u1", userName: "Sara Ahmed", timestamp: "2025-02-09T10:30:00Z", description: "Created new policy POL-1024" },
  { id: "2", action: "update", entity: "claim", entityId: "CLM-556", entityLabel: "Claim CLM-556", userId: "u2", userName: "Omar Khalid", timestamp: "2025-02-09T10:15:00Z", description: "Updated claim status to In Review" },
  { id: "3", action: "login", entity: "system", userId: "u3", userName: "Layla Hassan", timestamp: "2025-02-09T09:45:00Z", description: "Signed in to CRM" },
  { id: "4", action: "export", entity: "policy", userId: "u1", userName: "Sara Ahmed", timestamp: "2025-02-09T09:20:00Z", description: "Exported policies report (Last 30 days)" },
  { id: "5", action: "delete", entity: "lead", entityId: "L-889", entityLabel: "Lead L-889", userId: "u4", userName: "Youssef Ali", timestamp: "2025-02-09T08:55:00Z", description: "Deleted lead L-889" },
  { id: "6", action: "create", entity: "claim", entityId: "CLM-557", entityLabel: "Claim CLM-557", userId: "u2", userName: "Omar Khalid", timestamp: "2025-02-09T08:30:00Z", description: "Created new claim CLM-557" },
  { id: "7", action: "update", entity: "contact", entityId: "C-112", entityLabel: "Contact C-112", userId: "u1", userName: "Sara Ahmed", timestamp: "2025-02-08T16:00:00Z", description: "Updated contact phone number" },
  { id: "8", action: "view", entity: "policy", entityId: "POL-1020", entityLabel: "Policy POL-1020", userId: "u3", userName: "Layla Hassan", timestamp: "2025-02-08T15:45:00Z", description: "Viewed policy details" },
];

/** Mock: summary for KPIs (would be GET /api/crm/activity/summary) */
export const MOCK_ACTIVITY_SUMMARY: ActivitySummary = {
  totalEvents: 1247,
  eventsToday: 86,
  eventsThisWeek: 412,
  activeUsersCount: 12,
  byAction: { create: 320, update: 458, delete: 42, login: 198, export: 89, view: 140 },
  byEntity: { policy: 380, claim: 265, user: 88, contact: 312, lead: 142, system: 62 },
};

/** Mock: events per day for charts (would be GET /api/crm/activity/by-day?range=7d) */
export const MOCK_EVENTS_BY_DAY = [
  { day: "Mon", events: 142, logins: 28 },
  { day: "Tue", events: 168, logins: 32 },
  { day: "Wed", events: 155, logins: 30 },
  { day: "Thu", events: 189, logins: 35 },
  { day: "Fri", events: 198, logins: 38 },
  { day: "Sat", events: 72, logins: 12 },
  { day: "Sun", events: 58, logins: 10 },
];

/** Mock: events by action type for pie/bar (from summary.byAction) */
export const MOCK_EVENTS_BY_ACTION = [
  { name: "Updated", value: 458, color: "#6366f1" },
  { name: "Created", value: 320, color: "#22c55e" },
  { name: "Viewed", value: 140, color: "#3b82f6" },
  { name: "Login", value: 198, color: "#8b5cf6" },
  { name: "Exported", value: 89, color: "#f59e0b" },
  { name: "Deleted", value: 42, color: "#ef4444" },
];

/** Mock: events by entity for bar chart */
export const MOCK_EVENTS_BY_ENTITY = [
  { entity: "Contact", count: 312 },
  { entity: "Policy", count: 380 },
  { entity: "Claim", count: 265 },
  { entity: "Lead", count: 142 },
  { entity: "User", count: 88 },
  { entity: "System", count: 62 },
];

/** Mock: top users by activity count */
export const MOCK_TOP_USERS = [
  { id: "u1", name: "Sara Ahmed", events: 245, role: "Admin" },
  { id: "u2", name: "Omar Khalid", events: 198, role: "Claims" },
  { id: "u3", name: "Layla Hassan", events: 156, role: "Sales" },
  { id: "u4", name: "Youssef Ali", events: 112, role: "Support" },
];

/** Mock: user list for filter dropdown */
export const MOCK_USER_OPTIONS = [
  { value: "all", label: "All users" },
  ...MOCK_TOP_USERS.map((u) => ({ value: u.id, label: u.name })),
];
