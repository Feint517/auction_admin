import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { BannerForm } from "@/components/banners/banner-form";

export default function NewBannerPage() {
  return (
    <div className="space-y-4">
      <Link
        href="/banners"
        className="text-on-surface-variant hover:text-on-surface inline-flex items-center gap-1 text-xs"
      >
        <ChevronLeft className="size-3" /> Retour aux bannières
      </Link>
      <PageHeader
        title="Nouvelle bannière"
        description="Créez et planifiez une bannière à afficher dans le carrousel mobile. L'aperçu se met à jour en temps réel."
      />
      <BannerForm mode="create" />
    </div>
  );
}
