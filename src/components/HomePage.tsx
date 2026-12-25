"use client";

import { useCallback, useEffect, useState } from "react";
import type { ServiceId } from "@/lib/services";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { Programs } from "./Programs";
import { MeetMarc } from "./MeetMarc";
import { Facility } from "./Facility";
import { BookingFlow } from "./booking/BookingFlow";
import { Visit } from "./Visit";
import { Footer } from "./Footer";
import { StickyBookBar } from "./StickyBookBar";

export function HomePage() {
  const [preselected, setPreselected] = useState<ServiceId | null>(null);
  const [bookingInView, setBookingInView] = useState(false);

  const scrollToBook = useCallback(() => {
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const bookService = useCallback((serviceId: ServiceId) => {
    setPreselected(serviceId);
    // Allow state to settle then scroll
    requestAnimationFrame(() => {
      const el = document.getElementById("book");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  useEffect(() => {
    document.body.classList.add("has-sticky-bar");
    return () => document.body.classList.remove("has-sticky-bar");
  }, []);

  useEffect(() => {
    const el = document.getElementById("book");
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setBookingInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header onBook={scrollToBook} />
      <main>
        <Hero onBook={scrollToBook} />
        <HowItWorks />
        <Programs onBookService={bookService} />
        <MeetMarc />
        <Facility />
        <BookingFlow
          preselectedServiceId={preselected}
          onPreselectConsumed={() => setPreselected(null)}
        />
        <Visit />
      </main>
      <Footer />
      <StickyBookBar visible={!bookingInView} onBook={scrollToBook} />
    </>
  );
}
