# CRM beállítása (egyszeri, kb. 15 perc)

Helyben a `.env.local` már a Supabase projektre mutat, ezért az `/admin` belépést kér.
A titkos kulcs nélkül az űrlap még nem tud menteni, e-mailt és telefont ajánl.

1. **Supabase projekt:** supabase.com → New project → régió: **EU (Frankfurt)**. A többi projektedtől külön.
2. **Adatbázis:** SQL Editor → másold be a `supabase/setup.sql` teljes tartalmát → Run.
3. **Regisztráció tiltása:** Authentication → Sign In / Providers → „Allow new users to sign up” KI.
4. **Saját felhasználó:** Authentication → Users → Add user (e-mail + erős jelszó, „Auto Confirm User”).
5. **Admin jog** (SQL Editor, a saját e-mail-címeddel):

   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'IDE@A.CIMED';
   ```

6. **Titkos kulcs:** Project Settings → API Keys → **Secret key**. Két helyre kell, máshova ne:
   - helyben: a `.env.local` fájl `SUPABASE_SERVICE_ROLE_KEY=` sora (nem kerül gitbe), utána indítsd újra a `npm run dev` parancsot;
   - Netlify: Site configuration → Environment variables → `SUPABASE_SERVICE_ROLE_KEY` („Contains secret values” bejelölve).

   A projekt címe és a nyilvános kulcs a `netlify.toml` fájlban van, azokkal nincs teendő.
7. **Netlify:** Add new site → Import an existing project → GitHub → `sa-software-webapp`.
   A build beállításait a `netlify.toml` adja. A titkos kulcs felvétele után indíts új deployt.
8. **Próba:** küldj egy ajánlatkérést a `/ajanlatkeres` oldalról, és nézd meg az `/admin` oldalon.
9. **Régi Vercel-oldal:** ha a Netlify él, kapcsold le a Vercel projektet, különben két példány lesz kint.

## Adatvédelmi teendők

- Kösd meg / fogadd el az adatfeldolgozói megállapodást (DPA) a Supabase-nél és a Netlify-nál.
- Az adatkezelési tájékoztatót (`app/impresszum/page.tsx`) nézesd át; ha érdemben módosul, írd át a verziót a `lib/privacy.ts` fájlban.
- Törlési vagy hozzáférési kérés: ügyfél adatlapja → „Törlés (GDPR)” / „Adatok exportja”.
- Marketing e-mailt csak annak küldj, akinél a hozzájárulás „IGEN”.
- A látogatáskövetési adatok 14 hónap után automatikusan törlődnek.

## Az árlista módosítása

A `catalog.json` és a `setup.sql` az árakat tartalmazza, ezért **nincs gitben**, csak a gépeden (Dropbox).

Az admin Árlista fülén bármikor. A `catalog.json` csak az első feltöltéshez kell
(módosítás után: `node scripts/build-setup-sql.mjs`).
