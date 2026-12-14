import Image from 'next/image'
import Link from 'next/link'
import { HorizontalWorkShowcase } from '@/components/horizontal-work-showcase'
import { Products, SideProject } from '@/components/products'
import { Faults } from '@/components/field-work'
import { RackCompare } from '@/components/rack-compare'
import type { Locale } from '@/lib/i18n/config'
import { HOME_COPY } from '@/lib/i18n/home'
import { localePath } from '@/lib/i18n/routes'

export function HomePage({ lang }: { lang: Locale }) {
  const copy = HOME_COPY[lang]
  const quoteHref = localePath(lang, 'quote')
  const aboutHref = localePath(lang, 'about')
  const networkHref = localePath(lang, 'network')

  return (
    <main className="ql-home">
      <section className="ql-hero">
        <div className="ql-hero-inner wrap">
          <div className="ql-hero-grid">
            <div className="ql-hero-copy">
              <div className="ql-eyebrow">
                <span className="ql-live-dot" aria-hidden="true" />
                {copy.hero.eyebrow}
              </div>
              <h1>
                {copy.hero.titleLine1}
                <br />
                <span>{copy.hero.titleAccent}</span>
              </h1>
              <p className="ql-hero-sub">{copy.hero.subtitle}</p>
              <div className="ql-hero-actions">
                <Link href={quoteHref} className="ql-button ql-button-accent">
                  {copy.hero.primaryCta} <span aria-hidden="true">↗</span>
                </Link>
                <a href="#szakteruletek" className="ql-scroll-link">
                  {copy.hero.secondaryCta} <span aria-hidden="true">↓</span>
                </a>
              </div>
              <ul className="ql-proof">
                {copy.hero.proof.map((item) => (
                  <li key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="ql-hero-compare">
              <span className="ql-hero-stamp">{copy.hero.stamp}</span>
              <RackCompare lang={lang} />
              <figcaption>{copy.hero.compareCaption}</figcaption>
            </figure>
          </div>
          <div className="ql-hero-index">
            <span>{copy.hero.indexLeft}</span>
            <span>{copy.hero.indexCenter}</span>
            <span>{copy.hero.indexRight}</span>
          </div>
        </div>
      </section>

      <section className="ql-statement">
        <div className="wrap">
          <div className="ql-kicker">{copy.statement.kicker}</div>
          <div className="ql-statement-grid">
            <h2>
              {copy.statement.titleLine1}
              <br />
              {copy.statement.titleLine2}
              <br />
              <em>{copy.statement.titleAccent1}</em>
              <br />
              <em>{copy.statement.titleAccent2}</em>
            </h2>
            <div className="ql-statement-copy">
              <p className="ql-statement-lead">{copy.statement.lead}</p>
              <p>{copy.statement.copy}</p>
              <Link href={aboutHref} className="ql-inline-link">
                {copy.statement.cta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ql-disciplines" id="szakteruletek">
        <div className="wrap">
          <div className="ql-section-top">
            <div>
              <div className="ql-kicker">{copy.disciplines.kicker}</div>
              <h2>
                {copy.disciplines.title}
                <br />
                <em>{copy.disciplines.titleAccent}</em>
              </h2>
            </div>
            <p>{copy.disciplines.lead}</p>
          </div>
          <div className="ql-discipline-list">
            {copy.disciplines.items.map((item) => (
              <article className="ql-discipline" key={item.number}>
                <div className="ql-discipline-visual">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 55vw"
                  />
                  <span className="ql-image-index">
                    {item.number} / {String(copy.disciplines.items.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="ql-discipline-copy">
                  <div className="ql-kicker">{item.label}</div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <div className="ql-tags">{item.tags}</div>
                  <Link className="ql-inline-link" href={localePath(lang, item.pageId)}>
                    {item.link} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HorizontalWorkShowcase lang={lang} />

      <section className="ql-products">
        <div className="wrap">
          <div className="ql-section-top">
            <div>
              <div className="ql-kicker">{copy.products.kicker}</div>
              <h2>
                {copy.products.title}
                <br />
                <em>{copy.products.titleAccent}</em>
              </h2>
            </div>
            <div className="ql-products-intro">
              <p>{copy.products.lead}</p>
              <Link href={quoteHref} className="ql-inline-link">
                {copy.products.cta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <Products lang={lang} />
          <SideProject lang={lang} />
        </div>
      </section>

      <section className="ql-field">
        <div className="wrap">
          <div className="ql-field-grid">
            <div className="ql-field-copy">
              <div className="ql-kicker">{copy.field.kicker}</div>
              <h2>
                {copy.field.title}
                <br />
                <em>{copy.field.titleAccent}</em>
              </h2>
              <p className="ql-field-lead">{copy.field.lead}</p>
              <p className="ql-field-hint">{copy.field.hint}</p>
            </div>
            <div className="ql-field-side">
              <div className="ql-hotel-strip">
                <span>{copy.field.hotelLabel}</span>
                <ul>
                  {copy.field.hotels.map((hotel) => (
                    <li key={hotel}>{hotel}</li>
                  ))}
                </ul>
              </div>
              <Link href={networkHref} className="ql-button ql-button-light">
                {copy.field.cta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="ql-field-faults">
            <div className="ql-kicker">{copy.field.faultsKicker}</div>
            <Faults lang={lang} />
          </div>
        </div>
      </section>

      <section className="ql-process">
        <div className="wrap">
          <div className="ql-kicker">{copy.process.kicker}</div>
          <div className="ql-process-head">
            <h2>
              {copy.process.title}
              <br />
              <em>{copy.process.titleAccent}</em>
            </h2>
            <p>{copy.process.lead}</p>
          </div>
          <div className="ql-process-grid">
            {copy.process.steps.map((step) => (
              <article key={step.num}>
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ql-founder">
        <div className="wrap ql-founder-grid">
          <div>
            <div className="ql-kicker">{copy.founder.kicker}</div>
            <h2 className="ql-founder-name">Avar Szilveszter</h2>
            <p className="ql-founder-role">{copy.founder.role}</p>
          </div>
          <div className="ql-founder-copy">
            <p>{copy.founder.sentence}</p>
            <span className="ql-c16-chip" aria-hidden="true">
              LOAD &quot;SA&quot;,8,1 · RUN
            </span>
            <div className="ql-founder-foot">
              <Link href={aboutHref} className="ql-inline-link">
                {copy.founder.cta} <span aria-hidden="true">↗</span>
              </Link>
              <span className="ql-founder-meta">{copy.founder.meta}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ql-contact" id="kapcsolat">
        <Image
          className="ql-contact-image"
          src="/terep/vilagitas-ter.webp"
          alt={copy.contact.imageAlt}
          fill
          sizes="100vw"
        />
        <div className="ql-contact-shade" />
        <div className="wrap ql-contact-inner">
          <div className="ql-kicker">{copy.contact.kicker}</div>
          <h2>
            {copy.contact.title}
            <br />
            <em>{copy.contact.titleAccent}</em>
          </h2>
          <p>{copy.contact.copy}</p>
          <Link href={quoteHref} className="ql-button ql-button-accent">
            {copy.contact.cta} <span aria-hidden="true">↗</span>
          </Link>
          <div className="ql-contact-foot">
            <span>{copy.contact.footLeft}</span>
            <span>{copy.contact.footRight}</span>
          </div>
        </div>
      </section>
    </main>
  )
}
