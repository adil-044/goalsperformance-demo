"use client";

import { asset } from "@/lib/basePath";
import { Reveal } from "./Reveal";

const PHOTOS = [
  {
    src: "/images/facility-banner.webp",
    alt: "Goals Performance Centre banner above specialty bars",
    caption: "The Cambridge facility",
  },
  {
    src: "/images/consultation-desk.webp",
    alt: "In-person consultation at the desk",
    caption: "Consultation",
  },
  {
    src: "/images/caliper-test.webp",
    alt: "Body composition assessment with skinfold calipers",
    caption: "Body composition testing",
  },
  {
    src: "/images/digestive-chart.webp",
    alt: "Coach Marc explaining a digestive system chart",
    caption: "Nutritional medicine",
  },
  {
    src: "/images/coach-barbell.webp",
    alt: "Coach spotting an athlete at a barbell setup",
    caption: "Strength coaching",
  },
];

export function Facility() {
  return (
    <section id="facility" className="section-pad bg-paper">
      <div className="site-wrap">
        <Reveal>
          <p className="eyebrow">Inside the centre</p>
          <h2 className="mt-3 max-w-lg font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            A serious strength floor. A clinical consultation space.
          </h2>
        </Reveal>

        <div className="mt-10 flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
          {PHOTOS.map((photo, i) => (
            <Reveal
              key={photo.src}
              delay={i * 0.05}
              className="w-[72vw] shrink-0 sm:w-auto"
            >
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(photo.src)}
                  alt={photo.alt}
                  width={400}
                  height={500}
                  className="photo-grade aspect-[4/5] w-full object-cover"
                />
                <figcaption className="mt-2 text-xs uppercase tracking-[0.14em] text-ink/50">
                  {photo.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
