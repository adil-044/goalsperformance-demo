"use client";

import type { BookingService, ContactMethod, GoalChip } from "@/lib/services";
import { formatDisplayDate, formatTimeLabel, parseDateKey } from "@/lib/booking";

interface ReviewStepProps {
  service: BookingService;
  dateKey: string;
  time: string;
  name: string;
  goal: GoalChip | null;
  contactMethod: ContactMethod | null;
  contactValue: string;
  onBack: () => void;
  onConfirm: () => void;
}

export function ReviewStep({
  service,
  dateKey,
  time,
  name,
  goal,
  contactMethod,
  contactValue,
  onBack,
  onConfirm,
}: ReviewStepProps) {
  const date = parseDateKey(dateKey);
  const contactLabel =
    contactMethod === "instagram"
      ? `Instagram ${contactValue.startsWith("@") ? contactValue : `@${contactValue}`}`
      : contactValue;

  const rows = [
    { label: "Service", value: service.name },
    { label: "Duration", value: service.durationLabel },
    { label: "Date", value: formatDisplayDate(date) },
    { label: "Time", value: formatTimeLabel(time) },
    { label: "Name", value: name },
    { label: "Goal", value: goal ?? "—" },
    { label: "Contact", value: contactLabel },
  ];

  return (
    <div>
      <h3 className="font-serif text-xl font-medium text-ink">
        Review and confirm
      </h3>
      <p className="mt-1 text-sm text-ink/60">
        Check everything looks right, then confirm your booking.
      </p>

      <dl className="mt-5 divide-y divide-mist border border-mist">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
          >
            <dt className="text-xs uppercase tracking-[0.14em] text-ink/45">
              {row.label}
            </dt>
            <dd className="text-sm font-medium text-ink sm:text-right">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-xs text-ink/50">
        Demo booking: this preview doesn&apos;t send or save anything.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="btn-ghost" onClick={onBack}>
          ← Back
        </button>
        <button type="button" className="btn-primary" onClick={onConfirm}>
          Confirm booking
        </button>
      </div>
    </div>
  );
}
