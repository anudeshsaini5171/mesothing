create table public.township_documents(
  id uuid primary key default gen_random_uuid(),
  township_id uuid not null references public.properties(id) on delete cascade,
  category text not null check(category in ('rera','approval','township_map','zonal_map','brochure')),
  title text not null check(length(trim(title)) between 1 and 150),
  file_path text not null unique,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.township_documents enable row level security;
grant select on public.township_documents to anon;
grant select,insert,update,delete on public.township_documents to authenticated;

create policy docs_public_read on public.township_documents for select using (published);
create policy docs_admin_all on public.township_documents for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- New PRIVATE bucket: the existing "properties" bucket is public and accepts images only
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('township-documents','township-documents',false,20971520,array['application/pdf']);

create policy township_files_public_read on storage.objects for select
  using (bucket_id='township-documents' and exists (
    select 1 from public.township_documents d where d.file_path = objects.name and d.published));
create policy township_files_admin on storage.objects for all to authenticated
  using (bucket_id='township-documents' and public.is_admin())
  with check (bucket_id='township-documents' and public.is_admin());
