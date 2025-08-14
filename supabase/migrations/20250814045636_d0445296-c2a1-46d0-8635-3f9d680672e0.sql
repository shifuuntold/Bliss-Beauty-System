-- Fix security warnings by adding security definer search_path for all functions

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer set search_path = ''
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  );
$$;

create or replace function public.update_updated_at_column()
returns trigger 
language plpgsql
security definer set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.get_public_settings()
returns table (whatsapp_number text)
language sql
stable
security definer set search_path = ''
as $$
  select whatsapp_number from public.app_settings limit 1;
$$;

create or replace function public.ensure_admin_role()
returns void
language plpgsql
security definer set search_path = ''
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