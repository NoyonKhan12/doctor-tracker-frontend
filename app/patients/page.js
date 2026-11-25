"use client";

import { useMemo, useState } from "react";
import { UserRound, UserPlus } from "lucide-react";
import { usePaginatedList } from "@/hooks/usePaginatedList";
import { useResource } from "@/hooks/useResource";
import PageHeader from "@/components/ui/PageHeader";
import FilterBar, { FilterField, DateRangeField } from "@/components/ui/FilterBar";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import Alert from "@/components/ui/Alert";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import PatientsTable from "@/components/patients/PatientsTable";
import PatientFormModal from "@/components/patients/PatientFormModal";
import api, { getApiError } from "@/lib/api";
import { useAuthStore, selectIsAdmin } from "@/lib/useAuthStore";

const SORT_OPTIONS = [
  { value: "-createdAt", label: "Newest first" },
  { value: "createdAt", label: "Oldest first" },
  { value: "name", label: "Name A–Z" },
  { value: "age", label: "Age (low → high)" },
];

export default function PatientsPage() {
  const isAdmin = useAuthStore(selectIsAdmin);
  const toast = useToast();

  const list = usePaginatedList("/patients", { pageSize: 10 });
  const { data: meta } = useResource("/doctors/meta", {});
  const { data: directory } = useResource("/doctors", { page: 1, limit: 100 });
  const [addOpen, setAddOpen] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const { patients = [], total = 0, pages = 1 } = list.data || {};
  const hasFilters = list.activeCount > 0;

  const activeFilters = useMemo(() => {
    const f = list.filters;
    const chips = [];
    if (f.doctor && f.doctor !== "all") {
      const doctorName =
        directory?.doctors?.find((d) => d._id === f.doctor)?.name || f.doctor;
      chips.push({
        label: "Doctor",
        value: doctorName,
        onRemove: () => list.setFilter("doctor", ""),
      });
    }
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
  }, [list, directory]);

  const handleSaved = (_saved, wasEdit) => {
    toast.success(wasEdit ? "Patient updated" : "Patient added");
    list.refresh();
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/patients/${deleting._id}`);
      toast.success(`${deleting.name} was deleted`);
      list.refresh();
    } catch (err) {
      toast.error(getApiError(err, "Delete failed"));
      throw err;
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Patients"
        description={`${total} patient${total === 1 ? "" : "s"} across all doctors`}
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
        <FilterField label="Doctor">
          <Select
            name="doctor"
            value={list.filters.doctor || ""}
            onChange={(event) => list.setFilter("doctor", event.target.value)}
            size="sm"
            options={[
              { value: "", label: "All doctors" },
              ...(directory?.doctors || []).map((d) => ({ value: d._id, label: d.name })),
            ]}
          />
        </FilterField>
        <FilterField label="Gender">
          <Select
            name="gender"
            value={list.filters.gender || ""}
            onChange={(event) => list.setFilter("gender", event.target.value)}
            size="sm"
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
            value={list.filters.sort || "-createdAt"}
            onChange={(event) => list.setFilter("sort", event.target.value)}
            size="sm"
            options={SORT_OPTIONS}
          />
        </FilterField>
      </FilterBar>

      <div className="card overflow-hidden">
        {list.loading && !list.data ? (
          <TableSkeleton />
        ) : patients.length === 0 ? (
          <EmptyState
            icon={UserRound}
            title={hasFilters ? "No patients match your filters" : "No patients yet"}
            description={
              hasFilters
                ? "Try adjusting the search or clearing the filters."
                : isAdmin
                  ? "Add the first patient record to get started."
                  : "No patient records yet."
            }
            action={isAdmin && !hasFilters && <Button onClick={() => setAddOpen(true)}>Add patient</Button>}
          />
        ) : (
          <>
            <PatientsTable patients={patients} isAdmin={isAdmin} onDelete={setDeleting} />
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
        doctors={directory?.doctors || []}
        onSaved={handleSaved}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete patient"
        message={`This permanently removes ${deleting?.name} from the system. This action cannot be undone.`}
        confirmLabel="Delete patient"
      />
    </div>
  );
}
