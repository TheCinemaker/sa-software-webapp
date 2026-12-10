export type Proof = 'rental' | 'rack' | 'tiers' | 'work' | 'network' | 'cameras' | 'faults' | 'hotel' | 'terep' | 'ongoing'

export type Service = {
  slug: string
  nav: string
  title: string
  description: string
  keywords: string[]
  eyebrow: string
  h1: string
  accent: string
  lead: string
  image: { src: string; alt: string; width: number; height: number; caption?: { text: string; url: string } }
  features: { title: string; text: string }[]
  proof: Proof[]
  faq: { q: string; a: string }[]
  related: string[]
  /** ha az ajánlatkérő gomb előre kiválasztott témával nyíljon */
  quote?: string
}

export const services: Service[] = [
  {
    slug: 'szoftverfejlesztes',
    nav: 'Szoftverfejlesztés',
    title: 'Egyedi szoftverfejlesztés és üzleti alkalmazások | SA Software and Network Solutions',
    description: 'Üzleti webalkalmazások, ügyfélportálok és egyedi digitális rendszerek tervezése, fejlesztése és támogatása Magyarországon és Ausztriában.',
    keywords: ['egyedi szoftverfejlesztés', 'egyedi üzleti alkalmazások', 'szoftverfejlesztés Vas vármegye'],
    eyebrow: 'Egyedi szoftverfejlesztés',
    h1: 'Üzleti folyamatokra',
    accent: 'tervezett szoftverek.',
    lead: 'Egyedi webalkalmazásokat és üzleti rendszereket tervezünk a vállalkozásod folyamataihoz. Az igényfelméréstől az éles üzemig.',
    image: { src: '/work/visitkoszeg-desktop.jpg', alt: 'A visitKőszeg egyedi webalkalmazás nyitóoldala', width: 1440, height: 900 },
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
    related: ['webalkalmazasok', 'automatizalas', 'halozati-megoldasok'],
  },
  {
    slug: 'webalkalmazasok',
    nav: 'Webalkalmazások',
    title: 'Webalkalmazás fejlesztés: foglalás, jegyeladás, rendelés | SA Software and Network Solutions',
    description: 'Webalkalmazás fejlesztés időpontfoglalóval, online jegyeladással és QR-kódos rendeléssel. Élő referenciák: visitkoszeg.hu, kiemet.hu.',
    keywords: ['webalkalmazás fejlesztés', 'időpontfoglaló fejlesztés', 'online jegyértékesítő rendszer', 'QR kódos rendelés'],
    eyebrow: 'Webalkalmazás fejlesztés',
    h1: 'Webalkalmazások',
    accent: 'üzleti használatra.',
    lead: 'Böngészőből elérhető rendszerek foglaláshoz, jegyértékesítéshez, rendeléshez és ügyfélkiszolgáláshoz – adminisztrációval és integrációkkal.',
    image: { src: '/work/theticket-desktop.jpg', alt: 'A TheTicket online jegyértékesítő rendszer nyitóoldala', width: 1440, height: 940, caption: { text: 'TheTicket · saját jegyrendszerünk, demó', url: 'https://theticket.hu' } },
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
    related: ['szoftverfejlesztes', 'automatizalas', 'wifi-rendszerek'],
  },
  {
    slug: 'berelheto-weboldal',
    nav: 'Bérelhető weboldal',
    title: 'Bérelhető weboldal havidíjjal | SA Software',
    description: 'Bérelhető, 2–3 aloldalas weboldal domainnel: 44 900 Ft belépő díj, havi 25 000 Ft, havi 1 óra karbantartás, 12 hónap hűségidő.',
    keywords: ['bérelhető weboldal', 'weboldal bérlés', 'weboldal havidíjjal', 'landing oldal bérlés'],
    eyebrow: 'Weboldal bérlés',
    h1: 'Üzleti weboldal',
    accent: 'üzemeltetési konstrukcióban.',
    lead: 'Kisvállalkozásoknak készített, saját domainen működő bemutatkozó weboldal, tárhellyel és meghatározott havi karbantartással.',
    image: { src: '/work/arcticclean-desktop.jpg', alt: 'Az Arctic Clean landing oldala', width: 1440, height: 900, caption: { text: 'Landing oldal, amit mi építettünk: arcticclean.hu', url: 'https://arcticclean.hu' } },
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
    related: ['webalkalmazasok', 'szoftverfejlesztes', 'automatizalas'],
    quote: '/ajanlatkeres?tema=berles',
  },
  {
    slug: 'halozati-megoldasok',
    nav: 'Hálózat',
    title: 'Hálózatépítés és hálózati hibakeresés Vas vármegyében | SA Software and Network Solutions',
    description: 'Hálózatépítés, IT infrastruktúra tervezés, strukturált kábelezés, rack rendszerek és hibakeresés. Szombathely, Vas vármegye.',
    keywords: ['hálózatépítés', 'IT infrastruktúra tervezés', 'hálózati rendszerek telepítése', 'hálózatépítés Vas vármegye'],
    eyebrow: 'Hálózati infrastruktúra',
    h1: 'Tervezett hálózati',
    accent: 'infrastruktúra.',
    lead: 'Vállalati és intézményi hálózatok felmérése, tervezése, kiépítése és hibakeresése. Dokumentált, bővíthető műszaki megoldások.',
    image: { src: '/terep/zarlat.jpg', alt: 'Cat6 csatlakozó hibakeresés közben', width: 923, height: 692 },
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
    related: ['wifi-rendszerek', 'kamerarendszerek', 'szoftverfejlesztes'],
  },
  {
    slug: 'wifi-rendszerek',
    nav: 'Wi-Fi',
    title: 'Vállalati Wi-Fi rendszerek szállásoknak, irodáknak, otthonra | SA Software and Network Solutions',
    description: 'Vállalati Wi-Fi rendszerek kiépítése központi kezeléssel, TP-Link Omada hozzáférési pontokkal. Jelerősítő-káosz helyett egy hálózat.',
    keywords: ['vállalati Wi-Fi rendszerek', 'Wi-Fi kiépítés Szombathely', 'TP-Link Omada', 'szállodai Wi-Fi'],
    eyebrow: 'Wi-Fi rendszerek',
    h1: 'Vállalati Wi-Fi',
    accent: 'tervezéstől az üzemeltetésig.',
    lead: 'Helyszíni felmérésre és kapacitásigényre épülő vezeték nélküli hálózatok, központi menedzsmenttel, vendéghálózattal és megfelelő kábeles háttérrel.',
    image: { src: '/terep/checkin.jpg', alt: 'Hálózatra kötött self check-in terminálok szállodában', width: 1280, height: 520 },
    features: [
      { title: 'Felmérés', text: 'Falak, szintek, eszközszám: ebből derül ki, hány pont kell és hová.' },
      { title: 'Központi kezelés', text: 'TP-Link Omada rendszer egy felületen, egységes beállításokkal.' },
      { title: 'Vendéghálózat', text: 'A vendégek forgalma elkülönítve a saját eszközeidtől.' },
      { title: 'Kábeles alapok', text: 'A jó Wi-Fi a jó kábelezésnél kezdődik, ezért azt is rendbe tesszük.' },
    ],
    proof: ['tiers', 'network', 'faults'],
    faq: [
      { q: 'Miért nem elég egy jelerősítő?', a: 'A jelerősítő a gyenge jelet ismétli, gyakran külön hálózatnéven. Több egymás után kiszámíthatatlan, nehezen hibakereshető hálózatot ad.' },
      { q: 'Felhasználhatók a meglévő eszközök?', a: 'Felméréskor megnézzük. Ami megbízható és beilleszthető, maradhat.' },
    ],
    related: ['halozati-megoldasok', 'kamerarendszerek', 'webalkalmazasok'],
  },
  {
    slug: 'kamerarendszerek',
    nav: 'Kamerarendszerek',
    title: 'IP kamerarendszerek kiépítése, cseréje és hibakeresése | SA Software and Network Solutions',
    description: 'IP kamerarendszerek hálózati kiépítése, analóg rendszerek bontása és hibakeresés. Terepmunka szállodai környezetben.',
    keywords: ['IP kamerarendszerek', 'kamerarendszer kiépítés', 'kamerarendszer hibakeresés', 'analóg kamerarendszer csere'],
    eyebrow: 'IP kamerarendszerek',
    h1: 'IP videómegfigyelés',
    accent: 'hálózati alapokon.',
    lead: 'IP-kamerarendszerek hálózati tervezése, kábelezése, telepítése és meglévő rendszerek hibakeresése, dokumentált kivitelezéssel.',
    image: { src: '/terep/kamera-kiepites.jpg', alt: 'Dómkamera szerelése alagsorban', width: 1545, height: 869 },
    features: [
      { title: 'IP kiépítés', text: 'Hálózati kamerák kábelezése és beüzemelése, a rögzítéssel együtt tervezve.' },
      { title: 'Analóg bontás', text: 'Elavult rendszer leszerelése és helyének előkészítése az újnak.' },
      { title: 'Hibakeresés', text: 'Oxidált kültéri csatlakozó, sérült kábel, hálózati gond: megkeressük.' },
      { title: 'Kültéri védelem', text: 'A szabadtéri csatlakozásokat védeni kell, különben rövid idő alatt tönkremennek.' },
    ],
    proof: ['cameras', 'faults'],
    faq: [
      { q: 'Miért áll le egy kültéri kamera egy év után?', a: 'Gyakori ok a védelem nélküli csatlakozó oxidációja. A fenti fotón látható aljzat pontosan így járt.' },
    ],
    related: ['halozati-megoldasok', 'wifi-rendszerek', 'automatizalas'],
  },
  {
    slug: 'automatizalas',
    nav: 'Automatizálás',
    title: 'Üzleti folyamatok automatizálása egyedi szoftverrel | SA Software and Network Solutions',
    description: 'Üzleti folyamatok automatizálása: számlázás, jegyküldés, értesítések, beléptetés, self check-in. Egyedi megoldások Magyarországon.',
    keywords: ['üzleti folyamatok automatizálása', 'számlázási integráció', 'self check-in rendszer', 'üzleti automatizálás'],
    eyebrow: 'Üzleti automatizálás',
    h1: 'Üzleti automatizálás',
    accent: 'rendszerek között.',
    lead: 'Ismétlődő üzleti feladatok automatizálása API-integrációkkal, értesítésekkel, fizetési és számlázási kapcsolatokkal, valamint önkiszolgáló felületekkel.',
    image: { src: '/work/kiosk.jpg', alt: 'Kioszk üzemmód álló érintőkijelzőn', width: 1080, height: 1920 },
    features: [
      { title: 'Számlázás', text: 'Fizetés után automatikusan elkészülő számla, számlázóprogramhoz kötve.' },
      { title: 'Kiküldés és értesítés', text: 'Visszaigazoló e-mail, csatolt jegy, push értesítés a megfelelő pillanatban.' },
      { title: 'Beléptetés', text: 'QR-kód beolvasása a kapunál, azonnali érvényes vagy érvénytelen visszajelzés.' },
      { title: 'Önkiszolgálás', text: 'Kioszk és self check-in pult, hogy a vendég várakozás nélkül intézze, amit tud.' },
    ],
    proof: ['hotel', 'ongoing'],
    faq: [
      { q: 'Honnan tudom, mit érdemes automatizálni?', a: 'Írd össze, mit csinálsz hetente többször ugyanúgy. Ezek közül azzal kezdünk, amelyik a legtöbb időt viszi vagy a legtöbb hibát okozza.' },
    ],
    related: ['szoftverfejlesztes', 'webalkalmazasok', 'halozati-megoldasok'],
  },
  {
    slug: 'rolunk',
    nav: 'Rólunk',
    title: 'Rólunk | SA Software',
    description: 'Az SA Software háttere: Commodore és BASIC, PC Guru-cikkek, szoftverfordítás, hálózat- és kameraépítés, ma egyedi webalkalmazások.',
    keywords: ['informatikai szolgáltatások', 'IT szolgáltatások Szombathely', 'IT megoldások Nyugat-Magyarország'],
    eyebrow: 'Rólunk',
    h1: 'SA Software and',
    accent: 'Network Solutions.',
    lead: 'Szoftverfejlesztés, hálózati infrastruktúra és rendszerintegráció egy szakmai partnerrel. Közvetlen tervezés, kivitelezés és támogatás.',
    image: { src: '/terep/kamera-bontas.jpg', alt: 'Terepmunka egy szálloda épületénél', width: 1545, height: 869 },
    features: [
      { title: 'Egy felelős', text: 'A szoftver, a hálózat és az eszközök ugyanannál a partnernél vannak.' },
      { title: 'Helyben és távolról', text: 'Szombathely és Vas vármegye környékén a helyszínen is dolgozunk, szoftvert bárhonnan vállalunk.' },
      { title: 'Terepismeret', text: 'Hibakeresés és kiépítés szállodai környezetben is, a racktől a check-in pultig.' },
      { title: 'Közvetlen egyeztetés', text: 'Nincs közvetítő réteg: közvetlenül azzal beszélsz, aki megtervezi és kivitelezi a rendszert.' },
    ],
    proof: ['work', 'terep'],
    faq: [],
    related: ['szoftverfejlesztes', 'halozati-megoldasok', 'automatizalas'],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
