-- Secure admin checks and RSS ingestion. Keep the hash synchronized with Vercel CRON_SECRET.
alter table public.admins enable row level security;
grant select on public.admins to authenticated;
drop policy if exists "Admins can read own admin record" on public.admins;
create policy "Admins can read own admin record" on public.admins for select to authenticated using (user_id=(select auth.uid()));
create or replace function public.is_admin() returns boolean language sql stable security invoker set search_path=''
as $$ select exists(select 1 from public.admins where user_id=(select auth.uid())) $$;
revoke all on function public.is_admin() from public,anon;
grant execute on function public.is_admin() to authenticated;
create schema if not exists private;
revoke all on schema private from public,anon,authenticated;
create table if not exists private.knowledge_ingest_config(id boolean primary key default true check(id),secret_hash text not null);
revoke all on table private.knowledge_ingest_config from public,anon,authenticated;
insert into private.knowledge_ingest_config(id,secret_hash) values(true,'f047d537c6697187eb72cf5a4250173ef21f66ef358bf3f6424c9d7cd3c0aa61')
on conflict(id) do update set secret_hash=excluded.secret_hash;
create or replace function public.ingest_knowledge_article(p_secret text,p_title text,p_slug text,p_category text,p_summary text,p_source_name text,p_source_url text)
returns boolean language plpgsql security definer set search_path=pg_catalog,public,private
as $$
declare n integer;
begin
 if p_secret is null or not exists(select 1 from private.knowledge_ingest_config where id=true and secret_hash=encode(sha256(convert_to(p_secret,'UTF8')),'hex')) then raise exception 'Unauthorized' using errcode='28000'; end if;
 if p_title is null or length(trim(p_title))=0 or p_source_url !~ '^https?://' then raise exception 'Invalid article' using errcode='22023'; end if;
 if p_category not in ('news','guides','investment','legal') then raise exception 'Invalid category' using errcode='22023'; end if;
 insert into public.knowledge_articles(title,slug,category,summary,body,source_name,source_url,status)
 values(p_title,p_slug,p_category,coalesce(p_summary,''),'',p_source_name,p_source_url,'pending') on conflict(source_url) do nothing;
 get diagnostics n=row_count; return n>0;
end $$;
revoke all on function public.ingest_knowledge_article(text,text,text,text,text,text,text) from public,authenticated;
grant execute on function public.ingest_knowledge_article(text,text,text,text,text,text,text) to anon;
