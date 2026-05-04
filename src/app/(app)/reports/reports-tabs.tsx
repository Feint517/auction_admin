"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { DataTable } from "@/components/common/data-table";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import {
  StatusPill,
  reportStatusTone,
} from "@/components/common/status-pill";
import { REPORT_STATUS_LABELS } from "@/lib/constants";
import { formatDateTimeFR } from "@/lib/formatters/date";
import type { Listing, Report, User } from "@/types";

type Row = {
  report: Report;
  reporter: User | undefined;
  listing?: Listing;
  user?: User;
};

export function ReportsTabs({
  listingsReports,
  usersReports,
  servicesReports,
}: {
  listingsReports: Row[];
  usersReports: Row[];
  servicesReports: Row[];
}) {
  return (
    <Tabs defaultValue="listings" className="w-full">
      <TabsList variant="line" className="border-outline-variant border-b">
        <TabsTrigger value="listings">
          Annonces signalées ({listingsReports.length})
        </TabsTrigger>
        <TabsTrigger value="users">
          Utilisateurs signalés ({usersReports.length})
        </TabsTrigger>
        <TabsTrigger value="services">
          Services signalés ({servicesReports.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="listings" className="pt-4">
        <ReportTable rows={listingsReports} variant="listing" />
      </TabsContent>
      <TabsContent value="users" className="pt-4">
        <ReportTable rows={usersReports} variant="user" />
      </TabsContent>
      <TabsContent value="services" className="pt-4">
        <ReportTable rows={servicesReports} variant="service" />
      </TabsContent>
    </Tabs>
  );
}

function ReportTable({
  rows,
  variant,
}: {
  rows: Row[];
  variant: "listing" | "user" | "service";
}) {
  const columns: ColumnDef<Row>[] = useMemo(
    () => [
      {
        id: "target",
        header: "Cible",
        accessorFn: (r) => r.listing?.title ?? r.user?.fullName ?? "—",
        cell: ({ row }) => {
          const r = row.original;
          if (r.listing) {
            return (
              <Link
                href={`/listings/${r.listing.id}`}
                className="hover:text-brand-primary text-sm font-medium"
              >
                {r.listing.title}
              </Link>
            );
          }
          if (r.user) {
            return (
              <Link
                href={`/users/${r.user.id}`}
                className="hover:text-brand-primary text-sm font-medium"
              >
                {r.user.fullName}
              </Link>
            );
          }
          return <span className="text-on-surface-variant text-xs">—</span>;
        },
      },
      {
        id: "reason",
        header: "Raison",
        accessorFn: (r) => r.report.reason,
        cell: ({ row }) => (
          <span className="text-xs">{row.original.report.reason}</span>
        ),
      },
      {
        id: "reporter",
        header: "Signalé par",
        accessorFn: (r) => r.reporter?.fullName ?? "—",
        cell: ({ row }) => (
          <span className="text-on-surface-variant text-xs">
            {row.original.reporter?.fullName ?? "Anonyme"}
          </span>
        ),
      },
      {
        id: "createdAt",
        header: "Date",
        accessorFn: (r) => r.report.createdAt,
        cell: ({ row }) => (
          <span className="text-on-surface-variant text-xs">
            {formatDateTimeFR(row.original.report.createdAt)}
          </span>
        ),
      },
      {
        id: "status",
        header: "Statut",
        accessorFn: (r) => r.report.status,
        cell: ({ row }) => (
          <StatusPill tone={reportStatusTone(row.original.report.status)}>
            {REPORT_STATUS_LABELS[row.original.report.status]}
          </StatusPill>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) =>
          row.original.report.status === "pending" ? (
            <div className="flex items-center justify-end gap-1.5">
              <ConfirmDialog
                trigger={
                  <Button variant="outline" size="xs">
                    Rejeter
                  </Button>
                }
                title="Rejeter ce signalement ?"
                description="Le signalement sera marqué comme rejeté."
                onConfirm={async () => {

                }}
              />
              <ConfirmDialog
                trigger={
                  <Button
                    variant={variant === "user" ? "destructive" : "default"}
                    size="xs"
                  >
                    {variant === "user" ? "Bannir" : "Suspendre"}
                  </Button>
                }
                title={
                  variant === "user"
                    ? "Bannir cet utilisateur ?"
                    : "Suspendre cette annonce ?"
                }
                destructive={variant === "user"}
                onConfirm={async () => {

                }}
              />
            </div>
          ) : null,
      },
    ],
    [variant],
  );

  return (
    <DataTable
      data={rows}
      columns={columns}
      emptyTitle="Aucun signalement"
      emptyDescription="Aucun signalement dans cette catégorie."
    />
  );
}
