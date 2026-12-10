import Link from 'next/link'

const tiers = [
  {
    name: 'Családi ház',
    text: 'Stabil Wi-Fi minden szobában és a kertben is, egyetlen hálózatnévvel, jelerősítő-halmok nélkül.',
    brands: ['UniFi', 'TP-Link Omada'],
  },
  {
    name: 'Szálloda, vendéglátás',
    text: 'Sok vendég egyszerre, elkülönített hálózatok és központi felügyelet, hogy a recepción ne a Wi-Fi legyen a téma.',
    brands: ['HPE Aruba', 'Cisco Meraki', 'UniFi'],
  },
  {
    name: 'Luxushotel',
    text: 'Felhőből menedzselt, nagy rendelkezésre állású infrastruktúra, ahol a vendég a hibát sosem láthatja.',
    brands: ['Cisco Meraki'],
  },
]

/** more: a főoldalon a rendbetételek és terepképek oldalára is visz */
export function NetworkTiers({ more = false }: { more?: boolean }) {
  return (
    <>
      <ol className="tiers">
        {tiers.map((t, i) => (
          <li key={t.name}>
            {/* a sávok száma mutatja a rendszer léptékét */}
            <div className="tier-scale" aria-hidden="true">
              {tiers.map((s, level) => (
                <i key={s.name} className={level <= i ? 'is-on' : ''} />
              ))}
            </div>
            <h3>{t.name}</h3>
            <p>{t.text}</p>
            <ul aria-label="Ajánlott rendszerek">
              {t.brands.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {more && (
        <p className="tiers-more">
          <Link href="/halozati-megoldasok">Rackrendezés előtte–utána, valódi hibák és terepképek →</Link>
        </p>
      )}
      <div className="tiers-foot">
        <p>
          <strong>Komplett tervezés és kivitelezés.</strong> Egyedi árazás, a részleteket megbeszéljük.
        </p>
        <Link href="/ajanlatkeres">
          <span>Beszéljünk róla</span>
          <i aria-hidden="true">→</i>
        </Link>
      </div>
    </>
  )
}
