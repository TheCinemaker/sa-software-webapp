import Image from 'next/image'
import Link from 'next/link'
import { ContactBand, Ongoing } from '@/components/blocks'
import { WorkSwitcher } from '@/components/work-switcher'
import { Products, SideProject } from '@/components/products'
import { NetworkTiers } from '@/components/network-tiers'

const capabilities = [
  { n: '01', tag: 'SOFTWARE ENGINEERING', title: 'Szoftver, ami a működésed része.', body: 'Egyedi webalkalmazások, ügyfélportálok, foglalási és jegyértékesítő rendszerek. Nem kész sablonokat alakítunk át: a folyamatodra építjük a rendszert.', tech: 'Next.js · React · TypeScript · Supabase', href: '/szoftverfejlesztes', link: 'Szoftverfejlesztés' },
  { n: '02', tag: 'NETWORK & IT INFRASTRUCTURE', title: 'Stabil alap minden digitális rendszer mögött.', body: 'Strukturált kábelezés, switching, routing, VLAN, optikai hálózatok, vállalati Wi-Fi és rackrendszerek tervezése, kiépítése és dokumentálása.', tech: 'LAN · WLAN · VLAN · Fiber · Routing · Switching', href: '/halozati-megoldasok', link: 'Hálózati infrastruktúra' },
  { n: '03', tag: 'SYSTEM INTEGRATION', title: 'A rendszerek akkor jók, ha együtt dolgoznak.', body: 'API-integrációk, üzleti automatizálás, hoteltechnológia, self check-in, QR-alapú jegyek és digitális önkiszolgáló megoldások.', tech: 'API · Automation · PMS · Payments · IoT', href: '/automatizalas', link: 'Rendszerintegráció' },
]

const steps = [
  ['01', 'Felmérés', 'Megértjük a feladatot, a meglévő környezetet és az üzleti célt.'],
  ['02', 'Tervezés', 'Meghatározzuk az architektúrát, a műszaki tartalmat és az ütemezést.'],
  ['03', 'Megvalósítás', 'Fejlesztés, telepítés, konfigurálás és integráció – ellenőrizhető lépésekben.'],
  ['04', 'Támogatás', 'Dokumentált átadás, hibajavítás és továbbfejlesztés.'],
]

export default function Page() {
  return (
    <main className="sa-home">
      <section className="sa-hero" aria-labelledby="hero-title">
        <div className="sa-hero-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="wrap sa-hero-content">
          <p className="sa-kicker sa-reveal">SOFTWARE ENGINEERING · NETWORKING · INTEGRATION</p>
          <h1 id="hero-title" className="sa-hero-title">
            <span>Technológia,</span>
            <span className="sa-gradient-word">ami összeköt.</span>
          </h1>
          <div className="sa-hero-bottom">
            <p className="sa-hero-copy">Egyedi szoftverek. Megbízható infrastruktúra. Integrált rendszerek. A koncepciótól az éles működésig.</p>
            <div className="sa-hero-actions">
              <Link className="sa-button sa-button-primary" href="/ajanlatkeres">Beszéljünk a projektedről <span>↗</span></Link>
              <a className="sa-text-link" href="#referenciak">Munkáink <span>↓</span></a>
            </div>
          </div>
          <div className="sa-hero-visual sa-reveal-up">
            <Image src="/hero-poster.jpg" alt="SA Software and Network Solutions – technológiai infrastruktúra" width={1920} height={1080} priority sizes="100vw" />
            <div className="sa-hero-visual-caption"><span>SA / SYSTEMS IN MOTION</span><span>KŐSZEG · HUNGARY · WORKING WORLDWIDE</span></div>
          </div>
          <div className="sa-hero-index"><span>01 — 04</span><span>SCROLL TO EXPLORE</span></div>
        </div>
      </section>

      <section className="sa-intro wrap">
        <p className="sa-kicker">ONE PARTNER. CONNECTED SYSTEMS.</p>
        <div className="sa-intro-grid">
          <h2 className="sa-display sa-reveal-left">A technológia<br />nem különálló<br /><em>darabokból áll.</em></h2>
          <div className="sa-intro-text sa-reveal-right">
            <p>Az alkalmazásnak, a hálózatnak és az eszközöknek együtt kell működniük. Mi mindhárom területen otthon vagyunk – ezért a teljes rendszerben gondolkodunk.</p>
            <p>A szoftverfejlesztéstől a fizikai infrastruktúráig olyan megoldásokat építünk, amelyek a mindennapi működésben is megállják a helyüket.</p>
          </div>
        </div>
      </section>

      <section className="sa-capabilities" id="szolgaltatasok">
        <div className="wrap">
          <div className="sa-section-heading">
            <p className="sa-kicker">WHAT WE DO</p>
            <h2 className="sa-display">Három terület.<br /><em>Egy rendszerben.</em></h2>
          </div>
          <div className="sa-capability-list">
            {capabilities.map((c, i) => (
              <article className={`sa-capability sa-reveal-${i % 2 ? 'right' : 'left'}`} key={c.n}>
                <div className="sa-capability-meta"><span>{c.n}</span><span>{c.tag}</span></div>
                <div className="sa-capability-body">
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <p className="sa-techline">{c.tech}</p>
                  <Link className="sa-arrow-link" href={c.href}>{c.link} <span>↗</span></Link>
                </div>
                <div className="sa-capability-mark" aria-hidden="true">{i === 0 ? '01' : i === 1 ? '02' : '03'}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sa-story-section">
        <div className="wrap sa-story-layout">
          <div className="sa-story-sticky">
            <div className="sa-story-screen">
              <Image src="/terep/rack-utana.jpg" alt="Dokumentált hálózati infrastruktúra" width={1200} height={900} sizes="(max-width: 900px) 100vw, 52vw" />
              <div className="sa-screen-overlay">
                <span>SA / INFRASTRUCTURE</span>
                <div className="sa-signal"><i /><i /><i /><i /><i /><i /><i /><i /></div>
                <strong>CONNECTED<br />BY DESIGN.</strong>
                <small>NETWORK STATUS · OPERATIONAL</small>
              </div>
            </div>
          </div>
          <div className="sa-story-copy">
            <article><span>01 / ARCHITECTURE</span><h3>Először a teljes rendszert látjuk.</h3><p>Felmérjük a környezetet, a felhasználókat, az adatfolyamokat és a műszaki korlátokat. A jó megoldás a megfelelő tervezéssel kezdődik.</p></article>
            <article><span>02 / ENGINEERING</span><h3>Az elemek összeállnak.</h3><p>Hardver, hálózat, alkalmazás és külső szolgáltatások egy átgondolt architektúrában kapcsolódnak össze.</p></article>
            <article><span>03 / DEPLOYMENT</span><h3>Nem csak elkészül. Működik.</h3><p>Telepítés, konfigurálás, tesztelés és dokumentáció. A rendszer átadásakor nem maradnak nyitott kérdések.</p></article>
            <article><span>04 / CONTINUITY</span><h3>A támogatás az átadás után is tart.</h3><p>Hibajavítás, karbantartás és továbbfejlesztés – a technológia együtt változik a vállalkozással.</p></article>
          </div>
        </div>
      </section>

      <section className="sa-work-section" id="referenciak">
        <div className="wrap">
          <div className="sa-section-heading sa-work-heading">
            <div><p className="sa-kicker">SELECTED WORK · REAL SYSTEMS</p><h2 className="sa-display">Nem koncepció.<br /><em>Működő projektek.</em></h2></div>
            <p>Válassz projektet, nézd meg a felületet, majd nyisd meg az éles rendszert.</p>
          </div>
          <div className="sa-work-stage"><WorkSwitcher /></div>
        </div>
      </section>

      <section className="sa-products-section" id="termekek">
        <div className="wrap">
          <div className="sa-section-heading">
            <p className="sa-kicker">PRODUCTS & PLATFORMS</p>
            <h2 className="sa-display">Saját fejlesztések.<br /><em>Valós problémákra.</em></h2>
            <p className="sa-section-lead">A tapasztalatból termék lesz: újrahasznosítható rendszerek, amelyek egyszerűbbé teszik a napi működést.</p>
          </div>
          <Products />
          <SideProject />
        </div>
      </section>

      <section className="sa-infra-feature">
        <div className="wrap sa-infra-grid">
          <div className="sa-infra-copy sa-reveal-left">
            <p className="sa-kicker">INFRASTRUCTURE IN PRACTICE</p>
            <h2 className="sa-display">A stabil működés<br /><em>a részleteknél kezdődik.</em></h2>
            <p>Tervezett hálózati topológia, megfelelő eszközválasztás, rendezett rack, dokumentált végpontok. A megbízhatóság nem szerencse kérdése.</p>
            <Link className="sa-button sa-button-light" href="/halozati-megoldasok">Infrastruktúra megoldások <span>↗</span></Link>
          </div>
          <div className="sa-infra-image sa-reveal-right">
            <Image src="/terep/rack-utana.jpg" alt="Rendezett, dokumentált hálózati rack" width={1200} height={900} sizes="(max-width: 900px) 100vw, 50vw" />
            <span>STRUCTURED · DOCUMENTED · MAINTAINABLE</span>
          </div>
        </div>
      </section>

      <section className="sa-network-section">
        <div className="wrap">
          <div className="sa-section-heading"><p className="sa-kicker">NETWORK DESIGN</p><h2 className="sa-display">A megfelelő infrastruktúra<br /><em>a feladathoz méretezve.</em></h2></div>
          <NetworkTiers more />
        </div>
      </section>

      <section className="sa-process-section">
        <div className="wrap">
          <div className="sa-section-heading"><p className="sa-kicker">HOW WE WORK</p><h2 className="sa-display">Az első egyeztetéstől<br /><em>az üzembiztos működésig.</em></h2></div>
          <div className="sa-process-grid">
            {steps.map(([n, title, body]) => <article className="sa-process-step sa-reveal-up" key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="sa-latest-section">
        <div className="wrap"><div className="sa-section-heading"><p className="sa-kicker">LATEST PROJECTS</p><h2 className="sa-display">Ami mostanában<br /><em>élesedett.</em></h2></div><Ongoing /></div>
      </section>
      <ContactBand />
    </main>
  )
}
