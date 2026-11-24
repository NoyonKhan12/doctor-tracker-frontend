"use client";

import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

const RULES = [
  { id: "length", label: "At least 8 characters", test: (v) => v.length >= 8 },
  {
    id: "mixedCase",
    label: "Uppercase and lowercase letters",
    test: (v) => /[A-Z]/.test(v) && /[a-z]/.test(v),
  },
  { id: "digit", label: "A number", test: (v) => /\d/.test(v) },
  { id: "symbol", label: "A special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export function PasswordChecklist({ value }) {
  if (!value) return null;

  return (
    <div className="mt-2 space-y-1.5">
      {RULES.map(({ id, label, test }) => {
        const met = test(value);
        return (
          <div
            key={id}
            className="flex items-center gap-2"
          >
            {met ? (
              <Check className="h-3.5 w-3.5 text-success" aria-hidden />
            ) : (
              <Circle className="h-3.5 w-3.5 text-ink-muted" aria-hidden />
            )}
            <span
              className={cn(
                "text-[11px] leading-none",
                met ? "text-success" : "text-ink-muted"
              )}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function PasswordPolicy() {
  return (
    <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
      At least 8 characters — stronger if it mixes upper/lower case, numbers
      and symbols.
    </p>
  );
}

export default PasswordChecklist;
