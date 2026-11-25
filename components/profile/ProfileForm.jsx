"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import api, { getApiError, getApiFieldErrors } from "@/lib/api";
import { useAuthStore } from "@/lib/useAuthStore";

export function ProfileForm({ user }) {
  const setUser = useAuthStore((state) => state.setUser);
  const toast = useToast();

  const [form, setForm] = useState({ name: user.name, email: user.email });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const dirty = form.name !== user.name || form.email !== user.email;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setSaving(true);
    try {
      const res = await api.put("/auth/profile", form);
      setUser(res.data.user);
      toast.success("Profile updated");
    } catch (err) {
      setFieldErrors(getApiFieldErrors(err) || {});
      setError(getApiError(err, "Update failed"));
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
        name="name"
        label="Full name"
        value={form.name}
        onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
        error={fieldErrors.name}
        required
      />
      <Input
        name="email"
        type="email"
        label="Email address"
        value={form.email}
        onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
        error={fieldErrors.email}
        required
      />
      <div className="flex items-center gap-3">
        <Button type="submit" loading={saving} disabled={!dirty}>
          Save changes
        </Button>
        {dirty && (
          <Button
            variant="ghost"
            onClick={() => setForm({ name: user.name, email: user.email })}
            disabled={saving}
          >
            Reset
          </Button>
        )}
      </div>
    </form>
  );
}

export default ProfileForm;
