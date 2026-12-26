"use client";

import { useState } from "react";
import { GOAL_CHIPS, type GoalChip } from "@/lib/services";

interface DetailsStepProps {
  idPrefix: string;
  name: string;
  goal: GoalChip | null;
  notes: string;
  onChange: (patch: {
    name?: string;
    goal?: GoalChip | null;
    notes?: string;
  }) => void;
  onBack: () => void;
  onNext: () => void;
}

export function DetailsStep({
  idPrefix,
  name,
  goal,
  notes,
  onChange,
  onBack,
  onNext,
}: DetailsStepProps) {
  const [errors, setErrors] = useState<{ name?: string; goal?: string }>({});

  const validate = () => {
    const next: { name?: string; goal?: string } = {};
    const trimmed = name.trim();
    if (trimmed.length < 2 || trimmed.length > 80) {
      next.name = "Enter a name between 2 and 80 characters.";
    }
    if (!goal) {
      next.goal = "Select a main goal.";
    }
    setErrors(next);
    if (next.name) {
      document.getElementById(`${idPrefix}-name`)?.focus();
    } else if (next.goal) {
      document.getElementById(`${idPrefix}-goal-0`)?.focus();
    }
    return Object.keys(next).length === 0;
  };

  return (
    <div>
      <p className="mb-4 text-sm text-stone">
        Saved only in this browser for the demo.
      </p>

      <div>
        <label className="field-label" htmlFor={`${idPrefix}-name`}>
          Name
        </label>
        <input
          id={`${idPrefix}-name`}
          className="field-input"
          value={name}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={
            errors.name ? `${idPrefix}-name-error` : undefined
          }
          onChange={(e) => {
            onChange({ name: e.target.value });
            if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
          }}
          onBlur={() => {
            const trimmed = name.trim();
            if (trimmed.length > 0 && (trimmed.length < 2 || trimmed.length > 80)) {
              setErrors((er) => ({
                ...er,
                name: "Enter a name between 2 and 80 characters.",
              }));
            }
          }}
        />
        {errors.name && (
          <p id={`${idPrefix}-name-error`} className="field-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <fieldset className="mt-5">
        <legend className="field-label">Main goal</legend>
        <div className="flex flex-wrap gap-2">
          {GOAL_CHIPS.map((chip, i) => {
            const selected = goal === chip;
            return (
              <button
                key={chip}
                id={`${idPrefix}-goal-${i}`}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  onChange({ goal: chip });
                  if (errors.goal) setErrors((er) => ({ ...er, goal: undefined }));
                }}
                className={`min-h-11 rounded-full px-3.5 text-sm transition ${
                  selected
                    ? "bg-burgundy text-bone"
                    : "bg-white text-ink ring-1 ring-stone/15 hover:ring-burgundy/40"
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
        {errors.goal && (
          <p id={`${idPrefix}-goal-error`} className="field-error" role="alert">
            {errors.goal}
          </p>
        )}
      </fieldset>

      <div className="mt-5">
        <label className="field-label" htmlFor={`${idPrefix}-notes`}>
          Notes <span className="font-normal text-stone">(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          className="field-input min-h-[6rem] resize-y"
          maxLength={500}
          value={notes}
          aria-describedby={`${idPrefix}-notes-help ${idPrefix}-notes-count`}
          onChange={(e) => onChange({ notes: e.target.value.slice(0, 500) })}
        />
        <div className="mt-1.5 flex flex-wrap items-start justify-between gap-2">
          <p id={`${idPrefix}-notes-help`} className="text-xs text-stone">
            Please don’t include sensitive medical information.
          </p>
          <p id={`${idPrefix}-notes-count`} className="text-xs tabular-nums text-stone">
            {notes.length}/500
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-between gap-3">
        <button type="button" className="btn-secondary text-ink" onClick={onBack}>
          Back
        </button>
        <button
          type="button"
          className="btn-on-bone"
          onClick={() => {
            if (validate()) onNext();
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
