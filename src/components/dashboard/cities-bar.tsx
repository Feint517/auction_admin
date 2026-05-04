"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ClientOnly } from "@/components/common/client-only";
import { Skeleton } from "@/components/ui/skeleton";

export type CityDatum = { city: string; value: number };

export function CitiesBar({ data }: { data: CityDatum[] }) {
  return (
    <div className="h-56 w-full">
      <ClientOnly fallback={<Skeleton className="h-full w-full rounded-2xl" />}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
          barCategoryGap={6}
        >
          <CartesianGrid
            stroke="var(--outline-variant)"
            strokeDasharray="2 4"
            horizontal={false}
          />
          <XAxis
            type="number"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "var(--on-surface-variant)" }}
          />
          <YAxis
            type="category"
            dataKey="city"
            tickLine={false}
            axisLine={false}
            width={80}
            tick={{ fontSize: 11, fill: "var(--on-surface)" }}
          />
          <Tooltip
            cursor={{ fill: "var(--surface-container-low)" }}
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--outline-variant)",
              borderRadius: 8,
              fontSize: 12,
              padding: "6px 8px",
            }}
            itemStyle={{ color: "var(--on-surface)" }}
            labelStyle={{ color: "var(--on-surface)" }}
          />
          <Bar
            dataKey="value"
            name="Annonces actives"
            fill="var(--brand-primary)"
            radius={[0, 4, 4, 0]}
            barSize={14}
          />
        </BarChart>
      </ResponsiveContainer>
      </ClientOnly>
    </div>
  );
}
