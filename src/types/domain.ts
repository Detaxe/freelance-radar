export const opportunityStatuses = [
  "new",
  "reviewing",
  "shortlisted",
  "contacted",
  "won",
  "dismissed",
  "archived",
] as const;

export const opportunityCategories = [
  "website",
  "ecommerce",
  "web_app",
  "react_next",
  "opencart",
  "cms",
  "landing",
  "automation",
  "ui_ux",
] as const;

export const sourceTypes = ["rss", "html", "job_board", "forum"] as const;

export const sourceActivities = ["active", "paused", "failing"] as const;

export const scanStatuses = ["running", "succeeded", "failed"] as const;

export const currencies = ["RUB", "USD", "EUR"] as const;

export const monitoringIntervals = [15, 30, 60, 180, 1440] as const;

export type OpportunityStatus = (typeof opportunityStatuses)[number];
export type OpportunityCategory = (typeof opportunityCategories)[number];
export type SourceType = (typeof sourceTypes)[number];
export type SourceActivity = (typeof sourceActivities)[number];
export type ScanStatus = (typeof scanStatuses)[number];
export type Currency = (typeof currencies)[number];
export type MonitoringInterval = (typeof monitoringIntervals)[number];

export type PortfolioLink = {
  label: string;
  url: string;
};

export type UserProfile = {
  id: string;
  displayName: string;
  specialization: string;
  technologies: string[];
  skills: string[];
  experienceSummary: string;
  portfolioLinks: PortfolioLink[];
  preferredCategories: OpportunityCategory[];
  updatedAt: string;
};

export type Opportunity = {
  id: string;
  title: string;
  description: string;
  sourceId: string;
  sourceName: string;
  sourceType: SourceType;
  originalUrl: string;
  budgetAmount: number | null;
  budgetCurrency: Currency | null;
  publishedAt: string | null;
  discoveredAt: string;
  technologies: string[];
  category: OpportunityCategory;
  relevanceScore: number;
  status: OpportunityStatus;
  scoreReason: string;
};

export type Source = {
  id: string;
  name: string;
  type: SourceType;
  url: string;
  activity: SourceActivity;
  lastCheckedAt: string | null;
  listingsFound: number;
  notes: string | null;
};

export type ScanRun = {
  id: string;
  sourceId: string | null;
  sourceName: string | null;
  startedAt: string;
  finishedAt: string | null;
  status: ScanStatus;
  listingsFound: number;
  errorMessage: string | null;
};

export type SearchRule = {
  id: string;
  name: string;
  keywords: string[];
  exclusions: string[];
  minBudgetAmount: number | null;
  minBudgetCurrency: Currency;
  categories: OpportunityCategory[];
  monitoringEnabled: boolean;
  intervalMinutes: MonitoringInterval;
  isActive: boolean;
  updatedAt: string;
};

export type DataOrigin = "demo" | "database";

export type ReadyWorkspace = {
  ok: true;
  origin: DataOrigin;
  profile: UserProfile | null;
  opportunities: Opportunity[];
  sources: Source[];
  scanRuns: ScanRun[];
  searchRule: SearchRule | null;
};

export type Workspace =
  | ReadyWorkspace
  | {
      ok: false;
      origin: "database";
      error: string;
    };
