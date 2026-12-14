import type { Locale } from './config'
import type { ServiceId } from './routes'

export type Proof =
  | 'rental'
  | 'rack'
  | 'tiers'
  | 'work'
  | 'network'
  | 'cameras'
  | 'electrical'
  | 'faults'
  | 'hotel'
  | 'terep'
  | 'ongoing'

export type LocalizedService = {
  id: ServiceId
  nav: string
  title: string
  description: string
  keywords: string[]
  eyebrow: string
  h1: string
  accent: string
  lead: string
  image: {
    src: string
    alt: string
    width: number
    height: number
    caption?: { text: string; url: string }
  }
  features: { title: string; text: string }[]
  proof: Proof[]
  faq: { q: string; a: string }[]
  related: ServiceId[]
  quoteQuery?: string
}

export const SERVICES_COPY: Record<Locale, LocalizedService[]> = {
  hu: [
    {
      id: 'software',
      nav: 'Szoftverfejlesztés',
      title: 'Egyedi szoftverfejlesztés és üzleti alkalmazások | SA Software and Network Solutions',
      description:
        'Üzleti webalkalmazások, ügyfélportálok és egyedi digitális rendszerek tervezése, fejlesztése és támogatása Magyarországon és Ausztriában.',
      keywords: ['egyedi szoftverfejlesztés', 'egyedi üzleti alkalmazások', 'szoftverfejlesztés Vas vármegye'],
      eyebrow: 'Egyedi szoftverfejlesztés',
      h1: 'Üzleti folyamatokra',
      accent: 'tervezett szoftverek.',
      lead: 'Egyedi webalkalmazásokat és üzleti rendszereket tervezünk a vállalkozásod folyamataihoz. Az igényfelméréstől az éles üzemig.',
      image: {
        src: '/work/visitkoszeg-desktop.webp',
        alt: 'A visitKőszeg egyedi webalkalmazás nyitóoldala',
        width: 1440,
        height: 900,
      },
      features: [
        { title: 'Igényfelmérés', text: 'Először a folyamatot értjük meg: ki, mikor, milyen adattal dolgozik, és hol akad el.' },
        { title: 'Egyedi fejlesztés', text: 'Webes felület és háttérrendszer React, Next.js, TypeScript és Supabase alapokon.' },
        { title: 'Integrációk', text: 'Online fizetés, számlázóprogram, e-mail küldés, Apple és Google Wallet, külső API-k.' },
        { title: 'Üzemeltetés', text: 'Élesítés, hibajavítás és továbbfejlesztés. A rendszer nem marad magára átadás után.' },
      ],
      proof: ['work'],
      faq: [
        { q: 'Mennyibe kerül egy egyedi szoftver?', a: 'A terjedelemtől függ, ezért egyedi ajánlatot adunk. Egyoldalas landing page 249 900 Ft.' },
        { q: 'Kell hozzá kész specifikáció?', a: 'Nem. Elég, ha elmondod, mi a probléma és mit szeretnél elérni. A pontos terjedelmet együtt rakjuk össze.' },
      ],
      related: ['webapps', 'automation', 'network'],
    },
    {
      id: 'webapps',
      nav: 'Webalkalmazások',
      title: 'Webalkalmazás fejlesztés: foglalás, jegyeladás, rendelés | SA Software and Network Solutions',
      description:
        'Webalkalmazás fejlesztés időpontfoglalóval, online jegyeladással és QR-kódos rendeléssel. Élő referenciák: visitkoszeg.hu, kiemet.hu.',
      keywords: ['webalkalmazás fejlesztés', 'időpontfoglaló fejlesztés', 'online jegyértékesítő rendszer', 'QR kódos rendelés'],
      eyebrow: 'Webalkalmazás fejlesztés',
      h1: 'Webalkalmazások',
      accent: 'üzleti használatra.',
      lead: 'Böngészőből elérhető rendszerek foglaláshoz, jegyértékesítéshez, rendeléshez és ügyfélkiszolgáláshoz – adminisztrációval és integrációkkal.',
      image: {
        src: '/work/theticket-desktop.webp',
        alt: 'A TheTicket online jegyértékesítő rendszer nyitóoldala',
        width: 1440,
        height: 940,
        caption: { text: 'TheTicket · saját jegyrendszerünk, demó', url: 'https://theticket.hu' },
      },
      features: [
        { title: 'Időpontfoglaló', text: 'Szabad időpontok, visszaigazolás és admin naptár, a te nyitvatartásodra szabva.' },
        { title: 'Jegyértékesítés', text: 'Online vásárlás, QR-kódos jegy telefonos tárcába és beléptető szkenner a kapunál.' },
        { title: 'QR-kódos pincér', text: 'A vendég az asztalnál olvassa be a kódot, rendel, a konyha pedig látja a tételeket.' },
        { title: 'Admin felület', text: 'A tartalmat, árakat és rendeléseket te kezeled, programozói tudás nélkül.' },
      ],
      proof: ['work', 'ongoing'],
      faq: [
        { q: 'Mi a különbség egy weboldal és egy webalkalmazás között?', a: 'A weboldal tájékoztat. A webalkalmazásban a látogató csinál is valamit: foglal, vásárol, rendel, és ez adatot kezel a háttérben.' },
        { q: 'Működik telefonon?', a: 'Igen, telefonra tervezünk, és ahol van értelme, a kezdőképernyőre telepíthető formában adjuk át.' },
      ],
      related: ['software', 'automation', 'wifi'],
    },
    {
      id: 'rental',
      nav: 'Bérelhető weboldal',
      title: 'Bérelhető weboldal havidíjjal | SA Software',
      description:
        'Bérelhető, 2–3 aloldalas weboldal domainnel: 44 900 Ft belépő díj, havi 25 000 Ft, havi 1 óra karbantartás, 12 hónap hűségidő.',
      keywords: ['bérelhető weboldal', 'weboldal bérlés', 'weboldal havidíjjal', 'landing oldal bérlés'],
      eyebrow: 'Weboldal bérlés',
      h1: 'Üzleti weboldal',
      accent: 'üzemeltetési konstrukcióban.',
      lead: 'Kisvállalkozásoknak készített, saját domainen működő bemutatkozó weboldal, tárhellyel és meghatározott havi karbantartással.',
      image: {
        src: '/work/arcticclean-desktop.webp',
        alt: 'Az Arctic Clean landing oldala',
        width: 1440,
        height: 900,
        caption: { text: 'Landing oldal, amit mi építettünk: arcticclean.hu', url: 'https://arcticclean.hu' },
      },
      features: [
        { title: 'Domain is jár', text: 'A domaint mi regisztráljuk, a bérlet része, nem fizetsz érte külön.' },
        { title: '2–3 aloldal', text: 'A lényeg a nyitóoldalon, mellette a fontos aloldalak.' },
        { title: 'Sima statikus oldal', text: 'Gyors bemutatkozó oldal. Adatbázis, időpontfoglaló és hasonló funkció nincs benne.' },
        { title: 'Karbantartás', text: 'Havonta 1 óra karbantartás a havidíj része.' },
      ],
      proof: ['rental'],
      faq: [
        { q: 'Kié a weboldal és a domain?', a: 'Mindkettő a mi tulajdonunk, te a használatukat bérled.' },
        { q: 'Mennyi időre kell vállalnom?', a: 'Legalább 12 hónapra, ez a hűségidő.' },
        { q: 'Mi fér bele a havidíjba?', a: 'A weboldal használata, a domain, a tárhely és havi 1 óra karbantartás.' },
        { q: 'Mennyibe kerül, ha módosítani vagy bővíteni szeretnék?', a: 'A fejlesztés és az átalakítás óradíjas: 17 000 Ft minden megkezdett órára.' },
        { q: 'Lehet rajta időpontfoglaló vagy webshop?', a: 'A bérelt oldal statikus, ezek nincsenek benne. Egyedi ajánlattal külön megépítjük.' },
        { q: 'És ha saját tulajdonú oldalt szeretnék?', a: 'Akkor az egyedi tervezésű, egyoldalas landing page 249 900 Ft.' },
      ],
      related: ['webapps', 'software', 'automation'],
      quoteQuery: '?tema=berles',
    },
    {
      id: 'network',
      nav: 'Hálózat',
      title: 'Hálózatépítés és hálózati hibakeresés Vas vármegyében | SA Software and Network Solutions',
      description:
        'Hálózatépítés, IT infrastruktúra tervezés, strukturált kábelezés, rack rendszerek és hibakeresés. Szombathely, Vas vármegye és Ausztria.',
      keywords: ['hálózatépítés', 'IT infrastruktúra tervezés', 'hálózati rendszerek telepítése', 'hálózatépítés Vas vármegye'],
      eyebrow: 'Hálózati infrastruktúra',
      h1: 'Tervezett hálózati',
      accent: 'infrastruktúra.',
      lead: 'Vállalati és intézményi hálózatok felmérése, tervezése, kiépítése és hibakeresése. Dokumentált, bővíthető műszaki megoldások.',
      image: {
        src: '/terep/zarlat.webp',
        alt: 'Cat6 csatlakozó hibakeresés közben',
        width: 923,
        height: 692,
      },
      features: [
        { title: 'Tervezés', text: 'Végpontok, nyomvonalak és eszközök átgondolva, még a fúrás előtt.' },
        { title: 'Strukturált kábelezés', text: 'Cat6 és Cat6A végpontok, patch panel, rendezett és feliratozott rack.' },
        { title: 'Hibakeresés', text: 'Zárlat, oxidáció, szakadás, rossz toldás: a tünet mögötti okot keressük meg.' },
        { title: 'Rendbetétel', text: 'Átvehetetlen, összetákolt kábelezés cseréje és dokumentált átadása.' },
      ],
      proof: ['tiers', 'rack', 'faults', 'terep'],
      faq: [
        { q: 'Meglévő hálózattal is foglalkoztok?', a: 'Igen. Sok munka éppen azzal kezdődik, hogy valami „néha nem megy”, és meg kell találni, miért.' },
        { q: 'Hogyan kapok árat?', a: 'Felmérés alapján. A helyszín, a végpontok száma és a meglévő állapot határozza meg.' },
      ],
      related: ['wifi', 'cameras', 'software'],
    },
    {
      id: 'wifi',
      nav: 'Wi-Fi',
      title: 'Vállalati Wi-Fi rendszerek szállásoknak, irodáknak, otthonra | SA Software and Network Solutions',
      description:
        'Vállalati Wi-Fi rendszerek kiépítése központi kezeléssel, TP-Link Omada és UniFi hozzáférési pontokkal. Jelerősítő-káosz helyett egy hálózat.',
      keywords: ['vállalati Wi-Fi rendszerek', 'Wi-Fi kiépítés Szombathely', 'TP-Link Omada', 'szállodai Wi-Fi'],
      eyebrow: 'Wi-Fi rendszerek',
      h1: 'Vállalati Wi-Fi',
      accent: 'tervezéstől az üzemeltetésig.',
      lead: 'Helyszíni felmérésre és kapacitásigényre épülő vezeték nélküli hálózatok, központi menedzsmenttel, vendéghálózattal és megfelelő kábeles háttérrel.',
      image: {
        src: '/terep/checkin.webp',
        alt: 'Hálózatra kötött self check-in terminálok szállodában',
        width: 1280,
        height: 520,
      },
      features: [
        { title: 'Felmérés', text: 'Falak, szintek, eszközszám: ebből derül ki, hány pont kell és hová.' },
        { title: 'Központi kezelés', text: 'TP-Link Omada vagy UniFi rendszer egy felületen, egységes beállításokkal.' },
        { title: 'Vendéghálózat', text: 'A vendégek forgalma elkülönítve a saját eszközeidtől.' },
        { title: 'Kábeles alapok', text: 'A jó Wi-Fi a jó kábelezésnél kezdődik, ezért azt is rendbe tesszük.' },
      ],
      proof: ['tiers', 'network', 'faults'],
      faq: [
        { q: 'Miért nem elég egy jelerősítő?', a: 'A jelerősítő a gyenge jelet ismétli, gyakran külön hálózatnéven. Több egymás után kiszámíthatatlan, nehezen hibakereshető hálózatot ad.' },
        { q: 'Felhasználhatók a meglévő eszközök?', a: 'Felméréskor megnézzük. Ami megbízható és beilleszthető, maradhat.' },
      ],
      related: ['network', 'cameras', 'webapps'],
    },
    {
      id: 'cameras',
      nav: 'Kamerarendszerek',
      title: 'IP kamerarendszerek kiépítése, cseréje és hibakeresése | SA Software and Network Solutions',
      description:
        'IP kamerarendszerek hálózati kiépítése, analóg rendszerek bontása és hibakeresés. Terepmunka szállodai környezetben.',
      keywords: ['IP kamerarendszerek', 'kamerarendszer kiépítés', 'kamerarendszer hibakeresés', 'analóg kamerarendszer csere'],
      eyebrow: 'IP kamerarendszerek',
      h1: 'IP videómegfigyelés',
      accent: 'hálózati alapokon.',
      lead: 'IP-kamerarendszerek hálózati tervezése, kábelezése, telepítése és meglévő rendszerek hibakeresése, dokumentált kivitelezéssel.',
      image: {
        src: '/terep/kamera-kiepites.webp',
        alt: 'Dómkamera szerelése alagsorban',
        width: 1545,
        height: 869,
      },
      features: [
        { title: 'IP kiépítés', text: 'Hálózati kamerák kábelezése és beüzemelése, a rögzítéssel együtt tervezve.' },
        { title: 'Analóg bontás', text: 'Elavult rendszer leszerelése és helyének előkészítése az újnak.' },
        { title: 'Hibakeresés', text: 'Oxidált kültéri csatlakozó, sérült kábel, hálózati gond: megkeressük.' },
        { title: 'Kültéri védelem', text: 'A szabadtéri csatlakozásokat védeni kell, különben rövid idő alatt tönkremennek.' },
      ],
      proof: ['cameras', 'faults'],
      faq: [
        { q: 'Miért áll le egy kültéri kamera egy év után?', a: 'Gyakori ok a védelem nélküli csatlakozó oxidációja. A lenti fotón látható aljzat pontosan így járt.' },
      ],
      related: ['network', 'wifi', 'automation'],
    },
    {
      id: 'electrical',
      nav: 'Villanyszerelés',
      title: 'Villanyszerelés és egyedi LED világítás | SA Software and Network Solutions',
      description:
        'Erősáramú villanyszerelés, elosztószekrények, hibakeresés és egyedi bútor- vagy üzlethelyiség-LED világítás tervezése és kivitelezése Vas vármegyében.',
      keywords: [
        'villanyszerelés Vas vármegye',
        'villanyszerelés Kőszeg',
        'villanyszerelés Szombathely',
        'egyedi LED világítás',
        'bútorvilágítás',
      ],
      eyebrow: 'Villanyszerelés & Világítás',
      h1: 'Tiszta erősáram,',
      accent: 'precíz kivitelezéssel.',
      lead: 'Erősáramú szerelés, elosztók, hibakeresés és egyedi építészeti vagy bútor-LED világítás – amikor a villanyszerelés és a gyengeáram ugyanattól a csapattól, összehangolva készül.',
      image: {
        src: '/terep/vilagitas-ter.webp',
        alt: 'Egyedi melegfényű LED-polcvilágítás egy kőszegi borkereskedésben',
        width: 1024,
        height: 576,
      },
      features: [
        {
          title: 'Egyedi LED- és bútorvilágítás',
          text: 'Süllyesztett alumínium profilok, vakításmentes meleg vagy szabályozható fény üzletekbe, polcrendszerekbe és otthonokba.',
        },
        {
          title: 'Erősáramú hálózat és elosztók',
          text: 'Új áramkörök, szerelvényezés, kismegszakító-táblák, ÁVK (Fi-relé) és túlfeszültség-védelem szakszerű kiépítése.',
        },
        {
          title: 'Hibakeresés és javítás',
          text: 'Leverő biztosíték, melegedő kötések, régi vagy rosszul átlátható hálózatok műszeres felderítése és rendbetétele.',
        },
        {
          title: 'Erős- és gyengeáram egyben',
          text: 'A tápellátás, az UTP/optikai hálózat, a Wi-Fi és a kamerák nyomvonalai már a tervezésnél együtt futnak.',
        },
      ],
      proof: ['electrical'],
      faq: [
        {
          q: 'Miért előnyös, ha ugyanaz végzi a villanyszerelést és a hálózatépítést?',
          a: 'Nincs egymásra mutogatás az alvállalkozók között: a konnektorok, tápegységek, rack szekrény és gyengeáramú kábelek pontosan oda és úgy kerülnek, ahogy az egész rendszer igényli.',
        },
        {
          q: 'Üzlethelyiségek és bemutatótermek világítását is vállaljátok?',
          a: 'Igen. A fenti kőszegi borkereskedés teljes polcvilágítása is így készült: pontos fényelosztással, rejtett tápegységekkel és letisztult kapcsolással.',
        },
      ],
      related: ['network', 'wifi', 'cameras'],
    },
    {
      id: 'automation',
      nav: 'Automatizálás',
      title: 'Üzleti folyamatok automatizálása egyedi szoftverrel | SA Software and Network Solutions',
      description:
        'Üzleti folyamatok automatizálása: számlázás, jegyküldés, értesítések, beléptetés, self check-in. Egyedi megoldások Magyarországon és Ausztriában.',
      keywords: ['üzleti folyamatok automatizálása', 'számlázási integráció', 'self check-in rendszer', 'üzleti automatizálás'],
      eyebrow: 'Üzleti automatizálás',
      h1: 'Üzleti automatizálás',
      accent: 'rendszerek között.',
      lead: 'Ismétlődő üzleti feladatok automatizálása API-integrációkkal, értesítésekkel, fizetési és számlázási kapcsolatokkal, valamint önkiszolgáló felületekkel.',
      image: {
        src: '/work/kiosk.webp',
        alt: 'Kioszk üzemmód álló érintőkijelzőn',
        width: 1080,
        height: 1920,
      },
      features: [
        { title: 'Számlázás', text: 'Fizetés után automatikusan elkészülő számla, számlázóprogramhoz kötve.' },
        { title: 'Kiküldés és értesítés', text: 'Visszaigazoló e-mail, csatolt jegy, push értesítés a megfelelő pillanatban.' },
        { title: 'Beléptetés', text: 'QR-kód beolvasása a kapunál, azonnali érvényes vagy érvénytelen visszajelzés.' },
        { title: 'Önkiszolgálás', text: 'Kioszk és self check-in pult, hogy a vendég várakozás nélkül intézze, amit tud.' },
      ],
      proof: ['hotel', 'ongoing'],
      faq: [
        { q: 'Honnan tudom, mit érdemes automatizálni?', a: 'Írd össze, mit csinálsz hetente többsör ugyanúgy. Ezek közül azzal kezdünk, amelyik a legtöbb időt viszi vagy a legtöbb hibát okozza.' },
      ],
      related: ['software', 'webapps', 'network'],
    },
    {
      id: 'about',
      nav: 'Rólunk',
      title: 'Rólunk | SA Software',
      description:
        'Az SA Software háttere: Commodore és BASIC, PC Guru-cikkek, szoftverfordítás, hálózat- és kameraépítés, ma egyedi webalkalmazások.',
      keywords: ['informatikai szolgáltatások', 'IT szolgáltatások Szombathely', 'IT megoldások Nyugat-Magyarország'],
      eyebrow: 'Rólunk',
      h1: 'SA Software and',
      accent: 'Network Solutions.',
      lead: 'Szoftverfejlesztés, hálózati infrastruktúra és rendszerintegráció egy szakmai partnerrel. Közvetlen tervezés, kivitelezés és támogatás.',
      image: {
        src: '/terep/kamera-bontas.webp',
        alt: 'Terepmunka egy szálloda épületénél',
        width: 1545,
        height: 869,
      },
      features: [
        { title: 'Egy felelős', text: 'A szoftver, a hálózat és az eszközök ugyanannál a partnernél vannak.' },
        { title: 'Helyben és távolról', text: 'Szombathely, Kőszeg és Ausztria környékén a helyszínen is dolgozunk, szoftvert bárhonnan vállalunk.' },
        { title: 'Terepismeret', text: 'Hibakeresés és kiépítés szállodai környezetben is, a racktől a check-in pultig.' },
        { title: 'Közvetlen egyeztetés', text: 'Nincs közvetítő réteg: közvetlenül azzal beszélsz, aki megtervezi és kivitelezi a rendszert.' },
      ],
      proof: ['work', 'terep'],
      faq: [],
      related: ['software', 'network', 'automation'],
    },
  ],
  en: [
    {
      id: 'software',
      nav: 'Software',
      title: 'Bespoke Software Development & Business Applications | SA Software',
      description:
        'Custom business web applications, client portals, and tailored digital systems designed, built, and supported across Hungary and Austria.',
      keywords: ['bespoke software development', 'custom business applications', 'web engineering'],
      eyebrow: 'Bespoke Software Engineering',
      h1: 'Software built around',
      accent: 'your business workflow.',
      lead: 'We design and engineer custom web applications and internal tools mapped directly to how your business operates—from discovery to production support.',
      image: {
        src: '/work/visitkoszeg-desktop.webp',
        alt: 'VisitKőszeg custom web application interface',
        width: 1440,
        height: 900,
      },
      features: [
        { title: 'Discovery', text: 'We map your real process first: who works with which data, when, and where bottlenecks happen.' },
        { title: 'Custom Engineering', text: 'Clean web interfaces and reliable backends built with React, Next.js, TypeScript, and Supabase.' },
        { title: 'Integrations', text: 'Online payments, invoicing providers, automated emails, Apple & Google Wallet, and external APIs.' },
        { title: 'Long-term Support', text: 'Launch, monitoring, fixes, and ongoing iteration. We stay accountable after handover.' },
      ],
      proof: ['work'],
      faq: [
        { q: 'How much does bespoke software cost?', a: 'It depends on scope, so we prepare an itemized proposal. A custom single-page landing site is 249,900 HUF.' },
        { q: 'Do I need a finished specification first?', a: 'No. Simply explain the problem and desired outcome—we structure the technical scope together.' },
      ],
      related: ['webapps', 'automation', 'network'],
    },
    {
      id: 'webapps',
      nav: 'Web Apps',
      title: 'Web Application Development: Booking, Ticketing, Ordering | SA Software',
      description:
        'Custom web applications featuring appointment booking, online ticketing, and QR-based ordering. Live references: visitkoszeg.hu, kiemet.hu.',
      keywords: ['web application development', 'booking system', 'online ticketing software', 'QR ordering'],
      eyebrow: 'Web Application Development',
      h1: 'Web applications',
      accent: 'for real operations.',
      lead: 'Browser-based systems for reservations, ticket sales, table ordering, and customer portals—complete with admin dashboards and integrations.',
      image: {
        src: '/work/theticket-desktop.webp',
        alt: 'TheTicket online ticketing platform',
        width: 1440,
        height: 940,
        caption: { text: 'TheTicket · proprietary ticketing demo', url: 'https://theticket.hu' },
      },
      features: [
        { title: 'Appointment Booking', text: 'Live availability, instant confirmations, and an admin calendar tailored to your schedule.' },
        { title: 'Ticketing & Entry', text: 'Online checkout, QR tickets for phone wallets, and reliable gate scanning.' },
        { title: 'QR Table Ordering', text: 'Guests scan at the table and order directly while staff and kitchen receive live updates.' },
        { title: 'Admin Control', text: 'Manage pricing, content, and orders yourself with zero coding required.' },
      ],
      proof: ['work', 'ongoing'],
      faq: [
        { q: 'What separates a website from a web application?', a: 'A website informs. A web application lets visitors book, pay, order, and manage live backend data.' },
        { q: 'Does it work seamlessly on mobile?', a: 'Yes—designed mobile-first and installable onto the home screen as a PWA where helpful.' },
      ],
      related: ['software', 'automation', 'wifi'],
    },
    {
      id: 'rental',
      nav: 'Website Rental',
      title: 'Managed Business Website Rental | SA Software',
      description:
        'Managed 2–3 page business website with domain, hosting, and monthly maintenance: 44,900 HUF setup, 25,000 HUF/month, 12-month minimum.',
      keywords: ['website rental', 'managed business website', 'monthly website plan'],
      eyebrow: 'Managed Website Rental',
      h1: 'Business website',
      accent: 'as a managed service.',
      lead: 'A fast, custom-domain showcase website built for small businesses—including hosting and predictable monthly maintenance.',
      image: {
        src: '/work/arcticclean-desktop.webp',
        alt: 'Arctic Clean landing page',
        width: 1440,
        height: 900,
        caption: { text: 'Built by us: arcticclean.hu', url: 'https://arcticclean.hu' },
      },
      features: [
        { title: 'Domain Included', text: 'We handle domain registration and renewal as part of the plan.' },
        { title: '2–3 Focused Pages', text: 'Everything essential on the homepage, supported by key subpages.' },
        { title: 'Fast Static Architecture', text: 'Instant load times for company presentation without unnecessary backend overhead.' },
        { title: 'Monthly Care', text: 'One hour of maintenance updates included every month.' },
      ],
      proof: ['rental'],
      faq: [
        { q: 'Who owns the codebase and domain?', a: 'Both remain our property while you lease full operational usage.' },
        { q: 'What is the minimum term?', a: '12 months minimum commitment.' },
        { q: 'What does the monthly fee cover?', a: 'Website usage, domain, hosting, and 1 hour of monthly maintenance.' },
        { q: 'What do custom changes or expansions cost?', a: 'Additional development is billed at 17,000 HUF per started hour.' },
        { q: 'Can it include a booking engine or webshop?', a: 'The rental plan covers static sites; interactive modules are quoted separately.' },
        { q: 'What if I prefer full ownership?', a: 'A bespoke owned one-page landing site is available for 249,900 HUF.' },
      ],
      related: ['webapps', 'software', 'automation'],
      quoteQuery: '?topic=rental',
    },
    {
      id: 'network',
      nav: 'Networks',
      title: 'Network Engineering & Troubleshooting | SA Software and Network Solutions',
      description:
        'Enterprise network architecture, structured Cat6/Cat7 cabling, rack remediation, and root-cause fault finding in Hungary and Austria.',
      keywords: ['network engineering', 'IT infrastructure design', 'structured cabling', 'rack remediation'],
      eyebrow: 'Network Infrastructure',
      h1: 'Engineered network',
      accent: 'infrastructure.',
      lead: 'Site surveys, structured cabling, rack reorganization, and deep fault diagnostics for businesses and hospitality venues—documented for long-term growth.',
      image: {
        src: '/terep/zarlat.webp',
        alt: 'Cat6 termination under fault investigation',
        width: 923,
        height: 692,
      },
      features: [
        { title: 'Architecture', text: 'Endpoints, cable routes, and hardware planned cleanly before a single hole is drilled.' },
        { title: 'Structured Cabling', text: 'Cat6/Cat6A drops, patch panels, and neatly labeled network cabinets.' },
        { title: 'Root-Cause Diagnostics', text: 'Shorts, oxidation, broken pairs, bad splices—we find the real physical cause behind dropouts.' },
        { title: 'Rack Remediation', text: 'Replacing tangled makeshift cabling with clean, maintainable, documented racks.' },
      ],
      proof: ['tiers', 'rack', 'faults', 'terep'],
      faq: [
        { q: 'Do you work on existing networks?', a: 'Yes. Many engagements start when something “randomly drops” and we track down why.' },
        { q: 'How is pricing determined?', a: 'After a site review based on endpoint count, cable runs, and existing condition.' },
      ],
      related: ['wifi', 'cameras', 'software'],
    },
    {
      id: 'wifi',
      nav: 'Wi-Fi',
      title: 'Enterprise Wi-Fi Systems for Hotels, Offices & Homes | SA Software',
      description:
        'Commercial Wi-Fi design and deployment with central management using TP-Link Omada, UniFi, HPE Aruba, and Cisco Meraki.',
      keywords: ['enterprise Wi-Fi', 'hotel Wi-Fi deployment', 'TP-Link Omada', 'UniFi'],
      eyebrow: 'Enterprise Wi-Fi Systems',
      h1: 'Commercial Wi-Fi',
      accent: 'from survey to uptime.',
      lead: 'Wireless networks engineered from wall structure and client density—featuring centralized controllers, isolated guest VLANs, and rock-solid wired uplinks.',
      image: {
        src: '/terep/checkin.webp',
        alt: 'Networked hotel self check-in terminals',
        width: 1280,
        height: 520,
      },
      features: [
        { title: 'Site Survey', text: 'Walls, floors, and concurrent devices determine exact access point count and placement.' },
        { title: 'Central Control', text: 'TP-Link Omada, UniFi, or Meraki managed uniformly from one dashboard.' },
        { title: 'Guest Isolation', text: 'Separate VLANs keep guest traffic strictly isolated from internal business hardware.' },
        { title: 'Wired Backbone', text: 'Great Wi-Fi depends on proper cabling, so we verify and fix the physical layer too.' },
      ],
      proof: ['tiers', 'network', 'faults'],
      faq: [
        { q: 'Why aren’t plug-in range extenders enough?', a: 'Repeaters amplify already-weak signals and often spawn separate SSIDs, creating erratic drops and slowdowns.' },
        { q: 'Can existing hardware be reused?', a: 'We inspect what you have on site—reliable gear stays, bottlenecks are replaced.' },
      ],
      related: ['network', 'cameras', 'webapps'],
    },
    {
      id: 'cameras',
      nav: 'Cameras',
      title: 'IP Camera Systems: Deployment, Upgrades & Diagnostics | SA Software',
      description:
        'Network-based IP surveillance design, cabling, legacy analog decommissioning, and outdoor fault diagnostics.',
      keywords: ['IP camera systems', 'surveillance cabling', 'camera troubleshooting'],
      eyebrow: 'IP Video Surveillance',
      h1: 'IP surveillance',
      accent: 'built on solid networks.',
      lead: 'Network planning, PoE cabling, commissioning, legacy analog removal, and troubleshooting for commercial and hospitality properties.',
      image: {
        src: '/terep/kamera-kiepites.webp',
        alt: 'Dome IP camera mounted in a hotel basement',
        width: 1545,
        height: 869,
      },
      features: [
        { title: 'IP Deployment', text: 'PoE camera cabling and NVR provisioning planned as one cohesive system.' },
        { title: 'Analog Decommissioning', text: 'Safe removal of obsolete analog cabling and clean preparation for IP hardware.' },
        { title: 'Fault Finding', text: 'Corroded outdoor sockets, damaged runs, or PoE issues diagnosed quickly.' },
        { title: 'Weatherproofing', text: 'Outdoor terminations properly sealed so moisture cannot destroy connections.' },
      ],
      proof: ['cameras', 'faults'],
      faq: [
        { q: 'Why does an outdoor camera fail after a single winter?', a: 'Unsealed outdoor RJ45 connections oxidize rapidly—as shown in the real field case below.' },
      ],
      related: ['network', 'wifi', 'automation'],
    },
    {
      id: 'electrical',
      nav: 'Electrical',
      title: 'Electrical Engineering & Custom LED Lighting | SA Software and Network Solutions',
      description:
        'Commercial and residential electrical installations, distribution boards, fault diagnostics, and custom architectural LED lighting in Hungary and Austria.',
      keywords: [
        'electrical engineering',
        'custom LED lighting',
        'retail shelf lighting',
        'distribution board upgrade',
      ],
      eyebrow: 'Electrical & Lighting',
      h1: 'Clean power,',
      accent: 'precision execution.',
      lead: 'Electrical wiring, distribution boards, fault finding, and bespoke architectural or retail LED lighting—coordinated seamlessly alongside your network and low-voltage systems.',
      image: {
        src: '/terep/vilagitas-ter.webp',
        alt: 'Bespoke warm LED shelf lighting inside a Kőszeg wine shop',
        width: 1024,
        height: 576,
      },
      features: [
        {
          title: 'Architectural & Display LED',
          text: 'Flush-recessed aluminum profiles and glare-free warm illumination engineered for retail displays, hospitality, and modern interiors.',
        },
        {
          title: 'Power Circuits & Panels',
          text: 'Dedicated circuits, outlets, distribution board upgrades, RCD protection, and surge suppression built to code.',
        },
        {
          title: 'Fault Diagnostics',
          text: 'Tracking down tripping breakers, overheating junctions, and undocumented legacy wiring with clean remediation.',
        },
        {
          title: 'Power + Low Voltage Unified',
          text: 'Mains power, Cat6/Cat7 cabling, Wi-Fi access points, and IP cameras planned and routed together without contractor friction.',
        },
      ],
      proof: ['electrical'],
      faq: [
        {
          q: 'Why combine electrical and network engineering under one partner?',
          a: 'Power outlets, LED drivers, PoE racks, and data drops belong in one coordinated blueprint—no finger-pointing between separate trades.',
        },
        {
          q: 'Do you build custom LED lighting for shops and showrooms?',
          a: 'Yes. The Kőszeg wine shop below is a complete custom build with concealed power routing, even light distribution, and unified switching.',
        },
      ],
      related: ['network', 'wifi', 'cameras'],
    },
    {
      id: 'automation',
      nav: 'Automation',
      title: 'Business Process Automation & System Integration | SA Software',
      description:
        'Automated invoicing, QR ticket delivery, notifications, access control, and self check-in kiosks integrated via APIs.',
      keywords: ['business process automation', 'API integration', 'self check-in kiosk', 'automated invoicing'],
      eyebrow: 'Business Automation',
      h1: 'Process automation',
      accent: 'across your systems.',
      lead: 'Eliminate repetitive manual tasks with custom API integrations, payment-to-invoice pipelines, QR gate entry, and self-service kiosks.',
      image: {
        src: '/work/kiosk.webp',
        alt: 'Portrait touchscreen kiosk mode',
        width: 1080,
        height: 1920,
      },
      features: [
        { title: 'Automated Invoicing', text: 'Invoices generated and dispatched automatically the moment a payment clears.' },
        { title: 'Alerts & Delivery', text: 'Transactional emails, attached QR passes, and push notifications right on cue.' },
        { title: 'Gate Control', text: 'Instant QR validation at the entrance with clear valid/invalid feedback.' },
        { title: 'Self-Service Kiosks', text: 'Touchscreen info and self check-in terminals that eliminate front-desk queues.' },
      ],
      proof: ['hotel', 'ongoing'],
      faq: [
        { q: 'How do I identify what to automate first?', a: 'List tasks your team repeats every week. We tackle whichever costs the most time or causes the most manual errors.' },
      ],
      related: ['software', 'webapps', 'network'],
    },
    {
      id: 'about',
      nav: 'About',
      title: 'About Us | SA Software and Network Solutions',
      description:
        'The story behind SA Software: from Commodore BASIC and hotel networks across Europe to custom full-stack web applications.',
      keywords: ['SA Software', 'IT partner Hungary Austria', 'software and network engineering'],
      eyebrow: 'About Us',
      h1: 'SA Software and',
      accent: 'Network Solutions.',
      lead: 'Software engineering, network infrastructure, and system integration under one accountable partner.',
      image: {
        src: '/terep/kamera-bontas.webp',
        alt: 'On-site field work at a hotel property',
        width: 1545,
        height: 869,
      },
      features: [
        { title: 'Single Point of Ownership', text: 'Software, network, and physical hardware engineered by one partner.' },
        { title: 'On-Site & Remote', text: 'On-site infrastructure across Western Hungary and Austria; software delivered anywhere.' },
        { title: 'Real Field Experience', text: 'Hands-on troubleshooting in live hospitality environments from server rack to reception.' },
        { title: 'Direct Collaboration', text: 'No layers of account managers—you talk directly to the engineer designing and building your system.' },
      ],
      proof: ['work', 'terep'],
      faq: [],
      related: ['software', 'network', 'automation'],
    },
  ],
  de: [
    {
      id: 'software',
      nav: 'Software',
      title: 'Individuelle Softwareentwicklung & Business-Apps | SA Software',
      description:
        'Maßgeschneiderte Webanwendungen, Kundenportale und digitale Geschäftssysteme – Planung, Entwicklung und Support in Österreich und Ungarn.',
      keywords: ['individuelle Softwareentwicklung', 'Business Webanwendungen', 'Softwarepartner Österreich Ungarn'],
      eyebrow: 'Individuelle Softwareentwicklung',
      h1: 'Software, gebaut für',
      accent: 'Ihre Abläufe.',
      lead: 'Wir planen und entwickeln individuelle Webanwendungen und interne Systeme exakt entlang Ihrer Geschäftsprozesse – von der Analyse bis zum Live-Betrieb.',
      image: {
        src: '/work/visitkoszeg-desktop.webp',
        alt: 'Oberfläche der individuellen Webanwendung VisitKőszeg',
        width: 1440,
        height: 900,
      },
      features: [
        { title: 'Anforderungsanalyse', text: 'Zuerst verstehen wir den Ablauf: Wer arbeitet wann mit welchen Daten – und wo hakt es?' },
        { title: 'Maßentwicklung', text: 'Moderne Oberflächen und stabile Backends auf Basis von React, Next.js, TypeScript und Supabase.' },
        { title: 'Schnittstellen', text: 'Online-Zahlung, Rechnungsprogramme, E-Mail-Versand, Apple & Google Wallet sowie externe APIs.' },
        { title: 'Betrieb & Betreuung', text: 'Go-live, Wartung und Weiterentwicklung – wir lassen Ihr System nach dem Start nicht allein.' },
      ],
      proof: ['work'],
      faq: [
        { q: 'Was kostet eine individuelle Software?', a: 'Der Preis richtet sich nach dem Umfang – Sie erhalten ein klares Einzelangebot. Eine individuelle Landingpage kostet 249.900 HUF.' },
        { q: 'Brauche ich ein fertiges Lastenheft?', a: 'Nein. Schildern Sie einfach das Problem und Ihr Ziel – den technischen Umfang erarbeiten wir gemeinsam.' },
      ],
      related: ['webapps', 'automation', 'network'],
    },
    {
      id: 'webapps',
      nav: 'Web-Apps',
      title: 'Webanwendungen: Buchung, Ticketing, Bestellung | SA Software',
      description:
        'Maßgeschneiderte Webanwendungen mit Terminbuchung, Online-Ticketverkauf und QR-Bestellsystem. Live-Referenzen: visitkoszeg.hu, kiemet.hu.',
      keywords: ['Webanwendung Entwicklung', 'Buchungssystem', 'Online Ticketsystem', 'QR Bestellung'],
      eyebrow: 'Webanwendungen',
      h1: 'Webanwendungen',
      accent: 'für den Praxiseinsatz.',
      lead: 'Browserbasierte Systeme für Terminbuchung, Ticketverkauf, Bestellungen und Kundenservice – inklusive Adminbereich und Schnittstellen.',
      image: {
        src: '/work/theticket-desktop.webp',
        alt: 'Startseite des Online-Ticketsystems TheTicket',
        width: 1440,
        height: 940,
        caption: { text: 'TheTicket · eigenes Ticketsystem, Demo', url: 'https://theticket.hu' },
      },
      features: [
        { title: 'Terminbuchung', text: 'Freie Zeitfenster, automatische Bestätigung und Admin-Kalender passend zu Ihren Öffnungszeiten.' },
        { title: 'Ticketverkauf', text: 'Online-Checkout, QR-Ticket für die Handy-Wallet und Einlass-Scanner am Eingang.' },
        { title: 'QR-Kellner', text: 'Gäste scannen am Tisch den QR-Code und bestellen direkt – Service und Küche sehen alles live.' },
        { title: 'Admin-Oberfläche', text: 'Inhalte, Preise und Bestellungen pflegen Sie selbst – ganz ohne Programmierkenntnisse.' },
      ],
      proof: ['work', 'ongoing'],
      faq: [
        { q: 'Was unterscheidet eine Website von einer Webanwendung?', a: 'Eine Website informiert. In einer Webanwendung handeln Besucher aktiv: Sie buchen, kaufen oder bestellen mit echter Datenverarbeitung im Hintergrund.' },
        { q: 'Funktioniert alles optimal am Smartphone?', a: 'Ja, wir entwickeln Mobile-First und bei Bedarf als installierbare Web-App (PWA).' },
      ],
      related: ['software', 'automation', 'wifi'],
    },
    {
      id: 'rental',
      nav: 'Website-Miete',
      title: 'Website zur Miete zum monatlichen Fixpreis | SA Software',
      description:
        'Miet-Website mit 2–3 Unterseiten inklusive Domain & Hosting: 44.900 HUF Startgebühr, 25.000 HUF/Monat, 1 Stunde Wartung monatlich.',
      keywords: ['Website mieten', 'Business Website Monatspauschale', 'betreute Website'],
      eyebrow: 'Website-Miete',
      h1: 'Unternehmens-Website',
      accent: 'im Betreiber-Modell.',
      lead: 'Professionelle Firmenwebsite auf eigener Domain für kleine Unternehmen – inklusive Hosting und planbarer monatlicher Wartung.',
      image: {
        src: '/work/arcticclean-desktop.webp',
        alt: 'Landingpage von Arctic Clean',
        width: 1440,
        height: 900,
        caption: { text: 'Von uns umgesetzt: arcticclean.hu', url: 'https://arcticclean.hu' },
      },
      features: [
        { title: 'Domain inklusive', text: 'Wir registrieren und verwalten die Domain als festen Bestandteil der Miete.' },
        { title: '2–3 Unterseiten', text: 'Alles Wichtige auf der Startseite, ergänzt durch klare Unterseiten.' },
        { title: 'Schnelle statische Seite', text: 'Blitzschnelle Ladezeiten für Ihre Unternehmenspräsentation ohne unnötigen Ballast.' },
        { title: 'Wartung inklusive', text: 'Eine Stunde laufende Pflege pro Monat ist in der Pauschale enthalten.' },
      ],
      proof: ['rental'],
      faq: [
        { q: 'Wem gehören Website und Domain?', a: 'Beides bleibt in unserem Eigentum, Sie mieten die vollständige Nutzung.' },
        { q: 'Wie lange ist die Mindestlaufzeit?', a: 'Mindestens 12 Monate.' },
        { q: 'Was deckt die Monatspauschale ab?', a: 'Nutzung der Website, Domain, Hosting und 1 Stunde Wartung pro Monat.' },
        { q: 'Was kosten spätere Anpassungen?', a: 'Erweiterungen werden mit 17.000 HUF je angefangene Stunde berechnet.' },
        { q: 'Sind Buchungssystem oder Shop enthalten?', a: 'Die Miet-Website ist statisch; interaktive Funktionen bieten wir separat individuell an.' },
        { q: 'Und wenn ich volles Eigentum wünsche?', a: 'Eine individuell erstellte One-Page-Website zum Kauf kostet 249.900 HUF.' },
      ],
      related: ['webapps', 'software', 'automation'],
      quoteQuery: '?thema=miete',
    },
    {
      id: 'network',
      nav: 'Netzwerk',
      title: 'Netzwerktechnik & Fehlersuche in Österreich & Ungarn | SA Software',
      description:
        'Strukturierte Cat6/Cat7-Verkabelung, IT-Infrastrukturplanung, Rack-Sanierung und professionelle Fehlersuche für Betriebe und Hotels.',
      keywords: ['Netzwerktechnik', 'IT-Infrastruktur Planung', 'strukturierte Verkabelung', 'Rack-Sanierung'],
      eyebrow: 'Netzwerkinfrastruktur',
      h1: 'Geplante Netzwerk-',
      accent: 'infrastruktur.',
      lead: 'Bestandsaufnahme, Planung, strukturierte Verkabelung und Fehlersuche für Unternehmen und Hotels – sauber dokumentiert und zukunftssicher.',
      image: {
        src: '/terep/zarlat.webp',
        alt: 'Cat6-Stecker während der Fehlersuche',
        width: 923,
        height: 692,
      },
      features: [
        { title: 'Planung', text: 'Endpunkte, Kabelwege und Komponenten durchdacht, bevor das erste Bohrloch entsteht.' },
        { title: 'Strukturierte Verkabelung', text: 'Cat6/Cat6A-Strecken, Patchfelder und sauber beschriftete Netzwerkschränke.' },
        { title: 'Fehlersuche', text: 'Kurzschluss, Korrosion, Kabelbruch oder schlechte Spleiße – wir finden die wahre Ursache.' },
        { title: 'Sanierung', text: 'Ersetzen gewachsener Kabelknäuel durch strukturierte, dokumentierte Racks.' },
      ],
      proof: ['tiers', 'rack', 'faults', 'terep'],
      faq: [
        { q: 'Betreuen Sie auch bestehende Netzwerke?', a: 'Ja. Viele Projekte beginnen genau dann, wenn etwas „manchmal ausfällt“ und niemand weiß warum.' },
        { q: 'Wie entsteht das Angebot?', a: 'Auf Basis einer Vor-Ort-Begehung – abhängig von Portanzahl, Kabelwegen und Bestandszustand.' },
      ],
      related: ['wifi', 'cameras', 'software'],
    },
    {
      id: 'wifi',
      nav: 'WLAN',
      title: 'Enterprise-WLAN für Hotels, Büros & Wohnhäuser | SA Software',
      description:
        'Professionelle WLAN-Systeme mit zentraler Verwaltung (TP-Link Omada, UniFi, HPE Aruba, Cisco Meraki) statt Repeater-Chaos.',
      keywords: ['Enterprise WLAN', 'Hotel WLAN Ausbau', 'TP-Link Omada', 'UniFi'],
      eyebrow: 'WLAN-Systeme',
      h1: 'Professionelles WLAN',
      accent: 'von der Ausleuchtung bis zum Betrieb.',
      lead: 'Funknetze auf Basis realer Bausubstanz und Nutzerdichte – mit zentralem Management, getrennten Gastnetzen und stabiler Kabelbasis.',
      image: {
        src: '/terep/checkin.webp',
        alt: 'Vernetzte Self-Check-in-Terminals im Hotel',
        width: 1280,
        height: 520,
      },
      features: [
        { title: 'Ausleuchtung & Planung', text: 'Wände, Etagen und Gerätezahl bestimmen die exakte Anzahl und Position der Access Points.' },
        { title: 'Zentrale Verwaltung', text: 'TP-Link Omada, UniFi oder Meraki über eine einheitliche Oberfläche gesteuert.' },
        { title: 'Gäste-VLAN', text: 'Der Datenverkehr von Gästen bleibt strikt vom internen Firmennetz getrennt.' },
        { title: 'Kabelbasis', text: 'Gutes WLAN beginnt bei sauberer Verkabelung – deshalb prüfen und ordnen wir auch diese.' },
      ],
      proof: ['tiers', 'network', 'faults'],
      faq: [
        { q: 'Warum reicht kein einfacher WLAN-Repeater?', a: 'Ein Repeater verstärkt ein bereits schwaches Signal, erzeugt oft eigene Netznamen und führt zu Abbrüchen.' },
        { q: 'Können vorhandene Geräte weiter genutzt werden?', a: 'Bei der Begehung prüfen wir den Bestand: Zuverlässige Hardware bleibt, Engpässe ersetzen wir gezielt.' },
      ],
      related: ['network', 'cameras', 'webapps'],
    },
    {
      id: 'cameras',
      nav: 'Kameras',
      title: 'IP-Kamerasysteme: Installation, Austausch & Fehlersuche | SA Software',
      description:
        'Netzwerkbasierte IP-Videoüberwachung, Rückbau alter Analogtechnik und Fehlersuche bei Außenkameras.',
      keywords: ['IP-Kamerasysteme', 'Videoüberwachung Netzwerk', 'Kamera Fehlersuche'],
      eyebrow: 'IP-Videosysteme',
      h1: 'IP-Videoüberwachung',
      accent: 'auf sauberer Netzwerkbasis.',
      lead: 'Netzwerkplanung, PoE-Verkabelung, Inbetriebnahme, Rückbau alter Analoganlagen und Störungsbehebung mit klarer Dokumentation.',
      image: {
        src: '/terep/kamera-kiepites.webp',
        alt: 'Montage einer IP-Dome-Kamera im Hoteluntergeschoss',
        width: 1545,
        height: 869,
      },
      features: [
        { title: 'IP-Ausbau', text: 'PoE-Verkabelung und NVR-Aufzeichnung als geschlossenes Gesamtkonzept.' },
        { title: 'Analog-Rückbau', text: 'Saubere Demontage veralteter Technik und Vorbereitung für neue IP-Kameras.' },
        { title: 'Fehlersuche', text: 'Oxidierte Außenstecker, beschädigte Leitungen oder PoE-Probleme gezielt lokalisiert.' },
        { title: 'Wetterfester Schutz', text: 'Außenverbindungen werden fachgerecht abgedichtet, damit Feuchtigkeit keine Ausfälle verursacht.' },
      ],
      proof: ['cameras', 'faults'],
      faq: [
        { q: 'Warum fällt eine Außenkamera nach einem Winter aus?', a: 'Häufige Ursache ist Korrosion an ungeschützten RJ45-Verbindungen – wie im Praxisfall unten dokumentiert.' },
      ],
      related: ['network', 'wifi', 'automation'],
    },
    {
      id: 'electrical',
      nav: 'Elektrotechnik',
      title: 'Elektrotechnik & individuelle LED-Beleuchtung | SA Software and Network Solutions',
      description:
        'Elektroinstallationen, Verteilerschränke, Fehlersuche und maßgeschneiderte Architektur- und Möbel-LED-Beleuchtung in Österreich und Ungarn.',
      keywords: [
        'Elektrotechnik',
        'LED Beleuchtung Maßanfertigung',
        'Ladenbeleuchtung',
        'Verteilerschrank',
      ],
      eyebrow: 'Elektrotechnik & Licht',
      h1: 'Saubere Starkstromtechnik,',
      accent: 'präzise umgesetzt.',
      lead: 'Elektroinstallationen, Verteilerbau, Störungsbehebung sowie maßgeschneiderte Architektur- und Möbel-LED-Beleuchtung – perfekt abgestimmt auf Netzwerk- und Schwachstromtechnik.',
      image: {
        src: '/terep/vilagitas-ter.webp',
        alt: 'Maßgefertigte warmweiße LED-Regalbeleuchtung in einer Weinhandlung in Kőszeg',
        width: 1024,
        height: 576,
      },
      features: [
        {
          title: 'Individuelle LED-Beleuchtung',
          text: 'Flächenbündig eingelassene Aluminiumprofile und blendfreies Licht für Ladenbau, Gastronomie und Wohnräume.',
        },
        {
          title: 'Leitungen & Verteilerschränke',
          text: 'Neue Stromkreise, Steckdosen, sauber aufgebaute Verteiler, FI-Schutzschalter und Überspannungsschutz.',
        },
        {
          title: 'Fehlersuche & Sanierung',
          text: 'Auslösende Sicherungen, thermische Kontaktfehler und unübersichtliche Altinstallationen gezielt lokalisieren und beheben.',
        },
        {
          title: 'Stark- & Schwachstrom aus einer Hand',
          text: 'Stromversorgung, Cat6/Cat7-Verkabelung, WLAN und IP-Kameras greifen von Anfang an sauber ineinander.',
        },
      ],
      proof: ['electrical'],
      faq: [
        {
          q: 'Welchen Vorteil bietet Elektrotechnik und Netzwerktechnik aus einer Hand?',
          a: 'Steckdosen, LED-Netzteile, Netzwerkschrank und Datenleitungen werden gemeinsam geplant – ohne Abstimmungsverluste zwischen verschiedenen Gewerken.',
        },
        {
          q: 'Übernehmen Sie auch individuelle Beleuchtung für Geschäfte?',
          a: 'Ja. Die unten gezeigte Weinhandlung in Kőszeg wurde komplett mit verdeckter Stromführung und blendfreien Regalleuchten umgesetzt.',
        },
      ],
      related: ['network', 'wifi', 'cameras'],
    },
    {
      id: 'automation',
      nav: 'Automatisierung',
      title: 'Prozessautomatisierung & Systemintegration | SA Software',
      description:
        'Automatisierte Rechnungen, QR-Ticketversand, Benachrichtigungen, Einlasskontrolle und Self-Check-in-Terminals per API.',
      keywords: ['Prozessautomatisierung', 'API Integration', 'Self-Check-in Terminal', 'automatische Rechnung'],
      eyebrow: 'Geschäftsautomatisierung',
      h1: 'Automatisierung',
      accent: 'zwischen Ihren Systemen.',
      lead: 'Wiederkehrende Routineaufgaben automatisieren – durch API-Integrationen, Zahlungs- und Rechnungsanbindung, QR-Einlass und Self-Service-Terminals.',
      image: {
        src: '/work/kiosk.webp',
        alt: 'Kiosk-Modus auf vertikalem Touchscreen',
        width: 1080,
        height: 1920,
      },
      features: [
        { title: 'Rechnungsstellung', text: 'Automatisch erstellte Rechnung direkt nach Zahlungseingang über Ihr Fakturierungssystem.' },
        { title: 'Versand & Alerts', text: 'Bestätigungs-E-Mails, angehängte QR-Tickets und Push-Meldungen exakt im richtigen Moment.' },
        { title: 'Einlasskontrolle', text: 'QR-Code-Scan am Eingang mit sofortiger gültig/ungültig-Rückmeldung.' },
        { title: 'Self-Service', text: 'Kiosk- und Self-Check-in-Terminals für schnelle Abläufe ohne Wartezeit.' },
      ],
      proof: ['hotel', 'ongoing'],
      faq: [
        { q: 'Wo fängt man mit Automatisierung am besten an?', a: 'Notieren Sie alle Aufgaben, die wöchentlich identisch wiederkehren. Wir starten dort, wo am meisten Zeit oder Fehleranfälligkeit entsteht.' },
      ],
      related: ['software', 'webapps', 'network'],
    },
    {
      id: 'about',
      nav: 'Über uns',
      title: 'Über uns | SA Software and Network Solutions',
      description:
        'Der Hintergrund von SA Software: von Commodore BASIC über europäische Hotelnetzwerke bis zu maßgeschneiderten Webanwendungen.',
      keywords: ['SA Software', 'IT-Partner Österreich Ungarn', 'Software und Netzwerk'],
      eyebrow: 'Über uns',
      h1: 'SA Software and',
      accent: 'Network Solutions.',
      lead: 'Softwareentwicklung, Netzwerkinfrastruktur und Systemintegration mit einem einzigen verantwortlichen Ansprechpartner.',
      image: {
        src: '/terep/kamera-bontas.webp',
        alt: 'Praxiseinsatz an einem Hotelgebäude',
        width: 1545,
        height: 869,
      },
      features: [
        { title: 'Ein Verantwortlicher', text: 'Software, Netzwerk und Hardware liegen in einer Hand.' },
        { title: 'Vor Ort & Remote', text: 'Infrastruktur vor Ort in Westungarn und Österreich – Software weltweit.' },
        { title: 'Praxiserfahrung', text: 'Störungsanalyse und Ausbau in laufenden Hotels vom Serverrack bis zur Rezeption.' },
        { title: 'Direkter Kontakt', text: 'Keine Vermittlungsschicht: Sie sprechen direkt mit dem Entwickler und Techniker.' },
      ],
      proof: ['work', 'terep'],
      faq: [],
      related: ['software', 'network', 'automation'],
    },
  ],
}
