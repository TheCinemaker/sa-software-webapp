import Image from 'next/image'
import Link from 'next/link'
import { BasicScreen } from '@/components/basic-screen'
import { ContactBand, SplitButton } from '@/components/blocks'
import { Reveal, ScrollHeadline } from '@/components/scroll-effects'
import { ABOUT_COPY } from '@/lib/i18n/about'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { localePath } from '@/lib/i18n/routes'

export function FounderStory({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const copy = ABOUT_COPY[lang]
  const homeHref = localePath(lang, 'home')
  const quoteHref = localePath(lang, 'quote')

  return (
    <>
      <section className="about-hero">
        <div className="wrap about-hero-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href={homeHref}>{copy.crumbsHome}</Link>
              <span aria-hidden="true">/</span>
              <span>{copy.crumbsCurrent}</span>
            </nav>
            <p className="eyebrow eyebrow-accent">{copy.eyebrow}</p>
            <h1>
              {copy.h1} <em>{copy.h1Accent}</em>
            </h1>
            <p className="about-lead">{copy.lead1}</p>
            <p className="about-lead">{copy.lead2}</p>
            <div className="actions">
              <SplitButton href={quoteHref}>{copy.cta}</SplitButton>
            </div>
          </div>
          <BasicScreen caption={copy.basicCaption} ariaLabel={copy.basicAria} />
        </div>
      </section>

      <section className="section about-path" aria-labelledby="path-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{copy.pathEyebrow}</p>
            <ScrollHeadline id="path-title">{copy.pathTitle}</ScrollHeadline>
          </div>
          <ol className="about-steps">
            {copy.milestones.map((m, i) => (
              <li key={m.line}>
                <Reveal delay={(i % 3) * 90}>
                  <span className="about-line" aria-hidden="true">
                    {m.line}
                  </span>
                  <p className="eyebrow eyebrow-accent">{m.date}</p>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-sites" aria-labelledby="sites-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{copy.sitesEyebrow}</p>
            <ScrollHeadline id="sites-title">{copy.sitesTitle}</ScrollHeadline>
            <p>{copy.sitesNote}</p>
          </div>
          <div className="about-sites-grid">
            <div className="about-places">
              {copy.places.map((group) => (
                <div key={group.country} className="about-country">
                  <h3>{group.country}</h3>
                  <ul>
                    {group.hotels.map((h) => (
                      <li key={`${h.site}-${h.city}`}>
                        <strong>{h.site}</strong>
                        <span className="about-city">{h.city}</span>
                        <span className="about-work">{h.work}</span>
                        {h.scope && (
                          <span className="about-scope">
                            {h.scope.map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="about-photos">
              <figure>
                <Image
                  src="/terep/kamera-kiepites.webp"
                  alt={copy.photo1Alt}
                  width={1545}
                  height={869}
                  sizes="(max-width: 960px) 100vw, 32vw"
                />
                <figcaption>{copy.photo1Caption}</figcaption>
              </figure>
              <figure>
                <Image
                  src="/terep/checkin.webp"
                  alt={copy.photo2Alt}
                  width={1280}
                  height={520}
                  sizes="(max-width: 960px) 100vw, 32vw"
                />
                <figcaption>{copy.photo2Caption}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-own" aria-labelledby="own-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{copy.ownEyebrow}</p>
            <ScrollHeadline id="own-title">{copy.ownTitle}</ScrollHeadline>
          </div>
          <ul className="about-cards">
            {copy.own.map((p) => (
              <li key={p.name}>
                <a href={p.url} target="_blank" rel="noreferrer">
                  <div className="about-shot">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      width={1440}
                      height={900}
                      sizes="(max-width: 960px) 100vw, 32vw"
                    />
                  </div>
                  <h3>
                    {p.name}
                    <i aria-hidden="true">↗</i>
                  </h3>
                  <p>{p.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section about-ai" aria-labelledby="ai-title">
        <div className="wrap about-ai-grid">
          <div>
            <p className="eyebrow eyebrow-accent">{copy.aiEyebrow}</p>
            <ScrollHeadline id="ai-title">{copy.aiTitle}</ScrollHeadline>
          </div>
          <div className="about-ai-copy">
            <p>{copy.aiCopy1}</p>
            <p>{copy.aiCopy2}</p>
          </div>
        </div>
      </section>

      <ContactBand lang={lang} />
    </>
  )
}
