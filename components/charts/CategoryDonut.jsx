"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import ChartTooltip from "./Tooltip";
import { useChartTheme } from "@/hooks/useChartTheme";
import { compactNumber } from "@/lib/utils";

const inner = 70;
const outer = 100;

export function CategoryDonut({ data, unit = "total" }) {
  const t = useChartTheme();
  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <div>
      <div className="relative h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<ChartTooltip />} />
            <Pie
              data={data}
              dataKey="count"
              nameKey="name"
              innerRadius={inner}
              outerRadius={outer}
              paddingAngle={data.length > 1 ? 2 : 0}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={false}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={t.slots[index % t.slots.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-2xl font-semibold tracking-tight text-ink">
            {compactNumber(total)}
          </p>
          <p className="text-xs text-ink-muted">{unit}</p>
        </div>
      </div>

      <ul className="mt-2 space-y-1.5">
        {data.map((entry, index) => (
          <li key={entry.name} className="flex items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 rounded-[3px]"
              style={{ backgroundColor: t.slots[index % t.slots.length] }}
              aria-hidden
            />
            <span className="min-w-0 flex-1 truncate text-ink-secondary">{entry.name}</span>
            <span className="font-medium text-ink tabular">{entry.count}</span>
            <span className="w-10 text-right text-ink-muted tabular">
              {Math.round((entry.count / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryDonut;
