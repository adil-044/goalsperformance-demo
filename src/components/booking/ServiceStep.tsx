"use client";

import { BOOKING_SERVICES, type ServiceId } from "@/lib/services";

interface ServiceStepProps {
  idPrefix: string;
  selectedId: ServiceId | null;
  error: boolean;
  onSelect: (id: ServiceId) => void;
  onNext: () => void;
}

export function ServiceStep({
  idPrefix,
  selectedId,
  error,
  onSelect,
  onNext,
}: ServiceStepProps) {
  return (
    <div>
      <fieldset>
        <legend className="sr-only">Choose a service</legend>
        <ul className="flex flex-col gap-2">
          {BOOKING_SERVICES.map((service) => {
            const selected = selectedId === service.id;
            const inputId = `${idPrefix}-service-${service.id}`;
            return (
              <li key={service.id}>
                <label
                  htmlFor={inputId}
                  className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-sm border px-3 py-3 transition ${
                    selected
                      ? "border-burgundy bg-burgundy/5 ring-1 ring-burgundy"
                      : "border-stone/15 bg-white hover:border-stone/30"
                  }`}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name={`${idPrefix}-service`}
                    checked={selected}
                    onChange={() => onSelect(service.id)}
                    className="mt-1 h-4 w-4 accent-burgundy"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-ink">
                      {service.name}
                    </span>
                    <span className="mt-1 flex flex-wrap gap-2 text-xs text-stone">
                      <span className="rounded-full bg-obsidian/5 px-2 py-0.5">
                        {service.durationLabel}
                      </span>
                      <span className="rounded-full bg-obsidian/5 px-2 py-0.5">
                        {service.format}
                      </span>
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      {error && (
        <p id={`${idPrefix}-service-error`} className="field-error" role="alert">
          Select a service to continue.
        </p>
      )}
      <div className="mt-6 flex justify-end">
        <button type="button" className="btn-on-bone" onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  );
}
