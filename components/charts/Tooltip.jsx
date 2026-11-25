"use client";

import { cn } from "@/lib/utils";

export function ChartTooltip({ active, payload, label, formatter, labelFormatter }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-ink/[0.1] bg-surface px-3 py-2 shadow-pop">
      {(labelFormatter ? labelFormatter(label) : label) && (
        <p className="mb-1 text-xs font-medium text-ink-secondary">
          {labelFormatter ? labelFormatter(label) : label}
        </p>
      )}
      <div className="space-y-0.5">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 rounded-[3px]"
              style={{ backgroundColor: entry.color || entry.payload?.fill }}
              aria-hidden
            />
            <span className="text-ink-secondary">{entry.name}:</span>
            <span className="font-semibold text-ink tabular">
              {formatter ? formatter(entry.value, entry) : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SoftCursor({ ...props }) {
  return <rect {...props} className={cn("fill-ink/[0.04]")} />;
}

export default ChartTooltip;
