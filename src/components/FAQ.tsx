"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/services";
import { AnimatedContent } from "./ui/AnimatedContent";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="questions" className="bg-obsidian text-bone section-pad">
      <div className="site-wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="index-label">05 / Questions</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-5xl">
            Straight answers
          </h2>
        </div>
        <div className="lg:col-span-8">
          <AnimatedContent>
            <ul className="divide-y divide-bone/10 border-y border-bone/10">
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <li key={item.q}>
                    <h3>
                      <button
                        type="button"
                        className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
                        aria-expanded={isOpen}
                        onClick={() => setOpen(isOpen ? null : i)}
                      >
                        <span className="font-display text-xl font-bold uppercase tracking-wide sm:text-2xl">
                          {item.q}
                        </span>
                        <span
                          className="font-display text-2xl text-rose"
                          aria-hidden
                        >
                          {isOpen ? "–" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      className={`overflow-hidden transition-[grid-template-rows] ${
                        isOpen ? "grid grid-rows-[1fr]" : "grid grid-rows-[0fr]"
                      }`}
                    >
                      <div className="min-h-0">
                        <p className="pb-5 max-w-prose text-base leading-relaxed text-bone/75">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
