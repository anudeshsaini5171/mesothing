-- meSothing advanced document library metadata
-- Run this once in Supabase SQL Editor before using the new admin metadata fields.
alter table public.township_documents
  add column if not exists issued_on date,
  add column if not exists issuing_authority text,
  add column if not exists reference_number text,
  add column if not exists verification_url text;

alter table public.township_documents
  add constraint township_documents_issuing_authority_length
    check (issuing_authority is null or length(issuing_authority) <= 180),
  add constraint township_documents_reference_number_length
    check (reference_number is null or length(reference_number) <= 120),
  add constraint township_documents_verification_url_length
    check (verification_url is null or length(verification_url) <= 500);
