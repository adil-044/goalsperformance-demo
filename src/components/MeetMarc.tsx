"use client";

import { useState } from "react";
import { asset } from "@/lib/basePath";
import { TiltedCard } from "./ui/TiltedCard";
import { AnimatedContent } from "./ui/AnimatedContent";

type Hat = "caliper" | "coach";

export function MeetMarc() {
  const [hat, setHat] = useState<Hat>("caliper");

  return (
    <section id="marc" className="bg-obsidian text-bone section-pad">
      <div className="site-wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-6">
          <AnimatedContent>
            <TiltedCard className="group">
              <div className="overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(
                    hat === "caliper"
                      ? "/images/marc-portrait.webp"
                      : "/images/coach-barbell.webp",
                  )}
                  alt={
                    hat === "caliper"
                      ? "Coach Marc St. Pierre, arms crossed, against the facility brick wall"
                      : "Coach Marc guiding strength work in the Cambridge studio"
                  }
                  width={1110}
                  height={1214}
                  loading="lazy"
                  className="photo-grade aspect-[4/5] w-full object-cover"
                />
              </div>
            </TiltedCard>
          </AnimatedContent>
          <div className="absolute -bottom-6 -right-2 hidden w-2/5 overflow-hidden border-4 border-obsidian sm:block lg:-right-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(
                hat === "caliper"
                  ? "/images/caliper-test.webp"
                  : "/images/consultation-desk.webp",
              )}
              alt={
                hat === "caliper"
                  ? "Caliper body composition testing"
                  : "Consultation at the desk"
              }
              width={800}
              height={600}
              loading="lazy"
              className="photo-grade aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <p className="index-label">03 / Coach Marc</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-5xl lg:text-6xl">
            Meet Coach{" "}
            <em className="font-serif font-medium italic normal-case tracking-normal">
              Marc St. Pierre
            </em>
          </h2>
          <p className="mt-5 max-w-prose text-base leading-relaxed text-bone/80">
            Founder of Goals Performance Centre and the creator of Metabolic
            Mastery. NMP Practitioner &amp; Certified Strength and Conditioning
            Specialist, based in Cambridge and serving Waterloo Region.
          </p>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-bone/70">
            His site names pro-athletes, menopausal women, parents and busy
            professionals among the people he coaches.
          </p>

          <div
            className="mt-8 inline-flex rounded-full bg-bone/10 p-1"
            role="tablist"
            aria-label="Marc's approach"
          >
            <button
              type="button"
              role="tab"
              aria-selected={hat === "caliper"}
              onClick={() => setHat("caliper")}
              className={`min-h-11 rounded-full px-4 text-sm ${
                hat === "caliper" ? "bg-burgundy text-bone" : "text-bone/70"
              }`}
            >
              Caliper Hat
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={hat === "coach"}
              onClick={() => setHat("coach")}
              className={`min-h-11 rounded-full px-4 text-sm ${
                hat === "coach" ? "bg-burgundy text-bone" : "text-bone/70"
              }`}
            >
              Coach Hat
            </button>
          </div>

          <p className="mt-5 max-w-prose text-base leading-relaxed text-bone/80">
            {hat === "caliper"
              ? "Marc describes wearing the Caliper Hat for clinical measurement — hormonal and metabolic profiles, precision body composition analysis, and assessment-led planning."
              : "Under the Coach Hat, he builds customized strength and conditioning with progress tracking and adjustments through Metabolic Mastery."}
          </p>

          <blockquote className="mt-8 border-l-2 border-burgundy pl-5">
            <p className="font-serif text-xl italic leading-snug text-bone sm:text-2xl">
              “No two people are the same and therefore, no program should be
              the same.”
            </p>
            <p className="mt-4 font-serif text-lg italic text-rose">
              “True health starts in the gut.”
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
