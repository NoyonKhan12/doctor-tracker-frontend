import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-10 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-softer">
        <SearchX className="h-7 w-7 text-primary" aria-hidden />
      </div>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-secondary">
        The page you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-hover px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:brightness-110"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to dashboard
      </Link>
    </div>
  );
}
