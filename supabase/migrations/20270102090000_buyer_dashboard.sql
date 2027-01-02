-- Phase 1: buyer workspace data
-- Safe additive migration: existing auth, properties, leads and admin tables are untouched.

create table if not exists public.user_favourites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  property_id text not null references public.properties(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, property_id)
);
alter table public.user_favourites enable row level security;
drop policy if exists "Users manage own favourites" on public.user_favourites;
create policy "Users manage own favourites"
  on public.user_favourites for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create table if not exists public.user_saved_searches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 80),
  filters jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.user_saved_searches enable row level security;
drop policy if exists "Users manage own saved searches" on public.user_saved_searches;
create policy "Users manage own saved searches"
  on public.user_saved_searches for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create table if not exists public.user_recently_viewed (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  property_id text not null references public.properties(id) on delete cascade,
  viewed_at timestamptz not null default now(),
  unique (user_id, property_id)
);
alter table public.user_recently_viewed enable row level security;
drop policy if exists "Users manage own recently viewed" on public.user_recently_viewed;
create policy "Users manage own recently viewed"
  on public.user_recently_viewed for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create table if not exists public.user_site_visits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  property_id text not null references public.properties(id) on delete cascade,
  preferred_date date,
  preferred_time text,
  note text check (note is null or length(note) <= 500),
  status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);
alter table public.user_site_visits enable row level security;
drop policy if exists "Users manage own site visits" on public.user_site_visits;
create policy "Users manage own site visits"
  on public.user_site_visits for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create index if not exists user_favourites_user_created_idx
  on public.user_favourites (user_id, created_at desc);
create index if not exists user_saved_searches_user_updated_idx
  on public.user_saved_searches (user_id, updated_at desc);
create index if not exists user_recently_viewed_user_viewed_idx
  on public.user_recently_viewed (user_id, viewed_at desc);
create index if not exists user_site_visits_user_created_idx
  on public.user_site_visits (user_id, created_at desc);
