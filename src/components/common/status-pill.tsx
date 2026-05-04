import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type StatusTone =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "muted"
  | "neutral";

const toneClasses: Record<StatusTone, string> = {
  primary: "bg-brand-primary/10 text-brand-primary border-brand-primary/20",
  secondary:
    "bg-brand-secondary/10 text-brand-secondary border-brand-secondary/20",
  success: "bg-brand-success/10 text-brand-success border-brand-success/20",
  warning: "bg-brand-warning/15 text-on-surface border-brand-warning/30",
  error: "bg-brand-error/10 text-brand-error border-brand-error/20",
  info: "bg-brand-info/10 text-brand-info border-brand-info/20",
  muted:
    "bg-surface-container-low text-on-surface-variant border-outline-variant",
  neutral:
    "bg-surface-container-low text-on-surface border-outline-variant",
};

export type StatusPillProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: StatusTone;
  /** Show a small leading dot — useful when paired with neutral text colors */
  withDot?: boolean;
};

export function StatusPill({
  tone = "muted",
  withDot = false,
  className,
  children,
  ...props
}: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {withDot ? (
        <span
          aria-hidden
          className={cn("inline-block size-1.5 rounded-full", dotBg(tone))}
        />
      ) : null}
      {children}
    </span>
  );
}

function dotBg(tone: StatusTone): string {
  switch (tone) {
    case "primary":
      return "bg-brand-primary";
    case "secondary":
      return "bg-brand-secondary";
    case "success":
      return "bg-brand-success";
    case "warning":
      return "bg-brand-warning";
    case "error":
      return "bg-brand-error";
    case "info":
      return "bg-brand-info";
    case "muted":
      return "bg-on-surface-variant";
    case "neutral":
      return "bg-on-surface";
  }
}

/* Convenience tone resolvers for our status enums */

export function userStatusTone(s: string): StatusTone {
  switch (s) {
    case "active":
      return "success";
    case "suspended":
      return "warning";
    case "banned":
      return "error";
    default:
      return "muted";
  }
}

export function listingStatusTone(s: string): StatusTone {
  switch (s) {
    case "active":
      return "success";
    case "suspended":
      return "error";
    case "out_of_stock":
      return "warning";
    case "expired":
      return "muted";
    default:
      return "muted";
  }
}

export function bannerStatusTone(s: string): StatusTone {
  switch (s) {
    case "active":
      return "success";
    case "scheduled":
      return "info";
    case "expired":
      return "muted";
    case "disabled":
      return "error";
    case "draft":
      return "warning";
    default:
      return "muted";
  }
}

export function reportStatusTone(s: string): StatusTone {
  switch (s) {
    case "pending":
      return "warning";
    case "resolved":
      return "success";
    case "rejected":
      return "muted";
    default:
      return "muted";
  }
}
