import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function FrostedCard({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="frosted-card"
      className={cn(
        "border-outline-variant/60 bg-surface-container-high/70 rounded-3xl border p-4 backdrop-blur-md",
        "shadow-[0_1px_0_0_color-mix(in_oklab,var(--surface)_80%,white_20%)]",
        className,
      )}
      {...props}
    />
  );
}
