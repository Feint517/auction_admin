import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { BannerForm } from "@/components/banners/banner-form";
import { FrostedCard } from "@/components/common/frosted-card";
import { getBannerById } from "@/lib/mock/queries";

export default async function EditBannerPage(
  props: PageProps<"/banners/[id]">,
) {
  const { id } = await props.params;
  const banner = await getBannerById(id);
  if (!banner) notFound();

  const ctr =
    banner.impressions && banner.clicks
      ? ((banner.clicks / banner.impressions) * 100).toFixed(1).replace(".", ",")
      : null;

  return (
    <div className="space-y-4">
      <Link
        href="/banners"
        className="text-on-surface-variant hover:text-on-surface inline-flex items-center gap-1 text-xs"
      >
        <ChevronLeft className="size-3" /> Retour aux bannières
      </Link>
      <PageHeader
        title="Modifier la bannière"
        description={banner.internalTitle}
      />

      <FrostedCard className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-4">
        <Metric
          label="Impressions"
          value={
            banner.impressions !== undefined
              ? banner.impressions.toLocaleString("fr-FR")
              : null
          }
        />
        <Metric
          label="Clics"
          value={
            banner.clicks !== undefined
              ? banner.clicks.toLocaleString("fr-FR")
              : null
          }
        />
        <Metric label="CTR" value={ctr ? `${ctr} %` : null} />
        <Metric label="Sessions uniques" value={null} />
      </FrostedCard>

      <BannerForm mode="edit" initial={banner} />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <p className="text-on-surface-variant text-[11px] tracking-wide uppercase">
        {label}
      </p>
      <p className="tabular-nums mt-1 text-base font-medium tracking-tight">
        {value ?? (
          <span className="text-on-surface-variant text-xs font-normal">
            Bientôt disponible
          </span>
        )}
      </p>
    </div>
  );
}
