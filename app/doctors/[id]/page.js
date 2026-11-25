"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Building2, Mail, Phone, Stethoscope, UserPlus, Users } from "lucide-react";
import { usePaginatedList } from "@/hooks/usePaginatedList";
import { useResource } from "@/hooks/useResource";
import PageHeader from "@/components/ui/PageHeader";
import FilterBar, { FilterField, DateRangeField } from "@/components/ui/FilterBar";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import Badge, { toneFor } from "@/components/ui/Badge";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import Alert from "@/components/ui/Alert";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import PatientsTable from "@/components/patients/PatientsTable";
import PatientFormModal from "@/components/patients/PatientFormModal";
import api, { getApiError } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { useAuthStore, selectIsAdmin } from "@/lib/useAuthStore";

const SORT_OPTIONS = [
  { value: "-createdAt", label: "Newest first" },
  { value: "createdAt", label: "Oldest first" },
  { value: "name", label: "Name A–Z" },
  { value: "age", label: "Age (low → high)" },
];

const CONTACT_FIELDS = [
  { icon: Stethoscope, key: "specialization", label: "Specialization" },
  { icon: Building2, key: "hospital", label: "Hospital" },
  { icon: Phone, key: "phone", label: "Phone" },
  { icon: Mail, key: "email", label: "Email" },
];

export default function DoctorDetailPage({ params }) {
  const { id } = params;
  const isAdmin = useAuthStore(selectIsAdmin);
  const toast = useToast();

  const doctorQuery = useResource(`/doctors/${id}`, {});
  const list = usePaginatedList(`/doctors/${id}/patients`, { pageSize: 8 });
  const [addOpen, setAddOpen] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const doctor = doctorQuery.data;
  const { patients = [], total = 0, pages = 1 } = list.data || {};
  const hasFilters = list.activeCount > 0;

  const activeFilters = useMemo(() => {
    const f = list.filters;
    const chips = [];
    if (f.gender)
      chips.push({
        label: "Gender",
        value: f.gender,
        onRemove: () => list.setFilter("gender", ""),
      });
    if (f.from)
      chips.push({
        label: "Added from",
        value: f.from,
        onRemove: () => list.setFilter("from", ""),
      });
    if (f.to)
      chips.push({
        label: "Added to",
        value: f.to,
        onRemove: () => list.setFilter("to", ""),
      });
    return chips;
  }, [list]);

  const handleSaved = (_saved, wasEdit) => {
    toast.success(wasEdit ? "Patient updated" : "Patient added");
    list.refresh();
    doctorQuery.refresh();
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/patients/${deleting._id}`);
      toast.success(`${deleting.name} was removed from the patient list`);
      list.refresh();
      doctorQuery.refresh();
    } catch (err) {
      toast.error(getApiError(err, "Delete failed"));
      throw err;
    }
  };

  if (doctorQuery.loading && !doctor) return <TableSkeleton rows={8} />;

  if (doctorQuery.error || !doctor) {
    return (
      <div className="space-y-5">
        <BackLink />
        <Alert type="error" title="Couldn't load this doctor">
          {doctorQuery.error || "Doctor not found."}
        </Alert>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <BackLink />

      <div className="card animate-fade-in-up p-6">
        <div className="flex items-center gap-4">
          <Avatar name={doctor.name} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-semibold tracking-tight text-ink">{doctor.name}</h1>
              <Badge tone={toneFor(doctor.specialization)}>{doctor.specialization}</Badge>
            </div>
            <p className="mt-1 text-sm text-ink-secondary">
              {doctor.patientCount ?? 0} patient{(doctor.patientCount ?? 0) === 1 ? "" : "s"} ·
              registered {formatDate(doctor.createdAt)}
            </p>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-ink/[0.08] pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_FIELDS.map(({ icon: Icon, key, label }) => (
            <div key={key} className="flex items-start gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-plane">
                <Icon className="h-4 w-4 text-ink-muted" aria-hidden />
              </div>
              <div className="min-w-0">
                <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">
                  {label}
                </dt>
                <dd className="truncate text-sm text-ink">{doctor[key]}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <PageHeader
        title="Patient list"
        description={`${total} patient${total === 1 ? "" : "s"} under ${doctor.name}`}
        actions={isAdmin && <Button onClick={() => setAddOpen(true)}><UserPlus className="h-4 w-4" aria-hidden />Add patient</Button>}
      />

      {list.error && <Alert type="error" title="Couldn't load patients">{list.error}</Alert>}

      <FilterBar
        search={list.filters.search || ""}
        onSearchChange={(value) => list.setFilter("search", value)}
        searchPlaceholder="Search patients by name or condition…"
        onReset={list.reset}
        activeCount={list.activeCount}
        activeFilters={activeFilters}
      >
        <FilterField label="Gender">
          <Select
            name="gender"
            size="sm"
            value={list.filters.gender || ""}
            onChange={(event) => list.setFilter("gender", event.target.value)}
            options={[
              { value: "", label: "All genders" },
              { value: "Male", label: "Male" },
              { value: "Female", label: "Female" },
              { value: "Other", label: "Other" },
            ]}
          />
        </FilterField>
        <DateRangeField
          label="Added"
          from={list.filters.from || ""}
          to={list.filters.to || ""}
          onFromChange={(event) => list.setFilter("from", event.target.value)}
          onToChange={(event) => list.setFilter("to", event.target.value)}
        />
        <FilterField label="Sort by">
          <Select
            name="sort"
            size="sm"
            value={list.filters.sort || "-createdAt"}
            onChange={(event) => list.setFilter("sort", event.target.value)}
            options={SORT_OPTIONS}
          />
        </FilterField>
      </FilterBar>

      <div className="card overflow-hidden">
        {list.loading && !list.data ? (
          <TableSkeleton rows={8} />
        ) : patients.length === 0 ? (
          <EmptyState
            icon={Users}
            title={hasFilters ? "No patients match your filters" : "No patients yet"}
            description={
              hasFilters
                ? "Try adjusting the search or clearing the filters."
                : isAdmin
                  ? `Add the first patient under ${doctor.name}.`
                  : "This doctor has no patients yet."
            }
            action={
              isAdmin && !hasFilters && (
                <Button onClick={() => setAddOpen(true)}>
                  <UserPlus className="h-4 w-4" aria-hidden />Add patient
                </Button>
              )
            }
          />
        ) : (
          <>
            <PatientsTable
              patients={patients}
              isAdmin={isAdmin}
              showDoctor={false}
              onDelete={setDeleting}
            />
            <Pagination
              page={list.page}
              pages={pages}
              total={total}
              limit={list.pageSize}
              loading={list.loading}
              label="patients"
              onPageChange={list.setPage}
            />
          </>
        )}
      </div>

      <PatientFormModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        lockedDoctor={doctor}
        onSaved={handleSaved}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Remove patient"
        message={`This permanently removes ${deleting?.name} from the patient list. This action cannot be undone.`}
        confirmLabel="Remove patient"
      />
    </div>
  );
}

function BackLink() {
  return (
    <Link
      href="/doctors"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden /> Back to doctors
    </Link>
  );
}
