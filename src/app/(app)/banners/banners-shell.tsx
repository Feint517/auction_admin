"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, List } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BannerCard } from "@/components/banners/banner-card";
import { BannerTable } from "@/components/banners/banner-table";
import {
  StatusPill,
  bannerStatusTone,
} from "@/components/common/status-pill";
import { BANNER_STATUS_LABELS } from "@/lib/constants";
import type { Banner, BannerStatus } from "@/types";

export function BannersShell({ banners }: { banners: Banner[] }) {
  const [view, setView] = useState<"grid" | "table">("grid");
  const [filter, setFilter] = useState<"all" | BannerStatus>("all");

  const filtered = useMemo(
    () =>
      filter === "all" ? banners : banners.filter((b) => b.status === filter),
    [banners, filter],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: banners.length };
    for (const b of banners) c[b.status] = (c[b.status] ?? 0) + 1;
    return c;
  }, [banners]);

  const filterOptions: { key: "all" | BannerStatus; label: string }[] = [
    { key: "all", label: "Toutes" },
    { key: "active", label: BANNER_STATUS_LABELS.active },
    { key: "scheduled", label: BANNER_STATUS_LABELS.scheduled },
    { key: "draft", label: BANNER_STATUS_LABELS.draft },
    { key: "disabled", label: BANNER_STATUS_LABELS.disabled },
    { key: "expired", label: BANNER_STATUS_LABELS.expired },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterOptions.map((opt) => {
            const active = filter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setFilter(opt.key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors",
                  active
                    ? "border-brand-primary/30 bg-brand-primary/10 text-brand-primary"
                    : "border-outline-variant text-on-surface-variant hover:bg-surface-container-low",
                )}
              >
                {opt.key === "all" ? null : (
                  <StatusPill
                    tone={bannerStatusTone(opt.key as BannerStatus)}
                    className="px-1.5 py-0"
                  >
                    {" "}
                  </StatusPill>
                )}
                {opt.label}
                <span className="text-on-surface-variant tabular-nums">
                  {counts[opt.key] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-1 rounded-2xl border border-outline-variant p-0.5">
          <Button
            size="icon-sm"
            variant={view === "grid" ? "default" : "ghost"}
            aria-label="Vue grille"
            onClick={() => setView("grid")}
          >
            <LayoutGrid />
          </Button>
          <Button
            size="icon-sm"
            variant={view === "table" ? "default" : "ghost"}
            aria-label="Vue tableau"
            onClick={() => setView("table")}
          >
            <List />
          </Button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((b) => (
            <BannerCard key={b.id} banner={b} />
          ))}
          {filtered.length === 0 ? (
            <p className="text-on-surface-variant col-span-full py-10 text-center text-sm">
              Aucune bannière dans cette catégorie.
            </p>
          ) : null}
        </div>
      ) : (
        <BannerTable banners={filtered} />
      )}
    </div>
  );
}
