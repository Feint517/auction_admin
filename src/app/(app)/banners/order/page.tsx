import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { listBanners } from "@/lib/mock/queries";

import { BannerOrderBoard } from "./banner-order-board";

export default async function BannersOrderPage() {
  const all = await listBanners();
  const active = all
    .filter((b) => b.status === "active")
    .sort((a, b) => (a.position ?? 99) - (b.position ?? 99));

  return (
    <div className="space-y-4">
      <Link
        href="/banners"
        className="text-on-surface-variant hover:text-on-surface inline-flex items-center gap-1 text-xs"
      >
        <ChevronLeft className="size-3" /> Retour aux bannières
      </Link>
      <PageHeader
        title="Réorganiser le carrousel"
        description={`${active.length} bannière${active.length > 1 ? "s" : ""} active${active.length > 1 ? "s" : ""} dans le carrousel.`}
      />
      <BannerOrderBoard initial={active} />
    </div>
  );
}
