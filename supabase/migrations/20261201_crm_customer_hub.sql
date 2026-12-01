-- SA CRM: ügyfélközpont bővítése
alter table public.projects add column if not exists website_url text;
alter table public.projects add column if not exists order_details text;
create table if not exists public.invoices (
 id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
 contact_id uuid not null references public.contacts(id) on delete cascade,
 project_id uuid references public.projects(id) on delete set null,
 invoice_number text not null, title text not null, amount numeric(14,2) not null check(amount > 0),
 currency text not null default 'HUF' check(currency in ('HUF','EUR')),
 issued_at date, due_at date, paid_amount numeric(14,2) not null default 0 check(paid_amount >= 0),
 paid_at date, status text not null default 'nyitott', invoice_url text, notes text
);
create index if not exists invoices_contact_idx on public.invoices(contact_id, created_at desc);
alter table public.invoices enable row level security;
drop policy if exists admin_all on public.invoices;
create policy admin_all on public.invoices for all to authenticated using(public.is_admin()) with check(public.is_admin());
