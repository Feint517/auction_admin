"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { ClientOnly } from "@/components/common/client-only";
import { Skeleton } from "@/components/ui/skeleton";

export type CategorySlice = {
  key: string;
  label: string;
  value: number;
};

const PALETTE = [
  "var(--brand-primary)",
  "var(--brand-secondary)",
  "var(--brand-success)",
  "var(--brand-warning)",
  "var(--on-surface-variant)",
  "var(--brand-info)",
];

export function CategoryDonut({ data }: { data: CategorySlice[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="flex h-56 items-center gap-4">
      <div className="relative h-full w-32 shrink-0">
        <ClientOnly fallback={<Skeleton className="h-full w-full rounded-full" />}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--outline-variant)",
                borderRadius: 8,
                fontSize: 12,
                padding: "6px 8px",
              }}
              labelStyle={{ color: "var(--on-surface)" }}
              itemStyle={{ color: "var(--on-surface)" }}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              innerRadius={36}
              outerRadius={56}
              paddingAngle={2}
              stroke="var(--surface)"
              strokeWidth={2}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        </ClientOnly>
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="text-center leading-tight">
            <p className="tabular-nums text-base font-medium">{total}</p>
            <p className="text-on-surface-variant text-[10px]">total</p>
          </div>
        </div>
      </div>
      <ul className="flex-1 space-y-1.5 text-xs">
        {data.map((d, i) => (
          <li key={d.key} className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full"
                style={{ background: PALETTE[i % PALETTE.length] }}
              />
              <span className="text-on-surface truncate">{d.label}</span>
            </span>
            <span className="text-on-surface-variant tabular-nums">
              {d.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
