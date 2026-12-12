import { company } from '@/lib/company'
import type { Locale } from './config'

export type LegalDictionary = {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  updated: string
  providerTitle: string
  providerRows: [string, string, 'email' | 'url' | null][]
  providerNote: string
  privacyTitle: string
  privacySections: {
    heading: string
    paragraphs: { text: string; strongPrefix?: string; hasEmail?: boolean; hasNaih?: boolean }[]
    list?: { bold: string; text: string; link?: { url: string; label: string } }[]
  }[]
  cookiesTitle: string
  cookiesIntro: string
  cookiesKeys: { key: string; text: string }[]
  cookiesOutro: string
  changesTitle: string
  changesText: string
}

export const LEGAL_COPY: Record<Locale, LegalDictionary> = {
  hu: {
    metaTitle: 'Impresszum és adatkezelés | SA Software',
    metaDescription: 'Az SA Software szolgáltatói adatai, adatkezelési és sütikezelési tájékoztatója.',
    eyebrow: 'JOGI INFORMÁCIÓK',
    h1: 'Impresszum',
    updated: 'Hatályos: 2026. december 1-től',
    providerTitle: 'Szolgáltatói adatok',
    providerRows: [
      ['Szolgáltató neve', `${company.owner} egyéni vállalkozó`, null],
      ['Márkanév', company.name, null],
      ['Székhely', `${company.zip} ${company.city}, ${company.street}`, null],
      ['Nyilvántartási szám', company.registrationNumber, null],
      ['Nyilvántartó hatóság', 'Nemzeti Adó- és Vámhivatal (NAV), az egyéni vállalkozók nyilvántartása', null],
      ['Adószám', company.taxNumber, null],
      ['E-mail', company.email, 'email'],
      ['Weboldal', company.url, 'url'],
      ['Tárhelyszolgáltató', 'Netlify, Inc. · netlify.com/privacy', null],
    ],
    providerNote:
      'A weboldalon bemutatott szolgáltatásokkal kapcsolatos megkereséseket e-mailben vagy az ajánlatkérő űrlapon lehet elküldeni. A konkrét szolgáltatás műszaki tartalmát, díját és feltételeit minden esetben az egyedi írásos ajánlat és a felek megállapodása határozza meg.',
    privacyTitle: 'Adatkezelési tájékoztató',
    privacySections: [
      {
        heading: '1. Az adatkezelő',
        paragraphs: [
          {
            text: `Az adatkezelő ${company.owner} egyéni vállalkozó (márkanév: ${company.name}). Elérhetőség: ${company.email}, székhely: ${company.zip} ${company.city}, ${company.street}.`,
            hasEmail: true,
          },
          {
            text: 'Az adatkezelő a személyes adatokat az Európai Unió általános adatvédelmi rendelete (GDPR) és a vonatkozó magyar jogszabályok szerint kezeli.',
          },
        ],
      },
      {
        heading: '2. Kapcsolatfelvétel és ajánlatkérés',
        paragraphs: [
          {
            strongPrefix: 'Kezelt adatok:',
            text: 'név, e-mail-cím, telefonszám, az üzenet és a műszaki igény leírása; továbbá – ha megadod – cégnév, adószám, település, kért határidő, tervezett költségkeret és az igényelt szolgáltatások. Telefonos vagy e-mailes megkeresés esetén az általad közölt, a válaszadáshoz szükséges adatokat kezeljük.',
          },
          {
            strongPrefix: 'Cél és jogalap:',
            text: 'a megkeresés megválaszolása, igényfelmérés, ajánlat készítése, szerződés előkészítése és teljesítése. Jogalap: GDPR 6. cikk (1) bekezdés b) pontja, vagyis a szerződéskötést megelőző lépések, illetve a szerződés teljesítése.',
          },
          {
            text: 'Ha nem jön létre szerződés, a megkeresés lezárásától számított legfeljebb 1 évig őrizzük meg az adatokat az esetleges későbbi egyeztetés és jogi igények kezelése érdekében, majd töröljük, kivéve, ha jogszabály vagy folyamatban lévő jogvita hosszabb megőrzést indokol.',
          },
          {
            text: 'Ha szerződés jön létre, a szerződéshez, számlázáshoz és számviteli kötelezettségekhez kapcsolódó adatokat a vonatkozó jogszabályi megőrzési idő végéig kezeljük. A számviteli bizonylatokat a számvitelről szóló törvény alapján főszabály szerint legalább 8 évig kell megőrizni.',
          },
        ],
      },
      {
        heading: '3. Marketingcélú megkeresések',
        paragraphs: [
          {
            text: `Az ajánlatkérő űrlapon külön, önkéntes jelölőnégyzettel lehet hozzájárulni ahhoz, hogy később ajánlatokat és újdonságokat küldjünk. A hozzájárulás elmaradása nem akadálya az ajánlatkérésnek. Jogalap: GDPR 6. cikk (1) bekezdés a) pontja. A hozzájárulás bármikor, indokolás nélkül visszavonható a ${company.email} címen. A visszavonás nem érinti a korábbi adatkezelés jogszerűségét.`,
            hasEmail: true,
          },
        ],
      },
      {
        heading: '4. Hozzájáruláson alapuló látogatáskövetés',
        paragraphs: [
          {
            text: 'A látogatáskövetés csak akkor indul el, ha az oldalon az „Elfogadom” lehetőséget választod. Elutasítás esetén a weboldal alapvető funkciói továbbra is használhatók, látogatáskövetést nem végzünk.',
          },
          {
            text: 'Elfogadás esetén egy véletlenszerű látogatóazonosítót tárolunk a böngésző helyi tárhelyén. Rögzíthetjük a megtekintett oldalak útvonalát, a weboldalon belüli linkekre és gombokra történő kattintást, a látogatás időpontját, a külső hivatkozó oldalt, a kampányjelöléseket, valamint a böngésző és az eszköz hozzávetőleges típusát és az országot. Űrlapmezők tartalmát nem figyeljük, és az alkalmazás saját látogatáskövetési adatbázisába IP-címet nem mentünk.',
          },
          {
            text: 'Ha ajánlatot kérsz, és korábban hozzájárultál a követéshez, a látogatóazonosítót az ajánlatkéréshez kapcsolhatjuk; így a korábbi, hozzájárulással gyűjtött weboldalhasználati események az ajánlatkéréshez társíthatók.',
          },
          {
            strongPrefix: 'Jogalap és megőrzés:',
            text: 'hozzájárulás (GDPR 6. cikk (1) bekezdés a) pont). Megőrzés: legfeljebb 14 hónap. A hozzájárulást a lábléc „Sütibeállítások” vezérlőjével bármikor visszavonhatod; visszavonáskor a kapcsolódó látogatói azonosítót és eseményeket töröljük.',
          },
        ],
      },
      {
        heading: '5. Adatfeldolgozók és címzettek',
        paragraphs: [
          {
            text: 'A szolgáltatók a szolgáltatásuk nyújtásához szükséges mértékben kezelhetnek adatokat. Egyes szolgáltatók vagy al-adatfeldolgozóik az Európai Gazdasági Térségen kívül is kezelhetnek adatokat; ilyen adattovábbítás esetén az adatkezelő a GDPR V. fejezetében meghatározott, alkalmazandó garanciákra támaszkodik. A weboldal biztonságos működéséhez a tárhelyszolgáltató technikai naplókat is kezelhet, amelyek IP-címet tartalmazhatnak.',
          },
        ],
        list: [
          { bold: 'Netlify, Inc.', text: 'a weboldal tárhelye és kiszolgálása.' },
          { bold: 'Supabase, Inc.', text: 'az ajánlatkérések, ügyféladatok és – hozzájárulás esetén – látogatáskövetési adatok adatbázis-szolgáltatása.' },
          { bold: 'Google', text: 'az adatkezelő által használt e-mail-szolgáltatás a megkeresések fogadására és megválaszolására.' },
          {
            bold: 'Resend',
            text: 'az árajánlatok és a rendszerértesítések e-mailes kiküldése (a címzett e-mail-címe és a levél tartalma).',
            link: { url: 'https://resend.com/legal/privacy-policy', label: 'Adatvédelmi tájékoztató' },
          },
        ],
      },
      {
        heading: '6. Az érintettek jogai',
        paragraphs: [
          {
            text: 'Kérheted a személyes adataidhoz való hozzáférést, azok helyesbítését, törlését vagy kezelésük korlátozását. A hozzájáruláson alapuló adatkezelésnél bármikor visszavonhatod a hozzájárulásodat. A jogos érdeken alapuló adatkezelés ellen a GDPR feltételei szerint tiltakozhatsz. A jogszabályi feltételek fennállása esetén adathordozhatóság is megillet.',
          },
          {
            text: `Kérelmedet a ${company.email} címre küldheted. A kérelmekre a GDPR szerinti határidőn belül, főszabály szerint egy hónapon belül válaszolunk.`,
            hasEmail: true,
          },
        ],
      },
      {
        heading: '7. Panasz és jogorvoslat',
        paragraphs: [
          {
            text: 'Ha úgy ítéled meg, hogy személyes adataid kezelése sérti a jogszabályokat, panaszt tehetsz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH): 1055 Budapest, Falk Miksa utca 9–11.; postacím: 1363 Budapest, Pf. 9. Bírósághoz is fordulhatsz.',
            hasNaih: true,
          },
        ],
      },
      {
        heading: '8. Az adatok megadása',
        paragraphs: [
          {
            text: 'Az ajánlatkéréshez megjelölt kötelező adatok megadása szükséges ahhoz, hogy a megkeresést meg tudjuk válaszolni és ajánlatot tudjunk készíteni. Ha ezeket nem adod meg, az űrlapon keresztül nem tudjuk feldolgozni a kérelmet. A marketing-hozzájárulás és a látogatáskövetés elfogadása nem kötelező.',
          },
        ],
      },
    ],
    cookiesTitle: 'Süti- és helyi tárhelykezelési tájékoztató',
    cookiesIntro:
      'A weboldal a látogatói választás megjegyzésére és – kizárólag hozzájárulás esetén – a látogatáskövetéshez a böngésző helyi tárhelyét (localStorage) használja. Ez nem hagyományos HTTP-süti, de a végberendezésen információt tárol, ezért a hozzájárulási felület és az alábbi tájékoztatás erre is kiterjed.',
    cookiesKeys: [
      { key: 'sa-consent', text: 'a követésre adott választás és a tájékoztató verziója.' },
      { key: 'sa-visitor', text: 'véletlenszerű látogatóazonosító, kizárólag követési hozzájárulás esetén.' },
    ],
    cookiesOutro:
      'A követés elutasítása vagy a hozzájárulás visszavonása után a követési azonosítót töröljük. A beállításokat a lábléc „Sütibeállítások” vezérlőjével bármikor újra megnyithatod. A böngésződ beállításaiban a helyi tárhely tartalmát is törölheted; ez a weboldal beállításait is érintheti.',
    changesTitle: 'A tájékoztató módosítása',
    changesText:
      'Az adatkezelő a tájékoztatót jogszabályváltozás, a weboldal vagy az adatkezelési folyamatok módosulása esetén frissítheti. Az aktuális változat ezen az oldalon érhető el.',
  },
  en: {
    metaTitle: 'Imprint & Privacy Policy | SA Software',
    metaDescription: 'Legal notice, statutory provider details, GDPR privacy policy, and cookie notice for SA Software.',
    eyebrow: 'LEGAL INFORMATION',
    h1: 'Imprint & Privacy',
    updated: 'Effective from December 1, 2026',
    providerTitle: 'Service Provider Details',
    providerRows: [
      ['Legal operator', `${company.owner}, sole proprietor (egyéni vállalkozó)`, null],
      ['Brand name', company.name, null],
      ['Registered address', `${company.zip} ${company.city}, ${company.street}, Hungary`, null],
      ['Registration number', company.registrationNumber, null],
      ['Registration authority', 'National Tax and Customs Administration of Hungary (NAV)', null],
      ['Tax / VAT ID', company.taxNumber, null],
      ['Email', company.email, 'email'],
      ['Website', company.url, 'url'],
      ['Hosting provider', 'Netlify, Inc. · netlify.com/privacy', null],
    ],
    providerNote:
      'Inquiries regarding the services presented on this website may be submitted via email or through the quote form. Specific technical scope, pricing, and delivery terms are always governed by an individual written quote and agreement between the parties.',
    privacyTitle: 'Privacy Notice (GDPR)',
    privacySections: [
      {
        heading: '1. Data Controller',
        paragraphs: [
          {
            text: `The data controller is ${company.owner}, sole proprietor (brand: ${company.name}). Contact: ${company.email}, registered address: ${company.zip} ${company.city}, ${company.street}, Hungary.`,
            hasEmail: true,
          },
          {
            text: 'Personal data is processed in accordance with the EU General Data Protection Regulation (GDPR) and applicable Hungarian data protection law.',
          },
        ],
      },
      {
        heading: '2. Inquiries & Quote Requests',
        paragraphs: [
          {
            strongPrefix: 'Data processed:',
            text: 'name, email address, phone number, message and technical requirements; and—if optionally provided—company name, tax ID, city, requested deadline, target budget, and selected services. When contacting us by phone or email, we process the details you provide to respond.',
          },
          {
            strongPrefix: 'Purpose & legal basis:',
            text: 'responding to inquiries, requirements analysis, preparing quotes, and entering into or performing a contract. Legal basis: GDPR Article 6(1)(b) (steps prior to entering into a contract / performance of a contract).',
          },
          {
            text: 'If no contract is concluded, inquiry records are retained for a maximum of 1 year after closing the inquiry for follow-up or legal claims, unless statutory retention or an ongoing dispute requires longer storage.',
          },
          {
            text: 'Where a contract is formed, accounting and invoicing records are retained for the mandatory statutory retention period (generally at least 8 years under Hungarian accounting law).',
          },
        ],
      },
      {
        heading: '3. Marketing Communications',
        paragraphs: [
          {
            text: `Using the optional checkbox on the quote form, you may consent to receive occasional updates or offers. Declining does not affect quote processing. Legal basis: GDPR Article 6(1)(a). Consent may be withdrawn at any time without justification at ${company.email}, without affecting prior lawful processing.`,
            hasEmail: true,
          },
        ],
      },
      {
        heading: '4. Consent-Based Visit Analytics',
        paragraphs: [
          {
            text: 'Visit tracking runs only if you actively select “Accept” in the consent banner. If you decline, every feature of the website remains usable without analytics tracking.',
          },
          {
            text: 'Upon consent, a random visitor identifier is stored in your browser’s localStorage. We may log visited page paths, clicks on internal links/buttons, timestamps, external referrer URLs, campaign parameters, and approximate device/browser type and country. Form input contents are never logged, and IP addresses are not stored in our analytics database.',
          },
          {
            text: 'If you later submit a quote request after consenting to tracking, the visitor ID may be linked to your inquiry.',
          },
          {
            strongPrefix: 'Legal basis & retention:',
            text: 'consent (GDPR Article 6(1)(a)). Retention: up to 14 months. You can withdraw consent at any time via “Cookie settings” in the footer, which deletes the associated visitor ID and logged events.',
          },
        ],
      },
      {
        heading: '5. Data Processors & Recipients',
        paragraphs: [
          {
            text: 'Processors handle data strictly as necessary to provide their infrastructure services. Where data is transferred outside the EEA, safeguards pursuant to Chapter V of the GDPR apply. Hosting infrastructure may maintain technical server logs containing IP addresses for security and uptime.',
          },
        ],
        list: [
          { bold: 'Netlify, Inc.', text: 'website hosting and edge delivery.' },
          { bold: 'Supabase, Inc.', text: 'database hosting for quote requests, CRM records, and—where consented—visit analytics.' },
          { bold: 'Google', text: 'email service used by the controller to receive and reply to inquiries.' },
          {
            bold: 'Resend',
            text: 'transactional email delivery for quotes and system notifications.',
            link: { url: 'https://resend.com/legal/privacy-policy', label: 'Privacy Policy' },
          },
        ],
      },
      {
        heading: '6. Your Rights',
        paragraphs: [
          {
            text: 'You have the right to request access, rectification, erasure, or restriction of processing, to withdraw consent at any time, to object to legitimate-interest processing, and to data portability where applicable under the GDPR.',
          },
          {
            text: `Requests can be sent to ${company.email}. We respond within the statutory GDPR timeframe, generally within one month.`,
            hasEmail: true,
          },
        ],
      },
      {
        heading: '7. Supervisory Authority & Remedies',
        paragraphs: [
          {
            text: 'If you believe your data protection rights have been infringed, you may lodge a complaint with the Hungarian National Authority for Data Protection and Freedom of Information (NAIH, 1055 Budapest, Falk Miksa utca 9–11., Hungary) or seek judicial remedy.',
            hasNaih: true,
          },
        ],
      },
      {
        heading: '8. Provision of Data',
        paragraphs: [
          {
            text: 'Mandatory fields in the quote form are required to answer your inquiry and prepare a proposal. Marketing consent and visit analytics remain strictly optional.',
          },
        ],
      },
    ],
    cookiesTitle: 'Cookie & Local Storage Notice',
    cookiesIntro:
      'This website uses browser localStorage to remember your consent preference and—only if accepted—to store a random analytics identifier. Although not a traditional HTTP cookie, it stores information on your device and is therefore covered by our consent controls.',
    cookiesKeys: [
      { key: 'sa-consent', text: 'your tracking choice and privacy policy version.' },
      { key: 'sa-visitor', text: 'random visitor ID, stored solely when tracking consent is granted.' },
    ],
    cookiesOutro:
      'Upon rejection or withdrawal, the visitor ID is removed. You can reopen preferences anytime via “Cookie settings” in the footer or clear site storage in your browser settings.',
    changesTitle: 'Updates to This Notice',
    changesText:
      'The controller may update this notice to reflect legal, technical, or operational changes. The current version is always published on this page.',
  },
  de: {
    metaTitle: 'Impressum & Datenschutz | SA Software',
    metaDescription: 'Pflichtangaben, Impressum, DSGVO-Datenschutzerklärung und Cookie-Hinweise von SA Software.',
    eyebrow: 'RECHTLICHE HINWEISE',
    h1: 'Impressum & Datenschutz',
    updated: 'Stand: 1. Dezember 2026',
    providerTitle: 'Anbieterkennzeichnung',
    providerRows: [
      ['Unternehmensinhaber', `${company.owner}, Einzelunternehmer (egyéni vállalkozó)`, null],
      ['Markenname', company.name, null],
      ['Geschäftssitz', `${company.zip} ${company.city}, ${company.street}, Ungarn`, null],
      ['Registernummer', company.registrationNumber, null],
      ['Registerbehörde', 'Nationale Steuer- und Zollbehörde Ungarns (NAV)', null],
      ['Steuernummer / UID', company.taxNumber, null],
      ['E-Mail', company.email, 'email'],
      ['Website', company.url, 'url'],
      ['Hosting-Anbieter', 'Netlify, Inc. · netlify.com/privacy', null],
    ],
    providerNote:
      'Anfragen zu den auf dieser Website dargestellten Leistungen können per E-Mail oder über das Anfrageformular gesendet werden. Der konkrete Leistungsumfang, Preise und Konditionen werden stets durch ein individuelles schriftliches Angebot und die Vereinbarung der Parteien bestimmt.',
    privacyTitle: 'Datenschutzerklärung (DSGVO)',
    privacySections: [
      {
        heading: '1. Verantwortlicher',
        paragraphs: [
          {
            text: `Verantwortlicher im Sinne der DSGVO ist ${company.owner}, Einzelunternehmer (Marke: ${company.name}). Kontakt: ${company.email}, Anschrift: ${company.zip} ${company.city}, ${company.street}, Ungarn.`,
            hasEmail: true,
          },
          {
            text: 'Personenbezogene Daten werden gemäß der Datenschutz-Grundverordnung (DSGVO) sowie den geltenden ungarischen Datenschutzgesetzen verarbeitet.',
          },
        ],
      },
      {
        heading: '2. Kontaktaufnahme & Projektanfragen',
        paragraphs: [
          {
            strongPrefix: 'Verarbeitete Daten:',
            text: 'Name, E-Mail-Adresse, Telefonnummer, Nachricht und technische Beschreibung sowie – sofern freiwillig angegeben – Firmenname, Steuernummer/UID, Ort, Wunschtermin, Budgetrahmen und gewählte Leistungen. Bei telefonischer oder E-Mail-Kontaktaufnahme verarbeiten wir die von Ihnen mitgeteilten Angaben zur Bearbeitung.',
          },
          {
            strongPrefix: 'Zweck & Rechtsgrundlage:',
            text: 'Beantwortung Ihrer Anfrage, Bedarfsanalyse, Angebotserstellung sowie Vertragsanbahnung und -erfüllung. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen bzw. Vertragserfüllung).',
          },
          {
            text: 'Kommt kein Vertrag zustande, speichern wir Anfragedaten maximal 1 Jahr nach Abschluss der Bearbeitung für eventuelle Rückfragen oder Rechtsansprüche und löschen sie anschließend, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.',
          },
          {
            text: 'Kommt ein Vertrag zustande, werden Rechnungs- und Vertragsunterlagen gemäß den gesetzlichen Aufbewahrungsfristen gespeichert (nach ungarischem Rechnungslegungsrecht grundsätzlich mindestens 8 Jahre).',
          },
        ],
      },
      {
        heading: '3. Marketing-Einwilligung',
        paragraphs: [
          {
            text: `Über das optionale Kontrollkästchen im Anfrageformular können Sie einwilligen, gelegentlich Angebote oder Neuigkeiten zu erhalten. Eine Nicht-Einwilligung hat keinen Einfluss auf Ihre Anfrage. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO. Der Widerruf ist jederzeit formlos an ${company.email} möglich.`,
            hasEmail: true,
          },
        ],
      },
      {
        heading: '4. Einwilligungsbasierte Besuchsanalyse',
        paragraphs: [
          {
            text: 'Eine Besuchsanalyse findet nur statt, wenn Sie im Hinweisbanner ausdrücklich „Akzeptieren“ wählen. Bei Ablehnung stehen Ihnen sämtliche Funktionen der Website uneingeschränkt zur Verfügung.',
          },
          {
            text: 'Bei Zustimmung wird eine zufällige Besucher-ID im LocalStorage Ihres Browsers gespeichert. Erfasst werden können besuchte Seitenpfade, Klicks auf interne Links/Buttons, Zeitstempel, externe Referrer, Kampagnenparameter sowie ungefähre Geräte-/Browserdaten und das Land. Formularinhalte werden niemals aufgezeichnet; IP-Adressen werden nicht in der Analysedatenbank gespeichert.',
          },
          {
            text: 'Wenn Sie zuvor eingewilligt haben und später eine Projektanfrage senden, kann die Besucher-ID Ihrer Anfrage zugeordnet werden.',
          },
          {
            strongPrefix: 'Rechtsgrundlage & Speicherdauer:',
            text: 'Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Speicherdauer: maximal 14 Monate. Sie können Ihre Einwilligung jederzeit über „Cookie-Einstellungen“ in der Fußzeile widerrufen; dabei werden Besucher-ID und Ereignisdaten gelöscht.',
          },
        ],
      },
      {
        heading: '5. Auftragsverarbeiter & Empfänger',
        paragraphs: [
          {
            text: 'Dienstleister verarbeiten Daten nur im Umfang, der zur Bereitstellung ihrer Infrastruktur erforderlich ist. Bei Übermittlungen außerhalb des EWR stützt sich der Verantwortliche auf geeignete Garantien gemäß Kapitel V DSGVO. Aus Sicherheitsgründen kann der Hosting-Anbieter technische Server-Logs mit IP-Adressen führen.',
          },
        ],
        list: [
          { bold: 'Netlify, Inc.', text: 'Hosting und Auslieferung der Website.' },
          { bold: 'Supabase, Inc.', text: 'Datenbank-Hosting für Anfragen, CRM-Daten und – bei Einwilligung – Besuchsanalyse.' },
          { bold: 'Google', text: 'E-Mail-Dienst zum Empfang und zur Beantwortung von Anfragen.' },
          {
            bold: 'Resend',
            text: 'Versand von Angeboten und Systembenachrichtigungen per E-Mail.',
            link: { url: 'https://resend.com/legal/privacy-policy', label: 'Datenschutzerklärung' },
          },
        ],
      },
      {
        heading: '6. Betroffenenrechte',
        paragraphs: [
          {
            text: 'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie jederzeitigen Widerruf erteilter Einwilligungen und Widerspruch gemäß DSGVO.',
          },
          {
            text: `Anfragen richten Sie bitte an ${company.email}. Wir antworten innerhalb der gesetzlichen Frist von grundsätzlich einem Monat.`,
            hasEmail: true,
          },
        ],
      },
      {
        heading: '7. Beschwerderecht',
        paragraphs: [
          {
            text: 'Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen Datenschutzrecht verstößt, können Sie Beschwerde bei der zuständigen Aufsichtsbehörde (NAIH, 1055 Budapest, Falk Miksa utca 9–11., Ungarn) einlegen oder den Rechtsweg beschreiten.',
            hasNaih: true,
          },
        ],
      },
      {
        heading: '8. Bereitstellung der Daten',
        paragraphs: [
          {
            text: 'Die als Pflichtfelder markierten Angaben im Anfrageformular sind zur Bearbeitung Ihrer Anfrage erforderlich. Marketing-Einwilligung und Besuchsanalyse sind vollständig freiwillig.',
          },
        ],
      },
    ],
    cookiesTitle: 'Hinweise zu Cookies & LocalStorage',
    cookiesIntro:
      'Diese Website verwendet den LocalStorage Ihres Browsers zur Speicherung Ihrer Einwilligungsentscheidung sowie – ausschließlich nach Zustimmung – für eine zufällige Analyse-ID. Obwohl technisch kein klassischer HTTP-Cookie, greift die Einwilligungssteuerung hierfür gleichermaßen.',
    cookiesKeys: [
      { key: 'sa-consent', text: 'Ihre gewählte Tracking-Einstellung und Version dieser Hinweise.' },
      { key: 'sa-visitor', text: 'Zufällige Besucher-ID, ausschließlich bei erteilter Analyse-Einwilligung.' },
    ],
    cookiesOutro:
      'Bei Ablehnung oder Widerruf wird die Besucher-ID gelöscht. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ im Footer ändern oder den Website-Speicher in Ihrem Browser leeren.',
    changesTitle: 'Änderung dieser Hinweise',
    changesText:
      'Der Verantwortliche kann diese Hinweise bei rechtlichen oder technischen Änderungen aktualisieren. Die jeweils aktuelle Fassung finden Sie stets auf dieser Seite.',
  },
}
