export function publicDatabaseError(error: unknown): string {
  const secret = process.env.DATABASE_URL?.trim();
  const raw =
    error instanceof Error ? error.message : "Неизвестная ошибка базы данных";
  const cleaned = secret ? raw.split(secret).join("[скрыто]") : raw;
  return cleaned.trim() || "Неизвестная ошибка базы данных";
}
