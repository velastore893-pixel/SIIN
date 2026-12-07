import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// Do not throw at import time: Next.js imports route modules during the build
// ("Collecting page data"), when env vars may be missing. The pool connects
// lazily, so a placeholder URL only fails if a query actually runs.
const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://placeholder:placeholder@127.0.0.1:5432/placeholder";

if (!process.env.DATABASE_URL) {
  console.warn("DATABASE_URL is not set - database queries will fail.");
}

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl,

    // Keep each Vercel instance lightweight.
    max: 2,

    // Close unused connections instead of keeping them open too long.
    idleTimeoutMillis: 10000,

    // Do not leave a request hanging forever if DB is unavailable.
    connectionTimeoutMillis: 10000,

    keepAlive: true,
    allowExitOnIdle: true,
  });

// Reuse the same pool inside the same warm Vercel instance.
globalForDb.__arenaNextJsPostgresqlPool = pool;

export const db = drizzle(pool);
