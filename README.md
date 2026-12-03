# John Alix Andrade — Portfolio CMS

Dark editorial portfolio with Prisma ORM over Supabase PostgreSQL, Supabase Auth and Storage, and a protected owner workspace.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`. Set the Supabase project API URL, publishable/anon key, and verified owner email.
3. In Supabase Auth, create and verify the owner user. Keep `ADMIN_EMAIL` set to this exact account email and disable public signups after creating the user.
4. Add the Supabase PostgreSQL connection URI as `DATABASE_URL` in ignored `.env.local`. Use the Session Pooler URI if the direct database host is IPv6-only from your network. Optionally set `DIRECT_URL` to a separate direct/session-pooler URI for schema sync. Download Supabase's root CA from **Project Settings → Database → SSL Configuration** to `public/supabase-prod-ca-2021.crt`. Keep SSL verification enabled and URL-encode reserved characters in the password. Never put a database password in a `NEXT_PUBLIC_` variable or `.env.example`.
5. Run `npm run db:sync`. This applies the SQL migration once, preserves existing project rows and buckets, and configures the owner email setting used by Storage RLS. Prisma Client is generated automatically after installation and schema sync.
6. Start the app with `npm run dev`. Sign in at `/login`; the private dashboard is at `/admin`. Use `npm run db:studio` to inspect the mapped PostgreSQL tables in Prisma Studio.

Prisma handles server-side reads and writes to the existing `profile` and `projects` tables. `prisma/schema.prisma` maps those tables but does not own their migration history; `supabase/migrations/` remains the source of truth for tables, RLS, and storage buckets. The initial migration seeds ACES QTrack only when no row with that title exists. Supabase Auth still protects owner actions, and Supabase Storage handles image uploads.

## Storage

Both buckets are public for image delivery. The owner email is required to upload, update, or delete objects. Avatar images accept PNG, JPEG, and WebP up to 5 MB; project screenshots allow up to 8 MB.
