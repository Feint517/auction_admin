import { FrostedCard } from "@/components/common/frosted-card";
import { listAdmins, listAuditLog } from "@/lib/mock/queries";
import { formatDateTimeFR } from "@/lib/formatters/date";

const ACTION_LABELS: Record<string, string> = {
  "banner.create": "Bannière créée",
  "banner.update": "Bannière mise à jour",
  "banner.delete": "Bannière supprimée",
  "user.suspend": "Utilisateur suspendu",
  "user.ban": "Utilisateur banni",
  "listing.feature": "Annonce mise en avant",
  "listing.unpublish": "Annonce dépubliée",
  "report.resolve": "Signalement traité",
  "report.dismiss": "Signalement rejeté",
};

export default async function AuditLogPage() {
  const [entries, admins] = await Promise.all([listAuditLog(), listAdmins()]);
  const adminMap = new Map(admins.map((a) => [a.id, a]));

  return (
    <FrostedCard className="p-0">
      <header className="border-outline-variant/60 flex items-center gap-3 border-b px-4 py-3">
        <div>
          <h2 className="text-sm font-medium">Journal d&apos;audit</h2>
          <p className="text-on-surface-variant text-xs">
            Toutes les actions effectuées par l&apos;équipe d&apos;administration.
          </p>
        </div>
        <select
          className="ml-auto h-8 rounded-full border border-outline-variant bg-surface px-3 text-xs outline-none"
          aria-label="Filtrer par admin"
          defaultValue="all"
        >
          <option value="all">Tous les admins</option>
          {admins.map((a) => (
            <option key={a.id} value={a.id}>
              {a.fullName}
            </option>
          ))}
        </select>
        <select
          className="h-8 rounded-full border border-outline-variant bg-surface px-3 text-xs outline-none"
          aria-label="Filtrer par type d'action"
          defaultValue="all"
        >
          <option value="all">Toutes les actions</option>
          <option value="banner">Bannières</option>
          <option value="user">Utilisateurs</option>
          <option value="listing">Annonces</option>
          <option value="report">Signalements</option>
        </select>
      </header>

      <ul className="divide-outline-variant/60 divide-y">
        {entries.map((e) => {
          const admin = adminMap.get(e.adminId);
          return (
            <li key={e.id} className="flex items-start gap-3 px-4 py-3">
              <div className="bg-brand-primary/10 text-brand-primary border-brand-primary/20 grid size-7 shrink-0 place-items-center rounded-full border text-[11px] font-medium">
                {(admin?.fullName ?? "?")
                  .split(" ")
                  .slice(0, 2)
                  .map((s) => s[0]?.toUpperCase() ?? "")
                  .join("")}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm">
                  <span className="font-medium">
                    {admin?.fullName ?? "Inconnu"}
                  </span>{" "}
                  · {ACTION_LABELS[e.action] ?? e.action}
                </p>
                {e.payload && Object.keys(e.payload).length > 0 ? (
                  <p className="text-on-surface-variant mt-0.5 truncate font-mono text-[11px]">
                    {JSON.stringify(e.payload)}
                  </p>
                ) : null}
              </div>
              <span className="text-on-surface-variant tabular-nums shrink-0 text-[11px]">
                {formatDateTimeFR(e.createdAt)}
              </span>
            </li>
          );
        })}
      </ul>
    </FrostedCard>
  );
}
