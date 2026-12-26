"use client";

import { useEffect, useId, useRef } from "react";
import { useBooking } from "@/context/BookingContext";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { BookingWizard } from "./BookingWizard";

export function BookingDrawer() {
  const { drawerOpen, closeDrawer, draft, setStep } = useBooking();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBodyScroll(drawerOpen);

  useEffect(() => {
    if (!drawerOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    // Focus panel heading area
    requestAnimationFrame(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("h2, [tabindex='-1']")
        ?.focus();
    });

    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-obsidian/70"
        aria-label="Close booking"
        onClick={closeDrawer}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-y-0 right-0 flex w-full max-w-full flex-col bg-bone text-ink shadow-soft sm:max-w-[600px]"
      >
        <div className="flex items-center justify-between border-b border-stone/10 px-5 py-4">
          <p id={titleId} className="font-display text-lg font-bold uppercase tracking-wide text-ink">
            Book a time
          </p>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-ink hover:bg-obsidian/5"
            onClick={closeDrawer}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <BookingWizard variant="drawer" onRequestClose={closeDrawer} />
        </div>

        {/* Mobile fixed footer for back/continue is handled inside steps;
            keep a compact draft indicator for long forms */}
        {draft.step < 5 && draft.mode === "create" && (
          <div className="border-t border-stone/10 px-5 py-3 text-xs text-stone sm:hidden">
            Step {draft.step} of 5
            {draft.step > 1 && (
              <button
                type="button"
                className="ml-3 font-medium text-burgundy"
                onClick={() => setStep(Math.max(1, draft.step - 1))}
              >
                Back
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
