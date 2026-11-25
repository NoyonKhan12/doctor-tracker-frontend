"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { PasswordChecklist } from "@/components/ui/PasswordChecklist";
import { useToast } from "@/components/ui/Toast";
import api, { getApiError, getApiFieldErrors } from "@/lib/api";

export function PasswordForm() {
  const toast = useToast();

  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const mismatch = form.confirm && form.confirm !== form.next;

  const passwordRules = {
    length: form.next.length >= 8,
    mixedCase: /[A-Z]/.test(form.next) && /[a-z]/.test(form.next),
    digit: /\d/.test(form.next),
    symbol: /[^A-Za-z0-9]/.test(form.next),
  };

  const isPasswordStrongEnough =
    form.next.length > 0 &&
    Object.values(passwordRules).every(Boolean);

  const setField = (name) => (event) =>
    setForm((prev) => ({ ...prev, [name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    if (form.next !== form.confirm) {
      setFieldErrors({ confirmPassword: "Passwords do not match" });
      return;
    }
    setSaving(true);
    try {
      await api.put("/auth/password", {
        currentPassword: form.current,
        newPassword: form.next,
      });
      setForm({ current: "", next: "", confirm: "" });
      toast.success("Password updated");
    } catch (err) {
      setFieldErrors(getApiFieldErrors(err) || {});
      setError(getApiError(err, "Could not update password"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div role="alert" className="rounded-xl bg-danger-soft px-3.5 py-2.5 text-sm text-danger">
          {error}
        </div>
      )}
      <Input
        name="currentPassword"
        type="password"
        label="Current password"
        autoComplete="current-password"
        value={form.current}
        onChange={setField("current")}
        error={fieldErrors.currentPassword}
        required
        showPasswordToggle
      />
      <div>
        <Input
          name="newPassword"
          type="password"
          label="New password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={form.next}
          onChange={setField("next")}
          error={fieldErrors.newPassword}
          required
          showPasswordToggle
        />
        {form.next && !fieldErrors.newPassword && (
          <PasswordChecklist value={form.next} />
        )}
      </div>
      <Input
        name="confirmPassword"
        type="password"
        label="Confirm new password"
        autoComplete="new-password"
        value={form.confirm}
        onChange={setField("confirm")}
        error={fieldErrors.confirmPassword || (mismatch ? "Passwords do not match" : null)}
        required
        showPasswordToggle
      />
      <Button type="submit" loading={saving} disabled={!form.current || !isPasswordStrongEnough || !form.confirm}>
        Update password
      </Button>
    </form>
  );
}

export default PasswordForm;
