import Image from 'next/image'
import Link from 'next/link'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { localePath } from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'

export function Products({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const { items, tryDemo, interested } = UI_COPY[lang].products
  const quoteHref = localePath(lang, 'quote')

  return (
    <div className="products">
      {items.map((p) => (
        <article key={p.name}>
          <div className="products-visual">
            {p.image ? (
              <Image
                src={p.image}
                alt={p.imageAlt ?? ''}
                fill
                sizes="(max-width: 960px) 100vw, 25vw"
              />
            ) : (
              <span className="products-monogram" aria-hidden="true">
                {p.monogram ?? p.name.slice(0, 2)}
              </span>
            )}
          </div>
          <p className="products-audience">
            {p.audience}
            <span>{p.status}</span>
          </p>
          <h3>{p.name}</h3>
          <p>{p.text}</p>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="products-links">
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer">
                <span>{tryDemo}</span>
                <i aria-hidden="true">↗</i>
              </a>
            )}
            <Link href={quoteHref}>
              <span>{interested}</span>
              <i aria-hidden="true">→</i>
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}

export function SideProject({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const { sideProject } = UI_COPY[lang].products
  return (
    <a className="side-project" href="https://emomap.pages.dev/" target="_blank" rel="noreferrer">
      <span>{sideProject.tag}</span>
      <strong>{sideProject.name}</strong>
      <p>{sideProject.text}</p>
      <i aria-hidden="true">↗</i>
    </a>
  )
}
