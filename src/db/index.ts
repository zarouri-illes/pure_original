import { drizzle } from "drizzle-orm/d1";
import type { D1Database } from "@cloudflare/workers-types";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { schema } from "./schema";

export function createDb(d1: D1Database) {
  return drizzle(d1, { schema });
}

export type Database = ReturnType<typeof createDb>;

export function getDb(): Database {
  const { env } = getCloudflareContext();
  return createDb(env.DB);
}

export async function getDbAsync(): Promise<Database> {
  const { env } = await getCloudflareContext({ async: true });
  return createDb(env.DB);
}
