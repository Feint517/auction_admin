/**
 * Republic of Congo uses the Central African CFA franc (XAF), displayed as "FCFA"
 * with a non-breaking space thousands separator (French convention).
 *
 * Examples: 25000 -> "25 000 FCFA" ; 1500000 -> "1 500 000 FCFA"
 */
export function formatXAF(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  const formatted = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
  return `${formatted} FCFA`;
}

export function formatXAFCompact(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  const formatted = new Intl.NumberFormat("fr-FR", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
  return `${formatted} FCFA`;
}
