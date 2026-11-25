"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartTooltip from "./Tooltip";
import { useChartTheme } from "@/hooks/useChartTheme";

const dayLabel = (value) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

export function DailyRegistrationsChart({ data }) {
  const t = useChartTheme();

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
          <CartesianGrid vertical={false} stroke={t.grid} strokeWidth={1} />
          <XAxis
            dataKey="date"
            tick={{ fill: t.tick, fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: t.axis }}
            tickFormatter={dayLabel}
            tickMargin={8}
            minTickGap={32}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: t.tick, fontSize: 11, fontVariantNumeric: "tabular-nums" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={{ stroke: t.axis, strokeWidth: 1 }}
            content={
              <ChartTooltip
                formatter={(value) => `${value} patient${value === 1 ? "" : "s"}`}
                labelFormatter={dayLabel}
              />
            }
          />
          <Area
            type="monotone"
            dataKey="count"
            name="Registrations"
            stroke={t.series}
            strokeWidth={2}
            fill={t.series}
            fillOpacity={0.1}
            activeDot={{ r: 4, strokeWidth: 2, stroke: t.grid }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DailyRegistrationsChart;
