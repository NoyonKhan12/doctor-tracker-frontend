import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({ page, pages, total, limit = 10, onPageChange, loading, label = "records" }) {
  if (!pages || pages <= 1) {
    return (
      <div className="border-t border-ink/[0.08] bg-plane/60 px-5 py-3 text-sm text-ink-secondary">
        {total > 0 ? `Showing ${total} of ${total} ${label}` : `No ${label}`}
      </div>
    );
  }

  const pageList = [];
  const windowSize = 1;
  for (let p = 1; p <= pages; p += 1) {
    if (
      p === 1 ||
      p === pages ||
      (p >= page - windowSize && p <= page + windowSize)
    ) {
      pageList.push(p);
    } else if (pageList[pageList.length - 1] !== "…") {
      pageList.push("…");
    }
  }

  const from = (page - 1) * limit + 1;
  const to = Math.min(total, page * limit);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.08] bg-plane/60 px-5 py-3">
      <p className="text-sm text-ink-secondary tabular">
        Showing <span className="font-medium text-ink">{from}–{to}</span> of{" "}
        <span className="font-medium text-ink">{total}</span> {label}
      </p>
      <nav aria-label="Pagination" className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1 || loading}
          onClick={() => onPageChange(page - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink/10 bg-surface text-ink-secondary transition-colors hover:bg-plane disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {pageList.map((p, i) =>
          p === "…" ? (
            <span key={`gap-${i}`} className="px-1.5 text-ink-muted">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              aria-current={p === page ? "page" : undefined}
              disabled={loading}
              onClick={() => onPageChange(p)}
              className={cn(
                "tabular h-8 min-w-8 rounded-lg border px-2 text-sm font-medium transition-colors",
                p === page
                  ? "border-primary-hover bg-primary-hover text-white"
                  : "border-ink/10 bg-surface text-ink-secondary hover:bg-plane"
              )}
            >
              {p}
            </button>
          )
        )}
        <button
          type="button"
          aria-label="Next page"
          disabled={page >= pages || loading}
          onClick={() => onPageChange(page + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink/10 bg-surface text-ink-secondary transition-colors hover:bg-plane disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}

export default Pagination;
