import Link from 'next/link'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { localePath } from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'
import { huf, RENTAL } from '@/lib/rental'

export function RentalPricing({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const ui = UI_COPY[lang].rentalPricing
  const topicQuery = lang === 'en' ? '?topic=rental' : lang === 'de' ? '?thema=miete' : '?tema=berles'

  return (
    <>
      <div className="rental">
        <div className="rental-price">
          <p>{ui.setupLabel}</p>
          <strong>{huf(RENTAL.setup)}</strong>
          <span>{ui.setupSub}</span>
        </div>
        <div className="rental-price is-main">
          <p>{ui.monthlyLabel}</p>
          <strong>{huf(RENTAL.monthly)}</strong>
          <span>{ui.monthlySub(RENTAL.minMonths)}</span>
        </div>
        <div className="rental-includes">
          <p>{ui.includesLabel}</p>
          <ul>
            {ui.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link href={localePath(lang, 'quote', topicQuery)}>
            <span>{ui.cta}</span>
            <i aria-hidden="true">→</i>
          </Link>
        </div>
      </div>
      <p className="rental-note">{ui.note(huf(RENTAL.hourly), RENTAL.minMonths)}</p>
    </>
  )
}
