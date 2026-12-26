"use client";

interface StepperProps {
  steps: string[];
  current: number; // 1-based
  className?: string;
  tone?: "light" | "dark";
}

export function Stepper({
  steps,
  current,
  className = "",
  tone = "light",
}: StepperProps) {
  const light = tone === "light";

  return (
    <ol
      className={`flex items-center gap-1 sm:gap-2 ${className}`}
      aria-label="Booking progress"
    >
      {steps.map((label, i) => {
        const n = i + 1;
        const active = current === n;
        const done = current > n;
        return (
          <li key={label} className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
            <div
              className={`flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center rounded-full px-1 py-2 text-center transition ${
                active
                  ? "bg-burgundy text-bone"
                  : done
                    ? light
                      ? "bg-burgundy/15 text-burgundy"
                      : "bg-burgundy/30 text-rose"
                    : light
                      ? "bg-white text-stone ring-1 ring-stone/15"
                      : "bg-obsidian-raised text-bone/40 ring-1 ring-bone/10"
              }`}
              aria-current={active ? "step" : undefined}
            >
              <span className="text-[0.65rem] font-medium uppercase tracking-[0.12em]">
                {String(n).padStart(2, "0")}
              </span>
              <span className="mt-0.5 truncate text-[0.65rem] sm:text-xs">
                {label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
