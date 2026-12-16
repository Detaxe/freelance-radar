import { displayTimeZone, displayTimeZoneLabel } from "@/config/app";
import type { Currency } from "@/types/domain";

const dateTime = new Intl.DateTimeFormat("ru-RU", {
  timeZone: displayTimeZone,
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatDateTime(iso: string | null): string {
  if (!iso) return "Не указана";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Некорректная дата";
  return `${dateTime.format(date)} ${displayTimeZoneLabel}`;
}

export function formatBudget(
  amount: number | null,
  currency: Currency | null,
): string {
  if (amount === null || currency === null) return "Бюджет не указан";
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
