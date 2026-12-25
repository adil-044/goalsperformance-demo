"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BOOKING_SERVICES,
  type ContactMethod,
  type GoalChip,
  type ServiceId,
} from "@/lib/services";
import { ServiceStep } from "./ServiceStep";
import { DateTimeStep } from "./DateTimeStep";
import { DetailsStep } from "./DetailsStep";
import { ReviewStep } from "./ReviewStep";
import { ConfirmationStep } from "./ConfirmationStep";

export type BookingStep = 1 | 2 | 3 | 4 | 5;

export interface BookingState {
  serviceId: ServiceId | null;
  dateKey: string | null;
  time: string | null;
  name: string;
  goal: GoalChip | null;
  contactMethod: ContactMethod | null;
  contactValue: string;
}

const INITIAL: BookingState = {
  serviceId: null,
  dateKey: null,
  time: null,
  name: "",
  goal: null,
  contactMethod: null,
  contactValue: "",
};

const STEP_LABELS = ["Service", "Date & time", "Details", "Confirm"];

interface BookingFlowProps {
  preselectedServiceId: ServiceId | null;
  onPreselectConsumed: () => void;
}

export function BookingFlow({
  preselectedServiceId,
  onPreselectConsumed,
}: BookingFlowProps) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<BookingStep>(1);
  const [state, setState] = useState<BookingState>(INITIAL);
  const [direction, setDirection] = useState(1);

  // Apply preselection from program cards
  useEffect(() => {
    if (preselectedServiceId) {
      setState((s) => ({ ...s, serviceId: preselectedServiceId }));
      setStep(1);
      onPreselectConsumed();
    }
  }, [preselectedServiceId, onPreselectConsumed]);

  const service = useMemo(
    () => BOOKING_SERVICES.find((s) => s.id === state.serviceId) ?? null,
    [state.serviceId],
  );

  const go = useCallback((next: BookingStep) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  }, [step]);

  const update = useCallback((patch: Partial<BookingState>) => {
    setState((s) => ({ ...s, ...patch }));
  }, []);

  const reset = useCallback(() => {
    setState(INITIAL);
    setDirection(-1);
    setStep(1);
  }, []);

  const variants = reduce
    ? {
        enter: { opacity: 1, x: 0 },
        center: { opacity: 1, x: 0 },
        exit: { opacity: 1, x: 0 },
      }
    : {
        enter: (d: number) => ({ opacity: 0, x: d > 0 ? 28 : -28 }),
        center: { opacity: 1, x: 0 },
        exit: (d: number) => ({ opacity: 0, x: d > 0 ? -28 : 28 }),
      };

  return (
    <section id="book" className="section-pad scroll-mt-20 bg-paper">
      <div className="site-wrap">
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow">Book a time</p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {step === 5 ? "Confirmation" : "Reserve your session"}
          </h2>
          {step < 5 && (
            <p className="mt-2 text-sm text-ink/65">
              Sample availability — nothing is sent or saved in this demo.
            </p>
          )}

          {step < 5 && (
            <ol
              className="mt-8 flex items-center gap-1 sm:gap-2"
              aria-label="Booking progress"
            >
              {STEP_LABELS.map((label, i) => {
                const n = (i + 1) as BookingStep;
                const active = step === n;
                const done = step > n;
                return (
                  <li key={label} className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
                    <div
                      className={`flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center rounded-sm px-1 py-2 text-center transition ${
                        active
                          ? "bg-burgundy text-white"
                          : done
                            ? "bg-burgundy/10 text-burgundy"
                            : "bg-white text-ink/40 ring-1 ring-mist"
                      }`}
                      aria-current={active ? "step" : undefined}
                    >
                      <span className="text-[0.65rem] font-medium uppercase tracking-[0.12em]">
                        {n}
                      </span>
                      <span className="mt-0.5 truncate text-[0.65rem] sm:text-xs">
                        {label}
                      </span>
                    </div>
                    {i < STEP_LABELS.length - 1 && (
                      <span
                        className={`hidden h-px w-3 shrink-0 sm:block ${
                          done ? "bg-burgundy/40" : "bg-mist"
                        }`}
                        aria-hidden
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          )}

          <div className="relative mt-8 min-h-[22rem] overflow-hidden rounded-sm border border-mist bg-white p-5 shadow-soft sm:p-7">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={step}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {step === 1 && (
                  <ServiceStep
                    selectedId={state.serviceId}
                    onSelect={(serviceId) => update({ serviceId })}
                    onNext={() => {
                      if (state.serviceId) go(2);
                    }}
                  />
                )}
                {step === 2 && (
                  <DateTimeStep
                    dateKey={state.dateKey}
                    time={state.time}
                    onChange={(dateKey, time) => update({ dateKey, time })}
                    onBack={() => go(1)}
                    onNext={() => {
                      if (state.dateKey && state.time) go(3);
                    }}
                  />
                )}
                {step === 3 && (
                  <DetailsStep
                    name={state.name}
                    goal={state.goal}
                    contactMethod={state.contactMethod}
                    contactValue={state.contactValue}
                    onChange={update}
                    onBack={() => go(2)}
                    onNext={() => go(4)}
                  />
                )}
                {step === 4 && service && state.dateKey && state.time && (
                  <ReviewStep
                    service={service}
                    dateKey={state.dateKey}
                    time={state.time}
                    name={state.name}
                    goal={state.goal}
                    contactMethod={state.contactMethod}
                    contactValue={state.contactValue}
                    onBack={() => go(3)}
                    onConfirm={() => go(5)}
                  />
                )}
                {step === 5 && service && state.dateKey && state.time && (
                  <ConfirmationStep
                    service={service}
                    dateKey={state.dateKey}
                    time={state.time}
                    name={state.name}
                    onReset={reset}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
