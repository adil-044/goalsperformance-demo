"use client";

import { motion, useReducedMotion } from "framer-motion";
import { asset } from "@/lib/basePath";

interface HeroProps {
  onBook: () => void;
}

export function Hero({ onBook }: HeroProps) {
  const reduce = useReducedMotion();
  // Only animate when we know reduced motion is off (null on SSR = show final state)
  const shouldAnimate = reduce === false;

  const fade = (delay: number) =>
    shouldAnimate
      ? {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1] as const,
            delay,
          },
        }
      : { initial: false };

  return (
    <section
      id="top"
      className="relative isolate min-h-[min(100svh,52rem)] overflow-hidden bg-charcoal text-white"
    >
      {/* Full-bleed hero image */}
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/hero-gym.webp")}
          alt="Dumbbell rack on the Goals Performance Centre gym floor"
          className="photo-grade h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/72 to-charcoal/35"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/30"
          aria-hidden
        />
      </div>

      <div className="site-wrap flex min-h-[min(100svh,52rem)] flex-col justify-end px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-10 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p className="eyebrow text-[#E8B4B5]" {...fade(0.05)}>
            Goals Performance Centre · Cambridge, ON
          </motion.p>

          <motion.h1
            className="mt-4 font-serif text-[2rem] font-medium leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.35rem]"
            {...fade(0.15)}
          >
            Metabolic &amp; body composition coaching, booked online in under a
            minute.
          </motion.h1>

          <motion.p
            className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
            {...fade(0.25)}
          >
            Work with Coach Marc St. Pierre on a plan built around your own
            assessment. Pick a service and a time, and you&apos;re booked. No
            forms that wait for a call back.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-4"
            {...fade(0.35)}
          >
            <button type="button" onClick={onBook} className="btn-primary">
              Book a time
            </button>
            <a href="#programs" className="btn-ghost text-white/85 hover:text-white">
              See programs
            </a>
          </motion.div>

          <motion.ul
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-[0.7rem] uppercase tracking-[0.14em] text-white/65 sm:text-xs"
            {...fade(0.45)}
          >
            <li>30+ years coaching</li>
            <li aria-hidden className="hidden text-white/30 sm:inline">
              ·
            </li>
            <li>10,000+ hormonal profiles</li>
            <li aria-hidden className="hidden text-white/30 sm:inline">
              ·
            </li>
            <li>Creator of Metabolic Mastery</li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
