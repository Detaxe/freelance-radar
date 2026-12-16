import Link from "next/link";
import { Suspense } from "react";
import { NativeSelect } from "@/components/forms/native-select";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { sourceActivityLabels, sourceTypeLabels } from "@/config/catalog";
import { OriginBanner, ReadError } from "@/features/dashboard/dashboard-view";
import { formatDateTime } from "@/lib/format";
import { readWorkspace } from "@/lib/data/repository";
import {
  filterSources,
  hasActiveSourceFilters,
  parseSourceQuery,
} from "@/lib/data/source-filters";
import { sourceActivities, sourceTypes } from "@/types/domain";

export const metadata = { title: "Источники" };

export default function SourcesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<p className="page-status">Читаем источники…</p>}>
      <SourcesContent searchParams={searchParams} />
    </Suspense>
  );
}

async function SourcesContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [workspace, params] = await Promise.all([readWorkspace(), searchParams]);
  if (!workspace.ok) return <ReadError message={workspace.error} />;

  const query = parseSourceQuery(params);
  const visible = filterSources(workspace.sources, query);
  const filtersActive = hasActiveSourceFilters(query);

  return (
    <div className="page">
      <PageHeader
        title="Источники"
        lede="Откуда позже будут приходить объявления. Сбор в этой версии не запускается."
      />
      <OriginBanner workspace={workspace} />
      {workspace.origin === "database" && workspace.sources.length === 0 ? (
        <p className="empty-copy">База подключена. Источников пока нет.</p>
      ) : null}
      <form
        className="filters"
        method="get"
        action="/sources"
        key={`${query.type}|${query.activity}`}
      >
        <div className="field">
          <Label htmlFor="source-type">Тип</Label>
          <NativeSelect id="source-type" name="type" defaultValue={query.type}>
            <option value="all">Все типы</option>
            {sourceTypes.map((type) => (
              <option key={type} value={type}>
                {sourceTypeLabels[type]}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="field">
          <Label htmlFor="source-activity">Активность</Label>
          <NativeSelect id="source-activity" name="activity" defaultValue={query.activity}>
            <option value="all">Любая</option>
            {sourceActivities.map((activity) => (
              <option key={activity} value={activity}>
                {sourceActivityLabels[activity]}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="action-row">
          <Button type="submit">Показать</Button>
          {filtersActive ? <Link href="/sources">Сбросить</Link> : null}
        </div>
      </form>
      <section className="panel" aria-labelledby="source-list">
        <div className="panel-h">
          <h2 id="source-list">Список источников</h2>
          <span className="panel-count">
            {visible.length} из {workspace.sources.length}
          </span>
        </div>
        {visible.length > 0 ? (
          <div className="source-head">
            <span>Источник</span>
            <span>Тип</span>
            <span>Активность</span>
            <span>Последняя проверка</span>
            <span>Объявления</span>
          </div>
        ) : null}
        {visible.length === 0 ? (
          <p className="empty-copy">
            По этому фильтру источников нет.{" "}
            {filtersActive ? <Link href="/sources">Сбросить фильтры</Link> : null}
          </p>
        ) : (
          visible.map((source) => (
            <article className="source-row" key={source.id}>
              <div>
                <p className="status-label">{source.name}</p>
                {source.notes ? <p className="meta">{source.notes}</p> : null}
                <p>
                  <a href={source.url} rel="noreferrer" target="_blank">
                    Открыть источник
                  </a>
                </p>
              </div>
              <p>
                <span className="source-label">Тип: </span>
                {sourceTypeLabels[source.type]}
              </p>
              <p>
                <span className="source-label">Активность: </span>
                {sourceActivityLabels[source.activity]}
              </p>
              <p>
                <span className="source-label">Проверка: </span>
                {formatDateTime(source.lastCheckedAt)}
              </p>
              <p className="budget">
                <span className="source-label">Объявлений: </span>
                {source.listingsFound}
              </p>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
