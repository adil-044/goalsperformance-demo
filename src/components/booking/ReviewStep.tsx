"use client";

import type { BookingDraft } from "@/lib/booking";
import { getService } from "@/lib/services";
import { addMinutesToTime, formatDisplayDate, formatTimeLabel } from "@/lib/time";

interface ReviewStepProps {
  idPrefix: string;
  draft: BookingDraft;
  submitting: boolean;
  onEdit: (step: number) => void;
  onBack: () => void;
  onConfirm: () => void;
}

function Row({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-stone/10 py-3">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-index text-stone">{label}</p>
        <p className="mt-1 text-sm text-ink">{value}</p>
      </div>
      <button
        type="button"
        className="shrink-0 text-sm font-medium text-burgundy underline-offset-2 hover:underline"
        onClick={onEdit}
      >
        Edit
      </button>
    </div>
  );
}

export function ReviewStep({
  draft,
  submitting,
  onEdit,
  onBack,
  onConfirm,
}: ReviewStepProps) {
  if (!draft.serviceId || !draft.dateKey || !draft.time || !draft.goal) {
    return null;
  }
  const service = getService(draft.serviceId);
  const end = addMinutesToTime(draft.time, service.durationMinutes);
  const isReschedule = draft.mode === "reschedule";

  return (
    <div>
      <Row
        label="Service"
        value={`${service.name} · ${service.durationLabel} · ${service.format}`}
        onEdit={() => onEdit(isReschedule ? 2 : 1)}
      />
      <Row
        label="Date"
        value={formatDisplayDate(draft.dateKey)}
        onEdit={() => onEdit(2)}
      />
      <Row
        label="Time"
        value={`${formatTimeLabel(draft.time)} – ${formatTimeLabel(end)} (Eastern)`}
        onEdit={() => onEdit(3)}
      />
      <Row
        label="Location"
        value={service.isOnline ? "Online" : "Cambridge, ON (Hespeler)"}
        onEdit={() => onEdit(isReschedule ? 2 : 1)}
      />
      {!isReschedule && (
        <>
          <Row label="Name" value={draft.name} onEdit={() => onEdit(4)} />
          <Row label="Goal" value={draft.goal} onEdit={() => onEdit(4)} />
          {draft.notes.trim() && (
            <Row label="Notes" value={draft.notes} onEdit={() => onEdit(4)} />
          )}
        </>
      )}

      {isReschedule && (
        <p className="mt-4 text-sm text-stone">
          After confirming, download an updated calendar file — previously
          downloaded files won’t update automatically.
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-between gap-3">
        <button type="button" className="btn-secondary text-ink" onClick={onBack}>
          Back
        </button>
        <button
          type="button"
          className="btn-on-bone"
          disabled={submitting}
          onClick={onConfirm}
        >
          {submitting ? "Confirming…" : isReschedule ? "Confirm new time" : "Confirm booking"}
        </button>
      </div>
    </div>
  );
}
