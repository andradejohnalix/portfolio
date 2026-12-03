import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as typeof globalThis & {
  portfolioPrisma?: PrismaClient;
};

const caFile = join(process.cwd(), "public", "supabase-prod-ca-2021.crt");

export function getPrismaSetupError(): string | null {
  if (!process.env.DATABASE_URL) return "DATABASE_URL is missing from .env.local.";
  try {
    new URL(process.env.DATABASE_URL);
  } catch {
    return "DATABASE_URL is not a valid PostgreSQL connection URI.";
  }
  if (!existsSync(caFile)) return "Supabase PostgreSQL CA certificate is missing. Save it to public/supabase-prod-ca-2021.crt.";
  return null;
}

export function getPrisma(): PrismaClient | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  if (getPrismaSetupError()) return null;

  if (!globalForPrisma.portfolioPrisma) {
    const ca = readFileSync(caFile, "utf8");
    const databaseUrl = new URL(connectionString);
    // Supply the verified CA through node-postgres options so it is not
    // replaced by pg-connection-string's sslmode parsing.
    databaseUrl.searchParams.delete("sslmode");
    databaseUrl.searchParams.delete("sslrootcert");
    globalForPrisma.portfolioPrisma = new PrismaClient({
      adapter: new PrismaPg({
        connectionString: databaseUrl.toString(),
        ssl: { ca, rejectUnauthorized: true },
      }),
    });
  }

  return globalForPrisma.portfolioPrisma;
}
