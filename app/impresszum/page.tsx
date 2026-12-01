import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Impresszum és adatkezelés | SA Software',
  description: 'Az SA Software szolgáltatói adatai, adatkezelési és sütikezelési tájékoztatója.',
  alternates: { canonical: '/impresszum' },
}

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return <section id={id}><h2>{title}</h2>{children}</section>
}

export default function Impresszum() {
  return (
    <main className="legal wrap">
      <p className="eyebrow">JOGI INFORMÁCIÓK</p>
      <h1>Impresszum</h1>
      <p className="legal-updated">Hatályos: 2026. december 1-től</p>

      <Section title="Szolgáltatói adatok">
        <dl>
          <dt>Szolgáltató neve</dt><dd>{company.owner} egyéni vállalkozó</dd>
          <dt>Márkanév</dt><dd>{company.name}</dd>
          <dt>Székhely</dt><dd>{company.zip} {company.city}, {company.street}</dd>
          <dt>Nyilvántartási szám</dt><dd>{company.registrationNumber}</dd>
          <dt>Nyilvántartó hatóság</dt><dd>Nemzeti Adó- és Vámhivatal (NAV), az egyéni vállalkozók nyilvántartása</dd>
          <dt>Adószám</dt><dd>{company.taxNumber}</dd>
          <dt>E-mail</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
          <dt>Weboldal</dt><dd><a href={company.url}>{company.url}</a></dd>
          <dt>Tárhelyszolgáltató</dt><dd>Netlify, Inc. · <a href="https://www.netlify.com/privacy/">Adatvédelmi tájékoztató</a></dd>
        </dl>
        <p>A weboldalon bemutatott szolgáltatásokkal kapcsolatos megkereséseket e-mailben vagy az ajánlatkérő űrlapon lehet elküldeni. A konkrét szolgáltatás műszaki tartalmát, díját és feltételeit minden esetben az egyedi írásos ajánlat és a felek megállapodása határozza meg.</p>
      </Section>

      <Section id="adatkezeles" title="Adatkezelési tájékoztató">
        <h3>1. Az adatkezelő</h3>
        <p>Az adatkezelő {company.owner} egyéni vállalkozó (márkanév: {company.name}). Elérhetőség: <a href={`mailto:${company.email}`}>{company.email}</a>, székhely: {company.zip} {company.city}, {company.street}.</p>
        <p>Az adatkezelő a személyes adatokat az Európai Unió általános adatvédelmi rendelete (GDPR) és a vonatkozó magyar jogszabályok szerint kezeli.</p>

        <h3>2. Kapcsolatfelvétel és ajánlatkérés</h3>
        <p><strong>Kezelt adatok:</strong> név, e-mail-cím, telefonszám, az üzenet és a műszaki igény leírása; továbbá – ha megadod – cégnév, adószám, település, kért határidő, tervezett költségkeret és az igényelt szolgáltatások. Telefonos vagy e-mailes megkeresés esetén az általad közölt, a válaszadáshoz szükséges adatokat kezeljük.</p>
        <p><strong>Cél:</strong> a megkeresés megválaszolása, igényfelmérés, ajánlat készítése, szerződés előkészítése és teljesítése. <strong>Jogalap:</strong> GDPR 6. cikk (1) bekezdés b) pontja, vagyis a szerződéskötést megelőző lépések, illetve a szerződés teljesítése.</p>
        <p>Ha nem jön létre szerződés, a megkeresés lezárásától számított legfeljebb 1 évig őrizzük meg az adatokat az esetleges későbbi egyeztetés és jogi igények kezelése érdekében, majd töröljük, kivéve, ha jogszabály vagy folyamatban lévő jogvita hosszabb megőrzést indokol.</p>
        <p>Ha szerződés jön létre, a szerződéshez, számlázáshoz és számviteli kötelezettségekhez kapcsolódó adatokat a vonatkozó jogszabályi megőrzési idő végéig kezeljük. A számviteli bizonylatokat a számvitelről szóló törvény alapján főszabály szerint legalább 8 évig kell megőrizni.</p>

        <h3>3. Marketingcélú megkeresések</h3>
        <p>Az ajánlatkérő űrlapon külön, önkéntes jelölőnégyzettel lehet hozzájárulni ahhoz, hogy később ajánlatokat és újdonságokat küldjünk. A hozzájárulás elmaradása nem akadálya az ajánlatkérésnek. Jogalap: GDPR 6. cikk (1) bekezdés a) pontja. A hozzájárulás bármikor, indokolás nélkül visszavonható a <a href={`mailto:${company.email}`}>{company.email}</a> címen. A visszavonás nem érinti a korábbi adatkezelés jogszerűségét.</p>

        <h3>4. Hozzájáruláson alapuló látogatáskövetés</h3>
        <p>A látogatáskövetés csak akkor indul el, ha az oldalon az „Elfogadom” lehetőséget választod. Elutasítás esetén a weboldal alapvető funkciói továbbra is használhatók, látogatáskövetést nem végzünk.</p>
        <p>Elfogadás esetén egy véletlenszerű látogatóazonosítót tárolunk a böngésző helyi tárhelyén. Rögzíthetjük a megtekintett oldalak útvonalát, a weboldalon belüli linkekre és gombokra történő kattintást, a látogatás időpontját, a külső hivatkozó oldalt, a kampányjelöléseket, valamint a böngésző és az eszköz hozzávetőleges típusát és az országot. Űrlapmezők tartalmát nem figyeljük, és az alkalmazás saját látogatáskövetési adatbázisába IP-címet nem mentünk.</p>
        <p>Ha ajánlatot kérsz, és korábban hozzájárultál a követéshez, a látogatóazonosítót az ajánlatkéréshez kapcsolhatjuk; így a korábbi, hozzájárulással gyűjtött weboldalhasználati események az ajánlatkéréshez társíthatók.</p>
        <p><strong>Jogalap:</strong> hozzájárulás (GDPR 6. cikk (1) bekezdés a) pont). <strong>Megőrzés:</strong> legfeljebb 14 hónap. A hozzájárulást a lábléc „Sütibeállítások” vezérlőjével bármikor visszavonhatod; visszavonáskor a kapcsolódó látogatói azonosítót és eseményeket töröljük.</p>

        <h3>5. Adatfeldolgozók és címzettek</h3>
        <ul>
          <li><strong>Netlify, Inc.</strong> – a weboldal tárhelye és kiszolgálása.</li>
          <li><strong>Supabase, Inc.</strong> – az ajánlatkérések, ügyféladatok és – hozzájárulás esetén – látogatáskövetési adatok adatbázis-szolgáltatása.</li>
          <li><strong>Google</strong> – az adatkezelő által használt e-mail-szolgáltatás a megkeresések fogadására és megválaszolására.</li>
          <li><strong>Resend</strong> – az árajánlatok és a rendszerértesítések e-mailes kiküldése (a címzett e-mail-címe és a levél tartalma). <a href="https://resend.com/legal/privacy-policy">Adatvédelmi tájékoztató</a></li>
        </ul>
        <p>A szolgáltatók a szolgáltatásuk nyújtásához szükséges mértékben kezelhetnek adatokat. Egyes szolgáltatók vagy al-adatfeldolgozóik az Európai Gazdasági Térségen kívül is kezelhetnek adatokat; ilyen adattovábbítás esetén az adatkezelő a GDPR V. fejezetében meghatározott, alkalmazandó garanciákra támaszkodik. A weboldal biztonságos működéséhez a tárhelyszolgáltató technikai naplókat is kezelhet, amelyek IP-címet tartalmazhatnak.</p>

        <h3>6. Az érintettek jogai</h3>
        <p>Kérheted a személyes adataidhoz való hozzáférést, azok helyesbítését, törlését vagy kezelésük korlátozását. A hozzájáruláson alapuló adatkezelésnél bármikor visszavonhatod a hozzájárulásodat. A jogos érdeken alapuló adatkezelés ellen a GDPR feltételei szerint tiltakozhatsz. A jogszabályi feltételek fennállása esetén adathordozhatóság is megillet.</p>
        <p>Kérelmedet a <a href={`mailto:${company.email}`}>{company.email}</a> címre küldheted. A kérelmekre a GDPR szerinti határidőn belül, főszabály szerint egy hónapon belül válaszolunk.</p>

        <h3>7. Panasz és jogorvoslat</h3>
        <p>Ha úgy ítéled meg, hogy személyes adataid kezelése sérti a jogszabályokat, panaszt tehetsz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH): 1055 Budapest, Falk Miksa utca 9–11.; postacím: 1363 Budapest, Pf. 9.; weboldal: <a href="https://www.naih.hu/">naih.hu</a>. Bírósághoz is fordulhatsz.</p>

        <h3>8. Az adatok megadása</h3>
        <p>Az ajánlatkéréshez megjelölt kötelező adatok megadása szükséges ahhoz, hogy a megkeresést meg tudjuk válaszolni és ajánlatot tudjunk készíteni. Ha ezeket nem adod meg, az űrlapon keresztül nem tudjuk feldolgozni a kérelmet. A marketing-hozzájárulás és a látogatáskövetés elfogadása nem kötelező.</p>
      </Section>

      <Section id="sutik" title="Süti- és helyi tárhelykezelési tájékoztató">
        <p>A weboldal a látogatói választás megjegyzésére és – kizárólag hozzájárulás esetén – a látogatáskövetéshez a böngésző helyi tárhelyét (localStorage) használja. Ez nem hagyományos HTTP-süti, de a végberendezésen információt tárol, ezért a hozzájárulási felület és az alábbi tájékoztatás erre is kiterjed.</p>
        <ul>
          <li><strong>sa-consent:</strong> a követésre adott választás és a tájékoztató verziója.</li>
          <li><strong>sa-visitor:</strong> véletlenszerű látogatóazonosító, kizárólag követési hozzájárulás esetén.</li>
        </ul>
        <p>A követés elutasítása vagy a hozzájárulás visszavonása után a követési azonosítót töröljük. A beállításokat a lábléc „Sütibeállítások” vezérlőjével bármikor újra megnyithatod. A böngésződ beállításaiban a helyi tárhely tartalmát is törölheted; ez a weboldal beállításait is érintheti.</p>
      </Section>

      <Section title="A tájékoztató módosítása">
        <p>Az adatkezelő a tájékoztatót jogszabályváltozás, a weboldal vagy az adatkezelési folyamatok módosulása esetén frissítheti. Az aktuális változat ezen az oldalon érhető el.</p>
      </Section>
    </main>
  )
}
