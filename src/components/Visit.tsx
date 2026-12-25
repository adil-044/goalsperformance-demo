"use client";

import { Reveal } from "./Reveal";

export function Visit() {
  return (
    <section id="visit" className="section-pad bg-white">
      <div className="site-wrap">
        <Reveal>
          <p className="eyebrow">Visit</p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Cambridge, ON (Hespeler)
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
            Based in Cambridge and serving Waterloo Region. Located in the
            Hespeler district near Shearson Crescent.
          </p>
          <p className="mt-4 text-sm text-ink/80">
            Mon–Thu 6 a.m.–5 p.m. · Sun closed
          </p>
          <div className="tick-rule mt-8 max-w-xs" />
        </Reveal>
      </div>
    </section>
  );
}
