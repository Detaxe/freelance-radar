"use server";

import { persistOpportunityStatus } from "@/lib/data/repository";
import { errorState, successState, type ActionState } from "@/types/actions";
import { opportunityStatuses, type OpportunityStatus } from "@/types/domain";

export async function saveOpportunityStatus(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!isStatus(status)) {
    return errorState("Выберите статус из списка.", { status: "Такого статуса нет." });
  }

  const result = await persistOpportunityStatus(id, status);
  if (!result.ok) return errorState(result.message);
  return successState("Статус записан в базу.");
}

function isStatus(value: string): value is OpportunityStatus {
  return opportunityStatuses.some((status) => status === value);
}
