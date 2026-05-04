import { FrostedCard } from "@/components/common/frosted-card";
import { Button } from "@/components/ui/button";

const PREFS = [
  {
    key: "banner.expiring",
    label: "Bannière expire bientôt",
    description: "M'avertir 48h avant la fin d'une bannière active.",
    enabled: true,
  },
  {
    key: "report.created",
    label: "Nouveau signalement",
    description: "M'avertir dès qu'un signalement est déposé.",
    enabled: true,
  },
  {
    key: "user.banned",
    label: "Utilisateur banni",
    description: "M'avertir lorsqu'un utilisateur est banni par un autre admin.",
    enabled: false,
  },
  {
    key: "weekly.digest",
    label: "Synthèse hebdomadaire",
    description: "Recevoir un résumé chaque lundi matin.",
    enabled: true,
  },
];

export default function NotificationsPage() {
  return (
    <FrostedCard className="divide-outline-variant/60 divide-y p-0">
      {PREFS.map((p) => (
        <div key={p.key} className="flex items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{p.label}</p>
            <p className="text-on-surface-variant mt-0.5 text-xs">
              {p.description}
            </p>
          </div>
          <Toggle defaultChecked={p.enabled} />
        </div>
      ))}
      <div className="flex items-center justify-end gap-2 px-4 py-3">
        <Button variant="outline" size="sm">
          Réinitialiser
        </Button>
        <Button size="sm">Enregistrer</Button>
      </div>
    </FrostedCard>
  );
}

function Toggle({ defaultChecked }: { defaultChecked: boolean }) {
  return (
    <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center">
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="peer sr-only"
      />
      <span className="bg-surface-container-low border-outline-variant peer-checked:bg-brand-primary peer-checked:border-brand-primary absolute inset-0 rounded-full border transition-colors" />
      <span className="absolute left-0.5 inline-block size-4 translate-x-0 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
    </label>
  );
}
