'use client'

import Image from 'next/image'
import { useEffect, useState, type CSSProperties, type KeyboardEvent } from 'react'

const projects = [
  {
    id: 'visitkoszeg',
    tone: '#46d3ff',
    name: 'visitKőszeg',
    kind: 'Városi webapp',
    url: 'https://visitkoszeg.hu',
    lead: 'Egy egész város a zsebben: programok visszaszámlálóval, gasztronómia, térkép, parkolás és élő időjárás.',
    facts: [
      'Online ételrendelés és QR-kódos digitális pincér',
      'Jegyrendszer Apple és Google Wallet jeggyel, beléptető szkennerrel',
      'Kioszk üzemmód álló érintőkijelzőre',
    ],
    desktop: '/work/visitkoszeg-desktop.jpg',
    mobile: '/work/visitkoszeg-mobile.jpg',
    extra: { src: '/work/kiosk.jpg', label: 'Kioszk mód' },
  },
  {
    id: 'kiemet',
    tone: '#9d7bff',
    name: 'kiemet.hu',
    kind: 'Telepíthető időjárás app',
    url: 'https://kiemet.hu',
    lead: 'Kőszegi időjárás élő mérőállomás-adatokkal és saját, kézzel írt előrejelzéssel. Telefonra telepíthető.',
    facts: [
      'Élő mérések, webkamerák, radar és felhőtérkép',
      'Többmodelles hóelőrejelzés: ICON-D2, ICON-EU, ECMWF, GFS',
      'Viharjelző értesítés, játékok, támogatói felület',
    ],
    desktop: '/work/kiemet-desktop.jpg',
    mobile: '/work/kiemet-mobile.jpg',
    stat: { value: '250 000+', label: 'megnyitás az oldal számlálója szerint (2026. november)' },
  },
  {
    id: 'arcticclean',
    tone: '#e25bff',
    name: 'Arctic Clean',
    kind: 'Landing oldal',
    url: 'https://arcticclean.hu',
    lead: 'Klímatisztító vállalkozás bemutatkozó oldala, amelynek egy dolga van: a látogatóból hívás legyen.',
    facts: [
      'Egy koppintásos hívás és időpont-egyeztetés',
      'Előtte–utána csúszka, átlátható árak, GYIK',
      'Helyi keresésre hangolva, impresszummal és sütikezeléssel',
    ],
    desktop: '/work/arcticclean-desktop.jpg',
    mobile: '/work/arcticclean-mobile.jpg',
  },
]

export function WorkSwitcher() {
  const [active, setActive] = useState(projects[0].id)

  useEffect(() => {
    // A "#kiemet" típusú linkek kiválasztják a projektet és odagörgetnek.
    const open = (hash: string) => {
      const id = hash.slice(1)
      if (!projects.some((p) => p.id === id)) return false
      setActive(id)
      document.getElementById(`panel-${id}`)?.closest('section')?.scrollIntoView()
      return true
    }
    // Kattintást figyelünk, mert ugyanarra a hash-re másodszor nem jön hashchange.
    const onClick = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      const link = (event.target as Element).closest('a[href^="#"]')
      const hash = link?.getAttribute('href')
      if (hash && open(hash)) {
        event.preventDefault()
        window.history.replaceState(null, '', hash)
      }
    }
    const onHashChange = () => open(window.location.hash)
    const initial = window.setTimeout(onHashChange, 100)
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.clearTimeout(initial)
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = projects[(index + step + projects.length) % projects.length]
    setActive(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <div className="work">
      <div className="work-tabs" role="tablist" aria-label="Referenciamunkák">
        {projects.map((p, i) => (
          <button
            key={p.id}
            id={`tab-${p.id}`}
            type="button"
            role="tab"
            aria-selected={active === p.id}
            aria-controls={`panel-${p.id}`}
            tabIndex={active === p.id ? 0 : -1}
            onClick={() => setActive(p.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <strong>{p.name}</strong>
            <span>{p.kind}</span>
          </button>
        ))}
      </div>

      {projects.map((p) => (
        <article key={p.id} id={`panel-${p.id}`} role="tabpanel" aria-labelledby={`tab-${p.id}`} className="work-panel" style={{ '--tone': p.tone } as CSSProperties} hidden={active !== p.id}>
          <div className="work-visual">
            <span className="work-watermark" aria-hidden="true">{p.name}</span>
            <figure className="shot shot-desktop">
              <Image src={p.desktop} alt={`${p.name} asztali nézet`} width={1440} height={900} sizes="(max-width: 900px) 100vw, 60vw" />
            </figure>
            <figure className="shot shot-mobile">
              <Image src={p.mobile} alt={`${p.name} mobil nézet`} width={780} height={1688} sizes="(max-width: 900px) 30vw, 14vw" />
            </figure>
            {p.extra && (
              <figure className="shot shot-extra">
                <Image src={p.extra.src} alt={`${p.name}: ${p.extra.label}`} width={1080} height={1920} sizes="14vw" />
                <figcaption>{p.extra.label}</figcaption>
              </figure>
            )}
          </div>
          <div className="work-info">
            <p>{p.lead}</p>
            <ul>{p.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
            {p.stat && (
              <p className="work-stat"><strong>{p.stat.value}</strong><span>{p.stat.label}</span></p>
            )}
            <a className="btn" href={p.url} target="_blank" rel="noreferrer"><span>Megnézem élőben</span><i aria-hidden="true">↗</i></a>
          </div>
        </article>
      ))}
    </div>
  )
}
