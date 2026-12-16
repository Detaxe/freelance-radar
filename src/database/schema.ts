import { relations, sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import {
  currencies,
  opportunityCategories,
  opportunityStatuses,
  scanStatuses,
  sourceActivities,
  sourceTypes,
  type PortfolioLink,
} from "@/types/domain";

export const opportunityStatusEnum = pgEnum("opportunity_status", [
  ...opportunityStatuses,
]);

export const opportunityCategoryEnum = pgEnum("opportunity_category", [
  ...opportunityCategories,
]);

export const sourceTypeEnum = pgEnum("source_type", [...sourceTypes]);

export const sourceActivityEnum = pgEnum("source_activity", [
  ...sourceActivities,
]);

export const scanStatusEnum = pgEnum("scan_status", [...scanStatuses]);

export const currencyEnum = pgEnum("currency", [...currencies]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
};

export const sources = pgTable("sources", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  type: sourceTypeEnum("type").notNull(),
  url: text("url").notNull(),
  activity: sourceActivityEnum("activity").notNull().default("active"),
  lastCheckedAt: timestamp("last_checked_at", {
    withTimezone: true,
    mode: "string",
  }),
  listingsFound: integer("listings_found").notNull().default(0),
  notes: text("notes"),
  ...timestamps,
});

export const opportunities = pgTable(
  "opportunities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    sourceId: uuid("source_id")
      .notNull()
      .references(() => sources.id, { onDelete: "restrict" }),
    originalUrl: text("original_url").notNull(),
    budgetAmount: integer("budget_amount"),
    budgetCurrency: currencyEnum("budget_currency"),
    publishedAt: timestamp("published_at", {
      withTimezone: true,
      mode: "string",
    }),
    discoveredAt: timestamp("discovered_at", {
      withTimezone: true,
      mode: "string",
    }).notNull(),
    technologies: text("technologies").array().notNull(),
    category: opportunityCategoryEnum("category").notNull(),
    relevanceScore: integer("relevance_score").notNull(),
    status: opportunityStatusEnum("status").notNull().default("new"),
    scoreReason: text("score_reason").notNull(),
    ...timestamps,
  },
  (table) => [
    check(
      "opportunities_relevance_range",
      sql`${table.relevanceScore} between 0 and 100`,
    ),
    check(
      "opportunities_budget_non_negative",
      sql`${table.budgetAmount} is null or ${table.budgetAmount} >= 0`,
    ),
    index("opportunities_status_idx").on(table.status),
    index("opportunities_discovered_idx").on(table.discoveredAt),
    index("opportunities_relevance_idx").on(table.relevanceScore),
    index("opportunities_source_idx").on(table.sourceId),
  ],
);

export const scanRuns = pgTable("scan_runs", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourceId: uuid("source_id").references(() => sources.id, {
    onDelete: "set null",
  }),
  startedAt: timestamp("started_at", { withTimezone: true, mode: "string" })
    .notNull(),
  finishedAt: timestamp("finished_at", {
    withTimezone: true,
    mode: "string",
  }),
  status: scanStatusEnum("status").notNull(),
  listingsFound: integer("listings_found").notNull().default(0),
  errorMessage: text("error_message"),
  createdAt: timestamps.createdAt,
});

export const userProfiles = pgTable("user_profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  displayName: text("display_name").notNull(),
  specialization: text("specialization").notNull().default(""),
  technologies: text("technologies").array().notNull(),
  skills: text("skills").array().notNull(),
  experienceSummary: text("experience_summary").notNull().default(""),
  portfolioLinks: jsonb("portfolio_links").$type<PortfolioLink[]>().notNull(),
  preferredCategories: opportunityCategoryEnum("preferred_categories")
    .array()
    .notNull(),
  ...timestamps,
});

export const searchRules = pgTable(
  "search_rules",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    keywords: text("keywords").array().notNull(),
    exclusions: text("exclusions").array().notNull(),
    minBudgetAmount: integer("min_budget_amount"),
    minBudgetCurrency: currencyEnum("min_budget_currency").notNull().default("RUB"),
    categories: opportunityCategoryEnum("categories").array().notNull(),
    monitoringEnabled: boolean("monitoring_enabled").notNull().default(true),
    intervalMinutes: integer("interval_minutes").notNull().default(60),
    isActive: boolean("is_active").notNull().default(true),
    ...timestamps,
  },
  (table) => [
    check(
      "search_rules_budget_non_negative",
      sql`${table.minBudgetAmount} is null or ${table.minBudgetAmount} >= 0`,
    ),
    check(
      "search_rules_interval_allowed",
      sql`${table.intervalMinutes} in (15, 30, 60, 180, 1440)`,
    ),
  ],
);

export const sourcesRelations = relations(sources, ({ many }) => ({
  opportunities: many(opportunities),
  scanRuns: many(scanRuns),
}));

export const opportunitiesRelations = relations(opportunities, ({ one }) => ({
  source: one(sources, {
    fields: [opportunities.sourceId],
    references: [sources.id],
  }),
}));

export const scanRunsRelations = relations(scanRuns, ({ one }) => ({
  source: one(sources, {
    fields: [scanRuns.sourceId],
    references: [sources.id],
  }),
}));
