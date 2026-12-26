import type { BookingService, GoalChip, ServiceId } from "./services";
import { getService } from "./services";
import {
  addDaysToDateKey,
  addMinutesToTime,
  formatDisplayDate,
  formatIcsUtc,
  formatTimeLabel,
  getTorontoParts,
  timeToMinutes,
  torontoDateKey,
  torontoLocalToUtc,
  weekdayForDateKey,
} from "./time";

export const BOOKING_STORAGE_KEY = "gpc-demo-bookings-v1";
export const BOOKING_DRAFT_KEY = "gpc-demo-draft-v1";

export type BookingStatus = "confirmed" | "cancelled";

export interface SavedBooking {
  reference: string;
  serviceId: ServiceId;
  dateKey: string;
  time: string;
  endTime: string;
  name: string;
  goal: GoalChip;
  notes: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  sequence: number;
}

export interface BookingDraft {
  serviceId: ServiceId | null;
  dateKey: string | null;
  time: string | null;
  name: string;
  goal: GoalChip | null;
  notes: string;
  step: number;
  mode: "create" | "reschedule";
  rescheduleReference: string | null;
}

export const EMPTY_DRAFT: BookingDraft = {
  serviceId: null,
  dateKey: null,
  time: null,
  name: "",
  goal: null,
  notes: "",
  step: 1,
  mode: "create",
  rescheduleReference: null,
};

/** Official open days: Mon–Thu. Fri–Sat are sample demo only. Sun closed. */
export function isOfficialOpenDay(dateKey: string): boolean {
  const day = weekdayForDateKey(dateKey);
  return day >= 1 && day <= 4;
}

export function isSampleDemoDay(dateKey: string): boolean {
  const day = weekdayForDateKey(dateKey);
  return day === 5 || day === 6;
}

export function isClosedDay(dateKey: string): boolean {
  return weekdayForDateKey(dateKey) === 0;
}

export function isBookableDay(dateKey: string): boolean {
  return isOfficialOpenDay(dateKey) || isSampleDemoDay(dateKey);
}

/** Closing time in minutes from midnight for a given day. */
export function closingMinutes(dateKey: string): number {
  if (isSampleDemoDay(dateKey)) return 14 * 60; // 2 p.m. sample window
  return 17 * 60; // 5 p.m.
}

export function openingMinutes(): number {
  return 6 * 60; // 6 a.m.
}

function dayIndexFromEpoch(dateKey: string): number {
  const [y, m, d] = dateKey.split("-").map(Number);
  const start = Date.UTC(y, 0, 1);
  const current = Date.UTC(y, m - 1, d);
  return Math.floor((current - start) / (1000 * 60 * 60 * 24));
}

/** Deterministic unavailable start times so slots feel real but stable. */
const UNAVAILABLE_PATTERN = new Set([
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

export function isPatternUnavailable(dateKey: string, time: string): boolean {
  const key = `${dayIndexFromEpoch(dateKey) % 14}-${time}`;
  return UNAVAILABLE_PATTERN.has(key);
}

export function slotIntervalMinutes(durationMinutes: number): number {
  if (durationMinutes <= 20) return 20;
  if (durationMinutes <= 40) return 20;
  return 30;
}

/** Generate candidate start times that finish by closing. */
export function generateStartTimes(
  dateKey: string,
  durationMinutes: number,
): string[] {
  const open = openingMinutes();
  const close = closingMinutes(dateKey);
  const interval = slotIntervalMinutes(durationMinutes);
  const times: string[] = [];

  for (let m = open; m + durationMinutes <= close; m += interval) {
    const hh = String(Math.floor(m / 60)).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    times.push(`${hh}:${mm}`);
  }
  return times;
}

export function intervalsOverlap(
  aStart: number,
  aEnd: number,
  bStart: number,
  bEnd: number,
): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export function bookingBlocksSlot(
  booking: SavedBooking,
  dateKey: string,
  time: string,
  durationMinutes: number,
  excludeReference?: string | null,
): boolean {
  if (booking.status !== "confirmed") return false;
  if (excludeReference && booking.reference === excludeReference) return false;
  if (booking.dateKey !== dateKey) return false;
  const aStart = timeToMinutes(booking.time);
  const aEnd = timeToMinutes(booking.endTime);
  const bStart = timeToMinutes(time);
  const bEnd = bStart + durationMinutes;
  return intervalsOverlap(aStart, aEnd, bStart, bEnd);
}

export function isPastTimeToday(dateKey: string, time: string, now = new Date()): boolean {
  const today = torontoDateKey(now);
  if (dateKey !== today) return dateKey < today;
  const parts = getTorontoParts(now);
  const nowMins = parts.hour * 60 + parts.minute;
  return timeToMinutes(time) <= nowMins;
}

export type SlotState = "available" | "unavailable" | "past" | "blocked";

export function getSlotState(
  dateKey: string,
  time: string,
  durationMinutes: number,
  bookings: SavedBooking[],
  excludeReference?: string | null,
  now = new Date(),
): SlotState {
  if (isPastTimeToday(dateKey, time, now)) return "past";
  if (isPatternUnavailable(dateKey, time)) return "unavailable";
  if (
    bookings.some((b) =>
      bookingBlocksSlot(b, dateKey, time, durationMinutes, excludeReference),
    )
  ) {
    return "blocked";
  }
  return "available";
}

export function dateHasAvailability(
  dateKey: string,
  durationMinutes: number,
  bookings: SavedBooking[],
  excludeReference?: string | null,
  now = new Date(),
): boolean {
  if (isClosedDay(dateKey)) return false;
  if (!isBookableDay(dateKey)) return false;
  if (dateKey < torontoDateKey(now)) return false;
  return generateStartTimes(dateKey, durationMinutes).some(
    (t) =>
      getSlotState(dateKey, t, durationMinutes, bookings, excludeReference, now) ===
      "available",
  );
}

/** Next 8 weeks of calendar bounds from today (Toronto). */
export function getBookingWindow(now = new Date()): {
  startKey: string;
  endKey: string;
} {
  const startKey = torontoDateKey(now);
  const endKey = addDaysToDateKey(startKey, 56);
  return { startKey, endKey };
}

export function generateReference(existing: SavedBooking[]): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let attempt = 0; attempt < 40; attempt++) {
    let code = "GPC-";
    for (let i = 0; i < 6; i++) {
      code += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    if (!existing.some((b) => b.reference === code)) return code;
  }
  return `GPC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

function escapeIcs(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function buildIcs(params: {
  booking: SavedBooking;
  service: BookingService;
}): string {
  const { booking, service } = params;
  const start = torontoLocalToUtc(booking.dateKey, booking.time);
  const end = torontoLocalToUtc(booking.dateKey, booking.endTime);
  const location = service.isOnline
    ? "Online"
    : "Cambridge, ON (Hespeler)";
  const summary = escapeIcs(`Demo: ${service.name}`);
  const description = escapeIcs(
    [
      `Demo booking for ${booking.name}.`,
      `Reference: ${booking.reference}.`,
      `Goal: ${booking.goal}.`,
      booking.notes ? `Notes: ${booking.notes}` : "",
      "This is a demo booking — no real appointment is sent.",
    ]
      .filter(Boolean)
      .join("\\n"),
  );

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Uptisement//Goals Performance Centre Demo//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${booking.reference}@goalsperformance-demo`,
    `SEQUENCE:${booking.sequence}`,
    `DTSTAMP:${formatIcsUtc(new Date())}`,
    `DTSTART:${formatIcsUtc(start)}`,
    `DTEND:${formatIcsUtc(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${escapeIcs(location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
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

export function readBookings(): SavedBooking[] {
  try {
    const raw = localStorage.getItem(BOOKING_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedBooking[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (b) =>
        b &&
        typeof b.reference === "string" &&
        typeof b.serviceId === "string" &&
        typeof b.dateKey === "string" &&
        typeof b.time === "string",
    );
  } catch {
    return [];
  }
}

export function writeBookings(bookings: SavedBooking[]): boolean {
  try {
    localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookings));
    return true;
  } catch {
    return false;
  }
}

export function readDraft(): BookingDraft | null {
  try {
    const raw = sessionStorage.getItem(BOOKING_DRAFT_KEY);
    if (!raw) return null;
    return { ...EMPTY_DRAFT, ...(JSON.parse(raw) as Partial<BookingDraft>) };
  } catch {
    return null;
  }
}

export function writeDraft(draft: BookingDraft): void {
  try {
    sessionStorage.setItem(BOOKING_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    /* ignore */
  }
}

export function clearDraft(): void {
  try {
    sessionStorage.removeItem(BOOKING_DRAFT_KEY);
  } catch {
    /* ignore */
  }
}

export function isUpcoming(booking: SavedBooking, now = new Date()): boolean {
  if (booking.status !== "confirmed") return false;
  const end = torontoLocalToUtc(booking.dateKey, booking.endTime);
  return end.getTime() > now.getTime();
}

export function getUpcomingBookings(
  bookings: SavedBooking[],
  now = new Date(),
): SavedBooking[] {
  return bookings
    .filter((b) => isUpcoming(b, now))
    .sort((a, b) => {
      const aT = torontoLocalToUtc(a.dateKey, a.time).getTime();
      const bT = torontoLocalToUtc(b.dateKey, b.time).getTime();
      return aT - bT;
    });
}

export function summarizeBooking(booking: SavedBooking): string {
  const service = getService(booking.serviceId);
  return `${service.name} · ${formatDisplayDate(booking.dateKey)} · ${formatTimeLabel(booking.time)}–${formatTimeLabel(booking.endTime)}`;
}

export function createConfirmedBooking(params: {
  serviceId: ServiceId;
  dateKey: string;
  time: string;
  name: string;
  goal: GoalChip;
  notes: string;
  existing: SavedBooking[];
}): SavedBooking {
  const service = getService(params.serviceId);
  const now = new Date().toISOString();
  return {
    reference: generateReference(params.existing),
    serviceId: params.serviceId,
    dateKey: params.dateKey,
    time: params.time,
    endTime: addMinutesToTime(params.time, service.durationMinutes),
    name: params.name.trim(),
    goal: params.goal,
    notes: params.notes.trim().slice(0, 500),
    status: "confirmed",
    createdAt: now,
    updatedAt: now,
    sequence: 0,
  };
}

export { formatDisplayDate, formatTimeLabel, addMinutesToTime };
