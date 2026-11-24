import { cn } from "@/lib/utils";

export function StatCard({ label, value, sub, icon: Icon, iconTone = "text-primary bg-primary-softer", className, style }) {
  return (
    <div
      style={style}
      className={cn(
        "card group p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-pop",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-ink-secondary">{label}</p>
        {Icon && (
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
              iconTone
            )}
          >
            <Icon className="h-4.5 w-4.5" aria-hidden />
          </div>
        )}
      </div>
      <p className="mt-2 text-[2rem] font-semibold leading-none tracking-tight text-ink">
        {value}
      </p>
      {sub && <p className="mt-2 text-xs text-ink-muted">{sub}</p>}
    </div>
  );
}

export default StatCard;
