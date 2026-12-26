"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "./Logo";
import { PillNav } from "./ui/PillNav";
import { useBooking } from "@/context/BookingContext";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

const NAV = [
  { id: "assessment", label: "Assessment", href: "#chapters" },
  { id: "programs", label: "Programs", href: "#programs" },
  { id: "marc", label: "Coach Marc", href: "#marc" },
  { id: "centre", label: "The Centre", href: "#centre" },
];

interface HeaderProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  activeSection: string;
}

export function Header({ menuOpen, setMenuOpen, activeSection }: HeaderProps) {
  const { openDrawer } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition ${
          scrolled
            ? "border-b border-bone/10 bg-obsidian/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="site-wrap flex h-[4.5rem] items-center justify-between gap-3">
          <Logo compact className="min-w-0" />

          <div className="hidden lg:block">
            <PillNav
              items={NAV}
              activeId={activeSection}
              mode="links"
              onSelect={(id) => {
                const item = NAV.find((n) => n.id === id);
                if (item) scrollTo(item.href);
              }}
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden rounded-full border border-bone/25 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-bone/80 xl:inline">
              Demo by Uptisement
            </span>
            <button
              type="button"
              className="btn-primary !min-h-11 whitespace-nowrap !px-3.5 text-sm sm:!px-5"
              onClick={() => openDrawer({ source: "generic" })}
            >
              Book a time
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-bone/20 text-bone lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen(true)}
            >
              <span className="sr-only">Open menu</span>
              <span aria-hidden className="flex flex-col gap-1.5">
                <span className="block h-px w-5 bg-bone" />
                <span className="block h-px w-5 bg-bone" />
                <span className="block h-px w-3 bg-bone" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id={menuId}
          className="fixed inset-0 z-[70] flex flex-col bg-obsidian lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex h-[4.5rem] items-center justify-between px-5">
            <Logo compact />
            <button
              ref={closeRef}
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-bone/20 text-bone"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center px-6 pb-16">
            {NAV.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className="border-b border-bone/10 py-5 text-left"
                onClick={() => scrollTo(item.href)}
              >
                <span className="font-display text-sm tracking-index text-rose">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block font-display text-4xl font-extrabold uppercase tracking-tight text-bone">
                  {item.label}
                </span>
              </button>
            ))}
            <button
              type="button"
              className="btn-primary mt-8 w-full"
              onClick={() => {
                setMenuOpen(false);
                openDrawer({ source: "generic" });
              }}
            >
              Book a time
            </button>
            <p className="mt-6 text-center text-xs uppercase tracking-index text-bone/50">
              Demo by Uptisement
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
