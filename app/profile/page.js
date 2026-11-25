"use client";

import { CalendarDays, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { useAuthStore, selectIsAdmin } from "@/lib/useAuthStore";
import { useResource } from "@/hooks/useResource";
import ProfileForm from "@/components/profile/ProfileForm";
import PasswordForm from "@/components/profile/PasswordForm";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const isAdmin = useAuthStore(selectIsAdmin);

  const { data } = useResource("/auth/me", {});
  const account = data?.user || user;

  return (
    <div className="space-y-5">
      <PageHeader title="Account" description="Manage your profile and security." />

      <div className="card animate-fade-in-up p-6">
        <div className="flex items-center gap-4">
          <Avatar name={account?.name || "User"} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-lg font-semibold tracking-tight text-ink">
                {account?.name || "…"}
              </h2>
              <Badge tone={isAdmin ? "blue" : "gray"}>
                {isAdmin ? "Admin" : "Read-only"}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-ink-secondary">{account?.email}</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/[0.08] pt-4 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            Member since {formatDate(account?.createdAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            {isAdmin ? "Full directory access" : "Browse-only access"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="card animate-fade-in-up p-6" style={{ animationDelay: "60ms" }} aria-label="Profile details">
          <h3 className="text-sm font-semibold text-ink">Profile details</h3>
          <p className="mb-5 mt-1 text-xs text-ink-muted">
            This is how your name and email appear across the portal.
          </p>
          {account && <ProfileForm user={account} />}
        </section>

        <section className="card animate-fade-in-up p-6" style={{ animationDelay: "120ms" }} aria-label="Password">
          <h3 className="text-sm font-semibold text-ink">Password</h3>
          <p className="mb-5 mt-1 text-xs text-ink-muted">
            Pick something at least 8 characters long that you don&apos;t use elsewhere.
          </p>
          <PasswordForm />
        </section>
      </div>
    </div>
  );
}
