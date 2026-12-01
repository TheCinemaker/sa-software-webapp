'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { createStore, type Store } from '@/lib/crm/store'
import type { Database } from '@/lib/crm/types'
import { ContactDetail, Contacts } from './contacts'
import { Overview } from './overview'
import { Prices } from './prices'
import { Projects } from './projects'
import { Rentals, today } from './rentals'
import { rentalDue } from '@/lib/rental'
import { QuoteEditor, Quotes } from './quotes'
import { Requests } from './requests'
import { AdminContext, confirmDiscard, forgetUnsaved, hasUnsaved } from './ui'
import { Visitors } from './visitors'

const TABS = [
  ['#attekintes', 'Áttekintés'], ['#keresek', 'Ajánlatkérések'], ['#ugyfelek', 'Ügyfelek'], ['#projektek', 'Projektek'], ['#berlesek', 'Bérlések'],
  ['#ajanlatok', 'Árajánlatok'], ['#arlista', 'Árlista'], ['#latogatok', 'Látogatók'],
]

function Login({ store, onDone }: { store: Store; onDone: () => void }) {
  const [error, setError] = useState('')
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
    const { error } = await store.client.auth.signInWithPassword({ email: f.email, password: f.password })
    if (error) setError('Hibás e-mail-cím vagy jelszó.')
    else onDone()
  }
  return (
    <form className="a-login" onSubmit={submit}>
      <h1>SA CRM</h1>
      <label className="a-field"><span>E-mail</span><input name="email" type="email" required autoComplete="username" /></label>
      <label className="a-field"><span>Jelszó</span><input name="password" type="password" required autoComplete="current-password" /></label>
      {error && <p className="a-late" role="alert">{error}</p>}
      <button type="submit" className="a-primary">Belépés</button>
    </form>
  )
}

export function AdminApp() {
  const [store, setStore] = useState<Store | null>()
  const [signedIn, setSignedIn] = useState<boolean>()
  const [db, setDb] = useState<Database>()
  const [error, setError] = useState('')
  const [hash, setHash] = useState('#attekintes')

  const shown = useRef('#attekintes')

  useEffect(() => {
    const read = () => {
      const next = window.location.hash || '#attekintes'
      if (next !== shown.current && hasUnsaved()) {
        // maradás: a címsor visszaáll, a szerkesztett oldal nem töltődik újra
        if (!confirmDiscard()) return window.history.replaceState(null, '', shown.current)
        forgetUnsaved()
      }
      shown.current = next
      setHash(next)
    }
    const warn = (event: BeforeUnloadEvent) => { if (hasUnsaved()) event.preventDefault() }
    read()
    window.addEventListener('hashchange', read)
    window.addEventListener('beforeunload', warn)
    createStore().then(async (s) => {
      setStore(s)
      if (!s) return
      setSignedIn(!!(await s.client.auth.getSession()).data.session)
    })
    return () => {
      window.removeEventListener('hashchange', read)
      window.removeEventListener('beforeunload', warn)
    }
  }, [])

  const reload = useCallback(async () => {
    if (!store) return
    setDb(await store.load())
  }, [store])

  useEffect(() => {
    if (signedIn) reload().catch((e) => setError(e.message))
  }, [signedIn, reload])

  if (store === undefined) return <p className="a-empty">Betöltés…</p>
  if (store === null) {
    return (
      <div className="a-login">
        <h1>SA CRM</h1>
        <p>Az adatbázis még nincs beállítva. A lépések a projekt <code>supabase/BEALLITAS.md</code> fájljában vannak.</p>
        <Link href="/">Vissza a weboldalra</Link>
      </div>
    )
  }
  if (!signedIn) return <Login store={store} onDone={() => setSignedIn(true)} />
  if (!db) return <p className="a-empty">{error || 'Adatok betöltése…'}</p>

  const run = async (action: () => Promise<unknown>) => {
    try {
      setError('')
      await action()
      await reload()
      return true
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ismeretlen hiba.')
      return false
    }
  }
  const go = (next: string) => { window.location.hash = next; window.scrollTo(0, 0) }

  const [view, a, b] = hash.slice(1).split('/')
  const active = view === 'ugyfel' ? '#ugyfelek' : view === 'ajanlat' ? '#ajanlatok' : `#${view}`
  const content =
    view === 'keresek' ? <Requests /> :
    view === 'ugyfelek' ? <Contacts /> :
    view === 'ugyfel' ? <ContactDetail key={a} id={a} /> :
    view === 'projektek' ? <Projects /> :
    view === 'berlesek' ? <Rentals /> :
    view === 'ajanlatok' ? <Quotes /> :
    view === 'ajanlat' ? <QuoteEditor key={hash} id={a === 'uj' ? undefined : a} contactId={a === 'uj' ? b : undefined} /> :
    view === 'arlista' ? <Prices /> :
    view === 'latogatok' ? <Visitors /> : <Overview />

  const fresh = db.quote_requests.filter((r) => r.status === 'új').length
  const late = db.rentals.filter((r) => rentalDue(r, today()).amount > 0).length

  return (
    <AdminContext.Provider value={{ db, store, run, go }}>
      <div className="admin">
        <aside className="a-noprint">
          <p className="a-logo">SA <span>CRM</span></p>
          <nav aria-label="Admin menü">
            {TABS.map(([h, label]) => (
              <a key={h} href={h} aria-current={active === h ? 'page' : undefined}>{label}{h === '#keresek' && fresh > 0 && <b>{fresh}</b>}{h === '#berlesek' && late > 0 && <b>{late}</b>}</a>
            ))}
          </nav>
          <div className="a-side">
            <button type="button" onClick={() => run(async () => {})}>Frissítés</button>
            <button type="button" onClick={async () => {
              if (hasUnsaved() && !confirmDiscard()) return
              forgetUnsaved()
              await store.client.auth.signOut()
              setDb(undefined)
              setSignedIn(false)
            }}>Kilépés</button>
            <Link href="/" target="_blank">Weboldal ↗</Link>
          </div>
        </aside>
        <main>
          {error && <p className="a-banner a-error a-noprint" role="alert">{error}</p>}
          {content}
        </main>
      </div>
    </AdminContext.Provider>
  )
}
