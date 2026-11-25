"use client";

import { useState } from "react";
import { Table2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";

export function ChartCard({ title, subtitle, icon: Icon, loading, error, empty, table, className, children, footer }) {
  const [showTable, setShowTable] = useState(false);

  const hasTwin = Boolean(table);

  return (
    <section className={cn("card flex flex-col p-5", className)} aria-label={title}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {Icon && (
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-softer">
              <Icon className="h-4 w-4 text-primary" aria-hidden />
            </div>
          )}
          <div>
            <h3 className="text-sm font-semibold text-ink">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-ink-muted">{subtitle}</p>}
          </div>
        </div>
        {hasTwin && !loading && !error && (
          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            aria-pressed={showTable}
            aria-label={showTable ? "Show chart" : "Show data table"}
            title={showTable ? "Show chart" : "Show data table"}
            className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-ink/[0.05] hover:text-ink"
          >
            {showTable ? <X className="h-4 w-4" aria-hidden /> : <Table2 className="h-4 w-4" aria-hidden />}
          </button>
        )}
      </div>

      {loading ? (
        <Skeleton className="h-[220px] w-full" />
      ) : error ? (
        <EmptyState title="Couldn't load this chart" description={error} className="py-10" />
      ) : empty ? (
        <EmptyState title="No data yet" description={empty} className="py-10" />
      ) : showTable && table ? (
        <div className="overflow-hidden rounded-xl border border-ink/[0.08]">
          {table}
        </div>
      ) : (
        children
      )}
      {footer}
    </section>
  );
}

export default ChartCard;
