import Link from 'next/link'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { localePath } from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'

export function NetworkTiers({
  lang = DEFAULT_LOCALE,
  more = false,
}: {
  lang?: Locale
  more?: boolean
}) {
  const ui = UI_COPY[lang].networkTiers

  return (
    <>
      <ol className="tiers">
        {ui.tiers.map((t, i) => (
          <li key={t.name}>
            <div className="tier-scale" aria-hidden="true">
              {ui.tiers.map((s, level) => (
                <i key={s.name} className={level <= i ? 'is-on' : ''} />
              ))}
            </div>
            <h3>{t.name}</h3>
            <p>{t.text}</p>
            <ul aria-label={ui.brandsAria}>
              {t.brands.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {more && (
        <p className="tiers-more">
          <Link href={localePath(lang, 'network')}>{ui.moreLink}</Link>
        </p>
      )}
      <div className="tiers-foot">
        <p>
          <strong>{ui.footStrong}</strong> {ui.footText}
        </p>
        <Link href={localePath(lang, 'quote')}>
          <span>{ui.footCta}</span>
          <i aria-hidden="true">→</i>
        </Link>
      </div>
    </>
  )
}
