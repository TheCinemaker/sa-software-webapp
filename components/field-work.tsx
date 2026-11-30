import Image from 'next/image'

// Új hibakeresős eset: vegyél fel még egy elemet, a rács magától igazodik.
const faults = [
  {
    code: 'ESET 01',
    src: '/terep/zarlat.jpg',
    width: 923,
    height: 692,
    alt: 'Cat6 csatlakozó bekötése, az erek között egy elszabadult árnyékolószál',
    symptom: 'Rossz volt a hálózat.',
    cause: 'A Cat6 csatlakozóban az árnyékolás egyetlen elszabadult szála zárlatot okozott.',
    // a hibás szál helye a képen, százalékban
    mark: { left: '35.5%', top: '34%', width: '13%', height: '15%' },
  },
  {
    code: 'ESET 02',
    src: '/terep/oxidacio.jpg',
    width: 487,
    height: 582,
    alt: 'Eloxidálódott, elkoszolódott Cat6 aljzat érintkezői',
    symptom: 'Nem működött a kamerarendszer, és nem tudták, miért.',
    cause: 'A szabadtéri Cat6 csatlakozó eloxidálódott. Védelem nélkül kint egy év alatt idáig jut.',
  },
]

const installs = {
  hotel: {
    src: '/terep/checkin.jpg',
    width: 1280,
    height: 520,
    alt: 'Két érintőképernyős self check-in terminál kártyaolvasókkal egy pulton',
    title: 'Self check-in pult beüzemelése',
    place: 'Szálloda · Olaszország',
    wide: true,
  },
  build: {
    src: '/terep/kamera-kiepites.jpg',
    width: 1545,
    height: 869,
    alt: 'Mennyezeti tartóra szerelt dómkamera egy alagsorban',
    title: 'Kamerarendszer kiépítése az alagsorban',
    place: 'Szálloda · Berlin',
    wide: false,
  },
  removal: {
    src: '/terep/kamera-bontas.jpg',
    width: 1545,
    height: 869,
    alt: 'Régi analóg kamerák egy épület tetőperemén',
    title: 'Analóg kamerarendszer bontása',
    place: 'Szálloda · Terep',
    wide: false,
  },
}

export function Faults() {
  return (
    <div className="faults">
      {faults.map((f) => (
        <figure key={f.src} className="fault">
          <div className="fault-photo">
            <Image src={f.src} alt={f.alt} width={f.width} height={f.height} sizes="(max-width: 960px) 100vw, 48vw" />
            {f.mark && <i className="fault-mark" style={f.mark} aria-hidden="true" />}
          </div>
          <figcaption>
            <span className="fault-code">{f.code}</span>
            <div className="fault-part">
              <p className="fault-label">HIBA</p>
              <h3>{f.symptom}</h3>
            </div>
            <div className="fault-part fault-part-cause">
              <p className="fault-label fault-label-ok">OK ÉS MEGOLDÁS</p>
              <p>{f.cause}</p>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Installs({ only = ['hotel', 'build', 'removal'] }: { only?: (keyof typeof installs)[] }) {
  return (
    <div className="installs" data-count={only.length}>
      {only.map((key) => {
        const item = installs[key]
        const spanFull = only.length === 3 && item.wide
        const ratio = item.wide ? '1280 / 520' : '16 / 9'
        return (
          <figure key={key} className={spanFull ? 'install-card install-wide' : 'install-card'}>
            <div className="install-photo" style={{ aspectRatio: ratio }}>
              <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes={spanFull ? '100vw' : '(max-width: 960px) 100vw, 48vw'} />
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
