create table admins(user_id uuid primary key references auth.users on delete cascade);
alter table admins enable row level security;
create function is_admin() returns boolean language sql security definer set search_path=public as
$$ select exists(select 1 from admins where user_id=auth.uid()) $$;
create table properties(id uuid primary key default gen_random_uuid(), title text not null, title_hi text, type text not null check(type in('plot','commercial','township','flat','villa')), location text not null, price numeric not null check(price>=0), area numeric not null check(area>=0), description text not null default '', description_hi text, images text[] not null default '{}', video_url text, rera text, is_demo boolean not null default false, created_at timestamptz default now());
create table leads(id bigint generated always as identity primary key, name text not null check(length(name)<=80), phone text not null check(length(phone)<=15), message text check(length(message)<=1000), property text check(length(property)<=200), created_at timestamptz default now());
alter table properties enable row level security;
alter table leads enable row level security;
create policy read_all on properties for select using(true);
create policy admin_write on properties for all using(is_admin()) with check(is_admin());
create policy send_lead on leads for insert with check(true);
create policy admin_leads on leads for select using(is_admin());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('properties','properties',true,5242880,array['image/jpeg','image/png','image/webp']);
create policy admin_files on storage.objects for all using(bucket_id='properties' and is_admin()) with check(bucket_id='properties' and is_admin());
insert into properties(title,type,location,price,area,description,is_demo)
select t,y,l,p,a,'Demo listing for illustration only. Not a real offer.',true from (values
('Demo Gold Plot','plot','Ajmer Road, Jaipur',2500000,150),('Demo Business Square','commercial','Tonk Road, Jaipur',9500000,900),('Demo Green Township','township','Jagatpura, Jaipur',3200000,200),('Demo Family Flat','flat','Mansarovar, Jaipur',4800000,1200),('Demo Courtyard Villa','villa','Vaishali Nagar, Jaipur',14000000,2400)) v(t,y,l,p,a);
