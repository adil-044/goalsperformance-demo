"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface AnimatedContentProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
  delay?: number;
  distance?: number;
}

export function AnimatedContent({
  children,
  className = "",
  direction = "up",
  delay = 0,
  distance = 36,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || reduced) return;

    const from: gsap.TweenVars = { opacity: 0, delay };
    if (direction === "up") from.y = distance;
    if (direction === "left") from.x = -distance;
    if (direction === "right") from.x = distance;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        ...from,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [direction, delay, distance, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
