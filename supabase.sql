-- Run this ONCE in Supabase -> SQL Editor -> New query -> Run

-- 1) Who is an admin
create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admin_profiles enable row level security;
create policy "admin reads own row" on public.admin_profiles
  for select to authenticated using (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_profiles where user_id = auth.uid());
$$;

-- 2) Cakes (price lives here, only admin can change it)
create table if not exists public.cakes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  price numeric(10,2) not null check (price >= 0),
  category text not null default '',
  image_url text,
  is_available boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.cakes enable row level security;

create policy "public sees visible cakes" on public.cakes
  for select to anon, authenticated using (is_available = true);
create policy "admin sees all cakes" on public.cakes
  for select to authenticated using (public.is_admin());
create policy "admin adds cakes" on public.cakes
  for insert to authenticated with check (public.is_admin());
create policy "admin edits cakes" on public.cakes
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin deletes cakes" on public.cakes
  for delete to authenticated using (public.is_admin());

-- 3) Photo storage (anyone can view, only admin can upload/change/delete)
insert into storage.buckets (id, name, public)
values ('cake-images', 'cake-images', true)
on conflict (id) do nothing;

create policy "public views cake images" on storage.objects
  for select using (bucket_id = 'cake-images');
create policy "admin uploads cake images" on storage.objects
  for insert to authenticated with check (bucket_id = 'cake-images' and public.is_admin());
create policy "admin edits cake images" on storage.objects
  for update to authenticated using (bucket_id = 'cake-images' and public.is_admin());
create policy "admin deletes cake images" on storage.objects
  for delete to authenticated using (bucket_id = 'cake-images' and public.is_admin());

-- 4) LAST STEP: make yourself admin.
-- First create your login in Supabase -> Authentication -> Users -> Add user,
-- then replace the email below with yours and run this line:
insert into public.admin_profiles (user_id) select id from auth.users where email = 'nexoraai.org.co@gmail.com';
