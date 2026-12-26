/** America/Toronto helpers for demo booking availability. */

const TZ = "America/Toronto";

export function getTorontoParts(date = new Date()): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number; // 0=Sun
} {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    weekday: "short",
  }).formatToParts(date);

  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "0";

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour: Number(get("hour")),
    minute: Number(get("minute")),
    weekday: weekdayMap[get("weekday")] ?? 0,
  };
}

/** Local calendar date key in America/Toronto (YYYY-MM-DD). */
export function torontoDateKey(date = new Date()): string {
  const { year, month, day } = getTorontoParts(date);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function parseDateKey(key: string): { year: number; month: number; day: number } {
  const [y, m, d] = key.split("-").map(Number);
  return { year: y, month: m, day: d };
}

/** Weekday for a YYYY-MM-DD interpreted as a Toronto civil date. */
export function weekdayForDateKey(key: string): number {
  // Noon UTC avoids DST edge ambiguity for weekday of a civil date.
  const { year, month, day } = parseDateKey(key);
  const probe = new Date(Date.UTC(year, month - 1, day, 17, 0, 0));
  return getTorontoParts(probe).weekday;
}

/**
 * Convert a Toronto local civil datetime to a UTC Date.
 * Uses iterative offset lookup so DST is handled correctly.
 */
export function torontoLocalToUtc(
  dateKey: string,
  time: string,
): Date {
  const { year, month, day } = parseDateKey(dateKey);
  const [hh, mm] = time.split(":").map(Number);

  // Initial guess: treat as UTC, then correct by observed Toronto offset.
  let utc = Date.UTC(year, month - 1, day, hh, mm, 0);
  for (let i = 0; i < 3; i++) {
    const parts = getTorontoParts(new Date(utc));
    const asTorontoMs = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      0,
    );
    const desired = Date.UTC(year, month - 1, day, hh, mm, 0);
    utc += desired - asTorontoMs;
  }
  return new Date(utc);
}

export function formatIcsUtc(date: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${date.getUTCFullYear()}${p(date.getUTCMonth() + 1)}${p(date.getUTCDate())}T${p(date.getUTCHours())}${p(date.getUTCMinutes())}${p(date.getUTCSeconds())}Z`;
}

export function addMinutesToTime(time: string, minutes: number): string {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function formatDisplayDate(dateKey: string): string {
  const { year, month, day } = parseDateKey(dateKey);
  // Format via Toronto noon probe
  const d = torontoLocalToUtc(dateKey, "12:00");
  return d.toLocaleDateString("en-CA", {
    timeZone: TZ,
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

export function monthLabel(year: number, month: number): string {
  const d = new Date(Date.UTC(year, month - 1, 15, 17, 0, 0));
  return d.toLocaleDateString("en-CA", {
    timeZone: TZ,
    month: "long",
    year: "numeric",
  });
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const { year, month, day } = parseDateKey(dateKey);
  const utc = new Date(Date.UTC(year, month - 1, day + days, 17, 0, 0));
  return torontoDateKey(utc);
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export { TZ as TORONTO_TZ };
