"use server";

import { persistProfile } from "@/lib/data/repository";
import { parseProfileForm } from "@/lib/validation/profile";
import { errorState, successState, type ActionState } from "@/types/actions";

export async function saveProfile(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseProfileForm(formData);
  if (!parsed.ok) {
    return errorState("Профиль не записан: проверьте поля.", parsed.fieldErrors);
  }

  const result = await persistProfile(parsed.value);
  if (!result.ok) return errorState(result.message);
  return successState("Профиль записан в базу.");
}
