"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  Stethoscope,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { useResource } from "@/hooks/useResource";
import PageHeader from "@/components/ui/PageHeader";
import StatCard from "@/components/ui/StatCard";
import ChartCard from "@/components/charts/ChartCard";
import Alert from "@/components/ui/Alert";
import { Skeleton } from "@/components/ui/Skeleton";
import { compactNumber } from "@/lib/utils";

const DailyRegistrationsChart = dynamic(
  () => import("@/components/charts/DailyRegistrationsChart"),
  { ssr: false, loading: () => <Skeleton className="h-[300px] w-full" /> }
);
const PatientsPerDoctorChart = dynamic(
  () => import("@/components/charts/PatientsPerDoctorChart"),
  { ssr: false, loading: () => <Skeleton className="h-[300px] w-full" /> }
);
const CategoryDonut = dynamic(() => import("@/components/charts/CategoryDonut"), {
  ssr: false,
  loading: () => <Skeleton className="h-[220px] w-full" />,
});

const dayLabel = (value) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

function StatTileSkeleton() {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-9 w-9 rounded-xl" />
      </div>
      <Skeleton className="mt-3 h-8 w-20" />
      <Skeleton className="mt-3 h-3 w-28" />
    </div>
  );
}

function ChartTable({ headers, rows }) {
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-ink/[0.08] bg-plane/70">
          {headers.map((header) => (
            <th
              key={header}
              className="px-3 py-2 text-xs font-medium text-ink-secondary"
              scope="col"
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-ink/[0.08]">
        {rows.map((row) => (
          <tr key={row.key}>
            {row.cells.map((cell, i) => (
              <td
                key={i}
                className={i === 0 ? "px-3 py-2 text-ink" : "px-3 py-2 text-ink-secondary tabular"}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function DashboardPage() {
  const { data: stats, loading, error } = useResource("/dashboard/stats");

  const tiles = useMemo(() => {
    if (!stats) return [];
    return [
      {
        label: "Total doctors",
        value: compactNumber(stats.totalDoctors),
        sub: "Across all hospitals",
        icon: Stethoscope,
        iconTone: "text-primary bg-primary-softer",
      },
      {
        label: "Total patients",
        value: compactNumber(stats.totalPatients),
        sub: `${stats.patientsPerDoctor.length} doctors currently have patients`,
        icon: Users,
        iconTone: "text-primary-deep bg-primary/10",
      },
      {
        label: "Avg patients / doctor",
        value: stats.avgPatientsPerDoctor.toLocaleString("en-US"),
        sub: "Patient load balance",
        icon: TrendingUp,
        iconTone: "text-[#0d7a55] dark:text-[#5fd0a8] bg-[#1baf7a]/10",
      },
      {
        label: "New this week",
        value: compactNumber(stats.newPatientsLast7Days),
        sub: "Registrations in the last 7 days",
        icon: UserPlus,
        iconTone: "text-[#b64517] dark:text-[#f0a584] bg-[#eb6834]/10",
      },
    ];
  }, [stats]);

  const weekDelta = useMemo(() => {
    if (!stats?.dailyStats) return null;
    const counts = stats.dailyStats.map((d) => d.count);
    const last7 = counts.slice(-7).reduce((a, b) => a + b, 0);
    const prev7 = counts.slice(-14, -7).reduce((a, b) => a + b, 0);
    if (prev7 === 0) return null;
    const pct = Math.round(((last7 - prev7) / prev7) * 100);
    return { pct, up: pct >= 0 };
  }, [stats]);

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Dashboard" description="Overview of doctors and patients" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <StatTileSkeleton key={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ChartCard title="Loading…" loading className="lg:col-span-2" />
          <ChartCard title="Loading…" loading />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <PageHeader title="Dashboard" description="Overview of doctors and patients" />
        <Alert type="error" title="Couldn't load the dashboard">
          {error}
        </Alert>
      </div>
    );
  }

  const updated = new Date(stats.generatedAt).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`Live overview of doctors and patients · updated ${updated}`}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((tile, i) => (
          <StatCard
            key={tile.label}
            {...tile}
            className="animate-fade-in-up"
            style={{ animationDelay: `${i * 60}ms` }}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartCard
          title="Patient registrations"
          subtitle="Daily totals over the last 30 days"
          icon={TrendingUp}
          loading={false}
          className="lg:col-span-2 animate-fade-in-up"
          empty={stats.dailyStats.length === 0 ? "Register a patient to see the daily trend." : undefined}
          table={
            <div className="max-h-[300px] overflow-y-auto scrollbar-thin">
              <ChartTable
                headers={["Date", "Registrations"]}
                rows={stats.dailyStats.map((d) => ({
                  key: d.date,
                  cells: [dayLabel(d.date), d.count],
                }))}
              />
            </div>
          }
        >
          <DailyRegistrationsChart data={stats.dailyStats} />
        </ChartCard>

        <ChartCard
          title="Doctors by specialization"
          subtitle="Where the network is strongest"
          icon={Stethoscope}
          loading={false}
          className="animate-fade-in-up"
          empty={stats.doctorsBySpecialization.length === 0 ? "Add doctors to see the specialization mix." : undefined}
          table={
            <ChartTable
              headers={["Specialization", "Doctors"]}
              rows={stats.doctorsBySpecialization.map((d) => ({
                key: d.name,
                cells: [d.name, d.count],
              }))}
            />
          }
        >
          <CategoryDonut data={stats.doctorsBySpecialization} unit="doctors" />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartCard
          title="Patients per doctor"
          subtitle={`Top ${stats.patientsPerDoctor.length} by patient count`}
          icon={Users}
          loading={false}
          className="lg:col-span-2 animate-fade-in-up"
          empty={stats.patientsPerDoctor.length === 0 ? "Add patients under a doctor to compare workloads." : undefined}
          table={
            <div className="max-h-[300px] overflow-y-auto scrollbar-thin">
              <ChartTable
                headers={["Doctor", "Specialization", "Patients"]}
                rows={stats.patientsPerDoctor.map((d) => ({
                  key: d.doctorId || d.doctor,
                  cells: [d.doctor, d.specialization, d.count],
                }))}
              />
            </div>
          }
        >
          <PatientsPerDoctorChart
            data={stats.patientsPerDoctor.map((d) => ({
              name: d.doctor,
              count: d.count,
            }))}
          />
        </ChartCard>

        <ChartCard
          title="Patient demographics"
          subtitle="Gender split across the network"
          icon={UserPlus}
          loading={false}
          className="animate-fade-in-up"
          empty={stats.genderDist.length === 0 ? "Patient demographics will appear here." : undefined}
          table={
            <ChartTable
              headers={["Gender", "Patients"]}
              rows={stats.genderDist.map((d) => ({
                key: d.name,
                cells: [d.name, d.count],
              }))}
            />
          }
        >
          <CategoryDonut data={stats.genderDist} unit="patients" />
        </ChartCard>
      </div>

      {weekDelta && (
        <div className="card flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-ink">Momentum</p>
            <p className="mt-0.5 text-sm text-ink-secondary">
              <span
                className={`font-semibold ${weekDelta.up ? "text-success-ink" : "text-danger"}`}
              >
                {weekDelta.up ? "+" : ""}
                {weekDelta.pct}%
              </span>{" "}
              patient registrations week-over-week
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1.5 rounded-xl border border-ink/10 bg-surface px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-primary/40 hover:text-primary-deep"
            >
              Manage doctors <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link
              href="/patients"
              className="inline-flex items-center gap-1.5 rounded-xl border border-ink/10 bg-surface px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-primary/40 hover:text-primary-deep"
            >
              Manage patients <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
