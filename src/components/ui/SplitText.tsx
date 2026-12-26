"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsap, ScrollTrigger, SplitText as GSAPSplitText } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface SplitTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  type?: "words" | "chars" | "lines";
  /** Animate on mount (hero) vs on scroll */
  trigger?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
  /** Italic serif phrase to emphasize — matched as substring */
  italicPhrase?: string;
}

export function SplitText({
  text,
  className = "",
  as: Tag = "h2",
  type = "words",
  trigger = "scroll",
  delay = 0,
  stagger = 0.06,
  italicPhrase,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || reduced) return;

    let split: InstanceType<typeof GSAPSplitText> | null = null;
    let cancelled = false;

    const run = async () => {
      try {
        await document.fonts.ready;
      } catch {
        /* ignore */
      }
      if (cancelled || !ref.current) return;

      split = new GSAPSplitText(ref.current, {
        type: type === "lines" ? "lines,words" : type,
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
      });

      const targets =
        type === "chars"
          ? split.chars
          : type === "lines"
            ? split.lines
            : split.words;

      // Mask lines for rise effect
      if (type === "words" || type === "lines") {
        (split.words ?? []).forEach((word) => {
          const parent = word.parentElement;
          if (parent && !parent.classList.contains("split-mask")) {
            // wrap each word's line group if needed
          }
        });
      }

      gsap.set(targets, { yPercent: 110, opacity: 0 });

      const tween = {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger,
        delay,
        ease: "power3.out",
      };

      if (trigger === "mount") {
        gsap.to(targets, tween);
      } else {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.to(targets, tween),
        });
      }
    };

    void run();

    return () => {
      cancelled = true;
      split?.revert();
    };
  }, [text, type, trigger, delay, stagger, reduced]);

  // Render with optional italic phrase
  let content: ReactNode = text;
  if (italicPhrase && text.includes(italicPhrase)) {
    const [before, after] = text.split(italicPhrase);
    content = (
      <>
        {before}
        <em className="font-serif font-medium italic normal-case tracking-normal">
          {italicPhrase}
        </em>
        {after}
      </>
    );
  }

  return (
    <Tag ref={ref as never} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="block overflow-hidden">
        {content}
      </span>
    </Tag>
  );
}
