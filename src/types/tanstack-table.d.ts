import "@tanstack/react-table";

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Cell + header alignment. Right-aligned columns also get tabular-nums. */
    align?: "left" | "right" | "center";
    /** Optional CSS classes added to every cell in the column */
    cellClassName?: string;
  }
}
