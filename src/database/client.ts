import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "@/database/schema";

export type Database = NeonHttpDatabase<typeof schema>;

let cached: Database | null = null;
let cachedUrl: string | null = null;

export function getDatabaseUrl(): string | null {
  const url = process.env.DATABASE_URL?.trim();
  return url ? url : null;
}

export function assertPostgresUrl(url: string): string | null {
  if (url.startsWith("postgres://") || url.startsWith("postgresql://")) {
    return null;
  }
  return "DATABASE_URL должен быть строкой подключения PostgreSQL (postgres:// или postgresql://).";
}

export function getDatabase(): Database | null {
  const url = getDatabaseUrl();
  if (!url || assertPostgresUrl(url)) return null;
  if (cached && cachedUrl === url) return cached;
  const sql = neon(url);
  cached = drizzle(sql, { schema });
  cachedUrl = url;
  return cached;
}
