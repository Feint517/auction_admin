"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ListFilter, Search } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/common/data-table";
import {
  StatusPill,
  userStatusTone,
} from "@/components/common/status-pill";
import { AvatarInitials } from "@/components/common/avatar-initials";
import { Button } from "@/components/ui/button";
import { USER_STATUS_LABELS } from "@/lib/constants";
import { formatDateFR } from "@/lib/formatters/date";
import type { User, UserStatus } from "@/types";

type Filters = {
  q: string;
  status: "all" | UserStatus;
  city: string;
};

export function UsersTable({
  users,
  cities,
}: {
  users: User[];
  cities: string[];
}) {
  const [filters, setFilters] = useState<Filters>({
    q: "",
    status: "all",
    city: "all",
  });

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return users.filter((u) => {
      if (filters.status !== "all" && u.status !== filters.status) return false;
      if (filters.city !== "all" && u.city !== filters.city) return false;
      if (q) {
        const haystack = `${u.fullName} ${u.phone} ${u.email ?? ""}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [users, filters]);

  const columns: ColumnDef<User>[] = useMemo(
    () => [
      {
        id: "user",
        header: "Utilisateur",
        accessorFn: (u) => u.fullName,
        cell: ({ row }) => {
          const u = row.original;
          return (
            <Link
              href={`/users/${u.id}`}
              className="hover:text-brand-primary flex items-center gap-2.5"
            >
              <AvatarInitials name={u.fullName} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{u.fullName}</p>
                <p className="text-on-surface-variant truncate text-[11px]">
                  {u.email ?? "Pas d'e-mail"}
                </p>
              </div>
            </Link>
          );
        },
      },
      {
        accessorKey: "phone",
        header: "Téléphone",
        cell: ({ getValue }) => (
          <span className="text-on-surface-variant tabular-nums text-xs">
            {String(getValue())}
          </span>
        ),
      },
      {
        accessorKey: "city",
        header: "Ville",
        cell: ({ getValue }) => (
          <span className="text-xs">{String(getValue())}</span>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Inscription",
        cell: ({ getValue }) => (
          <span className="text-on-surface-variant text-xs">
            {formatDateFR(String(getValue()))}
          </span>
        ),
      },
      {
        accessorKey: "listingsCount",
        header: "Annonces",
        meta: { align: "right" },
        cell: ({ row }) => (
          <span className="text-xs">
            {row.original.listingsCount + row.original.servicesCount}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Statut",
        cell: ({ getValue }) => {
          const s = getValue() as UserStatus;
          return (
            <StatusPill tone={userStatusTone(s)} withDot>
              {USER_STATUS_LABELS[s]}
            </StatusPill>
          );
        },
      },
    ],
    [],
  );

  return (
    <DataTable
      data={filtered}
      columns={columns}
      emptyTitle="Aucun utilisateur"
      emptyDescription="Aucun utilisateur ne correspond à vos filtres."
      toolbar={
        <Toolbar
          filters={filters}
          onChange={setFilters}
          cities={cities}
          totalCount={users.length}
          filteredCount={filtered.length}
        />
      }
    />
  );
}

function Toolbar({
  filters,
  onChange,
  cities,
  totalCount,
  filteredCount,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  cities: string[];
  totalCount: number;
  filteredCount: number;
}) {
  const inputClass =
    "h-8 rounded-full border border-outline-variant bg-surface px-3 text-xs outline-none focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/30";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="bg-surface border-outline-variant focus-within:border-brand-primary focus-within:ring-brand-primary/30 flex h-8 w-full max-w-xs items-center gap-2 rounded-full border px-3 transition-colors focus-within:ring-3">
        <Search className="text-on-surface-variant size-3.5" />
        <input
          type="search"
          placeholder="Nom, e-mail, téléphone…"
          value={filters.q}
          onChange={(e) => onChange({ ...filters, q: e.target.value })}
          className="placeholder:text-on-surface-variant min-w-0 flex-1 bg-transparent text-xs outline-none"
        />
      </label>

      <select
        value={filters.status}
        onChange={(e) =>
          onChange({ ...filters, status: e.target.value as Filters["status"] })
        }
        className={inputClass}
        aria-label="Filtrer par statut"
      >
        <option value="all">Tous statuts</option>
        <option value="active">Actif</option>
        <option value="suspended">Suspendu</option>
        <option value="banned">Banni</option>
      </select>

      <select
        value={filters.city}
        onChange={(e) => onChange({ ...filters, city: e.target.value })}
        className={inputClass}
        aria-label="Filtrer par ville"
      >
        <option value="all">Toutes villes</option>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <div className="ml-auto flex items-center gap-2">
        <span className="text-on-surface-variant text-[11px]">
          {filteredCount} / {totalCount}
        </span>
        <Button variant="outline" size="sm">
          <ListFilter />
          Plus de filtres
        </Button>
      </div>
    </div>
  );
}
