"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export interface PillNavItem {
  id: string;
  label: string;
  href?: string;
}

interface PillNavProps {
  items: PillNavItem[];
  activeId: string;
  onSelect?: (id: string) => void;
  className?: string;
  /** Use buttons instead of links */
  mode?: "links" | "tabs" | "filters";
  tone?: "dark" | "light";
}

export function PillNav({
  items,
  activeId,
  onSelect,
  className = "",
  mode = "links",
  tone = "dark",
}: PillNavProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  const update = useCallback(() => {
    const root = listRef.current;
    if (!root) return;
    const active = root.querySelector<HTMLElement>(`[data-pill-id="${activeId}"]`);
    if (!active) {
      setIndicator((s) => ({ ...s, opacity: 0 }));
      return;
    }
    setIndicator({
      left: active.offsetLeft,
      width: active.offsetWidth,
      opacity: 1,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    update();
  }, [update, items]);

  useEffect(() => {
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const isDark = tone === "dark";

  return (
    <div
      ref={listRef}
      role={mode === "tabs" || mode === "filters" ? "tablist" : undefined}
      className={`relative inline-flex flex-wrap items-center gap-1 rounded-full p-1 ${
        isDark ? "bg-bone/10" : "bg-obsidian/5"
      } ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-1 h-[calc(100%-0.5rem)] rounded-full bg-burgundy transition-all duration-300 ease-out"
        style={{
          left: indicator.left,
          width: indicator.width,
          opacity: indicator.opacity,
        }}
      />
      {items.map((item) => {
        const active = item.id === activeId;
        const shared = `relative z-[1] whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition sm:text-sm ${
          active
            ? "text-bone"
            : isDark
              ? "text-bone/70 hover:text-bone"
              : "text-ink/65 hover:text-ink"
        }`;

        if (mode === "links" && item.href) {
          return (
            <a
              key={item.id}
              data-pill-id={item.id}
              href={item.href}
              className={shared}
              aria-current={active ? "true" : undefined}
              onClick={(e) => {
                if (onSelect) {
                  e.preventDefault();
                  onSelect(item.id);
                }
              }}
            >
              {item.label}
            </a>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            data-pill-id={item.id}
            role={mode === "tabs" || mode === "filters" ? "tab" : undefined}
            aria-selected={mode !== "links" ? active : undefined}
            className={`min-h-11 ${shared}`}
            onClick={() => onSelect?.(item.id)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
