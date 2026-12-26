"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
  type HTMLAttributes,
} from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface MagnetProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnet({
  children,
  strength = 7,
  className = "",
  ...rest
}: MagnetProps) {
  const root = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    registerGsap();
  }, []);

  const reset = useCallback(() => {
    if (!root.current) return;
    gsap.to(root.current, { x: 0, y: 0, duration: 0.45, ease: "power3.out" });
  }, []);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!fine || reduced || !root.current) return;
      const rect = root.current.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      const max = strength;
      gsap.to(root.current, {
        x: Math.max(-max, Math.min(max, x * 0.25)),
        y: Math.max(-max, Math.min(max, y * 0.25)),
        duration: 0.35,
        ease: "power2.out",
      });
    },
    [fine, reduced, strength],
  );

  if (!fine || reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={root}
      className={`inline-flex will-change-transform ${className}`}
      onMouseMove={onMove}
      onMouseLeave={reset}
      {...rest}
    >
      {children}
    </div>
  );
}
