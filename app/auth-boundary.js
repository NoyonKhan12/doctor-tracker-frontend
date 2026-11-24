"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Activity } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import { useAuthStore } from "@/lib/useAuthStore";

const AUTH_ROUTES = ["/login", "/register"];

export default function AuthBoundary({ children }) {
  const { token, hydrated, hydrate } = useAuthStore();
  const [navOpen, setNavOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  useEffect(() => {
    if (!hydrated) return;
    if (!token && !isAuthRoute) router.replace("/login");
    if (token && isAuthRoute) router.replace("/dashboard");
  }, [hydrated, token, isAuthRoute, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-plane">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-deep">
            <Activity className="h-6 w-6 text-white" aria-hidden />
          </div>
          <p className="text-sm text-ink-muted">Loading…</p>
        </div>
      </div>
    );
  }

  if (!token && !isAuthRoute) return null;

  if (isAuthRoute) return children;

  return (
    <div className="flex min-h-svh bg-plane">
      <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onMenuClick={() => setNavOpen(true)} pathname={pathname} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
