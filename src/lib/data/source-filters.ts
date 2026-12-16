import {
  sourceActivities,
  sourceTypes,
  type Source,
  type SourceActivity,
  type SourceType,
} from "@/types/domain";

export type SourceQuery = {
  type: SourceType | "all";
  activity: SourceActivity | "all";
};

const typeSet = new Set<string>(sourceTypes);
const activitySet = new Set<string>(sourceActivities);

export function parseSourceQuery(
  params: Record<string, string | string[] | undefined>,
): SourceQuery {
  const type = first(params.type);
  const activity = first(params.activity);
  return {
    type: typeSet.has(type) ? (type as SourceType) : "all",
    activity: activitySet.has(activity) ? (activity as SourceActivity) : "all",
  };
}

export function filterSources(
  items: readonly Source[],
  query: SourceQuery,
): Source[] {
  return items.filter((item) => {
    if (query.type !== "all" && item.type !== query.type) return false;
    if (query.activity !== "all" && item.activity !== query.activity) return false;
    return true;
  });
}

export function hasActiveSourceFilters(query: SourceQuery): boolean {
  return query.type !== "all" || query.activity !== "all";
}

function first(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}
