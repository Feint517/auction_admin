"use client";

import Link from "next/link";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { FrostedCard } from "@/components/common/frosted-card";
import {
  StatusPill,
  listingStatusTone,
  reportStatusTone,
  userStatusTone,
} from "@/components/common/status-pill";
import { EmptyState } from "@/components/common/empty-state";
import {
  LISTING_STATUS_LABELS,
  REPORT_STATUS_LABELS,
  USER_STATUS_LABELS,
} from "@/lib/constants";
import { formatDateFR, formatDateTimeFR } from "@/lib/formatters/date";
import { formatXAF } from "@/lib/formatters/currency";
import type { Listing, Report, User } from "@/types";
import { Inbox } from "lucide-react";

export function UserTabs({
  user,
  items,
  services,
  reports,
}: {
  user: User;
  items: Listing[];
  services: Listing[];
  reports: Report[];
}) {
  return (
    <Tabs defaultValue="profile" className="w-full">
      <TabsList variant="line" className="border-outline-variant border-b">
        <TabsTrigger value="profile">Profil</TabsTrigger>
        <TabsTrigger value="items">Annonces ({items.length})</TabsTrigger>
        <TabsTrigger value="services">Services ({services.length})</TabsTrigger>
        <TabsTrigger value="reports">
          Signalements ({reports.length})
        </TabsTrigger>
        <TabsTrigger value="history">Historique</TabsTrigger>
      </TabsList>

      <TabsContent value="profile" className="pt-4">
        <FrostedCard className="p-5">
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            <Field label="Nom complet" value={user.fullName} />
            <Field label="Téléphone" value={user.phone} />
            <Field label="E-mail" value={user.email ?? "—"} />
            <Field label="Ville" value={user.city} />
            <Field label="KYC" value={user.kycStatus} />
            <Field
              label="Statut"
              value={
                <StatusPill tone={userStatusTone(user.status)} withDot>
                  {USER_STATUS_LABELS[user.status]}
                </StatusPill>
              }
            />
            <Field
              label="Inscrit le"
              value={formatDateTimeFR(user.createdAt)}
            />
            <Field
              label="Dernière connexion"
              value={
                user.lastLoginAt ? formatDateTimeFR(user.lastLoginAt) : "—"
              }
            />
          </dl>
        </FrostedCard>
      </TabsContent>

      <TabsContent value="items" className="pt-4">
        <ListingList listings={items} />
      </TabsContent>

      <TabsContent value="services" className="pt-4">
        <ListingList listings={services} />
      </TabsContent>

      <TabsContent value="reports" className="pt-4">
        {reports.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="Aucun signalement"
            description="Cet utilisateur n'a fait l'objet d'aucun signalement."
          />
        ) : (
          <FrostedCard className="divide-outline-variant/60 -mt-px divide-y p-0">
            {reports.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-sm">{r.reason}</p>
                  <p className="text-on-surface-variant mt-0.5 text-[11px]">
                    {r.targetType} · {formatDateFR(r.createdAt)}
                  </p>
                </div>
                <StatusPill tone={reportStatusTone(r.status)}>
                  {REPORT_STATUS_LABELS[r.status]}
                </StatusPill>
              </div>
            ))}
          </FrostedCard>
        )}
      </TabsContent>

      <TabsContent value="history" className="pt-4">
        <EmptyState
          icon={Inbox}
          title="Historique des actions"
          description="Les actions administratives effectuées sur ce compte apparaîtront ici."
        />
      </TabsContent>
    </Tabs>
  );
}

function Field({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-on-surface-variant text-[11px] tracking-wide uppercase">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm">{value}</dd>
    </div>
  );
}

function ListingList({ listings }: { listings: Listing[] }) {
  if (listings.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title="Aucune annonce"
        description="Cet utilisateur n'a publié aucune annonce."
      />
    );
  }
  return (
    <FrostedCard className="divide-outline-variant/60 divide-y p-0">
      {listings.map((l) => (
        <Link
          key={l.id}
          href={`/listings/${l.id}`}
          className="hover:bg-surface-container-low/60 flex items-center gap-3 px-4 py-3 transition-colors"
        >
          <div className="bg-surface-container-low border-outline-variant size-10 shrink-0 rounded-2xl border" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{l.title}</p>
            <p className="text-on-surface-variant truncate text-[11px]">
              {l.city} · {formatDateFR(l.createdAt)}
            </p>
          </div>
          <span className="tabular-nums shrink-0 text-xs font-medium">
            {formatXAF(l.priceXaf)}
          </span>
          <StatusPill tone={listingStatusTone(l.status)}>
            {LISTING_STATUS_LABELS[l.status]}
          </StatusPill>
        </Link>
      ))}
    </FrostedCard>
  );
}

