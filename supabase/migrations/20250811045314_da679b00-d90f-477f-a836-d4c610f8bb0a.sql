-- Enable required extension for UUIDs (usually enabled by default)
create extension if not exists pgcrypto;

-- 1) Roles system
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'app_role') THEN
    CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
  END IF;
END$$;

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  );
$$;

-- Allow users to view their own roles; admins can view all
create policy if not exists "Users can view their own roles"
  on public.user_roles
  for select
  to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));

-- Allow admins to manage roles
create policy if not exists "Admins can manage roles"
  on public.user_roles
  for all
  to authenticated
  using (public.has_role(auth.uid(),'admin'))
  with check (public.has_role(auth.uid(),'admin'));

-- 2) App settings table to store admin email and WhatsApp number
create table if not exists public.app_settings (
  id uuid primary key default gen_random_uuid(),
  admin_email text not null,
  whatsapp_number text null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.app_settings enable row level security;

-- Only admins can read/write settings
create policy if not exists "Admins can select settings"
  on public.app_settings for select to authenticated
  using (public.has_role(auth.uid(),'admin'));

create policy if not exists "Admins can modify settings"
  on public.app_settings for all to authenticated
  using (public.has_role(auth.uid(),'admin'))
  with check (public.has_role(auth.uid(),'admin'));

-- Timestamp trigger for updated_at
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger if not exists app_settings_updated_at
before update on public.app_settings
for each row execute function public.update_updated_at_column();

-- Seed a single settings row if none exists
insert into public.app_settings (admin_email)
select 'mutungaamos90@gmail.com'
where not exists (select 1 from public.app_settings);

-- Helper RPC to expose only WhatsApp number publicly (no RLS leakage)
create or replace function public.get_public_settings()
returns table (whatsapp_number text)
language sql
stable
security definer
as $$
  select whatsapp_number from public.app_settings limit 1;
$$;

-- Helper RPC to ensure current user is granted admin role if their email matches settings.admin_email
create or replace function public.ensure_admin_role()
returns void
language plpgsql
security definer
as $$
declare
  jwt_email text;
  settings_email text;
  uid uuid := auth.uid();
begin
  -- Get email from JWT
  jwt_email := (auth.jwt() ->> 'email');
  select admin_email into settings_email from public.app_settings limit 1;

  if uid is null then
    return; -- not authenticated
  end if;

  if jwt_email is not null and settings_email is not null and lower(jwt_email) = lower(settings_email) then
    insert into public.user_roles (user_id, role)
    values (uid, 'admin')
    on conflict (user_id, role) do nothing;
  end if;
end;
$$;

-- 3) Products table with soft-delete and prices for both shops
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  image_url text,
  price_tala_retail numeric(10,2) not null default 0,
  price_tala_wholesale numeric(10,2) not null default 0,
  price_machakos_retail numeric(10,2) not null default 0,
  price_machakos_wholesale numeric(10,2) not null default 0,
  is_deleted boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;

create trigger if not exists products_updated_at
before update on public.products
for each row execute function public.update_updated_at_column();

-- Public can read non-deleted products; admins can read all
create policy if not exists "Public can read non-deleted products"
  on public.products for select to anon, authenticated
  using (is_deleted = false or public.has_role(auth.uid(),'admin'));

-- Only admins can insert/update/delete
create policy if not exists "Admins can insert products"
  on public.products for insert to authenticated
  with check (public.has_role(auth.uid(),'admin'));

create policy if not exists "Admins can update products"
  on public.products for update to authenticated
  using (public.has_role(auth.uid(),'admin'))
  with check (public.has_role(auth.uid(),'admin'));

create policy if not exists "Admins can delete products"
  on public.products for delete to authenticated
  using (public.has_role(auth.uid(),'admin'));
