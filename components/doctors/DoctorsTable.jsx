"use client";

import Link from "next/link";
import { ChevronRight, Pencil, Trash2 } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Badge, { toneFor } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export function DoctorsTable({ doctors, isAdmin, onEdit, onDelete }) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-ink/[0.08] bg-plane/70 text-xs uppercase tracking-wide text-ink-muted">
              <th className="px-5 py-3 font-medium">Doctor</th>
              <th className="px-5 py-3 font-medium">Specialization</th>
              <th className="px-5 py-3 font-medium">Hospital</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Registered</th>
              <th className="px-5 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/[0.08]">
            {doctors.map((doctor) => (
              <tr key={doctor._id} className="group transition-colors hover:bg-plane/60">
                <td className="px-5 py-3.5">
                  <Link href={`/doctors/${doctor._id}`} className="flex items-center gap-3">
                    <Avatar name={doctor.name} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink group-hover:text-primary-deep">
                        {doctor.name}
                      </p>
                      <p className="truncate text-xs text-ink-muted">{doctor.email}</p>
                    </div>
                  </Link>
                </td>
                <td className="px-5 py-3.5">
                  <Badge tone={toneFor(doctor.specialization)}>{doctor.specialization}</Badge>
                </td>
                <td className="px-5 py-3.5 text-ink-secondary">{doctor.hospital}</td>
                <td className="px-5 py-3.5 text-ink-secondary tabular">{doctor.phone}</td>
                <td className="px-5 py-3.5 text-ink-secondary">{formatDate(doctor.createdAt)}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/doctors/${doctor._id}`}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-primary-deep transition-colors hover:bg-primary-softer"
                    >
                      Patients <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                    {isAdmin && (
                      <>
                        <button
                          type="button"
                          aria-label={`Edit ${doctor.name}`}
                          onClick={() => onEdit(doctor)}
                          className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
                        >
                          <Pencil className="h-4 w-4" aria-hidden />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${doctor.name}`}
                          onClick={() => onDelete(doctor)}
                          className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-danger-soft hover:text-danger"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-ink/[0.08] md:hidden">
        {doctors.map((doctor) => (
          <li key={doctor._id} className="p-4">
            <div className="flex items-start gap-3">
              <Avatar name={doctor.name} />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      href={`/doctors/${doctor._id}`}
                      className="block truncate font-medium text-ink hover:text-primary-deep"
                    >
                      {doctor.name}
                    </Link>
                    <p className="truncate text-xs text-ink-muted">{doctor.hospital}</p>
                  </div>
                  <Badge tone={toneFor(doctor.specialization)}>{doctor.specialization}</Badge>
                </div>
                <p className="mt-1.5 text-xs text-ink-secondary tabular">{doctor.phone}</p>
                <p className="text-xs text-ink-muted">Registered {formatDate(doctor.createdAt)}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Link
                    href={`/doctors/${doctor._id}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-primary-softer px-2.5 py-1.5 text-xs font-medium text-primary-deep"
                  >
                    Patients <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                  {isAdmin && (
                    <>
                      <button
                        type="button"
                        onClick={() => onEdit(doctor)}
                        className="inline-flex items-center gap-1 rounded-lg border border-ink/10 px-2.5 py-1.5 text-xs font-medium text-ink-secondary"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(doctor)}
                        className="inline-flex items-center gap-1 rounded-lg border border-ink/10 px-2.5 py-1.5 text-xs font-medium text-danger"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden /> Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default DoctorsTable;
