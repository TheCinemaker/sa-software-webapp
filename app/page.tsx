import Link from 'next/link'
import { ContactBand, Ongoing } from '@/components/blocks'
import { Faults, Installs } from '@/components/field-work'
import { Reveal, ScrollHeadline, SystemChapters, type ChapterItem } from '@/components/scroll-effects'
import { WorkSwitcher } from '@/components/work-switcher'
import { Products, SideProject } from '@/components/products'
import { huf, RENTAL } from '@/lib/rental'
import { NetworkTiers } from '@/components/network-tiers'
import { RackCompare } from '@/components/rack-compare'

const chapters: ChapterItem[] = [
  {
    num: '01',
    label: 'KÁBEL',
    title: 'A fizikai alap.',
    text: 'Hálózatépítés, strukturált kábelezés, rendezett rack. És a hibakeresés, amikor valami „néha nem megy”.',
    links: [['/halozati-megoldasok', 'Hálózati megoldások']],
  },
  {
    num: '02',
    label: 'JEL',
    title: 'Lefedettség és szem.',
    text: 'A range extender nem helyettesíti a jól megválasztott, jó helyre szerelt access pointot. A kamera pedig a kábelt szereti: egy vezetéken kap áramot és adatot, és nem szakad le, amikor a legnagyobb szükség lenne rá.',
    links: [
      ['/wifi-rendszerek', 'Wi-Fi rendszerek'],
      ['/kamerarendszerek', 'Kamerarendszerek'],
    ],
  },
  {
    num: '03',
    label: 'KÓD',
    title: 'Appok, amik élesben futnak.',
    text: 'Időpontfoglaló? Jegyeladás? QR-kódos pincér? Nincs lehetetlen! Ne csak egy landing oldalban gondolkodj: lentebb a saját, élesben futó munkáinkat látod.',
    links: [
      ['/webalkalmazasok', 'Webalkalmazások'],
      ['/szoftverfejlesztes', 'Szoftverfejlesztés'],
    ],
  },
  {
    num: '04',
    label: 'AUTOMATIZÁLÁS',
    title: 'Magától megy.',
    text: 'Számla, jegyküldés, beléptetés, self check-in: amit ma még kézzel intézel, azt ezentúl a rendszer végzi el helyetted. Neked marad idő arra, ami tényleg számít.',
    links: [['/automatizalas', 'Automatizálás']],
  },
]

const steps = [
  { num: '01', title: 'Elmondod', text: 'Mi a gond, mit szeretnél elérni. Kész specifikáció nem kell.' },
  { num: '02', title: 'Írásos ajánlatot kapsz', text: 'Mit építünk meg, mi nincs benne, és mennyibe kerül.' },
  { num: '03', title: 'Lépésenként haladunk', text: 'Mérföldkövekre bontva, így mindig látod, hol tartunk és miért fizetsz.' },
]

const landingPoints = ['Professzionális kivitel', 'Egyedi tervezés, nem sablon', 'Nem AI-kinézet', 'Keresőoptimalizálás (SEO)']

export default function Page() {
  return (
    <main>
      <section className="hero-apple" aria-labelledby="hero-title">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div>
            <p className="eyebrow">SZOFTVERFEJLESZTÉS ÉS IT INFRASTRUKTÚRA</p>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-word">Kódtól</span>
              <span className="hero-word hero-word-accent">kábelig.</span>
            </h1>
          </div>
          <div className="hero-pitch">
            <p className="hero-hook">Webalkalmazás vagy hálózat kell? Megtervezzük és megépítjük.</p>
            <p className="hero-lead">
              Nem sablont adunk el. A vállalkozásodra szabjuk a rendszert, hogy több ügyfelet szolgálj ki kevesebb kézi munkával, és az átadás után sem hagyunk magadra.
            </p>
            <ul className="hero-chips" aria-label="Amiben segítünk">
              <li>Időpontfoglaló</li>
              <li>Online jegy</li>
              <li>Ügyfélfiók</li>
              <li>Hálózat és Wi-Fi</li>
            </ul>
          </div>
        </div>
      </section>

      <SystemChapters chapters={chapters} />

      <section id="munkak" className="section section-work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">REFERENCIÁK</p>
            <ScrollHeadline as="h2" id="work-title">Élesben fut.</ScrollHeadline>
            <p>Nem látványterv. Mindegyiket megnyithatod most.</p>
          </div>
          <Reveal>
            <WorkSwitcher />
          </Reveal>
        </div>
      </section>

      <section id="szoftverek" className="section section-products" aria-labelledby="products-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">SAAS TERMÉKEK</p>
            <ScrollHeadline as="h2" id="products-title">Saját szoftvereink.</ScrollHeadline>
            <p>Saját fejlesztések, kész és még készülő állapotban. A demókat kipróbálhatod, a végleges változatot a te vállalkozásodra szabjuk.</p>
          </div>
          <Reveal>
            <Products />
            <SideProject />
          </Reveal>
        </div>
      </section>

      <section id="halozat" className="section section-tiers" aria-labelledby="tiers-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">HÁLÓZAT</p>
            <ScrollHeadline as="h2" id="tiers-title">A családi háztól a luxushotelig.</ScrollHeadline>
            <p>Mindenkinek a feladathoz illő rendszert tervezünk és építünk meg.</p>
          </div>
          <Reveal>
            <NetworkTiers />
          </Reveal>
        </div>
      </section>

      <section id="rack" className="section section-rack" aria-labelledby="rack-title">
        <div className="wrap rack-grid">
          <div>
            <p className="eyebrow">RACKRENDEZÉS</p>
            <ScrollHeadline as="h2" id="rack-title">Rendet csinálunk a rackben is.</ScrollHeadline>
            <p>Kábelrengetegben a hibát órákig keresed. Rendezett szekrényben látod, mi hova megy, és bővíteni sem rémálom.</p>
            <p className="rack-hint">Húzd el a csúszkát: ugyanaz a szekrény, előtte és utána.</p>
          </div>
          <Reveal>
            <RackCompare />
          </Reveal>
        </div>
      </section>

      <section id="terep" className="section section-field" aria-labelledby="field-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">TEREPMUNKA</p>
            <ScrollHeadline as="h2" id="field-title">A hiba a részletekben van.</ScrollHeadline>
            <p>Saját képek a terepről: hibakeresés, beüzemelés, kiépítés.</p>
          </div>
          <Reveal>
            <Faults />
          </Reveal>
          <Reveal delay={100}>
            <Installs />
          </Reveal>
        </div>
      </section>

      <section id="most" className="section" aria-labelledby="now-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">FOLYAMATBAN</p>
            <ScrollHeadline as="h2" id="now-title">Most ezen dolgozunk.</ScrollHeadline>
          </div>
          <Reveal>
            <Ongoing />
          </Reveal>
        </div>
      </section>

      <section id="arak" className="section" aria-labelledby="price-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">ÁRAK</p>
            <ScrollHeadline as="h2" id="price-title">Mibe kerül?</ScrollHeadline>
            <p>Amennyibe a te feladatod. Ezt még a munka előtt megtudod, írásban.</p>
          </div>
          <Reveal>
            <ol className="price-steps">
              {steps.map((s) => (
                <li key={s.num}>
                  <span>{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={100}>
            <div className="price-landing">
              <div>
                <h3>Egyoldalas landing page</h3>
                <p>Egy oldal, egy cél. Minden más egyedi: webalkalmazás, hálózat, Wi-Fi.</p>
                <ul>
                  {landingPoints.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="price-side">
                <strong>249 900 Ft</strong>
                <Link href="/ajanlatkeres">
                  <span>Kérek ajánlatot</span>
                  <i aria-hidden="true">→</i>
                </Link>
              </div>
            </div>
            <Link className="price-rental" href="/berelheto-weboldal">
              <span>Inkább bérelnéd?</span>
              <p>Weboldal {huf(RENTAL.setup)} belépő díjjal, havi {huf(RENTAL.monthly)}-ért, {RENTAL.minMonths} hónap hűségidővel.</p>
              <i aria-hidden="true">→</i>
            </Link>
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </main>
  )
}
