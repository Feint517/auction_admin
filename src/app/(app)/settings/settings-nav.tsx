"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ScrollText,
  Settings2,
  ShieldCheck,
  UserCog,
} from "lucide-react";

import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/settings/profile", label: "Profil", icon: UserCog },
  { href: "/settings/admins", label: "Administrateurs", icon: ShieldCheck },
  { href: "/settings/general", label: "Général", icon: Settings2 },
  { href: "/settings/notifications", label: "Notifications", icon: Bell },
  { href: "/settings/audit-log", label: "Journal d'audit", icon: ScrollText },
];

export function SettingsNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Navigation des réglages">
      <ul className="space-y-0.5">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                data-active={active || undefined}
                className={cn(
                  "flex h-8 items-center gap-2 rounded-2xl px-2 text-sm",
                  "text-on-surface/85 hover:bg-surface-container-low hover:text-on-surface",
                  "data-[active]:bg-brand-primary/10 data-[active]:text-brand-primary",
                )}
              >
                <Icon className="size-4 stroke-[1.5]" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
