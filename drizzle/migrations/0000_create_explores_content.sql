create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.grant_studio_owner()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.email_confirmed_at is not null and lower(new.email) = 'reitalearningstudio@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict (user_id, role) do nothing;
  end if;
  return new;
end;
$$;
revoke execute on function public.grant_studio_owner() from public, anon, authenticated;
create trigger grant_studio_owner_on_confirm
  after insert or update of email_confirmed_at on auth.users
  for each row execute function public.grant_studio_owner();

create table public.explores_content (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('activity', 'story', 'download', 'video', 'sound')),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 1 and 160),
  published boolean not null default false,
  position integer not null default 0,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (kind, slug)
);
grant select on public.explores_content to anon;
grant select, insert, update, delete on public.explores_content to authenticated;
grant all on public.explores_content to service_role;
alter table public.explores_content enable row level security;
create policy "Visitors can read published content" on public.explores_content
  for select to anon using (published);
create policy "Signed-in users read published content, the owner reads all" on public.explores_content
  for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "The owner can add content" on public.explores_content
  for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "The owner can edit content" on public.explores_content
  for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "The owner can delete content" on public.explores_content
  for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger explores_content_updated before update on public.explores_content
  for each row execute function public.touch_updated_at();

create policy "The owner can see explores files" on storage.objects
  for select to authenticated using (bucket_id = 'explores' and (select public.has_role((select auth.uid()), 'admin')));
create policy "The owner can upload explores files" on storage.objects
  for insert to authenticated with check (bucket_id = 'explores' and (select public.has_role((select auth.uid()), 'admin')));
create policy "The owner can replace explores files" on storage.objects
  for update to authenticated using (bucket_id = 'explores' and (select public.has_role((select auth.uid()), 'admin')))
  with check (bucket_id = 'explores' and (select public.has_role((select auth.uid()), 'admin')));
create policy "The owner can delete explores files" on storage.objects
  for delete to authenticated using (bucket_id = 'explores' and (select public.has_role((select auth.uid()), 'admin')));