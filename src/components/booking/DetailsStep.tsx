"use client";

import { useState } from "react";
import {
  GOAL_CHIPS,
  type ContactMethod,
  type GoalChip,
} from "@/lib/services";
import type { BookingState } from "./BookingFlow";

interface DetailsStepProps {
  name: string;
  goal: GoalChip | null;
  contactMethod: ContactMethod | null;
  contactValue: string;
  onChange: (patch: Partial<BookingState>) => void;
  onBack: () => void;
  onNext: () => void;
}

export function DetailsStep({
  name,
  goal,
  contactMethod,
  contactValue,
  onChange,
  onBack,
  onNext,
}: DetailsStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!goal) next.goal = "Please choose a main goal.";
    if (!contactMethod) next.contactMethod = "Please choose a contact method.";
    if (!contactValue.trim()) {
      next.contactValue =
        contactMethod === "instagram"
          ? "Please enter your Instagram handle."
          : contactMethod === "email"
            ? "Please enter your email."
            : "Please enter your preferred contact.";
    } else if (
      contactMethod === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue.trim())
    ) {
      next.contactValue = "Please enter a valid email address.";
    } else if (
      contactMethod === "instagram" &&
      !/^@?[A-Za-z0-9._]{2,30}$/.test(contactValue.trim())
    ) {
      next.contactValue = "Please enter a valid Instagram handle.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  return (
    <div>
      <h3 className="font-serif text-xl font-medium text-ink">Your details</h3>
      <p className="mt-1 text-sm text-ink/60">
        We&apos;ll use these only in this browser preview — nothing is saved.
      </p>

      <div className="mt-5 space-y-5">
        <div>
          <label htmlFor="booking-name" className="field-label">
            Name <span className="text-burgundy">*</span>
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            className="field-input"
            value={name}
            onChange={(e) => onChange({ name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="field-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <p id="goal-label" className="field-label">
            Main goal <span className="text-burgundy">*</span>
          </p>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-labelledby="goal-label"
          >
            {GOAL_CHIPS.map((chip) => {
              const selected = goal === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onChange({ goal: chip })}
                  className={`min-h-11 rounded-sm px-3.5 text-sm transition ${
                    selected
                      ? "bg-burgundy text-white"
                      : "bg-paper text-ink ring-1 ring-mist hover:ring-burgundy/40"
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
          {errors.goal && (
            <p className="field-error" role="alert">
              {errors.goal}
            </p>
          )}
        </div>

        <div>
          <p id="contact-method-label" className="field-label">
            Preferred contact <span className="text-burgundy">*</span>
          </p>
          <div
            className="grid grid-cols-2 gap-2"
            role="group"
            aria-labelledby="contact-method-label"
          >
            {(
              [
                { id: "instagram", label: "Instagram DM" },
                { id: "email", label: "Email" },
              ] as const
            ).map((method) => {
              const selected = contactMethod === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    onChange({
                      contactMethod: method.id,
                      contactValue: "",
                    })
                  }
                  className={`min-h-11 rounded-sm px-3 text-sm transition ${
                    selected
                      ? "bg-burgundy text-white"
                      : "bg-paper text-ink ring-1 ring-mist hover:ring-burgundy/40"
                  }`}
                >
                  {method.label}
                </button>
              );
            })}
          </div>
          {errors.contactMethod && (
            <p className="field-error" role="alert">
              {errors.contactMethod}
            </p>
          )}
        </div>

        {contactMethod && (
          <div>
            <label htmlFor="booking-contact" className="field-label">
              {contactMethod === "instagram"
                ? "Instagram handle"
                : "Email address"}{" "}
              <span className="text-burgundy">*</span>
            </label>
            <input
              id="booking-contact"
              name="contact"
              type={contactMethod === "email" ? "email" : "text"}
              autoComplete={contactMethod === "email" ? "email" : "off"}
              placeholder={
                contactMethod === "instagram" ? "@yourhandle" : "you@example.com"
              }
              className="field-input"
              value={contactValue}
              onChange={(e) => onChange({ contactValue: e.target.value })}
              aria-invalid={Boolean(errors.contactValue)}
              aria-describedby={
                errors.contactValue ? "contact-error" : undefined
              }
            />
            {errors.contactValue && (
              <p id="contact-error" className="field-error" role="alert">
                {errors.contactValue}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="btn-ghost" onClick={onBack}>
          ← Back
        </button>
        <button
          type="button"
          className="btn-primary"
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
