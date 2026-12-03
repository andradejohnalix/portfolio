export function databaseErrorMessage(error: unknown, connectionString = process.env.DATABASE_URL): string {
  const message = error instanceof Error ? error.message : "";
  if (/P1000|authentication failed/i.test(message)) {
    let isPooler = false;
    let username = "";
    try {
      const url = new URL(connectionString ?? "");
      isPooler = url.hostname.includes("pooler.supabase.com");
      username = decodeURIComponent(url.username);
    } catch { /* The setup diagnostic handles malformed URLs separately. */ }
    if (isPooler && username === "postgres") {
      return "Supabase rejected the database credentials. For a pooler URL, use the exact username Supabase provides (usually postgres.<project-ref>), confirm the current database password, URL-encode reserved password characters, and restart the dev server.";
    }
    return "Supabase rejected the database credentials. Check the database password and username in DATABASE_URL against the connection details in Supabase, URL-encode reserved password characters, then restart the dev server.";
  }
  if (/P1001|P1002|P1017|ECONNREFUSED|ETIMEDOUT|connection terminated/i.test(message)) {
    return "Could not connect to Supabase PostgreSQL. Check DATABASE_URL, network access, and that the database is available.";
  }
  if (/P2002|unique constraint/i.test(message)) {
    return "That record conflicts with existing data. Refresh the admin page and try again.";
  }
  if (/P2025|record.*not found/i.test(message)) {
    return "The record no longer exists. Refresh the admin page and try again.";
  }
  if (/P2021|does not exist|could not find the table/i.test(message)) {
    return "The CMS tables are missing. Configure the database connection and run npm run db:sync.";
  }
  if (/certificate|self.signed|unable to verify/i.test(message)) {
    return "The Supabase database certificate could not be verified. Check public/supabase-prod-ca-2021.crt.";
  }
  return "The database operation failed. Check the database connection and try again.";
}

const loggedFallbacks = new Set<string>();

export function logDatabaseFallback(context: string, error: unknown): void {
  const detail = databaseErrorMessage(error);
  const key = `${context}:${detail}`;
  if (loggedFallbacks.has(key)) return;
  loggedFallbacks.add(key);
  console.warn(`${context}; using bundled fallback. ${detail}`);
}
