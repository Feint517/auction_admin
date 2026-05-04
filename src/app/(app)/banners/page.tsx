import Link from "next/link";
import { ArrowUpDown, Plus } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { listBanners } from "@/lib/mock/queries";

import { BannersShell } from "./banners-shell";

export default async function BannersPage() {
  const banners = await listBanners();

  return (
    <div className="space-y-4">
      <PageHeader
        title="Bannières publicitaires"
        description="Pilotez le carrousel de bannières affiché sur l'écran d'accueil de l'application mobile."
        actions={
          <>
            <Button
              size="sm"
              variant="outline"
              render={<Link href="/banners/order" />}
            >
              <ArrowUpDown />
              Réorganiser
            </Button>
            <Button size="sm" render={<Link href="/banners/new" />}>
              <Plus />
              Nouvelle bannière
            </Button>
          </>
        }
      />
      <BannersShell banners={banners} />
    </div>
  );
}
