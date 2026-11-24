"use client";

import { RefreshCcw } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ErrorPage({ error, reset }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-medium text-danger">Something went wrong</p>
      <p className="mt-1 max-w-sm text-sm text-ink-secondary">
        {error?.message || "An unexpected error occurred while rendering this page."}
      </p>
      <Button onClick={reset} className="mt-6">
        <RefreshCcw className="h-4 w-4" aria-hidden />
        Try again
      </Button>
    </div>
  );
}
