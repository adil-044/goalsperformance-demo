"use client";

import { BookingWizard } from "./booking/BookingWizard";

export function BookingSection() {
  return (
    <section id="book" className="bg-bone text-ink section-pad">
      <div className="site-wrap">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-index text-burgundy">
            06 / Book
          </p>
          <BookingWizard variant="inline" />
        </div>
      </div>
    </section>
  );
}
