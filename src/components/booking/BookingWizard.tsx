"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useBooking } from "@/context/BookingContext";
import { getService } from "@/lib/services";
import {
  buildIcs,
  downloadIcs,
  getSlotState,
  summarizeBooking,
  type SavedBooking,
} from "@/lib/booking";
import { formatDisplayDate, formatTimeLabel } from "@/lib/time";
import { Stepper } from "@/components/ui/Stepper";
import { ServiceStep } from "./ServiceStep";
import { DateStep } from "./DateStep";
import { TimeStep } from "./TimeStep";
import { DetailsStep } from "./DetailsStep";
import { ReviewStep } from "./ReviewStep";
import { ConfirmationView } from "./ConfirmationView";
import { BookingBanner } from "./BookingBanner";

const STEP_LABELS = ["Service", "Date", "Time", "Details", "Review"];

interface BookingWizardProps {
  variant: "inline" | "drawer";
  onRequestClose?: () => void;
}

export function BookingWizard({ variant, onRequestClose }: BookingWizardProps) {
  const idPrefix = useId();
  const {
    draft,
    setDraft,
    setStep,
    bookings,
    upcoming,
    lastConfirmed,
    confirmBooking,
    resetDraft,
    openDrawer,
    cancelBooking,
    confirmingCancel,
    requestCancel,
    viewingReference,
    setViewingReference,
    storageWarning,
  } = useBooking();

  const headingRef = useRef<HTMLHeadingElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [serviceError, setServiceError] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const step = draft.step;
  const isReschedule = draft.mode === "reschedule";

  useEffect(() => {
    headingRef.current?.focus();
  }, [step, viewingReference, lastConfirmed]);

  const viewing =
    viewingReference
      ? bookings.find((b) => b.reference === viewingReference)
      : null;

  const confirmed =
    lastConfirmed &&
    draft.serviceId === lastConfirmed.serviceId &&
    draft.dateKey === lastConfirmed.dateKey &&
    draft.time === lastConfirmed.time
      ? lastConfirmed
      : step === 5 && draft.serviceId && draft.dateKey && draft.time
        ? upcoming.find(
            (b) =>
              b.serviceId === draft.serviceId &&
              b.dateKey === draft.dateKey &&
              b.time === draft.time &&
              draft.mode !== "reschedule",
          )
        : null;

  // Only show confirmation after a successful confirm/view — never during review.
  const showConfirmation = Boolean(
    viewing || (confirmed && step >= 5 && draft.mode !== "reschedule"),
  );

  const handleConfirm = () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      // Re-check availability
      if (draft.serviceId && draft.dateKey && draft.time) {
        const service = getService(draft.serviceId);
        const state = getSlotState(
          draft.dateKey,
          draft.time,
          service.durationMinutes,
          bookings,
          draft.rescheduleReference,
        );
        if (state !== "available") {
          setStep(3);
          setSubmitting(false);
          return;
        }
      }
      confirmBooking();
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async (reference: string) => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 2000);
  };

  const handleIcs = (booking: SavedBooking) => {
    const service = getService(booking.serviceId);
    const ics = buildIcs({ booking, service });
    downloadIcs(`${booking.reference}.ics`, ics);
  };

  if (showConfirmation && (viewing || confirmed)) {
    const booking = viewing ?? confirmed!;
    return (
      <div className={variant === "inline" ? "" : "flex h-full flex-col"}>
        <p className="mb-4 rounded-sm bg-burgundy/10 px-3 py-2 text-sm text-burgundy">
          Demo booking — no real appointment is sent
        </p>
        {storageWarning && (
          <p className="mb-3 text-sm text-burgundy" role="status">
            {storageWarning}
          </p>
        )}
        <ConfirmationView
          booking={booking}
          idPrefix={idPrefix}
          copyState={copyState}
          confirmingCancel={confirmingCancel === booking.reference}
          onCopy={() => handleCopy(booking.reference)}
          onDownloadIcs={() => handleIcs(booking)}
          onReschedule={() => {
            setViewingReference(null);
            openDrawer({
              rescheduleReference: booking.reference,
              source: "reschedule",
            });
          }}
          onRequestCancel={() => requestCancel(booking.reference)}
          onKeep={() => requestCancel(null)}
          onCancelConfirm={() => {
            cancelBooking(booking.reference);
            if (variant === "drawer") onRequestClose?.();
          }}
          onBookAnother={() => {
            resetDraft();
            setStep(1);
          }}
          onDone={() => {
            if (variant === "drawer") onRequestClose?.();
            else {
              setViewingReference(null);
              resetDraft();
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className={variant === "inline" ? "" : "flex h-full flex-col"}>
      <p className="mb-4 rounded-sm bg-burgundy/10 px-3 py-2 text-sm text-burgundy">
        Demo booking — no real appointment is sent
      </p>

      {variant === "inline" && <BookingBanner compact className="mb-6" />}

      {isReschedule && (
        <p className="mb-4 text-sm text-stone">
          Rescheduling{" "}
          <strong className="text-ink">{draft.rescheduleReference}</strong>
          . Service and details stay the same — pick a new date and time.
        </p>
      )}

      <h2
        ref={headingRef}
        tabIndex={-1}
        id={`${idPrefix}-heading`}
        className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink outline-none sm:text-4xl"
      >
        {isReschedule
          ? "Reschedule"
          : step === 1
            ? "Pick a service"
            : step === 2
              ? "Pick a date"
              : step === 3
                ? "Pick a time"
                : step === 4
                  ? "Your details"
                  : "Review & confirm"}
      </h2>

      {!isReschedule && step < 5 && (
        <Stepper
          steps={STEP_LABELS}
          current={step}
          tone="light"
          className="mt-6"
        />
      )}

      <div className={`mt-6 flex-1 ${variant === "drawer" ? "pb-24" : ""}`}>
        {step === 1 && (
          <ServiceStep
            idPrefix={idPrefix}
            selectedId={draft.serviceId}
            error={serviceError}
            onSelect={(serviceId) => {
              setServiceError(false);
              setDraft({
                serviceId,
                dateKey: null,
                time: null,
              });
            }}
            onNext={() => {
              if (!draft.serviceId) {
                setServiceError(true);
                return;
              }
              setStep(2);
            }}
          />
        )}
        {step === 2 && draft.serviceId && (
          <DateStep
            idPrefix={idPrefix}
            serviceId={draft.serviceId}
            dateKey={draft.dateKey}
            excludeReference={draft.rescheduleReference}
            onChange={(dateKey) => setDraft({ dateKey, time: null })}
            onBack={() => (isReschedule ? setStep(2) : setStep(1))}
            onNext={() => {
              if (draft.dateKey) setStep(3);
            }}
            showBack={!isReschedule}
          />
        )}
        {step === 3 && draft.serviceId && draft.dateKey && (
          <TimeStep
            idPrefix={idPrefix}
            serviceId={draft.serviceId}
            dateKey={draft.dateKey}
            time={draft.time}
            excludeReference={draft.rescheduleReference}
            onChange={(time) => setDraft({ time })}
            onBack={() => setStep(2)}
            onNext={() => {
              if (draft.time) setStep(isReschedule ? 5 : 4);
            }}
          />
        )}
        {step === 4 && (
          <DetailsStep
            idPrefix={idPrefix}
            name={draft.name}
            goal={draft.goal}
            notes={draft.notes}
            onChange={(patch) => setDraft(patch)}
            onBack={() => setStep(3)}
            onNext={() => setStep(5)}
          />
        )}
        {step === 5 && draft.serviceId && draft.dateKey && draft.time && (
          <ReviewStep
            idPrefix={idPrefix}
            draft={draft}
            submitting={submitting}
            onEdit={(s) => setStep(s)}
            onBack={() => setStep(isReschedule ? 3 : 4)}
            onConfirm={handleConfirm}
          />
        )}
      </div>

      {variant === "inline" && step < 5 && (
        <p className="mt-6 text-sm text-stone">
          Prefer the quick drawer? Use any{" "}
          <button
            type="button"
            className="font-medium text-burgundy underline-offset-2 hover:underline"
            onClick={() => openDrawer({ source: "generic" })}
          >
            Book a time
          </button>{" "}
          control.{" "}
          <button
            type="button"
            className="font-medium text-burgundy underline-offset-2 hover:underline"
            onClick={resetDraft}
          >
            Start fresh
          </button>
        </p>
      )}
    </div>
  );
}

export { summarizeBooking, formatDisplayDate, formatTimeLabel };
