"use client";

import { BOOKING_SERVICES, type ServiceId } from "@/lib/services";

interface ServiceStepProps {
  selectedId: ServiceId | null;
  onSelect: (id: ServiceId) => void;
  onNext: () => void;
}

export function ServiceStep({
  selectedId,
  onSelect,
  onNext,
}: ServiceStepProps) {
  return (
    <div>
      <h3 className="font-serif text-xl font-medium text-ink">
        Choose a service
      </h3>
      <p className="mt-1 text-sm text-ink/60">
        Select what you&apos;d like to book.
      </p>

      <fieldset className="mt-5 space-y-2.5">
        <legend className="sr-only">Service</legend>
        {BOOKING_SERVICES.map((service) => {
          const selected = selectedId === service.id;
          return (
            <label
              key={service.id}
              className={`flex min-h-11 cursor-pointer gap-3 rounded-sm border p-3.5 transition ${
                selected
                  ? "border-burgundy bg-burgundy/[0.04] ring-1 ring-burgundy"
                  : "border-mist bg-paper/40 hover:border-ink/20"
              }`}
            >
              <input
                type="radio"
                name="service"
                value={service.id}
                checked={selected}
                onChange={() => onSelect(service.id)}
                className="mt-1 h-4 w-4 shrink-0 accent-burgundy"
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="text-sm font-medium text-ink">
                    {service.name}
                  </span>
                  <span className="text-xs uppercase tracking-[0.12em] text-ink/45">
                    {service.durationLabel}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink/65">
                  {service.description}
                </span>
              </span>
            </label>
          );
        })}
      </fieldset>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          className="btn-primary"
          disabled={!selectedId}
          onClick={onNext}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
