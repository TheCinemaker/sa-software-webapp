import Link from 'next/link'
import { ContactBand, Ongoing, SplitButton } from '@/components/blocks'
import { Faults, Installs } from '@/components/field-work'
import { Journey } from '@/components/journey'
import { WorkSwitcher } from '@/components/work-switcher'
import { company } from '@/lib/company'

const chapters = [
  {
    eyebrow: '01 · Kábel',
    title: 'A fizikai alap.',
    text: 'Hálózatépítés, strukturált kábelezés, rendezett rack. És a hibakeresés, amikor valami „néha nem megy”.',
    links: [['/halozati-megoldasok', 'Hálózati megoldások']],
  },
  {
    eyebrow: '02 · Jel',
    title: 'Lefedettség és szem.',
    text: 'Központilag kezelt Wi-Fi jelerősítő-káosz helyett, és IP kamerarendszerek, amelyek képe meg is érkezik.',
    links: [['/wifi-rendszerek', 'Wi-Fi rendszerek'], ['/kamerarendszerek', 'Kamerarendszerek']],
  },
  {
    eyebrow: '03 · Kód',
    title: 'Appok, amik élesben futnak.',
    text: 'Egyedi webalkalmazások: időpontfoglaló, jegyeladás, QR-kódos pincér. A képernyőkön a saját munkáink.',
    links: [['/webalkalmazasok', 'Webalkalmazások'], ['/szoftverfejlesztes', 'Szoftverfejlesztés']],
  },
  {
    eyebrow: '04 · Automatizálás',
    title: 'Magától megy.',
    text: 'Számlázás, jegyküldés, beléptetés, self check-in. Amit naponta kézzel csinálsz, azt a rendszer elintézi.',
    links: [['/automatizalas', 'Automatizálás']],
  },
]

const offers = [
  { name: 'Landing oldal', price: '250 000 Ft-tól', text: 'Egy oldal, egy cél: hívjanak, írjanak, foglaljanak. Egyedi megjelenés, nem sablonból.', href: '/webalkalmazasok' },
  { name: 'Egyedi webapp', price: 'Egyedi ajánlat', text: 'Foglalás, jegyeladás, rendelés, admin felület. Ami a te működésedhez kell.', href: '/szoftverfejlesztes' },
  { name: 'Hálózat és Wi-Fi', price: 'Felmérés alapján', text: 'Hibakeresés, rendbetétel vagy új kiépítés: kábelezés, rack, hozzáférési pontok.', href: '/halozati-megoldasok' },
]

export default function Page() {
  return (
    <main>
      <Journey>
        <section className="chapter chapter-hero" data-chapter>
          <div className="wrap">
            <div className="chapter-copy">
              <h1>
                <span className="eyebrow">&gt; Szoftverfejlesztés és IT megoldások</span>
                <span className="hero-word">Kódtól</span>
                <span className="hero-word hero-word-glow">kábelig.</span>
              </h1>
              <p>Webalkalmazást fejlesztünk, és megépítjük a hálózatot is, amin fut. Kőszegről, egy kézből, számlával.</p>
              <div className="actions">
                <SplitButton href={company.phoneHref}>{company.phoneDisplay}</SplitButton>
                <SplitButton ghost href="#munkak">Munkáink</SplitButton>
              </div>
              <p className="scroll-cue" aria-hidden="true"><i />Görgess végig a rendszeren</p>
            </div>
          </div>
        </section>
        {chapters.map((c) => (
          <section key={c.eyebrow} className="chapter" data-chapter>
            <div className="wrap">
              <div className="chapter-copy">
                <p className="eyebrow">{c.eyebrow}</p>
                <h2>{c.title}</h2>
                <p>{c.text}</p>
                <div className="chapter-links">
                  {c.links.map(([href, label]) => <Link key={href} href={href}>{label} →</Link>)}
                </div>
              </div>
            </div>
          </section>
        ))}
      </Journey>

      <section id="munkak" className="section section-work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">&gt; Referenciák</p>
            <h2 id="work-title">Élesben <em>fut.</em></h2>
            <p>Nem látványterv. Mindhármat megnyithatod most.</p>
          </div>
          <WorkSwitcher />
        </div>
      </section>

      <section id="terep" className="section section-field" aria-labelledby="field-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">&gt; Terepmunka</p>
            <h2 id="field-title">A hiba a <em>részletekben</em> van.</h2>
            <p>Saját képek a terepről: hibakeresés, beüzemelés, kiépítés.</p>
          </div>
          <Faults />
          <Installs />
        </div>
      </section>

      <section id="most" className="section" aria-labelledby="now-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">&gt; Folyamatban</p>
            <h2 id="now-title">Most ezen <em>dolgozunk.</em></h2>
          </div>
          <Ongoing />
        </div>
      </section>

      <section id="arak" className="section" aria-labelledby="price-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">&gt; Árak</p>
            <h2 id="price-title">Mibe <em>kerül?</em></h2>
            <p>Alanyi adómentes számlát adunk, az árra nem jön ÁFA.</p>
          </div>
          <div className="offers">
            {offers.map((o) => (
              <Link key={o.name} href={o.href} className="offer">
                <h3>{o.name}</h3>
                <p>{o.text}</p>
                <strong>{o.price}</strong>
                <i aria-hidden="true">→</i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </main>
  )
}
