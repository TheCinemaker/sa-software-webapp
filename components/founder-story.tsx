import Link from 'next/link'

const milestones = [
  {
    date: 'A kezdetek · 1980-as évek vége',
    title: 'Commodore, BASIC és az első kódok',
    text: 'Általános iskolásként jártam számítástechnika-szakkörre. Commodore 16 gépeken ismerkedtem a BASIC-kel: egyszerű programokat írtam, köröket és négyzeteket rajzoltam, színeket állítottam. Akkor még játék volt az egész – de innen indult a kíváncsiság, ami azóta is velem van.',
  },
  {
    date: '1990-es évek',
    title: 'PC-k, játékok és a PC Guru',
    text: 'Később a 286-os, 386-os, majd Pentium gépek hoztak vissza igazán a számítógépek világába. Különösen érdekeltek az autós játékok. Több cikket is írtam a PC Guru számára, amelyek a nyomtatott újságban is megjelentek. Nagyon szerettem ezt a munkát: jó érzés volt, hogy az ember gondolatai és tapasztalatai kézzelfogható formában, egy újság hasábjain jelennek meg.',
  },
  {
    date: 'Szoftverek és kíváncsiság',
    title: 'Fordítás, rendszerismeret és etikus hackelés',
    text: 'A Windows-korszakban számos program magyarításával foglalkoztam. Olyan szoftvereket fordítottam, amelyekhez nem volt magyar nyelvű változat, majd a munkáimat megosztottam az akkori közösségi oldalakon és fórumokon. Emellett sokat foglalkoztam a szoftverek működésének megértésével, biztonsági kérdésekkel és etikus hackeléssel is. Mindig az érdekelt, hogyan épül fel egy rendszer, hol vannak a gyenge pontjai, és hogyan lehet biztonságosabbá tenni.',
  },
  {
    date: 'Hálózatok és szakmai képzés',
    title: 'A kábelek mögötti rendszer',
    text: 'Az informatika mellett az elektronikai és villamosipari gyakorlati oldal is közel állt hozzám: eredeti szakmám villanyszerelő. Építkezéseken gyakran a LAN-hálózatok kiépítésében is részt vettem, így a kábelezéstől a switchekig és routerekig sok mindent a gyakorlatban ismertem meg. A kétezres évek elején kétéves informatikai képzésen vettem részt, szoftverüzemeltetési és hálózatüzemeltetési területen, magyar és angol nyelvű képesítésekkel.',
  },
  {
    date: 'A Wi-Fi és a hálózati kommunikáció korszaka',
    title: 'Egyre összetettebb rendszerek',
    text: 'Ahogy elterjedt a Wi-Fi, egyre jobban érdekelt a vezeték nélküli hálózatok tervezése és finomhangolása: hozzáférési pontok, routerek, bridge- és AP-módok, lefedettség és stabilitás. Később egy osztrák, hálózati kommunikációval foglalkozó cégnél rengeteget tanultam. Itt tovább mélyítettem a tudásomat a professzionális hálózatok, a strukturált kábelezés és az IP-alapú kamerarendszerek területén. A terepen szerzett tapasztalat megtanított arra, hogy egy terv csak akkor jó, ha a valós környezetben is működik.',
  },
  {
    date: 'Új irányok',
    title: 'Mobilalkalmazásoktól a webes rendszerekig',
    text: 'Az Android-alkalmazások fejlesztésével is próbálkoztam. Ez a terület végül nem lett a kedvencem, de a megszerzett tapasztalatot nem tekintem elvesztegetett időnek: ha egy projekt megkívánja, szívesen visszanyúlok hozzá. A szoftverfejlesztés régi tervem volt, de a mai eszközök és munkamódszerek tették igazán kézzelfoghatóvá, hogy összetett, használható alkalmazásokat is létrehozzak.',
  },
]

export function FounderStory() {
  return (
    <>
      <section className="section founder-intro">
        <div className="wrap founder-intro-grid">
          <div>
            <p className="eyebrow eyebrow-accent">A háttér, ami a munkám mögött van</p>
            <h2>Nem most kezdődött.</h2>
          </div>
          <div className="founder-intro-copy">
            <p>Az SA Software-t azért hoztam létre, mert a szoftverek és a hálózati infrastruktúra számomra nem két külön világ. Egy jól működő digitális megoldás mögött ugyanúgy ott van a logika, a biztonság, a stabil hálózat és a gondosan megtervezett rendszer.</p>
            <p>Az utam a Commodore gépektől és az első BASIC-programoktól vezetett a Windows-szoftverek fordításán, a hálózatépítésen és a professzionális IT-rendszereken át az egyedi webalkalmazásokig.</p>
          </div>
        </div>
      </section>

      <section className="section founder-timeline" aria-label="Szakmai történetem">
        <div className="wrap founder-timeline-wrap">
          <div className="founder-section-head">
            <p className="eyebrow">AZ ÉN TÖRTÉNETEM</p>
            <h2>Sok év, sok technológia. Egy közös szál: a kíváncsiság.</h2>
          </div>
          <ol className="founder-list">
            {milestones.map((item, index) => (
              <li key={item.title}>
                <span className="founder-index">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p className="eyebrow eyebrow-accent">{item.date}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section founder-timeline founder-projects" aria-label="Kiemelt szakmai projektek">
        <div className="wrap founder-timeline-wrap">
          <div className="founder-section-head">
            <p className="eyebrow">KIEMELT REFERENCIÁK</p>
            <h2>Projektek, amelyekben részt vettem</h2>
            <p>A következő munkák egy részében korábbi munkáltatóm projektcsapatának tagjaként dolgoztam. A felsorolás a személyes szakmai közreműködésemet mutatja be, nem kizárólagos projekt-tulajdonlást.</p>
          </div>

          <div className="founder-intro-grid">
            <div>
              <p className="eyebrow eyebrow-accent">HÁLÓZATOK ÉS KAMERARENDSZEREK</p>
              <ul className="founder-reference-list">
                <li><strong>Berlin – InterContinental Hotel:</strong> beltéri, többek között alagsori, valamint kültéri kamerarendszer kiépítése.</li>
                <li><strong>Frankfurt – Kempinski Hotel:</strong> a meglévő informatikai rendszer átállítása egy új rendszerre.</li>
                <li><strong>Frankfurt – InterContinental Hotel:</strong> biztonsági kamerarendszer kiépítése.</li>
                <li><strong>Bécs és Németország – Hilton szállodák:</strong> több helyszínen hálózati infrastruktúrák kiépítésében és fejlesztésében való közreműködés.</li>
                <li><strong>Németország – Holiday Inn szállodák:</strong> több hotel informatikai és hálózati projektjében végzett műszaki munka.</li>
                <li><strong>Budapest – InterContinental Hotel:</strong> működő hálózati rack szekrény rendezése és kábelezésének átlátható kialakítása a szolgáltatás megszakítása nélkül.</li>
                <li><strong>Budapest – Kimpton BEM Hotel:</strong> közreműködés a szálloda komplex informatikai rendszerének kialakításában.</li>
                <li><strong>Bécs – Kramplaza:</strong> kamerarendszer fejlesztése.</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow eyebrow-accent">SAJÁT SZOFTVERES PROJEKTEK</p>
              <ul className="founder-reference-list">
                <li><strong>Visit Kőszeg</strong> – turisztikai webes platform és kapcsolódó digitális szolgáltatások.</li>
                <li><strong>Kőszegi időjárás-előrejelzés – kiemet.hu</strong> – saját fejlesztésű időjárási webalkalmazás, több százezer látogatói kattintással.</li>
                <li><strong>További egyedi weboldalak és alkalmazások</strong> – a részletesebb munkák a szolgáltatási és projektbemutató oldalakon is megjelennek.</li>
              </ul>
            </div>
          </div>
          <p className="founder-reference-note">A korábbi munkáltatómhoz kapcsolódó projektek a vállalat csapatában végzett szakmai közreműködésként szerepelnek. A saját fejlesztések ettől elkülönítve jelennek meg.</p>
        </div>
      </section>

      <section className="section founder-ai">
        <div className="wrap founder-ai-grid">
          <div>
            <p className="eyebrow eyebrow-accent">AHOL MOST TARTOK</p>
            <h2>Az AI nem helyettem gondolkodik. Eszköz a kezemben.</h2>
          </div>
          <div className="founder-intro-copy">
            <p>A mai fejlesztésben tudatosan használok mesterséges intelligenciára épülő eszközöket. Nem úgy tekintek rájuk, mint amelyek kiváltják a szakmai tudást, hanem úgy, mint amelyek felgyorsítják a megvalósítást. A feladatom továbbra is az, hogy megértsem az üzleti igényt, megtervezzem a rendszer felépítését, meghatározzam a működési logikát és az integrációkat, majd ellenőrizzem, hogy az elkészült megoldás valóban azt csinálja-e, amire szükség van.</p>
            <p>Adatbázisok, API-k, fizetési és számlázási kapcsolatok, adminisztrációs felületek – ezek nem önálló kódrészletek, hanem egyetlen működő rendszer részei. Az AI ebben hatékony fejlesztőtárs, a felelősség és a rendszerszintű gondolkodás viszont az enyém.</p>
          </div>
        </div>
      </section>

      <section className="section founder-close">
        <div className="wrap founder-close-inner">
          <p className="eyebrow">SA SOFTWARE AND NETWORK SOLUTIONS</p>
          <h2>Kódtól kábelig.</h2>
          <p>Szoftverfejlesztés, hálózati infrastruktúra és automatizálás – átgondoltan, a valós igényekhez igazítva.</p>
          <Link className="btn" href="/ajanlatkeres"><span>Beszéljünk a projektedről</span><i aria-hidden="true">→</i></Link>
        </div>
      </section>
    </>
  )
}
