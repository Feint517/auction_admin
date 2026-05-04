import Link from "next/link";

import { PageHeader } from "@/components/layout/page-header";
import { SettingsNav } from "./settings-nav";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Réglages"
        description="Profil, équipe d'administration, paramètres généraux et journal d'audit."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[200px_1fr]">
        <SettingsNav />
        <div className="min-w-0">{children}</div>
      </div>
      <p className="text-on-surface-variant text-[11px]">
        Pour les sujets de sécurité, contactez l&apos;équipe via le canal{" "}
        <Link href="/settings/admins" className="text-brand-primary hover:underline">
          administrateurs
        </Link>
        .
      </p>
    </div>
  );
}
