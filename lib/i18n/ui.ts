import type { Locale } from './config'

export type FaultItem = {
  code: string
  src: string
  width: number
  height: number
  alt: string
  symptom: string
  cause: string
  mark?: { left: string; top: string; width: string; height: string }
}

export type InstallItem = {
  src: string
  width: number
  height: number
  alt: string
  title: string
  place: string
  wide: boolean
}

export type ProductItem = {
  name: string
  audience: string
  status: string
  demo?: string
  text: string
  features: string[]
  image?: string
  imageAlt?: string
  monogram?: string
}

export type UiDictionary = {
  header: {
    homeAria: string
    brandLine1: string
    brandLine2: string
    navAria: string
    quoteCta: string
    menuOpen: string
    menuClose: string
    fullMenuAria: string
    menuGroups: {
      software: string
      infrastructure: string
      company: string
    }
    homeLabel: string
    imprintLabel: string
    langSwitcherAria: string
  }
  footer: {
    tagline: string
    servicesAria: string
    quoteCta: string
    location: string
    copyrightSuffix: string
    imprint: string
    privacy: string
    cookies: string
  }
  backToTop: {
    ariaLabel: string
  }
  consent: {
    title: string
    body: string
    details: string
    reject: string
    accept: string
    settings: string
  }
  contactBand: {
    eyebrow: string
    title: string
    cta: string
  }
  quote: {
    metaTitle: string
    metaDescription: string
    metaKeywords: string[]
    eyebrow: string
    h1: string
    h1Accent: string
    lead: string
    doneTitle: string
    doneText: string
    legend: string
    serviceOptionLabels: Record<string, string>
    rentalSummary: string
    rentalDetails: string
    domainLabel: string
    domainPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    trustTitle: string
    trustItems: string[]
    trustEmailLabel: string
    nameLabel: string
    phoneLabel: string
    emailLabel: string
    moreSummary: string
    cityLabel: string
    companyLabel: string
    taxNumberLabel: string
    deadlineLabel: string
    budgetLabel: string
    honeypotLabel: string
    privacyPrefix: string
    privacyLink: string
    privacySuffix: string
    marketingLabel: string
    submitIdle: string
    submitSending: string
    sendError: string
    networkError: string
    emailFallback: string
    mailSubject: string
    mailLabels: { name: string; phone: string; email: string; company: string }
  }
  rackCompare: {
    before: string
    after: string
    beforeAlt: string
    afterAlt: string
    ariaLabel: string
    ariaValueText: (pos: number) => string
  }
  networkCompare: {
    toggleAria: string
    before: string
    after: string
    rooms: string[]
    beforeAria: string
    afterAria: string
    beforeStatus: string
    afterStatus: string
    note: string
    homeSsid: string
  }
  networkTiers: {
    tiers: { name: string; text: string; brands: string[] }[]
    brandsAria: string
    moreLink: string
    footStrong: string
    footText: string
    footCta: string
  }
  rentalPricing: {
    setupLabel: string
    setupSub: string
    monthlyLabel: string
    monthlySub: (months: number) => string
    includesLabel: string
    included: string[]
    cta: string
    note: (hourly: string, months: number) => string
  }
  fieldWork: {
    faultLabel: string
    causeLabel: string
    faults: FaultItem[]
    installs: Record<'hotel' | 'build' | 'removal', InstallItem>
    electricalGallery: {
      eyebrow: string
      lead: string
      items: {
        src: string
        width: number
        height: number
        alt: string
        title: string
        place: string
        variant: 'wide' | 'standard' | 'tall'
      }[]
    }
  }
  ongoing: {
    openLive: string
    items: {
      title: string
      status: string
      progress?: number
      url?: string
      text: string
      done: string[]
      next?: string
      tags: string[]
    }[]
  }
  products: {
    tryDemo: string
    interested: string
    items: ProductItem[]
    sideProject: {
      tag: string
      name: string
      text: string
    }
  }
  workSwitcher: {
    tablistAria: string
    viewGroupAria: string
    webViewLabel: string
    kioskLabel: string
    desktopLabel: string
    mobileLabel: string
    openLive: string
  }
  servicePage: {
    homeCrumb: string
    quoteCta: string
    featuresAria: string
    faqTitle: string
    relatedAria: string
    proofTitles: {
      rental: string
      work: string
      tiers: string
      rack: string
      rackLead: string
      rackHint: string
      network: string
      networkLead: string
      networkCta: string
      faults: string
      cameras: string
      hotel: string
      terep: string
      electrical: string
      ongoing: string
    }
  }
}

export const UI_COPY: Record<Locale, UiDictionary> = {
  hu: {
    header: {
      homeAria: 'főoldal',
      brandLine1: 'SOFTWARE AND',
      brandLine2: 'NETWORK SOLUTIONS',
      navAria: 'Fő navigáció',
      quoteCta: 'Projekt egyeztetése',
      menuOpen: 'Menü',
      menuClose: 'Bezár',
      fullMenuAria: 'Teljes menü',
      menuGroups: {
        software: 'Szoftver',
        infrastructure: 'Infrastruktúra',
        company: 'SA',
      },
      homeLabel: 'Főoldal',
      imprintLabel: 'Impresszum',
      langSwitcherAria: 'Nyelvválasztó',
    },
    footer: {
      tagline: 'Szoftverfejlesztés · Hálózati infrastruktúra · Villanyszerelés · Rendszerintegráció',
      servicesAria: 'Szolgáltatások',
      quoteCta: 'Projekt egyeztetése ↗',
      location: 'Kőszeg, Magyarország · Ausztria',
      copyrightSuffix: 'Minden jog fenntartva.',
      imprint: 'Impresszum',
      privacy: 'Adatkezelés',
      cookies: 'Sütikezelés',
    },
    backToTop: {
      ariaLabel: 'Vissza az oldal tetejére',
    },
    consent: {
      title: 'Sütik és látogatáskövetés',
      body: 'Ha hozzájárulsz, egy véletlen azonosítóval rögzítjük, mely oldalakat nézed meg és mire kattintasz. Ha ajánlatot kérsz, ezt a nevedhez kötjük. Elutasítás esetén is minden működik.',
      details: 'Részletek',
      reject: 'Elutasítom',
      accept: 'Elfogadom',
      settings: 'Sütibeállítások',
    },
    contactBand: {
      eyebrow: 'KÖVETKEZŐ LÉPÉS',
      title: 'Mondd el, mi a feladat. Megtervezzük a megoldást.',
      cta: 'Ajánlatot kérek',
    },
    quote: {
      metaTitle: 'Ajánlatkérés: szoftver, hálózat, villanyszerelés | SA',
      metaDescription:
        'Kérj árajánlatot egyedi szoftverre, webalkalmazásra, hálózatépítésre, Wi-Fi-re, kamerarendszerre vagy villanyszerelésre. Vas vármegye, Magyarország és Ausztria.',
      metaKeywords: ['árajánlat szoftverfejlesztés', 'árajánlat hálózatépítés', 'árajánlat villanyszerelés', 'IT ajánlatkérés'],
      eyebrow: 'AJÁNLATKÉRÉS',
      h1: 'Írd le,',
      h1Accent: 'mire van szükséged.',
      lead: 'Minél konkrétabb a leírás, annál pontosabb ajánlatot tudunk adni. A munka előtt írásos műszaki tartalmat és árajánlatot kapsz.',
      doneTitle: 'Megkaptuk.',
      doneText: 'Az ajánlatkérésed rögzítettük, a megadott elérhetőségen jelentkezünk.',
      legend: 'Miben segíthetünk?',
      serviceOptionLabels: {
        'Bérelhető weboldal': 'Bérelhető weboldal',
        'Weboldal / landing': 'Weboldal / landing',
        Webalkalmazás: 'Webalkalmazás',
        Integráció: 'Integráció',
        Automatizálás: 'Automatizálás',
        'Hálózat, kábelezés': 'Hálózat, kábelezés',
        'Wi-Fi': 'Wi-Fi',
        Kamerarendszer: 'Kamerarendszer',
        'Villanyszerelés, világítás': 'Villanyszerelés, világítás',
        Hibakeresés: 'Hibakeresés',
        Üzemeltetés: 'Üzemeltetés',
        'Még nem tudom': 'Még nem tudom',
      },
      rentalSummary:
        'Bérelhető weboldal: {setup} belépő díj, havi {monthly}, fejlesztés {hourly} / megkezdett óra, {months} hónap hűségidő.',
      rentalDetails: 'Részletek',
      domainLabel: 'Milyen domain címet szeretnél?',
      domainPlaceholder: 'pl. cegnev.hu',
      messageLabel: 'Mi a feladat vagy a probléma? *',
      messagePlaceholder:
        'Pl.: 40 szobás szállodában akadozik a Wi-Fi, és online foglalást is szeretnénk. Határidő: tavasz.',
      trustTitle: 'Mire számíthatsz?',
      trustItems: [
        'Válasz egy munkanapon belül',
        '7 élesben futó rendszer',
        'Kőszeg · Magyarország és Ausztria',
        'Írásos műszaki tartalom és árajánlat a munka előtt',
      ],
      trustEmailLabel: 'Inkább e-mailben írnál?',
      nameLabel: 'Név *',
      phoneLabel: 'Telefonszám *',
      emailLabel: 'E-mail *',
      moreSummary: 'Cégadatok, határidő, keret (nem kötelező)',
      cityLabel: 'Település',
      companyLabel: 'Cégnév',
      taxNumberLabel: 'Adószám (cég esetén)',
      deadlineLabel: 'Mikorra kellene?',
      budgetLabel: 'Tervezett keret',
      honeypotLabel: 'Weboldal',
      privacyPrefix: 'Elolvastam az ',
      privacyLink: 'adatkezelési tájékoztatót',
      privacySuffix: ', és kérem, hogy az ajánlatadáshoz kezeljétek az adataimat. *',
      marketingLabel:
        'Szívesen kapok később ajánlatot, újdonságot e-mailben. (Nem kötelező, bármikor visszavonható.)',
      submitIdle: 'Ajánlatot kérek',
      submitSending: 'Küldés…',
      sendError: 'Nem sikerült elküldeni.',
      networkError: 'Nincs kapcsolat a szerverrel.',
      emailFallback: 'Küldd el e-mailben',
      mailSubject: 'Ajánlatkérés',
      mailLabels: { name: 'Név', phone: 'Telefon', email: 'E-mail', company: 'Cég' },
    },
    rackCompare: {
      before: 'Előtte',
      after: 'Utána',
      beforeAlt: 'Előtte: kusza, lelógó patch kábelekkel teli rackszekrény',
      afterAlt: 'Utána: rendezett, kötegelt kábelezésű rackszekrény',
      ariaLabel: 'Előtte és utána kép összehasonlítása',
      ariaValueText: (pos) => `${pos} százalék az előtte képből`,
    },
    networkCompare: {
      toggleAria: 'Állapot váltása',
      before: 'Előtte',
      after: 'Utána',
      rooms: ['NAPPALI', 'KONYHA', 'DOLGOZÓ', 'HÁLÓ', 'GYEREKSZOBA', 'TERASZ'],
      beforeAria: 'Előtte: egymásra láncolt jelerősítők, több hálózatnév',
      afterAria: 'Utána: központilag kezelt TP-Link Omada hozzáférési pontok, egy hálózatnév',
      beforeStatus: 'Láncba fűzött jelerősítők, több hálózatnév, senki sem látja át.',
      afterStatus: 'Egy hálózatnév, egy központi felület, minden pont egyben kezelve.',
      note: 'Sematikus ábra.',
      homeSsid: 'Otthon',
    },
    networkTiers: {
      tiers: [
        {
          name: 'Családi ház',
          text: 'Stabil Wi-Fi minden szobában és a kertben is, egyetlen hálózatnévvel, jelerősítő-halmok nélkül.',
          brands: ['UniFi', 'TP-Link Omada'],
        },
        {
          name: 'Szálloda, vendéglátás',
          text: 'Sok vendég egyszerre, elkülönített hálózatok és központi felügyelet, hogy a recepción ne a Wi-Fi legyen a téma.',
          brands: ['HPE Aruba', 'Cisco Meraki', 'UniFi'],
        },
        {
          name: 'Luxushotel',
          text: 'Felhőből menedzselt, nagy rendelkezésre állású infrastruktúra, ahol a vendég a hibát sosem láthatja.',
          brands: ['Cisco Meraki'],
        },
      ],
      brandsAria: 'Ajánlott rendszerek',
      moreLink: 'Rackrendezés előtte–utána, valódi hibák és terepképek →',
      footStrong: 'Komplett tervezés és kivitelezés.',
      footText: 'Egyedi árazás, a részleteket személyesen vagy helyszínen egyeztetjük.',
      footCta: 'Beszéljünk róla',
    },
    rentalPricing: {
      setupLabel: 'Belépő díj',
      setupSub: 'egyszer fizeted',
      monthlyLabel: 'Havidíj',
      monthlySub: (months) => `havonta, legalább ${months} hónapig`,
      includesLabel: 'Benne van',
      included: [
        '2–3 aloldalas, statikus weboldal',
        'Domain név, regisztrációval',
        'Tárhely és üzemeltetés',
        'Havi 1 óra karbantartás',
      ],
      cta: 'Bérelni szeretnék',
      note: (hourly, months) =>
        `Fejlesztés és átalakítás: ${hourly} / megkezdett óra. A hűségidő legalább ${months} hónap. A weboldal és a domain a mi tulajdonunk marad, te a használatukat bérled. Adatbázis, időpontfoglaló és hasonló funkció nincs benne; ha ilyen kell, arra egyedi ajánlatot adunk.`,
    },
    fieldWork: {
      faultLabel: 'HIBA',
      causeLabel: 'OK ÉS MEGOLDÁS',
      faults: [
        {
          code: 'ESET 01',
          src: '/terep/zarlat.webp',
          width: 923,
          height: 692,
          alt: 'Cat6 csatlakozó bekötése, az erek között egy elszabadult árnyékolószál',
          symptom: 'Rossz volt a hálózat.',
          cause: 'A Cat6 csatlakozóban az árnyékolás egyetlen elszabadult szála zárlatot okozott.',
          mark: { left: '35.5%', top: '34%', width: '13%', height: '15%' },
        },
        {
          code: 'ESET 02',
          src: '/terep/oxidacio.webp',
          width: 487,
          height: 582,
          alt: 'Eloxidálódott, elkoszolódott Cat6 aljzat érintkezői',
          symptom: 'Nem működött a kamerarendszer, és nem tudták, miért.',
          cause: 'A szabadtéri Cat6 csatlakozó eloxidálódott. Védelem nélkül kint egy év alatt idáig jut.',
        },
      ],
      installs: {
        hotel: {
          src: '/terep/checkin.webp',
          width: 1280,
          height: 520,
          alt: 'Két érintőképernyős self check-in terminál kártyaolvasókkal egy pulton',
          title: 'Self check-in pult beüzemelése',
          place: 'Szálloda · Olaszország',
          wide: true,
        },
        build: {
          src: '/terep/kamera-kiepites.webp',
          width: 1545,
          height: 869,
          alt: 'Mennyezeti tartóra szerelt dómkamera egy alagsorban',
          title: 'Kamerarendszer kiépítése az alagsorban',
          place: 'Szálloda · Berlin',
          wide: false,
        },
        removal: {
          src: '/terep/kamera-bontas.webp',
          width: 1545,
          height: 869,
          alt: 'Régi analóg kamerák egy épület tetőperemén',
          title: 'Analóg kamerarendszer bontása',
          place: 'Szálloda · Terep',
          wide: false,
        },
      },
      electricalGallery: {
        eyebrow: 'REFERENCIA · KŐSZEG',
        lead: 'Bútorba mart, vakításmentes melegfényű LED-profilok egy kőszegi borkereskedés teljes polcrendszerében – esztétikus vezetékezéssel, láthatatlan tápegységekkel és kapcsolással.',
        items: [
          {
            src: '/terep/vilagitas-ter.webp',
            width: 1024,
            height: 576,
            alt: 'Borkereskedés megvilágított polcrendszerei sötét enteriőrben',
            title: 'Teljes üzlettér egyenletes polcvilágítása',
            place: 'Borkereskedés · Kőszeg',
            variant: 'wide',
          },
          {
            src: '/terep/vilagitas-polc.webp',
            width: 1024,
            height: 576,
            alt: 'Háromrészes borospolc melegfényű süllyesztett LED világítással',
            title: 'Háromoszlopos bemutatófal rejtett LED-profilokkal',
            place: 'Kivitelezés · Kőszeg',
            variant: 'standard',
          },
          {
            src: '/terep/vilagitas-reszlet.webp',
            width: 1024,
            height: 576,
            alt: 'Közelkép borosüvegek meleg árnyalatú felső élvilágításáról',
            title: 'Vakításmentes, pontosan pozicionált fénysáv',
            place: 'Részletfotó · 3000K',
            variant: 'standard',
          },
          {
            src: '/terep/vilagitas-allo.webp',
            width: 576,
            height: 1024,
            alt: 'Álló nézet a többszintes megvilágított borospolcról',
            title: 'Többszintes tápegység-elosztás és rejtett kábelvezetés',
            place: 'Bútorvilágítás · Kőszeg',
            variant: 'tall',
          },
        ],
      },
    },
    ongoing: {
      openLive: 'Megnézem élőben ↗',
      items: [
        {
          title: 'Rendezvény jegyoldala, a kapuig',
          status: 'Élesben működő rendszer',
          url: 'https://irottko.netlify.app',
          text: 'Egy zenés esemény teljes jegyrendszere: vásárlástól a beléptetésig, saját kezelőfelülettel.',
          done: [
            'Online kártyás fizetés és automatikus számla',
            'QR-kódos jegy Apple és Google Walletbe',
            'Beléptető szkenner, amely internet nélkül is működik',
          ],
          tags: ['React', 'Supabase', 'Barion', 'Számlázz.hu'],
        },
      ],
    },
    products: {
      tryDemo: 'Kipróbálom',
      interested: 'Érdekel',
      items: [
        {
          name: 'VoltDesk',
          image: '/terep/vilagitas-polc.webp',
          imageAlt: 'Háromrészes borospolc melegfényű süllyesztett LED világítással',
          audience: 'Szerelőcégeknek',
          status: 'Kész',
          text: 'Munkakezelő napelemes és villanyszerelő vállalkozásoknak: projektek, napi munkalap és helyszíni dokumentáció telefonon.',
          features: [
            'Fotós dokumentáció és hibajelentés',
            'Ügyfélaláírás QR-kóddal',
            'Pénzügyi modul az adminnak',
          ],
        },
        {
          name: 'QR Pincér',
          image: '/terep/checkin.webp',
          imageAlt: 'Érintőképernyős terminálok egy szállodai pulton',
          audience: 'Éttermeknek',
          status: 'Készül',
          text: 'A vendég az asztalnál beolvassa a kódot, nézi az étlapot és rendel. A pincér látja, melyik asztal mit kér.',
          features: [
            'Asztalonkénti QR-kód',
            'Pincérhívás és fizetési kérés',
            'Étlapszerkesztő, elfogyott tételek jelölése',
          ],
        },
        {
          name: 'KőszegEats',
          audience: 'Online ételrendelés',
          monogram: 'KE',
          status: 'Demó',
          demo: 'https://koszegeats.hu/',
          text: 'Helyi éttermek rendelőfelülete egy címen: a vendég választ, rendel, és követheti, hol tart a rendelése.',
          features: [
            'Napi és állandó menü, akciók',
            'Rendelés élő követése',
            'Rendeléskezelő felület az étteremnek',
          ],
        },
        {
          name: 'TheTicket',
          image: '/work/theticket-desktop.webp',
          imageAlt: 'A TheTicket jegyértékesítő felület képernyőképe',
          audience: 'Rendezvényszervezőknek',
          status: 'Demó',
          demo: 'https://theticket.hu/',
          text: 'Online jegyértékesítés koncerthez, színházhoz, fesztiválhoz vagy bármilyen eseményhez, QR-kódos beléptetéssel.',
          features: [
            'Kártyás fizetés (Stripe) vagy helyszíni',
            'QR-jegy e-mailben',
            'Apple és Google Wallet',
          ],
        },
      ],
      sideProject: {
        tag: 'Szabadidős projekt',
        name: 'Pulse',
        text: 'A világ hangulata élőben, térképen. Kísérleti vizuális projekt.',
      },
    },
    workSwitcher: {
      tablistAria: 'Referenciamunkák',
      viewGroupAria: 'Nézet választása',
      webViewLabel: 'Asztali és mobil',
      kioskLabel: 'Kioszk mód',
      desktopLabel: 'ASZTALI NÉZET',
      mobileLabel: 'MOBIL',
      openLive: 'Megnyitás élőben',
    },
    servicePage: {
      homeCrumb: 'Főoldal',
      quoteCta: 'Ajánlatkérés',
      featuresAria: 'Mit tartalmaz',
      faqTitle: 'Gyakori kérdések',
      relatedAria: 'Kapcsolódó szolgáltatások',
      proofTitles: {
        rental: 'Mennyibe kerül?',
        work: 'Élesben futó munkáink',
        tiers: 'A családi háztól a luxushotelig',
        rack: 'Rackrendezés: előtte és utána',
        rackLead:
          'Kábelrengetegben a hibát órákig keresed. Rendezett szekrényben látod, mi hova megy, és bővíteni sem rémálom.',
        rackHint: 'Húzd el a csúszkát: ugyanaz a szekrény, előtte és utána.',
        network: 'Jelerősítő-káoszból egy hálózat',
        networkLead:
          'Egy orvos házában egymásra pakolt range extenderek próbálták lefedni a lakást. Lecseréltük az egészet központilag kezelt TP-Link Omada hozzáférési pontokra.',
        networkCta: 'Nálam is ez a baj',
        faults: 'Valódi hibák a terepről',
        cameras: 'Kiépítés és bontás',
        hotel: 'Önkiszolgálás a gyakorlatban',
        terep: 'Képek a terepről',
        electrical: 'Egyedi LED- és látványvilágítás a gyakorlatban',
        ongoing: 'Frissen élesedett',
      },
    },
  },
  en: {
    header: {
      homeAria: 'homepage',
      brandLine1: 'SOFTWARE AND',
      brandLine2: 'NETWORK SOLUTIONS',
      navAria: 'Main navigation',
      quoteCta: 'Discuss a project',
      menuOpen: 'Menu',
      menuClose: 'Close',
      fullMenuAria: 'Full menu',
      menuGroups: {
        software: 'Software',
        infrastructure: 'Infrastructure',
        company: 'SA',
      },
      homeLabel: 'Home',
      imprintLabel: 'Imprint & Privacy',
      langSwitcherAria: 'Language selector',
    },
    footer: {
      tagline: 'Software Engineering · Network Infrastructure · Electrical · System Integration',
      servicesAria: 'Services',
      quoteCta: 'Discuss a project ↗',
      location: 'Kőszeg, Hungary · Austria',
      copyrightSuffix: 'All rights reserved.',
      imprint: 'Imprint',
      privacy: 'Privacy Policy',
      cookies: 'Cookies',
    },
    backToTop: {
      ariaLabel: 'Back to top',
    },
    consent: {
      title: 'Cookies & visit analytics',
      body: 'If you consent, we store a random visitor ID to understand which pages you visit and which buttons you click. If you submit a quote request, this is linked to your inquiry. Everything works normally if you decline.',
      details: 'Details',
      reject: 'Decline',
      accept: 'Accept',
      settings: 'Cookie settings',
    },
    contactBand: {
      eyebrow: 'NEXT STEP',
      title: 'Tell us what needs to work. We will engineer the solution.',
      cta: 'Request a quote',
    },
    quote: {
      metaTitle: 'Request a quote: Software, Networks, Electrical | SA',
      metaDescription:
        'Request a custom quote for bespoke software, web applications, network cabling, enterprise Wi-Fi, IP cameras or electrical & LED lighting in Hungary and Austria.',
      metaKeywords: ['software development quote', 'network installation quote', 'electrical contractor quote', 'IT infrastructure inquiry'],
      eyebrow: 'PROJECT INQUIRY',
      h1: 'Tell us',
      h1Accent: 'what you need.',
      lead: 'The clearer your description, the more accurate our proposal. Before any work begins, you receive a written technical scope and fixed estimate.',
      doneTitle: 'Received.',
      doneText: 'Your inquiry has been logged. We will reach out shortly via the contact details you provided.',
      legend: 'How can we help?',
      serviceOptionLabels: {
        'Bérelhető weboldal': 'Website rental',
        'Weboldal / landing': 'Website / landing page',
        Webalkalmazás: 'Web application',
        Integráció: 'System integration',
        Automatizálás: 'Automation',
        'Hálózat, kábelezés': 'Network & cabling',
        'Wi-Fi': 'Enterprise Wi-Fi',
        Kamerarendszer: 'IP cameras',
        'Villanyszerelés, világítás': 'Electrical & lighting',
        Hibakeresés: 'Troubleshooting',
        Üzemeltetés: 'Operations & support',
        'Még nem tudom': 'Not sure yet',
      },
      rentalSummary:
        'Website rental: {setup} setup fee, {monthly}/month, development {hourly} per started hour, {months}-month minimum term.',
      rentalDetails: 'Details',
      domainLabel: 'Which domain name would you like?',
      domainPlaceholder: 'e.g. yourcompany.com',
      messageLabel: 'Describe the task or problem *',
      messagePlaceholder:
        'E.g.: Wi-Fi keeps dropping in our 40-room hotel, and we would like online booking too. Timeline: spring.',
      trustTitle: 'What to expect',
      trustItems: [
        'Reply within one business day',
        '7 systems running in production',
        'Kőszeg · Hungary and Austria',
        'Written technical scope and quote before work begins',
      ],
      trustEmailLabel: 'Prefer email?',
      nameLabel: 'Name *',
      phoneLabel: 'Phone number *',
      emailLabel: 'Email *',
      moreSummary: 'Company details, deadline, budget (optional)',
      cityLabel: 'City / location',
      companyLabel: 'Company name',
      taxNumberLabel: 'VAT / Tax ID (for businesses)',
      deadlineLabel: 'Target timeline',
      budgetLabel: 'Estimated budget',
      honeypotLabel: 'Website',
      privacyPrefix: 'I have read the ',
      privacyLink: 'privacy notice',
      privacySuffix: ' and consent to the processing of my data to prepare a quote. *',
      marketingLabel:
        'I would like to receive occasional updates and offers by email. (Optional, revocable at any time.)',
      submitIdle: 'Send inquiry',
      submitSending: 'Sending…',
      sendError: 'Could not send inquiry.',
      networkError: 'Unable to reach the server.',
      emailFallback: 'Send by email instead',
      mailSubject: 'Project Inquiry',
      mailLabels: { name: 'Name', phone: 'Phone', email: 'Email', company: 'Company' },
    },
    rackCompare: {
      before: 'Before',
      after: 'After',
      beforeAlt: 'Before: tangled network rack with hanging patch cables',
      afterAlt: 'After: cleanly bundled and labeled enterprise network rack',
      ariaLabel: 'Before and after rack comparison',
      ariaValueText: (pos) => `${pos} percent of before image`,
    },
    networkCompare: {
      toggleAria: 'Switch view',
      before: 'Before',
      after: 'After',
      rooms: ['LIVING', 'KITCHEN', 'OFFICE', 'BEDROOM', 'KIDS', 'TERRACE'],
      beforeAria: 'Before: daisy-chained range extenders and multiple Wi-Fi SSIDs',
      afterAria: 'After: centrally managed TP-Link Omada access points with one seamless SSID',
      beforeStatus: 'Chained repeaters, multiple network names, unpredictable handoffs.',
      afterStatus: 'One unified network name, centralized management, seamless roaming.',
      note: 'Schematic diagram.',
      homeSsid: 'Home',
    },
    networkTiers: {
      tiers: [
        {
          name: 'Private Residence',
          text: 'Reliable Wi-Fi in every room and out to the terrace under one network name — no repeater clutter.',
          brands: ['UniFi', 'TP-Link Omada'],
        },
        {
          name: 'Hotel & Hospitality',
          text: 'High guest density, isolated VLANs, and central monitoring so reception never deals with Wi-Fi complaints.',
          brands: ['HPE Aruba', 'Cisco Meraki', 'UniFi'],
        },
        {
          name: 'Luxury Hotel',
          text: 'Cloud-managed, high-availability infrastructure where connectivity operates invisibly without downtime.',
          brands: ['Cisco Meraki'],
        },
      ],
      brandsAria: 'Recommended platforms',
      moreLink: 'Rack cleanup before & after, real field faults & photos →',
      footStrong: 'End-to-end design and deployment.',
      footText: 'Tailored pricing based on an on-site or architectural review.',
      footCta: 'Discuss your setup',
    },
    rentalPricing: {
      setupLabel: 'Onboarding fee',
      setupSub: 'one-time payment',
      monthlyLabel: 'Monthly fee',
      monthlySub: (months) => `per month, ${months}-month minimum`,
      includesLabel: 'Included',
      included: [
        '2–3 page fast static website',
        'Domain registration included',
        'Managed hosting & uptime',
        '1 hour monthly maintenance',
      ],
      cta: 'Choose rental plan',
      note: (hourly, months) =>
        `Additional development and changes: ${hourly} per started hour. Minimum commitment is ${months} months. The codebase and domain remain our property while you lease full operational use. Databases, booking engines, or custom integrations are quoted separately.`,
    },
    fieldWork: {
      faultLabel: 'SYMPTOM',
      causeLabel: 'ROOT CAUSE & FIX',
      faults: [
        {
          code: 'CASE 01',
          src: '/terep/zarlat.webp',
          width: 923,
          height: 692,
          alt: 'Cat6 connector termination with a loose shielding strand causing a short',
          symptom: 'Intermittent network dropouts.',
          cause: 'A single stray shielding strand inside the Cat6 termination shorted across two conductors.',
          mark: { left: '35.5%', top: '34%', width: '13%', height: '15%' },
        },
        {
          code: 'CASE 02',
          src: '/terep/oxidacio.webp',
          width: 487,
          height: 582,
          alt: 'Corroded outdoor Cat6 keystone contacts',
          symptom: 'IP camera offline without obvious cause.',
          cause: 'Unprotected outdoor Cat6 socket oxidized completely within one year of weather exposure.',
        },
      ],
      installs: {
        hotel: {
          src: '/terep/checkin.webp',
          width: 1280,
          height: 520,
          alt: 'Two touchscreen self check-in terminals with card readers on a hotel counter',
          title: 'Self check-in counter commissioning',
          place: 'Hotel · Italy',
          wide: true,
        },
        build: {
          src: '/terep/kamera-kiepites.webp',
          width: 1545,
          height: 869,
          alt: 'Ceiling-mounted IP dome camera in a hotel basement',
          title: 'Basement IP camera deployment',
          place: 'Hotel · Berlin',
          wide: false,
        },
        removal: {
          src: '/terep/kamera-bontas.webp',
          width: 1545,
          height: 869,
          alt: 'Legacy analog cameras mounted on a building facade',
          title: 'Legacy analog camera decommissioning',
          place: 'Hotel · Field',
          wide: false,
        },
      },
      electricalGallery: {
        eyebrow: 'PROJECT · KŐSZEG WINE SHOP',
        lead: 'Flush-milled aluminum LED channels across an entire bespoke wine shop display system—warm glare-free illumination with concealed drivers, clean cabling, and unified switching.',
        items: [
          {
            src: '/terep/vilagitas-ter.webp',
            width: 1024,
            height: 576,
            alt: 'Illuminated custom wine shop shelving across the retail interior',
            title: 'Full interior retail display illumination',
            place: 'Wine shop · Kőszeg',
            variant: 'wide',
          },
          {
            src: '/terep/vilagitas-polc.webp',
            width: 1024,
            height: 576,
            alt: 'Three-bay oak wine display with recessed warm LED lighting',
            title: 'Three-bay display wall with recessed LED channels',
            place: 'Installation · Kőszeg',
            variant: 'standard',
          },
          {
            src: '/terep/vilagitas-reszlet.webp',
            width: 1024,
            height: 576,
            alt: 'Close-up of wine bottles lit from above by warm recessed LED strip',
            title: 'Glare-free warm accent distribution',
            place: 'Detail · 3000K warm LED',
            variant: 'standard',
          },
          {
            src: '/terep/vilagitas-allo.webp',
            width: 576,
            height: 1024,
            alt: 'Vertical view of multi-tier illuminated wine shelving',
            title: 'Multi-tier concealed power routing & drivers',
            place: 'Architectural lighting · Kőszeg',
            variant: 'tall',
          },
        ],
      },
    },
    ongoing: {
      openLive: 'View live ↗',
      items: [
        {
          title: 'Live event ticketing, all the way to the gate',
          status: 'Production system',
          url: 'https://irottko.netlify.app',
          text: 'Complete ticketing pipeline for a live music event: online checkout, automated invoicing, and gate scanning.',
          done: [
            'Online card checkout & automated invoice generation',
            'QR tickets compatible with Apple and Google Wallet',
            'Offline-capable gate entry scanner',
          ],
          tags: ['React', 'Supabase', 'Barion', 'Számlázz.hu'],
        },
      ],
    },
    products: {
      tryDemo: 'Open demo',
      interested: 'Inquire',
      items: [
        {
          name: 'VoltDesk',
          image: '/terep/vilagitas-polc.webp',
          imageAlt: 'Three-section wine shelf with warm recessed LED lighting',
          audience: 'Field & electrical teams',
          status: 'Ready',
          text: 'Operations CRM and job log built for solar and electrical contractors: projects, daily sheets, and mobile site documentation.',
          features: [
            'Photo site logs & fault reporting',
            'QR-based customer sign-off',
            'Back-office financial module',
          ],
        },
        {
          name: 'QR Pincér',
          image: '/terep/checkin.webp',
          imageAlt: 'Touchscreen terminals on a hotel counter',
          audience: 'Hospitality',
          status: 'In progress',
          text: 'Guests scan a table QR code, browse the menu, and place orders directly while staff track table requests in real time.',
          features: [
            'Per-table QR ordering',
            'Waiter call & bill request',
            'Live menu & stock toggles',
          ],
        },
        {
          name: 'KőszegEats',
          audience: 'Local food ordering',
          monogram: 'KE',
          status: 'Demo',
          demo: 'https://koszegeats.hu/',
          text: 'Unified local restaurant ordering portal: guests browse daily menus, place orders, and track preparation status live.',
          features: [
            'Daily specials & permanent menus',
            'Live order status tracking',
            'Dedicated kitchen & order dashboard',
          ],
        },
        {
          name: 'TheTicket',
          image: '/work/theticket-desktop.webp',
          imageAlt: 'Screenshot of TheTicket ticketing interface',
          audience: 'Event organizers',
          status: 'Demo',
          demo: 'https://theticket.hu/',
          text: 'End-to-end online ticketing for concerts, theater, and festivals with instant QR code delivery and gate verification.',
          features: [
            'Stripe card payments & box-office mode',
            'Automated QR ticket emails',
            'Apple & Google Wallet passes',
          ],
        },
      ],
      sideProject: {
        tag: 'Experimental project',
        name: 'Pulse',
        text: 'A live global mood map built as an independent interactive visualization experiment.',
      },
    },
    workSwitcher: {
      tablistAria: 'Selected projects',
      viewGroupAria: 'Select view',
      webViewLabel: 'Desktop & mobile',
      kioskLabel: 'Kiosk mode',
      desktopLabel: 'DESKTOP VIEW',
      mobileLabel: 'MOBILE',
      openLive: 'Open live site',
    },
    servicePage: {
      homeCrumb: 'Home',
      quoteCta: 'Request a quote',
      featuresAria: 'What is included',
      faqTitle: 'Frequently asked questions',
      relatedAria: 'Related services',
      proofTitles: {
        rental: 'Transparent pricing',
        work: 'Live systems in production',
        tiers: 'From private homes to luxury hotels',
        rack: 'Rack remediation: before & after',
        rackLead:
          'In tangled cabling, diagnosing a single fault takes hours. In a structured rack, every port is documented and ready to expand.',
        rackHint: 'Drag the slider: the exact same cabinet, before and after.',
        network: 'From repeater chaos to one network',
        networkLead:
          'A private residence tried to cover every floor with stacked range extenders. We replaced the patchwork with centrally managed TP-Link Omada access points.',
        networkCta: 'Fix my network too',
        faults: 'Real faults from the field',
        cameras: 'Deployment & decommissioning',
        hotel: 'Self-service in real operation',
        terep: 'Field documentation',
        electrical: 'Custom LED & architectural lighting in practice',
        ongoing: 'Recently launched',
      },
    },
  },
  de: {
    header: {
      homeAria: 'Startseite',
      brandLine1: 'SOFTWARE AND',
      brandLine2: 'NETWORK SOLUTIONS',
      navAria: 'Hauptnavigation',
      quoteCta: 'Projekt anfragen',
      menuOpen: 'Menü',
      menuClose: 'Schließen',
      fullMenuAria: 'Gesamtes Menü',
      menuGroups: {
        software: 'Software',
        infrastructure: 'Infrastruktur',
        company: 'SA',
      },
      homeLabel: 'Startseite',
      imprintLabel: 'Impressum & Datenschutz',
      langSwitcherAria: 'Sprachauswahl',
    },
    footer: {
      tagline: 'Softwareentwicklung · Netzwerkinfrastruktur · Elektrotechnik · Systemintegration',
      servicesAria: 'Leistungen',
      quoteCta: 'Projekt anfragen ↗',
      location: 'Kőszeg, Ungarn · Österreich',
      copyrightSuffix: 'Alle Rechte vorbehalten.',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
      cookies: 'Cookies',
    },
    backToTop: {
      ariaLabel: 'Nach oben scrollen',
    },
    consent: {
      title: 'Cookies & Besuchsanalyse',
      body: 'Mit Ihrer Einwilligung speichern wir eine zufällige Besucher-ID, um Seitenaufrufe und Klicks auszuwerten. Bei einer Angebotsanfrage wird dies Ihrer Anfrage zugeordnet. Bei Ablehnung funktioniert die Website uneingeschränkt weiter.',
      details: 'Details',
      reject: 'Ablehnen',
      accept: 'Akzeptieren',
      settings: 'Cookie-Einstellungen',
    },
    contactBand: {
      eyebrow: 'NÄCHSTER SCHRITT',
      title: 'Schildern Sie uns Ihr Ziel. Wir entwickeln die Lösung.',
      cta: 'Angebot anfordern',
    },
    quote: {
      metaTitle: 'Anfrage: Software, Netzwerk, Elektrotechnik | SA',
      metaDescription:
        'Unverbindliches Angebot für individuelle Software, Webanwendungen, strukturierte Verkabelung, Enterprise-WLAN, IP-Kameras oder Elektrotechnik & LED-Licht in Österreich und Ungarn.',
      metaKeywords: ['Softwareentwicklung Angebot', 'Netzwerkinstallation Österreich', 'Elektrotechnik LED Beleuchtung', 'IT Infrastruktur Anfrage'],
      eyebrow: 'PROJEKTANFRAGE',
      h1: 'Beschreiben Sie,',
      h1Accent: 'was Sie brauchen.',
      lead: 'Je konkreter Ihre Beschreibung, desto präziser unsere Kalkulation. Vor Projektstart erhalten Sie ein klares technisches Konzept samt Festpreisangebot.',
      doneTitle: 'Erhalten.',
      doneText: 'Ihre Anfrage wurde gespeichert. Wir melden uns in Kürze über die angegebenen Kontaktdaten.',
      legend: 'Wobei dürfen wir unterstützen?',
      serviceOptionLabels: {
        'Bérelhető weboldal': 'Website zur Miete',
        'Weboldal / landing': 'Website / Landingpage',
        Webalkalmazás: 'Webanwendung',
        Integráció: 'Systemintegration',
        Automatizálás: 'Automatisierung',
        'Hálózat, kábelezés': 'Netzwerk & Verkabelung',
        'Wi-Fi': 'Enterprise WLAN',
        Kamerarendszer: 'IP-Kamerasysteme',
        'Villanyszerelés, világítás': 'Elektrotechnik & Licht',
        Hibakeresés: 'Fehlersuche',
        Üzemeltetés: 'Betrieb & Support',
        'Még nem tudom': 'Noch unsicher',
      },
      rentalSummary:
        'Website-Miete: {setup} Einrichtungsgebühr, {monthly}/Monat, Weiterentwicklung {hourly} je angefangene Stunde, {months} Monate Mindestlaufzeit.',
      rentalDetails: 'Details',
      domainLabel: 'Welche Domain wünschen Sie sich?',
      domainPlaceholder: 'z. B. ihrbetrieb.at',
      messageLabel: 'Aufgabe oder Problemstellung *',
      messagePlaceholder:
        'Z. B.: In unserem Hotel mit 40 Zimmern bricht das WLAN ab, und wir möchten auch Online-Buchung. Zeitrahmen: Frühjahr.',
      trustTitle: 'Womit Sie rechnen können',
      trustItems: [
        'Antwort innerhalb eines Werktages',
        '7 Systeme im Produktivbetrieb',
        'Kőszeg · Ungarn und Österreich',
        'Schriftlicher technischer Umfang und Angebot vor Arbeitsbeginn',
      ],
      trustEmailLabel: 'Lieber per E-Mail?',
      nameLabel: 'Name *',
      phoneLabel: 'Telefonnummer *',
      emailLabel: 'E-Mail *',
      moreSummary: 'Firmendaten, Zeitrahmen, Budget (optional)',
      cityLabel: 'Ort / Stadt',
      companyLabel: 'Unternehmen',
      taxNumberLabel: 'UID / Steuernummer',
      deadlineLabel: 'Gewünschter Termin',
      budgetLabel: 'Geplantes Budget',
      honeypotLabel: 'Website',
      privacyPrefix: 'Ich habe die ',
      privacyLink: 'Datenschutzerklärung',
      privacySuffix: ' gelesen und bin mit der Verarbeitung meiner Daten zur Angebotserstellung einverstanden. *',
      marketingLabel:
        'Ich möchte gelegentlich Informationen und Angebote per E-Mail erhalten. (Optional, jederzeit widerrufbar.)',
      submitIdle: 'Anfrage absenden',
      submitSending: 'Wird gesendet…',
      sendError: 'Senden fehlgeschlagen.',
      networkError: 'Keine Verbindung zum Server.',
      emailFallback: 'Per E-Mail senden',
      mailSubject: 'Projektanfrage',
      mailLabels: { name: 'Name', phone: 'Telefon', email: 'E-Mail', company: 'Firma' },
    },
    rackCompare: {
      before: 'Vorher',
      after: 'Nachher',
      beforeAlt: 'Vorher: unübersichtlicher Netzwerkschrank mit hängenden Patchkabeln',
      afterAlt: 'Nachher: sauber gebündelter und dokumentierter Netzwerkschrank',
      ariaLabel: 'Vorher-Nachher-Vergleich Netzwerkschrank',
      ariaValueText: (pos) => `${pos} Prozent des Vorher-Bildes`,
    },
    networkCompare: {
      toggleAria: 'Ansicht wechseln',
      before: 'Vorher',
      after: 'Nachher',
      rooms: ['WOHNZIMMER', 'KÜCHE', 'BÜRO', 'SCHLAFZ.', 'KINDERZ.', 'TERRASSE'],
      beforeAria: 'Vorher: hintereinandergeschaltete WLAN-Repeater mit mehreren Netzwerknamen',
      afterAria: 'Nachher: zentral verwaltete TP-Link Omada Access Points mit einer einheitlichen SSID',
      beforeStatus: 'Kaskadierte Repeater, mehrere WLAN-Namen, instabile Übergaben.',
      afterStatus: 'Ein Netzwerkname, zentrale Verwaltung, nahtloses Roaming im gesamten Gebäude.',
      note: 'Schematische Darstellung.',
      homeSsid: 'Home',
    },
    networkTiers: {
      tiers: [
        {
          name: 'Einfamilienhaus',
          text: 'Stabiles WLAN in jedem Raum bis auf die Terrasse – mit einer einzigen SSID und ohne Repeater-Chaos.',
          brands: ['UniFi', 'TP-Link Omada'],
        },
        {
          name: 'Hotel & Gastronomie',
          text: 'Viele gleichzeitige Gäste, getrennte VLANs und zentrales Monitoring, damit WLAN an der Rezeption kein Thema mehr ist.',
          brands: ['HPE Aruba', 'Cisco Meraki', 'UniFi'],
        },
        {
          name: 'Luxushotel',
          text: 'Cloud-verwaltete Hochverfügbarkeits-Infrastruktur, bei der Gäste Ausfälle gar nicht erst bemerken.',
          brands: ['Cisco Meraki'],
        },
      ],
      brandsAria: 'Empfohlene Systeme',
      moreLink: 'Rack-Sanierung Vorher–Nachher, reale Fehlerbilder & Einsatzfotos →',
      footStrong: 'Planung und Umsetzung aus einer Hand.',
      footText: 'Individuelle Kalkulation nach Vor-Ort-Begehung oder Planungsgespräch.',
      footCta: 'Projekt besprechen',
    },
    rentalPricing: {
      setupLabel: 'Startgebühr',
      setupSub: 'einmalig',
      monthlyLabel: 'Monatspauschale',
      monthlySub: (months) => `monatlich, mindestens ${months} Monate`,
      includesLabel: 'Inklusive',
      included: [
        'Statische Website mit 2–3 Unterseiten',
        'Domain-Registrierung inklusive',
        'Hosting & technischer Betrieb',
        '1 Stunde Wartung pro Monat',
      ],
      cta: 'Mietmodell anfragen',
      note: (hourly, months) =>
        `Erweiterungen und Anpassungen: ${hourly} je angefangene Stunde. Mindestlaufzeit ${months} Monate. Codebasis und Domain bleiben in unserem Eigentum, Sie mieten die vollständige Nutzung. Datenbanken, Buchungssysteme oder Sonderfunktionen werden individuell angeboten.`,
    },
    fieldWork: {
      faultLabel: 'FEHLERBILD',
      causeLabel: 'URSACHE & LÖSUNG',
      faults: [
        {
          code: 'FALL 01',
          src: '/terep/zarlat.webp',
          width: 923,
          height: 692,
          alt: 'Cat6-Steckermontage mit loser Schirmungsader als Kurzschlussursache',
          symptom: 'Sporadische Netzwerkausfälle.',
          cause: 'Eine einzige lose Ader der Schirmung im Cat6-Stecker verursachte einen Kurzschluss.',
          mark: { left: '35.5%', top: '34%', width: '13%', height: '15%' },
        },
        {
          code: 'FALL 02',
          src: '/terep/oxidacio.webp',
          width: 487,
          height: 582,
          alt: 'Korrodierte Kontakte einer ungeschützten Außen-Cat6-Buchse',
          symptom: 'Ausfall einer Außenkamera ohne erkennbare Ursache.',
          cause: 'Ungeschützte Cat6-Steckverbindung im Außenbereich innerhalb eines Jahres stark oxidiert.',
        },
      ],
      installs: {
        hotel: {
          src: '/terep/checkin.webp',
          width: 1280,
          height: 520,
          alt: 'Zwei Self-Check-in-Terminals mit Kartenlesern auf einer Hotelrezeption',
          title: 'Inbetriebnahme Self-Check-in-Terminals',
          place: 'Hotel · Italien',
          wide: true,
        },
        build: {
          src: '/terep/kamera-kiepites.webp',
          width: 1545,
          height: 869,
          alt: 'Deckenmontierte IP-Dome-Kamera in einem Hoteluntergeschoss',
          title: 'IP-Kamerainstallation im Untergeschoss',
          place: 'Hotel · Berlin',
          wide: false,
        },
        removal: {
          src: '/terep/kamera-bontas.webp',
          width: 1545,
          height: 869,
          alt: 'Demontage veralteter Analogkameras an einer Gebäudefassade',
          title: 'Rückbau veralteter Analogkameras',
          place: 'Hotel · Außeneinsatz',
          wide: false,
        },
      },
      electricalGallery: {
        eyebrow: 'REFERENZ · WEINFACHHANDEL KŐSZEG',
        lead: 'Flächenbündig eingefräste Aluminium-LED-Profile für die gesamte Regalanlage eines Weinfachgeschäfts – blendfreies warmes Licht mit unsichtbarer Kabelführung und zentraler Schaltung.',
        items: [
          {
            src: '/terep/vilagitas-ter.webp',
            width: 1024,
            height: 576,
            alt: 'Beleuchtete Weinregalanlage im gesamten Verkaufsraum',
            title: 'Gleichmäßige Ausleuchtung des gesamten Verkaufsraums',
            place: 'Weinhandlung · Kőszeg',
            variant: 'wide',
          },
          {
            src: '/terep/vilagitas-polc.webp',
            width: 1024,
            height: 576,
            alt: 'Dreiteilige Regalsektion mit warmweißer LED-Beleuchtung',
            title: 'Dreiteilige Präsentationswand mit eingelassenen LED-Profilen',
            place: 'Umsetzung · Kőszeg',
            variant: 'standard',
          },
          {
            src: '/terep/vilagitas-reszlet.webp',
            width: 1024,
            height: 576,
            alt: 'Detailaufnahme der warm ausgeleuchteten Weinflaschen im Holzregal',
            title: 'Blendfreie Akzentbeleuchtung ohne sichtbare Lichtpunkte',
            place: 'Detail · 3000K Warmweiß',
            variant: 'standard',
          },
          {
            src: '/terep/vilagitas-allo.webp',
            width: 576,
            height: 1024,
            alt: 'Hochformat-Ansicht der mehrstöckigen beleuchteten Regale',
            title: 'Mehrstufige Stromversorgung und verdeckte Netzteile',
            place: 'Möbel- & Objektlicht · Kőszeg',
            variant: 'tall',
          },
        ],
      },
    },
    ongoing: {
      openLive: 'Live ansehen ↗',
      items: [
        {
          title: 'Event-Ticketing bis zum Einlass',
          status: 'Im Produktiveinsatz',
          url: 'https://irottko.netlify.app',
          text: 'Komplettes Ticketsystem für eine Musikveranstaltung: vom Online-Kauf über automatische Rechnungsstellung bis zum Gate-Scanner.',
          done: [
            'Online-Kartenzahlung & automatische Rechnungsstellung',
            'QR-Tickets für Apple und Google Wallet',
            'Offline-fähiger Einlass-Scanner am Eingang',
          ],
          tags: ['React', 'Supabase', 'Barion', 'Számlázz.hu'],
        },
      ],
    },
    products: {
      tryDemo: 'Demo öffnen',
      interested: 'Anfragen',
      items: [
        {
          name: 'VoltDesk',
          image: '/terep/vilagitas-polc.webp',
          imageAlt: 'Dreiteiliges Weinregal mit warmweißer Einbau-LED-Beleuchtung',
          audience: 'Montage- & Elektrobetriebe',
          status: 'Fertig',
          text: 'Auftrags-CRM und Baustellentagebuch für Solar- und Elektrofachbetriebe: Projekte, Tagesberichte und mobile Fotodokumentation.',
          features: [
            'Fotodokumentation & Mängelerfassung',
            'Kundenunterschrift per QR-Code',
            'Finanzmodul für die Verwaltung',
          ],
        },
        {
          name: 'QR Pincér',
          image: '/terep/checkin.webp',
          imageAlt: 'Touchscreen-Terminals an einer Hoteltheke',
          audience: 'Gastronomie',
          status: 'In Arbeit',
          text: 'Gäste scannen den Tisch-QR-Code, sehen die Speisekarte und bestellen direkt – der Service behält alle Tische im Blick.',
          features: [
            'Tischbezogene QR-Bestellung',
            'Kellnerruf & Zahlungsanforderung',
            'Kartenpflege mit Echtzeit-Verfügbarkeit',
          ],
        },
        {
          name: 'KőszegEats',
          audience: 'Lokale Essensbestellung',
          monogram: 'KE',
          status: 'Demo',
          demo: 'https://koszegeats.hu/',
          text: 'Zentrale Bestellplattform für lokale Restaurants: Gäste wählen Tagesmenüs, bestellen online und verfolgen den Status live.',
          features: [
            'Tagesmenüs & Standardkarte',
            'Live-Bestellverfolgung',
            'Küchen- & Bestell-Dashboard',
          ],
        },
        {
          name: 'TheTicket',
          image: '/work/theticket-desktop.webp',
          imageAlt: 'Screenshot der TheTicket-Ticketoberfläche',
          audience: 'Veranstalter',
          status: 'Demo',
          demo: 'https://theticket.hu/',
          text: 'Online-Ticketverkauf für Konzerte, Theater und Festivals mit sofortigem QR-Versand und Einlasskontrolle.',
          features: [
            'Stripe-Kartenzahlung & Abendkasse',
            'Automatischer QR-Ticketversand',
            'Apple & Google Wallet Pässe',
          ],
        },
      ],
      sideProject: {
        tag: 'Freizeitprojekt',
        name: 'Pulse',
        text: 'Eine globale Stimmungs-Livekarte als interaktives Visualisierungs-Experiment.',
      },
    },
    workSwitcher: {
      tablistAria: 'Referenzprojekte',
      viewGroupAria: 'Ansicht wählen',
      webViewLabel: 'Desktop & Mobil',
      kioskLabel: 'Kiosk-Modus',
      desktopLabel: 'DESKTOP-ANSICHT',
      mobileLabel: 'MOBIL',
      openLive: 'Live öffnen',
    },
    servicePage: {
      homeCrumb: 'Startseite',
      quoteCta: 'Angebot anfordern',
      featuresAria: 'Leistungsumfang',
      faqTitle: 'Häufige Fragen',
      relatedAria: 'Verwandte Leistungen',
      proofTitles: {
        rental: 'Transparente Konditionen',
        work: 'Systeme im Live-Betrieb',
        tiers: 'Vom Privathaus bis zum Luxushotel',
        rack: 'Netzwerkschrank-Sanierung: Vorher & Nachher',
        rackLead:
          'Im Kabelsalat dauert jede Fehlersuche Stunden. In einem sauber strukturierten Rack ist jeder Port sofort nachvollziehbar und erweiterbar.',
        rackHint: 'Schieberegler ziehen: derselbe Schrank, vorher und nachher.',
        network: 'Vom Repeater-Chaos zu einem Netzwerk',
        networkLead:
          'In einem Wohnhaus versuchten kaskadierte Repeater jede Etage abzudecken. Wir haben das Flickwerk durch zentral verwaltete TP-Link Omada Access Points ersetzt.',
        networkCta: 'Auch mein Netzwerk lösen',
        faults: 'Reale Fehler aus der Praxis',
        cameras: 'Aufbau & Rückbau',
        hotel: 'Self-Service im Praxiseinsatz',
        terep: 'Einblicke aus dem Einsatz',
        electrical: 'Individuelle LED- & Architekturbeleuchtung in der Praxis',
        ongoing: 'Kürzlich gestartet',
      },
    },
  },
}
