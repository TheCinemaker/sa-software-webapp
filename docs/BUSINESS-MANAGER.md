# SA Business Manager: hol tartunk

A teljes specifikációt (v1.0, 25 fejezet) mentsd ide: `docs/SA-Business-Manager-spec.md`.
Az alábbi állapot 2026-11-30-i.

| Fázis | Kész a mostani `/admin`-ban | Hiányzik |
|---|---|---|
| 1. Alaprendszer | belépés (egy admin), áttekintő, ügyfelek, előzmények, árlista | külön kapcsolattartók és címek, szerepkörök, vállalati beállítások, audit napló |
| 2. Értékesítés, ajánlat | ajánlatkérés a weboldalról, ajánlatkészítő, HUF/EUR, kiszállás, felár, nyomtatható PDF, az ajánlat megőrzi a saját árait | értékesítési pipeline, ajánlatverziók, e-mail küldés, útvonal-kalkuláció, kedvezmény, adóbesorolás, árverziózás |
| 3. Projektek | projektek állapot szerint, érték, határidő | ajánlatból automatikus projekt, feladatok, munkaidő, munkalap, anyag, költség, fedezet |
| 4. Számlázás | – | teljes fázis (Számlázz.hu / Billingo, osztrák számlázó) |
| 5. Microsoft 365 | – | teljes fázis |
| 6. Riportok | alap számok, látogatottság | pénzügyi és projektriportok, exportok |

## Eldöntendő, mielőtt éles adat gyűlik

A specifikáció külön React + Vite alkalmazást és részletesebb adatmodellt ír elő
(`customers`, `contacts`, `leads`, `quotations`…). A mostani admin egyszerűbb táblákkal dolgozik.

Javaslat: a Business Manager készüljön külön alkalmazásként, saját migrációkkal, a specifikáció
adatmodelljével. A nyilvános oldal űrlapja és követése ugyanabba a Supabase projektbe ír.
A mostani admin addig is használható ajánlatadásra. Átálláskor az adatokat át kell tölteni.

## Nyitott üzleti kérdések (könyvelő)

- Alanyi adómentes vállalkozóként nyújtott osztrák (EU-s) szolgáltatás: közösségi adószám, fordított adózás, összesítő nyilatkozat.
- Ausztriai munkavégzés bejelentési kötelezettsége.
