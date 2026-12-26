"use client";

import { useEffect, useRef } from "react";
import type { SavedBooking } from "@/lib/booking";
import { getService } from "@/lib/services";
import { formatDisplayDate, formatTimeLabel } from "@/lib/time";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ConfirmationViewProps {
  booking: SavedBooking;
  idPrefix: string;
  copyState: "idle" | "copied" | "failed";
  confirmingCancel: boolean;
  onCopy: () => void;
  onDownloadIcs: () => void;
  onReschedule: () => void;
  onRequestCancel: () => void;
  onKeep: () => void;
  onCancelConfirm: () => void;
  onBookAnother: () => void;
  onDone: () => void;
}

export function ConfirmationView({
  booking,
  idPrefix,
  copyState,
  confirmingCancel,
  onCopy,
  onDownloadIcs,
  onReschedule,
  onRequestCancel,
  onKeep,
  onCancelConfirm,
  onBookAnother,
  onDone,
}: ConfirmationViewProps) {
  const service = getService(booking.serviceId);
  const checkRef = useRef<SVGCircleElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || booking.status === "cancelled") return;
    registerGsap();
    const ctx = gsap.context(() => {
      if (checkRef.current) {
        gsap.fromTo(
          checkRef.current,
          { strokeDasharray: 120, strokeDashoffset: 120 },
          { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" },
        );
      }
      if (pathRef.current) {
        gsap.fromTo(
          pathRef.current,
          { strokeDasharray: 40, strokeDashoffset: 40 },
          { strokeDashoffset: 0, duration: 0.4, delay: 0.35, ease: "power2.out" },
        );
      }
    });
    return () => ctx.revert();
  }, [reduced, booking.reference, booking.status]);

  if (booking.status === "cancelled") {
    return (
      <div>
        <h2
          id={`${idPrefix}-confirm-heading`}
          tabIndex={-1}
          className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink outline-none"
        >
          Booking cancelled
        </h2>
        <p className="mt-2 text-sm text-stone">
          {booking.reference} has been cancelled. That time slot is free again
          in this demo.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn-on-bone" onClick={onBookAnother}>
            Book another session
          </button>
          <button type="button" className="btn-secondary text-ink" onClick={onDone}>
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-4">
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden>
          <circle
            ref={checkRef}
            cx="28"
            cy="28"
            r="24"
            fill="none"
            stroke="#801416"
            strokeWidth="2.5"
          />
          <path
            ref={pathRef}
            d="M18 29.5 L25 36 L38 21"
            fill="none"
            stroke="#801416"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div>
          <h2
            id={`${idPrefix}-confirm-heading`}
            tabIndex={-1}
            className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink outline-none"
          >
            You&apos;re booked
          </h2>
          <p className="mt-1 text-sm text-stone">Demo confirmation only.</p>
        </div>
      </div>

      <dl className="mt-6 space-y-3 rounded-sm border border-stone/10 bg-white p-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="text-stone">Reference</dt>
          <dd className="flex items-center gap-2 font-medium tabular-nums text-ink">
            {booking.reference}
            <button
              type="button"
              className="text-burgundy underline-offset-2 hover:underline"
              onClick={onCopy}
            >
              {copyState === "copied"
                ? "Copied"
                : copyState === "failed"
                  ? "Copy failed — select to copy"
                  : "Copy"}
            </button>
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-stone">Service</dt>
          <dd className="text-right text-ink">{service.name}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-stone">When</dt>
          <dd className="text-right text-ink">
            {formatDisplayDate(booking.dateKey)}
            <br />
            {formatTimeLabel(booking.time)} – {formatTimeLabel(booking.endTime)} ET
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-stone">Location</dt>
          <dd className="text-right text-ink">
            {service.isOnline ? "Online" : "Cambridge, ON (Hespeler)"}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-stone">Name</dt>
          <dd className="text-right text-ink">{booking.name}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-stone">Goal</dt>
          <dd className="text-right text-ink">{booking.goal}</dd>
        </div>
      </dl>

      {booking.sequence > 0 && (
        <p className="mt-3 text-sm text-burgundy">
          Rescheduled — download an updated calendar file. Older downloads won’t
          update automatically.
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn-on-bone" onClick={onDownloadIcs}>
          Add to calendar (.ics)
        </button>
        <button type="button" className="btn-secondary text-ink" onClick={onReschedule}>
          Reschedule
        </button>
        <button
          type="button"
          className="btn-secondary text-ink"
          onClick={onRequestCancel}
        >
          Cancel booking
        </button>
        <button type="button" className="btn-ghost text-ink" onClick={onBookAnother}>
          Book another session
        </button>
        <button type="button" className="btn-ghost text-ink" onClick={onDone}>
          Done
        </button>
      </div>

      {confirmingCancel && (
        <div
          role="alertdialog"
          aria-labelledby={`${idPrefix}-cancel-title`}
          aria-describedby={`${idPrefix}-cancel-desc`}
          className="mt-6 rounded-sm border border-burgundy/30 bg-burgundy/5 p-4"
        >
          <h3 id={`${idPrefix}-cancel-title`} className="font-medium text-ink">
            Cancel this booking?
          </h3>
          <p id={`${idPrefix}-cancel-desc`} className="mt-1 text-sm text-stone">
            {booking.reference} will be removed from upcoming demo bookings.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn-secondary text-ink" onClick={onKeep}>
              Keep booking
            </button>
            <button type="button" className="btn-on-bone" onClick={onCancelConfirm}>
              Cancel booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
