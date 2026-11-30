'use client'

import { usePathname } from 'next/navigation'

/** Az admin felületen nem jelenik meg a nyilvános fejléc, lábléc és sütisáv. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith('/admin') ? null : <>{children}</>
}
