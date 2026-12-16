import { asc, desc, eq } from "drizzle-orm";
import type { Database } from "@/database/client";
import {
  opportunities,
  scanRuns,
  searchRules,
  sources,
  userProfiles,
} from "@/database/schema";
import type { ProfileInput } from "@/lib/validation/profile";
import type { SettingsInput } from "@/lib/validation/settings";
import type {
  MonitoringInterval,
  Opportunity,
  OpportunityStatus,
  PortfolioLink,
  ScanRun,
  SearchRule,
  Source,
  UserProfile,
} from "@/types/domain";
import { monitoringIntervals } from "@/types/domain";

export async function selectOpportunities(db: Database): Promise<Opportunity[]> {
  return db
    .select({
      id: opportunities.id,
      title: opportunities.title,
      description: opportunities.description,
      sourceId: opportunities.sourceId,
      sourceName: sources.name,
      sourceType: sources.type,
      originalUrl: opportunities.originalUrl,
      budgetAmount: opportunities.budgetAmount,
      budgetCurrency: opportunities.budgetCurrency,
      publishedAt: opportunities.publishedAt,
      discoveredAt: opportunities.discoveredAt,
      technologies: opportunities.technologies,
      category: opportunities.category,
      relevanceScore: opportunities.relevanceScore,
      status: opportunities.status,
      scoreReason: opportunities.scoreReason,
    })
    .from(opportunities)
    .innerJoin(sources, eq(opportunities.sourceId, sources.id))
    .orderBy(desc(opportunities.discoveredAt));
}

export async function selectSources(db: Database): Promise<Source[]> {
  return db
    .select({
      id: sources.id,
      name: sources.name,
      type: sources.type,
      url: sources.url,
      activity: sources.activity,
      lastCheckedAt: sources.lastCheckedAt,
      listingsFound: sources.listingsFound,
      notes: sources.notes,
    })
    .from(sources)
    .orderBy(asc(sources.name));
}

export async function selectScanRuns(db: Database): Promise<ScanRun[]> {
  const rows = await db
    .select({
      id: scanRuns.id,
      sourceId: scanRuns.sourceId,
      sourceName: sources.name,
      startedAt: scanRuns.startedAt,
      finishedAt: scanRuns.finishedAt,
      status: scanRuns.status,
      listingsFound: scanRuns.listingsFound,
      errorMessage: scanRuns.errorMessage,
    })
    .from(scanRuns)
    .leftJoin(sources, eq(scanRuns.sourceId, sources.id))
    .orderBy(desc(scanRuns.startedAt));
  return rows;
}

export async function selectProfile(db: Database): Promise<UserProfile | null> {
  const rows = await db
    .select({
      id: userProfiles.id,
      displayName: userProfiles.displayName,
      specialization: userProfiles.specialization,
      technologies: userProfiles.technologies,
      skills: userProfiles.skills,
      experienceSummary: userProfiles.experienceSummary,
      portfolioLinks: userProfiles.portfolioLinks,
      preferredCategories: userProfiles.preferredCategories,
      updatedAt: userProfiles.updatedAt,
    })
    .from(userProfiles)
    .orderBy(asc(userProfiles.createdAt))
    .limit(1);
  const row = rows[0];
  if (!row) return null;
  return { ...row, portfolioLinks: readLinks(row.portfolioLinks) };
}

export async function selectSearchRule(db: Database): Promise<SearchRule | null> {
  const rows = await db
    .select({
      id: searchRules.id,
      name: searchRules.name,
      keywords: searchRules.keywords,
      exclusions: searchRules.exclusions,
      minBudgetAmount: searchRules.minBudgetAmount,
      minBudgetCurrency: searchRules.minBudgetCurrency,
      categories: searchRules.categories,
      monitoringEnabled: searchRules.monitoringEnabled,
      intervalMinutes: searchRules.intervalMinutes,
      isActive: searchRules.isActive,
      updatedAt: searchRules.updatedAt,
    })
    .from(searchRules)
    .where(eq(searchRules.isActive, true))
    .orderBy(asc(searchRules.createdAt))
    .limit(1);
  const row = rows[0];
  if (!row) return null;
  return { ...row, intervalMinutes: asInterval(row.intervalMinutes) };
}

export async function writeOpportunityStatus(
  db: Database,
  id: string,
  status: OpportunityStatus,
): Promise<boolean> {
  const rows = await db
    .update(opportunities)
    .set({ status, updatedAt: new Date().toISOString() })
    .where(eq(opportunities.id, id))
    .returning({ id: opportunities.id });
  return rows.length > 0;
}

export async function writeProfile(db: Database, input: ProfileInput): Promise<void> {
  const existing = await db
    .select({ id: userProfiles.id })
    .from(userProfiles)
    .orderBy(asc(userProfiles.createdAt))
    .limit(1);
  const now = new Date().toISOString();
  if (existing[0]) {
    await db
      .update(userProfiles)
      .set({ ...input, updatedAt: now })
      .where(eq(userProfiles.id, existing[0].id));
    return;
  }
  await db.insert(userProfiles).values({ ...input, updatedAt: now });
}

export async function writeSearchRule(db: Database, input: SettingsInput): Promise<void> {
  const existing = await db
    .select({ id: searchRules.id })
    .from(searchRules)
    .where(eq(searchRules.isActive, true))
    .orderBy(asc(searchRules.createdAt))
    .limit(1);
  const now = new Date().toISOString();
  if (existing[0]) {
    await db
      .update(searchRules)
      .set({ ...input, updatedAt: now })
      .where(eq(searchRules.id, existing[0].id));
    return;
  }
  await db.insert(searchRules).values({
    ...input,
    name: "Основное правило",
    isActive: true,
    updatedAt: now,
  });
}

function readLinks(value: PortfolioLink[] | unknown): PortfolioLink[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    if (typeof record.label !== "string" || typeof record.url !== "string") return [];
    return [{ label: record.label, url: record.url }];
  });
}

function asInterval(value: number): MonitoringInterval {
  const match = monitoringIntervals.find((interval) => interval === value);
  if (!match) {
    throw new Error(`В базе записан интервал ${value}, его нет среди допустимых.`);
  }
  return match;
}
