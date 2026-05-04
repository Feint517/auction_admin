"use client";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type Table as TanstackTable,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, Inbox } from "lucide-react";
import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";

export type DataTableProps<TData> = {
  columns: ColumnDef<TData, unknown>[];
  data: TData[];
  /** When true, renders skeleton rows instead of the data rows */
  loading?: boolean;
  /** Number of skeleton rows to render while loading */
  loadingRows?: number;
  /** Empty state — shown when data is empty AND not loading */
  emptyTitle?: string;
  emptyDescription?: string;
  /** Click handler invoked when a row is clicked (e.g. navigate to detail) */
  onRowClick?: (row: TData) => void;
  /** Initial page size (default 20) */
  pageSize?: number;
  /** Slot for filter chips/search above the table */
  toolbar?: ReactNode;
  className?: string;
};

export function DataTable<TData>({
  columns,
  data,
  loading = false,
  loadingRows = 6,
  emptyTitle = "Aucun résultat",
  emptyDescription,
  onRowClick,
  pageSize = 20,
  toolbar,
  className,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  // TanStack Table's API returns functions intentionally; the React 19 compiler
  // hint is a false positive for this library.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable<TData>({
    data,
    columns,
    state: { sorting, columnFilters },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  });

  const rows = table.getRowModel().rows;
  const isEmpty = !loading && rows.length === 0;

  return (
    <div className={cn("space-y-3", className)}>
      {toolbar}
      <div className="border-outline-variant bg-surface overflow-hidden rounded-2xl border">
        <Table className="text-sm">
          <TableHeader className="bg-surface-container-low/60 sticky top-0 backdrop-blur-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sortDir = header.column.getIsSorted();
                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "text-on-surface-variant h-9 px-3 text-xs font-medium",
                        header.column.columnDef.meta?.align === "right" &&
                          "text-right",
                        header.column.columnDef.meta?.align === "center" &&
                          "text-center",
                      )}
                      style={{
                        width: header.getSize() === 150 ? undefined : header.getSize(),
                      }}
                    >
                      {header.isPlaceholder ? null : canSort ? (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className="hover:text-on-surface inline-flex items-center gap-1 transition-colors"
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                          {sortDir === "asc" ? (
                            <ArrowUp className="size-3" />
                          ) : sortDir === "desc" ? (
                            <ArrowDown className="size-3" />
                          ) : (
                            <ArrowUpDown className="text-on-surface-variant/60 size-3" />
                          )}
                        </button>
                      ) : (
                        flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading
              ? Array.from({ length: loadingRows }).map((_, i) => (
                  <TableRow key={`skeleton-${i}`}>
                    {columns.map((_col, j) => (
                      <TableCell key={j} className="h-10 px-3">
                        <Skeleton className="h-4 w-3/4" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : rows.map((row) => (
                  <TableRow
                    key={row.id}
                    onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                    className={cn(
                      "h-10",
                      onRowClick &&
                        "hover:bg-surface-container-low/60 cursor-pointer",
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          "px-3 py-2",
                          cell.column.columnDef.meta?.align === "right" &&
                            "text-right tabular-nums",
                          cell.column.columnDef.meta?.align === "center" &&
                            "text-center",
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
          </TableBody>
        </Table>
        {isEmpty ? (
          <div className="p-2">
            <EmptyState
              icon={Inbox}
              title={emptyTitle}
              description={emptyDescription}
            />
          </div>
        ) : null}
      </div>
      {!isEmpty && rows.length > 0 ? <Pagination table={table} /> : null}
    </div>
  );
}

function Pagination<TData>({ table }: { table: TanstackTable<TData> }) {
  const { pageIndex, pageSize } = table.getState().pagination;
  const total = table.getFilteredRowModel().rows.length;
  const start = total === 0 ? 0 : pageIndex * pageSize + 1;
  const end = Math.min((pageIndex + 1) * pageSize, total);

  return (
    <div className="text-on-surface-variant flex items-center justify-between text-xs">
      <p className="tabular-nums">
        {start}–{end} sur {total}
      </p>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Précédent
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Suivant
        </Button>
      </div>
    </div>
  );
}
