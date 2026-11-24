"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Info, Lock, Mail, User } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { PasswordChecklist, PasswordPolicy } from "@/components/ui/PasswordChecklist";
import { useToast } from "@/components/ui/Toast";
import api, { getApiError, getApiFieldErrors } from "@/lib/api";
import { useAuthStore } from "@/lib/useAuthStore";

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const toast = useToast();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const setField = (name) => (event) =>
    setForm((prev) => ({ ...prev, [name]: event.target.value }));

  const passwordRules = {
    length: form.password.length >= 8,
    mixedCase: /[A-Z]/.test(form.password) && /[a-z]/.test(form.password),
    digit: /\d/.test(form.password),
    symbol: /[^A-Za-z0-9]/.test(form.password),
  };

  const isPasswordStrongEnough =
    form.password.length > 0 &&
    Object.values(passwordRules).every(Boolean);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setLoading(true);
    try {
      const res = await api.post("/auth/register", form);
      setAuth(res.data.token, res.data.user);
      toast.success("Account created — welcome aboard");
      router.replace("/dashboard");
    } catch (err) {
      setFieldErrors(getApiFieldErrors(err) || {});
      setError(getApiError(err, "Registration failed"));
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="New accounts can browse everything; editing requires the seeded admin."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary-deep hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div role="alert" className="rounded-xl bg-danger-soft px-3.5 py-2.5 text-sm text-danger">
            {error}
          </div>
        )}
        <Input
          name="name"
          label="Full name"
          placeholder="Jane Doe"
          icon={User}
          value={form.name}
          onChange={setField("name")}
          error={fieldErrors.name}
          autoComplete="name"
          required
          autoFocus
        />
        <Input
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          icon={Mail}
          value={form.email}
          onChange={setField("email")}
          error={fieldErrors.email}
          autoComplete="email"
          required
        />
        <Input
          name="password"
          type="password"
          label="Password"
          placeholder="At least 8 characters"
          icon={Lock}
          value={form.password}
          onChange={setField("password")}
          error={fieldErrors.password}
          autoComplete="new-password"
          required
          showPasswordToggle
        />
        {form.password && <PasswordChecklist value={form.password} />}
        <Button
          type="submit"
          size="lg"
          loading={loading}
          disabled={!isPasswordStrongEnough}
          className="w-full"
        >
          {loading ? "Creating account…" : "Create account"}
        </Button>
        {!isPasswordStrongEnough && form.password && (
          <p className="mt-1 text-[11px] text-danger">
            Please choose a stronger password (mix upper/lower case, numbers,
            symbols).
          </p>
        )}
        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          For safety, sign-up never grants admin rights — the admin account is
          created by the seed script only.
        </p>
      </form>
    </AuthShell>
  );
}
