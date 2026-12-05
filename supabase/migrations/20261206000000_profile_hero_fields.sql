-- Add customizable hero headline and availability badge fields to public.profile
alter table public.profile
  add column if not exists hero_headline_prefix text not null default 'Building Digital Systems That',
  add column if not exists hero_headline_highlight text not null default 'Users Love.',
  add column if not exists avatar_badge_text text not null default 'Available for Projects';

update public.profile
set
  hero_headline_prefix = coalesce(nullif(hero_headline_prefix, ''), 'Building Digital Systems That'),
  hero_headline_highlight = coalesce(nullif(hero_headline_highlight, ''), 'Users Love.'),
  avatar_badge_text = coalesce(nullif(avatar_badge_text, ''), 'Available for Projects')
where id = 1;
