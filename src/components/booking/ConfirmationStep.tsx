"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { BookingService } from "@/lib/services";
import {
  buildIcs,
  downloadIcs,
  formatDisplayDate,
  formatTimeLabel,
  parseDateKey,
} from "@/lib/booking";

interface ConfirmationStepProps {
  service: BookingService;
  dateKey: string;
  time: string;
  name: string;
  onReset: () => void;
}

export function ConfirmationStep({
  service,
  dateKey,
  time,
  name,
  onReset,
}: ConfirmationStepProps) {
  const reduce = useReducedMotion();
  const date = parseDateKey(dateKey);

  const handleCalendar = () => {
    const ics = buildIcs({ service, dateKey, time, name });
    downloadIcs(
      `goals-performance-${dateKey}.ics`,
      ics,
    );
  };

  return (
    <div className="text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-burgundy/10">
        <motion.svg
          viewBox="0 0 48 48"
          className="h-10 w-10 text-burgundy"
          aria-hidden
        >
          <motion.path
            d="M12 24.5 L20 32.5 L36 15.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 0.55, ease: "easeOut" }}
          />
        </motion.svg>
      </div>

      <h3 className="mt-5 font-serif text-2xl font-medium text-ink">
        You&apos;re booked
      </h3>
      <p className="mt-2 text-sm text-ink/60">
        Demo booking: this preview doesn&apos;t send or save anything.
      </p>

      <div className="mx-auto mt-6 max-w-sm border border-mist bg-paper/60 p-5 text-left">
        <p className="text-[0.65rem] uppercase tracking-[0.18em] text-burgundy">
          Appointment
        </p>
        <p className="mt-2 font-serif text-lg font-medium text-ink">
          {service.name}
        </p>
        <ul className="mt-3 space-y-1.5 text-sm text-ink/75">
          <li>{formatDisplayDate(date)}</li>
          <li>
            {formatTimeLabel(time)} · {service.durationLabel}
          </li>
          <li>{name}</li>
          <li>Cambridge, ON (Hespeler)</li>
        </ul>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button type="button" className="btn-primary w-full sm:w-auto" onClick={handleCalendar}>
          Add to calendar
        </button>
        <button type="button" className="btn-secondary w-full sm:w-auto" onClick={onReset}>
          Book another
        </button>
      </div>
    </div>
  );
}
