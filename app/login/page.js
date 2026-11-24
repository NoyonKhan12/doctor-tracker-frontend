"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { PasswordPolicy } from "@/components/ui/PasswordStrength";
import { useToast } from "@/components/ui/Toast";
import api, { getApiError } from "@/lib/api";
import { useAuthStore } from "@/lib/useAuthStore";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const toast = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isEmailValid = EMAIL_REGEX.test(email);
  const isPasswordValid = password.length > 0;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    if (!isEmailValid || !isPasswordValid) return;
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      setAuth(res.data.token, res.data.user);
      toast.success(`Welcome back, ${res.data.user.name.split(" ")[0]}`);
      router.replace("/dashboard");
    } catch (err) {
      setError(getApiError(err, "Login failed"));
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage doctors and patients."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-primary-deep hover:underline">
            Create one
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
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          icon={Mail}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          autoFocus
          error={email.length > 0 && !isEmailValid ? "Enter a valid email address" : null}
        />
        <Input
          name="password"
          type="password"
          label="Password"
          placeholder="••••••••"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
          showPasswordToggle
          error={password.length > 0 && !isPasswordValid ? "Password is required" : null}
        />
        <Button
          type="submit"
          size="lg"
          loading={loading}
          disabled={loading || !isEmailValid || !isPasswordValid}
          className="w-full"
        >
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </AuthShell>
  );
}
