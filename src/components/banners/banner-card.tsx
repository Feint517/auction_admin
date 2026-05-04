import Link from "next/link";

import { cn } from "@/lib/utils";
import { FrostedCard } from "@/components/common/frosted-card";
import {
  StatusPill,
  bannerStatusTone,
} from "@/components/common/status-pill";
import { BANNER_STATUS_LABELS } from "@/lib/constants";
import { formatDateFR } from "@/lib/formatters/date";
import type { Banner } from "@/types";

export function BannerCard({
  banner,
  className,
}: {
  banner: Banner;
  className?: string;
}) {
  return (
    <FrostedCard
      className={cn(
        "group/card overflow-hidden p-0 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      <Link href={`/banners/${banner.id}`} className="block">
        <div
          className="bg-surface-container-low aspect-[16/9] w-full"
          style={{
            backgroundImage: `url(${banner.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-label={banner.internalTitle}
        />
        <div className="space-y-2 p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-medium tracking-tight">
              {banner.internalTitle}
            </p>
            <StatusPill tone={bannerStatusTone(banner.status)} withDot>
              {BANNER_STATUS_LABELS[banner.status]}
            </StatusPill>
          </div>
          <div className="text-on-surface-variant flex items-center justify-between text-[11px]">
            <span>
              {banner.position
                ? `Position ${banner.position}`
                : "Position auto"}
            </span>
            <span className="tabular-nums">
              {formatDateFR(banner.startsAt)} → {formatDateFR(banner.endsAt)}
            </span>
          </div>
        </div>
      </Link>
    </FrostedCard>
  );
}
