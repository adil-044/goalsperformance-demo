"use client";

import { useEffect, useState } from "react";
import { useBooking } from "@/context/BookingContext";

/**
 * Sticky mobile CTA — hidden while hero CTA, #book, footer CTA,
 * drawer, or mobile menu are in view / open.
 */
export function StickyBookBar({ menuOpen }: { menuOpen: boolean }) {
  const { openDrawer, drawerOpen } = useBooking();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-book-cta");
    const book = document.getElementById("book");
    const footerCta = document.getElementById("footer-book-cta");

    const visible = new Map<Element, boolean>();

    const update = () => {
      if (drawerOpen || menuOpen) {
        setShow(false);
        return;
      }
      const anyBlocking = [...visible.values()].some(Boolean);
      // Show only after scrolling past hero — i.e. hero CTA not visible
      // and book/footer not visible
      const heroVisible = heroCta ? Boolean(visible.get(heroCta)) : false;
      const bookVisible = book ? Boolean(visible.get(book)) : false;
      const footerVisible = footerCta ? Boolean(visible.get(footerCta)) : false;
      setShow(!heroVisible && !bookVisible && !footerVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target, entry.isIntersecting);
        }
        update();
      },
      { threshold: 0.2 },
    );

    [heroCta, book, footerCta].forEach((el) => {
      if (el) {
        visible.set(el, false);
        observer.observe(el);
      }
    });

    update();
    return () => observer.disconnect();
  }, [drawerOpen, menuOpen]);

  useEffect(() => {
    if (show) document.body.classList.add("has-sticky-bar");
    else document.body.classList.remove("has-sticky-bar");
    return () => document.body.classList.remove("has-sticky-bar");
  }, [show]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-bone/10 bg-obsidian/95 px-4 py-3 backdrop-blur md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <button
        type="button"
        className="btn-primary w-full whitespace-nowrap"
        onClick={() => openDrawer({ source: "generic" })}
      >
        Book a time
      </button>
    </div>
  );
}
