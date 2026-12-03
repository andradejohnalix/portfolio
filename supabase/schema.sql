-- Run this migration in the Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  summary text not null,
  architecture_notes text,
  tech_stack text[] not null default '{}',
  live_url text,
  github_url text,
  image_urls text[] not null default '{}',
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
drop policy if exists "Projects are public to read" on public.projects;
create policy "Projects are public to read" on public.projects for select to anon, authenticated using (true);
drop policy if exists "Admin can insert projects" on public.projects;
create policy "Admin can insert projects" on public.projects for insert to authenticated
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = lower(current_setting('app.admin_email', true)));
drop policy if exists "Admin can update projects" on public.projects;
create policy "Admin can update projects" on public.projects for update to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = lower(current_setting('app.admin_email', true)))
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = lower(current_setting('app.admin_email', true)));
drop policy if exists "Admin can delete projects" on public.projects;
create policy "Admin can delete projects" on public.projects for delete to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = lower(current_setting('app.admin_email', true)));

-- Postgres cannot read process.env. Set app.admin_email to the same value as
-- ADMIN_EMAIL in the Supabase project's database settings before using writes.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-screenshots', 'project-screenshots', true, 8388608, array['image/png','image/jpeg','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 8388608,
  allowed_mime_types = array['image/png','image/jpeg','image/webp'];

drop policy if exists "Public can view project screenshots" on storage.objects;
create policy "Public can view project screenshots" on storage.objects for select to public
  using (bucket_id = 'project-screenshots');
drop policy if exists "Verified owner can upload project screenshots" on storage.objects;
create policy "Verified owner can upload project screenshots" on storage.objects for insert to authenticated
  with check (bucket_id = 'project-screenshots' and lower(coalesce(auth.jwt() ->> 'email', '')) = lower(current_setting('app.admin_email', true)));
drop policy if exists "Verified owner can update project screenshots" on storage.objects;
create policy "Verified owner can update project screenshots" on storage.objects for update to authenticated
  using (bucket_id = 'project-screenshots' and lower(coalesce(auth.jwt() ->> 'email', '')) = lower(current_setting('app.admin_email', true)))
  with check (bucket_id = 'project-screenshots' and lower(coalesce(auth.jwt() ->> 'email', '')) = lower(current_setting('app.admin_email', true)));
drop policy if exists "Verified owner can delete project screenshots" on storage.objects;
create policy "Verified owner can delete project screenshots" on storage.objects for delete to authenticated
  using (bucket_id = 'project-screenshots' and lower(coalesce(auth.jwt() ->> 'email', '')) = lower(current_setting('app.admin_email', true)));
