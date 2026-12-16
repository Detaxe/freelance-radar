import { HIGH_RELEVANCE_SCORE, scanStatusLabels } from "@/config/catalog";
import { Notice } from "@/components/notice";
import { PageHeader } from "@/components/page-header";
import { OpportunityRow } from "@/features/opportunities/opportunity-row";
import { formatDateTime } from "@/lib/format";
import type { ReadyWorkspace } from "@/types/domain";
export function DashboardView({ workspace }: { workspace: ReadyWorkspace }) {
  const fresh = workspace.opportunities.filter((item) => item.status === "new");
  const relevant = workspace.opportunities
    .filter(
      (item) =>
        item.relevanceScore >= HIGH_RELEVANCE_SCORE &&
        item.status !== "dismissed" &&
        item.status !== "archived",
    )
    .sort((left, right) => right.relevanceScore - left.relevanceScore);
  const activeSources = workspace.sources.filter((source) => source.activity === "active").length;
  const latest = workspace.scanRuns[0] ?? null;
  const emptyDatabase =
    workspace.origin === "database" &&
    workspace.opportunities.length === 0 &&
    workspace.sources.length === 0 &&
    workspace.scanRuns.length === 0;

  return (
    <div className="page">
      <PageHeader
        title="Обзор"
        lede="Новые заказы на сайты, магазины и веб-приложения и то, что ближе к профилю."
      />
      <OriginBanner workspace={workspace} />
      {emptyDatabase ? (
        <Notice tone="empty">База подключена. Записей пока нет, демонстрационные данные не подставлены.</Notice>
      ) : null}
      <dl className="summary">
        <div>
          <dt>Новые</dt>
          <dd>{fresh.length}</dd>
        </div>
        <div>
          <dt>Высокая релевантность</dt>
          <dd>{relevant.length}</dd>
        </div>
        <div>
          <dt>Активные источники</dt>
          <dd>
            {activeSources} из {workspace.sources.length}
          </dd>
        </div>
        <div>
          <dt>Последняя проверка</dt>
          <dd>{latest ? formatDateTime(latest.finishedAt ?? latest.startedAt) : "ещё не было"}</dd>
        </div>
      </dl>
      <div className="desk">
        <section className="panel" aria-labelledby="new-orders">
          <div className="panel-h">
            <h2 id="new-orders">Новые заказы</h2>
            <span className="panel-count">{fresh.length}</span>
          </div>
          {fresh.length === 0 ? (
            <p className="empty-copy">Новых заказов нет.</p>
          ) : (
            <>
              <div className="order-head">
                <span>Заказ</span>
                <span>Бюджет</span>
                <span>Статус</span>
                <span>Оценка</span>
              </div>
              {fresh.map((opportunity) => (
                <OpportunityRow key={opportunity.id} opportunity={opportunity} />
              ))}
            </>
          )}
        </section>
        <div className="desk-side">
          <section className="panel" aria-labelledby="relevant-orders">
            <div className="panel-h">
              <h2 id="relevant-orders">Высокая релевантность</h2>
              <span className="panel-count">от {HIGH_RELEVANCE_SCORE}</span>
            </div>
            {relevant.length === 0 ? (
              <p className="empty-copy">Нет заказов с оценкой от {HIGH_RELEVANCE_SCORE}, которые ещё открыты.</p>
            ) : (
              relevant.map((opportunity) => (
                <OpportunityRow key={opportunity.id} opportunity={opportunity} layout="stack" />
              ))
            )}
          </section>
          <section className="panel" aria-labelledby="scan-log">
            <div className="panel-h">
              <h2 id="scan-log">Последние проверки</h2>
            </div>
            {workspace.scanRuns.length === 0 ? (
              <p className="empty-copy">Проверок ещё не было.</p>
            ) : (
              workspace.scanRuns.map((run) => (
                <article className="log-row" key={run.id}>
                  <p>{run.sourceName ?? "Источник удалён"}</p>
                  <p className="meta">
                    {scanStatusLabels[run.status]}
                    {" · "}
                    {formatDateTime(run.finishedAt ?? run.startedAt)}
                    {" · "}
                    {run.listingsFound} объявл.
                  </p>
                  {run.errorMessage ? <p>{run.errorMessage}</p> : null}
                </article>
              ))
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export function OriginBanner({ workspace }: { workspace: ReadyWorkspace }) {
  if (workspace.origin === "demo") {
    return (
      <Notice tone="demo">
        База данных не подключена. На экране демонстрационные заказы, источники и профиль.
        Сохранение в базу не выполняется и не будет показано как успешное.
      </Notice>
    );
  }
  return null;
}

export function ReadError({ message }: { message: string }) {
  return (
    <div className="page">
      <Notice tone="error">
        База подключена, но чтение не удалось: {message}. Демонстрационные данные не подставлены.
      </Notice>
    </div>
  );
}
