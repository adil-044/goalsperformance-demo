"use client";

import { PROGRAMS } from "@/lib/services";
import type { ServiceId } from "@/lib/services";
import { asset } from "@/lib/basePath";
import { Reveal } from "./Reveal";

interface ProgramsProps {
  onBookService: (serviceId: ServiceId) => void;
}

export function Programs({ onBookService }: ProgramsProps) {
  return (
    <section id="programs" className="section-pad bg-white">
      <div className="site-wrap">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Programs</p>
              <h2 className="mt-3 max-w-lg font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Science-driven coaching, from assessment to program.
              </h2>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/logo-metabolic-mastery.webp")}
              alt="Metabolic Mastery"
              width={180}
              height={76}
              className="h-10 w-auto opacity-90 sm:h-12"
            />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program, i) => (
            <Reveal key={program.id} delay={(i % 3) * 0.06}>
              <article className="flex h-full flex-col border border-mist bg-paper/50 p-5 transition hover:border-burgundy/25 hover:bg-paper sm:p-6">
                {program.badge && (
                  <span className="mb-3 w-fit text-[0.65rem] font-medium uppercase tracking-[0.18em] text-burgundy">
                    {program.badge}
                  </span>
                )}
                <h3 className="font-serif text-xl font-medium text-ink">
                  {program.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                  {program.description}
                </p>
                <button
                  type="button"
                  onClick={() => onBookService(program.bookingServiceId)}
                  className="btn-primary mt-5 w-full sm:w-auto"
                >
                  Book
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
