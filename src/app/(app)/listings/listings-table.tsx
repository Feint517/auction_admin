"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Star } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/common/data-table";
import {
  StatusPill,
  listingStatusTone,
} from "@/components/common/status-pill";
import {
  CATEGORY_LABELS,
  LISTING_STATUS_LABELS,
} from "@/lib/constants";
import { formatXAF } from "@/lib/formatters/currency";
import { formatDateFR } from "@/lib/formatters/date";
import type {
  CategorySlug,
  Listing,
  ListingStatus,
  ServicePriceType,
} from "@/types";

type Filters = {
  q: string;
  status: "all" | ListingStatus;
  category: "all" | CategorySlug;
  city: string;
};

const SERVICE_PRICE_LABELS: Record<ServicePriceType, string> = {
  hour: "à l'heure",
  package: "forfait",
  negotiable: "négociable",
};

export function ListingsTable({
  listings,
  cities,
  variant,
  users,
}: {
  listings: Listing[];
  cities: string[];
  variant: "items" | "services";
  users: { id: string; fullName: string }[];
}) {
  const [filters, setFilters] = useState<Filters>({
    q: "",
    status: "all",
    category: "all",
    city: "all",
  });

  const userMap = useMemo(
    () => new Map(users.map((u) => [u.id, u.fullName])),
    [users],
  );

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return listings.filter((l) => {
      if (filters.status !== "all" && l.status !== filters.status) return false;
      if (filters.category !== "all" && l.categorySlug !== filters.category)
        return false;
      if (filters.city !== "all" && l.city !== filters.city) return false;
      if (q) {
        const haystack = `${l.title} ${l.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [listings, filters]);

  const columns: ColumnDef<Listing>[] = useMemo(() => {
    const base: ColumnDef<Listing>[] = [
      {
        id: "image",
        header: "",
        cell: () => (
          <div className="bg-surface-container-high border-outline-variant size-10 rounded-2xl border" />
        ),
        enableSorting: false,
      },
      {
        id: "title",
        header: "Titre",
        accessorFn: (l) => l.title,
        cell: ({ row }) => (
          <Link
            href={`/listings/${row.original.id}`}
            className="group/link inline-flex items-center gap-1.5"
          >
            <span className="hover:text-brand-primary truncate text-sm font-medium">
              {row.original.title}
            </span>
            {row.original.isFeatured ? (
              <Star
                aria-label="Mis en avant"
                className="text-brand-warning size-3 shrink-0 fill-current"
              />
            ) : null}
          </Link>
        ),
      },
      {
        accessorKey: "categorySlug",
        header: "Catégorie",
        cell: ({ getValue }) => (
          <span className="text-on-surface-variant text-xs">
            {CATEGORY_LABELS[String(getValue())] ?? String(getValue())}
          </span>
        ),
      },
      {
        accessorKey: "priceXaf",
        header: "Prix",
        meta: { align: "right" },
        cell: ({ row }) => (
          <span className="text-xs">
            {formatXAF(row.original.priceXaf)}
            {variant === "services" && row.original.servicePriceType ? (
              <span className="text-on-surface-variant ml-1 text-[11px]">
                ({SERVICE_PRICE_LABELS[row.original.servicePriceType]})
              </span>
            ) : null}
          </span>
        ),
      },
      {
        id: "seller",
        header: "Vendeur",
        accessorFn: (l) => userMap.get(l.sellerId) ?? l.sellerId,
        cell: ({ row }) => (
          <Link
            href={`/users/${row.original.sellerId}`}
            className="hover:text-brand-primary text-on-surface-variant text-xs"
          >
            {userMap.get(row.original.sellerId) ?? "—"}
          </Link>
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
        accessorKey: "status",
        header: "Statut",
        cell: ({ getValue }) => {
          const s = getValue() as ListingStatus;
          return (
            <StatusPill tone={listingStatusTone(s)}>
              {LISTING_STATUS_LABELS[s]}
            </StatusPill>
          );
        },
      },
      {
        accessorKey: "createdAt",
        header: "Date",
        cell: ({ getValue }) => (
          <span className="text-on-surface-variant text-xs">
            {formatDateFR(String(getValue()))}
          </span>
        ),
      },
    ];
    return base;
  }, [variant, userMap]);

  return (
    <DataTable
      data={filtered}
      columns={columns}
      emptyTitle={
        variant === "services"
          ? "Aucun service"
          : "Aucune annonce"
      }
      emptyDescription="Aucun élément ne correspond à vos filtres."
      toolbar={
        <Toolbar
          filters={filters}
          onChange={setFilters}
          cities={cities}
          totalCount={listings.length}
          filteredCount={filtered.length}
          variant={variant}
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
  variant,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  cities: string[];
  totalCount: number;
  filteredCount: number;
  variant: "items" | "services";
}) {
  const inputClass =
    "h-8 rounded-full border border-outline-variant bg-surface px-3 text-xs outline-none focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/30";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="bg-surface border-outline-variant focus-within:border-brand-primary focus-within:ring-brand-primary/30 flex h-8 w-full max-w-xs items-center gap-2 rounded-full border px-3 transition-colors focus-within:ring-3">
        <Search className="text-on-surface-variant size-3.5" />
        <input
          type="search"
          placeholder={
            variant === "services"
              ? "Titre, description du service…"
              : "Titre, description…"
          }
          value={filters.q}
          onChange={(e) => onChange({ ...filters, q: e.target.value })}
          className="placeholder:text-on-surface-variant min-w-0 flex-1 bg-transparent text-xs outline-none"
        />
      </label>

      <select
        value={filters.category}
        onChange={(e) =>
          onChange({
            ...filters,
            category: e.target.value as Filters["category"],
          })
        }
        className={inputClass}
        aria-label="Filtrer par catégorie"
      >
        <option value="all">Toutes catégories</option>
        <option value="cosmetique">Cosmétique</option>
        <option value="textile">Textile</option>
        <option value="secondeMain">Seconde main</option>
        <option value="agricole">Agricole</option>
        <option value="autres">Autres</option>
      </select>

      <select
        value={filters.status}
        onChange={(e) =>
          onChange({
            ...filters,
            status: e.target.value as Filters["status"],
          })
        }
        className={inputClass}
        aria-label="Filtrer par statut"
      >
        <option value="all">Tous statuts</option>
        <option value="active">Active</option>
        <option value="out_of_stock">Épuisée</option>
        <option value="suspended">Suspendue</option>
        <option value="expired">Expirée</option>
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
      </div>
    </div>
  );
}
