"use client";

import { useState } from "react";
import { useActionState } from "react";
import { describedBy, Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { opportunityCategoryLabels } from "@/config/catalog";
import { saveProfile } from "@/features/profile/actions";
import { idleActionState } from "@/types/actions";
import {
  opportunityCategories,
  type OpportunityCategory,
  type PortfolioLink,
} from "@/types/domain";
import type { ProfileInput } from "@/lib/validation/profile";

type FormValues = ProfileInput & { portfolioLinks: PortfolioLink[] };

export function ProfileForm({ initial }: { initial: ProfileInput }) {
  const [state, action, pending] = useActionState(saveProfile, idleActionState);
  const [values, setValues] = useState<FormValues>(() => withSlots(initial));
  const [technologyText, setTechnologyText] = useState(initial.technologies.join(", "));
  const [skillText, setSkillText] = useState(initial.skills.join(", "));

  function patch(partial: Partial<FormValues>) {
    setValues((current) => ({ ...current, ...partial }));
  }

  function toggleCategory(category: OpportunityCategory) {
    setValues((current) => {
      const exists = current.preferredCategories.includes(category);
      return {
        ...current,
        preferredCategories: exists
          ? current.preferredCategories.filter((item) => item !== category)
          : [...current.preferredCategories, category],
      };
    });
  }

  return (
    <form className="form" action={action} onReset={(event) => event.preventDefault()}>
      <Field
        id="displayName"
        label="Как подписывать профиль"
        error={state.fieldErrors.displayName}
        required
      >
        <Input
          id="displayName"
          name="displayName"
          value={values.displayName}
          onChange={(event) => patch({ displayName: event.target.value })}
          required
          maxLength={80}
          aria-invalid={Boolean(state.fieldErrors.displayName)}
          aria-describedby={describedBy("displayName", false, Boolean(state.fieldErrors.displayName))}
        />
      </Field>
      <Field
        id="specialization"
        label="Специализация"
        error={state.fieldErrors.specialization}
      >
        <Input
          id="specialization"
          name="specialization"
          value={values.specialization}
          onChange={(event) => patch({ specialization: event.target.value })}
          maxLength={160}
          aria-invalid={Boolean(state.fieldErrors.specialization)}
          aria-describedby={describedBy("specialization", false, Boolean(state.fieldErrors.specialization))}
        />
      </Field>
      <Field
        id="technologies"
        label="Технологии"
        hint="Через запятую."
        error={state.fieldErrors.technologies}
      >
        <Input
          id="technologies"
          name="technologies"
          value={technologyText}
          onChange={(event) => setTechnologyText(event.target.value)}
          aria-invalid={Boolean(state.fieldErrors.technologies)}
          aria-describedby={describedBy("technologies", true, Boolean(state.fieldErrors.technologies))}
        />
      </Field>
      <Field id="skills" label="Навыки" hint="Через запятую." error={state.fieldErrors.skills}>
        <Input
          id="skills"
          name="skills"
          value={skillText}
          onChange={(event) => setSkillText(event.target.value)}
          aria-invalid={Boolean(state.fieldErrors.skills)}
          aria-describedby={describedBy("skills", true, Boolean(state.fieldErrors.skills))}
        />
      </Field>
      <Field id="experienceSummary" label="Опыт" error={state.fieldErrors.experienceSummary}>
        <Textarea
          id="experienceSummary"
          name="experienceSummary"
          value={values.experienceSummary}
          onChange={(event) => patch({ experienceSummary: event.target.value })}
          maxLength={4000}
          aria-invalid={Boolean(state.fieldErrors.experienceSummary)}
          aria-describedby={describedBy(
            "experienceSummary",
            false,
            Boolean(state.fieldErrors.experienceSummary),
          )}
        />
      </Field>
      <fieldset className="choice-set">
        <legend>Ссылки на портфолио</legend>
        <p className="hint">Полный адрес, начиная с https://. Пустые строки не сохраняются.</p>
        {values.portfolioLinks.map((link, index) => (
          <div className="form" key={index}>
            <Field
              id={`portfolioLabel${index}`}
              label={`Название ссылки ${index + 1}`}
              error={state.fieldErrors[`portfolioLabel${index}`]}
            >
              <Input
                id={`portfolioLabel${index}`}
                name={`portfolioLabel${index}`}
                value={link.label}
                onChange={(event) => updateLink(index, { label: event.target.value })}
                maxLength={80}
                aria-invalid={Boolean(state.fieldErrors[`portfolioLabel${index}`])}
                aria-describedby={describedBy(
                  `portfolioLabel${index}`,
                  false,
                  Boolean(state.fieldErrors[`portfolioLabel${index}`]),
                )}
              />
            </Field>
            <Field
              id={`portfolioUrl${index}`}
              label={`Адрес ссылки ${index + 1}`}
              error={state.fieldErrors[`portfolioUrl${index}`]}
            >
              <Input
                id={`portfolioUrl${index}`}
                name={`portfolioUrl${index}`}
                type="url"
                inputMode="url"
                value={link.url}
                onChange={(event) => updateLink(index, { url: event.target.value })}
                maxLength={300}
                aria-invalid={Boolean(state.fieldErrors[`portfolioUrl${index}`])}
                aria-describedby={describedBy(
                  `portfolioUrl${index}`,
                  false,
                  Boolean(state.fieldErrors[`portfolioUrl${index}`]),
                )}
              />
            </Field>
          </div>
        ))}
      </fieldset>
      <fieldset className="choice-set">
        <legend>Предпочтительные типы заказов</legend>
        {state.fieldErrors.preferredCategories ? (
          <p id="preferredCategories-error" className="field-error">
            {state.fieldErrors.preferredCategories}
          </p>
        ) : null}
        {opportunityCategories.map((category) => (
          <label className="check" key={category}>
            <input
              type="checkbox"
              name="preferredCategories"
              value={category}
              checked={values.preferredCategories.includes(category)}
              onChange={() => toggleCategory(category)}
            />
            {opportunityCategoryLabels[category]}
          </label>
        ))}
      </fieldset>
      <div className="action-row">
        <Button type="submit" disabled={pending}>
          {pending ? "Записываем…" : "Сохранить профиль"}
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

  function updateLink(index: number, partial: Partial<PortfolioLink>) {
    setValues((current) => ({
      ...current,
      portfolioLinks: current.portfolioLinks.map((link, linkIndex) =>
        linkIndex === index ? { ...link, ...partial } : link,
      ),
    }));
  }
}

function withSlots(initial: ProfileInput): FormValues {
  const portfolioLinks = [...initial.portfolioLinks];
  while (portfolioLinks.length < 3) portfolioLinks.push({ label: "", url: "" });
  return { ...initial, portfolioLinks: portfolioLinks.slice(0, 3) };
}
