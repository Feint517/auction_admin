"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

const order = ["light", "dark", "system"] as const;
type Mode = (typeof order)[number];

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Standard mount-detection pattern; the lint rule is over-eager here.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  React.useEffect(() => setMounted(true), []);

  // Gate every theme-dependent value behind `mounted`. `next-themes` returns
  // undefined on SSR but the actual theme on the client immediately after
  // hydration, which produces aria-label / title mismatches.
  const current: Mode = mounted ? ((theme as Mode) ?? "system") : "system";
  const next: Mode = order[(order.indexOf(current) + 1) % order.length];

  const Icon = !mounted
    ? Sun
    : current === "system"
      ? Monitor
      : resolvedTheme === "dark"
        ? Moon
        : Sun;

  const label = !mounted
    ? "Thème"
    : current === "system"
      ? "Système"
      : current === "dark"
        ? "Mode sombre"
        : "Mode clair";

  // `key` on the icon retriggers the enter animation each time the active
  // theme (and therefore the rendered icon) changes.
  const iconKey = !mounted
    ? "boot"
    : current === "system"
      ? "system"
      : resolvedTheme;

  return (
    <Button
      variant="outline"
      size="icon-sm"
      onClick={() => setTheme(next)}
      aria-label={mounted ? `Changer le thème (actuel : ${label})` : "Changer le thème"}
      title={label}
      suppressHydrationWarning
    >
      <Icon
        key={iconKey}
        className="animate-in fade-in-0 zoom-in-90 duration-150 ease-out"
      />
    </Button>
  );
}
