"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ChevronLeft,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/useAuthStore";
import Avatar from "@/components/ui/Avatar";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Doctors", href: "/doctors", icon: Stethoscope },
  { name: "Patients", href: "/patients", icon: Users },
];

const COLLAPSED_KEY = "doctor-tracker-sidebar-collapsed";

export function Sidebar({ open, onClose }) {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(COLLAPSED_KEY) === "true";
  });

  useEffect(() => {
    localStorage.setItem(COLLAPSED_KEY, String(collapsed));
  }, [collapsed]);

  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        aria-label="Primary navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col shrink-0 border-r border-ink/[0.08] bg-surface",
          "w-64 transition-all duration-300 ease-in-out",
          collapsed ? "md:w-20" : "md:w-64",
          open ? "translate-x-0" : "-translate-x-full",
          "md:sticky md:top-0 md:h-svh md:translate-x-0"
        )}
      >
        <div
          className={cn(
            "flex h-16 shrink-0 items-center px-3",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5"
            onClick={onClose}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-deep shadow-sm">
              <Activity className="h-5 w-5 text-white" aria-hidden />
            </div>
            {!collapsed && (
              <span className="text-base font-semibold tracking-tight text-ink">
                Doctor Tracker
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-ink/[0.05] md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin">
          <ul className="space-y-1">
            {NAV_ITEMS.map(({ name, href, icon: Icon }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    title={collapsed ? name : undefined}
                    className={cn(
                      "group flex items-center rounded-xl px-2 py-2.5 text-sm font-medium transition-colors",
                      collapsed ? "justify-center gap-2" : "justify-start gap-3 px-3",
                      active
                        ? "bg-primary-softer text-primary-deep"
                        : "text-ink-secondary hover:bg-ink/[0.05] hover:text-ink"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-[18px] w-[18px] shrink-0",
                        active ? "text-primary" : "text-ink-muted group-hover:text-ink-secondary"
                      )}
                      aria-hidden
                    />
                    {!collapsed && <span>{name}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-ink/[0.08] p-3">
          <Link
            href="/profile"
            aria-label="Open account page"
            className="mb-2 flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-ink/[0.05]"
          >
            <Avatar name={user?.name || "User"} size="sm" />
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">
                  {user?.name || "Signed in"}
                </p>
                <p className="truncate text-xs text-ink-muted">{user?.email}</p>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={logout}
            className={cn(
              "flex w-full items-center rounded-xl px-2 py-2.5 text-sm font-medium transition-colors",
              collapsed ? "justify-center gap-2" : "justify-start gap-3 px-3",
              "text-ink-secondary hover:bg-danger-soft hover:text-danger"
            )}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-[13px] top-[51px] z-10 hidden h-[26px] w-[26px] items-center justify-center rounded-full border border-ink/[0.1] bg-surface text-ink-muted shadow-pop transition-all duration-200 hover:border-primary/50 hover:text-primary md:flex"
        >
          <ChevronLeft
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              collapsed && "rotate-180"
            )}
            aria-hidden
          />
        </button>
      </aside>
    </>
  );
}

export default Sidebar;
