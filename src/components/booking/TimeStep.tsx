"use client";

import { useMemo } from "react";
import { useBooking } from "@/context/BookingContext";
import {
  addMinutesToTime,
  generateStartTimes,
  getSlotState,
  isSampleDemoDay,
  type SlotState,
} from "@/lib/booking";
import { getService, type ServiceId } from "@/lib/services";
import { formatDisplayDate, formatTimeLabel, timeToMinutes } from "@/lib/time";

interface TimeStepProps {
  idPrefix: string;
  serviceId: ServiceId;
  dateKey: string;
  time: string | null;
  excludeReference?: string | null;
  onChange: (time: string) => void;
  onBack: () => void;
  onNext: () => void;
}

function labelForState(state: SlotState): string {
  if (state === "past") return "Past";
  if (state === "blocked") return "Booked";
  if (state === "unavailable") return "Unavailable";
  return "Available";
}

export function TimeStep({
  idPrefix,
  serviceId,
  dateKey,
  time,
  excludeReference,
  onChange,
  onBack,
  onNext,
}: TimeStepProps) {
  const { bookings } = useBooking();
  const service = getService(serviceId);

  const slots = useMemo(() => {
    return generateStartTimes(dateKey, service.durationMinutes).map((t) => ({
      time: t,
      state: getSlotState(
        dateKey,
        t,
        service.durationMinutes,
        bookings,
        excludeReference,
      ),
    }));
  }, [dateKey, service.durationMinutes, bookings, excludeReference]);

  const morning = slots.filter((s) => timeToMinutes(s.time) < 12 * 60);
  const afternoon = slots.filter((s) => timeToMinutes(s.time) >= 12 * 60);

  const endTime = time
    ? addMinutesToTime(time, service.durationMinutes)
    : null;

  const renderGroup = (title: string, group: typeof slots) => (
    <div className="mt-4">
      <h3 className="text-xs font-medium uppercase tracking-index text-stone">
        {title}
      </h3>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {group.map(({ time: t, state }) => {
          const selected = time === t;
          const disabled = state !== "available";
          return (
            <button
              key={t}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-label={`${formatTimeLabel(t)}, ${labelForState(state)}`}
              onClick={() => onChange(t)}
              className={`min-h-11 rounded-sm px-2 text-sm transition ${
                selected
                  ? "bg-burgundy text-bone"
                  : disabled
                    ? "cursor-not-allowed bg-stone/5 text-stone/40 line-through"
                    : "bg-white text-ink ring-1 ring-stone/15 hover:ring-burgundy/40"
              }`}
            >
              <span className={disabled ? "line-through" : ""}>
                {formatTimeLabel(t)}
              </span>
              {disabled && (
                <span className="sr-only"> ({labelForState(state)})</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div>
      <p className="text-sm text-stone">
        {formatDisplayDate(dateKey)}
        {isSampleDemoDay(dateKey) && (
          <>
            {" "}
            · Sample demo availability ·{" "}
            {service.isOnline ? "Online" : "Cambridge studio"}
          </>
        )}
      </p>
      <p className="mt-1 text-xs text-stone">
        Sample availability for this demo. All times Eastern Time.
      </p>

      {renderGroup("Morning", morning)}
      {renderGroup("Afternoon", afternoon)}

      {time && endTime && (
        <p className="mt-4 rounded-sm bg-obsidian/5 px-3 py-2 text-sm text-ink" role="status">
          Selected: {formatTimeLabel(time)} – {formatTimeLabel(endTime)} ·{" "}
          {service.durationLabel}
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-between gap-3">
        <button type="button" className="btn-secondary text-ink" onClick={onBack}>
          Back
        </button>
        <button
          type="button"
          className="btn-on-bone"
          disabled={!time}
          onClick={onNext}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
