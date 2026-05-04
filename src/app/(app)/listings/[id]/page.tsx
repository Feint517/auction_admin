import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Eye, MapPin, MessageCircle, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { FrostedCard } from "@/components/common/frosted-card";
import {
  StatusPill,
  listingStatusTone,
  reportStatusTone,
} from "@/components/common/status-pill";
import { EmptyState } from "@/components/common/empty-state";
import {
  CATEGORY_LABELS,
  LISTING_STATUS_LABELS,
  REPORT_STATUS_LABELS,
} from "@/lib/constants";
import {
  getListingById,
  getListingReports,
  getUserById,
} from "@/lib/mock/queries";
import {
  suspendListingAction,
  toggleFeatureListingAction,
  unpublishListingAction,
} from "@/lib/actions/mock-actions";
import { formatDateFR, formatDateTimeFR } from "@/lib/formatters/date";
import { formatXAF } from "@/lib/formatters/currency";
import { Inbox } from "lucide-react";

export default async function ListingDetailPage(
  props: PageProps<"/listings/[id]">,
) {
  const { id } = await props.params;
  const listing = await getListingById(id);
  if (!listing) notFound();

  const [seller, reports] = await Promise.all([
    getUserById(listing.sellerId),
    getListingReports(listing.id),
  ]);

  return (
    <div className="space-y-4">
      <Link
        href={listing.type === "service" ? "/listings/services" : "/listings"}
        className="text-on-surface-variant hover:text-on-surface inline-flex items-center gap-1 text-xs"
      >
        <ChevronLeft className="size-3" />{" "}
        {listing.type === "service" ? "Retour aux services" : "Retour aux annonces"}
      </Link>

      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <StatusPill tone={listingStatusTone(listing.status)} withDot>
              {LISTING_STATUS_LABELS[listing.status]}
            </StatusPill>
            {listing.isFeatured ? (
              <span className="text-brand-warning inline-flex items-center gap-1 text-xs">
                <Star className="size-3 fill-current" /> Mis en avant
              </span>
            ) : null}
          </div>
          <h1 className="mt-1 text-xl font-medium tracking-tight">
            {listing.title}
          </h1>
          <p className="text-on-surface-variant mt-1 text-xs">
            {CATEGORY_LABELS[listing.categorySlug]} ·{" "}
            <MapPin className="inline size-3" /> {listing.city} · publiée le{" "}
            {formatDateFR(listing.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ConfirmDialog
            trigger={
              <Button variant="outline" size="sm">
                {listing.isFeatured ? "Retirer du mis en avant" : "Mettre en avant"}
              </Button>
            }
            title={
              listing.isFeatured
                ? "Retirer du mis en avant ?"
                : "Mettre en avant cette annonce ?"
            }
            confirmLabel="Confirmer"
            onConfirm={toggleFeatureListingAction.bind(null, listing.id)}
          />
          <ConfirmDialog
            trigger={
              <Button variant="outline" size="sm">
                Suspendre
              </Button>
            }
            title="Suspendre cette annonce ?"
            description="L'annonce ne sera plus visible dans l'application mobile."
            confirmLabel="Suspendre"
            onConfirm={suspendListingAction.bind(null, listing.id)}
          />
          <ConfirmDialog
            trigger={
              <Button variant="destructive" size="sm">
                Dépublier
              </Button>
            }
            title="Dépublier cette annonce ?"
            description="Action irréversible — l'annonce ne sera plus accessible."
            destructive
            confirmLabel="Dépublier"
            onConfirm={unpublishListingAction.bind(null, listing.id)}
          />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* Gallery placeholder */}
        <div className="lg:col-span-2">
          <FrostedCard className="bg-surface-container-low/40 grid aspect-square place-items-center p-0">
            <p className="text-on-surface-variant text-xs">Aperçu image</p>
          </FrostedCard>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-surface-container-low border-outline-variant aspect-square rounded-2xl border"
              />
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-3">
          <FrostedCard className="p-5">
            <div className="flex items-baseline justify-between">
              <p className="tabular-nums text-2xl font-medium tracking-tight">
                {formatXAF(listing.priceXaf)}
              </p>
              <span className="text-on-surface-variant text-xs">
                Mise à jour le {formatDateFR(listing.updatedAt)}
              </span>
            </div>
            <div className="text-on-surface-variant mt-3 flex items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1">
                <Eye className="size-3" />{" "}
                {listing.viewsCount.toLocaleString("fr-FR")} vues
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="size-3" /> {listing.contactsCount} contacts
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">{listing.description}</p>
          </FrostedCard>

          <FrostedCard className="p-5">
            <h2 className="text-sm font-medium">Vendeur</h2>
            {seller ? (
              <Link
                href={`/users/${seller.id}`}
                className="hover:bg-surface-container-low/60 mt-3 flex items-center gap-3 rounded-2xl p-2 transition-colors"
              >
                <div className="bg-brand-primary/10 text-brand-primary border-brand-primary/20 grid size-10 place-items-center rounded-full border text-xs font-medium">
                  {seller.fullName
                    .split(" ")
                    .slice(0, 2)
                    .map((s) => s[0]?.toUpperCase() ?? "")
                    .join("")}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium">{seller.fullName}</p>
                  <p className="text-on-surface-variant text-[11px]">
                    {seller.phone} · {seller.city}
                  </p>
                </div>
              </Link>
            ) : (
              <p className="text-on-surface-variant mt-2 text-xs">
                Vendeur introuvable
              </p>
            )}
          </FrostedCard>

          <section>
            <h2 className="mb-2 text-sm font-medium">
              Signalements ({reports.length})
            </h2>
            {reports.length === 0 ? (
              <EmptyState
                icon={Inbox}
                title="Aucun signalement"
                description="Cette annonce n'a fait l'objet d'aucun signalement."
              />
            ) : (
              <FrostedCard className="divide-outline-variant/60 divide-y p-0">
                {reports.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm">{r.reason}</p>
                      <p className="text-on-surface-variant mt-0.5 text-[11px]">
                        Signalé le {formatDateTimeFR(r.createdAt)}
                      </p>
                    </div>
                    <StatusPill tone={reportStatusTone(r.status)}>
                      {REPORT_STATUS_LABELS[r.status]}
                    </StatusPill>
                  </div>
                ))}
              </FrostedCard>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
