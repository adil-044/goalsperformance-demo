"use client";

import { useMemo, useState } from "react";
import { useBooking } from "@/context/BookingContext";
import {
  dateHasAvailability,
  getBookingWindow,
  isClosedDay,
  isOfficialOpenDay,
  isSampleDemoDay,
} from "@/lib/booking";
import { getService, type ServiceId } from "@/lib/services";
import {
  daysInMonth,
  monthLabel,
  parseDateKey,
  torontoDateKey,
  weekdayForDateKey,
} from "@/lib/time";

interface DateStepProps {
  idPrefix: string;
  serviceId: ServiceId;
  dateKey: string | null;
  excludeReference?: string | null;
  onChange: (dateKey: string) => void;
  onBack: () => void;
  onNext: () => void;
  showBack?: boolean;
}

export function DateStep({
  idPrefix,
  serviceId,
  dateKey,
  excludeReference,
  onChange,
  onBack,
  onNext,
  showBack = true,
}: DateStepProps) {
  const { bookings } = useBooking();
  const service = getService(serviceId);
  const { startKey, endKey } = useMemo(() => getBookingWindow(), []);
  const today = torontoDateKey();

  const initial = parseDateKey(dateKey ?? startKey);
  const [viewYear, setViewYear] = useState(initial.year);
  const [viewMonth, setViewMonth] = useState(initial.month);

  const firstWeekday = weekdayForDateKey(
    `${viewYear}-${String(viewMonth).padStart(2, "0")}-01`,
  );
  const totalDays = daysInMonth(viewYear, viewMonth);

  const canPrev =
    `${viewYear}-${String(viewMonth).padStart(2, "0")}` >
    startKey.slice(0, 7);
  const canNext =
    `${viewYear}-${String(viewMonth).padStart(2, "0")}` < endKey.slice(0, 7);

  const cells: Array<{ key: string; day: number } | null> = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) {
    const key = `${viewYear}-${String(viewMonth).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ key, day: d });
  }

  const selectedIsSample = dateKey ? isSampleDemoDay(dateKey) : false;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          className="btn-secondary !min-h-11 !px-3 text-ink"
          disabled={!canPrev}
          onClick={() => {
            if (viewMonth === 1) {
              setViewYear((y) => y - 1);
              setViewMonth(12);
            } else setViewMonth((m) => m - 1);
          }}
          aria-label="Previous month"
        >
          ‹
        </button>
        <p className="font-display text-xl font-bold uppercase tracking-wide text-ink">
          {monthLabel(viewYear, viewMonth)}
        </p>
        <button
          type="button"
          className="btn-secondary !min-h-11 !px-3 text-ink"
          disabled={!canNext}
          onClick={() => {
            if (viewMonth === 12) {
              setViewYear((y) => y + 1);
              setViewMonth(1);
            } else setViewMonth((m) => m + 1);
          }}
          aria-label="Next month"
        >
          ›
        </button>
      </div>

      <div
        className="grid grid-cols-7 gap-1 text-center text-[0.65rem] font-medium uppercase tracking-wider text-stone"
        aria-hidden
      >
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="py-2">
            {d}
          </div>
        ))}
      </div>

      <div
        className="grid grid-cols-7 gap-1"
        role="grid"
        aria-labelledby={`${idPrefix}-heading`}
      >
        {cells.map((cell, i) => {
          if (!cell) return <div key={`e-${i}`} />;
          const closed = isClosedDay(cell.key);
          const outOfRange = cell.key < startKey || cell.key > endKey;
          const available =
            !outOfRange &&
            !closed &&
            dateHasAvailability(
              cell.key,
              service.durationMinutes,
              bookings,
              excludeReference,
            );
          const disabled = outOfRange || closed || !available;
          const selected = dateKey === cell.key;
          const sample = isSampleDemoDay(cell.key);
          const official = isOfficialOpenDay(cell.key);

          return (
            <button
              key={cell.key}
              type="button"
              role="gridcell"
              disabled={disabled}
              aria-selected={selected}
              aria-label={`${cell.key}${closed ? ", closed" : ""}${sample ? ", sample demo availability" : ""}${!available && !closed ? ", no availability" : ""}`}
              onClick={() => onChange(cell.key)}
              className={`relative flex min-h-11 flex-col items-center justify-center rounded-sm text-sm transition ${
                selected
                  ? "bg-burgundy text-bone"
                  : disabled
                    ? "cursor-not-allowed text-stone/35 line-through"
                    : official
                      ? "bg-white text-ink ring-1 ring-stone/10 hover:ring-burgundy/40"
                      : "bg-burgundy/5 text-ink ring-1 ring-burgundy/20 hover:bg-burgundy/10"
              }`}
            >
              <span className="tabular-nums">{cell.day}</span>
              {sample && !disabled && (
                <span className="mt-0.5 text-[0.55rem] uppercase tracking-wide opacity-70">
                  Demo
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-stone">
        Mon–Thu follow published hours. Friday and Saturday show sample demo
        availability only — not published opening hours.
        {dateKey === today ? " Past times today are hidden." : ""}
      </p>

      {selectedIsSample && dateKey && (
        <p className="mt-2 rounded-sm bg-burgundy/10 px-3 py-2 text-sm text-burgundy" role="status">
          Sample demo availability ·{" "}
          {service.isOnline ? "Online" : "Cambridge studio"}
          {weekdayForDateKey(dateKey) === 6
            ? ". Appointment only, no walk-ins."
            : "."}
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-between gap-3">
        {showBack ? (
          <button type="button" className="btn-secondary text-ink" onClick={onBack}>
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="btn-on-bone"
          disabled={!dateKey}
          onClick={onNext}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
