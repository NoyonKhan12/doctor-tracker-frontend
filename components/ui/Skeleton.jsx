import { cn } from "@/lib/utils";

const shimmer =
  "animate-shimmer bg-[linear-gradient(110deg,rgba(11,11,11,0.04)_8%,rgba(11,11,11,0.08)_18%,rgba(11,11,11,0.04)_33%)] bg-[length:200%_100%] dark:bg-[linear-gradient(110deg,rgba(255,255,255,0.04)_8%,rgba(255,255,255,0.1)_18%,rgba(255,255,255,0.04)_33%)]";

export function Skeleton({ className }) {
  return <div aria-hidden className={cn("rounded-lg", shimmer, className)} />;
}

export function TableSkeleton({ rows = 6 }) {
  return (
    <div className="divide-y divide-ink/[0.08]">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-5 py-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-1/3" />
            <Skeleton className="h-3 w-1/4" />
          </div>
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="hidden h-3.5 w-28 sm:block" />
        </div>
      ))}
    </div>
  );
}

export default Skeleton;
