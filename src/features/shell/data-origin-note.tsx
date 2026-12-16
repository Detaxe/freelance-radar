import { readWorkspace } from "@/lib/data/repository";

export async function DataOriginNote() {
  const workspace = await readWorkspace();
  const label = !workspace.ok
    ? "База недоступна"
    : workspace.origin === "demo"
      ? "Демонстрационные данные"
      : "PostgreSQL";

  return <p className="origin-note">{label}</p>;
}
