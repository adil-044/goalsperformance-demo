"use client";

import { useEffect, useState } from "react";
import { BookingProvider } from "@/context/BookingContext";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { StatStrip } from "./StatStrip";
import { ChapterSequence } from "./ChapterSequence";
import { ProgramExplorer } from "./ProgramExplorer";
import { MeetMarc } from "./MeetMarc";
import { Gallery } from "./Gallery";
import { BookingSection } from "./BookingSection";
import { FAQ } from "./FAQ";
import { Visit } from "./Visit";
import { Footer } from "./Footer";
import { StickyBookBar } from "./StickyBookBar";
import { BookingDrawer } from "./booking/BookingDrawer";
import { BookingBanner } from "./booking/BookingBanner";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";

const SECTION_IDS = [
  { id: "assessment", el: "chapters" },
  { id: "programs", el: "programs" },
  { id: "marc", el: "marc" },
  { id: "centre", el: "centre" },
] as const;

export function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("assessment");

  useEffect(() => {
    registerGsap();
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach(({ id, el }) => {
      const node = document.getElementById(el);
      if (!node) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0 },
      );
      obs.observe(node);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <BookingProvider>
      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        activeSection={activeSection}
      />
      <main id="main">
        <Hero />
        <div className="site-wrap -mt-2 pb-2 pt-6">
          <BookingBanner />
        </div>
        <StatStrip />
        <ChapterSequence />
        <ProgramExplorer />
        <MeetMarc />
        <Gallery />
        <BookingSection />
        <FAQ />
        <Visit />
      </main>
      <Footer />
      <StickyBookBar menuOpen={menuOpen} />
      <BookingDrawer />
    </BookingProvider>
  );
}
