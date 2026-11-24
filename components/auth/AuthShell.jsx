"use client";

import Link from "next/link";
import { Activity, BarChart3, ShieldCheck, Users } from "lucide-react";

const FEATURES = [
  { icon: BarChart3, title: "Live analytics", text: "Patient loads, daily registrations and specialization mix at a glance." },
  { icon: Users, title: "Doctors & patients", text: "Search, filter and paginate the full directory in milliseconds." },
  { icon: ShieldCheck, title: "Secure by default", text: "JWT sessions, hashed credentials and role-scoped permissions." },
];

export function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-svh">
      <div className="relative hidden shrink-0 overflow-hidden bg-gradient-to-br from-primary-deep via-primary to-[#4a90e2] p-10 text-white lg:flex lg:sticky lg:top-0 lg:h-svh lg:w-1/2 lg:overflow-y-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-black/10 blur-2xl"
        />
        <div className="relative m-auto w-full max-w-lg">
          <Link
            href="/"
            className="mx-auto mb-12 flex w-fit items-center gap-3"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <Activity className="h-8 w-8" aria-hidden />
            </div>
            <span className="text-3xl font-semibold tracking-tight">
              Doctor Tracker
            </span>
          </Link>
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-semibold leading-snug tracking-tight">
              <span className="text-white">One clean view</span>
              <span className="text-white/70"> of every doctor and patient.</span>
            </h2>
          </div>
          <ul className="mt-8 space-y-7">
            {FEATURES.map(({ icon: Icon, title: featureTitle, text }, index) => (
              <li
                key={featureTitle}
                className={`flex gap-3.5 ${index % 2 === 1 ? "ml-14" : ""}`}
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-4.5 w-4.5" aria-hidden />
                </div>
                <div>
                  <p className="text-sm font-semibold">{featureTitle}</p>
                  <p className="mt-0.5 text-sm leading-snug text-white/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <main className="flex min-w-0 flex-1 items-center justify-center bg-plane px-4 py-10 lg:w-1/2">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="mb-8 flex flex-col items-center text-center lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-deep shadow-sm">
              <Activity className="h-6 w-6 text-white" aria-hidden />
            </div>
            <p className="mt-3 text-lg font-semibold tracking-tight text-ink">Doctor Tracker</p>
          </div>
          <div className="card p-8">
            <h1 className="text-xl font-semibold tracking-tight text-ink">{title}</h1>
            <p className="mt-1.5 text-sm text-ink-secondary">{subtitle}</p>
            <div className="mt-7">{children}</div>
          </div>
          {footer && <p className="mt-6 text-center text-sm text-ink-secondary">{footer}</p>}
        </div>
      </main>
    </div>
  );
}

export default AuthShell;
