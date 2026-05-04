import { cn } from "@/lib/utils";

export function AvatarInitials({
  name,
  size = "sm",
  tone = "primary",
  className,
}: {
  name: string;
  size?: "xs" | "sm" | "md" | "lg";
  tone?: "primary" | "secondary" | "neutral";
  className?: string;
}) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("");

  const sizes: Record<typeof size, string> = {
    xs: "size-6 text-[10px]",
    sm: "size-8 text-[11px]",
    md: "size-10 text-xs",
    lg: "size-14 text-sm",
  };
  const tones: Record<typeof tone, string> = {
    primary: "bg-brand-primary/10 text-brand-primary border-brand-primary/20",
    secondary:
      "bg-brand-secondary/10 text-brand-secondary border-brand-secondary/20",
    neutral:
      "bg-surface-container-high text-on-surface border-outline-variant",
  };

  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full border font-medium",
        sizes[size],
        tones[tone],
        className,
      )}
    >
      {initials || "?"}
    </span>
  );
}
