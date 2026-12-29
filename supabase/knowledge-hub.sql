-- meSothing Knowledge Hub: run this once in Supabase SQL Editor.
create table if not exists public.knowledge_articles (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 title_hi text,
 slug text not null unique,
 category text not null check (category in ('news','guides','investment','legal')),
 summary text not null default '',
 summary_hi text,
 body text not null default '',
 body_hi text,
 source_name text,
 source_url text unique,
 status text not null default 'pending' check (status in ('pending','published','rejected')),
 published_at timestamptz,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.knowledge_articles enable row level security;
drop policy if exists "Public can read published knowledge" on public.knowledge_articles;
create policy "Public can read published knowledge" on public.knowledge_articles for select using (status='published');
drop policy if exists "Admins can read all knowledge" on public.knowledge_articles;
create policy "Admins can read all knowledge" on public.knowledge_articles for select using (public.is_admin());
drop policy if exists "Admins can insert knowledge" on public.knowledge_articles;
create policy "Admins can insert knowledge" on public.knowledge_articles for insert with check (public.is_admin());
drop policy if exists "Admins can update knowledge" on public.knowledge_articles;
create policy "Admins can update knowledge" on public.knowledge_articles for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can delete knowledge" on public.knowledge_articles;
create policy "Admins can delete knowledge" on public.knowledge_articles for delete using (public.is_admin());
create index if not exists knowledge_articles_status_published_idx on public.knowledge_articles(status,published_at desc);
create index if not exists knowledge_articles_category_idx on public.knowledge_articles(category,status,published_at desc);
