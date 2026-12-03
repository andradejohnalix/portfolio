import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "prisma/config";

for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) {
    try {
      process.loadEnvFile(resolve(file));
    } catch {
      // A variable already present in the environment takes precedence.
    }
  }
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // `generate` does not connect; a real URL is required for DB commands.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "postgresql://localhost:5432/portfolio",
  },
});
