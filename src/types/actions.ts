export type ActionState = {
  status: "idle" | "error" | "success";
  message: string;
  fieldErrors: Record<string, string>;
};

export const idleActionState: ActionState = {
  status: "idle",
  message: "",
  fieldErrors: {},
};

export function errorState(
  message: string,
  fieldErrors: Record<string, string> = {},
): ActionState {
  return { status: "error", message, fieldErrors };
}

export function successState(message: string): ActionState {
  return { status: "success", message, fieldErrors: {} };
}
