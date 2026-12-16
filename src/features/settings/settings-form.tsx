"use client";

import { useState } from "react";
import { useActionState } from "react";
import { describedBy, Field } from "@/components/forms/field";
import { NativeSelect } from "@/components/forms/native-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  currencyLabels,
  monitoringIntervalLabels,
  opportunityCategoryLabels,
} from "@/config/catalog";
import { saveSettings } from "@/features/settings/actions";
import { idleActionState } from "@/types/actions";
import {
  currencies,
  monitoringIntervals,
  opportunityCategories,
  type OpportunityCategory,
} from "@/types/domain";
import type { SettingsInput } from "@/lib/validation/settings";

export function SettingsForm({ initial }: { initial: SettingsInput }) {
  const [state, action, pending] = useActionState(saveSettings, idleActionState);
  const [values, setValues] = useState(initial);
  const [keywordText, setKeywordText] = useState(initial.keywords.join("\n"));
  const [exclusionText, setExclusionText] = useState(initial.exclusions.join("\n"));
  const [budgetText, setBudgetText] = useState(
    initial.minBudgetAmount === null ? "" : String(initial.minBudgetAmount),
  );

  function toggleCategory(category: OpportunityCategory) {
    setValues((current) => {
      const exists = current.categories.includes(category);
      return {
        ...current,
        categories: exists
          ? current.categories.filter((item) => item !== category)
          : [...current.categories, category],
      };
    });
  }

  return (
    <form className="form" action={action} onReset={(event) => event.preventDefault()}>
      <Field
        id="keywords"
        label="Ключевые слова"
        hint="Каждое слово или фраза с новой строки."
        error={state.fieldErrors.keywords}
        required
      >
        <Textarea
          id="keywords"
          name="keywords"
          value={keywordText}
          onChange={(event) => setKeywordText(event.target.value)}
          required
          aria-invalid={Boolean(state.fieldErrors.keywords)}
          aria-describedby={describedBy("keywords", true, Boolean(state.fieldErrors.keywords))}
        />
      </Field>
      <Field
        id="exclusions"
        label="Исключения"
        hint="Каждое исключение с новой строки. Такие объявления позже можно будет отсекать."
        error={state.fieldErrors.exclusions}
      >
        <Textarea
          id="exclusions"
          name="exclusions"
          value={exclusionText}
          onChange={(event) => setExclusionText(event.target.value)}
          aria-invalid={Boolean(state.fieldErrors.exclusions)}
          aria-describedby={describedBy("exclusions", true, Boolean(state.fieldErrors.exclusions))}
        />
      </Field>
      <Field
        id="minBudgetAmount"
        label="Минимальный бюджет"
        hint="Целое число. Пустое поле означает, что нижняя граница не задана."
        error={state.fieldErrors.minBudgetAmount}
      >
        <Input
          id="minBudgetAmount"
          name="minBudgetAmount"
          inputMode="numeric"
          value={budgetText}
          onChange={(event) => setBudgetText(event.target.value)}
          aria-invalid={Boolean(state.fieldErrors.minBudgetAmount)}
          aria-describedby={describedBy(
            "minBudgetAmount",
            true,
            Boolean(state.fieldErrors.minBudgetAmount),
          )}
        />
      </Field>
      <Field id="minBudgetCurrency" label="Валюта порога" error={state.fieldErrors.minBudgetCurrency}>
        <NativeSelect
          id="minBudgetCurrency"
          name="minBudgetCurrency"
          value={values.minBudgetCurrency}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              minBudgetCurrency: event.target.value as SettingsInput["minBudgetCurrency"],
            }))
          }
          aria-invalid={Boolean(state.fieldErrors.minBudgetCurrency)}
        >
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currencyLabels[currency]}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <fieldset className="choice-set">
        <legend>Мониторинг</legend>
        <p className="hint">
          Интервал сохранится вместе с правилом. Сбор объявлений в этой версии не запускается.
        </p>
        <label className="check">
          <input
            type="checkbox"
            name="monitoringEnabled"
            value="true"
            checked={values.monitoringEnabled}
            onChange={(event) =>
              setValues((current) => ({ ...current, monitoringEnabled: event.target.checked }))
            }
          />
          Мониторинг включён
        </label>
        <Field id="intervalMinutes" label="Интервал проверки" error={state.fieldErrors.intervalMinutes}>
          <NativeSelect
            id="intervalMinutes"
            name="intervalMinutes"
            value={String(values.intervalMinutes)}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                intervalMinutes: Number(event.target.value) as SettingsInput["intervalMinutes"],
              }))
            }
          >
            {monitoringIntervals.map((interval) => (
              <option key={interval} value={interval}>
                {monitoringIntervalLabels[interval]}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </fieldset>
      <fieldset className="choice-set">
        <legend>Типы заказов в правиле</legend>
        {opportunityCategories.map((category) => (
          <label className="check" key={category}>
            <input
              type="checkbox"
              name="categories"
              value={category}
              checked={values.categories.includes(category)}
              onChange={() => toggleCategory(category)}
            />
            {opportunityCategoryLabels[category]}
          </label>
        ))}
      </fieldset>
      <div className="action-row">
        <Button type="submit" disabled={pending}>
          {pending ? "Записываем…" : "Сохранить правило"}
        </Button>
        {state.message ? (
          <p
            className="action-message"
            data-status={state.status}
            role={state.status === "error" ? "alert" : "status"}
          >
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
