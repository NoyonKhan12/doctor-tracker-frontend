"use client";

import { cn } from "@/lib/utils";

export function PasswordStrength({ value }) {
  if (!value) return null;

  let score = 0;
  if (value.length >= 8) score += 1;
  if (value.length >= 12) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  score = Math.min(score, 4);

  const STRENGTH_LABEL = ["Weak", "Weak", "Fair", "Good", "Strong"];
  const STRENGTH_TONE = [
    "bg-danger",
    "bg-danger",
    "bg-[#eda100]",
    "bg-[#1baf7a]",
    "bg-success",
  ];

  return (
    <div className="mt-2 flex items-center gap-2" aria-live="polite">
      <div className="flex flex-1 gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full ${
              i < score ? STRENGTH_TONE[score] : "bg-ink/[0.1]"
            }`}
          />
        ))}
      </div>
      <span className={`text-[11px] font-medium ${STRENGTH_TONE[score]}`}>
        {STRENGTH_LABEL[score]}
      </span>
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

export default PasswordStrength;
