"use client";

import {
  useCallback,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltedCard({
  children,
  className = "",
  maxTilt = 3.5,
}: TiltedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!fine || reduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;
      ref.current.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      ref.current.style.setProperty("--gx", `${px * 100}%`);
      ref.current.style.setProperty("--gy", `${py * 100}%`);
    },
    [fine, reduced, maxTilt],
  );

  const onLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={
        {
          "--gx": "50%",
          "--gy": "50%",
        } as CSSProperties
      }
    >
      {children}
      {fine && !reduced && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [.group:hover_&]:opacity-100"
          style={{
            background:
              "radial-gradient(circle at var(--gx) var(--gy), rgba(255,255,255,0.18), transparent 45%)",
          }}
          aria-hidden
        />
      )}
    </div>
  );
}
