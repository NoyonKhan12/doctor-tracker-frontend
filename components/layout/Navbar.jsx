"use client";

import { Menu } from "lucide-react";
import Badge from "@/components/ui/Badge";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useAuthStore } from "@/lib/useAuthStore";

const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/doctors": "Doctors",
  "/patients": "Patients",
  "/profile": "Account",
};

export function Navbar({ onMenuClick, pathname }) {
  const isAdmin = useAuthStore((state) => state.user?.role) === "admin";

  const title =
    PAGE_TITLES[pathname] ||
    (pathname.startsWith("/doctors/")
      ? "Doctor details"
      : pathname.startsWith("/patients/")
        ? "Patient details"
        : "");

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-ink/[0.08] bg-surface/85 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-ink-secondary transition-colors hover:bg-ink/[0.05] hover:text-ink md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        {title && <h2 className="text-sm font-medium text-ink-secondary">{title}</h2>}
      </div>

      <div className="flex items-center gap-3">
        {!isAdmin && <Badge tone="gray">Read-only account</Badge>}
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Navbar;
