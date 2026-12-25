"use client";

import { useMemo, useState } from "react";
import {
  DEMO_SLOT_TIMES,
  addMonths,
  daysInMonth,
  formatTimeLabel,
  isBookableWeekday,
  isSlotUnavailable,
  isSunday,
  monthLabel,
  startOfMonth,
  toDateKey,
} from "@/lib/booking";

interface DateTimeStepProps {
  dateKey: string | null;
  time: string | null;
  onChange: (dateKey: string | null, time: string | null) => void;
  onBack: () => void;
  onNext: () => void;
}

export function DateTimeStep({
  dateKey,
  time,
  onChange,
  onBack,
  onNext,
}: DateTimeStepProps) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewMonth, setViewMonth] = useState(() => startOfMonth(today));

  const cells = useMemo(() => {
    const first = startOfMonth(viewMonth);
    const total = daysInMonth(viewMonth);
    const startPad = first.getDay(); // 0 Sun
    const items: Array<{ date: Date | null; key: string }> = [];

    for (let i = 0; i < startPad; i++) {
      items.push({ date: null, key: `pad-${i}` });
    }
    for (let day = 1; day <= total; day++) {
      const date = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day);
      items.push({ date, key: toDateKey(date) });
    }
    return items;
  }, [viewMonth]);

  const selectedDate = dateKey
    ? (() => {
        const [y, m, d] = dateKey.split("-").map(Number);
        return new Date(y, m - 1, d);
      })()
    : null;

  const slots = useMemo(() => {
    if (!selectedDate) return [];
    return DEMO_SLOT_TIMES.map((t) => ({
      time: t,
      unavailable: isSlotUnavailable(selectedDate, t),
      label: formatTimeLabel(t),
    }));
  }, [selectedDate]);

  const canContinue = Boolean(dateKey && time);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = () => {
    if (!canContinue) {
      setError("Please pick a date and an available time.");
      return;
    }
    setError(null);
    onNext();
  };

  return (
    <div>
      <h3 className="font-serif text-xl font-medium text-ink">
        Pick a date and time
      </h3>
      <p className="mt-1 text-sm text-ink/60">
        Sample availability · Mon–Thu 6 a.m.–5 p.m. · Sundays closed
      </p>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            className="btn-secondary px-3 py-2 text-xs"
            onClick={() => setViewMonth((m) => addMonths(m, -1))}
            aria-label="Previous month"
          >
            ‹
          </button>
          <p className="font-serif text-lg font-medium text-ink">
            {monthLabel(viewMonth)}
          </p>
          <button
            type="button"
            className="btn-secondary px-3 py-2 text-xs"
            onClick={() => setViewMonth((m) => addMonths(m, 1))}
            aria-label="Next month"
          >
            ›
          </button>
        </div>

        <div
          className="mt-3 grid grid-cols-7 gap-1 text-center text-[0.65rem] uppercase tracking-[0.1em] text-ink/45"
          aria-hidden
        >
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <span key={d} className="py-1">
              {d}
            </span>
          ))}
        </div>

        <div
          className="mt-1 grid grid-cols-7 gap-1"
          role="grid"
          aria-label="Calendar"
        >
          {cells.map(({ date, key }) => {
            if (!date) {
              return <div key={key} className="aspect-square" />;
            }
            const keyStr = toDateKey(date);
            const past = date < today;
            const sunday = isSunday(date);
            const bookable = isBookableWeekday(date) && !past;
            const selected = dateKey === keyStr;
            const disabled = !bookable || sunday;

            return (
              <button
                key={key}
                type="button"
                role="gridcell"
                disabled={disabled}
                aria-selected={selected}
                aria-label={date.toLocaleDateString("en-CA", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
                onClick={() => {
                  onChange(keyStr, null);
                  setError(null);
                }}
                className={`flex aspect-square min-h-10 items-center justify-center rounded-sm text-sm transition ${
                  selected
                    ? "bg-burgundy text-white"
                    : disabled
                      ? "cursor-not-allowed text-ink/25"
                      : "bg-paper text-ink hover:bg-mist"
                }`}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      {selectedDate && (
        <div className="mt-6">
          <p className="field-label">Available times</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {slots.map((slot) => {
              const selected = time === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={slot.unavailable}
                  onClick={() => {
                    onChange(dateKey, slot.time);
                    setError(null);
                  }}
                  className={`min-h-11 rounded-sm px-2 text-sm transition ${
                    selected
                      ? "bg-burgundy text-white"
                      : slot.unavailable
                        ? "cursor-not-allowed bg-mist/60 text-ink/30 line-through"
                        : "bg-paper text-ink ring-1 ring-mist hover:ring-burgundy/40"
                  }`}
                >
                  {slot.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-ink/45">
            Greyed times are unavailable in this sample calendar.
          </p>
        </div>
      )}

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="btn-ghost" onClick={onBack}>
          ← Back
        </button>
        <button
          type="button"
          className="btn-primary"
          disabled={!canContinue}
          onClick={handleContinue}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
