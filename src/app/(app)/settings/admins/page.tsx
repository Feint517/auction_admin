import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FrostedCard } from "@/components/common/frosted-card";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { AvatarInitials } from "@/components/common/avatar-initials";
import { StatusPill } from "@/components/common/status-pill";
import { listAdmins } from "@/lib/mock/queries";
import { formatDateFR } from "@/lib/formatters/date";
import { deleteAdminAction } from "@/lib/actions/mock-actions";

const ROLE_LABELS: Record<string, string> = {
  super_admin: "Super admin",
  admin: "Admin",
  moderator: "Modérateur",
};

export default async function AdminsPage() {
  const admins = await listAdmins();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-medium">Administrateurs</h2>
          <p className="text-on-surface-variant mt-0.5 text-xs">
            Invitez de nouveaux administrateurs et gérez leurs rôles.
          </p>
        </div>
        <Button size="sm">
          <Plus />
          Inviter un admin
        </Button>
      </div>

      <FrostedCard className="divide-outline-variant/60 divide-y p-0">
        {admins.map((a) => (
          <div
            key={a.id}
            className="flex items-center gap-3 px-4 py-3"
          >
            <AvatarInitials name={a.fullName} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{a.fullName}</p>
              <p className="text-on-surface-variant truncate text-[11px]">
                {a.email}
              </p>
            </div>
            <StatusPill tone={a.role === "super_admin" ? "primary" : "muted"}>
              {ROLE_LABELS[a.role]}
            </StatusPill>
            <span className="text-on-surface-variant w-32 shrink-0 text-right text-[11px]">
              Connexion {a.lastLoginAt ? formatDateFR(a.lastLoginAt) : "—"}
            </span>
            <ConfirmDialog
              trigger={
                <Button variant="ghost" size="xs">
                  Retirer
                </Button>
              }
              title="Retirer cet administrateur ?"
              description="Il perdra immédiatement l'accès à la console."
              destructive
              onConfirm={deleteAdminAction.bind(null, a.id)}
            />
          </div>
        ))}
      </FrostedCard>
    </div>
  );
}
