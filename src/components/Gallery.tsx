"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { asset } from "@/lib/basePath";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const IMAGES: Array<{
  src: string;
  alt: string;
  caption: string;
  wide?: boolean;
}> = [
  {
    src: "/images/facility-banner.webp",
    alt: "Goals Performance Centre banner above specialty bars",
    caption: "The Centre — specialty bars",
    wide: true,
  },
  {
    src: "/images/consultation-desk.webp",
    alt: "Consultation at a desk with a laptop",
    caption: "Assessment conversation",
  },
  {
    src: "/images/caliper-test.webp",
    alt: "Caliper skinfold measurement",
    caption: "Body composition testing",
  },
  {
    src: "/images/digestive-chart.webp",
    alt: "Coach Marc explaining a digestive-system chart",
    caption: "Metabolic education",
  },
  {
    src: "/images/coach-barbell.webp",
    alt: "Coach spotting barbell setup",
    caption: "Strength coaching floor",
  },
  {
    src: "/images/hero-gym.webp",
    alt: "Dumbbell rack on the gym floor",
    caption: "Training floor",
  },
];

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const labelId = useId();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  useLockBodyScroll(openIndex !== null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el || reduced) return;

    const mm = gsap.matchMedia(el);
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        el.querySelectorAll<HTMLElement>("[data-parallax-frame]").forEach(
          (frame) => {
            const img = frame.querySelector<HTMLElement>("img");
            if (!img) return;
            gsap.set(img, { scale: 1.15 });
            gsap.to(img, {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
            gsap.from(frame, {
              clipPath: "inset(12% 0 12% 0)",
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: frame,
                start: "top 85%",
                once: true,
              },
            });
          },
        );
      },
    );

    return () => mm.revert();
  }, [reduced]);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i - 1 + IMAGES.length) % IMAGES.length));
  }, []);
  const next = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i + 1) % IMAGES.length));
  }, []);

  useEffect(() => {
    if (openIndex === null) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openIndex, close, prev, next]);

  return (
    <section
      ref={root}
      id="centre"
      className="bg-obsidian text-bone section-pad"
    >
      <div className="site-wrap">
        <p className="index-label">04 / Inside the centre</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-5xl lg:text-6xl">
          Cambridge strength floor, clinical consultation space
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-3 px-0 sm:grid-cols-12 sm:gap-3 sm:px-5 lg:px-10">
        {IMAGES.map((img, i) => (
          <button
            key={img.src}
            type="button"
            data-parallax-frame
            onClick={() => setOpenIndex(i)}
            className={`group relative overflow-hidden text-left ${
              img.wide
                ? "sm:col-span-7 sm:row-span-2"
                : i === 1
                  ? "sm:col-span-5"
                  : "sm:col-span-4"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(img.src)}
              alt={img.alt}
              width={1600}
              height={1200}
              loading="lazy"
              className={`photo-grade w-full object-cover transition duration-500 group-hover:brightness-110 ${
                img.wide ? "aspect-[4/5] sm:aspect-[3/4] sm:h-full" : "aspect-[4/3]"
              }`}
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/80 to-transparent px-4 py-3 text-xs uppercase tracking-index text-bone/90">
              {img.caption}
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelId}
          onTouchStart={(e) => {
            touchX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchX.current == null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
            if (dx > 50) prev();
            if (dx < -50) next();
            touchX.current = null;
          }}
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label="Close lightbox"
            onClick={close}
          />
          <div className="relative z-[1] flex w-full max-w-5xl flex-col items-center">
            <p id={labelId} className="mb-3 text-sm text-bone/70">
              {IMAGES[openIndex].caption}
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(IMAGES[openIndex].src)}
              alt={IMAGES[openIndex].alt}
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                className="btn-secondary"
                onClick={prev}
                aria-label="Previous image"
              >
                Previous
              </button>
              <button
                ref={closeBtn}
                type="button"
                className="btn-primary"
                onClick={close}
              >
                Close
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={next}
                aria-label="Next image"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
