/**
 * PostgreSQL (Neon) access layer.
 * Uses the `pg` driver; the connection string comes from DATABASE_URL.
 */
import { Pool, type PoolClient } from "pg";
import { TopicContentDbError } from "@/lib/topic-content-errors";

let pool: Pool | null = null;

export function getDbPool(): Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString || connectionString.trim().length === 0) {
      throw new TopicContentDbError("DATABASE_URL is not set");
    }
    pool = new Pool({
      connectionString,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });
  }
  return pool;
}

function redactSecrets(message: string): string {
  const connectionString = process.env.DATABASE_URL;
  if (connectionString && message.includes(connectionString)) {
    return message.split(connectionString).join("<redacted>");
  }
  return message;
}

function toDbError(err: unknown): TopicContentDbError {
  const message = err instanceof Error ? redactSecrets(err.message) : String(err);
  return new TopicContentDbError(message);
}

export async function withDbClient<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  let client: PoolClient;
  try {
    client = await getDbPool().connect();
  } catch (err) {
    throw toDbError(err);
  }
  try {
    return await fn(client);
  } catch (err) {
    throw toDbError(err);
  } finally {
    client.release();
  }
}

export async function getDbClient(): Promise<PoolClient> {
  let client: PoolClient;
  try {
    client = await getDbPool().connect();
  } catch (err) {
    throw toDbError(err);
  }
  return client;
}
