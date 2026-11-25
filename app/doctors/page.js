"use client";

import { useMemo, useState } from "react";
import { Stethoscope, Users } from "lucide-react";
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
import DoctorsTable from "@/components/doctors/DoctorsTable";
import DoctorFormModal from "@/components/doctors/DoctorFormModal";
import api, { getApiError } from "@/lib/api";
import { useAuthStore, selectIsAdmin } from "@/lib/useAuthStore";

const SORT_OPTIONS = [
  { value: "-createdAt", label: "Newest first" },
  { value: "createdAt", label: "Oldest first" },
  { value: "name", label: "Name A–Z" },
  { value: "-name", label: "Name Z–A" },
];

export default function DoctorsPage() {
  const isAdmin = useAuthStore(selectIsAdmin);
  const toast = useToast();

  const list = usePaginatedList("/doctors", { pageSize: 10 });
  const { data: meta } = useResource("/doctors/meta", {});
  const [modal, setModal] = useState({ open: false, doctor: null });
  const [deleting, setDeleting] = useState(null);

  const { doctors = [], total = 0, pages = 1 } = list.data || {};
  const hasFilters = list.activeCount > 0;

  const activeFilters = useMemo(() => {
    const f = list.filters;
    const chips = [];
    if (f.specialization)
      chips.push({
        label: "Specialization",
        value: f.specialization,
        onRemove: () => list.setFilter("specialization", ""),
      });
    if (f.hospital)
      chips.push({
        label: "Hospital",
        value: f.hospital,
        onRemove: () => list.setFilter("hospital", ""),
      });
    if (f.from)
      chips.push({
        label: "Registered from",
        value: f.from,
        onRemove: () => list.setFilter("from", ""),
      });
    if (f.to)
      chips.push({
        label: "Registered to",
        value: f.to,
        onRemove: () => list.setFilter("to", ""),
      });
    return chips;
  }, [list]);

  const openCreate = () => setModal({ open: true, doctor: null });
  const openEdit = (doctor) => setModal({ open: true, doctor });

  const handleSaved = (saved, wasEdit) => {
    toast.success(wasEdit ? "Doctor updated" : `${saved.name} added to the directory`);
    list.refresh();
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/doctors/${deleting._id}`);
      toast.success(`${deleting.name} and their patients were removed`);
      list.refresh();
    } catch (err) {
      toast.error(getApiError(err, "Delete failed"));
      throw err;
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Doctors"
        description={`${total} doctor${total === 1 ? "" : "s"} in the directory`}
        actions={isAdmin && <Button onClick={openCreate}><Users className="h-4 w-4" aria-hidden />Add doctor</Button>}
      />

      {list.error && <Alert type="error" title="Couldn't load doctors">{list.error}</Alert>}

      <FilterBar
        search={list.filters.search || ""}
        onSearchChange={(value) => list.setFilter("search", value)}
        searchPlaceholder="Search name, email or hospital…"
        onReset={list.reset}
        activeCount={list.activeCount}
        activeFilters={activeFilters}
      >
        <FilterField label="Specialization">
          <Select
            name="specialization"
            value={list.filters.specialization || ""}
            onChange={(event) => list.setFilter("specialization", event.target.value)}
            size="sm"
            options={[
              { value: "", label: "All specializations" },
              ...(meta?.specializations || []).map((s) => ({ value: s, label: s })),
            ]}
          />
        </FilterField>
        <FilterField label="Hospital">
          <Select
            name="hospital"
            value={list.filters.hospital || ""}
            onChange={(event) => list.setFilter("hospital", event.target.value)}
            size="sm"
            options={[
              { value: "", label: "All hospitals" },
              ...(meta?.hospitals || []).map((h) => ({ value: h, label: h })),
            ]}
          />
        </FilterField>
        <DateRangeField
          label="Registered"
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
        ) : doctors.length === 0 ? (
          <EmptyState
            icon={Stethoscope}
            title={hasFilters ? "No doctors match your filters" : "No doctors yet"}
            description={
              hasFilters
                ? "Try adjusting the search or clearing the filters."
                : isAdmin
                  ? "Add the first doctor to start building the directory."
                  : "The directory is empty for now."
            }
            action={isAdmin && !hasFilters && <Button onClick={openCreate}>Add doctor</Button>}
          />
        ) : (
          <>
            <DoctorsTable
              doctors={doctors}
              isAdmin={isAdmin}
              onEdit={openEdit}
              onDelete={setDeleting}
            />
            <Pagination
              page={list.page}
              pages={pages}
              total={total}
              limit={list.pageSize}
              loading={list.loading}
              label="doctors"
              onPageChange={list.setPage}
            />
          </>
        )}
      </div>

      <DoctorFormModal
        open={modal.open}
        onClose={() => setModal({ open: false, doctor: null })}
        doctor={modal.doctor}
        onSaved={handleSaved}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete doctor"
        message={`This permanently removes ${deleting?.name} and all of their patient records. This action cannot be undone.`}
        confirmLabel="Delete doctor"
      />
    </div>
  );
}
