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

-- Árlista (csak üres táblába tölti be, a későbbi módosításaidat nem írja felül)
insert into public.price_items (sort, section, name, unit, price_huf, price_eur, is_from)
select * from (values
  (10, '1. Általános munkadíjak', 'Szoftverfejlesztés', 'óra', 25000, 85, false),
  (20, '1. Általános munkadíjak', 'IT-mérnöki munka', 'óra', 25000, 95, false),
  (30, '1. Általános munkadíjak', 'Hálózati technikusi munka', 'óra', 18000, 75, false),
  (40, '1. Általános munkadíjak', 'Rendszerüzemeltetés', 'óra', 20000, 85, false),
  (50, '1. Általános munkadíjak', 'IT-tanácsadás', 'óra', 25000, 110, false),
  (60, '1. Általános munkadíjak', 'Projekttervezés, projektvezetés', 'óra', 25000, 110, false),
  (70, '1. Általános munkadíjak', 'Dokumentáció, műszaki leírás', 'óra', 18000, 75, false),
  (80, '1. Általános munkadíjak', 'Oktatás, betanítás', 'óra', 20000, 85, false),
  (90, '1. Általános munkadíjak', 'Távoli támogatás', 'óra', 18000, 75, false),
  (100, '1. Általános munkadíjak', 'Helyszíni hibakeresés', 'óra', 20000, 85, false),
  (110, '2. Egyedi szoftverfejlesztés', 'Egyedi webalkalmazás-fejlesztés', 'óra', 25000, 85, false),
  (120, '2. Egyedi szoftverfejlesztés', 'Frontend-fejlesztés', 'óra', 25000, 85, false),
  (130, '2. Egyedi szoftverfejlesztés', 'Backend-fejlesztés, API', 'óra', 25000, 85, false),
  (140, '2. Egyedi szoftverfejlesztés', 'Adatbázis-tervezés', 'óra', 25000, 95, false),
  (150, '2. Egyedi szoftverfejlesztés', 'Adatbázis-optimalizálás', 'óra', 25000, 95, false),
  (160, '2. Egyedi szoftverfejlesztés', 'Meglévő alkalmazás módosítása', 'óra', 25000, 85, false),
  (170, '2. Egyedi szoftverfejlesztés', 'Hibajavítás, optimalizálás', 'óra', 25000, 85, false),
  (180, '2. Egyedi szoftverfejlesztés', 'Adminisztrációs felület fejlesztése', 'óra', 25000, 85, false),
  (190, '2. Egyedi szoftverfejlesztés', 'Reszponzív, mobilbarát felület', 'óra', 25000, 85, false),
  (200, '2. Egyedi szoftverfejlesztés', 'API-integráció', 'óra', 25000, 85, false),
  (210, '2. Egyedi szoftverfejlesztés', 'Rendszertervezés, architektúra', 'óra', 30000, 110, false),
  (220, '2. Egyedi szoftverfejlesztés', 'Technikai audit, kódvizsgálat', 'óra', 30000, 110, false),
  (230, '2. Egyedi szoftverfejlesztés', 'Egyoldalas landing page', 'projekt', 249900, null, false),
  (240, '2.1. Integrációs szolgáltatások', 'Google-fiók és Google API-integráció', 'db', 400000, 1350, false),
  (250, '2.1. Integrációs szolgáltatások', 'Apple-integráció', 'db', 400000, 1350, false),
  (260, '2.1. Integrációs szolgáltatások', 'Microsoft 365 alapintegráció', 'db', 400000, 1350, false),
  (270, '2.1. Integrációs szolgáltatások', 'Online fizetési rendszer integrációja', 'db', 250000, 850, false),
  (280, '2.1. Integrációs szolgáltatások', 'OpenAI API-integráció', 'db', 250000, 850, false),
  (290, '2.1. Integrációs szolgáltatások', 'Claude API-integráció', 'db', 250000, 850, false),
  (300, '2.1. Integrációs szolgáltatások', 'Gemini API-integráció', 'db', 250000, 850, false),
  (310, '2.1. Integrációs szolgáltatások', 'Külső CRM vagy ERP API-kapcsolat', 'db', 250000, 850, true),
  (320, '2.2. Microsoft 365-integráció', 'Microsoft Entra ID / SSO bejelentkezés', 'db', 150000, 500, false),
  (330, '2.2. Microsoft 365-integráció', 'Outlook e-mail-integráció', 'db', 180000, 600, false),
  (340, '2.2. Microsoft 365-integráció', 'Outlook naptárintegráció', 'db', 150000, 500, false),
  (350, '2.2. Microsoft 365-integráció', 'OneDrive fájlkezelés', 'db', 180000, 600, false),
  (360, '2.2. Microsoft 365-integráció', 'SharePoint dokumentumtár-integráció', 'db', 220000, 750, false),
  (370, '2.2. Microsoft 365-integráció', 'Excel Online adatkapcsolat', 'db', 180000, 600, false),
  (380, '2.2. Microsoft 365-integráció', 'Teams értesítési integráció', 'db', 120000, 400, false),
  (390, '2.2. Microsoft 365-integráció', 'Több Microsoft 365 szolgáltatás összekapcsolása', 'projekt', null, null, false),
  (400, '3.1. Réz alapú hálózatépítés', 'UTP kábel behúzása meglévő nyomvonalon', 'm', 450, 3.5, false),
  (410, '3.1. Réz alapú hálózatépítés', 'UTP kábel elhelyezése nyitott nyomvonalon', 'm', 600, 4.5, false),
  (420, '3.1. Réz alapú hálózatépítés', 'Kábelcsatorna felszerelése', 'm', 1500, 7, false),
  (430, '3.1. Réz alapú hálózatépítés', 'Cat6 végpont szerelése és bekötése', 'db', 5000, 18, false),
  (440, '3.1. Réz alapú hálózatépítés', 'Cat6A végpont szerelése és bekötése', 'db', 6000, 22, false),
  (450, '3.1. Réz alapú hálózatépítés', 'RJ45 csatlakozó szerelése', 'db', 3000, 12, false),
  (460, '3.1. Réz alapú hálózatépítés', 'Fali RJ45 aljzat szerelése', 'db', 5000, 18, false),
  (470, '3.1. Réz alapú hálózatépítés', 'Patch panel port bekötése', 'port', 3000, 12, false),
  (480, '3.1. Réz alapú hálózatépítés', 'Kábel feliratozása', 'végpont', 800, 3, false),
  (490, '3.1. Réz alapú hálózatépítés', 'Hálózati végpont alapszintű tesztelése', 'végpont', 2000, 7, false),
  (500, '3.1. Réz alapú hálózatépítés', 'Hálózati végpont mérési jegyzőkönyvvel', 'végpont', 4000, 14, false),
  (510, '3.1. Réz alapú hálózatépítés', 'Rack szekrény szerelése', 'db', 35000, 120, false),
  (520, '3.1. Réz alapú hálózatépítés', 'Rack szekrény rendezése, kábelezése', 'óra', 20000, 85, false),
  (530, '3.2. Optikai hálózatépítés', 'Optikai kábel behúzása meglévő nyomvonalon', 'm', 650, 4, false),
  (540, '3.2. Optikai hálózatépítés', 'Optikai kábel elhelyezése nyitott nyomvonalon', 'm', 900, 6, false),
  (550, '3.2. Optikai hálózatépítés', 'Optikai szál hegesztése', 'szál', 7000, 25, false),
  (560, '3.2. Optikai hálózatépítés', 'LC csatlakozó szerelése', 'szál', 6000, 22, false),
  (570, '3.2. Optikai hálózatépítés', 'Optikai patch panel szerelése', 'db', 25000, 90, false),
  (580, '3.2. Optikai hálózatépítés', 'Optikai rendező és pigtail bekötése', 'szál', 8000, 28, false),
  (590, '3.2. Optikai hálózatépítés', 'Optikai teljesítménymérés', 'szál', 5000, 18, false),
  (600, '3.2. Optikai hálózatépítés', 'OTDR mérés', 'mérési szakasz', 30000, 100, false),
  (610, '3.2. Optikai hálózatépítés', 'Optikai hibakeresés', 'óra', 25000, 95, false),
  (620, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Switch fizikai telepítése', 'db', 15000, 55, false),
  (630, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Switch alapkonfiguráció', 'db', 25000, 90, false),
  (640, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Menedzselhető switch komplex konfigurációja', 'db', 45000, 150, false),
  (650, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'VLAN kialakítása', 'VLAN', 8000, 30, false),
  (660, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Router telepítése és alapkonfigurációja', 'db', 25000, 90, false),
  (670, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Tűzfal alapkonfigurációja', 'db', 45000, 150, false),
  (680, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Tűzfal szabályrendszer kialakítása', 'óra', 25000, 95, false),
  (690, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Access Point fizikai telepítése', 'db', 15000, 55, false),
  (700, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Access Point konfigurálása', 'db', 12000, 45, false),
  (710, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Wi-Fi hálózat teljes kialakítása', 'projekt', null, null, false),
  (720, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'SSID és vendéghálózat kialakítása', 'hálózat', 20000, 75, false),
  (730, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Wi-Fi roaming és teljesítményoptimalizálás', 'óra', 25000, 95, false),
  (740, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Hálózati topológia dokumentálása', 'óra', 20000, 85, false),
  (750, '4. Aktív eszközök, Wi-Fi, infrastruktúra', 'Teljes hálózati dokumentáció', 'projekt', null, null, false),
  (760, '4.1. Felmérések és tervezés', 'Helyszíni IT-felmérés', 'óra', 25000, 95, false),
  (770, '4.1. Felmérések és tervezés', 'Hálózati állapotfelmérés', 'óra', 25000, 95, false),
  (780, '4.1. Felmérések és tervezés', 'Wi-Fi helyszíni felmérés', 'óra', 25000, 95, false),
  (790, '4.1. Felmérések és tervezés', 'Wi-Fi rádiós mérés és riport', 'projekt', 150000, 500, true),
  (800, '4.1. Felmérések és tervezés', 'Hálózati terv elkészítése', 'projekt', 120000, 400, true),
  (810, '4.1. Felmérések és tervezés', 'Rack- és patchpanel-tervezés', 'projekt', 60000, 200, true),
  (820, '4.1. Felmérések és tervezés', 'Kiviteli dokumentáció', 'projekt', null, null, false),
  (830, '5. Kamerarendszerek', 'IP-kamera felszerelése meglévő kábelezésre', 'db', 20000, 75, false),
  (840, '5. Kamerarendszerek', 'IP-kamera telepítése új kábelezéssel', 'db', null, null, false),
  (850, '5. Kamerarendszerek', 'Kamera hálózati konfigurálása', 'db', 8000, 30, false),
  (860, '5. Kamerarendszerek', 'NVR telepítése és konfigurálása', 'db', 35000, 120, false),
  (870, '5. Kamerarendszerek', 'Kamerarendszer alapbeállítása', 'rendszer', 60000, 200, true),
  (880, '5. Kamerarendszerek', 'Kamera képének és látószögének beállítása', 'db', 5000, 18, false),
  (890, '5. Kamerarendszerek', 'Távoli elérés beállítása', 'rendszer', 25000, 90, false),
  (900, '5. Kamerarendszerek', 'Kamera- és hálózati hibakeresés', 'óra', 25000, 95, false),
  (910, '5. Kamerarendszerek', 'Rendszer dokumentálása', 'óra', 20000, 85, false),
  (920, '6. Microsoft 365, felhő, automatizálás', 'Microsoft 365 tenant alapkonfiguráció', 'projekt', 80000, 275, false),
  (930, '6. Microsoft 365, felhő, automatizálás', 'Felhasználói fiókok és jogosultságok beállítása', 'felhasználó', 8000, 30, false),
  (940, '6. Microsoft 365, felhő, automatizálás', 'Outlook konfigurálás', 'felhasználó', 10000, 35, false),
  (950, '6. Microsoft 365, felhő, automatizálás', 'OneDrive beállítás', 'felhasználó', 10000, 35, false),
  (960, '6. Microsoft 365, felhő, automatizálás', 'SharePoint alapstruktúra kialakítása', 'projekt', 100000, 350, true),
  (970, '6. Microsoft 365, felhő, automatizálás', 'Teams struktúra és csatornák kialakítása', 'projekt', 60000, 200, true),
  (980, '6. Microsoft 365, felhő, automatizálás', 'Microsoft 365 migráció', 'felhasználó', 20000, 70, true),
  (990, '6. Microsoft 365, felhő, automatizálás', 'Automatizált üzleti folyamat fejlesztése', 'óra', 25000, 85, false),
  (1000, '6. Microsoft 365, felhő, automatizálás', 'n8n automatizáció kialakítása', 'óra', 25000, 85, false),
  (1010, '6. Microsoft 365, felhő, automatizálás', 'Google Workspace integráció', 'óra', 25000, 85, false),
  (1020, '6. Microsoft 365, felhő, automatizálás', 'Dokumentumgenerálás automatizálása', 'projekt', 120000, 400, true),
  (1030, '6. Microsoft 365, felhő, automatizálás', 'E-mail-alapú munkafolyamat kialakítása', 'projekt', 100000, 350, true),
  (1040, '7. Üzemeltetés és támogatás', 'Távoli IT-támogatás', 'óra', 18000, 75, false),
  (1050, '7. Üzemeltetés és támogatás', 'Helyszíni IT-támogatás', 'óra', 20000, 85, false),
  (1060, '7. Üzemeltetés és támogatás', 'Hálózati rendszer felügyelete', 'óra', 25000, 95, false),
  (1070, '7. Üzemeltetés és támogatás', 'Szerverfelügyelet', 'óra', 25000, 95, false),
  (1080, '7. Üzemeltetés és támogatás', 'Alkalmazásfelügyelet', 'óra', 25000, 95, false),
  (1090, '7. Üzemeltetés és támogatás', 'Biztonsági és működési ellenőrzés', 'alkalom', 40000, 140, true),
  (1100, '7. Üzemeltetés és támogatás', 'Havi rendszerkarbantartás', 'hónap', 60000, 200, true),
  (1110, '7. Üzemeltetés és támogatás', 'Havi rendelkezésre állási csomag', 'hónap', null, null, false)
) as v(sort, section, name, unit, price_huf, price_eur, is_from)
where not exists (select 1 from public.price_items);
