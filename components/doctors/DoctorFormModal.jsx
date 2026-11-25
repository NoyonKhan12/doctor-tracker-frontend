"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { useResource } from "@/hooks/useResource";
import api, { getApiError, getApiFieldErrors } from "@/lib/api";

const EMPTY = { name: "", specialization: "", hospital: "", phone: "", email: "" };
const OTHER = "__other__";

export function DoctorFormModal({ open, onClose, doctor, onSaved }) {
  const isEdit = Boolean(doctor);
  const { data: meta } = useResource("/doctors/meta", {});

  const [form, setForm] = useState(EMPTY);
  const [customSpec, setCustomSpec] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm(isEdit ? { ...EMPTY, ...doctor } : EMPTY);
    const known = meta?.specializations?.includes(doctor?.specialization);
    setCustomSpec(isEdit && !known);
    setFieldErrors({});
    setError(null);
  }, [open, doctor, isEdit, meta]);

  const setField = (name) => (event) =>
    setForm((prev) => ({ ...prev, [name]: event.target.value }));

  const handleSpecSelect = (event) => {
    const value = event.target.value;
    if (value === OTHER) {
      setCustomSpec(true);
      setForm((prev) => ({ ...prev, specialization: "" }));
    } else {
      setCustomSpec(false);
      setForm((prev) => ({ ...prev, specialization: value }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setSaving(true);
    try {
      const res = isEdit
        ? await api.put(`/doctors/${doctor._id}`, form)
        : await api.post("/doctors", form);
      onSaved(res.data, isEdit);
      onClose();
    } catch (err) {
      setFieldErrors(getApiFieldErrors(err) || {});
      setError(getApiError(err, isEdit ? "Update failed" : "Could not create doctor"));
    } finally {
      setSaving(false);
    }
  };

  const specOptions = [
    { value: "", label: "Select specialization…" },
    ...(meta?.specializations || []).map((s) => ({ value: s, label: s })),
    { value: OTHER, label: "Other (specify)" },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Edit doctor" : "Add doctor"}
      description={isEdit ? doctor?.name : "A new entry in the doctor directory."}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        {error && (
          <div role="alert" className="rounded-xl bg-danger-soft px-3.5 py-2.5 text-sm text-danger">
            {error}
          </div>
        )}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <Input
            name="name"
            label="Full name"
            placeholder="Dr. Rahim Uddin"
            value={form.name}
            onChange={setField("name")}
            error={fieldErrors.name}
            required
            autoFocus
            className="sm:col-span-2"
          />
          {customSpec ? (
            <div className="flex items-end gap-2">
              <Input
                name="specialization"
                label="Specialization"
                placeholder="Cardiology"
                value={form.specialization}
                onChange={setField("specialization")}
                error={fieldErrors.specialization}
                required
              />
              <Button
                variant="secondary"
                onClick={() => {
                  setCustomSpec(false);
                  setForm((prev) => ({ ...prev, specialization: "" }));
                }}
                className="mb-0.5 shrink-0"
              >
                List
              </Button>
            </div>
          ) : (
            <Select
              name="specialization"
              label="Specialization"
              value={form.specialization}
              onChange={handleSpecSelect}
              options={specOptions}
              required
            />
          )}
          <Input
            name="hospital"
            label="Hospital"
            placeholder="Square Hospital, Dhaka"
            value={form.hospital}
            onChange={setField("hospital")}
            error={fieldErrors.hospital}
            required
          />
          <Input
            name="phone"
            type="tel"
            label="Mobile number"
            placeholder="+8801712345678"
            hint="Bangladeshi mobile number"
            value={form.phone}
            onChange={setField("phone")}
            error={fieldErrors.phone}
            required
          />
          <Input
            name="email"
            type="email"
            label="Email"
            placeholder="doctor@hospital.com.bd"
            value={form.email}
            onChange={setField("email")}
            error={fieldErrors.email}
            required
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            {isEdit ? "Save changes" : "Add doctor"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default DoctorFormModal;
