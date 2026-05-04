"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Renders children only after mount on the client. Useful for libraries
 * (e.g. Recharts) that read DOM dimensions and warn during SSR.
 */
export function ClientOnly({
  children,
  fallback = null,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  // Standard mount-detection pattern; the lint rule is over-eager here.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  return <>{mounted ? children : fallback}</>;
}
