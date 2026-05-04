import { format, formatDistanceToNow, formatRelative } from "date-fns";
import { fr } from "date-fns/locale";

export function formatDateFR(
  date: Date | string | number,
  pattern: string = "d MMM yyyy",
): string {
  const d = typeof date === "object" ? date : new Date(date);
  return format(d, pattern, { locale: fr });
}

export function formatDateTimeFR(date: Date | string | number): string {
  return formatDateFR(date, "d MMM yyyy 'à' HH:mm");
}

export function formatRelativeFR(date: Date | string | number): string {
  const d = typeof date === "object" ? date : new Date(date);
  return formatDistanceToNow(d, { addSuffix: true, locale: fr });
}

export function formatRelativeShortFR(date: Date | string | number): string {
  const d = typeof date === "object" ? date : new Date(date);
  return formatRelative(d, new Date(), { locale: fr });
}
