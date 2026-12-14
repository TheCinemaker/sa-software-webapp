import type { Locale } from './config'
import type { ServiceId } from './routes'

export type ProjectShowcaseItem = {
  id: string
  number: string
  name: string
  type: string
  domain: string
  url: string
  description: string
  facts: string[]
  desktop: string
  mobile?: string
  kioskBadge?: string
  stat?: { value: string; label: string }
  tags: string[]
}

export type HomeDictionary = {
  meta: {
    title: string
    description: string
    keywords: string[]
  }
  hero: {
    eyebrow: string
    titleLine1: string
    titleAccent: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    indexLeft: string
    indexCenter: string
    indexRight: string
    proof: { value: string; label: string }[]
    compareCaption: string
    stamp: string
  }
  statement: {
    kicker: string
    titleLine1: string
    titleLine2: string
    titleAccent1: string
    titleAccent2: string
    lead: string
    copy: string
    cta: string
  }
  disciplines: {
    kicker: string
    title: string
    titleAccent: string
    lead: string
    items: {
      number: string
      label: string
      title: string
      copy: string
      image: string
      alt: string
      pageId: ServiceId
      link: string
      tags: string
    }[]
  }
  work: {
    kicker: string
    title: string
    titleAccent: string
    lead: string
    scrollHint: string
    openLive: string
    desktopLabel: string
    mobileLabel: string
    prevAria: string
    nextAria: string
    progressAria: string
    dotAria: (name: string) => string
    projects: ProjectShowcaseItem[]
  }
  products: {
    kicker: string
    title: string
    titleAccent: string
    lead: string
    cta: string
  }
  field: {
    kicker: string
    title: string
    titleAccent: string
    lead: string
    hint: string
    hotelLabel: string
    hotels: string[]
    cta: string
    faultsKicker: string
  }
  founder: {
    kicker: string
    role: string
    sentence: string
    cta: string
    meta: string
  }
  process: {
    kicker: string
    title: string
    titleAccent: string
    lead: string
    steps: { num: string; title: string; text: string }[]
  }
  contact: {
    kicker: string
    title: string
    titleAccent: string
    copy: string
    cta: string
    footLeft: string
    footRight: string
    imageAlt: string
  }
}

export const HOME_COPY: Record<Locale, HomeDictionary> = {
  hu: {
    meta: {
      title: 'SA Software and Network Solutions | Egyedi szoftverfejlesztés & IT infrastruktúra',
      description:
        'Egyedi webalkalmazások, vállalati hálózati infrastruktúra, villanyszerelés és rendszerintegráció. Tervezés, kivitelezés és támogatás Magyarországon és Ausztriában.',
      keywords: [
        'SA Software and Network Solutions',
        'egyedi szoftverfejlesztés',
        'webalkalmazás fejlesztés',
        'IT infrastruktúra',
        'hálózatépítés',
        'villanyszerelés',
        'egyedi LED világítás',
        'vállalati Wi-Fi',
        'rendszerintegráció',
        'üzleti automatizálás',
      ],
    },
    hero: {
      eyebrow: 'FÜGGETLEN TECHNOLÓGIAI PARTNER · MAGYARORSZÁG / AUSZTRIA',
      titleLine1: 'Szoftvert és infrastruktúrát',
      titleAccent: 'építünk, ami működik.',
      subtitle:
        'Egyedi webalkalmazások, tervezett hálózatok, villanyszerelés és összekapcsolt rendszerek. A digitális ötlettől a stabil, dokumentált üzemig.',
      primaryCta: 'Indítsunk projektet',
      secondaryCta: 'Fedezd fel',
      indexLeft: 'SA / 2026',
      indexCenter: 'SZOFTVER · HÁLÓZAT · VILLANYSZERELÉS · INTEGRÁCIÓ',
      indexRight: 'GÖRGESS TOVÁBB ↓',
      proof: [
        { value: '7', label: 'élő rendszer' },
        { value: '250 000+', label: 'megnyitás' },
        { value: '8 nyelv', label: 'RTL arab is' },
        { value: '1 munkanap', label: 'válaszidő' },
      ],
      compareCaption: 'Ugyanaz a rackszekrény előtte és utána — húzd el a csúszkát.',
      stamp: 'VALÓDI TEREPFOTÓ',
    },
    statement: {
      kicker: '01 — A TELJES KÉP',
      titleLine1: 'Nem különálló',
      titleLine2: 'megoldásokat.',
      titleAccent1: 'Összefüggő',
      titleAccent2: 'rendszereket.',
      lead: 'A jó technológia nem attól jó, hogy hangzatos. Hanem attól, hogy minden nap csendben és megbízhatóan működik.',
      copy: 'Az alkalmazás, a hálózat és a fizikai infrastruktúra ugyanannak a rendszernek a része. Mi egyben látjuk és építjük meg őket – a tervezéstől a kivitelezésen át az éles üzemig.',
      cta: 'Ismerd meg az SA-t',
    },
    disciplines: {
      kicker: '02 — SZAKTERÜLETEK',
      title: 'Négy szakterület.',
      titleAccent: 'Egy felelős partner.',
      lead: 'Önállóan is erős területek. Együtt valódi üzleti előny.',
      items: [
        {
          number: '01',
          label: 'SZOFTVERFEJLESZTÉS',
          title: 'Digitális termékek, amelyek valódi munkát végeznek.',
          copy: 'Egyedi webalkalmazások, ügyfélportálok, foglalási és jegyértékesítő rendszerek. A folyamatodból indulunk ki, nem egy kész sablonból.',
          image: '/work/visitkoszeg-desktop.webp',
          alt: 'A VisitKőszeg városi platform képernyőképe asztali nézetben',
          pageId: 'software',
          link: 'Szoftverfejlesztés',
          tags: 'NEXT.JS / REACT / TYPESCRIPT / SUPABASE',
        },
        {
          number: '02',
          label: 'HÁLÓZAT ÉS INFRASTRUKTÚRA',
          title: 'Láthatatlan alap. Stabil működés.',
          copy: 'Strukturált kábelezés, optikai kapcsolatok, switching, routing, VLAN és vállalati Wi-Fi. Megtervezve, kivitelezve, feliratozva és dokumentálva.',
          image: '/terep/rack-utana.webp',
          alt: 'Rendezett, kötegelt kábelezésű rackszekrény helyszíni fotója',
          pageId: 'network',
          link: 'Hálózati infrastruktúra',
          tags: 'LAN / WLAN / VLAN / OPTIKA / ROUTING',
        },
        {
          number: '03',
          label: 'VILLANYSZERELÉS ÉS VILÁGÍTÁS',
          title: 'Tiszta erősáram. Egyedi fénytechnika.',
          copy: 'Erősáramú szerelés, elosztók, hibakeresés és bútorba mart, vakításmentes egyedi LED-világítás – összehangolva a gyengeáramú hálózattal.',
          image: '/terep/vilagitas-ter.webp',
          alt: 'Egyedi melegfényű LED-polcvilágítás egy kőszegi borkereskedésben',
          pageId: 'electrical',
          link: 'Villanyszerelés',
          tags: 'ERŐSÁRAM / ELOSZTÓK / EGYEDI LED / HIBAKERESÉS',
        },
        {
          number: '04',
          label: 'RENDSZERINTEGRÁCIÓ',
          title: 'Amikor minden eszköz egy irányba dolgozik.',
          copy: 'Szállodai és üzleti technológia, API-összeköttetések, QR-jegyek, önkiszolgáló kioszkok és automatizálás. Kevesebb kézi munka, átláthatóbb folyamat.',
          image: '/terep/checkin.webp',
          alt: 'Self check-in terminálok egy szállodai pulton, helyszíni fotó',
          pageId: 'automation',
          link: 'Rendszerintegráció',
          tags: 'API / KIOSZK / AUTOMATIZÁLÁS / QR / FIZETÉS',
        },
      ],
    },
    work: {
      kicker: '03 — KÉSZ RENDSZEREK ÉS WEBOLDALAK',
      title: 'Valódi projektek.',
      titleAccent: 'Élesben használva.',
      lead: 'Görgess tovább: mind a nyolc elkészült platform és webalkalmazás oldalról húzódik be előtted, utána az oldal automatikusan folytatódik.',
      scrollHint: 'Görgess lefelé a projektekhez →',
      openLive: 'Megnyitás élőben',
      desktopLabel: 'ASZTALI',
      mobileLabel: 'MOBIL',
      prevAria: 'Előző projekt',
      nextAria: 'Következő projekt',
      progressAria: 'Portfólió előrehaladás',
      dotAria: (name) => `Ugrás ehhez a projekthez: ${name}`,
      projects: [
        {
          id: 'aurora-hacienda',
          number: '01',
          name: 'Aurora Hacienda',
          type: 'SZÁLLODAI DIGITÁLIS ÉLMÉNY',
          domain: 'aurorahaciendazanzibar.com',
          url: 'https://aurorahaciendazanzibar.com',
          description:
            'Butikhotel Zanzibáron saját arculattal, nyolc nyelven – köztük jobbról balra írt arab támogatással – és beépített foglalási folyamattal.',
          facts: [
            '8 nyelv, RTL arab támogatással',
            'Egyedi dátumválasztós foglalási kérés',
            'Mobilra optimalizált vendégélmény',
          ],
          desktop: '/work/hacienda-desktop.webp',
          mobile: '/work/hacienda-mobile.webp',
          tags: ['NEXT.JS', '8 NYELV / RTL', 'BOOKING FLOW'],
        },
        {
          id: 'onenight',
          number: '02',
          name: 'One Night at Írottkő',
          type: 'RENDEZVÉNYOLDAL ÉS JEGYÉRTÉKESÍTÉS',
          domain: 'onenight.irottko.hu',
          url: 'https://onenight.irottko.hu',
          description:
            'A kőszegi Hotel Írottkő egyéjszakás bulija reptéri hangulatban: a jegy itt beszállókártya, a vásárlástól a kapuig egy rendszerben.',
          facts: [
            'Kártyás fizetés és automatikus számla',
            'QR-jegy PDF-ben, Apple és Google Walletben',
            'Internet nélkül is működő kapuszkenner',
          ],
          desktop: '/work/onenight-desktop.webp',
          mobile: '/work/onenight-mobile.webp',
          tags: ['STRIPE', 'QR CHECK-IN', 'APPLE / GOOGLE WALLET'],
        },
        {
          id: 'visitkoszeg',
          number: '03',
          name: 'VisitKőszeg',
          type: 'VÁROSI TURISZTIKAI PLATFORM',
          domain: 'visitkoszeg.hu',
          url: 'https://visitkoszeg.hu',
          description:
            'Kis városi alkalmazásból indult, ma már a nyomtatott szórólapokon és köztéri digitális kioszkokon is fut. Programok, térképek, élő időjárás.',
          facts: [
            'Programok és események visszaszámlálóval',
            'Térképek, parkolás és látnivalók',
            'Magyar, angol és német nyelv + kioszk mód',
          ],
          desktop: '/work/visitkoszeg-desktop.webp',
          mobile: '/work/visitkoszeg-mobile.webp',
          kioskBadge: 'Kioszk mód',
          tags: ['PWA', 'HU / EN / DE', 'KIOSZK MÓD'],
        },
        {
          id: 'kiemet',
          number: '04',
          name: 'kiemet.hu',
          type: 'TELEPÍTHETŐ IDŐJÁRÁS APP',
          domain: 'kiemet.hu',
          url: 'https://kiemet.hu',
          description:
            'Kőszegi időjárás élő mérőállomás-adatokkal, webkamerákkal, többmodelles hóelőrejelzéssel és viharjelző értesítésekkel.',
          facts: [
            'Élő mérések, radar és felhőtérkép',
            'ICON-D2, ICON-EU, ECMWF és GFS modellek',
            'Telefonra telepíthető PWA push értesítéssel',
          ],
          desktop: '/work/kiemet-desktop.webp',
          mobile: '/work/kiemet-mobile.webp',
          stat: { value: '250 000+', label: 'megnyitás a számláló szerint' },
          tags: ['PWA', 'ÉLŐ TELEMETRIA', 'WEATHER MODELS'],
        },
        {
          id: 'theticket',
          number: '05',
          name: 'TheTicket',
          type: 'JEGYÉRTÉKESÍTÉS ÉS BELÉPTETÉS',
          domain: 'theticket.hu',
          url: 'https://theticket.hu',
          description:
            'Online jegyértékesítő és beléptető rendszer: kártyás fizetés, automatikus számlázás, QR-jegy Apple és Google Walletbe, offline kapuszkenner.',
          facts: [
            'Stripe / Barion fizetés és automatikus számla',
            'Apple és Google Wallet QR-jegyek',
            'Internet nélkül is működő beléptető szkenner',
          ],
          desktop: '/work/theticket-desktop.webp',
          tags: ['STRIPE', 'QR BELÉPTETÉS', 'APPLE WALLET'],
        },
        {
          id: 'orsolya',
          number: '06',
          name: 'Orsolya-nap',
          type: 'FESZTIVÁL ALKALMAZÁS',
          domain: 'orsolya.visitkoszeg.hu',
          url: 'https://orsolya.visitkoszeg.hu',
          description:
            'A kőszegi gasztrofesztivál digitális kalauza: 38 civil szervezet standja, közel 190 étel és ital, térkép és élő közönségszavazás.',
          facts: [
            'Kereshető ételek, kedvencek és napi bontás',
            'Térkép standokkal, parkolókkal és mosdókkal',
            'Valós idejű főzőverseny-szavazás',
          ],
          desktop: '/work/orsolya-desktop.webp',
          mobile: '/work/orsolya-mobile.webp',
          stat: { value: '2 500+', label: 'megnyitás 1 400+ készülékről' },
          tags: ['EVENT APP', 'INTERAKTÍV TÉRKÉP', 'ÉLŐ SZAVAZÁS'],
        },
        {
          id: 'ktsze',
          number: '07',
          name: 'KTSZE',
          type: 'EGYESÜLETI PORTÁL ÉS ZÁRT RENDSZER',
          domain: 'ktsze.hu',
          url: 'https://ktsze.hu',
          description:
            'A Kőszegi Turisztikai Szövetség portálja: nyilvános felület a látogatóknak, jogosultságkezelt munkaterület a tagoknak és az elnökségnek.',
          facts: [
            'Online jelentkezés, hírek és munkacsoportok',
            'Tagi felület: adatlap, tagdíj, dokumentumtár',
            'Elnökségi admin: nyilvántartás és határozatok',
          ],
          desktop: '/work/ktsze-desktop.webp',
          mobile: '/work/ktsze-mobile.webp',
          tags: ['PORTÁL', 'RBAC JOGOSULTSÁG', 'ADMIN'],
        },
        {
          id: 'arcticclean',
          number: '08',
          name: 'Arctic Clean',
          type: 'KONVERZIÓS LANDING OLDAL',
          domain: 'arcticclean.hu',
          url: 'https://arcticclean.hu',
          description:
            'Klímatisztító vállalkozás tiszta, gyors bemutatkozó oldala, amelynek egyetlen célja van: a látogatóból azonnal telefonhívás és megrendelés legyen.',
          facts: [
            'Egy koppintásos hívás és időpont-egyeztetés',
            'Előtte–utána csúszka és átlátható árlista',
            'Helyi keresésre optimalizálva',
          ],
          desktop: '/work/arcticclean-desktop.webp',
          mobile: '/work/arcticclean-mobile.webp',
          tags: ['LANDING PAGE', 'HELYI SEO', 'KONVERZIÓ'],
        },
      ],
    },
    products: {
      kicker: '04 — SAJÁT TERMÉKEK',
      title: 'Nem csak ügyfeleknek építünk.',
      titleAccent: 'Saját szoftvereket is.',
      lead: 'A terepen és az ügyfélprojekteknél szerzett tapasztalatból önálló termékek születnek – célzott eszközök konkrét iparági problémákra.',
      cta: 'Beszéljünk az ötletedről',
    },
    field: {
      kicker: '05 — VALÓS INFRASTRUKTÚRA',
      title: 'A digitális világ',
      titleAccent: 'fizikai alapokon áll.',
      lead: 'Helyszíni felmérés, tiszta strukturált kábelezés és dokumentált rackrendezés leállás nélkül – családi házaktól nemzetközi szállodákig.',
      hint: 'Két valódi hiba a terepről: a tünet és az ok, ahogy megtaláltuk.',
      hotelLabel: 'TEREPEN BIZONYÍTOTT KÖRNYEZETEK',
      hotels: ['InterContinental', 'Hilton', 'Kempinski', 'Kimpton BEM', 'Crowne Plaza', 'Garda-tó'],
      cta: 'Hálózati megoldások',
      faultsKicker: 'HIBANAPLÓ · TEREPRŐL',
    },
    founder: {
      kicker: '07 — HONNAN INDULT',
      role: 'Egy C16-tal kezdődött.',
      sentence:
        'Egy Commodore 16-oson kezdtem programozni, BASIC-ben. Ma szállodai rendszereket, városi platformokat és jegyértékesítést építek, ugyanazzal a kíváncsisággal.',
      cta: 'A teljes történet és a C16 demó',
      meta: 'KŐSZEG',
    },
    process: {
      kicker: '06 — MUNKAFOLYAMAT',
      title: 'Átgondolt folyamat.',
      titleAccent: 'Kiszámítható eredmény.',
      lead: 'A projekt nem az első kódsorral vagy az első kábel behúzásával kezdődik. Hanem azzal, hogy pontosan értjük, mire van szükség.',
      steps: [
        {
          num: '01',
          title: 'Felmérés',
          text: 'Üzleti célok, helyszíni adottságok, igények és műszaki korlátok feltérképezése.',
        },
        {
          num: '02',
          title: 'Tervezés',
          text: 'Architektúra, technológiai stack, ütemezés és tiszta, írásos műszaki tartalom.',
        },
        {
          num: '03',
          title: 'Megvalósítás',
          text: 'Fejlesztés, helyszíni telepítés, rendszerintegráció és terheléses ellenőrzés.',
        },
        {
          num: '04',
          title: 'Támogatás',
          text: 'Dokumentált átadás, folyamatos karbantartás és üzleti igényekhez igazított bővítés.',
        },
      ],
    },
    contact: {
      kicker: '08 — KÖVETKEZŐ LÉPÉS',
      title: 'Van egy projekted?',
      titleAccent: 'Tervezzük meg együtt.',
      copy: 'Mondd el, mit szeretnél megoldani szoftverrel vagy hálózattal. Átnézzük a lehetőségeket, és adunk egy világos, kivitelezhető műszaki irányt.',
      cta: 'Projekt egyeztetése',
      footLeft: 'SA SOFTWARE AND NETWORK SOLUTIONS',
      footRight: 'KŐSZEG · MAGYARORSZÁG · AUSZTRIA',
      imageAlt: 'Melegfényű LED-polcvilágítás egy kőszegi borkereskedésben, helyszíni fotó',
    },
  },
  en: {
    meta: {
      title: 'SA Software and Network Solutions | Bespoke Software & IT Infrastructure',
      description:
        'Custom web applications, enterprise network infrastructure, electrical engineering, and system integration. Architecture, deployment, and long-term support in Hungary and Austria.',
      keywords: [
        'SA Software and Network Solutions',
        'bespoke software development',
        'web application engineering',
        'IT infrastructure',
        'enterprise networking',
        'electrical engineering',
        'custom LED lighting',
        'commercial Wi-Fi',
        'system integration',
        'business automation',
      ],
    },
    hero: {
      eyebrow: 'INDEPENDENT TECHNOLOGY PARTNER · HUNGARY / AUSTRIA',
      titleLine1: 'Software and infrastructure',
      titleAccent: 'engineered to last.',
      subtitle:
        'Bespoke web applications, structured networks, electrical engineering, and unified system integration. From initial architecture to documented production.',
      primaryCta: 'Start a project',
      secondaryCta: 'Explore disciplines',
      indexLeft: 'SA / 2026',
      indexCenter: 'SOFTWARE · NETWORK · ELECTRICAL · INTEGRATION',
      indexRight: 'SCROLL TO EXPLORE ↓',
      proof: [
        { value: '7', label: 'live systems' },
        { value: '250,000+', label: 'visits counted' },
        { value: '8 languages', label: 'incl. RTL Arabic' },
        { value: '1 business day', label: 'reply time' },
      ],
      compareCaption: 'The same network rack, before and after — drag the handle.',
      stamp: 'REAL FIELD PHOTO',
    },
    statement: {
      kicker: '01 — THE BIG PICTURE',
      titleLine1: 'Not isolated',
      titleLine2: 'pieces.',
      titleAccent1: 'Connected',
      titleAccent2: 'systems.',
      lead: 'Great technology is not defined by hype. It is defined by working quietly and reliably every single day.',
      copy: 'Applications, networking, and physical infrastructure belong to one unified architecture. We design and deliver the complete stack—from planning to live operation.',
      cta: 'Meet SA Software',
    },
    disciplines: {
      kicker: '02 — DISCIPLINES',
      title: 'Four disciplines.',
      titleAccent: 'One accountable partner.',
      lead: 'Capable on their own. Unstoppable when engineered together.',
      items: [
        {
          number: '01',
          label: 'SOFTWARE ENGINEERING',
          title: 'Digital products built around real work.',
          copy: 'Bespoke web applications, client portals, booking flows, and ticketing engines. Designed from your workflow rather than forced into a template.',
          image: '/work/visitkoszeg-desktop.webp',
          alt: 'Desktop screenshot of the VisitKőszeg city platform',
          pageId: 'software',
          link: 'Software Engineering',
          tags: 'NEXT.JS / REACT / TYPESCRIPT / SUPABASE',
        },
        {
          number: '02',
          label: 'NETWORK & IT INFRASTRUCTURE',
          title: 'Invisible foundation. Dependable uptime.',
          copy: 'Structured cabling, fiber uplinks, switching, routing, VLANs, and enterprise Wi-Fi. Engineered, installed, labeled, and fully documented.',
          image: '/terep/rack-utana.webp',
          alt: 'On-site photo of a neatly bundled and labeled network rack',
          pageId: 'network',
          link: 'Network Infrastructure',
          tags: 'LAN / WLAN / VLAN / FIBER / ROUTING',
        },
        {
          number: '03',
          label: 'ELECTRICAL & LIGHTING',
          title: 'Clean power. Bespoke architectural light.',
          copy: 'Electrical wiring, distribution boards, fault finding, and recessed glare-free LED lighting for retail displays and interiors—coordinated with your low-voltage cabling.',
          image: '/terep/vilagitas-ter.webp',
          alt: 'Custom warm LED shelf lighting in a Kőszeg wine shop',
          pageId: 'electrical',
          link: 'Electrical Engineering',
          tags: 'POWER / PANELS / CUSTOM LED / DIAGNOSTICS',
        },
        {
          number: '04',
          label: 'SYSTEM INTEGRATION',
          title: 'When every system pulls in one direction.',
          copy: 'Hospitality hardware, API integrations, QR ticketing, self-service kiosks, and automated invoicing. Less manual work, clear visibility.',
          image: '/terep/checkin.webp',
          alt: 'Self check-in terminals on a hotel counter, on-site photo',
          pageId: 'automation',
          link: 'System Integration',
          tags: 'API / KIOSK / AUTOMATION / QR / PAYMENTS',
        },
      ],
    },
    work: {
      kicker: '03 — SHIPPED WEBSITES & PLATFORMS',
      title: 'Real projects.',
      titleAccent: 'Running in production.',
      lead: 'Keep scrolling: all eight shipped platforms glide past horizontally, then the page naturally continues downward.',
      scrollHint: 'Scroll down to browse projects →',
      openLive: 'Open live site',
      desktopLabel: 'DESKTOP',
      mobileLabel: 'MOBILE',
      prevAria: 'Previous project',
      nextAria: 'Next project',
      progressAria: 'Portfolio scroll progress',
      dotAria: (name) => `Jump to project: ${name}`,
      projects: [
        {
          id: 'aurora-hacienda',
          number: '01',
          name: 'Aurora Hacienda',
          type: 'HOTEL DIGITAL EXPERIENCE',
          domain: 'aurorahaciendazanzibar.com',
          url: 'https://aurorahaciendazanzibar.com',
          description:
            'Boutique hotel website in Zanzibar with custom visual identity, eight languages including right-to-left Arabic, and an integrated booking request flow.',
          facts: [
            '8 languages including full RTL Arabic',
            'Custom date-picker reservation flow',
            'Mobile-first guest showcase',
          ],
          desktop: '/work/hacienda-desktop.webp',
          mobile: '/work/hacienda-mobile.webp',
          tags: ['NEXT.JS', '8 LANGUAGES / RTL', 'BOOKING FLOW'],
        },
        {
          id: 'onenight',
          number: '02',
          name: 'One Night at Írottkő',
          type: 'EVENT SITE AND TICKETING',
          domain: 'onenight.irottko.hu',
          url: 'https://onenight.irottko.hu',
          description:
            'A one-night party at Hotel Írottkő in Kőszeg with an airport theme: the ticket is a boarding pass, handled in one system from purchase to the gate.',
          facts: [
            'Card payment and automatic invoicing',
            'QR ticket as PDF, in Apple and Google Wallet',
            'Door scanner that also works offline',
          ],
          desktop: '/work/onenight-desktop.webp',
          mobile: '/work/onenight-mobile.webp',
          tags: ['STRIPE', 'QR CHECK-IN', 'APPLE / GOOGLE WALLET'],
        },
        {
          id: 'visitkoszeg',
          number: '03',
          name: 'VisitKőszeg',
          type: 'TOURISM PLATFORM',
          domain: 'visitkoszeg.hu',
          url: 'https://visitkoszeg.hu',
          description:
            'Started as a local visitor app and now featured on official city brochures and public touch kiosks. Events, maps, and live weather in three languages.',
          facts: [
            'Live events calendar with countdowns',
            'Interactive maps, parking & sights',
            'HU / EN / DE plus public kiosk mode',
          ],
          desktop: '/work/visitkoszeg-desktop.webp',
          mobile: '/work/visitkoszeg-mobile.webp',
          kioskBadge: 'Kiosk mode',
          tags: ['PWA', 'HU / EN / DE', 'KIOSK MODE'],
        },
        {
          id: 'kiemet',
          number: '04',
          name: 'kiemet.hu',
          type: 'INSTALLABLE WEATHER APP',
          domain: 'kiemet.hu',
          url: 'https://kiemet.hu',
          description:
            'Live hyperlocal weather platform with personal weather station feeds, webcams, multi-model snow forecasts, and storm alerts.',
          facts: [
            'Live station telemetry, radar & cloud maps',
            'ICON-D2, ICON-EU, ECMWF & GFS models',
            'Installable PWA with storm push alerts',
          ],
          desktop: '/work/kiemet-desktop.webp',
          mobile: '/work/kiemet-mobile.webp',
          stat: { value: '250,000+', label: 'tracked sessions' },
          tags: ['PWA', 'LIVE TELEMETRY', 'FORECAST MODELS'],
        },
        {
          id: 'theticket',
          number: '05',
          name: 'TheTicket',
          type: 'TICKETING & ENTRY ENGINE',
          domain: 'theticket.hu',
          url: 'https://theticket.hu',
          description:
            'Complete ticketing and access control pipeline: online card payments, automated invoicing, QR passes for Apple/Google Wallet, and offline gate scanning.',
          facts: [
            'Online card checkout & automated invoices',
            'Apple & Google Wallet QR tickets',
            'Offline-resilient gate scanner app',
          ],
          desktop: '/work/theticket-desktop.webp',
          tags: ['STRIPE', 'QR ENTRY', 'APPLE WALLET'],
        },
        {
          id: 'orsolya',
          number: '06',
          name: 'Orsolya-nap',
          type: 'FESTIVAL APPLICATION',
          domain: 'orsolya.visitkoszeg.hu',
          url: 'https://orsolya.visitkoszeg.hu',
          description:
            'Digital companion for a major gastronomy festival: 38 exhibitors, nearly 190 dishes and drinks, searchable venue map, and live audience voting.',
          facts: [
            'Searchable menus, favorites & schedules',
            'Map with stalls, parking & restrooms',
            'Real-time culinary competition voting',
          ],
          desktop: '/work/orsolya-desktop.webp',
          mobile: '/work/orsolya-mobile.webp',
          stat: { value: '2,500+', label: 'opens from 1,400+ devices' },
          tags: ['EVENT APP', 'INTERACTIVE MAP', 'LIVE VOTING'],
        },
        {
          id: 'ktsze',
          number: '07',
          name: 'KTSZE',
          type: 'ASSOCIATION PORTAL & WORKSPACE',
          domain: 'ktsze.hu',
          url: 'https://ktsze.hu',
          description:
            'Public portal and private member workspace for a regional tourism association, featuring role-based permissions, fee tracking, and board administration.',
          facts: [
            'News, working groups & online applications',
            'Member area for fees & documents',
            'Board admin for resolutions & newsletters',
          ],
          desktop: '/work/ktsze-desktop.webp',
          mobile: '/work/ktsze-mobile.webp',
          tags: ['PORTAL', 'ROLE ACCESS', 'ADMIN'],
        },
        {
          id: 'arcticclean',
          number: '08',
          name: 'Arctic Clean',
          type: 'CONVERSION LANDING PAGE',
          domain: 'arcticclean.hu',
          url: 'https://arcticclean.hu',
          description:
            'Focused landing page for an HVAC cleaning specialist engineered for one outcome: turning local visitors into immediate phone bookings.',
          facts: [
            'One-tap calling & appointment inquiry',
            'Before–after slider & transparent pricing',
            'Tuned for local search visibility',
          ],
          desktop: '/work/arcticclean-desktop.webp',
          mobile: '/work/arcticclean-mobile.webp',
          tags: ['LANDING PAGE', 'LOCAL SEO', 'CONVERSION'],
        },
      ],
    },
    products: {
      kicker: '04 — PROPRIETARY SOFTWARE',
      title: 'Not only client work.',
      titleAccent: 'Our own products too.',
      lead: 'Insights from field deployments and client engagements turn into dedicated SaaS products built to solve recurring industry bottlenecks.',
      cta: 'Discuss your product idea',
    },
    field: {
      kicker: '05 — BUILT IN THE REAL WORLD',
      title: 'Digital systems stand',
      titleAccent: 'on physical foundations.',
      lead: 'On-site surveys, disciplined structured cabling, and zero-downtime rack remediation—from private residences to international hotels.',
      hint: 'Two real faults from the field: the symptom and the cause, exactly as found.',
      hotelLabel: 'FIELD-PROVEN ENVIRONMENTS',
      hotels: ['InterContinental', 'Hilton', 'Kempinski', 'Kimpton BEM', 'Crowne Plaza', 'Lake Garda'],
      cta: 'Explore network solutions',
      faultsKicker: 'FAULT LOG · FROM THE FIELD',
    },
    founder: {
      kicker: '07 — WHERE IT STARTED',
      role: 'It started on a C16.',
      sentence:
        'I started programming in BASIC on a Commodore 16. Today I build hotel systems, city platforms and ticketing, with the same curiosity.',
      cta: 'The full story and the C16 demo',
      meta: 'KŐSZEG',
    },
    process: {
      kicker: '06 — HOW WE WORK',
      title: 'Structured execution.',
      titleAccent: 'Predictable outcomes.',
      lead: 'A project never starts with the first line of code or the first pulled cable. It begins with understanding the operational reality.',
      steps: [
        {
          num: '01',
          title: 'Discovery',
          text: 'Business goals, site constraints, user workflows, and technical requirements.',
        },
        {
          num: '02',
          title: 'Architecture',
          text: 'System blueprint, technology stack, milestones, and transparent written scope.',
        },
        {
          num: '03',
          title: 'Execution',
          text: 'Engineering, on-site installation, integrations, and thorough verification.',
        },
        {
          num: '04',
          title: 'Support',
          text: 'Documented handover, proactive maintenance, and continuous evolution.',
        },
      ],
    },
    contact: {
      kicker: '08 — LET’S BUILD WHAT WORKS',
      title: 'Have a project in mind?',
      titleAccent: 'Let’s architect it.',
      copy: 'Tell us what needs to be built or fixed—software, network, or both. We will assess the options and give you a clear technical roadmap.',
      cta: 'Discuss your project',
      footLeft: 'SA SOFTWARE AND NETWORK SOLUTIONS',
      footRight: 'KŐSZEG · HUNGARY · AUSTRIA',
      imageAlt: 'Warm LED shelf lighting in a Kőszeg wine shop, on-site photo',
    },
  },
  de: {
    meta: {
      title: 'SA Software and Network Solutions | Individuelle Software & IT-Infrastruktur',
      description:
        'Maßgeschneiderte Webanwendungen, Unternehmensnetzwerke, Elektrotechnik und Systemintegration. Planung, Umsetzung und Support in Österreich und Ungarn.',
      keywords: [
        'SA Software and Network Solutions',
        'individuelle Softwareentwicklung',
        'Webanwendungen',
        'IT-Infrastruktur',
        'Netzwerktechnik',
        'Elektrotechnik',
        'LED Beleuchtung',
        'Enterprise WLAN',
        'Systemintegration',
        'Prozessautomatisierung',
      ],
    },
    hero: {
      eyebrow: 'UNABHÄNGIGER TECHNOLOGIEPARTNER · ÖSTERREICH / UNGARN',
      titleLine1: 'Software und Infrastruktur,',
      titleAccent: 'die einfach funktioniert.',
      subtitle:
        'Maßgeschneiderte Webanwendungen, geplante Netzwerke, Elektrotechnik und vernetzte Systeme. Vom ersten Konzept bis zum dokumentierten Produktivbetrieb.',
      primaryCta: 'Projekt starten',
      secondaryCta: 'Bereiche entdecken',
      indexLeft: 'SA / 2026',
      indexCenter: 'SOFTWARE · NETZWERK · ELEKTROTECHNIK · INTEGRATION',
      indexRight: 'WEITER SCROLLEN ↓',
      proof: [
        { value: '7', label: 'Live-Systeme' },
        { value: '250.000+', label: 'gezählte Aufrufe' },
        { value: '8 Sprachen', label: 'inkl. Arabisch RTL' },
        { value: '1 Werktag', label: 'Antwortzeit' },
      ],
      compareCaption: 'Derselbe Netzwerkschrank vorher und nachher — Regler ziehen.',
      stamp: 'ECHTES FELDFOTO',
    },
    statement: {
      kicker: '01 — DAS GESAMTBILD',
      titleLine1: 'Keine isolierten',
      titleLine2: 'Einzellösungen.',
      titleAccent1: 'Vernetzte',
      titleAccent2: 'Systeme.',
      lead: 'Gute Technologie überzeugt nicht durch Schlagworte – sondern dadurch, dass sie jeden Tag leise und zuverlässig läuft.',
      copy: 'Anwendung, Netzwerk und physische Infrastruktur sind Teile desselben Systems. Wir denken und bauen alles aus einer Hand – von der Planung bis zum laufenden Betrieb.',
      cta: 'Über SA Software',
    },
    disciplines: {
      kicker: '02 — KOMPETENZEN',
      title: 'Vier Disziplinen.',
      titleAccent: 'Ein verantwortlicher Partner.',
      lead: 'Jeder Bereich stark für sich. Gemeinsam ein echter Wettbewerbsvorteil.',
      items: [
        {
          number: '01',
          label: 'SOFTWAREENTWICKLUNG',
          title: 'Digitale Produkte für echte Arbeitsabläufe.',
          copy: 'Individuelle Webanwendungen, Kundenportale, Buchungs- und Ticketsysteme. Entwickelt aus Ihrem Geschäftsprozess heraus – nicht aus einer Vorlage.',
          image: '/work/visitkoszeg-desktop.webp',
          alt: 'Desktop-Screenshot der Stadtplattform VisitKőszeg',
          pageId: 'software',
          link: 'Softwareentwicklung',
          tags: 'NEXT.JS / REACT / TYPESCRIPT / SUPABASE',
        },
        {
          number: '02',
          label: 'NETZWERK & INFRASTRUKTUR',
          title: 'Unsichtbares Fundament. Stabiler Betrieb.',
          copy: 'Strukturierte Verkabelung, Glasfaser, Switching, Routing, VLANs und Enterprise-WLAN. Geplant, installiert, beschriftet und sauber dokumentiert.',
          image: '/terep/rack-utana.webp',
          alt: 'Foto vor Ort: sauber gebündelter Netzwerkschrank',
          pageId: 'network',
          link: 'Netzwerkinfrastruktur',
          tags: 'LAN / WLAN / VLAN / GLASFASER / ROUTING',
        },
        {
          number: '03',
          label: 'ELEKTROTECHNIK & LICHT',
          title: 'Saubere Starkstromtechnik. Maßgefertigtes Licht.',
          copy: 'Elektroinstallationen, Verteilerschränke, Fehlersuche und blendfreie Möbel- & Laden-LED-Beleuchtung – direkt abgestimmt auf Ihr Datennetz.',
          image: '/terep/vilagitas-ter.webp',
          alt: 'Maßgefertigte warmweiße LED-Regalbeleuchtung in einer Weinhandlung in Kőszeg',
          pageId: 'electrical',
          link: 'Elektrotechnik',
          tags: 'STARKSTROM / VERTEILER / LED-LICHT / DIAGNOSE',
        },
        {
          number: '04',
          label: 'SYSTEMINTEGRATION',
          title: 'Wenn jedes System in dieselbe Richtung arbeitet.',
          copy: 'Hoteltechnologie, API-Schnittstellen, QR-Tickets, Self-Check-in-Terminals und Automatisierung. Weniger Handarbeit, klare Prozesse.',
          image: '/terep/checkin.webp',
          alt: 'Self-Check-in-Terminals an einer Hoteltheke, Foto vor Ort',
          pageId: 'automation',
          link: 'Systemintegration',
          tags: 'API / KIOSK / AUTOMATISIERUNG / QR / PAYMENT',
        },
      ],
    },
    work: {
      kicker: '03 — PRODUKTIVE PROJEKTE & WEBSITES',
      title: 'Reale Systeme.',
      titleAccent: 'Täglich im Einsatz.',
      lead: 'Einfach weiterscrollen: Alle acht realisierten Plattformen fahren seitlich durch das Blickfeld – danach läuft die Seite normal weiter.',
      scrollHint: 'Scrollen für alle Projekte →',
      openLive: 'Live öffnen',
      desktopLabel: 'DESKTOP',
      mobileLabel: 'MOBIL',
      prevAria: 'Vorheriges Projekt',
      nextAria: 'Nächstes Projekt',
      progressAria: 'Portfolio-Fortschritt',
      dotAria: (name) => `Zum Projekt springen: ${name}`,
      projects: [
        {
          id: 'aurora-hacienda',
          number: '01',
          name: 'Aurora Hacienda',
          type: 'HOTEL DIGITAL EXPERIENCE',
          domain: 'aurorahaciendazanzibar.com',
          url: 'https://aurorahaciendazanzibar.com',
          description:
            'Boutiquehotel auf Sansibar mit eigenem Erscheinungsbild, acht Sprachen inklusive Arabisch (RTL) und integriertem Buchungsanfrage-Flow.',
          facts: [
            '8 Sprachen inkl. Arabisch (RTL)',
            'Individueller Buchungsflow mit Datumsauswahl',
            'Mobiloptimiertes Gästeerlebnis',
          ],
          desktop: '/work/hacienda-desktop.webp',
          mobile: '/work/hacienda-mobile.webp',
          tags: ['NEXT.JS', '8 SPRACHEN / RTL', 'BOOKING FLOW'],
        },
        {
          id: 'onenight',
          number: '02',
          name: 'One Night at Írottkő',
          type: 'EVENTSEITE UND TICKETVERKAUF',
          domain: 'onenight.irottko.hu',
          url: 'https://onenight.irottko.hu',
          description:
            'Eine Partynacht im Hotel Írottkő in Kőszeg im Flughafen-Stil: Das Ticket ist eine Bordkarte, vom Kauf bis zum Einlass in einem System.',
          facts: [
            'Kartenzahlung und automatische Rechnung',
            'QR-Ticket als PDF, in Apple und Google Wallet',
            'Einlass-Scanner, der auch offline funktioniert',
          ],
          desktop: '/work/onenight-desktop.webp',
          mobile: '/work/onenight-mobile.webp',
          tags: ['STRIPE', 'QR CHECK-IN', 'APPLE / GOOGLE WALLET'],
        },
        {
          id: 'visitkoszeg',
          number: '03',
          name: 'VisitKőszeg',
          type: 'STADT- & TOURISMUSPLATTFORM',
          domain: 'visitkoszeg.hu',
          url: 'https://visitkoszeg.hu',
          description:
            'Als kleine Besucher-App gestartet, heute auf offiziellen Stadtprospekten und öffentlichen Kiosk-Terminals. Programme, Karten & Live-Wetter.',
          facts: [
            'Veranstaltungen mit Live-Countdown',
            'Interaktive Karten, Parkplätze & Sehenswürdigkeiten',
            'HU / EN / DE inklusive Kiosk-Modus',
          ],
          desktop: '/work/visitkoszeg-desktop.webp',
          mobile: '/work/visitkoszeg-mobile.webp',
          kioskBadge: 'Kiosk-Modus',
          tags: ['PWA', 'HU / EN / DE', 'KIOSK-MODUS'],
        },
        {
          id: 'kiemet',
          number: '04',
          name: 'kiemet.hu',
          type: 'INSTALLIERBARE WETTER-APP',
          domain: 'kiemet.hu',
          url: 'https://kiemet.hu',
          description:
            'Lokale Wetterplattform mit Live-Messstationen, Webcams, Multi-Modell-Schneeprognose und Unwetter-Pushbenachrichtigungen.',
          facts: [
            'Live-Messwerte, Radar & Wolkenkarte',
            'ICON-D2, ICON-EU, ECMWF & GFS Modelle',
            'Installierbare PWA mit Unwetterwarnung',
          ],
          desktop: '/work/kiemet-desktop.webp',
          mobile: '/work/kiemet-mobile.webp',
          stat: { value: '250.000+', label: 'gemessene Aufrufe' },
          tags: ['PWA', 'LIVE-TELEMETRIE', 'WETTERMODELLE'],
        },
        {
          id: 'theticket',
          number: '05',
          name: 'TheTicket',
          type: 'TICKETING & EINLASS',
          domain: 'theticket.hu',
          url: 'https://theticket.hu',
          description:
            'Durchgängige Ticketlösung: Online-Kartenzahlung, automatische Rechnungsstellung, QR-Tickets für Apple/Google Wallet und Offline-Einlassscanner.',
          facts: [
            'Kartenzahlung & automatische Rechnung',
            'Apple & Google Wallet QR-Tickets',
            'Einlassscanner auch ohne Internet aktiv',
          ],
          desktop: '/work/theticket-desktop.webp',
          tags: ['STRIPE', 'QR-EINLASS', 'APPLE WALLET'],
        },
        {
          id: 'orsolya',
          number: '06',
          name: 'Orsolya-nap',
          type: 'FESTIVAL-APPLIKATION',
          domain: 'orsolya.visitkoszeg.hu',
          url: 'https://orsolya.visitkoszeg.hu',
          description:
            'Digitaler Festival-Guide für das Genussfest in Kőszeg: 38 Stände, fast 190 Speisen & Getränke, Lageplan und Live-Publikumsvoting.',
          facts: [
            'Durchsuchbare Speisen, Favoriten & Tagesprogramm',
            'Karte mit Ständen, Parkplätzen & WCs',
            'Echtzeit-Publikumswahl beim Kochwettbewerb',
          ],
          desktop: '/work/orsolya-desktop.webp',
          mobile: '/work/orsolya-mobile.webp',
          stat: { value: '2.500+', label: 'Aufrufe auf 1.400+ Geräten' },
          tags: ['EVENT-APP', 'INTERAKTIVE KARTE', 'LIVE-VOTING'],
        },
        {
          id: 'ktsze',
          number: '07',
          name: 'KTSZE',
          type: 'VEREINS-PORTAL & MITGLIEDERBEREICH',
          domain: 'ktsze.hu',
          url: 'https://ktsze.hu',
          description:
            'Öffentliches Portal und geschützter Arbeitsbereich für einen Tourismusverband mit Rollenrechten, Beitragsübersicht und Vorstands-Admin.',
          facts: [
            'News, Arbeitsgruppen & Online-Anmeldung',
            'Mitgliederbereich für Beiträge & Dokumente',
            'Vorstands-Admin für Beschlüsse & Rundschreiben',
          ],
          desktop: '/work/ktsze-desktop.webp',
          mobile: '/work/ktsze-mobile.webp',
          tags: ['PORTAL', 'ROLLENRECHTE', 'ADMIN'],
        },
        {
          id: 'arcticclean',
          number: '08',
          name: 'Arctic Clean',
          type: 'CONVERSION-LANDINGPAGE',
          domain: 'arcticclean.hu',
          url: 'https://arcticclean.hu',
          description:
            'Klare, schnelle Website für einen Klimaservice-Fachbetrieb mit einem einzigen Ziel: aus lokalen Besuchern sofort Anrufe und Termine zu machen.',
          facts: [
            'Ein-Klick-Anruf & Terminanfrage',
            'Vorher-Nachher-Vergleich & klare Preise',
            'Auf lokale Suche optimiert',
          ],
          desktop: '/work/arcticclean-desktop.webp',
          mobile: '/work/arcticclean-mobile.webp',
          tags: ['LANDINGPAGE', 'LOKALES SEO', 'CONVERSION'],
        },
      ],
    },
    products: {
      kicker: '04 — EIGENE PRODUKTE',
      title: 'Nicht nur für Kunden.',
      titleAccent: 'Auch eigene Software.',
      lead: 'Aus realen Kundenprojekten und Einsätzen vor Ort entstehen spezialisierte Produkte, die typische Branchenprobleme gezielt lösen.',
      cta: 'Über Ihre Idee sprechen',
    },
    field: {
      kicker: '05 — AUS DER PRAXIS',
      title: 'Die digitale Welt ruht',
      titleAccent: 'auf physischem Fundament.',
      lead: 'Begehung vor Ort, strukturierte Verkabelung und Rack-Sanierung im laufenden Betrieb – vom Privathaus bis zum internationalen Hotel.',
      hint: 'Zwei echte Fehler aus der Praxis: das Symptom und die Ursache, genau wie gefunden.',
      hotelLabel: 'REFERENZUMGEBUNGEN VOR ORT',
      hotels: ['InterContinental', 'Hilton', 'Kempinski', 'Kimpton BEM', 'Crowne Plaza', 'Gardasee'],
      cta: 'Netzwerklösungen ansehen',
      faultsKicker: 'FEHLERPROTOKOLL · AUS DER PRAXIS',
    },
    founder: {
      kicker: '07 — WIE ES BEGANN',
      role: 'Angefangen hat es am C16.',
      sentence:
        'Ich habe auf einem Commodore 16 in BASIC programmieren gelernt. Heute baue ich Hotelsysteme, Stadtplattformen und Ticketing, mit derselben Neugier.',
      cta: 'Die ganze Geschichte und die C16-Demo',
      meta: 'KŐSZEG',
    },
    process: {
      kicker: '06 — ARBEITSWEISE',
      title: 'Strukturierter Ablauf.',
      titleAccent: 'Planbares Ergebnis.',
      lead: 'Ein Projekt beginnt nicht mit der ersten Codezeile oder dem ersten Kabel. Sondern damit, dass wir exakt verstehen, was benötigt wird.',
      steps: [
        {
          num: '01',
          title: 'Analyse',
          text: 'Geschäftsziele, Standortbedingungen, Arbeitsabläufe und technische Grenzen.',
        },
        {
          num: '02',
          title: 'Planung',
          text: 'Architektur, Technologie-Stack, Zeitplan und klar dokumentierter Leistungsumfang.',
        },
        {
          num: '03',
          title: 'Umsetzung',
          text: 'Entwicklung, Montage vor Ort, Systemintegration und gründliche Abnahme.',
        },
        {
          num: '04',
          title: 'Betreuung',
          text: 'Dokumentierte Übergabe, Wartung und bedarfsgerechte Weiterentwicklung.',
        },
      ],
    },
    contact: {
      kicker: '08 — NÄCHSTER SCHRITT',
      title: 'Haben Sie ein Projekt?',
      titleAccent: 'Setzen wir es um.',
      copy: 'Beschreiben Sie kurz, was Sie mit Software oder Netzwerk lösen möchten. Wir prüfen die Möglichkeiten und liefern eine klare technische Richtung.',
      cta: 'Projekt besprechen',
      footLeft: 'SA SOFTWARE AND NETWORK SOLUTIONS',
      footRight: 'KŐSZEG · UNGARN · ÖSTERREICH',
      imageAlt: 'Warmweiße LED-Regalbeleuchtung in einer Weinhandlung in Kőszeg, Foto vor Ort',
    },
  },
}
