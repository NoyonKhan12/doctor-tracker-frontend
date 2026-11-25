"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  HeartPulse,
  Mail,
  Pencil,
  Phone,
  ShieldPlus,
  Trash2,
} from "lucide-react";
import { useResource, clearResourceCache } from "@/hooks/useResource";
import PageHeader from "@/components/ui/PageHeader";
import Alert from "@/components/ui/Alert";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import PatientFormModal from "@/components/patients/PatientFormModal";
import api, { getApiError } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { useAuthStore, selectIsAdmin } from "@/lib/useAuthStore";

const GENDER_TONE = { Male: "blue", Female: "magenta", Other: "gray" };

export default function PatientDetailPage({ params }) {
  const { id } = params;
  const router = useRouter();
  const isAdmin = useAuthStore(selectIsAdmin);
  const toast = useToast();

  const { data: patient, loading, error, setData } = useResource(`/patients/${id}`, {});
  const { data: directory } = useResource("/doctors", { page: 1, limit: 100 });
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [formKey, setFormKey] = useState(0);
  useEffect(() => {
    if (patient) setFormKey((k) => k + 1);
  }, [patient]);

  const handleSaved = (saved) => {
    setData(saved);
    clearResourceCache("/patients");
    clearResourceCache("/dashboard");
    toast.success("Patient updated");
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/patients/${id}`);
      clearResourceCache("/patients");
      clearResourceCache("/dashboard");
      toast.success(`${patient.name} was deleted`);
      router.push("/patients");
    } catch (err) {
      toast.error(getApiError(err, "Delete failed"));
      throw err;
    }
  };

  if (loading && !patient) return <TableSkeleton rows={5} />;

  if (error || !patient) {
    return (
      <div className="space-y-5">
        <Link
          href="/patients"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to patients
        </Link>
        <Alert type="error" title="Couldn't load this patient">
          {error || "Patient not found."}
        </Alert>
      </div>
    );
  }

  const doctor = typeof patient.doctor === "object" ? patient.doctor : null;

  return (
    <div className="space-y-5">
      <Link
        href="/patients"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> Back to patients
      </Link>

      <PageHeader
        title="Patient details"
        description="Full record, care team and history."
        actions={
          isAdmin && (
            <>
              <Button variant="secondary" onClick={() => setEditOpen(true)}>
                <Pencil className="h-4 w-4" aria-hidden /> Edit
              </Button>
              <Button variant="danger-ghost" onClick={() => setConfirmOpen(true)}>
                <Trash2 className="h-4 w-4" aria-hidden /> Delete
              </Button>
            </>
          )
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="card animate-fade-in-up p-6 lg:col-span-2">
          <div className="flex items-center gap-4">
            <Avatar name={patient.name} size="lg" />
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-ink">{patient.name}</h2>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <Badge tone={GENDER_TONE[patient.gender] || "gray"}>{patient.gender}</Badge>
                <Badge tone="gray">{patient.age} years</Badge>
              </div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-ink/[0.08] pt-5 sm:grid-cols-2">
            <Field icon={HeartPulse} label="Condition" value={patient.condition} />
            <Field icon={Phone} label="Phone" value={patient.phone} />
            <Field icon={Mail} label="Email" value={patient.email || "—"} />
            <Field icon={CalendarDays} label="Added" value={formatDate(patient.createdAt)} />
            <Field
              icon={ShieldPlus}
              label="Care team"
              value={doctor ? `${doctor.name} · ${doctor.specialization}` : "—"}
            />
          </dl>
        </div>

        {doctor && (
          <div className="card animate-fade-in-up p-6" style={{ animationDelay: "60ms" }}>
            <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Assigned doctor
            </p>
            <div className="mt-4 flex items-start gap-3">
              <Avatar name={doctor.name} />
              <div className="min-w-0">
                <p className="font-medium text-ink">{doctor.name}</p>
                <p className="text-xs text-ink-muted">{doctor.specialization}</p>
                {doctor.hospital && (
                  <p className="mt-0.5 truncate text-xs text-ink-secondary">{doctor.hospital}</p>
                )}
              </div>
            </div>
            <Link
              href={`/doctors/${doctor._id}`}
              className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-ink/10 px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-primary/40 hover:text-primary-deep"
            >
              View doctor & patient list
            </Link>
          </div>
        )}
      </div>

      <PatientFormModal
        key={formKey}
        open={editOpen}
        onClose={() => setEditOpen(false)}
        patient={patient}
        doctors={directory?.doctors || []}
        onSaved={handleSaved}
      />

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete patient"
        message={`This permanently removes ${patient.name} from the system. This action cannot be undone.`}
        confirmLabel="Delete patient"
      />
    </div>
  );
}

function Field({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-plane">
        <Icon className="h-4 w-4 text-ink-muted" aria-hidden />
      </div>
      <div className="min-w-0">
        <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">{label}</dt>
        <dd className="truncate text-sm text-ink">{value}</dd>
      </div>
    </div>
  );
}
