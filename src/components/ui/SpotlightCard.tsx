"use client";

import {
  useCallback,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function SpotlightCard({
  children,
  className = "",
  style,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!fine || reduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ref.current.style.setProperty("--x", `${x}px`);
      ref.current.style.setProperty("--y", `${y}px`);
    },
    [fine, reduced],
  );

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`spotlight-card relative overflow-hidden rounded-sm ${className}`}
      style={
        {
          "--x": "50%",
          "--y": "50%",
          ...style,
        } as CSSProperties
      }
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [.spotlight-card:hover_&]:opacity-100"
        aria-hidden
        style={{
          background:
            "radial-gradient(420px circle at var(--x) var(--y), rgba(232,180,181,0.16), transparent 55%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-sm opacity-0 transition-opacity duration-300 [.spotlight-card:hover_&]:opacity-100"
        aria-hidden
        style={{
          background:
            "radial-gradient(280px circle at var(--x) var(--y), rgba(176,30,34,0.35), transparent 50%)",
          maskImage:
            "linear-gradient(#000, #000), linear-gradient(#000, #000)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
          WebkitMaskImage:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        }}
      />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
