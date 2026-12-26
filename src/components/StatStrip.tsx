"use client";

import { CountUp } from "./ui/CountUp";

const STATS = [
  {
    end: 30,
    suffix: "+",
    label: "30+",
    caption: "Years of experience",
  },
  {
    end: 10000,
    suffix: "+",
    label: "10,000+",
    caption: "Hormonal profiles completed",
  },
  {
    end: 33,
    suffix: "",
    label: "33",
    caption: "World records — involvement in 33 powerlifting world records",
  },
] as const;

export function StatStrip() {
  return (
    <section
      className="border-y border-obsidian/10 bg-bone text-ink"
      aria-label="Verified figures from Goals Performance Centre"
    >
      <div className="site-wrap grid gap-8 py-10 sm:grid-cols-3 sm:gap-6 sm:py-12">
        {STATS.map((stat) => (
          <div key={stat.label} className="min-w-[8rem]">
            <CountUp
              end={stat.end}
              suffix={stat.suffix}
              label={stat.label}
              className="font-display text-5xl font-extrabold uppercase tracking-tight text-burgundy sm:text-6xl"
            />
            <p className="mt-2 max-w-[16rem] text-sm leading-snug text-stone">
              {stat.caption}
            </p>
          </div>
        ))}
      </div>
      <p className="site-wrap pb-6 text-xs text-stone">
        As stated on Goals Performance Centre&apos;s website.
      </p>
    </section>
  );
}
