// A schema.sql és a catalog.json alapján elkészíti az egyben futtatható supabase/setup.sql fájlt.
import { readFileSync, writeFileSync } from 'node:fs'

const read = (file) => readFileSync(new URL(`../supabase/${file}`, import.meta.url), 'utf8')
const catalog = JSON.parse(read('catalog.json'))
const text = (value) => `'${String(value).replace(/'/g, "''")}'`

let sort = 0
const rows = catalog.sections.flatMap((section) =>
  section.items.map(([name, unit, huf, eur, flag]) =>
    `  (${(sort += 10)}, ${text(section.name)}, ${text(name)}, ${text(unit)}, ${huf ?? 'null'}, ${eur ?? 'null'}, ${flag === 'tol'})`,
  ),
)

writeFileSync(
  new URL('../supabase/setup.sql', import.meta.url),
  `${read('schema.sql')}
-- Árlista (csak üres táblába tölti be, a későbbi módosításaidat nem írja felül)
insert into public.price_items (sort, section, name, unit, price_huf, price_eur, is_from)
select * from (values
${rows.join(',\n')}
) as v(sort, section, name, unit, price_huf, price_eur, is_from)
where not exists (select 1 from public.price_items);
`,
)
console.log(`supabase/setup.sql kész, ${rows.length} árlistatétel.`)
