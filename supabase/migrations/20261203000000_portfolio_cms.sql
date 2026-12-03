-- Portfolio CMS schema. Safe to run repeatedly, including on the existing
-- project created from supabase/schema.sql.
create extension if not exists pgcrypto;

create table if not exists public.profile (
  id integer primary key default 1 check (id = 1),
  full_name text not null default 'John Alix Andrade',
  role_title text not null default 'Full-Stack Web Developer',
  hero_bio text not null default 'I build thoughtful digital products that make complex workflows feel clear and useful.',
  location text not null default 'Davao City, Philippines',
  available_for_work boolean not null default true,
  avatar_url text,
  github_url text default 'https://github.com/andradejohnalix',
  linkedin_url text,
  email text default 'andradejohnalix@gmail.com',
  updated_at timestamptz not null default now()
);

insert into public.profile (id)
values (1)
on conflict (id) do nothing;

alter table public.profile alter column github_url set default 'https://github.com/andradejohnalix';
alter table public.profile alter column email set default 'andradejohnalix@gmail.com';
update public.profile set github_url = 'https://github.com/andradejohnalix' where id = 1 and github_url is null;
update public.profile set email = 'andradejohnalix@gmail.com' where id = 1 and email is null;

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

alter table public.projects add column if not exists architecture_notes text;
alter table public.projects add column if not exists tech_stack text[] not null default '{}';
alter table public.projects add column if not exists live_url text;
alter table public.projects add column if not exists github_url text;
alter table public.projects add column if not exists image_urls text[] not null default '{}';
alter table public.projects add column if not exists is_featured boolean not null default false;
alter table public.projects add column if not exists created_at timestamptz not null default now();

insert into public.projects (id, title, category, summary, architecture_notes, tech_stack, live_url, github_url, image_urls, is_featured, created_at)
select '00000000-0000-4000-8000-000000000001'::uuid,
  'ACES QTrack', 'Full-Stack System',
  'A campus service queue management application. A team capstone that I independently designed and developed across the frontend, backend, database, and UI/UX.',
  'A full-stack queue management application built with Next.js, TypeScript, Prisma, and a relational database. The platform supports student-facing kiosk flows, staff queue operations, enrollment routing, document requests, and service status tracking.',
  array['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'MySQL'],
  'https://qtrack-one.vercel.app', 'https://github.com/andradejohnalix',
  array['/projects/qtrack/qtrack-portfolio-1.png', '/projects/qtrack/qtrack-portfolio-2.png', '/projects/qtrack/qtrack-portfolio-3.png'],
  true, '2025-01-01T00:00:00Z'::timestamptz
where not exists (select 1 from public.projects where lower(title) = lower('ACES QTrack'))
on conflict (id) do nothing;

alter table public.profile enable row level security;
alter table public.projects enable row level security;
grant usage on schema public to anon, authenticated;
grant select on public.profile, public.projects to anon, authenticated;
grant insert, update, delete on public.profile, public.projects to authenticated;

drop policy if exists "Profile is public to read" on public.profile;
drop policy if exists "Public can read profile" on public.profile;
create policy "Public can read profile" on public.profile
  for select to anon, authenticated using (true);
drop policy if exists "Owner can insert profile" on public.profile;
create policy "Owner can insert profile" on public.profile
  for insert to authenticated
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__'));
drop policy if exists "Owner can update profile" on public.profile;
create policy "Owner can update profile" on public.profile
  for update to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__'))
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__'));
drop policy if exists "Owner can delete profile" on public.profile;
create policy "Owner can delete profile" on public.profile
  for delete to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__'));

drop policy if exists "Projects are public to read" on public.projects;
drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects" on public.projects
  for select to anon, authenticated using (true);
drop policy if exists "Admin can insert projects" on public.projects;
drop policy if exists "Owner can insert projects" on public.projects;
create policy "Owner can insert projects" on public.projects
  for insert to authenticated
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__'));
drop policy if exists "Admin can update projects" on public.projects;
drop policy if exists "Owner can update projects" on public.projects;
create policy "Owner can update projects" on public.projects
  for update to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__'))
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__'));
drop policy if exists "Admin can delete projects" on public.projects;
drop policy if exists "Owner can delete projects" on public.projects;
create policy "Owner can delete projects" on public.projects
  for delete to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-screenshots', 'project-screenshots', true, 8388608, array['image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 5242880, array['image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;

drop policy if exists "Public can view project screenshots" on storage.objects;
drop policy if exists "Public can read portfolio images" on storage.objects;
create policy "Public can read portfolio images" on storage.objects
  for select to public using (bucket_id in ('avatars', 'project-screenshots'));

drop policy if exists "Verified owner can upload project screenshots" on storage.objects;
drop policy if exists "Verified owner can update project screenshots" on storage.objects;
drop policy if exists "Verified owner can delete project screenshots" on storage.objects;
drop policy if exists "Owner can insert portfolio images" on storage.objects;
create policy "Owner can insert portfolio images" on storage.objects
  for insert to authenticated
  with check (
    bucket_id in ('avatars', 'project-screenshots')
    and lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__')
  );
drop policy if exists "Owner can update portfolio images" on storage.objects;
create policy "Owner can update portfolio images" on storage.objects
  for update to authenticated
  using (
    bucket_id in ('avatars', 'project-screenshots')
    and lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__')
  )
  with check (
    bucket_id in ('avatars', 'project-screenshots')
    and lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__')
  );
drop policy if exists "Owner can delete portfolio images" on storage.objects;
create policy "Owner can delete portfolio images" on storage.objects
  for delete to authenticated
  using (
    bucket_id in ('avatars', 'project-screenshots')
    and lower(coalesce(auth.jwt() ->> 'email', '')) = lower('__PORTFOLIO_ADMIN_EMAIL__')
  );
