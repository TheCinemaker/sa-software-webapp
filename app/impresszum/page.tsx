import type { Metadata } from 'next'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Impresszum és adatkezelés | SA Software and Network Solutions',
  description: 'Az SA Software and Network Solutions impresszuma és adatkezelési tájékoztatója.',
  alternates: { canonical: '/impresszum' },
}

export default function Impresszum() {
  return (
    <main className="legal wrap">
        <h1>Impresszum</h1>
        <dl>
          <dt>Szolgáltató</dt><dd>{company.owner} egyéni vállalkozó</dd>
          <dt>Márkanév</dt><dd>{company.brand}</dd>
          <dt>Székhely</dt><dd>{company.zip} {company.city}, {company.street}</dd>
          <dt>Nyilvántartási szám</dt><dd>{company.registrationNumber}</dd>
          <dt>Nyilvántartó</dt><dd>Egyéni vállalkozók nyilvántartása (Nemzeti Adó- és Vámhivatal)</dd>
          <dt>Adószám</dt><dd>{company.taxNumber} (alanyi adómentes)</dd>
          <dt>E-mail</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
          <dt>Telefon</dt><dd><a href={company.phoneHref}>{company.phoneDisplay}</a></dd>
          <dt>Tárhelyszolgáltató</dt><dd>Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA · privacy@netlify.com</dd>
        </dl>

        <h2 id="adatkezeles">Adatkezelési tájékoztató</h2>
        <p>Adatkezelő a fenti szolgáltató.</p>

        <h3>Kapcsolatfelvétel és ajánlatkérés</h3>
        <p>
          Telefonos, e-mailes vagy űrlapos megkeresésnél a következő adatokat kezeljük: név, e-mail-cím, telefonszám, az üzenet tartalma, és ha megadod, cégnév, adószám, település, határidő és tervezett keret. Cél: válaszadás, ajánlatadás, a megbízás teljesítése. Jogalap: a szerződéskötést megelőző lépések és a szerződés teljesítése (GDPR 6. cikk (1) b)). Az adatokat saját ügyfélnyilvántartó rendszerünkben tároljuk. Ha nem jön létre megbízás, legkésőbb 1 év után töröljük. Megbízás esetén a számviteli bizonylatokat a jogszabályban előírt ideig őrizzük meg.
        </p>

        <h3>Hírlevél, ajánlatok</h3>
        <p>
          Csak akkor küldünk reklámcélú e-mailt, ha ehhez külön hozzájárultál (GDPR 6. cikk (1) a)). A hozzájárulás bármikor visszavonható a fenti e-mail-címen.
        </p>

        <h3>Sütik és látogatáskövetés</h3>
        <p>
          A választásodat a böngésződ helyi tárhelyén jegyezzük meg (technikailag szükséges). Ha elfogadod a követést, egy véletlen látogatóazonosítót is tárolunk ott, és rögzítjük a megnyitott oldalakat, a gombokra és linkekre kattintást, az időpontot, a hivatkozó oldalt, a kampányjelölést, az eszköz és a böngésző típusát, valamint az országot. IP-címet nem mentünk, űrlapmezők tartalmát nem figyeljük. Ha ajánlatot kérsz, a látogatóazonosítót az ügyféladatlapodhoz kapcsoljuk, így a korábbi látogatásaid hozzád köthetők lesznek. Jogalap: hozzájárulás (GDPR 6. cikk (1) a)). Megőrzés: legfeljebb 14 hónap. A hozzájárulást a lábléc „Sütibeállítások” pontjában bármikor visszavonhatod, ekkor a követési adataidat töröljük.
        </p>

        <h3>Tárhely, statisztika és adatfeldolgozók</h3>
        <p>
          Adatfeldolgozóink: Netlify, Inc. (tárhely), Supabase Inc. (adatbázis), Google (Gmail, levelezés). Egyes szolgáltatók az Európai Gazdasági Térségen kívül is kezelhetnek adatot a GDPR szerinti garanciák mellett. A szerver működéséhez technikai naplóadatok (például IP-cím) keletkezhetnek; ennek jogalapja az oldal biztonságos működtetéséhez fűződő jogos érdek (GDPR 6. cikk (1) f)).
        </p>

        <h3>Jogaid</h3>
        <p>
          Kérhetsz tájékoztatást, helyesbítést, törlést vagy az adatkezelés korlátozását, illetve tiltakozhatsz az adatkezelés ellen a fenti e-mail-címen. Panasszal a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH, 1055 Budapest, Falk Miksa utca 9–11., naih.hu) vagy bírósághoz fordulhatsz.
        </p>
      </main>
  )
}
