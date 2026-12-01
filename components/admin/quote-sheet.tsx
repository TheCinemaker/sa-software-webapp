import { company } from '@/lib/company'
import { calculate, money, RATES, SURCHARGES } from '@/lib/crm/quote'
import { day } from '@/lib/crm/format'
import type { Currency, QuoteData, QuoteLine } from '@/lib/crm/types'
import { RENTAL } from '@/lib/rental'
import './quote-sheet.css'

const num = (value: number) => value.toLocaleString('hu-HU')

const GROUPS: [QuoteLine['kind'], string][] = [
  ['labor', 'Munkadíj'],
  ['material', 'Anyag és eszköz'],
  ['other', 'Egyéb költség'],
]

type Props = { number: string; date: string; validUntil: string; title: string; currency: Currency; data: QuoteData }

/** A nyomtatható, A4-es árajánlat. Ugyanez látszik előnézetként a képernyőn. */
export function QuoteSheet({ number, date, validUntil, title, currency, data }: Props) {
  const result = calculate(data, currency)
  const client = data.client
  const surcharge = SURCHARGES.find((s) => s.id === data.surcharge)
  let index = 0
  // bérlésnél a díjazás feltételei a megjegyzésben állnak, az óradíjas szabály ott nem érvényes
  const rental = data.lines.some((l) => l.name.startsWith(`${RENTAL.service}:`))

  const travel = [
    result.travelKm > 0 && { name: 'Kiszállási díj (oda-vissza)', qty: `${num(data.km)} km`, price: RATES[currency].km, amount: result.travelKm },
    result.travelTime > 0 && { name: 'Utazási idő', qty: `${num(data.travelHours)} óra`, price: RATES[currency].travelHour, amount: result.travelTime },
  ].filter((row) => !!row)

  const row = (name: string, qty: string, price: number, amount: number, key: string) => (
    <tr key={key}>
      <td className="q-index">{String(++index).padStart(2, '0')}</td>
      <td className="q-name">{name || '–'}</td>
      <td>{qty}</td>
      <td>{price ? money(price, currency) : '–'}</td>
      <td className="q-amount">{amount ? money(amount, currency) : 'díjmentes'}</td>
    </tr>
  )

  // az összesítő csak azokat a sorokat mutatja, amelyek tényleg szerepelnek
  const summary = [
    ['Munkadíj', result.labor],
    [surcharge && result.percent ? `Felár (+${result.percent}%, ${surcharge.label.toLowerCase()})` : 'Felár', result.surcharge],
    ['Anyag és eszköz', result.material],
    ['Egyéb költség', result.other],
    ['Kiszállás és utazás', result.travelKm + result.travelTime],
  ].filter(([, value]) => Number(value) > 0) as [string, number][]

  return (
    <div className="q-wrap">
      <article className="q-sheet">
        <header className="q-head">
          <div className="q-brand">
            <b>SA</b>
            <p><strong>{company.name}</strong><span>Szoftver · Hálózat · Automatizálás</span></p>
          </div>
          <div className="q-title">
            <span>Árajánlat</span>
            <strong>{number}</strong>
            <p>Kelt: <b>{day(date)}</b> · Érvényes: <b>{validUntil ? day(validUntil) : '–'}</b></p>
          </div>
        </header>

        <div className="q-body">
          <div className="q-parties">
            <section>
              <h2>Ajánlatadó</h2>
              <strong>{company.name}</strong>
              <p>{company.owner} egyéni vállalkozó</p>
              <p>{company.zip} {company.city}, {company.street}</p>
              <p>Adószám: {company.taxNumber}</p>
              <p>Nyilvántartási szám: {company.registrationNumber}</p>
            </section>
            <section>
              <h2>Megrendelő</h2>
              <strong>{client.company || client.name || '–'}</strong>
              {client.company && client.name && <p>{client.name}</p>}
              {client.address && <p>{client.address}</p>}
              {client.taxNumber && <p>Adószám: {client.taxNumber}</p>}
              {client.email && <p>{client.email}</p>}
            </section>
          </div>

          <div className="q-subject">
            <span>Az ajánlat tárgya</span>
            <h1>{title || 'Árajánlat'}</h1>
          </div>

          <table className="q-items">
            <thead><tr><th>#</th><th>Megnevezés</th><th>Mennyiség</th><th>Egységár</th><th>Összeg</th></tr></thead>
            {GROUPS.map(([kind, label]) => {
              const lines = result.lines.filter((l) => l.kind === kind)
              return lines.length ? (
                <tbody key={kind}>
                  <tr className="q-group"><th colSpan={5}>{label}</th></tr>
                  {lines.map((l) => row(l.name, `${num(l.billed)} ${l.unit}`, l.price, l.amount, l.key))}
                </tbody>
              ) : null
            })}
            {travel.length > 0 && (
              <tbody>
                <tr className="q-group"><th colSpan={5}>Kiszállás</th></tr>
                {travel.map((t) => row(t.name, t.qty, t.price, t.amount, t.name))}
              </tbody>
            )}
          </table>

          <div className="q-sum">
            <div className="q-tax">
              {data.taxNote && <p>{data.taxNote}</p>}
              {data.notes && <div className="q-notes"><h2>Megjegyzés</h2><p>{data.notes}</p></div>}
            </div>
            <div className="q-totals">
              <dl>
                {summary.length > 1 && summary.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{money(value, currency)}</dd></div>)}
                {result.discountAmount > 0 && (
                  <>
                    <div className="q-line"><dt>Részösszeg</dt><dd>{money(result.subtotal, currency)}</dd></div>
                    <div className="q-discount"><dt>Kedvezmény ({num(result.discount)}%)</dt><dd>−{money(result.discountAmount, currency)}</dd></div>
                  </>
                )}
              </dl>
              <p className="q-total"><span>Fizetendő</span><strong>{money(result.total, currency)}</strong></p>
            </div>
          </div>

          <div className="q-closing">
            <section className="q-terms">
              <h2>Feltételek</h2>
              <ul>
                <li>Az anyag-, eszköz- és licencköltségek csak a külön feltüntetett tételeket tartalmazzák.</li>
                {!rental && <li>Óradíjas munka elszámolása megkezdett 30 perces egységekben, legalább 1 óra.</li>}
                <li>A méteráras és darabáras tételek a ténylegesen elvégzett és elfogadott mennyiség szerint számolandók el.</li>
                <li>A módosuló műszaki tartalom és az utólag kért változtatások új kalkulációt igényelnek.</li>
                <li>Az ajánlat az érvényességi időn belül aláírással vagy írásos visszaigazolással fogadható el.</li>
              </ul>
            </section>
            <div className="q-sign">
              <div><i /><span>Ajánlatadó</span><small>{company.owner}</small></div>
              <div><i /><span>Megrendelő: elfogadom</span><small>Dátum, aláírás</small></div>
            </div>
          </div>
        </div>

        <footer className="q-foot">
          <span>{company.email}</span>
          <span>{company.zip} {company.city}</span>
        </footer>
      </article>
    </div>
  )
}
