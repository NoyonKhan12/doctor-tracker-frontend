"use client";

import { Search, X, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "./Button";
import Input from "./Input";

export function FilterField({ label, className, children }) {
  return (
    <div className={cn("w-full", className)}>
      <label className="mb-0.5 block text-[9px] font-medium uppercase tracking-wider text-ink-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

export function DateRangeField({ label, from, to, onFromChange, onToChange, className }) {
  return (
    <FilterField label={label} className={cn("md:col-span-2 xl:col-span-1", className)}>
      <div className="flex items-center gap-1.5">
        <Input
          name="from"
          type="date"
          size="sm"
          aria-label={`${label} — start`}
          value={from}
          onChange={onFromChange}
          className="min-w-0 flex-1"
        />
        <span className="shrink-0 text-xs text-ink-muted" aria-hidden>
          –
        </span>
        <Input
          name="to"
          type="date"
          size="sm"
          aria-label={`${label} — end`}
          value={to}
          onChange={onToChange}
          className="min-w-0 flex-1"
        />
      </div>
    </FilterField>
  );
}

export function FilterBar({
  search,
  onSearchChange,
  searchPlaceholder = "Search…",
  children,
  onReset,
  activeCount = 0,
  activeFilters = [],
}) {
  return (
    <section aria-label="Filters" className="card overflow-hidden">
      <div className="px-2 py-1.5 border-b border-ink/[0.06] bg-ink/[0.03]">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-ink-muted"
            aria-hidden
          />
          <input
            name="filter-search"
            aria-label="Search"
            placeholder={searchPlaceholder}
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="block h-8 w-full rounded-lg border border-ink/10 bg-surface pl-8 pr-6 text-[11px] text-ink placeholder:text-[10px] placeholder:text-ink-muted/70 transition-colors hover:border-ink/20 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/40"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onSearchChange("")}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
            >
              <X className="h-3 w-3" aria-hidden />
            </button>
          )}
        </div>
      </div>

      {activeFilters.length > 0 && (
        <div className="px-2 py-1.5 border-b border-ink/[0.06] overflow-x-auto">
          <div className="flex flex-wrap gap-1 min-w-max">
            {activeFilters.map(({ label, value, onRemove }) => (
              <button
                key={label + value}
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-surface px-2 py-1 text-[10px] font-medium text-ink-secondary transition-colors hover:bg-ink/[0.05] hover:text-ink focus:outline-none focus:ring-1 focus:ring-primary/40"
              >
                <span className="truncate max-w-[100px]">{label}</span>
                <span className="text-ink-muted">{value}</span>
                <X className="h-2.5 w-2.5 shrink-0" aria-hidden />
              </button>
            ))}
            <Button variant="ghost" size="sm" onClick={onReset}>
              <RefreshCw className="h-2.5 w-2.5" aria-hidden /> Clear all
            </Button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-1.5 gap-y-2 p-1.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {children}
      </div>

      {activeCount > 0 && activeFilters.length === 0 && (
        <div className="px-3 py-2 border-t border-ink/[0.06] bg-ink/[0.03] flex justify-end">
          <Button variant="ghost" size="sm" onClick={onReset}>
            <X className="h-3 w-3" aria-hidden />
            Reset all ({activeCount})
          </Button>
        </div>
      )}
    </section>
  );
}

export default FilterBar;
