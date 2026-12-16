import { revalidatePath } from "next/cache";
import { connection } from "next/server";
import { cache } from "react";
import { z } from "zod";
import {
  assertPostgresUrl,
  getDatabase,
  getDatabaseUrl,
  type Database,
} from "@/database/client";
import {
  selectOpportunities,
  selectProfile,
  selectScanRuns,
  selectSearchRule,
  selectSources,
  writeOpportunityStatus,
  writeProfile,
  writeSearchRule,
} from "@/database/queries";
import { demoWorkspace } from "@/lib/demo/fixtures";
import { publicDatabaseError } from "@/lib/data/public-error";
import type { ProfileInput } from "@/lib/validation/profile";
import type { SettingsInput } from "@/lib/validation/settings";
import type { OpportunityStatus, Workspace } from "@/types/domain";

const unconfiguredMessage =
  "DATABASE_URL не задан. Изменение не записано в базу, демонстрационные данные не изменяются.";

export const readWorkspace = cache(async (): Promise<Workspace> => {
  await connection();
  const url = getDatabaseUrl();
  if (!url) return demoWorkspace;

  const protocolError = assertPostgresUrl(url);
  if (protocolError) return { ok: false, origin: "database", error: protocolError };

  const db = getDatabase();
  if (!db) {
    return { ok: false, origin: "database", error: "Клиент базы не создан." };
  }

  try {
    const [opportunities, sources, scanRuns, profile, searchRule] = await Promise.all([
      selectOpportunities(db),
      selectSources(db),
      selectScanRuns(db),
      selectProfile(db),
      selectSearchRule(db),
    ]);
    return {
      ok: true,
      origin: "database",
      opportunities,
      sources,
      scanRuns,
      profile,
      searchRule,
    };
  } catch (error) {
    const message = publicDatabaseError(error);
    console.error("[database]", message);
    return { ok: false, origin: "database", error: message };
  }
});

export async function persistOpportunityStatus(
  id: string,
  status: OpportunityStatus,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const ready = await requireDatabase();
  if (!ready.ok) return ready;
  if (!z.uuid().safeParse(id).success) {
    return { ok: false, message: "Идентификатор заказа не похож на UUID. Статус не записан." };
  }
  try {
    const updated = await writeOpportunityStatus(ready.db, id, status);
    if (!updated) return { ok: false, message: "Заказ с таким идентификатором в базе не найден." };
    refresh();
    return { ok: true };
  } catch (error) {
    return { ok: false, message: publicDatabaseError(error) };
  }
}

export async function persistProfile(
  input: ProfileInput,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const ready = await requireDatabase();
  if (!ready.ok) return ready;
  try {
    await writeProfile(ready.db, input);
    refresh();
    return { ok: true };
  } catch (error) {
    return { ok: false, message: publicDatabaseError(error) };
  }
}

export async function persistSearchRule(
  input: SettingsInput,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const ready = await requireDatabase();
  if (!ready.ok) return ready;
  try {
    await writeSearchRule(ready.db, input);
    refresh();
    return { ok: true };
  } catch (error) {
    return { ok: false, message: publicDatabaseError(error) };
  }
}

async function requireDatabase(): Promise<
  { ok: true; db: Database } | { ok: false; message: string }
> {
  const url = getDatabaseUrl();
  if (!url) return { ok: false, message: unconfiguredMessage };
  const protocolError = assertPostgresUrl(url);
  if (protocolError) return { ok: false, message: protocolError };
  const db = getDatabase();
  if (!db) return { ok: false, message: "Клиент базы не создан. Изменение не записано." };
  return { ok: true, db };
}

function refresh(): void {
  revalidatePath("/", "layout");
}
