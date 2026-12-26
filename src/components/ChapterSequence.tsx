"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/basePath";
import { CHAPTERS } from "@/lib/services";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useBooking } from "@/context/BookingContext";
import { Magnet } from "./ui/Magnet";

export function ChapterSequence() {
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { openDrawer } = useBooking();
  const [active, setActive] = useState(0);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia(el);

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const pin = el.querySelector<HTMLElement>("[data-chapters-pin]");
        const progress = el.querySelector<HTMLElement>("[data-chapter-progress]");
        const panels = gsap.utils.toArray<HTMLElement>(
          el.querySelectorAll("[data-chapter-panel]"),
        );
        const photos = gsap.utils.toArray<HTMLElement>(
          el.querySelectorAll("[data-chapter-photo]"),
        );

        gsap.set(panels, { autoAlpha: 0, y: 40 });
        gsap.set(photos, { autoAlpha: 0, scale: 1.08 });
        gsap.set(panels[0], { autoAlpha: 1, y: 0 });
        gsap.set(photos[0], { autoAlpha: 1, scale: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: "+=280%",
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                CHAPTERS.length - 1,
                Math.floor(self.progress * CHAPTERS.length),
              );
              setActive(idx);
              if (progress) {
                progress.style.height = `${self.progress * 100}%`;
              }
            },
          },
        });

        CHAPTERS.forEach((_, i) => {
          if (i === 0) return;
          const at = i / CHAPTERS.length;
          tl.to(
            panels[i - 1],
            { autoAlpha: 0, y: -36, duration: 0.2 },
            at - 0.02,
          );
          tl.to(
            photos[i - 1],
            { autoAlpha: 0, scale: 1.05, duration: 0.2 },
            at - 0.02,
          );
          tl.fromTo(
            panels[i],
            { autoAlpha: 0, y: 40 },
            { autoAlpha: 1, y: 0, duration: 0.25 },
            at,
          );
          tl.fromTo(
            photos[i],
            {
              autoAlpha: 0,
              scale: 1.1,
              clipPath:
                i % 2 === 0
                  ? "inset(100% 0 0 0)"
                  : "inset(0 0 100% 0)",
            },
            {
              autoAlpha: 1,
              scale: 1,
              clipPath: "inset(0% 0 0 0)",
              duration: 0.3,
            },
            at,
          );
        });

        return () => {
          /* matchMedia cleans ScrollTriggers via revert */
        };
      },
    );

    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cards = el.querySelectorAll("[data-chapter-mobile]");
        cards.forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            y: 28,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          });
        });

        const rail = el.querySelector<HTMLElement>("[data-mobile-rail]");
        if (rail) {
          ScrollTrigger.create({
            trigger: el,
            start: "top 60%",
            end: "bottom 40%",
            onUpdate: (self) => {
              rail.style.height = `${self.progress * 100}%`;
              setActive(
                Math.min(
                  CHAPTERS.length - 1,
                  Math.floor(self.progress * CHAPTERS.length),
                ),
              );
            },
          });
        }
      },
    );

    mm.add("(prefers-reduced-motion: reduce)", () => {
      // Leave stacked content fully visible — no animation
      setActive(0);
    });

    void document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, [reduced]);

  const jumpTo = (index: number) => {
    const el = root.current;
    if (!el) return;
    const pin = el.querySelector("[data-chapters-pin]");
    if (!pin) {
      document
        .getElementById(`chapter-${index}`)
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const st = ScrollTrigger.getAll().find((t) => t.trigger === pin);
    if (!st) return;
    const progress = (index + 0.15) / CHAPTERS.length;
    const scroll = st.start + (st.end - st.start) * progress;
    window.scrollTo({ top: scroll, behavior: "smooth" });
  };

  return (
    <section
      ref={root}
      id="chapters"
      className="relative bg-obsidian text-bone"
      aria-label="From first visit to 90-day plan"
    >
      {/* Desktop pinned — hidden under reduced motion (stacked layout below) */}
      <div
        data-chapters-pin
        className="relative hidden min-h-screen lg:block motion-reduce:!hidden"
      >
        <div className="site-wrap grid min-h-screen grid-cols-12 gap-8 py-24">
          <div className="col-span-1 flex flex-col items-center pt-4">
            <div className="relative h-64 w-px bg-bone/15">
              <div
                data-chapter-progress
                className="absolute inset-x-0 top-0 w-px bg-burgundy"
                style={{ height: "0%" }}
              />
            </div>
            <ol className="mt-6 flex flex-col gap-3">
              {CHAPTERS.map((c, i) => (
                <li key={c.index}>
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    className={`font-display text-sm tabular-nums tracking-wide transition ${
                      active === i ? "text-rose" : "text-bone/40 hover:text-bone/70"
                    }`}
                    aria-current={active === i ? "step" : undefined}
                  >
                    {c.index}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative col-span-5 flex flex-col justify-center">
            <p className="index-label">From first visit to 90-day plan</p>
            <div className="relative mt-8 min-h-[18rem]">
              {CHAPTERS.map((c, i) => (
                <div
                  key={c.index}
                  data-chapter-panel
                  className="absolute inset-x-0 top-0"
                >
                  <p className="font-display text-sm tracking-index text-rose">
                    {c.index} / {c.title.toUpperCase()}
                  </p>
                  <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tight xl:text-6xl">
                    {c.title}
                  </h2>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-bone/80">
                    {c.body}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Magnet>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => openDrawer({ source: "generic" })}
                >
                  Book your first session
                </button>
              </Magnet>
            </div>
          </div>

          <div className="relative col-span-6 overflow-hidden">
            {CHAPTERS.map((c) => (
              <div
                key={c.index}
                data-chapter-photo
                className="absolute inset-0 overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(c.image)}
                  alt={c.imageAlt}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="photo-grade h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / reduced-motion stacked (also forced on desktop when reduce is on) */}
      <div
        data-chapters-stack
        className="site-wrap section-pad lg:hidden motion-reduce:!block"
      >
        <p className="index-label">From first visit to 90-day plan</p>
        <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tight">
          How coaching works
        </h2>
        <div className="relative mt-10">
          <div className="absolute bottom-0 left-[0.55rem] top-2 w-px bg-bone/15">
            <div
              data-mobile-rail
              className="w-px bg-burgundy"
              style={{ height: "0%" }}
            />
          </div>
          <ol className="space-y-12">
            {CHAPTERS.map((c, i) => (
              <li
                key={c.index}
                id={`chapter-${i}`}
                data-chapter-mobile
                className="relative grid gap-4 pl-8"
              >
                <span className="absolute left-0 top-1 h-3 w-3 rounded-full bg-burgundy" />
                <p className="font-display text-sm tracking-index text-rose">
                  {c.index} / {c.title.toUpperCase()}
                </p>
                <h3 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight">
                  {c.title}
                </h3>
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(c.image)}
                    alt={c.imageAlt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="photo-grade aspect-[4/3] max-h-[28rem] w-full object-cover"
                  />
                </div>
                <p className="text-base leading-relaxed text-bone/80">{c.body}</p>
              </li>
            ))}
          </ol>
          <button
            type="button"
            className="btn-primary mt-10"
            onClick={() => openDrawer({ source: "generic" })}
          >
            Book your first session
          </button>
        </div>
      </div>
    </section>
  );
}
