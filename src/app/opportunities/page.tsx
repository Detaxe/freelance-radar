import Link from "next/link";
import { Suspense } from "react";
import { NativeSelect } from "@/components/forms/native-select";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { opportunityCategoryLabels, opportunityStatusLabels } from "@/config/catalog";
import { OriginBanner, ReadError } from "@/features/dashboard/dashboard-view";
import { OpportunityRow } from "@/features/opportunities/opportunity-row";
import {
  filterOpportunities,
  hasActiveOpportunityFilters,
  opportunitySorts,
  parseOpportunityQuery,
  type OpportunitySort,
} from "@/lib/data/filters";
import { readWorkspace } from "@/lib/data/repository";
import { opportunityCategories, opportunityStatuses } from "@/types/domain";

export const metadata = { title: "Заказы" };

const sortLabels: Record<OpportunitySort, string> = {
  discovered: "Сначала новые",
  relevance: "По релевантности",
  published: "По дате публикации",
  budget: "По бюджету",
};

export default function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<p className="page-status">Читаем ленту заказов…</p>}>
      <OpportunitiesContent searchParams={searchParams} />
    </Suspense>
  );
}

async function OpportunitiesContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [workspace, params] = await Promise.all([readWorkspace(), searchParams]);
  if (!workspace.ok) return <ReadError message={workspace.error} />;

  const query = parseOpportunityQuery(params);
  const visible = filterOpportunities(workspace.opportunities, query);
  const filtersActive = hasActiveOpportunityFilters(query);

  return (
    <div className="page">
      <PageHeader
        title="Заказы"
        lede="Лента найденных объявлений. Поиск, фильтры и сортировка применяются к уже загруженным записям."
      />
      <OriginBanner workspace={workspace} />
      {workspace.origin === "database" && workspace.opportunities.length === 0 ? (
        <p className="empty-copy">База подключена. Заказов пока нет.</p>
      ) : null}
      <form
        className="filters"
        method="get"
        action="/opportunities"
        key={`${query.q}|${query.status}|${query.category}|${query.sort}`}
      >
        <div className="field">
          <Label htmlFor="q">Поиск</Label>
          <Input id="q" name="q" defaultValue={query.q} />
        </div>
        <div className="field">
          <Label htmlFor="filter-status">Статус</Label>
          <NativeSelect id="filter-status" name="status" defaultValue={query.status}>
            <option value="all">Все статусы</option>
            {opportunityStatuses.map((status) => (
              <option key={status} value={status}>
                {opportunityStatusLabels[status]}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="field">
          <Label htmlFor="filter-category">Категория</Label>
          <NativeSelect id="filter-category" name="category" defaultValue={query.category}>
            <option value="all">Все категории</option>
            {opportunityCategories.map((category) => (
              <option key={category} value={category}>
                {opportunityCategoryLabels[category]}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="field">
          <Label htmlFor="filter-sort">Сортировка</Label>
          <NativeSelect id="filter-sort" name="sort" defaultValue={query.sort}>
            {opportunitySorts.map((sort) => (
              <option key={sort} value={sort}>
                {sortLabels[sort]}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="action-row">
          <Button type="submit">Показать</Button>
          {filtersActive ? <Link href="/opportunities">Сбросить</Link> : null}
        </div>
      </form>
      <section className="panel" aria-labelledby="order-feed">
        <div className="panel-h">
          <h2 id="order-feed">Найденные заказы</h2>
          <span className="panel-count">
            {visible.length} из {workspace.opportunities.length}
          </span>
        </div>
        {visible.length === 0 ? (
          <p className="empty-copy">
            По этому запросу заказов нет.
            {filtersActive ? (
              <>
                {" "}
                <Link href="/opportunities">Сбросить фильтры</Link>
              </>
            ) : null}
          </p>
        ) : (
          <>
            <div className="order-head">
              <span>Заказ</span>
              <span>Бюджет</span>
              <span>Статус</span>
              <span>Оценка</span>
            </div>
            {visible.map((opportunity) => (
              <OpportunityRow key={opportunity.id} opportunity={opportunity} />
            ))}
          </>
        )}
      </section>
    </div>
  );
}
