-- SA CRM adatbázis. Ne ezt a fájlt futtasd kézzel: a supabase/setup.sql tartalmazza ezt + az árlistát.

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text,
  phone text,
  company text,
  tax_number text,
  address text,
  city text,
  country text,
  status text not null default 'érdeklődő',
  source text,
  notes text
);
create index if not exists contacts_email_idx on public.contacts (lower(email));

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  contact_id uuid not null references public.contacts (id) on delete cascade,
  name text not null,
  email text not null,
  phone text not null,
  company text,
  tax_number text,
  city text,
  services text[] not null default '{}',
  message text not null,
  deadline text,
  budget text,
  status text not null default 'új',
  privacy_accepted_at timestamptz not null,
  privacy_version text not null,
  marketing_consent boolean not null default false
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  contact_id uuid references public.contacts (id) on delete cascade,
  title text not null,
  status text not null default 'érdeklődés',
  value numeric,
  currency text not null default 'HUF',
  start_date date,
  due_date date,
  done_date date,
  notes text
);

create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  contact_id uuid not null references public.contacts (id) on delete cascade,
  kind text not null default 'jegyzet',
  body text not null
);

create table if not exists public.price_items (
  id uuid primary key default gen_random_uuid(),
  sort int not null default 0,
  section text not null,
  name text not null,
  unit text not null,
  price_huf numeric,
  price_eur numeric,
  is_from boolean not null default false,
  active boolean not null default true
);

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  number text not null unique,
  contact_id uuid references public.contacts (id) on delete cascade,
  title text not null,
  currency text not null default 'HUF',
  status text not null default 'vázlat',
  valid_until date,
  data jsonb not null,
  total numeric not null default 0
);

-- Bérelhető weboldalak nyilvántartása.
create table if not exists public.rentals (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  contact_id uuid not null references public.contacts (id) on delete cascade,
  domain text,
  status text not null default 'előkészítés',
  start_date date,
  end_date date,
  setup_fee numeric not null default 44900,
  setup_paid boolean not null default false,
  monthly_fee numeric not null default 25000,
  hourly_fee numeric not null default 17000,
  paid_until date,
  notes text,
  work jsonb not null default '[]'
);

-- Látogatók: csak sütihozzájárulás után jön létre sor. IP-címet nem tárolunk.
create table if not exists public.visitors (
  id uuid primary key,
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  contact_id uuid references public.contacts (id) on delete cascade,
  consent_version text not null,
  referrer text,
  campaign text,
  device text,
  browser text,
  country text
);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  visitor_id uuid not null references public.visitors (id) on delete cascade,
  kind text not null,
  path text not null,
  label text
);
create index if not exists events_visitor_idx on public.events (visitor_id, created_at desc);
create index if not exists events_created_idx on public.events (created_at desc);

-- Jogosultság: minden tábla zárt, csak a bejelentkezett admin fér hozzá.
-- A nyilvános űrlap a szerveroldali (service role) kulccsal ír.
create or replace function public.is_admin() returns boolean
language sql security definer stable set search_path = public
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

do $$
declare t text;
begin
  foreach t in array array['admins','contacts','quote_requests','projects','activities','price_items','quotes','visitors','events','rentals'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Megőrzési idő: a követési adatok 14 hónap után törlődnek.
create or replace function public.purge_old_data() returns void
language sql security definer set search_path = public
as $$
  delete from public.events where created_at < now() - interval '14 months';
  delete from public.visitors where last_seen < now() - interval '14 months';
$$;
revoke execute on function public.purge_old_data() from public, anon, authenticated;

create extension if not exists pg_cron;
select cron.schedule('sa-purge-old-data', '15 3 * * *', 'select public.purge_old_data()');
