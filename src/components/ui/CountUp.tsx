"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface CountUpProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  /** Accessible final label, e.g. "30+" */
  label: string;
}

export function CountUp({
  end,
  suffix = "",
  prefix = "",
  duration = 1.4,
  className = "",
  label,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;

    if (reduced) {
      el.textContent = `${prefix}${end.toLocaleString("en-CA")}${suffix}`;
      return;
    }

    const ctx = gsap.context(() => {
      const obj = { value: 0 };
      el.textContent = `${prefix}0${suffix}`;

      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            value: end,
            duration,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(obj.value).toLocaleString("en-CA")}${suffix}`;
            },
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [end, suffix, prefix, duration, reduced]);

  return (
    <span className={className} aria-label={label}>
      <span ref={ref} aria-hidden className="tabular-nums">
        {prefix}
        {end.toLocaleString("en-CA")}
        {suffix}
      </span>
    </span>
  );
}
