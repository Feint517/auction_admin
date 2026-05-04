import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { AvatarInitials } from "@/components/common/avatar-initials";
import {
  StatusPill,
  userStatusTone,
} from "@/components/common/status-pill";
import { USER_STATUS_LABELS } from "@/lib/constants";
import {
  getUserById,
  getUserListings,
  getUserReports,
  getUserServices,
} from "@/lib/mock/queries";
import {
  banUserAction,
  suspendUserAction,
} from "@/lib/actions/mock-actions";

import { UserTabs } from "./user-tabs";

export default async function UserDetailPage(
  props: PageProps<"/users/[id]">,
) {
  const { id } = await props.params;
  const user = await getUserById(id);
  if (!user) notFound();

  const [items, services, reports] = await Promise.all([
    getUserListings(user.id),
    getUserServices(user.id),
    getUserReports(user.id),
  ]);

  return (
    <div className="space-y-4">
      <Link
        href="/users"
        className="text-on-surface-variant hover:text-on-surface inline-flex items-center gap-1 text-xs"
      >
        <ChevronLeft className="size-3" /> Retour aux utilisateurs
      </Link>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <AvatarInitials name={user.fullName} size="lg" />
          <div className="min-w-0">
            <h1 className="text-xl font-medium tracking-tight">
              {user.fullName}
            </h1>
            <div className="text-on-surface-variant mt-1 flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1">
                <Phone className="size-3" /> {user.phone}
              </span>
              {user.email ? (
                <span className="inline-flex items-center gap-1">
                  <Mail className="size-3" /> {user.email}
                </span>
              ) : null}
              <span>· {user.city}</span>
            </div>
            <div className="mt-2">
              <StatusPill tone={userStatusTone(user.status)} withDot>
                {USER_STATUS_LABELS[user.status]}
              </StatusPill>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {user.status === "active" ? (
            <ConfirmDialog
              trigger={
                <Button variant="outline" size="sm">
                  Suspendre
                </Button>
              }
              title="Suspendre cet utilisateur ?"
              description="L'utilisateur ne pourra plus se connecter ni publier d'annonces. Cette action peut être annulée."
              confirmLabel="Suspendre"
              onConfirm={suspendUserAction.bind(null, user.id)}
            />
          ) : null}
          <ConfirmDialog
            trigger={
              <Button variant="destructive" size="sm">
                Bannir
              </Button>
            }
            title="Bannir cet utilisateur ?"
            description="Action irréversible — toutes les annonces seront masquées."
            destructive
            confirmLabel="Bannir"
            onConfirm={banUserAction.bind(null, user.id)}
          />
        </div>
      </header>

      <UserTabs
        user={user}
        items={items}
        services={services}
        reports={reports}
      />
    </div>
  );
}
