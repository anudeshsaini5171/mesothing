-- meSothing advanced document library metadata
-- Run once in Supabase SQL Editor. Safe to run again.
alter table public.township_documents
  add column if not exists issued_on date,
  add column if not exists issuing_authority text,
  add column if not exists reference_number text,
  add column if not exists verification_url text;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'township_documents_issuing_authority_length') then
    alter table public.township_documents add constraint township_documents_issuing_authority_length
      check (issuing_authority is null or length(issuing_authority) <= 180);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'township_documents_reference_number_length') then
    alter table public.township_documents add constraint township_documents_reference_number_length
      check (reference_number is null or length(reference_number) <= 120);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'township_documents_verification_url_length') then
    alter table public.township_documents add constraint township_documents_verification_url_length
      check (verification_url is null or length(verification_url) <= 500);
  end if;
end $$;
