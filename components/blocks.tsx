import Link from 'next/link'
import { ScrollHeadline } from '@/components/scroll-effects'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { localePath } from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'

export function SplitButton({
  href,
  children,
  ghost = false,
}: {
  href: string
  children: React.ReactNode
  ghost?: boolean
}) {
  const className = ghost ? 'btn btn-ghost' : 'btn'
  const content = (
    <>
      <span>{children}</span>
      <i aria-hidden="true">→</i>
    </>
  )
  return href.startsWith('/') ? (
    <Link className={className} href={href}>
      {content}
    </Link>
  ) : (
    <a className={className} href={href}>
      {content}
    </a>
  )
}

export function Ongoing({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const { items, openLive } = UI_COPY[lang].ongoing
  return (
    <div className="ongoing">
      {items.map((item) => (
        <article key={item.title}>
          <p className="eyebrow eyebrow-accent">{item.status}</p>
          {item.progress !== undefined && (
            <div
              className="ongoing-progress"
              role="img"
              aria-label={`${item.progress}%`}
            >
              <i style={{ width: `${item.progress}%` }} />
            </div>
          )}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul className="ongoing-done">
            {item.done.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {item.next && <p className="ongoing-next">{item.next}</p>}
          {item.url && (
            <a className="ongoing-link" href={item.url} target="_blank" rel="noreferrer">
              {openLive}
            </a>
          )}
          <ul className="ongoing-tags">
            {item.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

export function ContactBand({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const ui = UI_COPY[lang].contactBand
  return (
    <section id="kapcsolat" className="contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow">{ui.eyebrow}</p>
        <ScrollHeadline as="h2" id="contact-title">
          {ui.title}
        </ScrollHeadline>
        <div className="actions">
          <SplitButton href={localePath(lang, 'quote')}>{ui.cta}</SplitButton>
        </div>
      </div>
    </section>
  )
}
