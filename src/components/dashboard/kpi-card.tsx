import type { ComponentType, SVGProps } from "react";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";

import { FrostedCard } from "@/components/common/frosted-card";
import { cn } from "@/lib/utils";

export type KpiTone = "primary" | "secondary" | "success" | "warning";

const toneIconColor: Record<KpiTone, string> = {
  primary: "text-brand-primary",
  secondary: "text-brand-secondary",
  success: "text-brand-success",
  warning: "text-on-surface",
};

export type KpiCardProps = {
  label: string;
  value: string;
  /** Percentage change vs previous period; negative is shown as a fall */
  delta?: number;
  /** Free-form context (e.g. "actives / total") shown when delta is omitted */
  hint?: string;
  /** Tooltip for the value (rendered as title attr) */
  tooltip?: string;
  tone?: KpiTone;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export function KpiCard({
  label,
  value,
  delta,
  hint,
  tooltip,
  tone = "primary",
  icon: Icon,
}: KpiCardProps) {
  return (
    <FrostedCard className="flex items-start justify-between p-4">
      <div className="min-w-0">
        <p className="text-on-surface-variant truncate text-xs">{label}</p>
        <p
          className="tabular-nums mt-1 text-2xl font-medium tracking-tight"
          title={tooltip}
        >
          {value}
        </p>
        <div className="mt-1.5 flex items-center gap-1.5">
          {typeof delta === "number" ? <DeltaPill delta={delta} /> : null}
          {hint ? (
            <span className="text-on-surface-variant text-xs">{hint}</span>
          ) : null}
        </div>
      </div>
      <Icon className={cn("size-5 shrink-0 stroke-[1.5]", toneIconColor[tone])} />
    </FrostedCard>
  );
}

function DeltaPill({ delta }: { delta: number }) {
  const rounded = Math.round(delta * 10) / 10;
  if (rounded === 0) {
    return (
      <span className="text-on-surface-variant inline-flex items-center gap-0.5 text-xs">
        <Minus className="size-3" /> 0 %
      </span>
    );
  }
  const positive = rounded > 0;
  const Icon = positive ? ArrowUp : ArrowDown;
  return (
    <span
      className={cn(
        "tabular-nums inline-flex items-center gap-0.5 text-xs",
        positive ? "text-brand-success" : "text-brand-error",
      )}
    >
      <Icon className="size-3" /> {Math.abs(rounded).toFixed(1).replace(".", ",")} %
    </span>
  );
}
