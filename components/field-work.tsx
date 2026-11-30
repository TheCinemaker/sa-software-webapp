import Image from 'next/image'

// Új hibakeresős eset: vegyél fel még egy elemet, a rács magától igazodik.
const faults = [
  {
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
    place: 'Szálloda, Olaszország',
  },
  build: {
    src: '/terep/kamera-kiepites.jpg',
    width: 1545,
    height: 869,
    alt: 'Mennyezeti tartóra szerelt dómkamera egy alagsorban',
    title: 'Kamerarendszer kiépítése az alagsorban',
    place: 'Luxusszálloda, Berlin',
  },
  removal: {
    src: '/terep/kamera-bontas.jpg',
    width: 1545,
    height: 869,
    alt: 'Régi analóg kamerák egy épület tetőperemén',
    title: 'Analóg kamerarendszer bontása',
    place: 'Luxusszálloda',
  },
}

export function Faults() {
  return (
    <div className="faults">
      {faults.map((f) => (
        <figure key={f.src} className="fault">
          <div className="fault-photo" style={{ aspectRatio: '4 / 3' }}>
            <Image src={f.src} alt={f.alt} width={f.width} height={f.height} sizes="(max-width: 900px) 100vw, 50vw" />
            {f.mark && <i className="fault-mark" style={f.mark} aria-hidden="true" />}
          </div>
          <figcaption>
            <p className="eyebrow"><i className="led led-bad" />Hiba</p>
            <h3>{f.symptom}</h3>
            <p className="eyebrow"><i className="led led-ok" />Ok</p>
            <p>{f.cause}</p>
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
        return (
          <figure key={key}>
            <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 900px) 100vw, 50vw" />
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
