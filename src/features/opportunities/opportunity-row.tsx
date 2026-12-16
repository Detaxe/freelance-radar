import Link from "next/link";
import type { Route } from "next";
import { opportunityCategoryLabels, opportunityStatusLabels } from "@/config/catalog";
import { RelevanceMeter } from "@/components/relevance-meter";
import { formatBudget } from "@/lib/format";
import type { Opportunity } from "@/types/domain";

export function OpportunityRow({
  opportunity,
  layout = "columns",
}: {
  opportunity: Opportunity;
  layout?: "columns" | "stack";
}) {
  return (
    <article className="order-row" data-layout={layout}>
      <div className="order-main">
        <Link
          href={`/opportunities/${opportunity.id}` as Route}
          className="order-title"
        >
          {opportunity.title}
        </Link>
        <p className="meta">
          {opportunity.sourceName}
          {" · "}
          {opportunityCategoryLabels[opportunity.category]}
        </p>
        <p className="score-reason">{opportunity.scoreReason}</p>
      </div>
      {layout === "stack" ? (
        <div className="stack-facts">
          <p className="budget">
            {formatBudget(opportunity.budgetAmount, opportunity.budgetCurrency)}
          </p>
          <p className="status-label">{opportunityStatusLabels[opportunity.status]}</p>
          <RelevanceMeter score={opportunity.relevanceScore} />
        </div>
      ) : (
        <>
          <p className="budget">
            {formatBudget(opportunity.budgetAmount, opportunity.budgetCurrency)}
          </p>
          <p className="status-label">{opportunityStatusLabels[opportunity.status]}</p>
          <RelevanceMeter score={opportunity.relevanceScore} />
        </>
      )}
    </article>
  );
}
