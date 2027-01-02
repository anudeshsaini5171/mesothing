-- Phase 5: Smart meSothing foundations
-- Public data is read-only; user alert preferences are owner-scoped.
create table if not exists public.smart_alert_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email_enabled boolean not null default true,
  whatsapp_enabled boolean not null default false,
  whatsapp_number text,
  budget_min numeric(14,2),
  budget_max numeric(14,2),
  preferred_property_types text[] not null default '{}',
  preferred_localities text[] not null default '{}',
  alert_frequency text not null default 'instant'
    check (alert_frequency in ('instant','daily','weekly')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint smart_alert_budget_valid check (
    budget_min is null or budget_max is null or budget_min <= budget_max
  ),
  constraint smart_alert_whatsapp_number_valid check (
    whatsapp_number is null or whatsapp_number ~ '^[+]?[0-9 ]{10,16}$'
  )
);
alter table public.smart_alert_preferences enable row level security;
revoke all on table public.smart_alert_preferences from anon, authenticated;
grant select, insert, update, delete on table public.smart_alert_preferences to authenticated;
drop policy if exists smart_alert_preferences_select_own on public.smart_alert_preferences;
create policy smart_alert_preferences_select_own on public.smart_alert_preferences
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists smart_alert_preferences_insert_own on public.smart_alert_preferences;
create policy smart_alert_preferences_insert_own on public.smart_alert_preferences
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists smart_alert_preferences_update_own on public.smart_alert_preferences;
create policy smart_alert_preferences_update_own on public.smart_alert_preferences
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists smart_alert_preferences_delete_own on public.smart_alert_preferences;
create policy smart_alert_preferences_delete_own on public.smart_alert_preferences
  for delete to authenticated using ((select auth.uid()) = user_id);

create table if not exists public.property_price_history (
  id bigint generated always as identity primary key,
  property_id text not null references public.properties(id) on delete cascade,
  asking_price numeric(14,2) not null check (asking_price > 0),
  captured_at timestamptz not null default now(),
  source_kind text not null default 'listing_snapshot'
    check (source_kind in ('listing_snapshot','verified_sale','admin_estimate')),
  source_note text,
  created_by uuid references auth.users(id) on delete set null
);
create index if not exists property_price_history_property_date_idx
  on public.property_price_history(property_id, captured_at desc);
alter table public.property_price_history enable row level security;
revoke all on table public.property_price_history from anon, authenticated;
grant select on table public.property_price_history to anon, authenticated;
drop policy if exists property_price_history_public_approved_read on public.property_price_history;
create policy property_price_history_public_approved_read on public.property_price_history
  for select to anon, authenticated
  using (exists (
    select 1 from public.properties p
    where p.id = property_price_history.property_id
      and p.listing_status = 'approved'
  ));

create table if not exists public.locality_insights (
  id uuid primary key default gen_random_uuid(),
  locality text not null,
  city text not null default 'Jaipur',
  overview text not null default '',
  connectivity jsonb not null default '[]'::jsonb,
  nearby_amenities jsonb not null default '[]'::jsonb,
  data_source text,
  source_url text,
  verified_at timestamptz,
  status text not null default 'pending'
    check (status in ('pending','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (locality, city),
  constraint locality_source_url_https check (
    source_url is null or source_url = '' or source_url like 'https://%'
  )
);
alter table public.locality_insights enable row level security;
revoke all on table public.locality_insights from anon, authenticated;
grant select on table public.locality_insights to anon, authenticated;
drop policy if exists locality_insights_published_read on public.locality_insights;
create policy locality_insights_published_read on public.locality_insights
  for select to anon, authenticated using (status = 'published');

create table if not exists public.smart_notification_queue (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  channel text not null check (channel in ('email','whatsapp')),
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'pending'
    check (status in ('pending','processing','sent','failed','cancelled')),
  scheduled_at timestamptz not null default now(),
  sent_at timestamptz,
  provider_message_id text,
  last_error text,
  created_at timestamptz not null default now()
);
create index if not exists smart_notification_queue_pending_idx
  on public.smart_notification_queue(status, scheduled_at);
alter table public.smart_notification_queue enable row level security;
revoke all on table public.smart_notification_queue from anon, authenticated;
grant all on table public.smart_notification_queue to service_role;
