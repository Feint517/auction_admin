import Link from "next/link";

import {
  StatusPill,
  userStatusTone,
} from "@/components/common/status-pill";
import { USER_STATUS_LABELS } from "@/lib/constants";
import { formatRelativeFR } from "@/lib/formatters/date";
import type { User } from "@/types";

export function RecentSignups({ users }: { users: User[] }) {
  if (users.length === 0) {
    return (
      <p className="text-on-surface-variant py-6 text-center text-xs">
        Aucune inscription récente.
      </p>
    );
  }

  return (
    <ul className="-mx-2 divide-y divide-[color:var(--outline-variant)]/60">
      {users.map((u) => {
        const initials = u.fullName
          .split(" ")
          .slice(0, 2)
          .map((s) => s[0]?.toUpperCase() ?? "")
          .join("");
        return (
          <li key={u.id}>
            <Link
              href={`/users/${u.id}`}
              className="hover:bg-surface-container-low/60 flex items-center gap-3 rounded-2xl px-2 py-2 transition-colors"
            >
              <div className="bg-brand-primary/10 text-brand-primary border-brand-primary/20 grid size-8 shrink-0 place-items-center rounded-full border text-[11px] font-medium">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{u.fullName}</p>
                <p className="text-on-surface-variant truncate text-[11px]">
                  {u.city} · {formatRelativeFR(u.createdAt)}
                </p>
              </div>
              <StatusPill tone={userStatusTone(u.status)}>
                {USER_STATUS_LABELS[u.status]}
              </StatusPill>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
