"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

const GENDER_TONE = { Male: "blue", Female: "magenta", Other: "gray" };

export function PatientsTable({ patients, isAdmin, showDoctor = true, onDelete }) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-ink/[0.08] bg-plane/70 text-xs uppercase tracking-wide text-ink-muted">
              <th className="px-5 py-3 font-medium">Patient</th>
              <th className="px-5 py-3 font-medium">Age</th>
              <th className="px-5 py-3 font-medium">Gender</th>
              <th className="px-5 py-3 font-medium">Condition</th>
              {showDoctor && <th className="px-5 py-3 font-medium">Doctor</th>}
              <th className="px-5 py-3 font-medium">Added</th>
              <th className="px-5 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/[0.08]">
            {patients.map((patient) => (
              <tr key={patient._id} className="transition-colors hover:bg-plane/60">
                <td className="px-5 py-3.5">
                  <Link
                    href={`/patients/${patient._id}`}
                    className="font-medium text-ink hover:text-primary-deep"
                  >
                    {patient.name}
                  </Link>
                  <p className="text-xs text-ink-muted tabular">{patient.phone}</p>
                </td>
                <td className="px-5 py-3.5 text-ink-secondary tabular">{patient.age}</td>
                <td className="px-5 py-3.5">
                  <Badge tone={GENDER_TONE[patient.gender] || "gray"}>{patient.gender}</Badge>
                </td>
                <td className="px-5 py-3.5 text-ink-secondary">{patient.condition}</td>
                {showDoctor && (
                  <td className="px-5 py-3.5 text-ink-secondary">
                    {patient.doctor?.name || "—"}
                    <p className="text-xs text-ink-muted">{patient.doctor?.specialization}</p>
                  </td>
                )}
                <td className="px-5 py-3.5 text-ink-secondary">{formatDate(patient.createdAt)}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    {isAdmin && (
                      <>
                        <Link
                          href={`/patients/${patient._id}`}
                          aria-label={`Edit ${patient.name}`}
                          className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
                        >
                          <Pencil className="h-4 w-4" aria-hidden />
                        </Link>
                        <button
                          type="button"
                          aria-label={`Delete ${patient.name}`}
                          onClick={() => onDelete(patient)}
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
        {patients.map((patient) => (
          <li key={patient._id} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <Link
                  href={`/patients/${patient._id}`}
                  className="block truncate font-medium text-ink hover:text-primary-deep"
                >
                  {patient.name}
                </Link>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  {patient.age} yrs · {patient.condition}
                </p>
                {showDoctor && (
                  <p className="truncate text-xs text-ink-muted">
                    {patient.doctor?.name || "No doctor"}
                  </p>
                )}
              </div>
              <Badge tone={GENDER_TONE[patient.gender] || "gray"}>{patient.gender}</Badge>
            </div>
            {isAdmin && (
              <div className="mt-3 flex gap-2">
                <Link
                  href={`/patients/${patient._id}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-ink/10 px-2.5 py-1.5 text-xs font-medium text-ink-secondary"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete(patient)}
                  className="inline-flex items-center gap-1 rounded-lg border border-ink/10 px-2.5 py-1.5 text-xs font-medium text-danger"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden /> Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default PatientsTable;
