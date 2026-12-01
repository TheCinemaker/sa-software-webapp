import Link from 'next/link'
import { huf, RENTAL } from '@/lib/rental'

const included = ['2–3 aloldalas, statikus weboldal', 'Domain név, regisztrációval', 'Tárhely és üzemeltetés', 'Havi 1 óra karbantartás']

export function RentalPricing() {
  return (
    <>
      <div className="rental">
        <div className="rental-price">
          <p>Belépő díj</p>
          <strong>{huf(RENTAL.setup)}</strong>
          <span>egyszer fizeted</span>
        </div>
        <div className="rental-price is-main">
          <p>Havidíj</p>
          <strong>{huf(RENTAL.monthly)}</strong>
          <span>havonta, legalább {RENTAL.minMonths} hónapig</span>
        </div>
        <div className="rental-includes">
          <p>Benne van</p>
          <ul>{included.map((item) => <li key={item}>{item}</li>)}</ul>
          <Link href="/ajanlatkeres?tema=berles"><span>Bérelni szeretnék</span><i aria-hidden="true">→</i></Link>
        </div>
      </div>
      <p className="rental-note">
        Fejlesztés és átalakítás: <strong>{huf(RENTAL.hourly)}</strong> / megkezdett óra. A hűségidő legalább {RENTAL.minMonths} hónap. A weboldal és a domain a mi tulajdonunk marad, te a használatukat bérled.
        Adatbázis, időpontfoglaló és hasonló funkció nincs benne; ha ilyen kell, arra egyedi ajánlatot adunk.
      </p>
    </>
  )
}
