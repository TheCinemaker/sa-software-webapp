import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContactBand, Ongoing, SplitButton } from '@/components/blocks'
import { ScrollHeadline } from '@/components/scroll-effects'
import { Faults, Installs } from '@/components/field-work'
import { NetworkCompare } from '@/components/network-compare'
import { NetworkTiers } from '@/components/network-tiers'
import { RackCompare } from '@/components/rack-compare'
import { RentalPricing } from '@/components/rental-pricing'
import { WorkSwitcher } from '@/components/work-switcher'
import { FounderStory } from '@/components/founder-story'
import { getService, services, type Proof } from '@/lib/services'
import { breadcrumbJsonLd, JsonLd, pageMetadata, serviceJsonLd } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug)
  if (!service) return {}
  return pageMetadata({ title: service.title, description: service.description, path: `/${service.slug}`, keywords: service.keywords })
}

function ProofBlock({ kind }: { kind: Proof }) {
  const blocks: Record<Proof, [string, React.ReactNode]> = {
    rental: ['Mennyibe kerül?', <RentalPricing key="b" />],
    work: ['Élesben futó munkáink', <WorkSwitcher key="w" />],
    tiers: ['A családi háztól a luxushotelig', <NetworkTiers key="r" />],
    rack: [
      'Rackrendezés: előtte és utána',
      <div key="x" className="rack-grid">
        <div>
          <p>Kábelrengetegben a hibát órákig keresed. Rendezett szekrényben látod, mi hova megy, és bővíteni sem rémálom.</p>
          <p className="rack-hint">Húzd el a csúszkát: ugyanaz a szekrény, előtte és utána.</p>
        </div>
        <RackCompare />
      </div>,
    ],
    network: [
      'Jelerősítő-káoszból egy hálózat',
      <div key="n" className="story">
        <div>
          <p>Egy orvos házában egymásra pakolt range extenderek próbálták lefedni a lakást. Lecseréltük az egészet központilag kezelt TP-Link Omada hozzáférési pontokra.</p>
          <SplitButton href="/ajanlatkeres">Nálam is ez a baj</SplitButton>
        </div>
        <NetworkCompare />
      </div>,
    ],
    faults: ['Valódi hibák a terepről', <Faults key="f" />],
    cameras: ['Kiépítés és bontás', <Installs key="c" only={['build', 'removal']} />],
    hotel: ['Önkiszolgálás a gyakorlatban', <Installs key="h" only={['hotel']} />],
    terep: ['Képek a terepről', <Installs key="t" />],
    ongoing: ['Frissen élesedett', <Ongoing key="o" />],
  }
  const [title, content] = blocks[kind]
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head"><ScrollHeadline>{title}</ScrollHeadline></div>
        {content}
      </div>
    </section>
  )
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug)
  if (!service) notFound()
  const path = `/${service.slug}`
  const tall = service.image.height > service.image.width

  // a bemutatkozás saját felépítésű oldal
  if (service.slug === 'rolunk') {
    return (
      <main>
        <JsonLd data={breadcrumbJsonLd(service.nav, path)} />
        <FounderStory />
      </main>
    )
  }

  return (
    <main className="sa-service">
      <JsonLd data={breadcrumbJsonLd(service.nav, path)} />
      <JsonLd data={serviceJsonLd(service.eyebrow, service.description, path)} />

      <section className="page-hero">
        <div className="page-hero-grid wrap">
          <div>
            <nav className="crumbs" aria-label="Morzsamenü"><Link href="/">Főoldal</Link><span aria-hidden="true">/</span><span>{service.nav}</span></nav>
            <h1>
              <span className="eyebrow">{service.eyebrow}</span>
              {service.h1} <em>{service.accent}</em>
            </h1>
            <p>{service.lead}</p>
            <div className="actions">
              <SplitButton href={service.quote ?? '/ajanlatkeres'}>Ajánlatkérés</SplitButton>
            </div>
          </div>
          <figure className={tall ? 'page-hero-shot is-tall' : 'page-hero-shot'}>
            <Image src={service.image.src} alt={service.image.alt} width={service.image.width} height={service.image.height} sizes="(max-width: 900px) 100vw, 50vw" priority />
            {service.image.caption && (
              <figcaption><a href={service.image.caption.url} target="_blank" rel="noreferrer">{service.image.caption.text} <i aria-hidden="true">↗</i></a></figcaption>
            )}
          </figure>
        </div>
      </section>

      <section className="section section-tight" aria-label="Mit tartalmaz">
        <ul className="features wrap">
          {service.features.map((f) => (
            <li key={f.title}><h2>{f.title}</h2><p>{f.text}</p></li>
          ))}
        </ul>
      </section>

      {service.proof.map((kind) => <ProofBlock key={kind} kind={kind} />)}

      {service.faq.length > 0 && (
        <section className="section" aria-labelledby="faq-title">
          <div className="wrap faq">
            <ScrollHeadline id="faq-title">Gyakori kérdések</ScrollHeadline>
            <div>
              {service.faq.map((item) => (
                <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav className="related wrap" aria-label="Kapcsolódó szolgáltatások">
        {service.related.map((slug) => {
          const other = getService(slug)
          return other ? <Link key={slug} href={`/${slug}`}><span>{other.nav}</span><i aria-hidden="true">→</i></Link> : null
        })}
      </nav>

      <ContactBand />
    </main>
  )
}
