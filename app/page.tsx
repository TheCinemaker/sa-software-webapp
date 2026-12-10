import Image from 'next/image'
import Link from 'next/link'

const disciplines = [
  {
    number: '01',
    label: 'SOFTWARE ENGINEERING',
    title: 'Digitális termékek, amelyek valódi munkát végeznek.',
    copy: 'Egyedi webalkalmazások, ügyfélportálok, foglalási és jegyértékesítő rendszerek. Az üzleti folyamatból indulunk, nem egy sablonból.',
    image: '/work/visitkoszeg-desktop.jpg',
    alt: 'A VisitKőszeg digitális platform asztali felülete',
    href: '/szoftverfejlesztes',
    link: 'Szoftverfejlesztés',
    tags: 'NEXT.JS / REACT / TYPESCRIPT / SUPABASE',
  },
  {
    number: '02',
    label: 'NETWORK & IT INFRASTRUCTURE',
    title: 'Láthatatlan alap. Megbízható működés.',
    copy: 'Strukturált kábelezés, optikai hálózatok, switching, routing, VLAN és vállalati Wi-Fi. Megtervezve, kiépítve, dokumentálva.',
    image: '/terep/rack-utana.jpg',
    alt: 'Rendezett, dokumentált hálózati rack',
    href: '/halozati-megoldasok',
    link: 'Hálózati infrastruktúra',
    tags: 'LAN / WLAN / VLAN / FIBER / ROUTING',
  },
  {
    number: '03',
    label: 'SYSTEM INTEGRATION',
    title: 'Amikor minden rendszer egy irányba dolgozik.',
    copy: 'PMS és hoteltechnológia, API-kapcsolatok, QR-jegyek, önkiszolgáló folyamatok és automatizálás. Kevesebb kézi munka, átláthatóbb működés.',
    image: '/terep/checkin.jpg',
    alt: 'Digitális szállodai check-in megoldás',
    href: '/automatizalas',
    link: 'Rendszerintegráció',
    tags: 'API / PMS / AUTOMATION / QR / PAYMENTS',
  },
]

const projects = [
  {
    name: 'Aurora Hacienda',
    type: 'HOTEL DIGITAL EXPERIENCE',
    description: 'Nemzetközi szállodai weboldal saját arculattal, többnyelvű foglalási folyamattal és QR-kódos visszaigazolással.',
    image: '/work/hacienda-desktop.jpg',
    alt: 'Aurora Hacienda hotel weboldal',
    url: 'https://aurorahaciendazanzibar.com',
    number: '01',
    className: 'project-wide',
  },
  {
    name: 'VisitKőszeg',
    type: 'TOURISM PLATFORM',
    description: 'Városi turisztikai platform programokkal, látnivalókkal, térképpel és digitális kioszk nézettel.',
    image: '/work/visitkoszeg-desktop.jpg',
    alt: 'VisitKőszeg turisztikai platform',
    url: 'https://visitkoszeg.hu',
    number: '02',
    className: 'project-tall',
  },
  {
    name: 'TheTicket',
    type: 'TICKETING & ENTRY',
    description: 'Online jegyértékesítés, fizetés, QR-jegy és digitális beléptetés egy összefüggő rendszerben.',
    image: '/work/theticket-desktop.jpg',
    alt: 'TheTicket jegyértékesítő rendszer',
    url: 'https://irottko.netlify.app',
    number: '03',
    className: 'project-tall',
  },
  {
    name: 'Orsolya-nap',
    type: 'EVENT APPLICATION',
    description: 'Fesztiválapp standtérképpel, kereshető kínálattal, programokkal és közönségszavazással.',
    image: '/work/orsolya-desktop.jpg',
    alt: 'Orsolya-napi vásár digitális alkalmazás',
    url: 'https://orsolya.visitkoszeg.hu',
    number: '04',
    className: 'project-wide',
  },
]

export default function Page() {
  return (
    <main className="sa-v2-home">
      <section className="v2-hero">
        <Image className="v2-hero-image" src="/hero-poster.jpg" alt="SA Software and Network Solutions – technológiai infrastruktúra" fill priority sizes="100vw" />
        <div className="v2-hero-shade" />
        <div className="v2-hero-inner">
          <div className="v2-eyebrow"><span className="v2-live-dot" /> INDEPENDENT TECHNOLOGY PARTNER <span>·</span> HUNGARY / AUSTRIA</div>
          <h1>We build what<br /><span>moves business.</span></h1>
          <div className="v2-hero-foot">
            <p>Szoftver. Hálózat. Rendszerintegráció.<br />A digitális ötlettől a stabil működésig.</p>
            <div className="v2-hero-actions">
              <Link href="/ajanlatkeres" className="v2-button v2-button-accent">Indítsunk projektet <span>↗</span></Link>
              <a href="#szakteruletek" className="v2-scroll-link">Fedezd fel <span>↓</span></a>
            </div>
          </div>
          <div className="v2-hero-index"><span>SA / 2026</span><span>SOFTWARE AND NETWORK SOLUTIONS</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>

      <section className="v2-statement">
        <div className="v2-section-kicker">01 — THE BIG PICTURE</div>
        <div className="v2-statement-grid">
          <h2>Nem különálló<br />megoldásokat.<br /><em>Összefüggő</em><br /><em>rendszereket.</em></h2>
          <div className="v2-statement-copy">
            <p className="v2-statement-lead">A jó technológia nem attól jó, hogy látványos. Hanem attól, hogy minden nap megbízhatóan működik.</p>
            <p>Az alkalmazás, a hálózat és a fizikai infrastruktúra ugyanannak a rendszernek a része. Mi a teljes képet nézzük – a tervezéstől a kivitelezésen át az éles működésig.</p>
            <Link href="/rolunk" className="v2-inline-link">Ismerd meg az SA-t <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="v2-disciplines" id="szakteruletek">
        <div className="v2-section-top">
          <div><div className="v2-section-kicker">02 — WHAT WE DO</div><h2>Három szakterület.<br /><em>Egy gondolkodásmód.</em></h2></div>
          <p>Önállóan is erős területek. Együtt valódi versenyelőny.</p>
        </div>
        <div className="v2-discipline-list">
          {disciplines.map((item) => (
            <article className="v2-discipline" key={item.number}>
              <div className="v2-discipline-visual">
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 58vw" />
                <span className="v2-image-index">{item.number} / 03</span>
              </div>
              <div className="v2-discipline-copy">
                <div className="v2-section-kicker">{item.label}</div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <div className="v2-tags">{item.tags}</div>
                <Link className="v2-inline-link" href={item.href}>{item.link} <span>↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="v2-work" id="referenciak">
        <div className="v2-section-top">
          <div><div className="v2-section-kicker">03 — SELECTED WORK</div><h2>Valódi projektek.<br /><em>Éles rendszerek.</em></h2></div>
          <p>Nem látványtervek. Olyan digitális megoldások, amelyeket emberek használnak a mindennapokban.</p>
        </div>
        <div className="v2-project-grid">
          {projects.map((project) => (
            <a className={`v2-project ${project.className}`} href={project.url} target="_blank" rel="noreferrer" key={project.number}>
              <div className="v2-project-image">
                <Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
                <span className="v2-project-open">↗</span>
              </div>
              <div className="v2-project-meta"><span>{project.number} / 04</span><span>{project.type}</span></div>
              <div className="v2-project-caption"><h3>{project.name}</h3><p>{project.description}</p></div>
            </a>
          ))}
        </div>
        <div className="v2-work-bottom"><span>SELECTED DIGITAL PRODUCTS & SYSTEMS</span><span>MORE PROJECTS IN PROGRESS ↗</span></div>
      </section>

      <section className="v2-products">
        <div className="v2-products-copy">
          <div className="v2-section-kicker">04 — OUR OWN PRODUCTS</div>
          <h2>Nem csak ügyfeleknek építünk.<br /><em>Saját rendszereket is.</em></h2>
          <p>A fejlesztési tapasztalatból önálló termékek születnek: célzott eszközök, amelyek egy-egy iparág valós problémáira adnak választ.</p>
          <Link href="/ajanlatkeres" className="v2-inline-link">Beszéljünk az ötletedről <span>↗</span></Link>
        </div>
        <div className="v2-product-stack">
          <article className="v2-product-card">
            <span className="v2-product-number">PRODUCT / 01</span>
            <div className="v2-product-mark">V<span>D</span></div>
            <div><h3>VoltDesk</h3><p>Mini CRM és munkanapló villanyszerelőknek. Feladatok, fotók, jegyzetek – egy helyen.</p></div>
            <span className="v2-product-status">IN DEVELOPMENT</span>
          </article>
          <article className="v2-product-card">
            <span className="v2-product-number">PRODUCT / 02</span>
            <div className="v2-product-mark product-mark-ticket">T<span>↗</span></div>
            <div><h3>Digital Operations</h3><p>Jegyértékesítés, beléptetés és adminisztráció összekapcsolt digitális folyamatai.</p></div>
            <span className="v2-product-status">MODULAR SYSTEMS</span>
          </article>
        </div>
      </section>

      <section className="v2-field">
        <div className="v2-field-image">
          <Image src="/terep/rack-elotte.jpg" alt="Hálózati rack a rendezés előtt" fill sizes="(max-width: 760px) 100vw, 50vw" />
          <span>BEFORE</span>
        </div>
        <div className="v2-field-image">
          <Image src="/terep/rack-utana.jpg" alt="Rendezett hálózati rack a kivitelezés után" fill sizes="(max-width: 760px) 100vw, 50vw" />
          <span>AFTER</span>
        </div>
        <div className="v2-field-overlay">
          <div className="v2-section-kicker">05 — BUILT IN THE REAL WORLD</div>
          <h2>A digitális világ<br />fizikai alapokon áll.</h2>
          <p>Helyszíni felmérés. Precíz kivitelezés. Átlátható dokumentáció. A részletek számítanak.</p>
          <Link href="/halozati-megoldasok" className="v2-button v2-button-light">Nézd meg a hálózati megoldásokat <span>↗</span></Link>
        </div>
      </section>

      <section className="v2-process">
        <div className="v2-section-kicker">06 — HOW WE WORK</div>
        <div className="v2-process-head"><h2>Átgondolt folyamat.<br /><em>Kiszámítható eredmény.</em></h2><p>A projekt nem az első kódsorral vagy az első kábel behúzásával kezdődik. Hanem azzal, hogy pontosan értjük, mire van szükség.</p></div>
        <div className="v2-process-grid">
          <article><span>01</span><h3>Felmérés</h3><p>Üzleti célok, környezet, igények és műszaki korlátok.</p></article>
          <article><span>02</span><h3>Tervezés</h3><p>Architektúra, technológia, ütemezés és tiszta műszaki tartalom.</p></article>
          <article><span>03</span><h3>Megvalósítás</h3><p>Fejlesztés, telepítés, integráció és ellenőrzés.</p></article>
          <article><span>04</span><h3>Támogatás</h3><p>Dokumentált átadás, karbantartás és továbbfejlesztés.</p></article>
        </div>
      </section>

      <section className="v2-contact" id="kapcsolat">
        <div className="v2-contact-orbit" aria-hidden="true" />
        <div className="v2-section-kicker">07 — LET’S BUILD SOMETHING THAT WORKS</div>
        <h2>Van egy projekted?<br /><em>Rakjuk össze.</em></h2>
        <p>Mondd el, mit szeretnél megoldani. Megnézzük a lehetőségeket, és adunk egy világos műszaki irányt.</p>
        <Link href="/ajanlatkeres" className="v2-button v2-button-accent">Projekt egyeztetése <span>↗</span></Link>
        <div className="v2-contact-foot"><span>SA SOFTWARE AND NETWORK SOLUTIONS</span><span>KŐSZEG · HUNGARY · WORKING WORLDWIDE</span></div>
      </section>
    </main>
  )
}
