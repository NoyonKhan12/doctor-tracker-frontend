import { cn } from "@/lib/utils";

export function Select({
  label,
  id,
  options = [],
  className,
  wrapperClassName,
  size = "md",
  ...props
}) {
  const selectId = id || props.name;
  const height = size === "sm" ? "h-8 text-[11px] pl-2.5 pr-7" : "h-10 text-sm pl-3 pr-9";
  return (
    <div className={cn("w-full", wrapperClassName)}>
      {label && (
        <label htmlFor={selectId} className="mb-1.5 block text-sm font-medium text-ink">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          className={cn(
            "select-chevron block w-full rounded-xl border border-ink/10 bg-surface",
            height,
            "transition-colors hover:border-ink/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30",
            className
          )}
          {...props}
        >
          {options.map((opt) =>
            typeof opt === "string" ? (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ) : (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            )
          )}
        </select>
      </div>
    </div>
  );
}

export default Select;
