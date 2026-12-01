-- Bérelhető weboldalak nyilvántartása. Egyszer kell lefuttatni: Supabase → SQL Editor → beillesztés → Run.
-- Újrafuttatható, meglévő adatot nem töröl.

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

alter table public.rentals enable row level security;
drop policy if exists admin_all on public.rentals;
create policy admin_all on public.rentals for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- az API azonnal vegye észre az új táblát
notify pgrst, 'reload schema';
