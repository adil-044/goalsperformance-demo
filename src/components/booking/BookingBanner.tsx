"use client";

import { useState } from "react";
import { useBooking } from "@/context/BookingContext";
import { getService } from "@/lib/services";
import { formatDisplayDate, formatTimeLabel } from "@/lib/time";

interface BookingBannerProps {
  className?: string;
  compact?: boolean;
}

export function BookingBanner({ className = "", compact = false }: BookingBannerProps) {
  const { upcoming, openDrawer, requestCancel, confirmingCancel, cancelBooking } =
    useBooking();
  const [showAll, setShowAll] = useState(false);

  if (upcoming.length === 0) return null;

  const primary = upcoming[0];
  const service = getService(primary.serviceId);
  const list = showAll ? upcoming : [primary];

  return (
    <div
      className={`rounded-sm border border-burgundy/20 bg-bone text-ink ${
        compact ? "p-3" : "p-4 sm:p-5"
      } ${className}`}
      role="region"
      aria-label="Your upcoming demo booking"
    >
      <p className="text-xs font-medium uppercase tracking-index text-burgundy">
        Your upcoming demo booking{upcoming.length > 1 ? "s" : ""}
      </p>
      <ul className="mt-3 space-y-3">
        {list.map((b) => {
          const s = getService(b.serviceId);
          return (
            <li
              key={b.reference}
              className="flex flex-col gap-2 border-t border-stone/10 pt-3 first:border-0 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">{s.name}</p>
                <p className="mt-0.5 text-sm text-stone">
                  {formatDisplayDate(b.dateKey)} · {formatTimeLabel(b.time)}–
                  {formatTimeLabel(b.endTime)} · {b.reference}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="min-h-11 rounded-full bg-obsidian px-3.5 text-sm text-bone"
                  onClick={() =>
                    openDrawer({ viewReference: b.reference, source: "view" })
                  }
                >
                  View
                </button>
                <button
                  type="button"
                  className="min-h-11 rounded-full border border-stone/20 px-3.5 text-sm text-ink"
                  onClick={() =>
                    openDrawer({
                      rescheduleReference: b.reference,
                      source: "reschedule",
                    })
                  }
                >
                  Reschedule
                </button>
                <button
                  type="button"
                  className="min-h-11 rounded-full border border-burgundy/30 px-3.5 text-sm text-burgundy"
                  onClick={() => requestCancel(b.reference)}
                >
                  Cancel
                </button>
              </div>
              {confirmingCancel === b.reference && (
                <div className="w-full rounded-sm bg-burgundy/5 p-3 text-sm">
                  <p>Cancel {b.reference}?</p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      className="min-h-11 rounded-full border border-stone/20 px-3 text-ink"
                      onClick={() => requestCancel(null)}
                    >
                      Keep booking
                    </button>
                    <button
                      type="button"
                      className="min-h-11 rounded-full bg-burgundy px-3 text-bone"
                      onClick={() => cancelBooking(b.reference)}
                    >
                      Cancel booking
                    </button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {upcoming.length > 1 && (
        <button
          type="button"
          className="mt-3 text-sm font-medium text-burgundy underline-offset-2 hover:underline"
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll ? "Show soonest only" : `View all (${upcoming.length})`}
        </button>
      )}
      {!compact && (
        <p className="mt-2 text-xs text-stone">
          Next up: {service.name} on {formatDisplayDate(primary.dateKey)}.
        </p>
      )}
    </div>
  );
}
