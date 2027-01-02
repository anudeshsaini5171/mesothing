-- Phase 4: Owner, Agent and Builder workspace
-- Additive migration. Existing approved listings remain public; new partner listings require admin verification.

create table if not exists public.member_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','agent','builder')),
  full_name text not null default '',
  phone text not null default '',
  company_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.member_profiles enable row level security;
drop policy if exists member_profiles_read_own on public.member_profiles;
create policy member_profiles_read_own on public.member_profiles for select to authenticated using (user_id = (select auth.uid()) or public.is_admin());
drop policy if exists member_profiles_insert_own on public.member_profiles;
create policy member_profiles_insert_own on public.member_profiles for insert to authenticated with check (user_id = (select auth.uid()) and role in ('owner','agent','builder'));
drop policy if exists member_profiles_update_own on public.member_profiles;
create policy member_profiles_update_own on public.member_profiles for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()) and role in ('owner','agent','builder'));

alter table public.properties add column if not exists owner_id uuid references auth.users(id) on delete set null;
alter table public.properties add column if not exists listing_status text not null default 'approved';
alter table public.properties drop constraint if exists properties_listing_status_check;
alter table public.properties add constraint properties_listing_status_check check (listing_status in ('draft','pending','approved','rejected'));
create index if not exists properties_owner_id_idx on public.properties(owner_id);
create index if not exists properties_listing_status_idx on public.properties(listing_status);
drop policy if exists read_all on public.properties;
create policy properties_public_or_owner_read on public.properties for select to anon, authenticated
using (listing_status = 'approved' or owner_id = (select auth.uid()) or public.is_admin());
drop policy if exists partner_property_insert on public.properties;
create policy partner_property_insert on public.properties for insert to authenticated
with check (owner_id = (select auth.uid()) and listing_status in ('draft','pending'));
drop policy if exists partner_property_update on public.properties;
create policy partner_property_update on public.properties for update to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()) and listing_status in ('draft','pending','rejected'));

alter table public.leads add column if not exists property_id text references public.properties(id) on delete set null;
alter table public.leads add column if not exists assigned_to uuid references auth.users(id) on delete set null;
alter table public.leads add column if not exists lead_status text not null default 'new';
alter table public.leads drop constraint if exists leads_lead_status_check;
alter table public.leads add constraint leads_lead_status_check check (lead_status in ('new','contacted','qualified','visit_scheduled','closed','not_interested'));
create index if not exists leads_assigned_to_idx on public.leads(assigned_to, created_at desc);
create index if not exists leads_property_id_idx on public.leads(property_id);
create or replace function public.assign_property_lead_owner()
returns trigger language plpgsql set search_path = public
as $$
begin
  if new.property_id is not null then
    select owner_id into new.assigned_to from public.properties where id = new.property_id;
  end if;
  return new;
end;
$$;
drop trigger if exists assign_property_lead_owner_trigger on public.leads;
create trigger assign_property_lead_owner_trigger before insert or update of property_id on public.leads
for each row execute function public.assign_property_lead_owner();
drop policy if exists partner_read_assigned_leads on public.leads;
create policy partner_read_assigned_leads on public.leads for select to authenticated
using (assigned_to = (select auth.uid()) or public.is_admin());
drop policy if exists partner_update_assigned_leads on public.leads;
create policy partner_update_assigned_leads on public.leads for update to authenticated
using (assigned_to = (select auth.uid()))
with check (assigned_to = (select auth.uid()));

create table if not exists public.property_views (
  id bigint generated always as identity primary key,
  property_id text not null references public.properties(id) on delete cascade,
  viewer_id uuid references auth.users(id) on delete set null,
  viewed_at timestamptz not null default now()
);
create index if not exists property_views_property_date_idx on public.property_views(property_id, viewed_at desc);
alter table public.property_views enable row level security;
drop policy if exists property_views_insert_public on public.property_views;
create policy property_views_insert_public on public.property_views for insert to anon, authenticated with check (true);
drop policy if exists property_views_owner_read on public.property_views;
create policy property_views_owner_read on public.property_views for select to authenticated
using (exists (select 1 from public.properties p where p.id = property_views.property_id and (p.owner_id = (select auth.uid()) or public.is_admin())));

create table if not exists public.property_documents (
  id uuid primary key default gen_random_uuid(),
  property_id text not null references public.properties(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  document_type text not null check (document_type in ('ownership_proof','rera','approval','identity','other')),
  file_name text not null,
  file_path text not null unique,
  verification_status text not null default 'pending' check (verification_status in ('pending','approved','rejected')),
  admin_note text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists property_documents_owner_idx on public.property_documents(owner_id, created_at desc);
create index if not exists property_documents_property_idx on public.property_documents(property_id);
alter table public.property_documents enable row level security;
drop policy if exists property_documents_owner_read on public.property_documents;
create policy property_documents_owner_read on public.property_documents for select to authenticated
using (owner_id = (select auth.uid()) or public.is_admin());
drop policy if exists property_documents_owner_insert on public.property_documents;
create policy property_documents_owner_insert on public.property_documents for insert to authenticated
with check (owner_id = (select auth.uid()) and exists (select 1 from public.properties p where p.id = property_id and p.owner_id = (select auth.uid())));
drop policy if exists property_documents_owner_delete on public.property_documents;
create policy property_documents_owner_delete on public.property_documents for delete to authenticated
using (owner_id = (select auth.uid()) and verification_status = 'pending');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('listing-documents','listing-documents',false,10485760,array['application/pdf','image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false, file_size_limit = 10485760, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists listing_documents_upload_own on storage.objects;
create policy listing_documents_upload_own on storage.objects for insert to authenticated
with check (bucket_id = 'listing-documents' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists listing_documents_read_own on storage.objects;
create policy listing_documents_read_own on storage.objects for select to authenticated
using (bucket_id = 'listing-documents' and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin()));
drop policy if exists listing_documents_delete_own on storage.objects;
create policy listing_documents_delete_own on storage.objects for delete to authenticated
using (bucket_id = 'listing-documents' and (storage.foldername(name))[1] = (select auth.uid())::text);
