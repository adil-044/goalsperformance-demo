"use client";

interface LogoProps {
  className?: string;
  compact?: boolean;
}

/** Typographic wordmark — intentional on dark backgrounds (no white box). */
export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-2.5 text-bone no-underline ${className}`}
      aria-label="Goals Performance Centre"
    >
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-[3px] bg-burgundy font-display font-extrabold leading-none text-bone ${
          compact ? "h-9 w-9 text-xl" : "h-10 w-10 text-2xl"
        }`}
        aria-hidden
      >
        G
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-serif text-[1.05rem] font-medium tracking-[0.04em] sm:text-lg">
          <span className="text-bone">OALS</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-bone/75 sm:text-[0.62rem]">
            Performance Centre
          </span>
        )}
      </span>
    </a>
  );
}
