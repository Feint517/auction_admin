"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

import { ClientOnly } from "@/components/common/client-only";
import { Skeleton } from "@/components/ui/skeleton";

export type TimeseriesPoint = {
  date: string;
  signups: number;
  listings: number;
};

export function TimeseriesChart({ data }: { data: TimeseriesPoint[] }) {
  const formatted = data.map((d) => ({
    ...d,
    label: format(new Date(d.date), "d MMM", { locale: fr }),
  }));

  return (
    <div className="h-56 w-full">
      <ClientOnly fallback={<Skeleton className="h-full w-full rounded-2xl" />}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={formatted}
          margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="grad-signups" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="grad-listings" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--brand-secondary)" stopOpacity={0.25} />
              <stop offset="100%" stopColor="var(--brand-secondary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            stroke="var(--outline-variant)"
            strokeDasharray="2 4"
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "var(--on-surface-variant)" }}
            interval="preserveStartEnd"
            minTickGap={32}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "var(--on-surface-variant)" }}
            width={30}
            allowDecimals={false}
          />
          <Tooltip
            cursor={{ stroke: "var(--outline)", strokeDasharray: "2 4" }}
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
          <Legend
            iconSize={8}
            wrapperStyle={{ fontSize: 11, color: "var(--on-surface-variant)" }}
          />
          <Area
            type="monotone"
            dataKey="signups"
            name="Inscriptions"
            stroke="var(--brand-primary)"
            strokeWidth={2}
            fill="url(#grad-signups)"
          />
          <Area
            type="monotone"
            dataKey="listings"
            name="Annonces"
            stroke="var(--brand-secondary)"
            strokeWidth={2}
            fill="url(#grad-listings)"
          />
        </AreaChart>
      </ResponsiveContainer>
      </ClientOnly>
    </div>
  );
}
