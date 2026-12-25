"use client";

import { asset } from "@/lib/basePath";
import { Reveal } from "./Reveal";

export function MeetMarc() {
  return (
    <section id="marc" className="bg-charcoal text-white">
      <div className="site-wrap section-pad">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/images/marc-portrait.webp")}
                alt="Coach Marc St. Pierre"
                width={900}
                height={984}
                className="photo-grade aspect-[4/5] w-full object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
                aria-hidden
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow text-[#E8B4B5]">Meet Coach Marc</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Marc St. Pierre
            </h2>
            <p className="mt-2 text-sm text-white/55">
              Founder of Goals Performance Centre and the creator of Metabolic
              Mastery
            </p>

            <div className="tick-rule mt-6 max-w-[8rem] bg-white/15 before:bg-[#E8B4B5] after:bg-[#E8B4B5]" />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/80 sm:text-base">
              <p>
                With over 30 years of experience, 10,000+ hormonal profiles
                completed, and involvement in 33 powerlifting world records,
                Marc brings clinical precision to every coaching relationship.
              </p>
              <p>
                He describes his approach as wearing both the{" "}
                <span className="text-white">Caliper Hat</span> and the{" "}
                <span className="text-white">Coach Hat</span> — measuring what
                matters, then training what moves the needle. As he puts it:
                &ldquo;True health starts in the gut.&rdquo;
              </p>
              <p>
                NMP Practitioner &amp; Certified Strength and Conditioning
                Specialist. Based in Cambridge, serving Waterloo Region.
              </p>
            </div>

            <a
              href="https://www.instagram.com/marcstpierre33/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-8 text-white/75 hover:text-white"
            >
              Follow @marcstpierre33
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
