"use client";

import { Reveal } from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Choose a service",
    body: "Structural Balance, Metabolic Mastery, 1-on-1 training, PEMF — pick what fits.",
  },
  {
    n: "02",
    title: "Pick a time",
    body: "Browse sample availability Mon–Thu and lock in a slot that works for you.",
  },
  {
    n: "03",
    title: "Get your confirmation",
    body: "Review the details, confirm, and download a calendar invite — booked in under a minute.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="section-pad bg-paper">
      <div className="site-wrap">
        <Reveal>
          <p className="eyebrow">How booking works</p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Three steps. No waiting on a callback.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-8">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08}>
              <article className="relative">
                <span className="font-serif text-4xl font-medium text-burgundy/25">
                  {step.n}
                </span>
                <h3 className="mt-2 text-lg font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {step.body}
                </p>
                {i < STEPS.length - 1 && (
                  <div
                    className="tick-rule mt-6 hidden sm:block"
                    aria-hidden
                  />
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
