"use server";

import { persistSearchRule } from "@/lib/data/repository";
import { parseSettingsForm } from "@/lib/validation/settings";
import { errorState, successState, type ActionState } from "@/types/actions";

export async function saveSettings(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseSettingsForm(formData);
  if (!parsed.ok) {
    return errorState("Правило не записано: проверьте поля.", parsed.fieldErrors);
  }

  const result = await persistSearchRule(parsed.value);
  if (!result.ok) return errorState(result.message);
  return successState("Правило записано в базу.");
}
