import type { Locale } from './config'

export type AboutDictionary = {
  metaTitle: string
  metaDescription: string
  crumbsHome: string
  crumbsCurrent: string
  eyebrow: string
  h1: string
  h1Accent: string
  lead1: string
  lead2: string
  cta: string
  basicCaption: string
  basicAria: string
  pathEyebrow: string
  pathTitle: string
  milestones: { line: number; date: string; title: string; text: string }[]
  sitesEyebrow: string
  sitesTitle: string
  sitesNote: string
  places: {
    country: string
    hotels: { site: string; city: string; work: string; scope?: string[] }[]
  }[]
  photo1Alt: string
  photo1Caption: string
  photo2Alt: string
  photo2Caption: string
  ownEyebrow: string
  ownTitle: string
  own: { name: string; url: string; image: string; text: string; alt: string }[]
  aiEyebrow: string
  aiTitle: string
  aiCopy1: string
  aiCopy2: string
}

export const ABOUT_COPY: Record<Locale, AboutDictionary> = {
  hu: {
    metaTitle: 'Rólunk | SA Software',
    metaDescription:
      'Az SA Software háttere: Commodore és BASIC, PC Guru-cikkek, szoftverfordítás, hálózat- és kameraépítés, ma egyedi webalkalmazások.',
    crumbsHome: 'Főoldal',
    crumbsCurrent: 'Rólunk',
    eyebrow: 'Az SA Software mögött',
    h1: 'Nem most',
    h1Accent: 'kezdődött.',
    lead1:
      'Az első programjaimat Commodore 16-on írtam. Ma egyedi webalkalmazásokat fejlesztek és hálózatokat építek, a családi háztól a szállodáig.',
    lead2:
      'Nálam ez nem két külön szakma: egy jól működő rendszer alatt stabil hálózat is van, és mindkettőért ugyanaz felel.',
    cta: 'Beszéljünk a projektedről',
    basicCaption: 'Minden itt kezdődött!',
    basicAria:
      'Commodore 16 BASIC program, amely keretet, koncentrikus köröket, egy ponton átmenő vonalakat és a Commodore 16 feliratot rajzolja ki',
    pathEyebrow: 'AZ ÚT',
    pathTitle: 'A BASIC-től a webalkalmazásig.',
    milestones: [
      {
        line: 10,
        date: '1980-as évek vége',
        title: 'Commodore 16 és BASIC',
        text: 'Általános iskolai számítástechnika-szakkör: egyszerű programok, körök, négyzetek, színek. Játéknak indult, a kíváncsiság azóta is megvan.',
      },
      {
        line: 20,
        date: '1990-es évek',
        title: 'PC-k és a PC Guru',
        text: '286, 386, majd Pentium. Az autós játékok érdekeltek a legjobban, és több cikkem jelent meg a nyomtatott PC Guruban.',
      },
      {
        line: 30,
        date: 'Windows-korszak',
        title: 'Magyarítás és etikus hackelés',
        text: 'Magyar változat nélküli programokat fordítottam le és osztottam meg. Közben azt kutattam, hogyan épül fel egy rendszer, hol sebezhető, és hogyan lehet biztonságosabb.',
      },
      {
        line: 40,
        date: '2000-es évek eleje',
        title: 'Kábel és képesítés',
        text: 'Eredeti szakmám villanyszerelő, építkezéseken LAN-hálózatok kiépítésében is részt vettem. Kétéves szoftver- és hálózatüzemeltetési képzés, magyar és angol képesítéssel.',
      },
      {
        line: 50,
        date: 'Wi-Fi és IP-korszak',
        title: 'Profi hálózatok',
        text: 'Wi-Fi tervezés és finomhangolás, majd egy osztrák hálózati kommunikációs cégnél strukturált kábelezés és IP-kamerák. Itt tanultam meg, hogy a terv a helyszínen vizsgázik.',
      },
      {
        line: 60,
        date: 'Ma',
        title: 'Webes rendszerek',
        text: 'Egy androidos kitérő után egyedi webalkalmazások: adatbázis, API-k, fizetés és számlázás, adminfelület.',
      },
    ],
    sitesEyebrow: 'TEREPEN',
    sitesTitle: 'Helyszínek, ahol dolgoztam.',
    sitesNote:
      'Ezek egy részén korábbi munkáltatóm projektcsapatának tagjaként vettem részt. A lista a saját szakmai közreműködésemet mutatja.',
    places: [
      {
        country: 'Olaszország',
        hotels: [
          {
            site: 'Szálloda',
            city: 'Garda-tó',
            work: 'Komplett rendszer, a tervezéstől az átadásig',
            scope: [
              'Hálózatterv draw.io-ban',
              'Anyagfelmérés',
              'CAT7 az IPTV-nek és az AP-knek',
              '6 patch panel, teljes bemérés',
              'TV-k és kamerák',
              '100 V-os hangrendszer',
            ],
          },
        ],
      },
      {
        country: 'Németország',
        hotels: [
          { site: 'InterContinental', city: 'Berlin', work: 'Beltéri és kültéri kamerarendszer, az alagsorban is' },
          { site: 'InterContinental', city: 'Frankfurt', work: 'Biztonsági kamerarendszer kiépítése' },
          { site: 'Kempinski', city: 'Frankfurt', work: 'Informatikai rendszer átállítása új rendszerre' },
          { site: 'Hilton', city: 'Több helyszín', work: 'Hálózati infrastruktúra kiépítése és fejlesztése' },
          { site: 'Holiday Inn', city: 'Több helyszín', work: 'Informatikai és hálózati projektek' },
        ],
      },
      {
        country: 'Ausztria',
        hotels: [
          { site: 'Crowne Plaza', city: 'Bécs', work: 'Kamerarendszer fejlesztése' },
          { site: 'Hilton', city: 'Bécs', work: 'Hálózati infrastruktúra kiépítése és fejlesztése' },
        ],
      },
      {
        country: 'Magyarország',
        hotels: [
          { site: 'InterContinental', city: 'Budapest', work: 'Működő rack rendezése leállás nélkül' },
          { site: 'Kimpton BEM', city: 'Budapest', work: 'Közreműködés a komplex IT-rendszer kialakításában' },
        ],
      },
      {
        country: 'Románia',
        hotels: [
          { site: 'InterContinental', city: 'Bukarest', work: 'Hálózati, Wi-Fi és informatikai rendszer munkái' },
        ],
      },
    ],
    photo1Alt: 'Mennyezeti tartóra szerelt dómkamera egy szálloda alagsorában',
    photo1Caption: 'Berlin · kamera az alagsorban',
    photo2Alt: 'Két self check-in terminál kártyaolvasókkal egy szállodai pulton',
    photo2Caption: 'Olaszország · self check-in pult',
    ownEyebrow: 'SAJÁT FEJLESZTÉSEK',
    ownTitle: 'Élesben fut, kipróbálhatod.',
    own: [
      {
        name: 'visitKőszeg',
        url: 'https://visitkoszeg.hu',
        image: '/work/visitkoszeg-desktop.webp',
        alt: 'visitKőszeg képernyőképe',
        text: 'Szívügyem: kis turistaappnak indult, ma már a városi szórólapokon is ott a helye.',
      },
      {
        name: 'kiemet.hu',
        url: 'https://kiemet.hu',
        image: '/work/kiemet-desktop.webp',
        alt: 'kiemet.hu képernyőképe',
        text: 'Saját időjárás-alkalmazás, több mint 250 000 megnyitással.',
      },
      {
        name: 'Arctic Clean',
        url: 'https://arcticclean.hu',
        image: '/work/arcticclean-desktop.webp',
        alt: 'Arctic Clean képernyőképe',
        text: 'Klímatisztító vállalkozás bemutatkozó oldala, helyi keresésre hangolva.',
      },
    ],
    aiEyebrow: 'AHOL MOST TARTOK',
    aiTitle: 'Az AI nem helyettem gondolkodik.',
    aiCopy1:
      'Mesterséges intelligenciára épülő eszközökkel dolgozom, mert gyorsítják a megvalósítást. A szakmai tudást nem váltják ki.',
    aiCopy2:
      'Az üzleti igény megértése, a rendszer felépítése, a működési logika, az integrációk és az ellenőrzés az én dolgom. A felelősség is.',
  },
  en: {
    metaTitle: 'About Us | SA Software',
    metaDescription:
      'Behind SA Software: from Commodore 16 BASIC and PC magazine articles to enterprise hotel networks across Europe and bespoke web applications.',
    crumbsHome: 'Home',
    crumbsCurrent: 'About',
    eyebrow: 'Behind SA Software',
    h1: 'This didn’t start',
    h1Accent: 'yesterday.',
    lead1:
      'I wrote my first programs on a Commodore 16. Today I build bespoke web applications and enterprise networks—from private homes to international hotels.',
    lead2:
      'To me, these are not two separate trades: every reliable software system stands on a solid network, and one person takes responsibility for both.',
    cta: 'Let’s discuss your project',
    basicCaption: 'Where it all began.',
    basicAria:
      'Commodore 16 BASIC program drawing a frame, concentric circles, intersecting lines, and the Commodore 16 title',
    pathEyebrow: 'THE JOURNEY',
    pathTitle: 'From BASIC to modern web apps.',
    milestones: [
      {
        line: 10,
        date: 'Late 1980s',
        title: 'Commodore 16 & BASIC',
        text: 'Primary school computer club: writing simple programs with circles, squares, and colors. It started as play—the curiosity never left.',
      },
      {
        line: 20,
        date: '1990s',
        title: 'Early PCs & PC Guru',
        text: '286, 386, then Pentium. Racing sims sparked my curiosity, and several of my articles were published in print in PC Guru magazine.',
      },
      {
        line: 30,
        date: 'Windows era',
        title: 'Localization & ethical hacking',
        text: 'I translated software tools that lacked Hungarian versions and shared them online—while studying how systems are built, where they fail, and how to harden them.',
      },
      {
        line: 40,
        date: 'Early 2000s',
        title: 'Cabling & formal qualification',
        text: 'Trained originally as an electrician, wiring LAN networks on construction sites, followed by a two-year software & network engineering diploma with Hungarian and English certification.',
      },
      {
        line: 50,
        date: 'Wi-Fi & IP era',
        title: 'Enterprise networks',
        text: 'Wi-Fi design and tuning, followed by structured cabling and IP camera deployments for an Austrian network communications company. That is where you learn every blueprint is tested on site.',
      },
      {
        line: 60,
        date: 'Today',
        title: 'Web platforms & systems',
        text: 'After an Android detour, full-stack web applications: databases, APIs, online payments, automated invoicing, and tailored admin tools.',
      },
    ],
    sitesEyebrow: 'IN THE FIELD',
    sitesTitle: 'Sites where I have worked.',
    sitesNote:
      'On part of these projects I worked as a member of my former employer’s engineering team. The list reflects my direct hands-on contribution.',
    places: [
      {
        country: 'Italy',
        hotels: [
          {
            site: 'Hotel',
            city: 'Lake Garda',
            work: 'Full infrastructure from blueprint to commissioning',
            scope: [
              'Network topology in draw.io',
              'Bill of materials & survey',
              'CAT7 for IPTV & access points',
              '6 patch panels, fully certified',
              'Hotel TVs & IP cameras',
              '100 V audio distribution',
            ],
          },
        ],
      },
      {
        country: 'Germany',
        hotels: [
          { site: 'InterContinental', city: 'Berlin', work: 'Indoor and outdoor IP camera system including basement levels' },
          { site: 'InterContinental', city: 'Frankfurt', work: 'Security camera infrastructure deployment' },
          { site: 'Kempinski', city: 'Frankfurt', work: 'IT infrastructure migration to new platform' },
          { site: 'Hilton', city: 'Multiple sites', work: 'Network infrastructure deployment and upgrades' },
          { site: 'Holiday Inn', city: 'Multiple sites', work: 'IT and network engineering projects' },
        ],
      },
      {
        country: 'Austria',
        hotels: [
          { site: 'Crowne Plaza', city: 'Vienna', work: 'Camera system expansion and upgrade' },
          { site: 'Hilton', city: 'Vienna', work: 'Network infrastructure deployment and upgrades' },
        ],
      },
      {
        country: 'Hungary',
        hotels: [
          { site: 'InterContinental', city: 'Budapest', work: 'Live rack reorganization with zero downtime' },
          { site: 'Kimpton BEM', city: 'Budapest', work: 'Contribution to complex hotel IT system rollout' },
        ],
      },
      {
        country: 'Romania',
        hotels: [
          { site: 'InterContinental', city: 'Bucharest', work: 'Network, Wi-Fi, and IT infrastructure works' },
        ],
      },
    ],
    photo1Alt: 'Ceiling-mounted IP dome camera installed in a hotel basement',
    photo1Caption: 'Berlin · basement camera installation',
    photo2Alt: 'Two touchscreen self check-in terminals with card readers on a hotel desk',
    photo2Caption: 'Italy · self check-in counter',
    ownEyebrow: 'LIVE IN PRODUCTION',
    ownTitle: 'Running live—try them yourself.',
    own: [
      {
        name: 'visitKőszeg',
        url: 'https://visitkoszeg.hu',
        image: '/work/visitkoszeg-desktop.webp',
        alt: 'Screenshot of visitKőszeg',
        text: 'Passion project that grew from a local guide into the city’s featured digital tourism platform.',
      },
      {
        name: 'kiemet.hu',
        url: 'https://kiemet.hu',
        image: '/work/kiemet-desktop.webp',
        alt: 'Screenshot of kiemet.hu',
        text: 'Hyperlocal weather platform with more than 250,000 sessions.',
      },
      {
        name: 'Arctic Clean',
        url: 'https://arcticclean.hu',
        image: '/work/arcticclean-desktop.webp',
        alt: 'Screenshot of Arctic Clean',
        text: 'Lead-focused landing page for an HVAC cleaning company tuned for local search.',
      },
    ],
    aiEyebrow: 'HOW I BUILD TODAY',
    aiTitle: 'AI assists execution—never ownership.',
    aiCopy1:
      'I use modern AI tools where they accelerate implementation, but tooling never replaces engineering judgment.',
    aiCopy2:
      'Understanding business requirements, designing architecture, verifying edge cases, and owning the final outcome remain strictly my responsibility.',
  },
  de: {
    metaTitle: 'Über uns | SA Software',
    metaDescription:
      'Die Geschichte hinter SA Software: von Commodore 16 BASIC und Fachartikeln über internationale Hotelnetzwerke bis zu maßgeschneiderten Webanwendungen.',
    crumbsHome: 'Startseite',
    crumbsCurrent: 'Über uns',
    eyebrow: 'Hinter SA Software',
    h1: 'Das begann nicht',
    h1Accent: 'erst gestern.',
    lead1:
      'Meine ersten Programme schrieb ich auf einem Commodore 16. Heute entwickle ich maßgeschneiderte Webanwendungen und plane Netzwerke – vom Einfamilienhaus bis zum Hotel.',
    lead2:
      'Für mich sind das keine zwei getrennten Berufe: Jedes zuverlässige Softwaresystem braucht ein stabiles Netzwerk – und für beides steht derselbe Ansprechpartner ein.',
    cta: 'Über Ihr Projekt sprechen',
    basicCaption: 'Hier hat alles begonnen.',
    basicAria:
      'Commodore 16 BASIC-Programm, das einen Rahmen, konzentrische Kreise, Linien und den Schriftzug Commodore 16 zeichnet',
    pathEyebrow: 'DER WEG',
    pathTitle: 'Von BASIC zur modernen Webanwendung.',
    milestones: [
      {
        line: 10,
        date: 'Ende der 1980er',
        title: 'Commodore 16 & BASIC',
        text: 'Computer-AG in der Grundschule: erste Programme mit Kreisen, Rechtecken und Farben. Als Spiel begonnen – die Neugier ist bis heute geblieben.',
      },
      {
        line: 20,
        date: '1990er Jahre',
        title: 'PCs & PC Guru',
        text: '286, 386, dann Pentium. Rennsimulationen weckten mein Interesse, und mehrere meiner Artikel erschienen im gedruckten Magazin PC Guru.',
      },
      {
        line: 30,
        date: 'Windows-Ära',
        title: 'Lokalisierung & Ethical Hacking',
        text: 'Ich übersetzte nützliche Programme und analysierte gleichzeitig, wie Systeme aufgebaut sind, wo Schwachstellen liegen und wie man sie sicherer macht.',
      },
      {
        line: 40,
        date: 'Frühe 2000er',
        title: 'Kabel & Ausbildung',
        text: 'Gelernter Elektriker mit Praxiserfahrung im LAN-Ausbau auf Baustellen, gefolgt von einer zweijährigen Ausbildung für Software- und Netzwerkbetrieb mit ungarischem und englischem Abschluss.',
      },
      {
        line: 50,
        date: 'WLAN- & IP-Ära',
        title: 'Professionelle Netzwerke',
        text: 'WLAN-Planung und Feinabstimmung, danach strukturierte Verkabelung und IP-Kameras bei einem österreichischen Kommunikationsunternehmen. Vor Ort zeigt sich, ob ein Plan wirklich trägt.',
      },
      {
        line: 60,
        date: 'Heute',
        title: 'Webbasiertes Engineering',
        text: 'Nach einem Abstecher in die Android-Entwicklung heute komplette Webanwendungen: Datenbanken, APIs, Zahlungen, Rechnungsstellung und Admin-Systeme.',
      },
    ],
    sitesEyebrow: 'IM EINSATZ',
    sitesTitle: 'Standorte, an denen ich gearbeitet habe.',
    sitesNote:
      'An einem Teil dieser Projekte war ich als Mitglied des Projektteams meines früheren Arbeitgebers beteiligt. Die Liste dokumentiert meine eigene fachliche Mitwirkung.',
    places: [
      {
        country: 'Italien',
        hotels: [
          {
            site: 'Hotel',
            city: 'Gardasee',
            work: 'Komplettsystem von der Planung bis zur Übergabe',
            scope: [
              'Netzwerkplan in draw.io',
              'Materialermittlung',
              'CAT7 für IPTV & Access Points',
              '6 Patchfelder, komplett eingemessen',
              'Hotel-TVs & IP-Kameras',
              '100-V-Beschallungsanlage',
            ],
          },
        ],
      },
      {
        country: 'Deutschland',
        hotels: [
          { site: 'InterContinental', city: 'Berlin', work: 'Innen- und Außen-Kamerasystem bis ins Untergeschoss' },
          { site: 'InterContinental', city: 'Frankfurt', work: 'Aufbau des Sicherheitskamerasystems' },
          { site: 'Kempinski', city: 'Frankfurt', work: 'Umstellung der IT-Systeme auf eine neue Plattform' },
          { site: 'Hilton', city: 'Mehrere Standorte', work: 'Aufbau und Erweiterung der Netzwerkinfrastruktur' },
          { site: 'Holiday Inn', city: 'Mehrere Standorte', work: 'IT- und Netzwerkprojekte' },
        ],
      },
      {
        country: 'Österreich',
        hotels: [
          { site: 'Crowne Plaza', city: 'Wien', work: 'Ausbau des Kamerasystems' },
          { site: 'Hilton', city: 'Wien', work: 'Aufbau und Erweiterung der Netzwerkinfrastruktur' },
        ],
      },
      {
        country: 'Ungarn',
        hotels: [
          { site: 'InterContinental', city: 'Budapest', work: 'Sanierung eines laufenden Racks ohne Betriebsunterbrechung' },
          { site: 'Kimpton BEM', city: 'Budapest', work: 'Mitwirkung am Aufbau des komplexen Hotel-IT-Systems' },
        ],
      },
      {
        country: 'Rumänien',
        hotels: [
          { site: 'InterContinental', city: 'Bukarest', work: 'Netzwerk-, WLAN- und IT-Infrastrukturarbeiten' },
        ],
      },
    ],
    photo1Alt: 'Deckenmontierte IP-Dome-Kamera in einem Hoteluntergeschoss',
    photo1Caption: 'Berlin · Kamera im Untergeschoss',
    photo2Alt: 'Zwei Self-Check-in-Terminals mit Kartenlesern auf einer Hotelrezeption',
    photo2Caption: 'Italien · Self-Check-in-Counter',
    ownEyebrow: 'EIGENENTWICKLUNGEN',
    ownTitle: 'Im Live-Betrieb – direkt testbar.',
    own: [
      {
        name: 'visitKőszeg',
        url: 'https://visitkoszeg.hu',
        image: '/work/visitkoszeg-desktop.webp',
        alt: 'Screenshot von visitKőszeg',
        text: 'Herzensprojekt: als kleine Gäste-App gestartet, heute auf offiziellen Stadtprospekten vertreten.',
      },
      {
        name: 'kiemet.hu',
        url: 'https://kiemet.hu',
        image: '/work/kiemet-desktop.webp',
        alt: 'Screenshot von kiemet.hu',
        text: 'Eigene Wetterplattform mit über 250.000 Aufrufen.',
      },
      {
        name: 'Arctic Clean',
        url: 'https://arcticclean.hu',
        image: '/work/arcticclean-desktop.webp',
        alt: 'Screenshot von Arctic Clean',
        text: 'Konversionsstarke Website für einen Klimareinigungsbetrieb, optimiert für lokale Suche.',
      },
    ],
    aiEyebrow: 'MEINE ARBEITSWEISE HEUTE',
    aiTitle: 'KI beschleunigt die Arbeit – ersetzt aber kein Fachwissen.',
    aiCopy1:
      'Ich nutze moderne KI-Werkzeuge dort, wo sie die Umsetzung beschleunigen. Fachliche Erfahrung ersetzen sie jedoch nie.',
    aiCopy2:
      'Das Verstehen der Anforderungen, die Systemarchitektur, die Geschäftslogik, Integrationen und die Endabnahme bleiben vollständig meine Verantwortung.',
  },
}
