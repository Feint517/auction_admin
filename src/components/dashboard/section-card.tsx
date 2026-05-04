import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { FrostedCard } from "@/components/common/frosted-card";
import { cn } from "@/lib/utils";

export function SectionCard({
  title,
  description,
  href,
  hrefLabel = "Voir tout",
  children,
  className,
}: {
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <FrostedCard className={cn("flex flex-col gap-3 p-4", className)}>
      <header className="flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-sm font-medium tracking-tight">{title}</h2>
          {description ? (
            <p className="text-on-surface-variant mt-0.5 truncate text-xs">
              {description}
            </p>
          ) : null}
        </div>
        {href ? (
          <Link
            href={href}
            className="text-brand-primary hover:text-brand-primary inline-flex items-center gap-0.5 text-xs hover:underline"
          >
            {hrefLabel}
            <ArrowRight className="size-3" />
          </Link>
        ) : null}
      </header>
      {children}
    </FrostedCard>
  );
}
