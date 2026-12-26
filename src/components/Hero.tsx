"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/basePath";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Magnet } from "./ui/Magnet";
import { useBooking } from "@/context/BookingContext";

export function Hero() {
  const { openDrawer } = useBooking();
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el || reduced) return;

    let cancelled = false;
    const ctx = gsap.context(() => {
      const media = el.querySelector<HTMLElement>("[data-hero-media]");
      const eyebrow = el.querySelector<HTMLElement>("[data-hero-eyebrow]");
      const badge = el.querySelector<HTMLElement>("[data-hero-badge]");
      const lines = el.querySelectorAll<HTMLElement>("[data-hero-line]");
      const sub = el.querySelector<HTMLElement>("[data-hero-sub]");
      const ctas = el.querySelector<HTMLElement>("[data-hero-ctas]");

      if (media) gsap.set(media, { scale: 1.12 });
      gsap.set([eyebrow, badge, ...lines, sub, ctas].filter(Boolean), {
        opacity: 0,
        y: 24,
      });
      gsap.set(lines, { yPercent: 110, opacity: 0, y: 0 });

      const run = async () => {
        try {
          await document.fonts.ready;
        } catch {
          /* ignore */
        }
        if (cancelled) return;

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (media) {
          tl.to(media, { scale: 1, duration: 1.6 }, 0);
        }
        tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.6 }, 0.15);
        if (badge) tl.to(badge, { opacity: 1, y: 0, duration: 0.6 }, 0.22);
        tl.to(
          lines,
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.07 },
          0.28,
        );
        tl.to(sub, { opacity: 1, y: 0, duration: 0.7 }, 0.55);
        tl.to(ctas, { opacity: 1, y: 0, duration: 0.7 }, 0.65);
      };
      void run();
    }, el);

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section
      ref={root}
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian text-bone"
    >
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-hero-media
          src={asset("/images/hero-gym.webp")}
          alt="Dumbbell rack against the red wall at Goals Performance Centre"
          width={1920}
          height={1440}
          fetchPriority="high"
          className="photo-grade h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        {/* Layered scrim for razor-sharp text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian/[0.94] via-obsidian/75 to-obsidian/40 sm:via-obsidian/70 sm:to-obsidian/35"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/55"
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 60%, transparent 0%, rgba(11,11,13,0.55) 70%)",
          }}
          aria-hidden
        />
      </div>

      <div className="site-wrap relative flex min-h-[100svh] flex-col justify-end pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <p
              data-hero-eyebrow
              className="eyebrow !text-rose"
            >
              Goals Performance Centre · Cambridge, ON
            </p>
            <span
              data-hero-badge
              className="rounded-full border border-bone/30 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-bone/85 xl:hidden"
            >
              Demo by Uptisement
            </span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.75rem,12vw,8.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                Coaching built
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                around{" "}
                <em className="font-serif text-[0.92em] font-medium italic normal-case tracking-normal text-bone">
                  your assessment.
                </em>
              </span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-5 max-w-xl text-base leading-relaxed text-bone/85 sm:text-lg"
          >
            Work with Coach Marc St. Pierre in Cambridge on metabolic health,
            body composition and strength. Pick a service and a time, and book
            online.
          </p>

          <div data-hero-ctas className="mt-8 flex flex-wrap items-center gap-5">
            <Magnet>
              <button
                id="hero-book-cta"
                type="button"
                className="btn-primary"
                onClick={() => openDrawer({ source: "generic" })}
              >
                Book a time
              </button>
            </Magnet>
            <a href="#programs" className="btn-ghost">
              See programs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
