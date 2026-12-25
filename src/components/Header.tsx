"use client";

import { asset } from "@/lib/basePath";

interface HeaderProps {
  onBook: () => void;
}

export function Header({ onBook }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-mist/80 bg-paper/90 backdrop-blur-md">
      <div className="site-wrap flex h-14 items-center justify-between gap-3 px-5 sm:h-16 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="flex min-w-0 shrink items-center gap-2.5"
          aria-label="Goals Performance Centre home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/logo-gpc.png")}
            alt="Goals Performance Centre"
            width={121}
            height={58}
            className="h-8 w-auto sm:h-9"
          />
        </a>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden rounded-full border border-mist bg-white px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-ink/60 sm:inline">
            Demo by Uptisement
          </span>
          <span className="rounded-full border border-mist bg-white px-2 py-1 text-[0.6rem] font-medium uppercase tracking-[0.12em] text-ink/60 sm:hidden">
            Demo
          </span>
          <button
            type="button"
            onClick={onBook}
            className="btn-primary whitespace-nowrap px-3.5 py-2 text-xs sm:px-5 sm:text-sm"
          >
            Book a time
          </button>
        </div>
      </div>
    </header>
  );
}
