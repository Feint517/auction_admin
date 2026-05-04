import Link from "next/link";
import { TriangleAlert } from "lucide-react";

import { formatRelativeFR } from "@/lib/formatters/date";
import { formatXAF } from "@/lib/formatters/currency";
import type { Listing, Report, User } from "@/types";

export function RecentReports({
  reports,
}: {
  reports: { report: Report; listing: Listing; reporter: User | undefined }[];
}) {
  if (reports.length === 0) {
    return (
      <p className="text-on-surface-variant py-6 text-center text-xs">
        Aucun signalement en attente.
      </p>
    );
  }

  return (
    <ul className="-mx-2 divide-y divide-[color:var(--outline-variant)]/60">
      {reports.map(({ report, listing, reporter }) => (
        <li key={report.id}>
          <Link
            href={`/listings/${listing.id}`}
            className="hover:bg-surface-container-low/60 flex items-start gap-3 rounded-2xl px-2 py-2 transition-colors"
          >
            <TriangleAlert
              aria-hidden
              className="text-brand-error mt-0.5 size-4 shrink-0 stroke-[1.5]"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{listing.title}</p>
              <p className="text-on-surface-variant mt-0.5 truncate text-[11px]">
                {report.reason} · signalé{" "}
                {formatRelativeFR(report.createdAt)}
                {reporter ? ` par ${reporter.fullName}` : null}
              </p>
            </div>
            <span className="text-on-surface-variant tabular-nums shrink-0 text-[11px]">
              {formatXAF(listing.priceXaf)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
