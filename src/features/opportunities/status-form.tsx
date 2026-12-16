"use client";

import { useActionState, useState } from "react";
import { NativeSelect } from "@/components/forms/native-select";
import { Button } from "@/components/ui/button";
import { opportunityStatusLabels } from "@/config/catalog";
import { saveOpportunityStatus } from "@/features/opportunities/actions";
import { idleActionState } from "@/types/actions";
import { opportunityStatuses, type OpportunityStatus } from "@/types/domain";

export function StatusForm({
  id,
  status,
}: {
  id: string;
  status: OpportunityStatus;
}) {
  const [state, action, pending] = useActionState(saveOpportunityStatus, idleActionState);
  const [selected, setSelected] = useState(status);

  return (
    <form
      className="form"
      action={action}
      onReset={(event) => event.preventDefault()}
    >
      <input type="hidden" name="id" value={id} />
      <div className="field">
        <label htmlFor="status">Статус заказа</label>
        <NativeSelect
          id="status"
          name="status"
          value={selected}
          onChange={(event) => {
            const next = event.target.value;
            if (isOpportunityStatus(next)) setSelected(next);
          }}
          aria-invalid={state.fieldErrors.status ? true : undefined}
          aria-describedby={state.fieldErrors.status ? "status-error" : undefined}
        >
          {opportunityStatuses.map((item) => (
            <option key={item} value={item}>
              {opportunityStatusLabels[item]}
            </option>
          ))}
        </NativeSelect>
        {state.fieldErrors.status ? (
          <p id="status-error" className="field-error">
            {state.fieldErrors.status}
          </p>
        ) : null}
      </div>
      <div className="action-row">
        <Button type="submit" disabled={pending}>
          {pending ? "Записываем…" : "Сохранить статус"}
        </Button>
        {state.message ? (
          <p className="action-message" data-status={state.status} role={state.status === "error" ? "alert" : "status"}>
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function isOpportunityStatus(value: string): value is OpportunityStatus {
  return opportunityStatuses.some((item) => item === value);
}
