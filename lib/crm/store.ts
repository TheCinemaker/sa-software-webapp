'use client'

import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Database, Tables } from './types'

type Name = keyof Tables

export type Store = {
  client: SupabaseClient
  load: () => Promise<Database>
  insert: <K extends Name>(table: K, row: Partial<Tables[K]>) => Promise<Tables[K]>
  update: <K extends Name>(table: K, id: string | number, patch: Partial<Tables[K]>) => Promise<void>
  remove: <K extends Name>(table: K, id: string | number) => Promise<void>
}

const ORDER: Record<Name, [string, boolean]> = {
  contacts: ['created_at', false], quote_requests: ['created_at', false], projects: ['created_at', false],
  activities: ['created_at', false], price_items: ['sort', true], quotes: ['created_at', false],
  visitors: ['last_seen', false], events: ['created_at', false], rentals: ['created_at', false], invoices: ['created_at', false],
}
// később hozzáadott táblák: amíg nincsenek létrehozva, az admin többi része működik tovább
const OPTIONAL: Name[] = ['rentals', 'invoices']
const NAMES = Object.keys(ORDER) as Name[]

function supabaseStore(client: SupabaseClient): Store {
  const check = <T,>({ data, error }: { data: T; error: { message: string } | null }) => {
    if (error) throw new Error(error.message)
    return data
  }
  return {
    client,
    async load() {
      const missing: Name[] = []
      const results = await Promise.all(
        NAMES.map(async (name) => {
          const [column, ascending] = ORDER[name]
          // az eseménynapló nagy lehet, abból csak a legfrissebbek kellenek
          const limit = name === 'events' ? 3000 : 1000
          const result = await client.from(name).select('*').order(column, { ascending }).limit(limit)
          if (OPTIONAL.includes(name) && ['PGRST205', '42P01'].includes(result.error?.code ?? '')) {
            missing.push(name)
            return [name, []] as const
          }
          return [name, check(result) ?? []] as const
        }),
      )
      return { ...Object.fromEntries(results), missing } as unknown as Database
    },
    async insert(table, row) {
      return check(await client.from(table).insert(row as never).select().single()) as never
    },
    async update(table, id, patch) {
      check(await client.from(table).update(patch as never).eq('id', id))
    },
    async remove(table, id) {
      check(await client.from(table).delete().eq('id', id))
    },
  }
}

/** null: nincs beállított adatbázis, ilyenkor a beállítási útmutató jelenik meg. */
export async function createStore(): Promise<Store | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  return url && key ? supabaseStore(createClient(url, key)) : null
}
