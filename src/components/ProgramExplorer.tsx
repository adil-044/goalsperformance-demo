"use client";

import { useMemo, useState } from "react";
import { asset } from "@/lib/basePath";
import {
  EXPLORER_ITEMS,
  METABOLIC_TIER_CONTENT,
  getService,
  type ExplorerCategory,
  type MetabolicTier,
  type ServiceId,
} from "@/lib/services";
import { useBooking } from "@/context/BookingContext";
import { FlowingMenu } from "./ui/FlowingMenu";
import { PillNav } from "./ui/PillNav";
import { SpotlightCard } from "./ui/SpotlightCard";
import { Magnet } from "./ui/Magnet";

const FILTERS: { id: ExplorerCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "90-day", label: "90-day program" },
  { id: "assessment", label: "Assessment & training" },
  { id: "recovery", label: "Recovery" },
];

export function ProgramExplorer() {
  const { openDrawer } = useBooking();
  const [filter, setFilter] = useState<ExplorerCategory>("all");
  const [activeId, setActiveId] = useState(EXPLORER_ITEMS[0].id);
  const [metabolicTier, setMetabolicTier] = useState<MetabolicTier>("online");
  const [structuralOption, setStructuralOption] = useState<
    "screening" | "custom"
  >("screening");
  const [trainingDuration, setTrainingDuration] = useState<"40" | "60">("60");

  const filtered = useMemo(() => {
    if (filter === "all") return EXPLORER_ITEMS;
    return EXPLORER_ITEMS.filter((i) => i.category === filter);
  }, [filter]);

  const active =
    filtered.find((i) => i.id === activeId) ?? filtered[0] ?? EXPLORER_ITEMS[0];

  const resolveBooking = (): { serviceId: ServiceId; helper: string } => {
    if (active.kind === "metabolic") {
      const tier = METABOLIC_TIER_CONTENT[metabolicTier];
      return {
        serviceId: tier.serviceId,
        helper: `Books ${getService(tier.serviceId).name}`,
      };
    }
    if (active.kind === "structural") {
      const id =
        structuralOption === "custom" ? "custom-program" : "structural-balance";
      return {
        serviceId: id,
        helper: `Books ${getService(id).name}`,
      };
    }
    if (active.kind === "training") {
      const id = trainingDuration === "40" ? "training-40" : "training-60";
      return {
        serviceId: id,
        helper: `Books ${getService(id).name}`,
      };
    }
    if (active.kind === "gbc") {
      return {
        serviceId: "structural-balance",
        helper: "Start with a Structural Balance Screening · 1 hr",
      };
    }
    return {
      serviceId: "pemf",
      helper: `Books ${getService("pemf").name}`,
    };
  };

  const { serviceId, helper } = resolveBooking();
  const service = getService(serviceId);

  const onFilter = (id: string) => {
    const next = id as ExplorerCategory;
    setFilter(next);
    const list =
      next === "all"
        ? EXPLORER_ITEMS
        : EXPLORER_ITEMS.filter((i) => i.category === next);
    if (!list.some((i) => i.id === activeId) && list[0]) {
      setActiveId(list[0].id);
    }
  };

  const detailBody = () => {
    if (active.kind === "metabolic") {
      const tier = METABOLIC_TIER_CONTENT[metabolicTier];
      return (
        <>
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Metabolic Mastery tiers"
          >
            {(Object.keys(METABOLIC_TIER_CONTENT) as MetabolicTier[]).map(
              (key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={metabolicTier === key}
                  onClick={() => setMetabolicTier(key)}
                  className={`min-h-11 rounded-full px-3.5 text-sm ${
                    metabolicTier === key
                      ? "bg-burgundy text-bone"
                      : "bg-bone/10 text-bone/80 hover:bg-bone/15"
                  }`}
                >
                  {METABOLIC_TIER_CONTENT[key].label}
                </button>
              ),
            )}
          </div>
          <p className="mt-4 text-sm text-bone/70">
            {tier.durationLabel} · {tier.format}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-bone/85">
            {tier.included.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1 w-3 shrink-0 bg-burgundy" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          {tier.idealFor && (
            <p className="mt-4 text-sm text-bone/65">{tier.idealFor}</p>
          )}
        </>
      );
    }

    if (active.kind === "structural") {
      return (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={structuralOption === "screening"}
              onClick={() => setStructuralOption("screening")}
              className={`min-h-11 rounded-full px-3.5 text-sm ${
                structuralOption === "screening"
                  ? "bg-burgundy text-bone"
                  : "bg-bone/10 text-bone/80"
              }`}
            >
              Structural Balance Screening
            </button>
            <button
              type="button"
              aria-pressed={structuralOption === "custom"}
              onClick={() => setStructuralOption("custom")}
              className={`min-h-11 rounded-full px-3.5 text-sm ${
                structuralOption === "custom"
                  ? "bg-burgundy text-bone"
                  : "bg-bone/10 text-bone/80"
              }`}
            >
              Custom Program Design
            </button>
          </div>
          <p className="mt-4 text-sm text-bone/70">1 hr · Cambridge studio</p>
        </>
      );
    }

    if (active.kind === "training") {
      return (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {(["40", "60"] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={trainingDuration === d}
                onClick={() => setTrainingDuration(d)}
                className={`min-h-11 rounded-full px-3.5 text-sm ${
                  trainingDuration === d
                    ? "bg-burgundy text-bone"
                    : "bg-bone/10 text-bone/80"
                }`}
              >
                {d} min
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-bone/70">Cambridge studio</p>
        </>
      );
    }

    if (active.kind === "gbc") {
      return (
        <p className="mt-4 text-sm text-bone/70">
          GBC has no direct booking entry on the live list — start with a
          Structural Balance Screening.
        </p>
      );
    }

    return (
      <p className="mt-4 text-sm text-bone/70">20 min · Cambridge studio</p>
    );
  };

  return (
    <section id="programs" className="bg-bone text-ink section-pad">
      <div className="site-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-index text-burgundy">
              02 / Programs
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tight sm:text-5xl lg:text-6xl">
              Program &amp; session explorer
            </h2>
            <p className="mt-4 max-w-md text-base text-stone">
              Filter by focus, inspect what&apos;s included, and book the exact
              service in one step.
            </p>
          </div>
          <div className="lg:col-span-8 lg:pt-10">
            <PillNav
              items={FILTERS}
              activeId={filter}
              mode="filters"
              tone="light"
              onSelect={onFilter}
              className="max-w-full"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <FlowingMenu
              items={filtered.map((i) => ({
                id: i.id,
                index: i.index,
                title: i.title,
                image: i.image,
                imageAlt: i.imageAlt,
              }))}
              activeId={active.id}
              onSelect={setActiveId}
            />
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard className="group min-h-[28rem] bg-obsidian p-6 text-bone sm:p-8">
              <div
                role="tabpanel"
                id={`explorer-panel-${active.id}`}
                aria-labelledby={`explorer-tab-${active.id}`}
              >
                <p className="font-display text-sm tracking-index text-rose">
                  {active.index} / {active.title.toUpperCase()}
                </p>
                <h3 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-bone/80">
                  {active.summary}
                </p>

                {active.kind === "pemf" ? (
                  <div className="mt-6 flex aspect-[16/9] items-center justify-center bg-burgundy/20">
                    <p className="font-display text-4xl font-extrabold uppercase tracking-tight text-rose/80">
                      PEMF
                    </p>
                  </div>
                ) : active.image ? (
                  <div className="mt-6 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={asset(active.image)}
                      alt={active.imageAlt ?? ""}
                      width={1200}
                      height={800}
                      loading="lazy"
                      className={`photo-grade w-full ${
                        active.kind === "metabolic"
                          ? "mx-auto mt-2 max-h-28 w-auto object-contain"
                          : "aspect-[16/9] object-cover"
                      }`}
                    />
                  </div>
                ) : null}

                {detailBody()}

                <div className="mt-8">
                  <Magnet>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() =>
                        openDrawer({ serviceId, source: "service" })
                      }
                    >
                      Book this session
                    </button>
                  </Magnet>
                  <p className="mt-2 text-sm text-bone/65">{helper}</p>
                  <p className="text-xs text-bone/45">
                    {service.durationLabel} · {service.format}
                  </p>
                </div>
              </div>
            </SpotlightCard>

            {/* Mobile accordion fallback list for reachability */}
            <div className="mt-4 space-y-2 lg:hidden">
              {filtered.map((item) => (
                <button
                  key={`m-${item.id}`}
                  type="button"
                  aria-expanded={active.id === item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`flex min-h-12 w-full items-center justify-between rounded-sm px-3 text-left text-sm ${
                    active.id === item.id
                      ? "bg-burgundy text-bone"
                      : "bg-white text-ink ring-1 ring-stone/10"
                  }`}
                >
                  <span>
                    {item.index} {item.title}
                  </span>
                  <span aria-hidden>{active.id === item.id ? "–" : "+"}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
