import { Suspense } from "react";
import { Notice } from "@/components/notice";
import { PageHeader } from "@/components/page-header";
import { OriginBanner, ReadError } from "@/features/dashboard/dashboard-view";
import { InterfaceSettings } from "@/features/settings/interface-settings";
import { SettingsForm } from "@/features/settings/settings-form";
import { readWorkspace } from "@/lib/data/repository";
import type { SettingsInput } from "@/lib/validation/settings";

export const metadata = { title: "Настройки" };

const blankRule: SettingsInput = {
  keywords: [],
  exclusions: [],
  minBudgetAmount: null,
  minBudgetCurrency: "RUB",
  categories: [],
  monitoringEnabled: true,
  intervalMinutes: 60,
};

export default function SettingsPage() {
  return (
    <Suspense fallback={<p className="page-status">Читаем настройки…</p>}>
      <SettingsContent />
    </Suspense>
  );
}

async function SettingsContent() {
  const workspace = await readWorkspace();
  if (!workspace.ok) {
    return (
      <div className="page">
        <ReadError message={workspace.error} />
        <section className="panel" aria-labelledby="interface-heading">
          <div className="panel-h">
            <h2 id="interface-heading">Интерфейс</h2>
          </div>
          <div className="empty-copy">
            <InterfaceSettings />
          </div>
        </section>
      </div>
    );
  }

  const initial: SettingsInput = workspace.searchRule
    ? {
        keywords: workspace.searchRule.keywords,
        exclusions: workspace.searchRule.exclusions,
        minBudgetAmount: workspace.searchRule.minBudgetAmount,
        minBudgetCurrency: workspace.searchRule.minBudgetCurrency,
        categories: workspace.searchRule.categories,
        monitoringEnabled: workspace.searchRule.monitoringEnabled,
        intervalMinutes: workspace.searchRule.intervalMinutes,
      }
    : blankRule;

  return (
    <div className="page">
      <PageHeader
        title="Настройки"
        lede="Правило отбора заказов и то, как устроен этот экран."
      />
      <OriginBanner workspace={workspace} />
      {workspace.origin === "database" && !workspace.searchRule ? (
        <Notice tone="empty">В базе правила ещё нет. Сохранение создаст первую запись.</Notice>
      ) : null}
      <section className="panel" aria-labelledby="rule-heading">
        <div className="panel-h">
          <h2 id="rule-heading">Правило отбора</h2>
        </div>
        <div className="empty-copy">
          <SettingsForm key={workspace.searchRule?.updatedAt ?? "new"} initial={initial} />
        </div>
      </section>
      <section className="panel" aria-labelledby="interface-heading">
        <div className="panel-h">
          <h2 id="interface-heading">Интерфейс</h2>
        </div>
        <div className="empty-copy">
          <InterfaceSettings />
        </div>
      </section>
    </div>
  );
}
