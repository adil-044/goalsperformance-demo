"use client";

import type { KeyboardEvent } from "react";
import { asset } from "@/lib/basePath";

export interface FlowingMenuItem {
  id: string;
  index: string;
  title: string;
  image?: string;
  imageAlt?: string;
}

interface FlowingMenuProps {
  items: FlowingMenuItem[];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function FlowingMenu({
  items,
  activeId,
  onSelect,
  className = "",
}: FlowingMenuProps) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = items.findIndex((i) => i.id === activeId);
    if (idx < 0) return;
    let next = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % items.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (idx - 1 + items.length) % items.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = items.length - 1;
    } else {
      return;
    }
    onSelect(items[next].id);
  };

  return (
    <div
      role="tablist"
      aria-orientation="vertical"
      className={`flex flex-col ${className}`}
      onKeyDown={onKeyDown}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            id={`explorer-tab-${item.id}`}
            aria-controls={`explorer-panel-${item.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelect(item.id)}
            className={`group relative flex min-h-14 items-center overflow-hidden border-b border-obsidian/10 px-3 py-4 text-left transition ${
              active ? "bg-burgundy text-bone" : "bg-transparent text-ink hover:bg-obsidian/[0.04]"
            }`}
          >
            {item.image && (
              <span
                className={`pointer-events-none absolute inset-y-0 right-0 w-2/5 overflow-hidden opacity-0 transition duration-300 ${
                  active ? "opacity-30" : "group-hover:opacity-20"
                }`}
                aria-hidden
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(item.image)}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </span>
            )}
            <span className="relative z-[1] mr-4 font-display text-lg tabular-nums tracking-wide opacity-60">
              {item.index}
            </span>
            <span className="relative z-[1] font-display text-xl font-bold uppercase tracking-wide sm:text-2xl">
              {item.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}
