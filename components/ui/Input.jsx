import { cn } from "@/lib/utils";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function Input({
  label,
  error,
  icon: Icon,
  hint,
  className,
  id,
  required,
  showPasswordToggle = false,
  size = "md",
  type,
  ...props
}) {
  const compact = size === "sm";
  const box = compact
    ? "h-8 text-[11px]"
    : "h-10 text-sm";
  const padX = Icon
    ? (compact ? "pl-8" : "pl-9")
    : (compact ? "px-2.5" : "px-3");
  const padRight = showPasswordToggle
    ? (compact ? "pr-8" : "pr-10")
    : (compact ? "pr-2.5" : "pr-3");
  const inputId = id || props.name;
  const describedBy = error
    ? `${inputId}-error`
    : hint
      ? `${inputId}-hint`
      : undefined;

  const [visible, setVisible] = useState(false);

  const toggleType = () => setVisible((prev) => !prev);
  const inputType = showPasswordToggle ? (visible ? "text" : "password") : type;

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-ink"
        >
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden
          />
        )}
        <input
          id={inputId}
          type={inputType}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            "block w-full rounded-xl border bg-surface text-ink placeholder:text-ink-muted/70",
            box,
            "transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30",
            padX,
            padRight,
            error ? "border-danger" : "border-ink/10 hover:border-ink/20 focus:border-primary",
            props.className
          )}
          {...props}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={toggleType}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted transition-colors hover:bg-ink/[0.06] hover:text-ink focus:outline-none focus:ring-1 focus:ring-primary/40"
          >
            {visible ? (
              <EyeOff className="h-4 w-4" aria-hidden />
            ) : (
              <Eye className="h-4 w-4" aria-hidden />
            )}
          </button>
        )}
      </div>
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="mt-1.5 text-xs text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export default Input;
