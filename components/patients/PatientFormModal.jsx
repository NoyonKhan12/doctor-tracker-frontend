"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import api, { getApiError, getApiFieldErrors } from "@/lib/api";

const GENDERS = ["Male", "Female", "Other"];
const EMPTY = { name: "", age: "", gender: "Male", condition: "", phone: "", email: "", doctor: "" };

export function PatientFormModal({ open, onClose, patient, lockedDoctor, doctors = [], onSaved }) {
  const isEdit = Boolean(patient);
  const [form, setForm] = useState(EMPTY);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (isEdit) {
      setForm({
        ...EMPTY,
        ...patient,
        doctor: typeof patient.doctor === "object" ? patient.doctor?._id : patient.doctor,
      });
    } else {
      setForm({ ...EMPTY, doctor: lockedDoctor?._id || "" });
    }
    setFieldErrors({});
    setError(null);
  }, [open, patient, isEdit, lockedDoctor]);

  const setField = (name) => (event) =>
    setForm((prev) => ({ ...prev, [name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setSaving(true);
    try {
      const payload = { ...form, age: Number(form.age) };
      if (!payload.email) delete payload.email;
      const res = isEdit
        ? await api.put(`/patients/${patient._id}`, payload)
        : await api.post("/patients", payload);
      onSaved(res.data, isEdit);
      onClose();
    } catch (err) {
      setFieldErrors(getApiFieldErrors(err) || {});
      setError(getApiError(err, isEdit ? "Update failed" : "Could not save patient"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Edit patient" : "Add patient"}
      description={
        isEdit
          ? patient?.name
          : lockedDoctor
            ? `New patient under ${lockedDoctor.name}.`
            : "Assign the patient to a doctor below."
      }
      size="lg"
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
            placeholder="Jane Doe"
            value={form.name}
            onChange={setField("name")}
            error={fieldErrors.name}
            required
            autoFocus
          />
          <Input
            name="age"
            type="number"
            min="0"
            max="130"
            label="Age"
            placeholder="34"
            value={form.age}
            onChange={setField("age")}
            error={fieldErrors.age}
            required
          />
          <Select
            name="gender"
            label="Gender"
            value={form.gender}
            onChange={setField("gender")}
            error={fieldErrors.gender}
            options={GENDERS.map((g) => ({ value: g, label: g }))}
          />
          <Input
            name="condition"
            label="Condition"
            placeholder="Hypertension"
            value={form.condition}
            onChange={setField("condition")}
            error={fieldErrors.condition}
            required
          />
          <Input
            name="phone"
            type="tel"
            label="Mobile number"
            placeholder="+8801812345678"
            hint="Bangladeshi mobile number"
            value={form.phone}
            onChange={setField("phone")}
            error={fieldErrors.phone}
            required
          />
          <Input
            name="email"
            type="email"
            label="Email (optional)"
            placeholder="patient@mail.com"
            value={form.email || ""}
            onChange={setField("email")}
            error={fieldErrors.email}
          />
          {lockedDoctor ? (
            <Input
              name="doctor-display"
              label="Doctor"
              value={lockedDoctor.name}
              disabled
              className="sm:col-span-2"
            />
          ) : (
            <Select
              name="doctor"
              label="Doctor"
              value={form.doctor}
              onChange={setField("doctor")}
              error={fieldErrors.doctor}
              options={[
                { value: "", label: "Select a doctor…" },
                ...doctors.map((d) => ({
                  value: d._id,
                  label: `${d.name} — ${d.specialization}`,
                })),
              ]}
              wrapperClassName="sm:col-span-2"
            />
          )}
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            {isEdit ? "Save changes" : "Add patient"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default PatientFormModal;
