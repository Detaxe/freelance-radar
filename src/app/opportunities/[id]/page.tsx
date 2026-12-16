import Link from "next/link";
import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { RelevanceMeter } from "@/components/relevance-meter";
import { opportunityCategoryLabels, opportunityStatusLabels } from "@/config/catalog";
import { ReadError } from "@/features/dashboard/dashboard-view";
import { StatusForm } from "@/features/opportunities/status-form";
import { formatBudget, formatDateTime } from "@/lib/format";
import { readWorkspace } from "@/lib/data/repository";

export const metadata = { title: "Заказ" };

export default function OpportunityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p className="page-status">Открываем заказ…</p>}>
      <OpportunityContent params={params} />
    </Suspense>
  );
}

async function OpportunityContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [workspace, { id }] = await Promise.all([readWorkspace(), params]);
  if (!workspace.ok) return <ReadError message={workspace.error} />;

  const opportunity = workspace.opportunities.find((item) => item.id === id);
  if (!opportunity) {
    return (
      <div className="page">
        <PageHeader
          title="Заказ не найден"
          lede="В текущих данных нет записи с таким идентификатором."
        />
        <p>
          <Link href="/opportunities">Вернуться к заказам</Link>
        </p>
      </div>
    );
  }

  const paragraphs = opportunity.description.split(/\n\n/).filter(Boolean);

  return (
    <div className="page">
      <p>
        <Link href="/opportunities">К списку заказов</Link>
      </p>
      <PageHeader title={opportunity.title} lede={opportunity.scoreReason} />
      <RelevanceMeter score={opportunity.relevanceScore} />
      <dl className="meta-list">
        <div>
          <dt>Источник</dt>
          <dd>
            {opportunity.sourceName} · {opportunityCategoryLabels[opportunity.category]}
          </dd>
        </div>
        <div>
          <dt>Бюджет</dt>
          <dd>{formatBudget(opportunity.budgetAmount, opportunity.budgetCurrency)}</dd>
        </div>
        <div>
          <dt>Статус</dt>
          <dd>{opportunityStatusLabels[opportunity.status]}</dd>
        </div>
        <div>
          <dt>Опубликовано</dt>
          <dd>{formatDateTime(opportunity.publishedAt)}</dd>
        </div>
        <div>
          <dt>Обнаружено</dt>
          <dd>{formatDateTime(opportunity.discoveredAt)}</dd>
        </div>
        <div>
          <dt>Технологии</dt>
          <dd>{opportunity.technologies.join(", ")}</dd>
        </div>
      </dl>
      <div className="prose">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p>
        <a href={opportunity.originalUrl} rel="noreferrer" target="_blank">
          Открыть оригинал
        </a>
      </p>
      <section className="panel" aria-labelledby="status-heading">
        <div className="panel-h">
          <h2 id="status-heading">Сменить статус</h2>
        </div>
        <div className="empty-copy">
          <StatusForm id={opportunity.id} status={opportunity.status} />
        </div>
      </section>
    </div>
  );
}
