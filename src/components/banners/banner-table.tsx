"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/common/data-table";
import {
  StatusPill,
  bannerStatusTone,
} from "@/components/common/status-pill";
import { BANNER_STATUS_LABELS } from "@/lib/constants";
import { formatDateFR } from "@/lib/formatters/date";
import type { Banner, BannerStatus } from "@/types";

export function BannerTable({ banners }: { banners: Banner[] }) {
  const columns: ColumnDef<Banner>[] = useMemo(
    () => [
      {
        id: "image",
        header: "",
        cell: ({ row }) => (
          <div
            className="size-12 rounded-2xl border border-outline-variant"
            style={{
              backgroundImage: `url(${row.original.imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ),
        enableSorting: false,
      },
      {
        id: "internalTitle",
        header: "Titre interne",
        accessorFn: (b) => b.internalTitle,
        cell: ({ row }) => (
          <Link
            href={`/banners/${row.original.id}`}
            className="hover:text-brand-primary text-sm font-medium"
          >
            {row.original.internalTitle}
          </Link>
        ),
      },
      {
        accessorKey: "position",
        header: "Pos.",
        meta: { align: "center" },
        cell: ({ getValue }) => {
          const v = getValue() as number | null;
          return <span className="text-xs">{v ?? "auto"}</span>;
        },
      },
      {
        accessorKey: "startsAt",
        header: "Début",
        cell: ({ getValue }) => (
          <span className="text-on-surface-variant text-xs">
            {formatDateFR(String(getValue()))}
          </span>
        ),
      },
      {
        accessorKey: "endsAt",
        header: "Fin",
        cell: ({ getValue }) => (
          <span className="text-on-surface-variant text-xs">
            {formatDateFR(String(getValue()))}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Statut",
        cell: ({ getValue }) => {
          const s = getValue() as BannerStatus;
          return (
            <StatusPill tone={bannerStatusTone(s)} withDot>
              {BANNER_STATUS_LABELS[s]}
            </StatusPill>
          );
        },
      },
      {
        id: "metrics",
        header: "Métriques",
        accessorFn: (b) => b.impressions ?? 0,
        meta: { align: "right" },
        cell: ({ row }) => {
          const b = row.original;
          if (b.impressions === undefined) {
            return (
              <span className="text-on-surface-variant text-xs">—</span>
            );
          }
          const ctr =
            b.impressions > 0 && b.clicks
              ? ((b.clicks / b.impressions) * 100).toFixed(1).replace(".", ",")
              : "0,0";
          return (
            <span className="text-xs">
              {b.impressions.toLocaleString("fr-FR")} impr. · {ctr}% CTR
            </span>
          );
        },
      },
    ],
    [],
  );

  return (
    <DataTable
      data={banners}
      columns={columns}
      emptyTitle="Aucune bannière"
      emptyDescription="Créez votre première bannière pour la voir ici."
    />
  );
}
