import { readFile, readdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { Client } from "pg";

for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) process.loadEnvFile(resolve(file));
}

const databaseUrl = process.env.DIRECT_URL || process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DIRECT_URL or DATABASE_URL is missing. Add a Supabase PostgreSQL connection string to .env.local, then rerun npm run db:sync.");
  process.exit(1);
}
const expectedProjectRef = "yvflrlpfxkewhlvbldft";
try {
  const target = new URL(databaseUrl);
  const projectMatches = target.hostname.includes(expectedProjectRef)
    || decodeURIComponent(target.username).includes(expectedProjectRef);
  if (!projectMatches) throw new Error();
} catch {
  console.error("DATABASE_URL does not identify the configured Supabase project. Use this project's direct or session-pooler connection string.");
  process.exit(1);
}
const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
if (!adminEmail) {
  console.error("ADMIN_EMAIL is missing. Set it to the verified owner account email before syncing the database.");
  process.exit(1);
}

const caPath = resolve(process.env.SUPABASE_DB_CA_CERT || "public/supabase-prod-ca-2021.crt");
if (!existsSync(caPath)) {
  console.error(`Supabase PostgreSQL CA certificate is missing at ${caPath}. Download it from Project Settings > Database > SSL Configuration.`);
  process.exit(1);
}

const parsedDatabaseUrl = new URL(databaseUrl);
parsedDatabaseUrl.searchParams.delete("sslmode");
parsedDatabaseUrl.searchParams.delete("sslrootcert");

const migrationDirectory = resolve("supabase/migrations");
const migrations = (await readdir(migrationDirectory)).filter((file) => file.endsWith(".sql")).sort();
if (migrations.length === 0) {
  console.error("No SQL migrations found in supabase/migrations.");
  process.exit(1);
}

const client = new Client({
  connectionString: parsedDatabaseUrl.toString(),
  ssl: { ca: readFileSync(caPath, "utf8"), rejectUnauthorized: true },
});
try {
  await client.connect();
  await client.query("select pg_advisory_lock(hashtext($1))", ["portfolio-database-sync"]);
  const { rows: databaseRows } = await client.query("select current_database() as name");
  const databaseName = `"${String(databaseRows[0].name).replaceAll('"', '""')}"`;
  const escapedAdminEmail = adminEmail.replaceAll("'", "''");
  await client.query("create schema if not exists portfolio_internal");
  await client.query("revoke all on schema portfolio_internal from public");
  await client.query(`create table if not exists portfolio_internal.applied_migrations (
    name text primary key,
    applied_at timestamptz not null default now()
  )`);
  const { rows: appliedRows } = await client.query("select name from portfolio_internal.applied_migrations");
  const applied = new Set(appliedRows.map((row) => row.name));
  let appliedCount = 0;
  for (const migration of migrations) {
    if (applied.has(migration)) {
      console.log(`Already applied ${migration}.`);
      continue;
    }
    console.log(`Applying ${migration}…`);
    await client.query("begin");
    try {
      const sql = (await readFile(join(migrationDirectory, migration), "utf8"))
        .replaceAll("__PORTFOLIO_ADMIN_EMAIL__", escapedAdminEmail);
      await client.query(sql);
      await client.query("insert into portfolio_internal.applied_migrations (name) values ($1)", [migration]);
      await client.query("commit");
      appliedCount += 1;
    } catch (error) {
      await client.query("rollback");
      throw error;
    }
  }
  await client.query("notify pgrst, 'reload config'");
  console.log(`Applied ${appliedCount} new migration(s).`);
} catch (error) {
  console.error("Database sync failed.");
  console.error(error instanceof Error ? error.message : "Unknown PostgreSQL error.");
  process.exitCode = 1;
} finally {
  await client.query("select pg_advisory_unlock(hashtext($1))", ["portfolio-database-sync"]).catch(() => undefined);
  await client.end().catch(() => undefined);
}
