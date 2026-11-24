import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary-hover text-white shadow-sm hover:brightness-110 active:brightness-110 disabled:bg-primary-hover/50",
  secondary:
    "border border-ink/10 bg-surface text-ink-secondary hover:bg-plane hover:text-ink disabled:text-ink-muted",
  ghost: "text-ink-secondary hover:bg-ink/[0.05] hover:text-ink",
  danger: "bg-danger text-white shadow-sm hover:bg-danger/90 disabled:bg-danger/50",
  "danger-ghost":
    "text-danger hover:bg-danger-soft disabled:opacity-50",
};

const sizes = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-11 px-5 text-sm gap-2",
  icon: "h-9 w-9",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className,
  type = "button",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        "disabled:pointer-events-none disabled:opacity-60",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export default Button;
