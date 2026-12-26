"use client";

import { asset } from "@/lib/basePath";
import { useBooking } from "@/context/BookingContext";
import { Magnet } from "./ui/Magnet";

export function Visit() {
  const { openDrawer } = useBooking();

  return (
    <section className="relative isolate overflow-hidden bg-burgundy text-bone">
      <div className="absolute inset-0 -z-10 opacity-35">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/facility-banner.webp")}
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-burgundy/80" aria-hidden />

      <div className="site-wrap section-pad grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-index text-rose">
            Visit
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-5xl lg:text-6xl">
            Cambridge, ON
            <br />
            <em className="font-serif font-medium italic normal-case tracking-normal">
              (Hespeler)
            </em>
          </h2>
          <p className="mt-5 max-w-md text-base text-bone/85">
            Serving Waterloo Region. 231 Shearson Cres, Cambridge, ON N1T 1J5.
          </p>
          <p className="mt-3 text-sm text-bone/75">
            Mon–Thu 6 a.m.–5 p.m. · Sun closed
          </p>
        </div>
        <div className="lg:col-span-5 lg:text-right">
          <Magnet className="lg:inline-flex">
            <button
              id="footer-book-cta"
              type="button"
              className="btn-primary !bg-obsidian hover:!bg-obsidian-raised"
              onClick={() => openDrawer({ source: "generic" })}
            >
              Book a time
            </button>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
