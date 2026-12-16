import {
  opportunityCategoryLabels,
  opportunityStatusLabels,
} from "@/config/catalog";
import {
  opportunityCategories,
  opportunityStatuses,
  type Opportunity,
  type OpportunityCategory,
  type OpportunityStatus,
} from "@/types/domain";

export const opportunitySorts = [
  "discovered",
  "relevance",
  "published",
  "budget",
] as const;

export type OpportunitySort = (typeof opportunitySorts)[number];

export type OpportunityQuery = {
  q: string;
  status: OpportunityStatus | "all";
  category: OpportunityCategory | "all";
  sort: OpportunitySort;
};

const sortSet = new Set<string>(opportunitySorts);
const statusSet = new Set<string>(opportunityStatuses);
const categorySet = new Set<string>(opportunityCategories);

export function parseOpportunityQuery(
  params: Record<string, string | string[] | undefined>,
): OpportunityQuery {
  const q = first(params.q).trim();
  const statusValue = first(params.status);
  const categoryValue = first(params.category);
  const sortValue = first(params.sort);

  return {
    q,
    status: statusSet.has(statusValue)
      ? (statusValue as OpportunityStatus)
      : "all",
    category: categorySet.has(categoryValue)
      ? (categoryValue as OpportunityCategory)
      : "all",
    sort: sortSet.has(sortValue) ? (sortValue as OpportunitySort) : "discovered",
  };
}

export function filterOpportunities(
  items: readonly Opportunity[],
  query: OpportunityQuery,
): Opportunity[] {
  const needle = query.q.toLocaleLowerCase("ru");
  const filtered = items.filter((item) => {
    if (query.status !== "all" && item.status !== query.status) return false;
    if (query.category !== "all" && item.category !== query.category) return false;
    if (!needle) return true;
    const haystack = [
      item.title,
      item.description,
      item.sourceName,
      item.scoreReason,
      item.technologies.join(" "),
      opportunityCategoryLabels[item.category],
      opportunityStatusLabels[item.status],
    ]
      .join("\n")
      .toLocaleLowerCase("ru");
    return haystack.includes(needle);
  });

  return filtered.sort((left, right) => compareOpportunities(left, right, query.sort));
}

export function hasActiveOpportunityFilters(query: OpportunityQuery): boolean {
  return query.q.length > 0 || query.status !== "all" || query.category !== "all";
}

function compareOpportunities(
  left: Opportunity,
  right: Opportunity,
  sort: OpportunitySort,
): number {
  const discovered = right.discoveredAt.localeCompare(left.discoveredAt);
  switch (sort) {
    case "relevance":
      return right.relevanceScore - left.relevanceScore || discovered;
    case "budget":
      return budgetKey(right) - budgetKey(left) || discovered;
    case "published":
      return timeKey(right.publishedAt) - timeKey(left.publishedAt) || discovered;
    case "discovered":
      return discovered;
  }
}

function budgetKey(item: Opportunity): number {
  return item.budgetAmount ?? Number.NEGATIVE_INFINITY;
}

function timeKey(iso: string | null): number {
  if (!iso) return Number.NEGATIVE_INFINITY;
  const value = new Date(iso).getTime();
  return Number.isNaN(value) ? Number.NEGATIVE_INFINITY : value;
}

function first(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}
