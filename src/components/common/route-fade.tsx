"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Wraps page content and re-runs a fade-in + small slide-up animation on
 * every pathname change. Cheap visual continuity without a full
 * view-transition. The `key` prop on a child remounts it whenever the
 * pathname changes, which retriggers the CSS animation.
 */
export function RouteFade({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div
      key={pathname}
      className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200 ease-out"
    >
      {children}
    </div>
  );
}
