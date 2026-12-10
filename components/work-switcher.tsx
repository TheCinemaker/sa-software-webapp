'use client'

import Image from 'next/image'
import { useEffect, useState, type KeyboardEvent } from 'react'

type Project = {
  id: string
  name: string
  kind: string
  domain: string
  url: string
  lead: string
  facts: string[]
  desktop: string
  mobile: string
  extra?: { src: string; label: string }
  stat?: { value: string; label: string }
}

const projects: Project[] = [
  {
    id: 'visitkoszeg',
    name: 'visitKőszeg',
    kind: 'Turisztikai app',
    domain: 'visitkoszeg.hu',
    url: 'https://visitkoszeg.hu',
    lead: 'Szerelemprojekt: kis turistaappnak indult, ma már a városi szórólapokon is ott a helye. Programok, látnivalók és térképek a látogató telefonján.',
    facts: [
      'Programok és események, visszaszámlálóval a következőig',
      'Látnivalók, gasztronómia, szállások és szabadidő',
      'Térképek, parkolás és élő időjárás',
      'Magyar, angol és német nyelven, kioszk módban is',
    ],
    desktop: '/work/visitkoszeg-desktop.jpg',
    mobile: '/work/visitkoszeg-mobile.jpg',
    extra: { src: '/work/kiosk.jpg', label: 'Kioszk mód' },
  },
  {
    id: 'hacienda',
    name: 'Aurora Hacienda',
    kind: 'Szállodai oldal',
    domain: 'aurorahaciendazanzibar.com',
    url: 'https://aurorahaciendazanzibar.com',
    lead: 'Butikhotel weboldala Zanzibáron, saját arculattal: a vendég körbenéz, és a nyitóoldalról kér foglalást.',
    facts: [
      'Nyolc nyelven, a jobbról balra írt arab is',
      'Foglalási kérés saját dátumválasztóval',
      'Szobák, étterem, élmények és utazási információk',
      'Telefonra szabott nézet',
    ],
    desktop: '/work/hacienda-desktop.jpg',
    mobile: '/work/hacienda-mobile.jpg',
  },
  {
    id: 'orsolya',
    name: 'Orsolya-nap',
    kind: 'Fesztivál app',
    domain: 'orsolya.visitkoszeg.hu',
    url: 'https://orsolya.visitkoszeg.hu',
    lead: 'Az Orsolya-napi gasztrofesztivál appja: standok, ételek, térkép és programok a látogató telefonján.',
    facts: [
      '38 civil szervezet standjai, közel 190 étel és ital',
      'Térkép a standokkal, mosdókkal és ingyenes parkolókkal',
      'Keresés, kedvencek és napokra bontott programok',
      'Főzőverseny és közönségszavazás',
    ],
    desktop: '/work/orsolya-desktop.jpg',
    mobile: '/work/orsolya-mobile.jpg',
    stat: { value: '2 500+', label: 'megnyitás 1 400+ készülékről, az app számlálója szerint (2026. december)' },
  },
  {
    id: 'kiemet',
    name: 'kiemet.hu',
    kind: 'Telepíthető időjárás app',
    domain: 'kiemet.hu',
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
    id: 'ktsze',
    name: 'KTSZE',
    kind: 'Egyesületi portál',
    domain: 'ktsze.hu',
    url: 'https://ktsze.hu',
    lead: 'A Kőszegi Turisztikai Szövetség portálja: nyilvános oldal a látogatóknak, zárt munkafelület a tagoknak és az elnökségnek.',
    facts: [
      'Hírek, munkacsoportok és online jelentkezés',
      'Tagi felület: adatlap, tagdíj, dokumentumok',
      'Elnökségi admin: tagnyilvántartás, határozatok, hírlevél',
      'Szerepkörökhöz kötött jogosultságok',
    ],
    desktop: '/work/ktsze-desktop.jpg',
    mobile: '/work/ktsze-mobile.jpg',
  },
  {
    id: 'arcticclean',
    name: 'Arctic Clean',
    kind: 'Landing oldal',
    domain: 'arcticclean.hu',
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
  const [viewMode, setViewMode] = useState<'web' | 'kiosk'>('web')

  useEffect(() => {
    // A "#kiemet" típusú linkek kiválasztják a projektet és odagörgetnek.
    const open = (hash: string) => {
      const id = hash.slice(1)
      if (!projects.some((p) => p.id === id)) return false
      setActive(id)
      setViewMode('web')
      document.getElementById(`panel-${id}`)?.closest('section')?.scrollIntoView()
      return true
    }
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

  const selectProject = (id: string) => {
    setActive(id)
    setViewMode('web')
  }

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = projects[(index + step + projects.length) % projects.length]
    selectProject(next.id)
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
            onClick={() => selectProject(p.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <strong>{p.name}</strong>
            <span>{p.kind}</span>
          </button>
        ))}
      </div>

      {projects.map((p) => {
        const showKiosk = Boolean(p.extra && viewMode === 'kiosk')
        return (
          <article
            key={p.id}
            id={`panel-${p.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${p.id}`}
            className="work-panel"
            hidden={active !== p.id}
          >
            <div className="work-visual">
              <div className="work-toolbar">
                <span className="work-domain">{p.domain}</span>
                {p.extra && (
                  <div className="work-view-toggle" role="group" aria-label="Nézet választása">
                    <button
                      type="button"
                      aria-pressed={viewMode === 'web'}
                      onClick={() => setViewMode('web')}
                    >
                      Asztali és mobil
                    </button>
                    <button
                      type="button"
                      aria-pressed={viewMode === 'kiosk'}
                      onClick={() => setViewMode('kiosk')}
                    >
                      {p.extra.label}
                    </button>
                  </div>
                )}
              </div>

              {showKiosk && p.extra ? (
                <div className="work-kiosk-stage">
                  <figure className="shot-frame shot-kiosk">
                    <div className="shot-bar">
                      <span>KIOSZK · 1080×1920</span>
                    </div>
                    <Image
                      src={p.extra.src}
                      alt={`${p.name}: ${p.extra.label}`}
                      width={1080}
                      height={1920}
                      sizes="(max-width: 900px) 70vw, 24vw"
                    />
                  </figure>
                </div>
              ) : (
                <div className="work-gallery">
                  <figure className="shot-frame shot-desktop">
                    <div className="shot-bar">
                      <span>ASZTALI NÉZET</span>
                      <span>{p.domain}</span>
                    </div>
                    <Image
                      src={p.desktop}
                      alt={`${p.name} asztali nézet`}
                      width={1440}
                      height={900}
                      sizes="(max-width: 900px) 100vw, 48vw"
                    />
                  </figure>
                  <figure className="shot-frame shot-mobile">
                    <div className="shot-bar">
                      <span>MOBIL</span>
                    </div>
                    <Image
                      src={p.mobile}
                      alt={`${p.name} mobil nézet`}
                      width={780}
                      height={1688}
                      sizes="(max-width: 900px) 40vw, 16vw"
                    />
                  </figure>
                </div>
              )}
            </div>

            <div className="work-info">
              <p className="work-lead">{p.lead}</p>
              <ul>
                {p.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              {p.stat && (
                <p className="work-stat">
                  <strong>{p.stat.value}</strong>
                  <span>{p.stat.label}</span>
                </p>
              )}
              <a className="btn" href={p.url} target="_blank" rel="noreferrer">
                <span>Megnyitás élőben</span>
                <i aria-hidden="true">↗</i>
              </a>
            </div>
          </article>
        )
      })}
    </div>
  )
}
