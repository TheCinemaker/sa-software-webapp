import Image from 'next/image'
import {
  ArrowDown,
  ArrowUpRight,
  Blocks,
  Cable,
  Camera,
  Check,
  CloudCog,
  Code2,
  Hotel,
  House,
  Radio,
  ShieldCheck,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ScrollStory } from '@/components/scroll-story'
import { SystemStack } from '@/components/system-stack'

const email = 'avar.szilveszter@gmail.com'

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Egyedi szoftverfejlesztés',
    text: 'Az üzleti folyamataidra szabott webes rendszerek, automatizációk és digitális megoldások — a koncepciótól a stabil üzemeltetésig.',
    tags: ['Webalkalmazások', 'Integrációk', 'Automatizáció'],
    visual: 'code',
  },
  {
    number: '02',
    icon: Cable,
    title: 'Strukturált hálózat',
    text: 'Komplett réz- és optikai hálózatok tervezése, kábelezése és átadása. Átlátható, mérhető infrastruktúra, amelyre hosszú távon lehet építeni.',
    tags: ['Tervezés', 'Kábelezés', 'Rack rendszerek'],
    visual: 'network',
  },
  {
    number: '03',
    icon: Radio,
    title: 'Professzionális Wi-Fi',
    text: 'Egyenletes lefedettség szállodában, apartmanházban vagy családi házban. Megfelelő kapacitás, stabil roaming és központi felügyelet.',
    tags: ['Site survey', 'Roaming', 'Központi kezelés'],
    visual: 'wifi',
  },
  {
    number: '04',
    icon: Camera,
    title: 'Kamera és biztonság',
    text: 'Megbízható IP-kamerarendszerek, távoli eléréssel és átgondolt rögzítéssel. Pontosan ott figyel, ahol valóban szükség van rá.',
    tags: ['IP kamerák', 'Rögzítés', 'Távoli elérés'],
    visual: 'camera',
  },
]

const portfolioProjects = [
  {
    number: '01',
    category: 'SZÁLLODA & RESORT',
    title: 'Boutique Hotel & Resort Hálózati Infrastruktúra',
    client: '42 szoba, wellness és konferenciaközpont · Balatonfüred',
    specs: [
      '10G SFP+ optikai gerincvonal az épületszintek és part között',
      '38 db Ubiquiti UniFi 6 Pro és Mesh hozzáférési pont',
      'Elszeparált VLAN-ok: Vendég, PMS, Beléptetés, Kamerák, VoIP',
      'Redundáns dual-WAN automatikus failover (Optika + 5G backup)',
    ],
    metric: '99.99%',
    metricLabel: 'Szezoni rendelkezésre állás',
    tags: ['Ubiquiti UniFi', '10G Optika', 'VLAN 802.1Q', 'Wi-Fi 6'],
  },
  {
    number: '02',
    category: 'LOGISZTIKA & IPAR',
    title: 'Logisztikai Raktárkezelő & Komissiózó Rendszer',
    client: 'Középvállalati disztribútor (4 raktárcsarnok, 12 000 m²) · Győr / Bp',
    specs: [
      'Egyedi webes komissiózó felület ipari vonalkódolvasókra',
      'Valós idejű WebSocket raktárkészlet és lokációkövetés',
      'Automatikus GLS / DPD / MPL címkenyomtatás és ERP szinkron',
      'Offline-tűrő PWA architektúra gyengébb térerőjű zónákhoz',
    ],
    metric: '-45%',
    metricLabel: 'Rendelés-feldolgozási idő',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'REST / WS'],
  },
  {
    number: '03',
    category: 'SMART VILLA & PRÉMIUM INGATLAN',
    title: '4K AI Kamera & Hálózati Ökoszisztéma',
    client: 'Prémium magáningatlan (650 m² villa + park) · Budapest, II. kerület',
    specs: [
      'Rejtett strukturált rack szekrény, falba simuló Wi-Fi pontok',
      '14 db 4K ColorVu éjjellátó kamera személy- és járműfelismeréssel',
      'Helyi titkosított NVR RAID rögzítés külső havidíjak nélkül',
      'Biztonságos WireGuard VPN távoli elérés mobilról és laptopról',
    ],
    metric: '14 db',
    metricLabel: '4K ColorVu AI kamera 0/24 védelemmel',
    tags: ['4K AI CCTV', 'UniFi Network', 'PoE+ Switch', 'WireGuard VPN'],
  },
  {
    number: '04',
    category: 'APARTMANHÁZ',
    title: 'Okoszár & Vendég Wi-Fi Automatizációs Rendszer',
    client: 'Apartman üzemeltető cég (18 különálló lakás) · Siófok',
    specs: [
      'Airbnb & Booking.com API foglalási naptár szinkronizáció',
      'Dinamikus belépési PIN kód generálás TTLock okoszárakhoz',
      'Automatikus SMS & e-mail kiküldés vendég Wi-Fi hozzáféréssel',
      'Központi kontroller felhős távoli hibaelhárítással',
    ],
    metric: '100%',
    metricLabel: 'Emberi beavatkozásmentes check-in',
    tags: ['Cloud Functions', 'TTLock API', 'UniFi Cloud', 'Naptárszinkron'],
  },
]

const process = [
  ['01', 'Felmérés', 'Megismerjük az épületet, az igényeket és a meglévő rendszereket.'],
  ['02', 'Tervezés', 'Egyetlen átlátható tervben hangoljuk össze a fizikai és digitális rétegeket.'],
  ['03', 'Kivitelezés', 'Precíz telepítés, dokumentált hálózat és tiszta, átadható rendszer.'],
  ['04', 'Felügyelet', 'Remote monitoring, karbantartás és gyors beavatkozás, amikor szükséges.'],
]

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span>S</span>
      <span>A</span>
    </span>
  )
}

function ServiceVisual({ type }: { type: string }) {
  if (type === 'code') {
    return (
      <div className="code-window" aria-hidden="true">
        <div className="window-bar"><i /><i /><i /><span>system.deploy</span></div>
        <div className="code-lines">
          <p><b>01</b><span className="code-blue">const</span> infrastructure = {'{'}</p>
          <p><b>02</b>&nbsp;&nbsp;status: <span className="code-blue">&apos;online&apos;</span>,</p>
          <p><b>03</b>&nbsp;&nbsp;monitoring: <span className="code-blue">true</span>,</p>
          <p><b>04</b>&nbsp;&nbsp;uptime: <span className="code-blue">&apos;continuous&apos;</span></p>
          <p><b>05</b>{'}'}</p>
        </div>
        <div className="system-status"><span />All systems operational</div>
      </div>
    )
  }

  if (type === 'network') {
    return (
      <div className="network-map" aria-hidden="true">
        <span className="node node-a"><Hotel /></span>
        <span className="node node-b"><Radio /></span>
        <span className="node node-c"><CloudCog /></span>
        <span className="node node-d"><ShieldCheck /></span>
        <i className="line line-a" /><i className="line line-b" /><i className="line line-c" />
        <span className="network-label">CORE / 10G</span>
      </div>
    )
  }

  if (type === 'wifi') {
    return (
      <div className="signal-stage" aria-hidden="true">
        <span className="signal-ring ring-one" /><span className="signal-ring ring-two" /><span className="signal-ring ring-three" />
        <span className="access-point"><Radio /></span>
        <span className="signal-label top">FLOOR 03 · 98%</span>
        <span className="signal-label bottom">SEAMLESS ROAMING</span>
      </div>
    )
  }

  return (
    <div className="camera-stage" aria-hidden="true">
      <div className="viewfinder"><span /><span /><span /><span /><Camera /></div>
      <p>CAM 04 · ONLINE</p><small>REMOTE VIEW / SECURE</small>
    </div>
  )
}

export default function Page() {
  return (
    <main className="overflow-clip">
      <header className="site-header">
        <a href="#top" className="brand" aria-label="SA Software and Network Solutions főoldal">
          <BrandMark />
          <span className="brand-name">SA <span>Software & Network Solutions</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Fő navigáció">
          <a href="#services">Szolgáltatások</a>
          <a href="#portfolio">Portfólió</a>
          <a href="#solutions">Megoldások</a>
          <a href="#process">Folyamat</a>
        </nav>
        <a className="header-contact" href={`mailto:${email}`}>
          Kapcsolat <ArrowUpRight aria-hidden="true" />
        </a>
      </header>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <Image
          src="/sa-infrastructure-hero.png"
          alt="Modern szállodai és hálózati infrastruktúra filmszerű környezetben"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-enter"><span /> SOFTWARE · NETWORK · SECURITY</p>
          <h1 id="hero-title" className="hero-title hero-enter hero-enter-delay">
            Rendszerek,<br />amelyek <em>működnek.</em>
          </h1>
          <p className="hero-copy hero-enter hero-enter-delay-2">
            Digitális megoldások és komplett infrastruktúra egy kézben. Szoftvert fejlesztünk, hálózatot építünk, és távolról is vigyázunk rá.
          </p>
          <div className="hero-actions hero-enter hero-enter-delay-3">
            <a className="primary-link" href="#services">Fedezd fel a megoldásokat <ArrowDown aria-hidden="true" /></a>
            <a className="text-link" href={`mailto:${email}`}>Beszéljünk a projektről <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-metrics hero-enter hero-enter-delay-3" aria-label="Fő kompetenciák">
          <div><span>01</span><strong>Tervezés</strong></div>
          <div><span>02</span><strong>Kivitelezés</strong></div>
          <div><span>03</span><strong>Üzemeltetés</strong></div>
        </div>
        <p className="scroll-note"><span /> GÖRGESS A RÉSZLETEKÉRT</p>
      </section>

      <ScrollStory />

      <section className="capability-rail" aria-label="Kompetenciák">
        {['SOFTWARE', 'NETWORK', 'SECURITY', 'REMOTE OPERATIONS'].map((item, index) => (
          <div key={item}><span>0{index + 1}</span>{item}</div>
        ))}
      </section>

      <SystemStack />

      <section id="services" className="services section-shell" aria-labelledby="services-title">
        <Reveal>
          <p className="section-kicker">KOMPETENCIÁK</p>
          <div className="section-heading-row">
            <h2 id="services-title">A háttérben minden<br />pontosan dolgozik.</h2>
            <p>Teljes körű technológiai kivitelezés és üzemeltetés, egyetlen felelős partnerrel.</p>
          </div>
        </Reveal>
        <div className="service-list">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <article className="service-row" key={service.number}>
                <Reveal direction={index % 2 ? 'right' : 'left'} className="service-visual-wrap">
                  <ServiceVisual type={service.visual} />
                </Reveal>
                <Reveal direction={index % 2 ? 'left' : 'right'} delay={100} className="service-content">
                  <div className="service-number">{service.number} <Icon aria-hidden="true" /></div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <ul>{service.tags.map((tag) => <li key={tag}><Check aria-hidden="true" />{tag}</li>)}</ul>
                </Reveal>
              </article>
            )
          })}
        </div>
      </section>

      <section id="portfolio" className="portfolio section-shell" aria-labelledby="portfolio-title">
        <Reveal>
          <p className="section-kicker">REFERENCIÁK</p>
          <div className="section-heading-row">
            <h2 id="portfolio-title">Megvalósult rendszerek,<br />amelyek működnek.</h2>
            <p>Valós referencia-projektek szállodákban, apartmanházakban és ipari környezetben.</p>
          </div>
        </Reveal>
        <div className="portfolio-grid">
          {portfolioProjects.map((project, index) => (
            <Reveal key={project.number} delay={index * 80} className="portfolio-card">
              <div>
                <div className="portfolio-meta">
                  <span>{project.number} / {project.category}</span>
                  <ArrowUpRight aria-hidden="true" />
                </div>
                <h3>{project.title}</h3>
                <p className="portfolio-client">{project.client}</p>
                <div className="portfolio-specs">
                  {project.specs.map((spec, sIdx) => (
                    <div key={sIdx}><i /><span>{spec}</span></div>
                  ))}
                </div>
              </div>
              <div className="portfolio-bottom">
                <div className="portfolio-metric">
                  <strong>{project.metric}</strong>
                  <span>{project.metricLabel}</span>
                </div>
                <div className="portfolio-tags">
                  {project.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="solutions" className="solutions" aria-labelledby="solutions-title">
        <div className="solutions-image" aria-hidden="true">
          <Image src="/sa-infrastructure-hero.png" alt="" fill sizes="50vw" className="object-cover" />
        </div>
        <div className="solutions-content">
          <Reveal direction="right">
            <p className="section-kicker">BÁRMILYEN LÉPTÉKBEN</p>
            <h2 id="solutions-title">Az épület működéséhez tervezve.</h2>
            <p className="solutions-lead">A vendégélménytől az otthoni biztonságig: a háttérben ugyanaz a stabil, átgondolt infrastruktúra dolgozik.</p>
          </Reveal>
          <div className="property-list">
            <Reveal delay={50}><div><Hotel aria-hidden="true" /><span><strong>Szállodák</strong><small>Nagy terhelés, teljes lefedettség, központi felügyelet.</small></span><ArrowUpRight aria-hidden="true" /></div></Reveal>
            <Reveal delay={100}><div><Blocks aria-hidden="true" /><span><strong>Apartmanházak</strong><small>Skálázható hálózat és elkülönített, biztonságos hozzáférés.</small></span><ArrowUpRight aria-hidden="true" /></div></Reveal>
            <Reveal delay={150}><div><House aria-hidden="true" /><span><strong>Családi házak</strong><small>Diszkrét technológia, stabil Wi-Fi és intelligens védelem.</small></span><ArrowUpRight aria-hidden="true" /></div></Reveal>
          </div>
        </div>
      </section>

      <section id="process" className="process section-shell" aria-labelledby="process-title">
        <Reveal>
          <p className="section-kicker">A MUNKAMÓDSZERÜNK</p>
          <h2 id="process-title">A stabil rendszer<br />nem a véletlen műve.</h2>
        </Reveal>
        <div className="process-grid">
          {process.map(([number, title, text], index) => (
            <Reveal delay={index * 80} key={number} className="process-step">
              <span>{number}</span><i aria-hidden="true" /><h3>{title}</h3><p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="remote section-shell">
        <Reveal direction="left" className="remote-panel">
          <div className="remote-radar" aria-hidden="true"><span /><i /><b /></div>
          <div>
            <p className="section-kicker">REMOTE OPERATIONS</p>
            <h2>Ott vagyunk,<br />akkor is, ha nem látsz minket.</h2>
            <p>Folyamatos távoli felügyelet és gyors hibaelhárítás. A rendszered állapotát nem akkor ismerjük meg, amikor már leállt.</p>
            <span className="live-status"><i /> RENDSZERFELÜGYELET ELÉRHETŐ</span>
          </div>
        </Reveal>
      </section>

      <section id="contact" className="contact section-shell">
        <Reveal>
          <p className="section-kicker">KÖVETKEZŐ LÉPÉS</p>
          <h2>Építsünk egy rendszert,<br /><em>amire számíthatsz.</em></h2>
          <p>Írd meg röviden, min dolgozol. Megnézzük, hogyan tudjuk stabilabbá, gyorsabbá és biztonságosabbá tenni.</p>
          <a className="contact-link" href={`mailto:${email}`}>{email}<ArrowUpRight aria-hidden="true" /></a>
        </Reveal>
      </section>

      <footer className="footer section-shell">
        <a href="#top" className="footer-brand"><BrandMark /><span><strong>SA</strong> Software and Network Solutions</span></a>
        <p>Szoftver · Hálózat · Biztonság · Üzemeltetés</p>
        <a href="#top">Vissza az elejére <ArrowUpRight aria-hidden="true" /></a>
      </footer>
    </main>
  )
}
