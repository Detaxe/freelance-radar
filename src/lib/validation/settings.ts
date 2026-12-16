import { z } from "zod";
import {
  currencies,
  monitoringIntervals,
  opportunityCategories,
  type Currency,
  type MonitoringInterval,
  type OpportunityCategory,
} from "@/types/domain";
import { splitList } from "@/lib/validation/lists";

const categorySet = new Set<string>(opportunityCategories);
const currencySet = new Set<string>(currencies);
const intervalSet = new Set<number>(monitoringIntervals);

export type SettingsInput = {
  keywords: string[];
  exclusions: string[];
  minBudgetAmount: number | null;
  minBudgetCurrency: Currency;
  categories: OpportunityCategory[];
  monitoringEnabled: boolean;
  intervalMinutes: MonitoringInterval;
};

export function parseSettingsForm(formData: FormData):
  | { ok: true; value: SettingsInput }
  | { ok: false; fieldErrors: Record<string, string> } {
  const fieldErrors: Record<string, string> = {};
  const keywords = splitList(String(formData.get("keywords") ?? ""), "line");
  const exclusions = splitList(String(formData.get("exclusions") ?? ""), "line");
  const budgetRaw = String(formData.get("minBudgetAmount") ?? "").trim();
  const currencyRaw = String(formData.get("minBudgetCurrency") ?? "");
  const intervalRaw = Number(formData.get("intervalMinutes"));
  const monitoringEnabled = formData.get("monitoringEnabled") === "true";

  if (keywords.length === 0) {
    fieldErrors.keywords = "Добавьте хотя бы одно ключевое слово, каждое с новой строки.";
  } else if (keywords.length > 40 || keywords.some((item) => item.length > 80)) {
    fieldErrors.keywords = "Не больше 40 слов, каждое до 80 знаков.";
  }
  if (exclusions.length > 40 || exclusions.some((item) => item.length > 80)) {
    fieldErrors.exclusions = "Не больше 40 исключений, каждое до 80 знаков.";
  }

  let minBudgetAmount: number | null = null;
  if (budgetRaw) {
    const budget = z.string().regex(/^\d+$/).safeParse(budgetRaw);
    const amount = Number(budgetRaw);
    if (!budget.success || amount > 100_000_000) {
      fieldErrors.minBudgetAmount = "Минимальный бюджет — целое число от 0 до 100 000 000.";
    } else {
      minBudgetAmount = amount;
    }
  }

  if (!currencySet.has(currencyRaw)) {
    fieldErrors.minBudgetCurrency = "Выберите валюту RUB, USD или EUR.";
  }
  if (!intervalSet.has(intervalRaw)) {
    fieldErrors.intervalMinutes = "Выберите один из интервалов проверки.";
  }

  const categories = formData
    .getAll("categories")
    .map(String)
    .filter((item): item is OpportunityCategory => categorySet.has(item));

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };

  return {
    ok: true,
    value: {
      keywords,
      exclusions,
      minBudgetAmount,
      minBudgetCurrency: currencyRaw as Currency,
      categories,
      monitoringEnabled,
      intervalMinutes: intervalRaw as MonitoringInterval,
    },
  };
}
