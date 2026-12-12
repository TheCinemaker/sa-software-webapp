import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { UI_COPY } from '@/lib/i18n/ui'

export function Faults({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const { faultLabel, causeLabel, faults } = UI_COPY[lang].fieldWork

  return (
    <div className="faults">
      {faults.map((f) => (
        <figure key={f.src} className="fault">
          <div className="fault-photo">
            <Image
              src={f.src}
              alt={f.alt}
              width={f.width}
              height={f.height}
              sizes="(max-width: 960px) 100vw, 48vw"
            />
            {f.mark && <i className="fault-mark" style={f.mark} aria-hidden="true" />}
          </div>
          <figcaption>
            <span className="fault-code">{f.code}</span>
            <div className="fault-part">
              <p className="fault-label">{faultLabel}</p>
              <h3>{f.symptom}</h3>
            </div>
            <div className="fault-part fault-part-cause">
              <p className="fault-label fault-label-ok">{causeLabel}</p>
              <p>{f.cause}</p>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Installs({
  lang = DEFAULT_LOCALE,
  only = ['hotel', 'build', 'removal'],
}: {
  lang?: Locale
  only?: ('hotel' | 'build' | 'removal')[]
}) {
  const { installs } = UI_COPY[lang].fieldWork

  return (
    <div className="installs" data-count={only.length}>
      {only.map((key) => {
        const item = installs[key]
        const spanFull = only.length === 3 && item.wide
        const ratio = item.wide ? '1280 / 520' : '16 / 9'
        return (
          <figure
            key={key}
            className={spanFull ? 'install-card install-wide' : 'install-card'}
          >
            <div className="install-photo" style={{ aspectRatio: ratio }}>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={spanFull ? '100vw' : '(max-width: 960px) 100vw, 48vw'}
              />
            </div>
            <figcaption>
              <strong>{item.title}</strong>
              <span>{item.place}</span>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
