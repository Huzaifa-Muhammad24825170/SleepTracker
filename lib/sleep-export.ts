import { type SleepLog } from "@/lib/storage";

function escapeCsvValue(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return "";

  const stringValue = String(value);
  if (!/[",\n]/.test(stringValue)) return stringValue;

  return `"${stringValue.replace(/"/g, "\"\"")}"`;
}

function formatIsoTimestamp(timestamp: number): string {
  return Number.isFinite(timestamp) && timestamp > 0
    ? new Date(timestamp).toISOString()
    : "";
}

export function buildSleepLogsCsv(logs: SleepLog[]): string {
  const header = [
    "Record ID",
    "Date",
    "Sleep Start",
    "Sleep End",
    "Duration Minutes",
    "Rating",
    "Consistency Score",
    "Motion Count",
    "Ritual Completed",
    "Ritual Items Done",
    "Ritual Items Total",
    "Tags",
    "Note",
  ];

  const rows = logs.map((log) => ([
    log.id,
    log.date,
    formatIsoTimestamp(log.startTime),
    formatIsoTimestamp(log.endTime),
    log.durationMinutes,
    log.rating,
    log.consistencyScore,
    log.motionCount,
    log.ritualCompleted,
    log.ritualItemsDone,
    log.ritualItemsTotal,
    log.tags.join("; "),
    log.note,
  ].map(escapeCsvValue).join(",")));

  return [header.join(","), ...rows].join("\n");
}

export function getSleepLogsCsvFilename(date = new Date()): string {
  const stamp = date.toISOString().slice(0, 10);
  return `sleeptracker-sleep-records-${stamp}.csv`;
}
