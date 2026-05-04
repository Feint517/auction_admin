import Link from "next/link";

import {
  StatusPill,
  bannerStatusTone,
} from "@/components/common/status-pill";
import { BANNER_STATUS_LABELS } from "@/lib/constants";
import { formatRelativeFR } from "@/lib/formatters/date";
import type { Banner } from "@/types";

export function ActiveBanners({ banners }: { banners: Banner[] }) {
  if (banners.length === 0) {
    return (
      <p className="text-on-surface-variant py-6 text-center text-xs">
        Aucune bannière active.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-2">
      {banners.map((b) => (
        <li key={b.id}>
          <Link
            href={`/banners/${b.id}`}
            className="hover:bg-surface-container-low/60 flex items-center gap-3 rounded-2xl px-2 py-2 transition-colors"
          >
            <div
              aria-hidden
              className="bg-surface-container-low border-outline-variant relative size-12 shrink-0 overflow-hidden rounded-2xl border"
              style={{
                backgroundImage: `url(${b.imageUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{b.internalTitle}</p>
              <p className="text-on-surface-variant mt-0.5 truncate text-[11px]">
                Position {b.position ?? "auto"} · expire{" "}
                {formatRelativeFR(b.endsAt)}
              </p>
            </div>
            <StatusPill tone={bannerStatusTone(b.status)} withDot>
              {BANNER_STATUS_LABELS[b.status]}
            </StatusPill>
          </Link>
        </li>
      ))}
    </ul>
  );
}
