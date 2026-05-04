import type { ComponentType, ReactNode, SVGProps } from "react";

import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-outline-variant/60 bg-surface-container-low/40 flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-10 text-center",
        className,
      )}
    >
      {Icon ? (
        <Icon
          aria-hidden
          className="text-on-surface-variant mb-3 size-6 stroke-[1.5]"
        />
      ) : null}
      <p className="text-sm font-medium tracking-tight">{title}</p>
      {description ? (
        <p className="text-on-surface-variant mt-1 max-w-sm text-xs">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
