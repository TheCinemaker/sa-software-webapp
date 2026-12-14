import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { ContactBand, Ongoing, SplitButton } from '@/components/blocks'
import { ElectricalGallery, Faults, Installs } from '@/components/field-work'
import { FounderStory } from '@/components/founder-story'
import { NetworkCompare } from '@/components/network-compare'
import { NetworkTiers } from '@/components/network-tiers'
import { QuoteForm } from '@/components/quote-form'
import { RackCompare } from '@/components/rack-compare'
import { RentalPricing } from '@/components/rental-pricing'
import { ScrollHeadline } from '@/components/scroll-effects'
import { WorkSwitcher } from '@/components/work-switcher'
import { company } from '@/lib/company'
import { isLocale, type Locale } from '@/lib/i18n/config'
import { LEGAL_COPY } from '@/lib/i18n/legal'
import {
  allLocalizedSlugParams,
  getAlternates,
  localePath,
  resolvePageSlug,
} from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'
import { breadcrumbJsonLd, JsonLd, pageMetadata, serviceJsonLd } from '@/lib/seo'
import { getServiceById, type Proof } from '@/lib/services'

type Props = {
  params: Promise<{ lang: string; slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return allLocalizedSlugParams()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  if (!isLocale(lang)) return {}
  const pageId = resolvePageSlug(lang, slug)
  if (!pageId) return {}

  const path = localePath(lang, pageId)
  const alternates = getAlternates(pageId)

  if (pageId === 'quote') {
    const q = UI_COPY[lang].quote
    return pageMetadata({
      title: q.metaTitle,
      description: q.metaDescription,
      path,
      keywords: q.metaKeywords,
      locale: lang,
      alternates,
    })
  }

  if (pageId === 'legal') {
    const legal = LEGAL_COPY[lang]
    return pageMetadata({
      title: legal.metaTitle,
      description: legal.metaDescription,
      path,
      keywords: ['impresszum', 'imprint', 'impressum', 'GDPR', 'SA Software'],
      locale: lang,
      alternates,
    })
  }

  const service = getServiceById(lang, pageId)
  if (!service) return {}

  return pageMetadata({
    title: service.title,
    description: service.description,
    path,
    keywords: service.keywords,
    locale: lang,
    alternates,
  })
}

function ProofBlock({ kind, lang }: { kind: Proof; lang: Locale }) {
  const t = UI_COPY[lang].servicePage.proofTitles
  const blocks: Record<Proof, [string, ReactNode]> = {
    rental: [t.rental, <RentalPricing key="b" lang={lang} />],
    work: [t.work, <WorkSwitcher key="w" lang={lang} />],
    tiers: [t.tiers, <NetworkTiers key="r" lang={lang} />],
    rack: [
      t.rack,
      <div key="x" className="rack-grid">
        <div>
          <p>{t.rackLead}</p>
          <p className="rack-hint">{t.rackHint}</p>
        </div>
        <RackCompare lang={lang} />
      </div>,
    ],
    network: [
      t.network,
      <div key="n" className="story">
        <div>
          <p>{t.networkLead}</p>
          <SplitButton href={localePath(lang, 'quote')}>{t.networkCta}</SplitButton>
        </div>
        <NetworkCompare lang={lang} />
      </div>,
    ],
    faults: [t.faults, <Faults key="f" lang={lang} />],
    cameras: [t.cameras, <Installs key="c" lang={lang} only={['build', 'removal']} />],
    hotel: [t.hotel, <Installs key="h" lang={lang} only={['hotel']} />],
    terep: [t.terep, <Installs key="t" lang={lang} />],
    electrical: [t.electrical, <ElectricalGallery key="e" lang={lang} />],
    ongoing: [t.ongoing, <Ongoing key="o" lang={lang} />],
  }
  const [title, content] = blocks[kind]
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <ScrollHeadline>{title}</ScrollHeadline>
        </div>
        {content}
      </div>
    </section>
  )
}

function LegalSection({
  id,
  title,
  children,
}: {
  id?: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default async function LocalizedSubPage({ params }: Props) {
  const { lang, slug } = await params
  if (!isLocale(lang)) notFound()
  const pageId = resolvePageSlug(lang, slug)
  if (!pageId) notFound()

  if (pageId === 'quote') {
    const q = UI_COPY[lang].quote
    return (
      <main className="quote-page wrap">
        <div className="quote-intro">
          <p className="eyebrow">{q.eyebrow}</p>
          <h1>
            {q.h1} <em>{q.h1Accent}</em>
          </h1>
          <p>{q.lead}</p>
          <div className="quote-trust">
            <h2>{q.trustTitle}</h2>
            <ul>
              {q.trustItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="quote-direct">
              <span>{q.trustEmailLabel}</span>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </div>
          </div>
        </div>
        <QuoteForm lang={lang} />
      </main>
    )
  }

  if (pageId === 'legal') {
    const legal = LEGAL_COPY[lang]
    return (
      <main className="legal wrap">
        <p className="eyebrow">{legal.eyebrow}</p>
        <h1>{legal.h1}</h1>
        <p className="legal-updated">{legal.updated}</p>

        <LegalSection title={legal.providerTitle}>
          <dl>
            {legal.providerRows.map(([label, value, kind]) => (
              <div key={label} style={{ display: 'contents' }}>
                <dt>{label}</dt>
                <dd>
                  {kind === 'email' ? (
                    <a href={`mailto:${value}`}>{value}</a>
                  ) : kind === 'url' ? (
                    <a href={value}>{value}</a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p>{legal.providerNote}</p>
        </LegalSection>

        <LegalSection id="adatkezeles" title={legal.privacyTitle}>
          {legal.privacySections.map((sec) => (
            <div key={sec.heading}>
              <h3>{sec.heading}</h3>
              {sec.list && (
                <ul>
                  {sec.list.map((item) => (
                    <li key={item.bold}>
                      <strong>{item.bold}</strong> – {item.text}{' '}
                      {item.link && <a href={item.link.url}>{item.link.label}</a>}
                    </li>
                  ))}
                </ul>
              )}
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>
                  {p.strongPrefix && (
                    <>
                      <strong>{p.strongPrefix}</strong>{' '}
                    </>
                  )}
                  {p.text}
                  {p.hasEmail && (
                    <>
                      {' '}
                      <a href={`mailto:${company.email}`}>{company.email}</a>
                    </>
                  )}
                  {p.hasNaih && (
                    <>
                      {' '}
                      <a href="https://www.naih.hu/" target="_blank" rel="noreferrer">
                        naih.hu
                      </a>
                    </>
                  )}
                </p>
              ))}
            </div>
          ))}
        </LegalSection>

        <LegalSection id="sutik" title={legal.cookiesTitle}>
          <p>{legal.cookiesIntro}</p>
          <ul>
            {legal.cookiesKeys.map((k) => (
              <li key={k.key}>
                <strong>{k.key}:</strong> {k.text}
              </li>
            ))}
          </ul>
          <p>{legal.cookiesOutro}</p>
        </LegalSection>

        <LegalSection title={legal.changesTitle}>
          <p>{legal.changesText}</p>
        </LegalSection>
      </main>
    )
  }

  const service = getServiceById(lang, pageId)
  if (!service) notFound()
  const path = localePath(lang, service.id)
  const tall = service.image.height > service.image.width
  const ui = UI_COPY[lang].servicePage

  if (service.id === 'about') {
    return (
      <main>
        <JsonLd data={breadcrumbJsonLd(service.nav, path, lang)} />
        <FounderStory lang={lang} />
      </main>
    )
  }

  return (
    <main className="sa-service">
      <JsonLd data={breadcrumbJsonLd(service.nav, path, lang)} />
      <JsonLd data={serviceJsonLd(service.eyebrow, service.description, path, lang)} />

      <section className="page-hero">
        <div className="page-hero-grid wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href={localePath(lang, 'home')}>{ui.homeCrumb}</Link>
              <span aria-hidden="true">/</span>
              <span>{service.nav}</span>
            </nav>
            <h1>
              <span className="eyebrow">{service.eyebrow}</span>
              {service.h1} <em>{service.accent}</em>
            </h1>
            <p>{service.lead}</p>
            <div className="actions">
              <SplitButton href={localePath(lang, 'quote', service.quoteQuery ?? '')}>
                {ui.quoteCta}
              </SplitButton>
            </div>
          </div>
          <figure className={tall ? 'page-hero-shot is-tall' : 'page-hero-shot'}>
            <Image
              src={service.image.src}
              alt={service.image.alt}
              width={service.image.width}
              height={service.image.height}
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
            />
            {service.image.caption && (
              <figcaption>
                <a href={service.image.caption.url} target="_blank" rel="noreferrer">
                  {service.image.caption.text} <i aria-hidden="true">↗</i>
                </a>
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      <section className="section section-tight" aria-label={ui.featuresAria}>
        <ul className="features wrap">
          {service.features.map((f) => (
            <li key={f.title}>
              <h2>{f.title}</h2>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {service.proof.map((kind) => (
        <ProofBlock key={kind} kind={kind} lang={lang} />
      ))}

      {service.faq.length > 0 && (
        <section className="section" aria-labelledby="faq-title">
          <div className="wrap faq">
            <ScrollHeadline id="faq-title">{ui.faqTitle}</ScrollHeadline>
            <div>
              {service.faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav className="related wrap" aria-label={ui.relatedAria}>
        {service.related.map((relId) => {
          const other = getServiceById(lang, relId)
          return other ? (
            <Link key={relId} href={localePath(lang, relId)}>
              <span>{other.nav}</span>
              <i aria-hidden="true">→</i>
            </Link>
          ) : null
        })}
      </nav>

      <ContactBand lang={lang} />
    </main>
  )
}
