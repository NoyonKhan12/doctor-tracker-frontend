"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";
import ChartTooltip from "./Tooltip";
import { useChartTheme } from "@/hooks/useChartTheme";

export function PatientsPerDoctorChart({ data }) {
  const t = useChartTheme();

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 40, bottom: 0, left: 0 }}
        >
          <CartesianGrid horizontal={false} stroke={t.grid} strokeWidth={1} />
          <XAxis
            type="number"
            allowDecimals={false}
            tick={{ fill: t.tick, fontSize: 11 }}
            axisLine={{ stroke: t.axis }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={150}
            tick={{ fill: t.label, fontSize: 12 }}
            axisLine={{ stroke: t.axis }}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(128, 128, 128, 0.08)" }}
            content={<ChartTooltip labelFormatter={(name) => name} />}
          />
          <Bar
            dataKey="count"
            name="Patients"
            fill={t.series}
            barSize={18}
            radius={[0, 4, 4, 0]}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="count"
              position="right"
              offset={8}
              fill={t.label}
              className="text-xs"
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PatientsPerDoctorChart;
