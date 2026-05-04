"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { NAV_SECTIONS } from "@/lib/constants";

/**
 * Floating, pill-shaped, icon-only sidebar.
 * Detached from the viewport edge with `top-3 bottom-3 left-3`, fixed at w-16.
 * Labels live as `sr-only` text + a `title` tooltip so screen readers and
 * mouse users can still discover the destination.
 */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Navigation principale"
      className={cn(
        "fixed top-3 bottom-3 left-3 z-30",
        "hidden w-16 flex-col overflow-hidden",
        "rounded-full",
        "border-outline-variant/60 bg-surface/75 border shadow-sm backdrop-blur-xl",
        "md:flex",
      )}
    >
      <nav className="scrollbar-thin flex-1 overflow-x-hidden overflow-y-auto px-2 py-4">
        {NAV_SECTIONS.map((section, i) => (
          <ul
            key={i}
            className={cn(
              "space-y-1",
              i > 0 &&
                "border-outline-variant/60 mt-3 border-t pt-3",
            )}
            aria-label={section.heading}
          >
            {section.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(pathname, item);
              return (
                <li key={item.href} className="flex justify-center">
                  <Link
                    href={item.href}
                    data-active={active || undefined}
                    title={item.label}
                    aria-label={item.label}
                    className={cn(
                      "grid size-10 place-items-center rounded-full transition-colors duration-150",
                      "text-on-surface/80 hover:bg-surface-container-low hover:text-on-surface",
                      "data-[active]:bg-brand-primary/10 data-[active]:text-brand-primary",
                    )}
                  >
                    <Icon
                      aria-hidden
                      className="size-[18px] stroke-[1.5]"
                    />
                    <span className="sr-only">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
      </nav>
    </aside>
  );
}

function isActive(
  pathname: string,
  item: { href: string; match?: string },
): boolean {
  if (!item.match) return pathname === item.href;
  if (item.match === "/listings") {
    const inListings =
      pathname === "/listings" || pathname.startsWith("/listings/");
    const inServices = pathname.startsWith("/listings/services");
    return inListings && !inServices;
  }
  return pathname === item.match || pathname.startsWith(`${item.match}/`);
}
