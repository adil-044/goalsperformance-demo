import type { BookingService } from "./services";

/** Demo slots Mon–Thu 6 a.m.–5 p.m. Some marked unavailable. */
export const DEMO_SLOT_TIMES = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
] as const;

/** Deterministic unavailable slots so the calendar feels real. */
const UNAVAILABLE_KEYS = new Set([
  "0-06:00",
  "0-11:00",
  "0-15:00",
  "1-07:00",
  "1-12:00",
  "1-16:00",
  "2-06:00",
  "2-09:00",
  "2-14:00",
  "3-08:00",
  "3-13:00",
  "3-16:00",
  "4-10:00",
  "4-15:00",
  "5-06:00",
  "5-11:00",
  "6-07:00",
  "6-14:00",
  "7-09:00",
  "7-16:00",
  "8-08:00",
  "8-12:00",
  "9-06:00",
  "9-15:00",
  "10-10:00",
  "10-13:00",
  "11-07:00",
  "11-11:00",
  "12-09:00",
  "12-16:00",
  "13-08:00",
  "13-14:00",
]);

export function isSunday(date: Date): boolean {
  return date.getDay() === 0;
}

/** Only Mon–Thu are bookable in this demo (agreed hours). */
export function isBookableWeekday(date: Date): boolean {
  const day = date.getDay();
  return day >= 1 && day <= 4;
}

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTimeLabel(time: string): string {
  const [hStr, mStr] = time.split(":");
  let h = Number(hStr);
  const suffix = h >= 12 ? "p.m." : "a.m.";
  if (h === 0) h = 12;
  else if (h > 12) h -= 12;
  return `${h}:${mStr} ${suffix}`;
}

function dayIndexFromEpoch(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 1);
  const diff = Math.floor(
    (date.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
  );
  return diff;
}

export function isSlotUnavailable(date: Date, time: string): boolean {
  const key = `${dayIndexFromEpoch(date) % 14}-${time}`;
  return UNAVAILABLE_KEYS.has(key);
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addMonths(date: Date, count: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

export function daysInMonth(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

export function monthLabel(date: Date): string {
  return date.toLocaleDateString("en-CA", { month: "long", year: "numeric" });
}

export function buildIcs(params: {
  service: BookingService;
  dateKey: string;
  time: string;
  name: string;
}): string {
  const date = parseDateKey(params.dateKey);
  const [hh, mm] = params.time.split(":").map(Number);
  const start = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    hh,
    mm,
    0,
  );
  const end = new Date(
    start.getTime() + params.service.durationMinutes * 60 * 1000,
  );

  const stamp = (d: Date) => {
    const p = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
  };

  const uid = `demo-${params.dateKey}-${params.time.replace(":", "")}@goalsperformance-demo`;
  const summary = escapeIcs(`${params.service.name} — Goals Performance Centre`);
  const description = escapeIcs(
    `Demo booking for ${params.name}. This preview does not send or save anything.`,
  );
  const location = escapeIcs("Cambridge, ON (Hespeler)");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Uptisement//Goals Performance Centre Demo//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

function escapeIcs(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function downloadIcs(filename: string, contents: string): void {
  const blob = new Blob([contents], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/** Next bookable date from today (skip past days and non Mon–Thu). */
export function getDefaultCalendarMonth(from = new Date()): Date {
  return startOfMonth(from);
}
