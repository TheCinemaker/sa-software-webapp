import Image from 'next/image'
import Link from 'next/link'
import { BasicScreen } from '@/components/basic-screen'
import { ContactBand, SplitButton } from '@/components/blocks'
import { Reveal, ScrollHeadline } from '@/components/scroll-effects'

// A sorszámok BASIC-sorszámok: a történet sorrendben fut végig.
const milestones = [
  {
    line: 10,
    date: '1980-as évek vége',
    title: 'Commodore 16 és BASIC',
    text: 'Általános iskolai számítástechnika-szakkör: egyszerű programok, körök, négyzetek, színek. Játéknak indult, a kíváncsiság azóta is megvan.',
  },
  {
    line: 20,
    date: '1990-es évek',
    title: 'PC-k és a PC Guru',
    text: '286, 386, majd Pentium. Az autós játékok érdekeltek a legjobban, és több cikkem jelent meg a nyomtatott PC Guruban.',
  },
  {
    line: 30,
    date: 'Windows-korszak',
    title: 'Magyarítás és etikus hackelés',
    text: 'Magyar változat nélküli programokat fordítottam le és osztottam meg. Közben azt kutattam, hogyan épül fel egy rendszer, hol sebezhető, és hogyan lehet biztonságosabb.',
  },
  {
    line: 40,
    date: '2000-es évek eleje',
    title: 'Kábel és képesítés',
    text: 'Eredeti szakmám villanyszerelő, építkezéseken LAN-hálózatok kiépítésében is részt vettem. Kétéves szoftver- és hálózatüzemeltetési képzés, magyar és angol képesítéssel.',
  },
  {
    line: 50,
    date: 'Wi-Fi és IP-korszak',
    title: 'Profi hálózatok',
    text: 'Wi-Fi tervezés és finomhangolás, majd egy osztrák hálózati kommunikációs cégnél strukturált kábelezés és IP-kamerák. Itt tanultam meg, hogy a terv a helyszínen vizsgázik.',
  },
  {
    line: 60,
    date: 'Ma',
    title: 'Webes rendszerek',
    text: 'Egy androidos kitérő után egyedi webalkalmazások: adatbázis, API-k, fizetés és számlázás, adminfelület.',
  },
]

const places = [
  { city: 'Berlin', site: 'InterContinental Hotel', work: 'Beltéri (az alagsorban is) és kültéri kamerarendszer kiépítése' },
  { city: 'Frankfurt', site: 'Kempinski Hotel', work: 'A meglévő informatikai rendszer átállítása új rendszerre' },
  { city: 'Frankfurt', site: 'InterContinental Hotel', work: 'Biztonsági kamerarendszer kiépítése' },
  { city: 'Bécs, Németország', site: 'Hilton szállodák', work: 'Hálózati infrastruktúra kiépítése és fejlesztése több helyszínen' },
  { city: 'Németország', site: 'Holiday Inn szállodák', work: 'Informatikai és hálózati projektek több hotelben' },
  { city: 'Budapest', site: 'InterContinental Hotel', work: 'Működő rack rendezése, a szolgáltatás leállítása nélkül' },
  { city: 'Budapest', site: 'Kimpton BEM Hotel', work: 'Közreműködés a szálloda komplex informatikai rendszerének kialakításában' },
  { city: 'Bécs', site: 'Kramplaza', work: 'Kamerarendszer fejlesztése' },
]

const own = [
  { name: 'visitKőszeg', url: 'https://visitkoszeg.hu', image: '/work/visitkoszeg-desktop.jpg', text: 'Turisztikai app programokkal, látnivalókkal és térképekkel.' },
  { name: 'kiemet.hu', url: 'https://kiemet.hu', image: '/work/kiemet-desktop.jpg', text: 'Saját időjárás-alkalmazás, több mint 250 000 megnyitással (2026. november).' },
  { name: 'Arctic Clean', url: 'https://arcticclean.hu', image: '/work/arcticclean-desktop.jpg', text: 'Klímatisztító vállalkozás bemutatkozó oldala, helyi keresésre hangolva.' },
]

export function FounderStory() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap about-hero-grid">
          <div>
            <nav className="crumbs" aria-label="Morzsamenü"><Link href="/">Főoldal</Link><span aria-hidden="true">/</span><span>Rólunk</span></nav>
            <p className="eyebrow eyebrow-accent">Az SA Software mögött</p>
            <h1>Nem most <em>kezdődött.</em></h1>
            <p className="about-lead">Az első programjaimat Commodore 16-on írtam. Ma egyedi webalkalmazásokat fejlesztek és hálózatokat építek, a családi háztól a szállodáig.</p>
            <p className="about-lead">Nálam ez nem két külön szakma: egy jól működő rendszer alatt stabil hálózat is van, és mindkettőért ugyanaz felel.</p>
            <div className="actions">
              <SplitButton href="/ajanlatkeres">Beszéljünk a projektedről</SplitButton>
            </div>
          </div>
          <BasicScreen />
        </div>
      </section>

      <section className="section about-path" aria-labelledby="path-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">AZ ÚT</p>
            <h2 id="path-title">A BASIC-től a webalkalmazásig.</h2>
          </div>
          <ol className="about-steps">
            {milestones.map((m, i) => (
              <li key={m.line}>
                <Reveal delay={(i % 3) * 90}>
                  <span className="about-line" aria-hidden="true">{m.line}</span>
                  <p className="eyebrow eyebrow-accent">{m.date}</p>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-sites" aria-labelledby="sites-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">TEREPEN</p>
            <h2 id="sites-title">Helyszínek, ahol dolgoztam.</h2>
            <p>Ezek egy részén korábbi munkáltatóm projektcsapatának tagjaként vettem részt. A lista a saját szakmai közreműködésemet mutatja.</p>
          </div>
          <div className="about-sites-grid">
            <ul className="about-places">
              {places.map((p) => (
                <li key={`${p.city}-${p.site}`}>
                  <span className="about-city">{p.city}</span>
                  <strong>{p.site}</strong>
                  <span>{p.work}</span>
                </li>
              ))}
            </ul>
            <div className="about-photos">
              <figure>
                <Image src="/terep/kamera-kiepites.jpg" alt="Mennyezeti tartóra szerelt dómkamera egy szálloda alagsorában" width={1545} height={869} sizes="(max-width: 960px) 100vw, 32vw" />
                <figcaption>Berlin · kamera az alagsorban</figcaption>
              </figure>
              <figure>
                <Image src="/terep/checkin.jpg" alt="Két self check-in terminál kártyaolvasókkal egy szállodai pulton" width={1280} height={520} sizes="(max-width: 960px) 100vw, 32vw" />
                <figcaption>Olaszország · self check-in pult</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-own" aria-labelledby="own-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">SAJÁT FEJLESZTÉSEK</p>
            <h2 id="own-title">Élesben fut, kipróbálhatod.</h2>
          </div>
          <ul className="about-cards">
            {own.map((p) => (
              <li key={p.name}>
                <a href={p.url} target="_blank" rel="noreferrer">
                  <div className="about-shot"><Image src={p.image} alt={`${p.name} képernyőképe`} width={1440} height={900} sizes="(max-width: 960px) 100vw, 32vw" /></div>
                  <h3>{p.name}<i aria-hidden="true">↗</i></h3>
                  <p>{p.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section about-ai" aria-labelledby="ai-title">
        <div className="wrap about-ai-grid">
          <div>
            <p className="eyebrow eyebrow-accent">AHOL MOST TARTOK</p>
            <ScrollHeadline id="ai-title">Az AI nem helyettem gondolkodik.</ScrollHeadline>
          </div>
          <div className="about-ai-copy">
            <p>Mesterséges intelligenciára épülő eszközökkel dolgozom, mert gyorsítják a megvalósítást. A szakmai tudást nem váltják ki.</p>
            <p>Az üzleti igény megértése, a rendszer felépítése, a működési logika, az integrációk és az ellenőrzés az én dolgom. A felelősség is.</p>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  )
}
